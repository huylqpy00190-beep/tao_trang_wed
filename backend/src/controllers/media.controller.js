import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { pool } from '../config/database.js';
import { SYSTEM_TEMPLATES_SEED } from '../config/templateSeeds.js';
import { UPLOADS_DIR } from '../middlewares/upload.middleware.js';

const VALID_CATEGORIES = new Set(['restaurant', 'salon', 'business', 'general']);

const DEFAULT_SEED_MEDIA = [
  {
    title: 'Không gian Nhà hàng Bistro Ấm Cúng',
    category: 'restaurant',
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Thăn Ngoại Bò Wagyu Nướng Than Hoa',
    category: 'restaurant',
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Quầy Rượu Vang & Cocktail Thủ Công',
    category: 'restaurant',
    url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Không gian Salon & Spa Cao Cấp',
    category: 'salon',
    url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Liệu Trình Chăm Sóc & Thư Giãn Spa',
    category: 'salon',
    url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Văn Phòng Doanh Nghiệp Hiện Đại',
    category: 'business',
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Họp Chiến Lược & Tư Vấn Đối Tác',
    category: 'business',
    url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
  },
];

function sanitizeCategory(raw) {
  const clean = String(raw || 'general').trim().toLowerCase();
  return VALID_CATEGORIES.has(clean) ? clean : 'general';
}

function buildPublicUploadUrl(_req, fileName) {
  const encodedName = encodeURIComponent(fileName);
  if (process.env.BACKEND_PUBLIC_URL) {
    return `${process.env.BACKEND_PUBLIC_URL.replace(/\/+$/, '')}/uploads/${encodedName}`;
  }
  return `/uploads/${encodedName}`;
}

/**
 * Duyệt đệ quy toàn bộ cấu trúc mẫu giao diện để thu thập mọi URL hình ảnh.
 */
const URL_RE = /^https?:\/\/\S+$/i;
const NON_IMAGE_DOMAINS = new Set([
  'youtube.com',
  'www.youtube.com',
  'youtu.be',
  'openstreetmap.org',
  'www.openstreetmap.org',
  'facebook.com',
  'www.facebook.com',
  'instagram.com',
  'www.instagram.com',
  'maps.google.com',
  'maps.googleapis.com',
  'maps.gstatic.com',
]);

function isImageUrl(url) {
  if (!URL_RE.test(url)) return false;
  try {
    const host = new URL(url).hostname.replace(/^www\./, '');
    return !NON_IMAGE_DOMAINS.has(host);
  } catch {
    return false;
  }
}

function collectImageUrls(value, urls = new Set()) {
  if (value === null || value === undefined) return urls;
  if (typeof value === 'string') {
    if (isImageUrl(value)) urls.add(value);
    return urls;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectImageUrls(item, urls);
    return urls;
  }
  if (typeof value === 'object') {
    for (const key of Object.keys(value)) collectImageUrls(value[key], urls);
  }
  return urls;
}

/**
 * Trả về danh sách URL ảnh duy nhất từ toàn bộ SYSTEM_TEMPLATES_SEED (9 mẫu nhà hàng + 2 mẫu đa ngành).
 */
export function extractTemplateImageUrls() {
  const urls = new Set();
  for (const tpl of SYSTEM_TEMPLATES_SEED) {
    if (tpl.thumbnail_url) collectImageUrls(tpl.thumbnail_url, urls);
    if (tpl.pages_json) collectImageUrls(tpl.pages_json, urls);
  }
  return [...urls];
}

/**
 * Đảm bảo thư viện media của doanh nghiệp đã chứa ảnh mẫu mặc định và tất cả ảnh từ các mẫu giao diện.
 * Chèn chỉ những URL chưa tồn tại (idempotent, không tạo trùng lặp).
 */
export async function ensureSeedMediaIfEmpty(businessId) {
  // Đảm bảo business tồn tại trước khi chèn khóa ngoại
  const [bizRows] = await pool.query('SELECT id FROM businesses WHERE id = ? LIMIT 1', [businessId]);
  if (bizRows.length === 0) return;

  // Dọn dẹp ảnh trùng lặp trước khi nạp seed
  await deduplicateMedia(businessId);

  const [existingRows] = await pool.query('SELECT url FROM media_files WHERE business_id = ?', [
    businessId,
  ]);
  const existingUrls = new Set(existingRows.map((r) => r.url));

  const defaultUrls = DEFAULT_SEED_MEDIA.map((item) => item.url);
  const templateUrls = extractTemplateImageUrls();
  const allUrls = [...new Set([...defaultUrls, ...templateUrls])].filter((u) => !existingUrls.has(u));

  if (allUrls.length === 0) return;

  const values = allUrls.map((url) => {
    const seedItem = DEFAULT_SEED_MEDIA.find((d) => d.url === url);
    return [
      crypto.randomUUID(),
      businessId,
      seedItem ? seedItem.title : 'Hình ảnh mẫu từ giao diện',
      seedItem ? seedItem.category : 'restaurant',
      url,
      null,
      'url',
    ];
  });

  await pool.query(
    `INSERT INTO media_files (id, business_id, title, category, url, file_name, source_type)
     VALUES ?`,
    [values]
  );
}

/**
 * Xoá ảnh trùng lặp theo URL trong cùng business_id, giữ lại bản ghi cũ nhất (created_at sớm nhất).
 * Trả về số lượng bản ghi đã xoá.
 */
