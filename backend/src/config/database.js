import mysql from 'mysql2/promise';
import { SYSTEM_TEMPLATES_SEED } from './templateSeeds.js';

/**
 * Khởi tạo MySQL 8.0 Connection Pool qua mysql2/promise
 * Mặc định kết nối tới container `DB_HOST=mysql_db` trên Docker network `builder_network`
 */
const dbConfig = {
  host: process.env.DB_HOST || 'mysql_db',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'builder_user',
  password: process.env.DB_PASSWORD || 'builder_password',
  database: process.env.DB_NAME || 'webbuilder_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4',
  // Bắt buộc với MySQL 8.0+ (caching_sha2_password) khi kết nối qua mạng nội bộ Docker không bật TLS
  allowPublicKeyRetrieval: process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL !== 'false',
};

export const pool = mysql.createPool(dbConfig);

/**
 * Đảm bảo trường JSON trả về từ MySQL luôn là Object/Array hợp lệ
 */
export function parseJsonColumn(value, fallback = {}) {
  if (value === null || value === undefined) return fallback;
  if (typeof value === 'object') return value;
  if (typeof value === 'string') {
    try {
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  }
  return fallback;
}

/**
 * Tự động chạy migration nhẹ tạo bảng `media_files` và bổ sung cột `name`, `thumbnail_url`
 * vào bảng `websites` nếu chạy trên volume MySQL khởi tạo từ các giai đoạn trước.
 */
export async function runAutoMigrations() {
  // 1. Đảm bảo 3 bảng cốt lõi luôn tồn tại
  await pool.query(`
    CREATE TABLE IF NOT EXISTS businesses (
      id VARCHAR(36) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      industry VARCHAR(50) NOT NULL DEFAULT 'restaurant',
      email VARCHAR(255),
      phone VARCHAR(50),
      address TEXT,
      logo_url TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS websites (
      id VARCHAR(36) PRIMARY KEY,
      business_id VARCHAR(36) NOT NULL,
      name VARCHAR(255) NOT NULL DEFAULT 'Website của tôi',
      subdomain VARCHAR(100) UNIQUE NOT NULL,
      custom_domain VARCHAR(255) UNIQUE NULL,
      global_config JSON NOT NULL,
      thumbnail_url TEXT NULL,
      status ENUM('draft', 'published') DEFAULT 'draft',
      published_version VARCHAR(20) DEFAULT 'v1.0.0',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_websites_business_id (business_id),
      CONSTRAINT fk_websites_business
        FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS pages (
      id VARCHAR(36) PRIMARY KEY,
      website_id VARCHAR(36) NOT NULL,
      name VARCHAR(100) NOT NULL,
      slug VARCHAR(100) NOT NULL,
      nodes_json JSON NOT NULL,
      root_node_id VARCHAR(50) NOT NULL DEFAULT 'root',
      is_published BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      UNIQUE KEY unique_website_slug (website_id, slug),
      CONSTRAINT fk_pages_website
        FOREIGN KEY (website_id) REFERENCES websites(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS media_files (
      id VARCHAR(36) PRIMARY KEY,
      business_id VARCHAR(36) NOT NULL,
      title VARCHAR(255) NOT NULL,
      category VARCHAR(50) DEFAULT 'general',
      url TEXT NOT NULL,
      file_name VARCHAR(255) NULL,
      source_type ENUM('upload', 'url') DEFAULT 'upload',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_media_files_business_category (business_id, category),
      CONSTRAINT fk_media_files_business
        FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  // Bổ sung cột `name` và `thumbnail_url` cho bảng `websites` một cách an toàn (nếu bảng cũ chưa có)
  const alterStatements = [
    "ALTER TABLE websites ADD COLUMN name VARCHAR(255) NOT NULL DEFAULT 'Website của tôi' AFTER business_id",
    'ALTER TABLE websites ADD COLUMN thumbnail_url TEXT NULL AFTER global_config',
  ];

  for (const sql of alterStatements) {
    try {
      await pool.query(sql);
    } catch (err) {
      if (err.code !== 'ER_DUP_FIELDNAME') {
        console.warn('[Migration Warning]', err.message);
      }
    }
  }

  // Tạo bảng `templates` nếu chưa có và tự động nạp/cập nhật 4 Mẫu Hệ Thống chuẩn
  await pool.query(`
    CREATE TABLE IF NOT EXISTS templates (
      id VARCHAR(36) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      description TEXT,
      industry VARCHAR(50) NOT NULL,
      theme_mode ENUM('dark', 'light') DEFAULT 'dark',
      thumbnail_url TEXT,
      is_system BOOLEAN DEFAULT TRUE,
      global_config JSON NOT NULL,
      pages_json JSON NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_templates_industry_system (industry, is_system)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  for (const tpl of SYSTEM_TEMPLATES_SEED) {
    await pool.query(
      `INSERT INTO templates (id, name, description, industry, theme_mode, thumbnail_url, is_system, global_config, pages_json)
       VALUES (?, ?, ?, ?, ?, ?, TRUE, ?, ?)
       ON DUPLICATE KEY UPDATE
         name = VALUES(name),
         description = VALUES(description),
         industry = VALUES(industry),
         theme_mode = VALUES(theme_mode),
         thumbnail_url = VALUES(thumbnail_url),
         global_config = VALUES(global_config),
         pages_json = VALUES(pages_json)`,
      [
        tpl.id,
        tpl.name,
        tpl.description,
        tpl.industry,
        tpl.theme_mode,
        tpl.thumbnail_url,
        JSON.stringify(tpl.global_config),
        JSON.stringify(tpl.pages_json),
      ]
    );
  }

  // Đảm bảo luôn có ít nhất hồ sơ doanh nghiệp mặc định `biz-default` và website `web-default`
  await pool.query(
    `INSERT IGNORE INTO businesses (id, name, industry, email, phone, address, logo_url)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      'biz-default',
      'La Maison Bistro',
      'restaurant',
      'contact@lamaison.vn',
      '0901 234 567',
      '128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
      'https://placehold.co/160x48/0f172a/ffffff?text=La+Maison',
    ]
  );

  const [siteCountRows] = await pool.query('SELECT COUNT(*) AS total FROM websites WHERE business_id = ?', [
    'biz-default',
  ]);
  if (Number(siteCountRows[0]?.total || 0) === 0) {
    const starterTpl = SYSTEM_TEMPLATES_SEED[1]; // Nhà hàng Ẩm thực
    await pool.query(
      `INSERT IGNORE INTO websites (id, business_id, name, subdomain, global_config, thumbnail_url, status, published_version)
       VALUES (?, ?, ?, ?, ?, ?, 'published', 'v1.0.0')`,
      [
        'web-default',
        'biz-default',
        'La Maison Bistro — Trang chính',
        'lamaison',
        JSON.stringify({ ...starterTpl.global_config, siteName: 'La Maison Bistro — Trang chính' }),
        starterTpl.thumbnail_url,
      ]
    );
    await pool.query(
      `INSERT IGNORE INTO pages (id, website_id, name, slug, nodes_json, root_node_id, is_published)
       VALUES (?, ?, 'Home', '/', ?, 'root', TRUE)`,
      ['page-home-default', 'web-default', JSON.stringify(starterTpl.pages_json[0].nodes_json)]
    );
  }
}

/**
 * Kiểm tra kết nối tới MySQL khi khởi động server & thực thi auto-migration
 */
export async function verifyDatabaseConnection(retries = 5, delayMs = 2000) {
  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      const connection = await pool.getConnection();
      await connection.ping();
      connection.release();
      console.log(`[MySQL] Đã kết nối thành công tới ${dbConfig.host}:${dbConfig.port}/${dbConfig.database}`);
      await runAutoMigrations();
      console.log('[MySQL] Đã đồng bộ schema (bao gồm bảng media_files).');
      return true;
    } catch (error) {
      console.warn(
        `[MySQL] Lần thử ${attempt}/${retries} kết nối ${dbConfig.host}:${dbConfig.port} thất bại: ${error.message}`
      );
      if (attempt < retries) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }
  return false;
}

export default pool;
