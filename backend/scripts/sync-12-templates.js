/**
 * Script Đồng Bộ MySQL An Toàn & Idempotent (Bước 6/6)
 * - Bước 3a: Tự động xuất bản sao lưu JSON toàn bộ websites & pages hiện có ra `backend/backups/`.
 * - Bước 3b: Chỉ cập nhật riêng node Hero Banner cho 9 website hiện có (Mẫu 01 -> Mẫu 09),
 *            GIỮ NGUYÊN 100% id, subdomain, slug, tên dự án và toàn bộ các section nội dung còn lại.
 * - Bước 3c: Đồng bộ bảng `templates` (Kho Mẫu Website) và chèn/cập nhật idempotent 3 dự án mới
 *            (Mẫu 10, Mẫu 11, Mẫu 12) với trạng thái `published` (Đã xuất bản).
 *
 * Cách chạy:
 *   - Trong container backend: `docker exec webbuilder_backend node scripts/sync-12-templates.js`
 *   - Hoặc trực tiếp trên máy host: `cd backend && npm run sync:templates`
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';
import { SYSTEM_TEMPLATES_SEED } from '../src/config/templateSeeds.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BACKUP_DIR = path.resolve(__dirname, '../backups');

const ALL_BANNER_TYPES = new Set([
  // 12 React Hero Banners chuẩn mới
  'BannerFineDining',
  'BannerItalian',
  'BannerJapanese',
  'BannerBurger',
  'BannerOrganic',
  'BannerSeafood',
  'BannerWoodFire',
  'BannerRooftopLounge',
  'BannerArtisanBakery',
  'BannerAsianFusion',
  'BannerIzakaya',
  'BannerZenTea',
  // 5 Legacy Hero Banners cũ cần nâng cấp
  'HeroBanner',
  'HeroSplit',
  'HeroLuxuryBooking',
  'HeroEditorialArch',
  'HeroBentoShowcase',
]);

function isBannerBlockType(type = '') {
  return ALL_BANNER_TYPES.has(type) || /^Banner[A-Z]/.test(type) || /^Hero[A-Z]/.test(type);
}

/**
 * Bảng ánh xạ 1-1 tuyệt đối giữa 12 Dự án Website <-> 12 Template <-> 12 Hero Banner khác nhau
 */
const WEBSITE_12_MAPPING = [
  // 9 mẫu hiện có (giữ nguyên subdomain & các section bên dưới, chỉ nâng cấp node Hero Banner)
  {
    order: 1,
    mode: 'upgrade_banner_only',
    fallbackId: 'web-preset-01-bistro',
    subdomain: 'bistro-steakhouse-au',
    templateId: 'preset_bistro_classic',
    expectedBanner: 'BannerWoodFire',
  },
  {
    order: 2,
    mode: 'upgrade_banner_only',
    fallbackId: 'web-default',
    subdomain: 'lamaison',
    templateId: 'preset_fine_dining',
    expectedBanner: 'BannerFineDining',
  },
  {
    order: 3,
    mode: 'upgrade_banner_only',
    fallbackId: 'web-preset-03-family',
    subdomain: 'nha-hang-gia-dinh',
    templateId: 'preset_family_buffet',
    expectedBanner: 'BannerItalian',
  },
  {
    order: 4,
    mode: 'upgrade_banner_only',
    fallbackId: 'web-preset-04-heritage',
    subdomain: 'dong-duong-heritage',
    templateId: 'preset_indochine_omakase',
    expectedBanner: 'BannerAsianFusion',
  },
  {
    order: 5,
    mode: 'upgrade_banner_only',
    fallbackId: 'web-preset-05-seafood',
    subdomain: 'hai-san-bien',
    templateId: 'preset_garden_artisan',
    expectedBanner: 'BannerSeafood',
  },
  {
    order: 6,
    mode: 'upgrade_banner_only',
    fallbackId: 'web-preset-06-omakase',
    subdomain: 'nhat-ban-sushi-omakase',
    templateId: 'preset_japanese_omakase',
    expectedBanner: 'BannerJapanese',
  },
  {
    order: 7,
    mode: 'upgrade_banner_only',
    fallbackId: 'web-preset-07-bbq',
    subdomain: 'lau-nuong-bbq-hotpot',
    templateId: 'preset_korean_bbq_hotpot',
    expectedBanner: 'BannerIzakaya',
  },
  {
    order: 8,
    mode: 'upgrade_banner_only',
    fallbackId: 'web-preset-08-chay-zen',
    subdomain: 'am-thuc-chay-zen',
    templateId: 'preset_vegetarian_zen',
    expectedBanner: 'BannerZenTea',
  },
  {
    order: 9,
    mode: 'upgrade_banner_only',
    fallbackId: 'web-preset-09-garden-brunch',
    subdomain: 'garden-bistro-brunch',
    templateId: 'preset_garden_brunch',
    expectedBanner: 'BannerArtisanBakery',
  },

  // 3 mẫu hoàn toàn mới (Mẫu 10, 11, 12 — trạng thái Đã xuất bản)
  {
    order: 10,
    mode: 'upsert_full_project',
    id: 'web-preset-10-smash-burger',
    pageId: 'page-home-10',
    subdomain: 'smash-burger-gastropub',
    templateId: 'preset_smash_burger_gastropub',
    expectedBanner: 'BannerBurger',
  },
  {
    order: 11,
    mode: 'upsert_full_project',
    id: 'web-preset-11-farm-organic',
    pageId: 'page-home-11',
    subdomain: 'farm-to-table-botanical',
    templateId: 'preset_farm_to_table_organic',
    expectedBanner: 'BannerOrganic',
  },
  {
    order: 12,
    mode: 'upsert_full_project',
    id: 'web-preset-12-rooftop-lounge',
    pageId: 'page-home-12',
    subdomain: 'rooftop-sky-lounge',
    templateId: 'preset_rooftop_sky_lounge',
    expectedBanner: 'BannerRooftopLounge',
  },
];

