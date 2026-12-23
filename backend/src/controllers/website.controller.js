import crypto from 'node:crypto';
import { pool, parseJsonColumn } from '../config/database.js';
import { syncObjectImagesToMedia } from '../utils/mediaUtils.js';

/**
 * Chuẩn hóa slug trang từ URL param:
 * - 'home', 'index', '', '/' -> '/'
 * - 'shop' hoặc '/shop' -> '/shop'
 */
export function normalizePageSlug(rawSlug) {
  let decoded = '';
  try {
    decoded = decodeURIComponent(rawSlug || '').trim();
  } catch {
    decoded = String(rawSlug || '').trim();
  }

  if (!decoded || decoded === '/' || decoded.toLowerCase() === 'home' || decoded.toLowerCase() === 'index') {
    return '/';
  }

  return decoded.startsWith('/') ? decoded : `/${decoded}`;
}

export function sanitizeSubdomain(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function formatSlugToName(slug) {
  if (slug === '/') return 'Home';
  const clean = slug.replace(/^\/+/, '');
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

/**
 * Chuẩn hóa object website trả về cho Frontend
 */
function formatWebsiteRow(row) {
  const globalConfig = parseJsonColumn(row.global_config, {});
  const resolvedName =
    row.name && row.name !== 'Website của tôi' && row.name !== 'Website chưa đặt tên'
      ? row.name
      : globalConfig.siteName || row.name || row.subdomain;

  const resolvedThumbnail = row.thumbnail_url || globalConfig.thumbnailUrl || null;

  return {
    id: row.id,
    business_id: row.business_id,
    name: resolvedName,
    subdomain: row.subdomain,
    custom_domain: row.custom_domain || null,
    global_config: globalConfig,
    status: row.status || 'draft',
    published_version: row.published_version || 'v1.0.0',
    thumbnail_url: resolvedThumbnail,
    page_count: row.page_count !== undefined ? Number(row.page_count) : undefined,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

/**
 * Mẫu AST dự phòng phía Server khi gọi trực tiếp POST /api/websites kèm templateId
 */
const SERVER_TEMPLATE_BLUEPRINTS = {
  preset_bistro_classic: {
    thumbnail_url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
    global_config: { primaryColor: '#d97706', fontFamily: 'Inter', themeMode: 'light' },
    nodes: {
      root: { id: 'root', type: 'Container', parentId: null, props: { paddingY: 0, paddingX: 0, backgroundColor: '#ffffff' }, childrenIds: ['n1', 'n2', 'n3', 'n4'] },
      n1: { id: 'n1', parentId: 'root', type: 'NavDoubleBar', props: { brandName: '{{business.name}}', hotline: '{{business.phone}}', addressText: '{{business.address}}' }, childrenIds: [] },
      n2: { id: 'n2', parentId: 'root', type: 'BannerItalian', props: { subtitle: 'Không gian ẩm thực Âu ấm cúng ngay tại {{business.address}}.' }, childrenIds: [] },
      n3: { id: 'n3', parentId: 'root', type: 'MenuWoodFire', props: { heading: 'Thực Đơn Nướng Lửa Gỗ Sồi {{business.name}}' }, childrenIds: [] },
      n4: { id: 'n4', parentId: 'root', type: 'FooterMultiColumn', props: { brandName: '{{business.name}}', address: '{{business.address}}', phone: '{{business.phone}}' }, childrenIds: [] },
    },
  },
  preset_fine_dining: {
    thumbnail_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80',
    global_config: { primaryColor: '#f59e0b', fontFamily: 'Georgia', themeMode: 'dark' },
    nodes: {
      root: { id: 'root', type: 'Container', parentId: null, props: { paddingY: 0, paddingX: 0, backgroundColor: '#0f172a' }, childrenIds: ['n1', 'n2', 'n3', 'n4'] },
      n1: { id: 'n1', parentId: 'root', type: 'NavFloatingPill', props: { brandName: '{{business.name}}' }, childrenIds: [] },
      n2: { id: 'n2', parentId: 'root', type: 'BannerFineDining', props: {}, childrenIds: [] },
      n3: { id: 'n3', parentId: 'root', type: 'MenuFineDining', props: { heading: 'Thực Đơn Tasting & Rượu Vang' }, childrenIds: [] },
      n4: { id: 'n4', parentId: 'root', type: 'FooterDefault', props: { copyright: '© 2026 {{business.name}} — Hotline: {{business.phone}}' }, childrenIds: [] },
    },
  },
  preset_salon_spa: {
    thumbnail_url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80',
    global_config: { primaryColor: '#db2777', fontFamily: 'Inter', themeMode: 'light' },
    nodes: {
      root: { id: 'root', type: 'Container', parentId: null, props: { paddingY: 0, paddingX: 0, backgroundColor: '#ffffff' }, childrenIds: ['n1', 'n2', 'n3'] },
      n1: { id: 'n1', parentId: 'root', type: 'NavClassic', props: { brandName: '{{business.name}}', ctaLabel: 'Đặt lịch hẹn: {{business.phone}}', accentColor: '#db2777' }, childrenIds: [] },
      n2: { id: 'n2', parentId: 'root', type: 'HeroBanner', props: { title: 'Đánh thức vẻ đẹp rạng rỡ tại {{business.name}}', backgroundImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80', ctaText: 'Đặt lịch chăm sóc', ctaColor: '#db2777' }, childrenIds: [] },
      n3: { id: 'n3', parentId: 'root', type: 'FooterDefault', props: { copyright: '© 2026 {{business.name}} — {{business.address}}' }, childrenIds: [] },
    },
  },
};

/**
 * Sinh subdomain không trùng lặp khi nhân bản (vd: lamaison-copy, lamaison-copy-2...)
 */
async function generateUniqueCopySubdomain(connection, baseSubdomain) {
  const stem = `${sanitizeSubdomain(baseSubdomain) || 'website'}-copy`;
  const [rows] = await connection.query(
    'SELECT subdomain FROM websites WHERE subdomain = ? OR subdomain LIKE ?',
    [stem, `${stem}-%`]
  );

  const taken = new Set(rows.map((r) => r.subdomain));
  if (!taken.has(stem)) return stem;

  let counter = 2;
  while (taken.has(`${stem}-${counter}`)) {
    counter += 1;
  }
  return `${stem}-${counter}`;
}

/**
 * Controller quản lý Website (`websites`) và Trang JSON AST (`pages`)
 */
export const websiteController = {
  // GET /api/websites?businessId=...
  async listWebsites(req, res, next) {
    try {
      const businessId = String(req.query.businessId || 'biz-default').trim();

      const [rows] = await pool.query(
        `SELECT
           w.id,
           w.business_id,
           w.name,
           w.subdomain,
           w.custom_domain,
           w.global_config,
           w.thumbnail_url,
           w.status,
           w.published_version,
           w.created_at,
           w.updated_at,
           COUNT(p.id) AS page_count
         FROM websites w
         LEFT JOIN pages p ON p.website_id = w.id
         WHERE w.business_id = ?
         GROUP BY w.id
         ORDER BY w.updated_at DESC`,
        [businessId]
      );

      return res.json({
        success: true,
        data: rows.map(formatWebsiteRow),
      });
    } catch (error) {
      return next(error);
    }
  },

  // GET /api/websites/:id
  async getWebsiteById(req, res, next) {
    try {
      const { id } = req.params;
      const [websites] = await pool.query(
        `SELECT
           w.*,
           (SELECT COUNT(*) FROM pages p WHERE p.website_id = w.id) AS page_count
         FROM websites w
         WHERE w.id = ?
         LIMIT 1`,
        [id]
      );

      if (websites.length === 0) {
        return res.status(404).json({
          success: false,
          message: `Không tìm thấy website với id "${id}".`,
        });
      }

      const formatted = formatWebsiteRow(websites[0]);
      const [businesses] = await pool.query('SELECT * FROM businesses WHERE id = ? LIMIT 1', [
        formatted.business_id,
      ]);
      const [pages] = await pool.query(
        'SELECT id, website_id, name, slug, root_node_id, is_published, updated_at FROM pages WHERE website_id = ? ORDER BY slug ASC',
        [id]
      );

      return res.json({
        success: true,
        data: {
          ...formatted,
          business: businesses[0] || null,
          pages: pages.map((p) => ({ ...p, is_published: Boolean(p.is_published) })),
        },
      });
    } catch (error) {
      return next(error);
    }
  },

  // POST /api/websites (Tạo mới từ Trang trắng hoặc clone từ templateId / initialPages)
  async createWebsite(req, res, next) {
    const connection = await pool.getConnection();
    try {
      const {
        id = crypto.randomUUID(),
        business_id,
        businessId = 'biz-default',
        name,
        subdomain,
        custom_domain,
        customDomain,
        global_config,
        globalConfig,
        thumbnail_url,
        thumbnailUrl,
        templateId,
        initialPages,
      } = req.body;

      const resolvedBusinessId = String(business_id || businessId || 'biz-default').trim();
      const cleanSubdomain = sanitizeSubdomain(subdomain);

      if (!cleanSubdomain) {
        connection.release();
        return res.status(400).json({
          success: false,
          message: 'Subdomain định danh không hợp lệ hoặc đang để trống.',
        });
      }

      // Kiểm tra trùng lặp subdomain
      const [dupRows] = await connection.query('SELECT id FROM websites WHERE subdomain = ? LIMIT 1', [
        cleanSubdomain,
      ]);
      if (dupRows.length > 0) {
        connection.release();
        return res.status(409).json({
          success: false,
          message: `Subdomain "${cleanSubdomain}" đã tồn tại. Vui lòng chọn tên định danh khác.`,
        });
      }

      const resolvedName = String(name || cleanSubdomain).trim();
      let baseGlobalConfig = {
        siteName: resolvedName,
        primaryColor: '#2563eb',
        secondaryColor: '#0f172a',
        fontFamily: 'Inter',
        themeMode: 'light',
        introEffect: 'none',
        ...(global_config || globalConfig || {}),
      };
      let resolvedThumb = thumbnail_url ?? thumbnailUrl ?? null;

      // Chuẩn bị danh sách trang sẽ tạo
      let pagesToInsert = [];

      if (Array.isArray(initialPages) && initialPages.length > 0) {
        pagesToInsert = initialPages.map((p) => ({
          name: p.name || 'Home',
          slug: normalizePageSlug(p.slug || '/'),
          nodes_json: p.nodes_json || p.nodesJson || {
            root: { id: 'root', type: 'Container', parentId: null, props: {}, childrenIds: [] },
          },
          root_node_id: p.root_node_id || p.rootNodeId || 'root',
        }));
      } else if (templateId && templateId !== 'blank') {
        // 1) Ưu tiên tra cứu trong bảng `templates` trước
        const [tplRows] = await connection.query('SELECT * FROM templates WHERE id = ? LIMIT 1', [
          templateId,
        ]);

        if (tplRows.length > 0) {
          const tpl = tplRows[0];
          baseGlobalConfig = {
            ...parseJsonColumn(tpl.global_config, {}),
            ...(global_config || globalConfig || {}),
            siteName: resolvedName,
            themeMode: tpl.theme_mode || 'dark',
          };
          resolvedThumb = resolvedThumb || tpl.thumbnail_url || null;
          const tplPages = parseJsonColumn(tpl.pages_json, []);
          pagesToInsert = (Array.isArray(tplPages) ? tplPages : []).map((tp) => ({
            name: tp.name || 'Home',
            slug: normalizePageSlug(tp.slug || '/'),
            nodes_json: tp.nodes_json || {},
            root_node_id: tp.root_node_id || 'root',
          }));
        } else {
          // 2) Fallback: Thử tìm xem templateId có phải là id của một website mẫu trong DB không
          const [sourceSites] = await connection.query(
            'SELECT * FROM websites WHERE id = ? LIMIT 1',
            [templateId]
          );

          if (sourceSites.length > 0) {
            const srcSite = sourceSites[0];
            baseGlobalConfig = {
              ...parseJsonColumn(srcSite.global_config, {}),
              ...(global_config || globalConfig || {}),
              siteName: resolvedName,
            };
            resolvedThumb = resolvedThumb || srcSite.thumbnail_url || null;

            const [srcPages] = await connection.query('SELECT * FROM pages WHERE website_id = ?', [
              templateId,
            ]);
            pagesToInsert = srcPages.map((sp) => ({
              name: sp.name,
              slug: sp.slug,
              nodes_json: parseJsonColumn(sp.nodes_json, {}),
              root_node_id: sp.root_node_id || 'root',
            }));
          } else if (SERVER_TEMPLATE_BLUEPRINTS[templateId]) {
            const bp = SERVER_TEMPLATE_BLUEPRINTS[templateId];
            baseGlobalConfig = {
              ...baseGlobalConfig,
              ...bp.global_config,
              siteName: resolvedName,
            };
            resolvedThumb = resolvedThumb || bp.thumbnail_url || null;
            pagesToInsert = [
              {
                name: 'Home',
                slug: '/',
                nodes_json: bp.nodes,
                root_node_id: 'root',
              },
            ];
          }
        }
      }

      // Mặc định Trang trắng (Blank) nếu không khớp mẫu nào ở trên
      if (pagesToInsert.length === 0) {
        pagesToInsert = [
          {
            name: 'Home',
            slug: '/',
            root_node_id: 'root',
            nodes_json: {
              root: {
                id: 'root',
                type: 'Container',
                parentId: null,
                props: { paddingY: 0, paddingX: 0, backgroundColor: '#ffffff', maxWidth: '100%' },
                childrenIds: [],
              },
            },
          },
        ];
      }

      if (resolvedThumb) {
        baseGlobalConfig.thumbnailUrl = resolvedThumb;
      }

      await connection.beginTransaction();

      await connection.query(
        `INSERT INTO websites (id, business_id, name, subdomain, custom_domain, global_config, thumbnail_url, status, published_version)
         VALUES (?, ?, ?, ?, ?, ?, ?, 'draft', 'v1.0.0')`,
        [
          id,
          resolvedBusinessId,
          resolvedName,
          cleanSubdomain,
          custom_domain ?? customDomain ?? null,
          JSON.stringify(baseGlobalConfig),
          resolvedThumb,
        ]
      );

      for (const page of pagesToInsert) {
        await connection.query(
          `INSERT INTO pages (id, website_id, name, slug, nodes_json, root_node_id, is_published)
           VALUES (?, ?, ?, ?, ?, ?, FALSE)`,
          [
            crypto.randomUUID(),
            id,
            page.name,
            page.slug,
            JSON.stringify(page.nodes_json),
            page.root_node_id || 'root',
          ]
        );
      }

      await connection.commit();

      await syncObjectImagesToMedia(
        pool,
        resolvedBusinessId,
        { thumbnail_url: resolvedThumb, pages: pagesToInsert },
        'restaurant',
        resolvedName
      ).catch(() => {});

      const [createdRows] = await connection.query(
        `SELECT w.*, (SELECT COUNT(*) FROM pages p WHERE p.website_id = w.id) AS page_count
         FROM websites w WHERE w.id = ? LIMIT 1`,
        [id]
      );

      return res.status(201).json({
        success: true,
        message: `Đã tạo website "${resolvedName}" thành công.`,
        data: formatWebsiteRow(createdRows[0]),
      });
    } catch (error) {
      await connection.rollback();
      return next(error);
    } finally {
      connection.release();
    }
  },

  // POST /api/websites/:id/duplicate (Nhân bản toàn bộ Website & Pages)
  async duplicateWebsite(req, res, next) {
    const connection = await pool.getConnection();
    try {
      const { id } = req.params;
      const [sourceRows] = await connection.query('SELECT * FROM websites WHERE id = ? LIMIT 1', [id]);

      if (sourceRows.length === 0) {
        connection.release();
        return res.status(404).json({
          success: false,
          message: `Không tìm thấy website gốc với id "${id}" để nhân bản.`,
        });
      }

      const source = formatWebsiteRow(sourceRows[0]);
      const [sourcePages] = await connection.query(
        'SELECT name, slug, nodes_json, root_node_id FROM pages WHERE website_id = ? ORDER BY slug ASC',
        [id]
      );

      const newWebsiteId = crypto.randomUUID();
      const newSubdomain = await generateUniqueCopySubdomain(connection, source.subdomain);
      const newName = `${source.name} (Bản sao)`;
      const clonedConfig = {
        ...source.global_config,
        siteName: newName,
      };

      await connection.beginTransaction();

      await connection.query(
        `INSERT INTO websites (id, business_id, name, subdomain, custom_domain, global_config, thumbnail_url, status, published_version)
         VALUES (?, ?, ?, ?, NULL, ?, ?, 'draft', 'v1.0.0')`,
        [
          newWebsiteId,
          source.business_id,
          newName,
          newSubdomain,
          JSON.stringify(clonedConfig),
          source.thumbnail_url,
        ]
      );

      for (const page of sourcePages) {
        const parsedNodes = parseJsonColumn(page.nodes_json, {});
        await connection.query(
          `INSERT INTO pages (id, website_id, name, slug, nodes_json, root_node_id, is_published)
           VALUES (?, ?, ?, ?, ?, ?, FALSE)`,
          [
            crypto.randomUUID(),
            newWebsiteId,
            page.name,
            page.slug,
            JSON.stringify(parsedNodes),
            page.root_node_id || 'root',
          ]
        );
      }

      await connection.commit();

      await syncObjectImagesToMedia(
        pool,
        resolvedBusinessId,
        { thumbnail_url: resolvedThumb, pages: pagesToInsert },
        'restaurant',
        resolvedName
      ).catch(() => {});

      const [createdRows] = await connection.query(
        `SELECT w.*, (SELECT COUNT(*) FROM pages p WHERE p.website_id = w.id) AS page_count
         FROM websites w WHERE w.id = ? LIMIT 1`,
        [newWebsiteId]
      );

      return res.status(201).json({
        success: true,
        message: `Đã nhân bản thành công website "${newName}" (/site/${newSubdomain}).`,
        data: formatWebsiteRow(createdRows[0]),
      });
    } catch (error) {
      await connection.rollback();
      return next(error);
    } finally {
      connection.release();
    }
  },

  // PATCH / PUT /api/websites/:id (Cập nhật nhanh name, subdomain, status, global_config, thumbnail_url)
  async updateWebsite(req, res, next) {
    try {
      const { id } = req.params;
      const [existingRows] = await pool.query('SELECT * FROM websites WHERE id = ? LIMIT 1', [id]);

      if (existingRows.length === 0) {
        return res.status(404).json({
          success: false,
          message: `Không tìm thấy website với id "${id}".`,
        });
      }

      const current = formatWebsiteRow(existingRows[0]);

      const nextName =
        req.body.name !== undefined ? String(req.body.name).trim() || current.name : current.name;

      let nextSubdomain = current.subdomain;
      if (req.body.subdomain !== undefined) {
        const cleaned = sanitizeSubdomain(req.body.subdomain);
        if (!cleaned) {
          return res.status(400).json({
            success: false,
            message: 'Subdomain không hợp lệ.',
          });
        }

        if (cleaned !== current.subdomain) {
          const [dup] = await pool.query(
            'SELECT id FROM websites WHERE subdomain = ? AND id != ? LIMIT 1',
            [cleaned, id]
          );
          if (dup.length > 0) {
            return res.status(409).json({
              success: false,
              message: `Subdomain "${cleaned}" đã được sử dụng bởi một website khác.`,
            });
          }
          nextSubdomain = cleaned;
        }
      }

      const customDomainInput =
        req.body.custom_domain !== undefined ? req.body.custom_domain : req.body.customDomain;
      const nextCustomDomain =
        customDomainInput !== undefined ? customDomainInput || null : current.custom_domain;

      const thumbInput =
        req.body.thumbnail_url !== undefined ? req.body.thumbnail_url : req.body.thumbnailUrl;
      const nextThumbnail = thumbInput !== undefined ? thumbInput || null : current.thumbnail_url;

      const nextStatus =
        req.body.status && ['draft', 'published'].includes(req.body.status)
          ? req.body.status
          : current.status;

      const globalConfigInput =
        req.body.global_config !== undefined ? req.body.global_config : req.body.globalConfig;

      const mergedGlobalConfig = {
        ...current.global_config,
        ...(globalConfigInput || {}),
        siteName: nextName,
      };
      if (nextThumbnail) {
        mergedGlobalConfig.thumbnailUrl = nextThumbnail;
      } else {
        delete mergedGlobalConfig.thumbnailUrl;
      }

      await pool.query(
        `UPDATE websites
         SET name = ?, subdomain = ?, custom_domain = ?, global_config = ?, thumbnail_url = ?, status = ?
         WHERE id = ?`,
        [
          nextName,
          nextSubdomain,
          nextCustomDomain,
          JSON.stringify(mergedGlobalConfig),
          nextThumbnail,
          nextStatus,
          id,
        ]
      );

      // Nếu chuyển trạng thái sang published qua PATCH, đồng bộ luôn các trang sang is_published = TRUE
      if (nextStatus === 'published' && current.status !== 'published') {
        await pool.query('UPDATE pages SET is_published = TRUE WHERE website_id = ?', [id]);
      }

      if (nextThumbnail) {
        await syncObjectImagesToMedia(
          pool,
          current.business_id || 'biz-default',
          { thumbnail_url: nextThumbnail },
          'restaurant',
          `Ảnh đại diện ${nextName}`
        ).catch(() => {});
      }

      const [updatedRows] = await pool.query(
        `SELECT w.*, (SELECT COUNT(*) FROM pages p WHERE p.website_id = w.id) AS page_count
         FROM websites w WHERE w.id = ? LIMIT 1`,
        [id]
      );

      return res.json({
        success: true,
        message: 'Đã cập nhật thông tin website thành công.',
        data: formatWebsiteRow(updatedRows[0]),
      });
    } catch (error) {
      return next(error);
    }
  },

  // DELETE /api/websites/:id (Xóa website & cascade toàn bộ pages liên quan)
  async deleteWebsite(req, res, next) {
    try {
      const { id } = req.params;
      const [rows] = await pool.query('SELECT id, name FROM websites WHERE id = ? LIMIT 1', [id]);

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: `Không tìm thấy website với id "${id}" để xóa.`,
        });
      }

      await pool.query('DELETE FROM websites WHERE id = ?', [id]);

      return res.json({
        success: true,
        message: `Đã xóa vĩnh viễn website "${rows[0].name || id}".`,
        data: { id },
      });
    } catch (error) {
      return next(error);
    }
  },

  // GET /api/pages/:websiteId
  async listPagesByWebsite(req, res, next) {
    try {
      const { websiteId } = req.params;
      const [rows] = await pool.query(
        'SELECT id, website_id, name, slug, root_node_id, is_published, updated_at FROM pages WHERE website_id = ? ORDER BY slug ASC',
        [websiteId]
      );
      return res.json({ success: true, data: rows });
    } catch (error) {
      return next(error);
    }
  },

  // GET /api/pages/:websiteId/:slug
  async getPageBySlug(req, res, next) {
    try {
      const { websiteId, slug } = req.params;
      const normalizedSlug = normalizePageSlug(slug);

      const [rows] = await pool.query(
        'SELECT id, website_id, name, slug, nodes_json, root_node_id, is_published, updated_at FROM pages WHERE website_id = ? AND slug = ? LIMIT 1',
        [websiteId, normalizedSlug]
      );

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: `Không tìm thấy trang "${normalizedSlug}" thuộc website "${websiteId}".`,
        });
      }

      const page = rows[0];
      return res.json({
        success: true,
        data: {
          ...page,
          is_published: Boolean(page.is_published),
          nodes_json: parseJsonColumn(page.nodes_json, {}),
        },
      });
    } catch (error) {
      return next(error);
    }
  },

  // PUT /api/pages/:websiteId/:slug
  async upsertPageBySlug(req, res, next) {
    try {
      const { websiteId, slug } = req.params;
      const normalizedSlug = normalizePageSlug(slug);

      const nodesPayload = req.body.nodes_json !== undefined ? req.body.nodes_json : req.body.nodesJson;
      if (!nodesPayload || typeof nodesPayload !== 'object' || Array.isArray(nodesPayload)) {
        return res.status(400).json({
          success: false,
          message: 'Trường nodes_json (Object chứa Normalized AST nodes) là bắt buộc.',
        });
      }

      const rootNodeId = req.body.root_node_id || req.body.rootNodeId || 'root';
      const pageName = req.body.name ? String(req.body.name).trim() : null;

      const [websites] = await pool.query('SELECT id FROM websites WHERE id = ? LIMIT 1', [websiteId]);
      if (websites.length === 0) {
        return res.status(404).json({
          success: false,
          message: `Không tìm thấy website "${websiteId}".`,
        });
      }

      const newId = crypto.randomUUID();
      const insertName = pageName || formatSlugToName(normalizedSlug);
      const serializedNodes = JSON.stringify(nodesPayload);

      await pool.query(
        `INSERT INTO pages (id, website_id, name, slug, nodes_json, root_node_id, is_published)
         VALUES (?, ?, ?, ?, ?, ?, FALSE)
         ON DUPLICATE KEY UPDATE
           name = COALESCE(?, name),
           nodes_json = VALUES(nodes_json),
           root_node_id = VALUES(root_node_id),
           updated_at = CURRENT_TIMESTAMP`,
        [newId, websiteId, insertName, normalizedSlug, serializedNodes, rootNodeId, pageName]
      );

      // Chạm updated_at của bảng websites để danh sách "Website của tôi" luôn sắp xếp đúng website vừa chỉnh sửa lên đầu
      await pool.query('UPDATE websites SET updated_at = CURRENT_TIMESTAMP WHERE id = ?', [websiteId]);

      await syncObjectImagesToMedia(
        pool,
        'biz-default',
        nodesPayload,
        'restaurant',
        insertName
      ).catch(() => {});

      const [savedRows] = await pool.query(
        'SELECT id, website_id, name, slug, nodes_json, root_node_id, is_published, updated_at FROM pages WHERE website_id = ? AND slug = ? LIMIT 1',
        [websiteId, normalizedSlug]
      );

      const savedPage = savedRows[0];
      return res.json({
        success: true,
        message: 'Đã lưu cấu trúc trang thành công.',
        data: {
          ...savedPage,
          is_published: Boolean(savedPage.is_published),
          nodes_json: parseJsonColumn(savedPage.nodes_json, {}),
        },
      });
    } catch (error) {
      return next(error);
    }
  },

  // DELETE /api/pages/:websiteId/:slug
  async deletePageBySlug(req, res, next) {
    try {
      const { websiteId, slug } = req.params;
      const normalizedSlug = normalizePageSlug(slug);

      if (normalizedSlug === '/') {
        return res.status(400).json({
          success: false,
          message: 'Không thể xóa trang chủ mặc định ("/").',
        });
      }

      const [result] = await pool.query('DELETE FROM pages WHERE website_id = ? AND slug = ?', [
        websiteId,
        normalizedSlug,
      ]);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: `Không tìm thấy trang "${normalizedSlug}" để xóa.`,
        });
      }

      return res.json({
        success: true,
        message: `Đã xóa trang "${normalizedSlug}".`,
      });
    } catch (error) {
      return next(error);
    }
  },
};
