/**
 * Script Quét Nguồn Ảnh Toàn Hệ Thống, Bổ Sung Vào Thư Viện Media & Dọn Sạch Trùng Lặp (Idempotent)
 *
 * Nguồn quét toàn diện (Bước 1):
 *   1. Toàn bộ file định nghĩa Template / Preset ở Frontend (`presets1to5.js`, `presets6to9.js`, `presets10to12.js`,
 *      `templatesApi.js`, `WebsiteCoverPicker.jsx`, `mediaApi.js`) & Backend (`templateSeeds.js`, `website.controller.js`, `media.controller.js`).
 *   2. Toàn bộ ảnh mặc định trong Component Registry (12 Hero Banner + 50 block còn lại + 5 legacy Hero*).
 *   3. Toàn bộ JSON trang (`pages.nodes_json`), `websites.thumbnail_url`, `websites.global_config` và `templates` (kể cả mẫu custom) trong MySQL.
 *
 * Quy trình MySQL an toàn (Bước 2):
 *   1. Backup toàn bộ bảng `media_files` hiện tại ra JSON trong `backend/backups/`.
 *   2. Xóa trùng dữ liệu hiện có theo khóa URL chuẩn hóa (`origin + pathname`, không kèm query params `?w=...`),
 *      giữ lại đúng 1 bản ghi duy nhất/ảnh (không bao giờ xóa file vật lý đang dùng trong `/uploads`).
 *   3. Thêm đầy đủ các ảnh còn thiếu với `category` đúng ngữ cảnh, `title` mô tả tiếng Việt rõ ràng và `source_type` chuẩn.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';
import { SYSTEM_TEMPLATES_SEED } from '../src/config/templateSeeds.js';
import {
  isValidImageAssetUrl,
  normalizeMediaUrlKey,
  collectContextualMediaFromObject,
  finalizeScannedMediaCatalog,
  deduplicateBusinessMedia,
  insertMissingCatalogMedia,
} from '../src/utils/mediaUtils.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BACKEND_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(BACKEND_ROOT, '..');
const FRONTEND_SRC = path.resolve(REPO_ROOT, 'frontend/src');
const BACKUP_DIR = path.resolve(BACKEND_ROOT, 'backups');

function parseJsonSafe(val, fallback = {}) {
  if (val === null || val === undefined) return fallback;
  if (typeof val === 'object') return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

/**
 * Quét mã nguồn JS/JSX trong thư mục Frontend (khi chạy cả ở máy host hoặc container)
 * để bắt trọn 100% ảnh mặc định trong 12 Hero Banner + 50 block Component Registry + Presets.
 */
