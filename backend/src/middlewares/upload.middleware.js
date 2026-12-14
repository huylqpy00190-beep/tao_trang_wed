import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import multer from 'multer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const UPLOADS_DIR = path.resolve(__dirname, '../../uploads');

// Đảm bảo thư mục backend/uploads luôn tồn tại
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
const ALLOWED_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const safeExt = ALLOWED_EXTENSIONS.has(ext) ? ext : '.jpg';
    const uniqueName = `${Date.now()}-${crypto.randomBytes(5).toString('hex')}${safeExt}`;
    cb(null, uniqueName);
  },
});

function imageFileFilter(_req, file, cb) {
  const ext = path.extname(file.originalname || '').toLowerCase();
  const mime = (file.mimetype || '').toLowerCase();

  if (!ALLOWED_EXTENSIONS.has(ext) || !ALLOWED_MIMES.has(mime)) {
    const err = new Error('Định dạng ảnh không hợp lệ. Chỉ cho phép .jpg, .jpeg, .png, .webp, .gif.');
    err.status = 400;
    return cb(err, false);
  }

  return cb(null, true);
}

const multerInstance = multer({
  storage,
  fileFilter: imageFileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
  },
});

/**
 * Middleware nhận 1 file ảnh ở field `file` kèm xử lý thông báo lỗi chuẩn JSON
 */
export function uploadSingleImage(req, res, next) {
  const handler = multerInstance.single('file');
  handler(req, res, (err) => {
    if (!err) return next();

    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          message: 'Dung lượng ảnh vượt quá giới hạn tối đa 5MB.',
        });
      }
      return res.status(400).json({
        success: false,
        message: `Lỗi tải file: ${err.message}`,
      });
    }

    return res.status(err.status || 400).json({
      success: false,
      message: err.message || 'Không thể tải ảnh lên máy chủ.',
    });
  });
}
