import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { pool } from '../config/database.js';
import { UPLOADS_DIR } from '../middlewares/upload.middleware.js';
import {
  VALID_MEDIA_CATEGORIES,
  sanitizeMediaCategory,
  isGenericMediaTitle,
  isValidImageAssetUrl,
  normalizeMediaUrlKey,
  lookupCuratedTitleByUrl,
  buildSystemTemplateMediaCatalog,
  findExistingMediaByNormalizedUrl,
  deduplicateBusinessMedia,
  insertMissingCatalogMedia,
} from '../utils/mediaUtils.js';

const DEFAULT_SEED_MEDIA = [
  {
    title: 'Không gian Nhà hàng Bistro & Đông Dương ấm cúng',
    category: 'restaurant',
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Thăn bò Ribeye & Wagyu nướng lửa gỗ sồi',
    category: 'restaurant',
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1300&q=85',
  },
  {
    title: 'Bàn tiệc Hải sản & Rượu vang tuyển chọn',
    category: 'restaurant',
    url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Mỳ Ý Hải Sản Sốt Cà Chua Nướng',
    category: 'restaurant',
    url: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Mỳ Ý Pasta tươi cán tay thủ công & Sốt San Marzano',
    category: 'restaurant',
    url: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Sảnh tiệc Bistro ánh đèn đồng cổ điển',
    category: 'restaurant',
    url: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1100&q=80',
  },
  {
    title: 'Bàn tiệc ẩm thực đương đại & Món đặc sản Bếp trưởng',
    category: 'restaurant',
    url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Trà đạo ấm gốm thủ công & Không gian Zen tĩnh lặng',
    category: 'restaurant',
    url: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Xiên nướng than trắng Binchotan & Mì Nhật Izakaya',
    category: 'restaurant',
    url: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Bàn tiệc Izakaya đêm & Bia thủ công Highball',
    category: 'restaurant',
    url: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Pizza Neapolitan nướng lò củi sồi 485°C',
    category: 'restaurant',
    url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Không gian Hair Salon & Spa cao cấp',
    category: 'salon',
    url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Phòng Spa trị liệu đá nóng & Thư giãn',
    category: 'salon',
    url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Không gian Văn phòng Doanh nghiệp & Agency hiện đại',
    category: 'business',
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Họp hoạch định chiến lược cùng đối tác B2B',
    category: 'business',
    url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
  },
];

function buildPublicUploadUrl(_req, fileName) {
  const encodedName = encodeURIComponent(fileName);
  if (process.env.BACKEND_PUBLIC_URL) {
    return `${process.env.BACKEND_PUBLIC_URL.replace(/\/+$/, '')}/uploads/${encodedName}`;
  }
  return `/uploads/${encodedName}`;
}

async function computeFileSha256(filePath) {
  try {
    const buf = await fs.readFile(filePath);
    return crypto.createHash('sha256').update(buf).digest('hex');
  } catch {
    return null;
  }
}

/**
 * Trả về danh sách URL ảnh duy nhất (đã loại trùng theo base URL) từ toàn bộ SYSTEM_TEMPLATES_SEED.
 */
export function extractTemplateImageUrls() {
  const catalog = buildSystemTemplateMediaCatalog(DEFAULT_SEED_MEDIA);
  return [...catalog.values()].map((item) => item.url);
}

/**
 * Xoá ảnh trùng lặp theo URL đã chuẩn hóa (`origin + pathname`, không tính query params),
 * giữ lại đúng 1 bản ghi duy nhất cho mỗi ảnh và không xoá file vật lý đang dùng trong `/uploads`.
 */
export async function deduplicateMedia(businessId) {
  const catalog = buildSystemTemplateMediaCatalog(DEFAULT_SEED_MEDIA);
  const res = await deduplicateBusinessMedia(pool, businessId, catalog);
  return res.deletedDuplicates;
}

/**
 * Đảm bảo thư viện media của doanh nghiệp chứa đầy đủ ảnh từ các mẫu giao diện mà không bao giờ tạo bản ghi trùng lặp.
 */