function scanJsxSourceTree(targetDir, catalog) {
  if (!fs.existsSync(targetDir)) return 0;
  let scannedFiles = 0;

  function walkDir(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== 'node_modules' && entry.name !== 'dist') {
          walkDir(fullPath);
        }
        continue;
      }
      if (!/\.(js|jsx)$/.test(entry.name)) continue;
      scannedFiles += 1;

      const content = fs.readFileSync(fullPath, 'utf8');
      const inferredCategory =
        /salon/i.test(entry.name)
          ? 'salon'
          : /business|agency/i.test(entry.name)
            ? 'business'
            : 'restaurant';

      // Ghép cặp thông minh giữa URL ảnh và trường mô tả gần nhất trong cùng object literal (`caption`, `cap`, `name`, `title`, `label`)
      const objectSnippets =
        content.match(/\{[^{}]{8,650}(?:https?:\/\/[^\s"'`<>),;]+|\/uploads\/[^\s"'`<>),;]+)[^{}]{0,350}\}/g) || [];
      for (const snippet of objectSnippets) {
        const urlMatch = snippet.match(/(?:https?:\/\/|\/uploads\/)[^\s"'`<>),;}]+/);
        const labelMatch = snippet.match(
          /(?:caption|cap|dishName|chefDishName|plaqueDish|drinkTitle|insetTitle|name|title|headline|label)\s*:\s*['"]([^'"]{4,140})['"]/
        );
        const catMatch = snippet.match(/industry\s*:\s*['"](restaurant|salon|business|general)['"]/);
        if (urlMatch && isValidImageAssetUrl(urlMatch[0])) {
          collectContextualMediaFromObject(
            urlMatch[0],
            catMatch ? catMatch[1] : inferredCategory,
            labelMatch ? labelMatch[1] : '',
            catalog
          );
        }
      }

      // Quét vét mọi URL ảnh độc lập còn lại trong file (ví dụ hằng số ảnh mặc định, backdropImage, featureImage...)
      const rawUrls = content.match(/(?:https?:\/\/|\/uploads\/)[^\s"'`<>),;}]+/g) || [];
      for (const u of rawUrls) {
        if (isValidImageAssetUrl(u)) {
          collectContextualMediaFromObject(u, inferredCategory, '', catalog);
        }
      }
    }
  }

  walkDir(targetDir);
  return scannedFiles;
}

async function createDbConnection() {
  const host = process.env.DB_HOST || '127.0.0.1';
  const port = Number(
    process.env.DB_PORT || (host === '127.0.0.1' || host === 'localhost' ? 3307 : 3306)
  );
  const user = process.env.DB_USER || 'builder_user';
  const password = process.env.DB_PASSWORD || 'builder_password';
  const database = process.env.DB_NAME || 'webbuilder_db';

  return mysql.createConnection({
    host,
    port,
    user,
    password,
    database,
    charset: 'utf8mb4',
    allowPublicKeyRetrieval: true,
  });
}

async function main() {
  const connection = await createDbConnection();

  try {
    // =========================================================================
    // 1. BACKUP BẢNG `media_files` HIỆN TẠI TRƯỚC KHI DỌN TRÙNG / ĐỒNG BỘ
    // =========================================================================
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
    const [allExistingMedia] = await connection.query(
      'SELECT * FROM media_files ORDER BY created_at ASC, id ASC'
    );

    const backupPayload = {
      exportedAt: new Date().toISOString(),
      totalCount: allExistingMedia.length,
      items: allExistingMedia,
    };

    const initialBackupFile = path.join(BACKUP_DIR, 'media-pre-dedupe-initial.json');
    if (!fs.existsSync(initialBackupFile)) {
      fs.writeFileSync(initialBackupFile, JSON.stringify(backupPayload, null, 2), 'utf8');
      console.log(`[Backup] Đã lưu bản sao lưu gốc trước khi dọn trùng: ${initialBackupFile}`);
    }

    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const runBackupFile = path.join(BACKUP_DIR, `media-backup-${stamp}.json`);
    fs.writeFileSync(runBackupFile, JSON.stringify(backupPayload, null, 2), 'utf8');
    console.log(`[Backup] Đã sao lưu ${allExistingMedia.length} bản ghi media_files -> ${runBackupFile}`);

    // =========================================================================
    // 2. QUÉT TOÀN BỘ NGUỒN ẢNH (TEMPLATES + COMPONENT REGISTRY + MYSQL WEBSITES/PAGES)
    // =========================================================================
    const rawCatalog = new Map();

    // 2a. Quét SYSTEM_TEMPLATES_SEED (ưu tiên salon & business trước để gắn đúng category chuyên ngành)
    const orderedSeeds = [...SYSTEM_TEMPLATES_SEED].sort((a, b) =>
      a.industry === 'restaurant' ? 1 : -1
    );
    for (const tpl of orderedSeeds) {
      collectContextualMediaFromObject(tpl, tpl.industry || 'restaurant', tpl.name || '', rawCatalog);
    }

    // 2b. Quét toàn bộ Frontend (12 Hero Banner + 50 Component Registry + Presets + Cover Presets) & Backend
    const scannedFrontendFiles = scanJsxSourceTree(FRONTEND_SRC, rawCatalog);
    const scannedBackendFiles = scanJsxSourceTree(path.resolve(BACKEND_ROOT, 'src'), rawCatalog);

    // 2c. Quét toàn bộ dữ liệu thực tế trong MySQL (`templates`, `websites`, `pages`)
    const [dbTemplates] = await connection.query(
      'SELECT id, name, industry, thumbnail_url, pages_json FROM templates'
    );
    for (const tpl of dbTemplates) {
      const industry = tpl.industry || 'restaurant';
      if (tpl.thumbnail_url) {
        collectContextualMediaFromObject(
          tpl.thumbnail_url,
          industry,
          `Ảnh đại diện ${tpl.name || ''}`,
          rawCatalog
        );
      }
      collectContextualMediaFromObject(
        parseJsonSafe(tpl.pages_json, []),
        industry,
        tpl.name || '',
        rawCatalog
      );
    }

    const [dbWebsites] = await connection.query(
      'SELECT w.id, w.business_id, w.name, w.thumbnail_url, w.global_config, b.industry FROM websites w LEFT JOIN businesses b ON b.id = w.business_id'
    );
    const websiteMap = new Map();
    for (const w of dbWebsites) {
      const industry = w.industry || 'restaurant';
      websiteMap.set(w.id, { name: w.name, industry });
      if (w.thumbnail_url) {
        collectContextualMediaFromObject(
          w.thumbnail_url,
          industry,
          `Ảnh đại diện ${w.name || ''}`,
          rawCatalog
        );
      }
      collectContextualMediaFromObject(
        parseJsonSafe(w.global_config, {}),
        industry,
        w.name || '',
        rawCatalog
      );
    }

    const [dbPages] = await connection.query('SELECT website_id, name, nodes_json FROM pages');
    for (const p of dbPages) {
      const siteInfo = websiteMap.get(p.website_id) || { name: '', industry: 'restaurant' };
      collectContextualMediaFromObject(
        parseJsonSafe(p.nodes_json, {}),
        siteInfo.industry,
        siteInfo.name,
        rawCatalog
      );
    }

    const scannedCatalog = finalizeScannedMediaCatalog(rawCatalog);
    console.log(
      `[Scan] Đã quét ${scannedFrontendFiles} file Frontend, ${scannedBackendFiles} file Backend, ${dbTemplates.length} templates & ${dbWebsites.length} websites MySQL -> thu được ${scannedCatalog.size} ảnh chuẩn hóa duy nhất.`
    );

    // =========================================================================
    // 3. THỰC THI XÓA TRÙNG & ĐỒNG BỘ VÀO `media_files` TRONG TRANSACTION
    // =========================================================================
    const businessId = 'biz-default';
    await connection.beginTransaction();

    await connection.query(
      `INSERT IGNORE INTO businesses (id, name, industry, email, phone, address, logo_url)
       VALUES ('biz-default', 'La Maison Bistro', 'restaurant', 'contact@lamaison.vn', '0901 234 567', '128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh', 'https://placehold.co/160x48/0f172a/ffffff?text=La+Maison')`
    );

    const dedupeStats = await deduplicateBusinessMedia(connection, businessId, scannedCatalog);
    const insertStats = await insertMissingCatalogMedia(
      connection,
      businessId,
      scannedCatalog,
      dedupeStats.keptByKey
    );

    await connection.commit();

    // Kiểm chứng sau commit: đảm bảo 0 bản ghi trùng theo khóa URL chuẩn hóa
    const [finalMediaRows] = await connection.query(
      'SELECT id, title, category, source_type, url FROM media_files WHERE business_id = ? ORDER BY created_at DESC',
      [businessId]
    );
    const checkKeys = new Set();
    let remainingDupCheck = 0;
    for (const r of finalMediaRows) {
      const k = normalizeMediaUrlKey(r.url);
      if (checkKeys.has(k)) remainingDupCheck += 1;
      checkKeys.add(k);
    }

    const byCategory = finalMediaRows.reduce((acc, r) => {
      acc[r.category] = (acc[r.category] || 0) + 1;
      return acc;
    }, {});

    console.log('\n================ BÁO CÁO ĐỒNG BỘ & DỌN TRÙNG MEDIA ================');
    console.log(`- Tổng số ảnh trước khi dọn           : ${dedupeStats.totalBefore}`);
    console.log(`- Số bản ghi trùng đã xóa             : ${dedupeStats.deletedDuplicates}`);
    console.log(`- Số bản ghi giữ lại được chuẩn hóa   : ${dedupeStats.updatedKeepers}`);
    console.log(`- Số ảnh mới từ Template vừa bổ sung  : ${insertStats.insertedCount}`);
    console.log(`- Tổng số ảnh duy nhất còn lại        : ${finalMediaRows.length}`);
    console.log(`- Kiểm tra trùng lặp sau khi dọn      : ${remainingDupCheck} bản ghi trùng`);
    console.log(`- Phân bổ theo danh mục               : ${JSON.stringify(byCategory)}`);
    console.log('===================================================================\n');

    if (remainingDupCheck > 0) {
      throw new Error(`Phát hiện vẫn còn ${remainingDupCheck} bản ghi trùng sau khi chạy!`);
    }
  } catch (error) {
    await connection.rollback().catch(() => {});
    console.error('[Media Sync Error]:', error);
    process.exitCode = 1;
  } finally {
    await connection.end();
  }
}

main();