export async function deduplicateMedia(businessId) {
  const [dupRows] = await pool.query(
    `SELECT url, COUNT(*) AS cnt, MIN(created_at) AS min_created
     FROM media_files
     WHERE business_id = ?
     GROUP BY url
     HAVING COUNT(*) > 1`,
    [businessId]
  );

  let deleted = 0;
  for (const dup of dupRows) {
    const [delResult] = await pool.query(
      `DELETE FROM media_files
       WHERE business_id = ? AND url = ? AND created_at > ?`,
      [businessId, dup.url, dup.min_created]
    );
    deleted += delResult.affectedRows || 0;
  }
  return deleted;
}

/**
 * Controller Quản lý Thư viện Media (`media_files`)
 */
export const mediaController = {
  // GET /api/media?businessId=...&category=...
  async listMedia(req, res, next) {
    try {
      const businessId = String(req.query.businessId || 'biz-default').trim();
      const rawCategory = String(req.query.category || '').trim().toLowerCase();

      await ensureSeedMediaIfEmpty(businessId);

      let sql =
        'SELECT id, business_id, title, category, url, file_name, source_type, created_at FROM media_files WHERE business_id = ?';
      const params = [businessId];

      if (rawCategory && rawCategory !== 'all' && VALID_CATEGORIES.has(rawCategory)) {
        sql += ' AND category = ?';
        params.push(rawCategory);
      }

      sql += ' ORDER BY created_at DESC';

      const [rows] = await pool.query(sql, params);
      const normalizedRows = rows.map((row) => {
        if (
          row.source_type === 'upload' &&
          row.file_name &&
          !process.env.BACKEND_PUBLIC_URL &&
          /^https?:\/\/(localhost|127\.0\.0\.1|backend)(:\d+)?\/uploads\//i.test(row.url || '')
        ) {
          return { ...row, url: `/uploads/${encodeURIComponent(row.file_name)}` };
        }
        return row;
      });
      return res.json({ success: true, data: normalizedRows });
    } catch (error) {
      return next(error);
    }
  },

  // POST /api/media/upload (multipart/form-data)
  async uploadMediaFile(req, res, next) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'Vui lòng đính kèm file ảnh (field "file").',
        });
      }

      const businessId = String(req.body.businessId || 'biz-default').trim();
      const category = sanitizeCategory(req.body.category);
      const fallbackTitle = path
        .basename(req.file.originalname || req.file.filename, path.extname(req.file.originalname || ''))
        .replace(/[-_]+/g, ' ')
        .trim();
      const title = String(req.body.title || fallbackTitle || 'Hình ảnh tải lên').trim();

      const id = crypto.randomUUID();
      const fileName = req.file.filename;
      const fullUrl = buildPublicUploadUrl(req, fileName);

      await pool.query(
        `INSERT INTO media_files (id, business_id, title, category, url, file_name, source_type)
         VALUES (?, ?, ?, ?, ?, ?, 'upload')`,
        [id, businessId, title, category, fullUrl, fileName]
      );

      const [rows] = await pool.query('SELECT * FROM media_files WHERE id = ? LIMIT 1', [id]);
      return res.status(201).json({
        success: true,
        message: 'Tải ảnh lên thành công.',
        data: rows[0],
      });
    } catch (error) {
      return next(error);
    }
  },

  // POST /api/media/url (JSON body)
  async addMediaByUrl(req, res, next) {
    try {
      const businessId = String(req.body.businessId || 'biz-default').trim();
      const rawUrl = String(req.body.url || '').trim();
      const category = sanitizeCategory(req.body.category);
      const title = String(req.body.title || 'Hình ảnh từ liên kết URL').trim();

      if (!rawUrl || !/^https?:\/\/.+/i.test(rawUrl)) {
        return res.status(400).json({
          success: false,
          message: 'Đường dẫn Image URL không hợp lệ (cần bắt đầu bằng http:// hoặc https://).',
        });
      }

      const id = crypto.randomUUID();

      await pool.query(
        `INSERT INTO media_files (id, business_id, title, category, url, file_name, source_type)
         VALUES (?, ?, ?, ?, ?, NULL, 'url')`,
        [id, businessId, title, category, rawUrl]
      );

      const [rows] = await pool.query('SELECT * FROM media_files WHERE id = ? LIMIT 1', [id]);
      return res.status(201).json({
        success: true,
        message: 'Đã thêm ảnh từ URL vào thư viện.',
        data: rows[0],
      });
    } catch (error) {
      return next(error);
    }
  },

  // DELETE /api/media/:id
  async deleteMedia(req, res, next) {
    try {
      const { id } = req.params;
      const [rows] = await pool.query('SELECT * FROM media_files WHERE id = ? LIMIT 1', [id]);

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: `Không tìm thấy ảnh với id "${id}".`,
        });
      }

      const target = rows[0];
      await pool.query('DELETE FROM media_files WHERE id = ?', [id]);

      // Nếu là file upload vật lý, xóa khỏi thư mục backend/uploads/
      if (target.source_type === 'upload' && target.file_name) {
        const safeFileName = path.basename(target.file_name);
        const physicalPath = path.join(UPLOADS_DIR, safeFileName);
        await fs.unlink(physicalPath).catch(() => {
          // Bỏ qua nếu file vật lý đã bị xóa trước đó
        });
      }

      return res.json({
        success: true,
        message: 'Đã xóa ảnh khỏi thư viện.',
        data: { id },
      });
    } catch (error) {
      return next(error);
    }
  },

  // POST /api/media/deduplicate - Dọn dẹp ảnh trùng lặp theo URL, giữ lại bản ghi cũ nhất
  async deduplicateMediaEndpoint(req, res, next) {
    try {
      const businessId = String(req.body.businessId || 'biz-default').trim();
      const deleted = await deduplicateMedia(businessId);
      return res.json({
        success: true,
        message: `Đã dọn dẹp ${deleted} ảnh trùng lặp.`,
        data: { deletedCount: deleted },
      });
    } catch (error) {
      return next(error);
    }
  },
};