function parseJsonSafe(val, fallback = {}) {
  if (val === null || val === undefined) return fallback;
  if (typeof val === 'object') return JSON.parse(JSON.stringify(val));
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

function extractHeroBannerFromTemplate(tpl) {
  const nodes = tpl?.pages_json?.[0]?.nodes_json || {};
  const rootChildren = Array.isArray(nodes?.root?.childrenIds) ? nodes.root.childrenIds : [];
  for (const childId of rootChildren) {
    const child = nodes[childId];
    if (child && isBannerBlockType(child.type)) {
      return JSON.parse(JSON.stringify(child));
    }
  }
  throw new Error(`Không tìm thấy node Hero Banner trong template "${tpl?.id}"`);
}

/**
 * Chỉ thay thế duy nhất vùng Hero Banner trong cây AST `nodes_json`,
 * bảo toàn 100% các node Điều hướng, Nội dung và Footer hiện có của website.
 */
function replaceOnlyHeroBannerInAst(existingAst, newBannerTemplateNode) {
  const ast = parseJsonSafe(existingAst, {});
  if (!ast.root || !Array.isArray(ast.root.childrenIds)) {
    throw new Error('Cây nodes_json không hợp lệ (thiếu root.childrenIds).');
  }

  const newBannerId = `node_${newBannerTemplateNode.type.toLowerCase()}_2`;
  const newBannerNode = {
    id: newBannerId,
    type: newBannerTemplateNode.type,
    parentId: 'root',
    props: {
      ...newBannerTemplateNode.props,
      sectionId: newBannerTemplateNode.props?.sectionId || 'hero',
    },
    childrenIds: [],
  };

  const oldBannerIds = [];
  const nextChildrenIds = [];
  let inserted = false;

  for (const childId of ast.root.childrenIds) {
    const node = ast[childId];
    if (node && isBannerBlockType(node.type)) {
      oldBannerIds.push(childId);
      if (!inserted) {
        nextChildrenIds.push(newBannerId);
        inserted = true;
      }
    } else {
      nextChildrenIds.push(childId);
    }
  }

  // Nếu trang chưa từng có banner, chèn ngay sau khối Điều hướng đầu tiên
  if (!inserted) {
    const insertPos = nextChildrenIds.length > 0 ? 1 : 0;
    nextChildrenIds.splice(insertPos, 0, newBannerId);
  }

  for (const oldId of oldBannerIds) {
    if (oldId !== newBannerId) {
      delete ast[oldId];
    }
  }

  ast[newBannerId] = newBannerNode;
  ast.root.childrenIds = nextChildrenIds;

  return {
    updatedAst: ast,
    replacedBannerIds: oldBannerIds,
    newBannerId,
    newBannerType: newBannerNode.type,
  };
}

async function createDbConnection() {
  const host = process.env.DB_HOST || '127.0.0.1';
  const port = Number(process.env.DB_PORT || (host === '127.0.0.1' || host === 'localhost' ? 3307 : 3306));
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
  // Kiểm tra tính duy nhất 1-1 của 12 Hero Banner trước khi chạm vào DB
  const seenBanners = new Set();
  for (const item of WEBSITE_12_MAPPING) {
    const tpl = SYSTEM_TEMPLATES_SEED.find((t) => t.id === item.templateId);
    if (!tpl) {
      throw new Error(`Thiếu template "${item.templateId}" trong SYSTEM_TEMPLATES_SEED.`);
    }
    const bannerNode = extractHeroBannerFromTemplate(tpl);
    if (bannerNode.type !== item.expectedBanner) {
      throw new Error(
        `Sai lệch ánh xạ banner tại ${item.subdomain}: kỳ vọng ${item.expectedBanner}, nhận được ${bannerNode.type}`
      );
    }
    if (seenBanners.has(bannerNode.type)) {
      throw new Error(`Trùng lặp Hero Banner "${bannerNode.type}" — vi phạm nguyên tắc ánh xạ 1-1!`);
    }
    seenBanners.add(bannerNode.type);
  }
  console.log(`[Check] Đã xác thực ánh xạ 1-1 cho ${seenBanners.size}/12 Hero Banner độc lập.`);

  const connection = await createDbConnection();

  try {
    // =========================================================================
    // BƯỚC 3a: SAO LƯU DỮ LIỆU HIỆN TẠI RA JSON BACKUP TRƯỚC KHI CẬP NHẬT
    // =========================================================================
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
    const [existingWebsites] = await connection.query(
      'SELECT * FROM websites ORDER BY created_at ASC, id ASC'
    );
    const [existingPages] = await connection.query(
      'SELECT * FROM pages ORDER BY website_id ASC, slug ASC'
    );

    const backupPayload = {
      exportedAt: new Date().toISOString(),
      websiteCount: existingWebsites.length,
      pageCount: existingPages.length,
      websites: existingWebsites.map((w) => ({
        ...w,
        global_config: parseJsonSafe(w.global_config, {}),
      })),
      pages: existingPages.map((p) => ({
        ...p,
        nodes_json: parseJsonSafe(p.nodes_json, {}),
      })),
    };

    const initialBackupPath = path.join(BACKUP_DIR, 'websites-pre-step6-initial.json');
    if (!fs.existsSync(initialBackupPath)) {
      fs.writeFileSync(initialBackupPath, JSON.stringify(backupPayload, null, 2), 'utf8');
      console.log(`[Backup 3a] Đã lưu bản gốc trước nâng cấp: ${initialBackupPath}`);
    }

    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const runBackupPath = path.join(BACKUP_DIR, `websites-backup-${stamp}.json`);
    fs.writeFileSync(runBackupPath, JSON.stringify(backupPayload, null, 2), 'utf8');
    console.log(
      `[Backup 3a] Đã sao lưu ${existingWebsites.length} website & ${existingPages.length} trang -> ${runBackupPath}`
    );

    await connection.beginTransaction();

    // Đảm bảo doanh nghiệp mặc định `biz-default` luôn tồn tại
    await connection.query(
      `INSERT IGNORE INTO businesses (id, name, industry, email, phone, address, logo_url)
       VALUES ('biz-default', 'La Maison Bistro', 'restaurant', 'contact@lamaison.vn', '0901 234 567', '128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh', 'https://placehold.co/160x48/0f172a/ffffff?text=La+Maison')`
    );

    // =========================================================================
    // ĐỒNG BỘ BẢNG `templates` (KHO MẪU WEBSITE — ĐỦ 12 MẪU NHÀ HÀNG + MẪU HỆ THỐNG)
    // =========================================================================
    const activeSeedIds = SYSTEM_TEMPLATES_SEED.map((t) => t.id);
    if (activeSeedIds.length > 0) {
      const placeholders = activeSeedIds.map(() => '?').join(', ');
      await connection.query(
        `DELETE FROM templates WHERE is_system = TRUE AND id NOT IN (${placeholders})`,
        activeSeedIds
      );
    }

    for (const tpl of SYSTEM_TEMPLATES_SEED) {
      await connection.query(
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
    console.log(`[Templates] Đã đồng bộ ${SYSTEM_TEMPLATES_SEED.length} mẫu hệ thống vào bảng templates.`);

    // =========================================================================
    // BƯỚC 3b & 3c: CẬP NHẬT BANNER 9 WEBSITE CŨ & UPSERT 3 WEBSITE MỚI (10–12)
    // =========================================================================
    for (const entry of WEBSITE_12_MAPPING) {
      const tpl = SYSTEM_TEMPLATES_SEED.find((t) => t.id === entry.templateId);
      const bannerTemplateNode = extractHeroBannerFromTemplate(tpl);
      const minuteOffset = entry.order - 1;

      const [matchedSites] = await connection.query(
        'SELECT * FROM websites WHERE subdomain = ? OR id = ? LIMIT 1',
        [entry.subdomain, entry.id || entry.fallbackId]
      );

      if (entry.mode === 'upgrade_banner_only' && matchedSites.length > 0) {
        const site = matchedSites[0];
        const [sitePages] = await connection.query(
          "SELECT * FROM pages WHERE website_id = ? ORDER BY CASE WHEN slug = '/' THEN 0 ELSE 1 END ASC, created_at ASC",
          [site.id]
        );

        if (sitePages.length > 0) {
          const homePage = sitePages[0];
          const { updatedAst, replacedBannerIds, newBannerType } = replaceOnlyHeroBannerInAst(
            homePage.nodes_json,
            bannerTemplateNode
          );

          await connection.query(
            'UPDATE pages SET nodes_json = ?, is_published = TRUE WHERE id = ?',
            [JSON.stringify(updatedAst), homePage.id]
          );

          await connection.query(
            `UPDATE websites
             SET status = 'published',
                 thumbnail_url = COALESCE(NULLIF(thumbnail_url, ''), ?),
                 updated_at = DATE_SUB(NOW(), INTERVAL ? MINUTE)
             WHERE id = ?`,
            [tpl.thumbnail_url, minuteOffset, site.id]
          );

          console.log(
            `[Bước 3b] ${site.subdomain} (id=${site.id}): Đã nâng cấp Banner [${replacedBannerIds.join(', ') || 'none'}] -> ${newBannerType} (giữ nguyên các section còn lại).`
          );
        }
      } else {
        // Trường hợp Mẫu 10, 11, 12 (hoặc nếu môi trường thiếu bản ghi nào thì tự tạo đủ 12)
        const targetSiteId = matchedSites[0]?.id || entry.id || entry.fallbackId;
        const globalCfg = {
          ...tpl.global_config,
          siteName: tpl.name,
          thumbnailUrl: tpl.thumbnail_url,
        };

        await connection.query(
          `INSERT INTO websites (id, business_id, name, subdomain, global_config, thumbnail_url, status, published_version, updated_at)
           VALUES (?, 'biz-default', ?, ?, ?, ?, 'published', 'v1.0.0', DATE_SUB(NOW(), INTERVAL ? MINUTE))
           ON DUPLICATE KEY UPDATE
             name = VALUES(name),
             global_config = VALUES(global_config),
             thumbnail_url = VALUES(thumbnail_url),
             status = 'published',
             updated_at = VALUES(updated_at)`,
          [
            targetSiteId,
            tpl.name,
            entry.subdomain,
            JSON.stringify(globalCfg),
            tpl.thumbnail_url,
            minuteOffset,
          ]
        );

        const fullAst = tpl.pages_json[0].nodes_json;
        const [existingHomeRows] = await connection.query(
          "SELECT id FROM pages WHERE website_id = ? AND slug = '/' LIMIT 1",
          [targetSiteId]
        );
        const targetPageId = existingHomeRows[0]?.id || entry.pageId || `page-home-${entry.order}`;

        await connection.query(
          `INSERT INTO pages (id, website_id, name, slug, nodes_json, root_node_id, is_published)
           VALUES (?, ?, 'Home', '/', ?, 'root', TRUE)
           ON DUPLICATE KEY UPDATE
             nodes_json = VALUES(nodes_json),
             root_node_id = 'root',
             is_published = TRUE`,
          [targetPageId, targetSiteId, JSON.stringify(fullAst)]
        );

        console.log(
          `[Bước 3c] ${entry.subdomain} (id=${targetSiteId}): Đã đồng bộ dự án hoàn chỉnh (${bannerTemplateNode.type}, status=published).`
        );
      }
    }

    await connection.commit();

    // =========================================================================
    // ĐỐI SOÁT KẾT QUẢ TRỰC TIẾP TRÊN MYSQL SAU KHI COMMIT
    // =========================================================================
    const [finalSites] = await connection.query(
      `SELECT w.id, w.name, w.subdomain, w.status, p.slug, p.is_published, p.nodes_json
       FROM websites w
       JOIN pages p ON p.website_id = w.id AND p.slug = '/'
       WHERE w.business_id = 'biz-default'
       ORDER BY w.updated_at DESC`
    );

    console.log('\n================ BẢNG TỔNG KẾT 12 DỰ ÁN TRONG MYSQL ================');
    finalSites.forEach((row, idx) => {
      const ast = parseJsonSafe(row.nodes_json, {});
      const children = ast?.root?.childrenIds || [];
      const bannerId = children.find((cid) => ast[cid] && isBannerBlockType(ast[cid].type));
      const bannerType = bannerId ? ast[bannerId].type : 'MISSING';
      console.log(
        `${String(idx + 1).padStart(2, '0')} | ${row.name} | ${row.subdomain} | ${bannerType} | blocks=${children.length} | status=${row.status}`
      );
    });
    console.log('====================================================================\n');
  } catch (err) {
    await connection.rollback();
    console.error('[Sync Error] Đã rollback transaction:', err);
    process.exitCode = 1;
  } finally {
    await connection.end();
  }
}

main();
