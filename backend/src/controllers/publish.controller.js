import { pool, parseJsonColumn } from '../config/database.js';
import { normalizePageSlug } from './website.controller.js';

/**
 * Tăng số phiên bản xuất bản tự động (vd: v1.0.0 -> v1.0.1)
 */
function bumpPatchVersion(currentVersion = 'v1.0.0') {
  const match = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(currentVersion).trim());
  if (!match) return 'v1.0.1';
  const [, major, minor, patch] = match;
  return `v${major}.${minor}.${Number(patch) + 1}`;
}

/**
 * Controller xuất bản Website & phục vụ dữ liệu trang Public (/site/:subdomain/:slug?)
 */
export const publishController = {
  // POST /api/websites/:id/publish
  async publishWebsite(req, res, next) {
    const connection = await pool.getConnection();
    try {
      const { id } = req.params;
      const requestedVersion = req.body?.published_version || req.body?.publishedVersion;

      const [websites] = await connection.query('SELECT * FROM websites WHERE id = ? LIMIT 1', [id]);
      if (websites.length === 0) {
        connection.release();
        return res.status(404).json({
          success: false,
          message: `Không tìm thấy website với id "${id}" để xuất bản.`,
        });
      }

      const currentWebsite = websites[0];
      const [pages] = await connection.query('SELECT id FROM pages WHERE website_id = ?', [id]);
      if (pages.length === 0) {
        connection.release();
        return res.status(400).json({
          success: false,
          message: 'Website chưa có trang nào để xuất bản.',
        });
      }

      const nextVersion =
        requestedVersion ||
        (currentWebsite.status === 'published'
          ? bumpPatchVersion(currentWebsite.published_version)
          : currentWebsite.published_version || 'v1.0.0');

      await connection.beginTransaction();

      await connection.query(
        `UPDATE websites
         SET status = 'published', published_version = ?
         WHERE id = ?`,
        [nextVersion, id]
      );

      await connection.query(
        `UPDATE pages
         SET is_published = TRUE
         WHERE website_id = ?`,
        [id]
      );

      await connection.commit();

      const [updatedWebsites] = await connection.query('SELECT * FROM websites WHERE id = ? LIMIT 1', [id]);
      const [publishedPages] = await connection.query(
        'SELECT id, name, slug, root_node_id, is_published, updated_at FROM pages WHERE website_id = ? ORDER BY slug ASC',
        [id]
      );

      const updatedWebsite = updatedWebsites[0];
      return res.json({
        success: true,
        message: `Xuất bản website "${updatedWebsite.subdomain}" thành công (${nextVersion}).`,
        data: {
          ...updatedWebsite,
          global_config: parseJsonColumn(updatedWebsite.global_config, {}),
          pages: publishedPages.map((p) => ({ ...p, is_published: Boolean(p.is_published) })),
        },
      });
    } catch (error) {
      await connection.rollback();
      return next(error);
    } finally {
      connection.release();
    }
  },

  // GET /api/public/site/:subdomain/:slug? hoặc GET /api/public/site?subdomain=...&slug=...&preview=1
  async getPublishedSite(req, res, next) {
    try {
      const explicitSubdomain = req.params.subdomain || req.query.subdomain;
      const explicitDomain = req.query.domain;
      const subdomain = explicitSubdomain || req.tenant?.subdomain;
      const customDomain = explicitDomain || (explicitSubdomain ? null : req.tenant?.customDomain);
      const rawSlug = req.params.slug !== undefined ? req.params.slug : req.query.slug || '/';
      const targetSlug = normalizePageSlug(rawSlug);
      const isPreview = req.query.preview === '1' || req.query.preview === 'true';

      if (!subdomain && !customDomain) {
        return res.status(400).json({
          success: false,
          code: 'MISSING_TENANT',
          message: 'Thiếu thông tin subdomain hoặc custom domain.',
        });
      }

      const [websites] = await pool.query(
        customDomain
          ? 'SELECT * FROM websites WHERE custom_domain = ? LIMIT 1'
          : 'SELECT * FROM websites WHERE subdomain = ? LIMIT 1',
        [customDomain || subdomain]
      );

      if (websites.length === 0) {
        return res.status(404).json({
          success: false,
          code: 'WEBSITE_NOT_FOUND',
          message: `Không tìm thấy website "${customDomain || subdomain}".`,
        });
      }

      const website = websites[0];

      if (!isPreview && website.status !== 'published') {
        return res.status(403).json({
          success: false,
          code: 'WEBSITE_NOT_PUBLISHED',
          subdomain: website.subdomain,
          message: `Website "${website.subdomain}" hiện đang ở chế độ Bản nháp (chưa xuất bản).`,
        });
      }

      const [businesses] = await pool.query('SELECT * FROM businesses WHERE id = ? LIMIT 1', [website.business_id]);
      const [pages] = await pool.query(
        isPreview
          ? 'SELECT id, name, slug, nodes_json, root_node_id, is_published, updated_at FROM pages WHERE website_id = ? ORDER BY slug ASC'
          : 'SELECT id, name, slug, nodes_json, root_node_id, is_published, updated_at FROM pages WHERE website_id = ? AND is_published = TRUE ORDER BY slug ASC',
        [website.id]
      );

      const matchedPage = pages.find((p) => p.slug === targetSlug) || null;

      if (!matchedPage) {
        return res.status(404).json({
          success: false,
          code: 'PAGE_NOT_FOUND',
          message: `Trang "${targetSlug}" chưa tồn tại hoặc chưa xuất bản trên website "${website.subdomain}".`,
          data: {
            website: {
              ...website,
              global_config: parseJsonColumn(website.global_config, {}),
            },
            business: businesses[0] || null,
            pages: pages.map((p) => ({
              id: p.id,
              name: p.name,
              slug: p.slug,
              root_node_id: p.root_node_id,
            })),
          },
        });
      }

      return res.json({
        success: true,
        data: {
          isPreview,
          website: {
            ...website,
            global_config: parseJsonColumn(website.global_config, {}),
          },
          business: businesses[0] || null,
          pages: pages.map((p) => ({
            id: p.id,
            name: p.name,
            slug: p.slug,
            root_node_id: p.root_node_id,
            updated_at: p.updated_at,
          })),
          currentPage: {
            id: matchedPage.id,
            name: matchedPage.name,
            slug: matchedPage.slug,
            root_node_id: matchedPage.root_node_id || 'root',
            nodes_json: parseJsonColumn(matchedPage.nodes_json, {}),
            updated_at: matchedPage.updated_at,
          },
        },
      });
    } catch (error) {
      return next(error);
    }
  },
};