export async function ensureSeedMediaIfEmpty(businessId) {
  const [bizRows] = await pool.query('SELECT id FROM businesses WHERE id = ? LIMIT 1', [businessId]);
  if (bizRows.length === 0) return;

  const catalog = buildSystemTemplateMediaCatalog(DEFAULT_SEED_MEDIA);
  const { keptByKey } = await deduplicateBusinessMedia(pool, businessId, catalog);
  await insertMissingCatalogMedia(pool, businessId, catalog, keptByKey);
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

      if (rawCategory && rawCategory !== 'all' && VALID_MEDIA_CATEGORIES.has(rawCategory)) {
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

  // POST /api/media/upload (multipart/form-data) — Chặn trùng lặp file giống hệt nhau
  async uploadMediaFile(req, res, next) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'Vui lòng đính kèm file ảnh (field "file").',
        });
      }

      const businessId = String(req.body.businessId || 'biz-default').trim();
      const category = sanitizeMediaCategory(req.body.category);
      const fallbackTitle = path
        .basename(req.file.originalname || req.file.filename, path.extname(req.file.originalname || ''))
        .replace(/[-_]+/g, ' ')
        .trim();
      const title = String(req.body.title || fallbackTitle || 'Hình ảnh tải lên').trim();

      const newPhysicalPath = path.join(UPLOADS_DIR, path.basename(req.file.filename));
      const incomingHash = await computeFileSha256(newPhysicalPath);

      if (incomingHash) {
        const [existingUploads] = await pool.query(
          "SELECT * FROM media_files WHERE business_id = ? AND source_type = 'upload' AND file_name IS NOT NULL ORDER BY created_at ASC",
          [businessId]
        );
        for (const existing of existingUploads) {
          const existingPath = path.join(UPLOADS_DIR, path.basename(existing.file_name));
          if (existingPath === newPhysicalPath) continue;
          const existingHash = await computeFileSha256(existingPath);
          if (existingHash && existingHash === incomingHash) {
            // Xóa chỉ file tạm vừa upload mới, giữ nguyên 100% file vật lý của bản ghi gốc đang dùng
            await fs.unlink(newPhysicalPath).catch(() => {});
            return res.status(200).json({
              success: true,
              duplicate: true,
              message: 'Ảnh tải lên đã tồn tại trong thư viện (đã dùng bản ghi sẵn có).',
              data: existing,
            });
          }
        }
      }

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

  // POST /api/media hoặc POST /api/media/url (JSON body) — Chặn trùng lặp vĩnh viễn theo URL chuẩn hóa
  async addMediaByUrl(req, res, next) {
    try {
      const businessId = String(req.body.businessId || 'biz-default').trim();
      const rawUrl = String(req.body.url || '').trim();
      const category = sanitizeMediaCategory(req.body.category);
      const requestedTitle = String(req.body.title || '').trim();

      if (!rawUrl || (!/^https?:\/\/.+/i.test(rawUrl) && !rawUrl.startsWith('/uploads/'))) {
        return res.status(400).json({
          success: false,
          message: 'Đường dẫn Image URL không hợp lệ (cần bắt đầu bằng http://, https:// hoặc /uploads/).',
        });
      }

      if (!isValidImageAssetUrl(rawUrl)) {
        return res.status(400).json({
          success: false,
          message: 'Đường dẫn không phải tài nguyên hình ảnh hợp lệ.',
        });
      }

      // Kiểm tra trùng lặp theo khóa URL đã chuẩn hóa (bỏ query params ?w=...&q=...)
      const existing = await findExistingMediaByNormalizedUrl(pool, businessId, rawUrl);
      if (existing) {
        if (
          isGenericMediaTitle(existing.title) &&
          requestedTitle &&
          !isGenericMediaTitle(requestedTitle)
        ) {
          await pool.query('UPDATE media_files SET title = ? WHERE id = ?', [
            requestedTitle,
            existing.id,
          ]);
          existing.title = requestedTitle;
        }
        return res.status(200).json({
          success: true,
          duplicate: true,
          message: 'Ảnh đã tồn tại trong Thư viện Media (đã trả về bản ghi sẵn có).',
          data: existing,
        });
      }

      const id = crypto.randomUUID();
      const curatedTitle = lookupCuratedTitleByUrl(rawUrl);
      const finalTitle =
        (!isGenericMediaTitle(requestedTitle) && requestedTitle) ||
        curatedTitle ||
        requestedTitle ||
        'Hình ảnh từ liên kết URL';
      const isUploadPath = normalizeMediaUrlKey(rawUrl).startsWith('/uploads/');
      const fileName = isUploadPath
        ? path.basename(normalizeMediaUrlKey(rawUrl))
        : null;

      await pool.query(
        `INSERT INTO media_files (id, business_id, title, category, url, file_name, source_type)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [id, businessId, finalTitle, category, rawUrl, fileName, isUploadPath ? 'upload' : 'url']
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

      // Chỉ xóa file vật lý trong /uploads nếu KHÔNG CÒN bất kỳ bản ghi nào khác đang tham chiếu tới file_name này
      if (target.source_type === 'upload' && target.file_name) {
        const safeFileName = path.basename(target.file_name);
        const [refRows] = await pool.query(
          'SELECT COUNT(*) AS cnt FROM media_files WHERE file_name = ?',
          [safeFileName]
        );
        const stillReferenced = Number(refRows[0]?.cnt || 0) > 0;
        if (!stillReferenced) {
          const physicalPath = path.join(UPLOADS_DIR, safeFileName);
          await fs.unlink(physicalPath).catch(() => {});
        }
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

  // POST /api/media/deduplicate - Dọn dẹp ảnh trùng lặp theo khóa URL chuẩn hóa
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
