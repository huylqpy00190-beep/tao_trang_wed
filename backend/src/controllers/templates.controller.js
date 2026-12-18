import crypto from 'node:crypto';
import { pool, parseJsonColumn } from '../config/database.js';
import { normalizePageSlug, sanitizeSubdomain } from './website.controller.js';

const VALID_INDUSTRIES = new Set(['restaurant', 'salon', 'business']);

function formatTemplateRow(row) {
  const pagesJson = parseJsonColumn(row.pages_json, []);
  return {
    id: row.id,
    name: row.name,
    description: row.description || '',
    industry: row.industry || 'restaurant',
    theme_mode: row.theme_mode || 'dark',
    thumbnail_url: row.thumbnail_url || null,
    is_system: Boolean(row.is_system),
    global_config: parseJsonColumn(row.global_config, {}),
    pages_json: Array.isArray(pagesJson) ? pagesJson : [],
    created_at: row.created_at,
  };
}

/**
 * Controller quản lý Kho Mẫu Giao Diện (`templates`)
 */
export const templatesController = {
  // GET /api/templates?industry=...&type=all|system|custom
  async listTemplates(req, res, next) {
    try {
      const rawIndustry = String(req.query.industry || 'all').trim().toLowerCase();
      const rawType = String(req.query.type || 'all').trim().toLowerCase();

      let sql =
        'SELECT id, name, description, industry, theme_mode, thumbnail_url, is_system, global_config, pages_json, created_at FROM templates WHERE 1=1';
      const params = [];

      if (rawIndustry !== 'all' && VALID_INDUSTRIES.has(rawIndustry)) {
        sql += ' AND industry = ?';
        params.push(rawIndustry);
      }

      if (rawType === 'system') {
        sql += ' AND is_system = TRUE';
      } else if (rawType === 'custom') {
        sql += ' AND is_system = FALSE';
      }

      sql +=
        " ORDER BY is_system DESC, CASE WHEN is_system = TRUE AND industry = 'restaurant' THEN 0 WHEN is_system = TRUE THEN 1 ELSE 2 END ASC, CASE WHEN is_system = TRUE THEN name ELSE '' END ASC, created_at DESC";

      const [rows] = await pool.query(sql, params);
      return res.json({
        success: true,
        data: rows.map(formatTemplateRow),
      });
    } catch (error) {
      return next(error);
    }
  },

  // POST /api/templates (Lưu thiết kế hiện tại từ Builder Studio thành Mẫu riêng: is_system = false)
  async createCustomTemplate(req, res, next) {
    try {
      const {
        name,
        description = '',
        industry = 'restaurant',
        theme_mode = 'dark',
        thumbnail_url = null,
        global_config = {},
        pages_json,
        websiteId,
        activePageOverride, // Tùy chọn truyền kèm AST trực tiếp đang sửa trên Canvas
      } = req.body;

      const cleanName = String(name || '').trim();
      if (!cleanName) {
        return res.status(400).json({
          success: false,
          message: 'Tên mẫu giao diện là bắt buộc.',
        });
      }

      const cleanIndustry = VALID_INDUSTRIES.has(industry) ? industry : 'restaurant';
      const cleanTheme = theme_mode === 'light' ? 'light' : 'dark';

      let resolvedPages = Array.isArray(pages_json) ? pages_json : [];
      let resolvedGlobalConfig =
        global_config && typeof global_config === 'object' ? { ...global_config } : {};

      // Nếu truyền websiteId mà chưa truyền đầy đủ pages_json, tự động gom toàn bộ các trang của website đó từ MySQL
      if (resolvedPages.length === 0 && websiteId) {
        const [siteRows] = await pool.query('SELECT global_config FROM websites WHERE id = ? LIMIT 1', [
          websiteId,
        ]);
        if (siteRows.length > 0 && Object.keys(resolvedGlobalConfig).length === 0) {
          resolvedGlobalConfig = parseJsonColumn(siteRows[0].global_config, {});
        }

        const [dbPages] = await pool.query(
          'SELECT name, slug, nodes_json, root_node_id FROM pages WHERE website_id = ? ORDER BY slug ASC',
          [websiteId]
        );

        resolvedPages = dbPages.map((p) => ({
          name: p.name,
          slug: p.slug,
          root_node_id: p.root_node_id || 'root',
          nodes_json: parseJsonColumn(p.nodes_json, {}),
        }));
      }

      // Ghi đè trang đang mở trên Canvas bằng dữ liệu live mới nhất (nếu có)
      if (activePageOverride && activePageOverride.nodes_json) {
        const targetSlug = normalizePageSlug(activePageOverride.slug || '/');
        const idx = resolvedPages.findIndex((p) => normalizePageSlug(p.slug) === targetSlug);
        const formattedActive = {
          name: activePageOverride.name || (targetSlug === '/' ? 'Home' : targetSlug),
          slug: targetSlug,
          root_node_id: activePageOverride.root_node_id || 'root',
          nodes_json: activePageOverride.nodes_json,
        };

        if (idx >= 0) {
          resolvedPages[idx] = formattedActive;
        } else {
          resolvedPages.unshift(formattedActive);
        }
      }

      if (resolvedPages.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Mẫu giao diện phải chứa ít nhất 1 trang hợp lệ.',
        });
      }

      const newId = crypto.randomUUID();

      await pool.query(
        `INSERT INTO templates (id, name, description, industry, theme_mode, thumbnail_url, is_system, global_config, pages_json)
         VALUES (?, ?, ?, ?, ?, ?, FALSE, ?, ?)`,
        [
          newId,
          cleanName,
          String(description || '').trim(),
          cleanIndustry,
          cleanTheme,
          thumbnail_url || null,
          JSON.stringify(resolvedGlobalConfig),
          JSON.stringify(resolvedPages),
        ]
      );

      const [createdRows] = await pool.query('SELECT * FROM templates WHERE id = ? LIMIT 1', [newId]);
      return res.status(201).json({
        success: true,
        message: `Đã lưu "${cleanName}" vào danh sách Mẫu của tôi!`,
        data: formatTemplateRow(createdRows[0]),
      });
    } catch (error) {
      return next(error);
    }
  },

  // POST /api/templates/:templateId/apply
  // Hỗ trợ 2 chế độ: mode = 'create_new' hoặc mode = 'overwrite'
  async applyTemplate(req, res, next) {
    const connection = await pool.getConnection();
    try {
      const { templateId } = req.params;
      const {
        mode = 'create_new',
        websiteId,
        newSiteName,
        newSubdomain,
        businessId = 'biz-default',
        thumbnail_url,
        thumbnailUrl,
      } = req.body;

      const [tplRows] = await connection.query('SELECT * FROM templates WHERE id = ? LIMIT 1', [
        templateId,
      ]);
      if (tplRows.length === 0) {
        connection.release();
        return res.status(404).json({
          success: false,
          message: `Không tìm thấy mẫu giao diện "${templateId}".`,
        });
      }

      const template = formatTemplateRow(tplRows[0]);
      const pagesToClone =
        template.pages_json.length > 0
          ? template.pages_json
          : [
              {
                name: 'Home',
                slug: '/',
                root_node_id: 'root',
                nodes_json: {
                  root: { id: 'root', type: 'Container', parentId: null, props: {}, childrenIds: [] },
                },
              },
            ];

      // CHẾ ĐỘ 1: Tạo Website mới hoàn toàn từ Mẫu
      if (mode === 'create_new') {
        const resolvedName = String(newSiteName || template.name).trim();
        const cleanSub = sanitizeSubdomain(newSubdomain || resolvedName);

        if (!cleanSub) {
          connection.release();
          return res.status(400).json({
            success: false,
            message: 'Vui lòng cung cấp Subdomain hợp lệ cho website mới.',
          });
        }

        const [dupRows] = await connection.query(
          'SELECT id FROM websites WHERE subdomain = ? LIMIT 1',
          [cleanSub]
        );
        if (dupRows.length > 0) {
          connection.release();
          return res.status(409).json({
            success: false,
            message: `Subdomain "${cleanSub}" đã tồn tại. Vui lòng chọn Subdomain khác.`,
          });
        }

        const customThumbInput = thumbnail_url !== undefined ? thumbnail_url : thumbnailUrl;
        const resolvedThumb =
          customThumbInput !== undefined ? customThumbInput || null : template.thumbnail_url || null;

        const createdWebsiteId = crypto.randomUUID();
        const nextGlobalConfig = {
          ...template.global_config,
          siteName: resolvedName,
          themeMode: template.theme_mode,
        };
        if (resolvedThumb) {
          nextGlobalConfig.thumbnailUrl = resolvedThumb;
        } else {
          delete nextGlobalConfig.thumbnailUrl;
        }

        await connection.beginTransaction();

        await connection.query(
          `INSERT INTO websites (id, business_id, name, subdomain, custom_domain, global_config, thumbnail_url, status, published_version)
           VALUES (?, ?, ?, ?, NULL, ?, ?, 'draft', 'v1.0.0')`,
          [
            createdWebsiteId,
            String(businessId || 'biz-default').trim(),
            resolvedName,
            cleanSub,
            JSON.stringify(nextGlobalConfig),
            resolvedThumb,
          ]
        );

        for (const page of pagesToClone) {
          await connection.query(
            `INSERT INTO pages (id, website_id, name, slug, nodes_json, root_node_id, is_published)
             VALUES (?, ?, ?, ?, ?, ?, FALSE)`,
            [
              crypto.randomUUID(),
              createdWebsiteId,
              page.name || 'Home',
              normalizePageSlug(page.slug || '/'),
              JSON.stringify(page.nodes_json || {}),
              page.root_node_id || 'root',
            ]
          );
        }

        await connection.commit();

        const [siteRows] = await connection.query('SELECT * FROM websites WHERE id = ? LIMIT 1', [
          createdWebsiteId,
        ]);

        return res.status(201).json({
          success: true,
          message: `Đã tạo website mới "${resolvedName}" từ mẫu "${template.name}".`,
          data: {
            websiteId: createdWebsiteId,
            website: siteRows[0],
          },
        });
      }

      // CHẾ ĐỘ 2: Ghi đè (overwrite) vào một Website hiện có
      if (mode === 'overwrite') {
        if (!websiteId) {
          connection.release();
          return res.status(400).json({
            success: false,
            message: 'Thiếu websiteId cần áp dụng mẫu.',
          });
        }

        const [existingSites] = await connection.query(
          'SELECT * FROM websites WHERE id = ? LIMIT 1',
          [websiteId]
        );
        if (existingSites.length === 0) {
          connection.release();
          return res.status(404).json({
            success: false,
            message: `Không tìm thấy website "${websiteId}" để ghi đè mẫu.`,
          });
        }

        const targetSite = existingSites[0];
        const currentCfg = parseJsonColumn(targetSite.global_config, {});
        const mergedCfg = {
          ...currentCfg,
          ...template.global_config,
          siteName: targetSite.name || currentCfg.siteName,
          themeMode: template.theme_mode,
        };
        const shouldMarkPublished = targetSite.status === 'published';

        await connection.beginTransaction();

        await connection.query(
          `UPDATE websites
           SET global_config = ?, thumbnail_url = COALESCE(?, thumbnail_url), updated_at = CURRENT_TIMESTAMP
           WHERE id = ?`,
          [JSON.stringify(mergedCfg), template.thumbnail_url, websiteId]
        );

        await connection.query('DELETE FROM pages WHERE website_id = ?', [websiteId]);

        for (const page of pagesToClone) {
          await connection.query(
            `INSERT INTO pages (id, website_id, name, slug, nodes_json, root_node_id, is_published)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
              crypto.randomUUID(),
              websiteId,
              page.name || 'Home',
              normalizePageSlug(page.slug || '/'),
              JSON.stringify(page.nodes_json || {}),
              page.root_node_id || 'root',
              shouldMarkPublished,
            ]
          );
        }

        await connection.commit();

        const [updatedRows] = await connection.query(
          'SELECT * FROM websites WHERE id = ? LIMIT 1',
          [websiteId]
        );

        return res.json({
          success: true,
          message: `Đã áp dụng mẫu "${template.name}" vào website "${targetSite.name}".`,
          data: {
            websiteId,
            website: updatedRows[0],
          },
        });
      }

      connection.release();
      return res.status(400).json({
        success: false,
        message: 'Tham số mode không hợp lệ (chỉ chấp nhận "create_new" hoặc "overwrite").',
      });
    } catch (error) {
      await connection.rollback();
      return next(error);
    } finally {
      connection.release();
    }
  },

  // DELETE /api/templates/:id (Chỉ xóa mẫu do người dùng tự lưu is_system = false)
  async deleteCustomTemplate(req, res, next) {
    try {
      const { id } = req.params;
      const [rows] = await pool.query(
        'SELECT id, name, is_system FROM templates WHERE id = ? LIMIT 1',
        [id]
      );

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: `Không tìm thấy mẫu với id "${id}".`,
        });
      }

      if (Boolean(rows[0].is_system)) {
        return res.status(403).json({
          success: false,
          message: 'Không được phép xóa mẫu mặc định của hệ thống.',
        });
      }

      await pool.query('DELETE FROM templates WHERE id = ? AND is_system = FALSE', [id]);

      return res.json({
        success: true,
        message: `Đã xóa mẫu "${rows[0].name}" khỏi Mẫu của tôi.`,
        data: { id },
      });
    } catch (error) {
      return next(error);
    }
  },
};
