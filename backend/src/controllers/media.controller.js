import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { pool } from '../config/database.js';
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

function buildPublicUploadUrl(req, fileName) {
  const baseUrl =
    process.env.BACKEND_PUBLIC_URL || `${req.protocol}://${req.get('host') || 'localhost:4000'}`;
  return `${baseUrl.replace(/\/+$/, '')}/uploads/${encodeURIComponent(fileName)}`;
}

/**
 * Tự động khởi tạo ảnh mẫu mặc định vào MySQL nếu bảng media_files của doanh nghiệp đang trống
 */
async function ensureSeedMediaIfEmpty(businessId) {
  const [countRows] = await pool.query(
    'SELECT COUNT(*) AS total FROM media_files WHERE business_id = ?',
    [businessId]
  );

  if (Number(countRows[0]?.total || 0) > 0) return;

  // Đảm bảo business tồn tại trước khi chèn khóa ngoại
  const [bizRows] = await pool.query('SELECT id FROM businesses WHERE id = ? LIMIT 1', [businessId]);
  if (bizRows.length === 0) return;

  const values = DEFAULT_SEED_MEDIA.map((item) => [
    crypto.randomUUID(),
    businessId,
    item.title,
    item.category,
    item.url,
    null,
    'url',
  ]);

  await pool.query(
    `INSERT INTO media_files (id, business_id, title, category, url, file_name, source_type)
     VALUES ?`,
    [values]
  );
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
      return res.json({ success: true, data: rows });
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
};
