/**
 * Script Migration & Đồng Bộ 12 Mẫu Thực Đơn React Mới (Idempotent & Safe Backup)
 * - Tự động sao lưu toàn bộ `websites`, `pages`, `templates` ra `backend/backups/` trước khi ghi.
 * - Đồng bộ ánh xạ 1-1 bộ 12 Menu mới từ `presets1to5..12.js` vào `backend/src/config/templateSeeds.js`.
 * - Cập nhật bảng `templates` (cả 12 mẫu hệ thống lẫn các mẫu cá nhân `is_system = 0` đang dùng 5 key cũ).
 * - Cập nhật bảng `pages` cho toàn bộ 12 dự án trong "Website của tôi" (ánh xạ 1-1 đủ 12 Menu khác nhau)
 *   và dọn sạch mọi node thực đơn cũ / không xác định (`MenuGridCards`, `MenuClassicList`, `MenuCategoryTabs`,
 *   `MenuChefSpotlight`, `MenuBentoTasting`, `MenuSection*`).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';
import { SYSTEM_TEMPLATES_SEED } from '../src/config/templateSeeds.js';
import { RESTAURANT_PRESETS_1_TO_5 } from '../../frontend/src/features/builder/store/presets1to5.js';
import { RESTAURANT_PRESETS_6_TO_9 } from '../../frontend/src/features/builder/store/presets6to9.js';
import { RESTAURANT_PRESETS_10_TO_12 } from '../../frontend/src/features/builder/store/presets10to12.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BACKUP_DIR = path.resolve(__dirname, '../backups');
const TEMPLATE_SEEDS_PATH = path.resolve(__dirname, '../src/config/templateSeeds.js');

const LEGACY_MENU_TYPES = new Set([
  'MenuGridCards',
  'MenuClassicList',
  'MenuCategoryTabs',
  'MenuChefSpotlight',
  'MenuBentoTasting',
]);

const NEW_12_MENU_TYPES = new Set([
  'MenuFineDining',
  'MenuItalian',
  'MenuJapanese',
  'MenuBurger',
  'MenuOrganic',
  'MenuSeafood',
  'MenuWoodFire',
  'MenuRooftopLounge',
  'MenuArtisanBakery',
  'MenuAsianFusion',
  'MenuIzakaya',
  'MenuZenTea',
]);

function isAnyMenuType(type = '') {
  return LEGACY_MENU_TYPES.has(type) || NEW_12_MENU_TYPES.has(type) || /^MenuSection/i.test(type);
}

const ALL_PRESETS = [
  ...RESTAURANT_PRESETS_1_TO_5,
  ...RESTAURANT_PRESETS_6_TO_9,
  ...RESTAURANT_PRESETS_10_TO_12,
];

const WEBSITE_SUBDOMAIN_TO_PRESET = {
  'bistro-steakhouse-au': 'preset_bistro_classic',
  lamaison: 'preset_fine_dining',
  'nha-hang-gia-dinh': 'preset_family_buffet',
  'dong-duong-heritage': 'preset_indochine_omakase',
  'hai-san-bien': 'preset_garden_artisan',
  'nhat-ban-sushi-omakase': 'preset_japanese_omakase',
  'lau-nuong-bbq-hotpot': 'preset_korean_bbq_hotpot',
  'am-thuc-chay-zen': 'preset_vegetarian_zen',
  'garden-bistro-brunch': 'preset_garden_brunch',
  'smash-burger-gastropub': 'preset_smash_burger_gastropub',
  'farm-to-table-botanical': 'preset_farm_to_table_organic',
  'rooftop-sky-lounge': 'preset_rooftop_sky_lounge',
};

function cloneDeep(val) {
  return JSON.parse(JSON.stringify(val));
}

function parseJson(val, fallback) {
  if (val === null || val === undefined) return fallback;
  if (typeof val === 'object') return cloneDeep(val);
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

/**
 * Chuyển đổi an toàn một node thực đơn cũ bất kỳ (trong các mẫu cá nhân do user tự lưu)
 * sang component mới tương đương mà vẫn giữ nguyên tiêu đề, màu sắc và danh sách món hiện có.
 */
function convertGenericLegacyMenuNode(oldNode) {
  const p = cloneDeep(oldNode.props || {});
  const oldType = oldNode.type || '';

  if (oldType === 'MenuGridCards') {
    return {
      ...oldNode,
      type: 'MenuItalian',
      props: {
        ...p,
        allTabLabel: p.allTabLabel || 'Tất cả món',
        dishes: Array.isArray(p.dishes)
          ? p.dishes.map((d) => ({
              ...d,
              category: d.category || d.badge || 'Đặc sản',
            }))
          : undefined,
      },
    };
  }

  if (oldType === 'MenuClassicList') {
    const leftGroup = p.leftGroupTitle || 'Khai Vị & Món Nóng';
    const rightGroup = p.rightGroupTitle || 'Món Chính Đặc Sắc';
    const leftList = Array.isArray(p.leftItems)
      ? p.leftItems.map((it) => ({
          group: leftGroup,
          name: it.name,
          price: it.price,
          desc: it.detail || it.desc || '',
        }))
      : [];
    const rightList = Array.isArray(p.rightItems)
      ? p.rightItems.map((it) => ({
          group: rightGroup,
          name: it.name,
          price: it.price,
          desc: it.detail || it.desc || '',
        }))
      : [];
    return {
      ...oldNode,
      type: 'MenuAsianFusion',
      props: {
        ...p,
        menuList: [...leftList, ...rightList],
      },
    };
  }

  if (oldType === 'MenuCategoryTabs') {
    const t1 = p.tab1Label || 'Khai Vị';
    const t2 = p.tab2Label || 'Món Chính';
    const t3 = p.tab3Label || 'Đồ Uống & Tráng Miệng';
    const mapTab = (arr, cat) =>
      Array.isArray(arr)
        ? arr.map((it) => ({
            name: it.name,
            category: cat,
            price: it.price,
            desc: it.desc || '',
            image: it.img || it.image || '',
          }))
        : [];
    const merged = [
      ...mapTab(p.startersItems, t1),
      ...mapTab(p.mainsItems, t2),
      ...mapTab(p.drinksItems, t3),
    ];
    return {
      ...oldNode,
      type: 'MenuItalian',
      props: {
        ...p,
        subheading: p.subheading || p.ctaNote || '',
        dishes: merged.length > 0 ? merged : undefined,
      },
    };
  }

  if (oldType === 'MenuChefSpotlight') {
    return {
      ...oldNode,
      type: 'MenuFineDining',
      props: {
        ...p,
        subheading: p.subheading || p.subtitle || '',
        courses: Array.isArray(p.signatures)
          ? p.signatures.map((s, idx) => ({
              courseCode: s.tag || `Course 0${idx + 1}`,
              name: s.name,
              price: s.price,
              pairing: s.pairing || s.origin || '',
              desc: s.desc || '',
              image: s.image || '',
            }))
          : undefined,
      },
    };
  }

  if (oldType === 'MenuBentoTasting') {
    return {
      ...oldNode,
      type: 'MenuSeafood',
      props: {
        ...p,
        subheading: p.subheading || p.noteText || '',
        items: Array.isArray(p.items)
          ? p.items.map((it) => ({
              name: it.name,
              category: it.category || 'Tươi sống',
              status: it.status || 'Tươi trong ngày',
              unitPrice: it.unitPrice || it.unit || it.price || '',
              weightHint: it.weightHint || 'Cân minh bạch tại bàn',
              styles: it.styles || '',
              image: it.image || '',
            }))
          : undefined,
      },
    };
  }

  // Fallback cho MenuSection* lạ
  return {
    ...oldNode,
    type: 'MenuRooftopLounge',
    props: p,
  };
}

/**
 * Thay thế node thực đơn trong `nodesJson` bằng cấu hình Menu chuẩn 1-1 từ Preset,
 * đồng thời xoá bỏ các node `MenuSection*` thừa không hợp lệ nằm ngoài vị trí thực đơn chính.
 */
function upgradePageMenuAst(nodesJson, rootId = 'root', presetMenuBlock = null) {
  const nodes = cloneDeep(nodesJson || {});
  const rootNode = nodes[rootId] || nodes.root;
  if (!rootNode || !Array.isArray(rootNode.childrenIds)) {
    return { nodes, changed: false, appliedType: null };
  }

  let changed = false;
  let appliedType = null;

  // 1. Dọn các node MenuSection* không xác định (ví dụ node thử nghiệm cũ nằm cuối trang sau Footer)
  for (const [nid, node] of Object.entries(nodes)) {
    if (node && /^MenuSection/i.test(node.type || '')) {
      delete nodes[nid];
      rootNode.childrenIds = rootNode.childrenIds.filter((cid) => cid !== nid);
      changed = true;
    }
  }

  // 2. Nếu có presetMenuBlock (ánh xạ 1-1 chuẩn cho 12 mẫu Nhà hàng)
  if (presetMenuBlock && presetMenuBlock.type) {
    const targetType = presetMenuBlock.type;
    const newNodeId = `node_${targetType.toLowerCase()}_4`;

    // Tìm node Menu hiện tại trên trang (theo thứ tự trong root.childrenIds)
    const existingMenuId = rootNode.childrenIds.find((cid) => {
      const n = nodes[cid];
      return n && isAnyMenuType(n.type);
    });

    if (existingMenuId) {
      const idx = rootNode.childrenIds.indexOf(existingMenuId);
      const keepId =
        nodes[existingMenuId].type === targetType ? existingMenuId : newNodeId;

      if (keepId !== existingMenuId) {
        delete nodes[existingMenuId];
        rootNode.childrenIds[idx] = keepId;
      }

      nodes[keepId] = {
        id: keepId,
        type: targetType,
        parentId: rootNode.id || 'root',
        props: cloneDeep(presetMenuBlock.props || {}),
        childrenIds: [],
      };
      changed = true;
      appliedType = targetType;

      // Xoá các node Menu cũ trùng lặp khác không nằm trong childrenIds
      for (const [nid, n] of Object.entries(nodes)) {
        if (nid !== keepId && n && LEGACY_MENU_TYPES.has(n.type)) {
          delete nodes[nid];
          rootNode.childrenIds = rootNode.childrenIds.filter((cid) => cid !== nid);
        }
      }
    }
    return { nodes, changed, appliedType };
  }

  // 3. Với website/template tự tạo ngoài 12 mẫu chuẩn: convert an toàn mọi key cũ sang key mới
  for (const [nid, node] of Object.entries(nodes)) {
    if (node && (LEGACY_MENU_TYPES.has(node.type) || /^MenuSection/i.test(node.type || ''))) {
      const converted = convertGenericLegacyMenuNode(node);
      nodes[nid] = converted;
      changed = true;
      appliedType = converted.type;
    }
  }

  return { nodes, changed, appliedType };
}

async function main() {
  // Kiểm tra 12 Preset có đúng 12 Menu khác nhau 1-1 không
  const presetMenuMap = new Map();
  const usedMenuTypes = new Set();

  for (const preset of ALL_PRESETS) {
    const menuEntry = preset.blocks.find(
      (b) => b && typeof b === 'object' && NEW_12_MENU_TYPES.has(b.type)
    );
    if (!menuEntry) {
      throw new Error(`Preset ${preset.id} chưa được gán mẫu Thực đơn mới!`);
    }
    if (usedMenuTypes.has(menuEntry.type)) {
      throw new Error(`Trùng lặp mẫu Thực đơn ${menuEntry.type} trên preset ${preset.id}!`);
    }
    usedMenuTypes.add(menuEntry.type);
    presetMenuMap.set(preset.id, menuEntry);
  }

  if (usedMenuTypes.size !== 12) {
    throw new Error(`Phải có đủ 12 mẫu Thực đơn độc lập, hiện có: ${usedMenuTypes.size}`);
  }
  console.log('[Check] Xác thực thành công ánh xạ 1-1 đủ 12/12 mẫu Thực đơn độc lập!');

  // Bước 1: Đồng bộ file backend/src/config/templateSeeds.js
  const updatedSeeds = cloneDeep(SYSTEM_TEMPLATES_SEED).map((tpl) => {
    const presetMenu = presetMenuMap.get(tpl.id) || null;
    if (!Array.isArray(tpl.pages_json)) return tpl;
    tpl.pages_json = tpl.pages_json.map((pg) => {
      const { nodes } = upgradePageMenuAst(
        pg.nodes_json,
        pg.root_node_id || 'root',
        presetMenu
      );
      return { ...pg, nodes_json: nodes };
    });
    return tpl;
  });

  const seedsHeader = `/**
 * Hệ thống Mẫu Website Mặc định (is_system = true) nạp tự động vào MySQL khi khởi động Backend.
 * Bao gồm 12 Mẫu Nhà Hàng Chuyên Nghiệp (Mẫu 01 -> Mẫu 12, ánh xạ 1-1 đủ 12 Hero Banner & 12 Thực Đơn React)
 * và 2 Mẫu Đa Ngành (Salon & Spa, Doanh nghiệp & Agency).
 */
export const SYSTEM_TEMPLATES_SEED = `;
  fs.writeFileSync(
    TEMPLATE_SEEDS_PATH,
    `${seedsHeader}${JSON.stringify(updatedSeeds, null, 2)};\n`,
    'utf8'
  );
  console.log(`[Seeds] Đã cập nhật đồng bộ ${TEMPLATE_SEEDS_PATH}`);

  // Bước 2: Kết nối MySQL & Sao lưu an toàn
  const conn = await mysql.createConnection({
    host: process.env.MYSQL_HOST || '127.0.0.1',
    port: Number(process.env.MYSQL_PORT || 3307),
    user: process.env.MYSQL_USER || 'builder_user',
    password: process.env.MYSQL_PASSWORD || 'builder_password',
    database: process.env.MYSQL_DATABASE || 'webbuilder_db',
  });

  try {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
    const [websitesRows] = await conn.query('SELECT * FROM websites ORDER BY name ASC');
    const [pagesRows] = await conn.query('SELECT * FROM pages');
    const [templatesRows] = await conn.query('SELECT * FROM templates');

    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupFile = path.join(BACKUP_DIR, `menus-12-backup-${stamp}.json`);
    fs.writeFileSync(
      backupFile,
      JSON.stringify(
        {
          createdAt: new Date().toISOString(),
          websites: websitesRows,
          pages: pagesRows,
          templates: templatesRows,
        },
        null,
        2
      ),
      'utf8'
    );
    console.log(`[Backup] Đã sao lưu MySQL an toàn -> ${backupFile}`);

    await conn.beginTransaction();

    // Bước 3: Cập nhật toàn bộ bảng `templates` (System + Custom user templates)
    const seedById = new Map(updatedSeeds.map((s) => [s.id, s]));
    let updatedTplCount = 0;

    for (const tplRow of templatesRows) {
      const seedMatch = seedById.get(tplRow.id);
      if (seedMatch) {
        await conn.query(
          'UPDATE templates SET pages_json = ?, description = ?, thumbnail_url = ? WHERE id = ?',
          [
            JSON.stringify(seedMatch.pages_json),
            seedMatch.description,
            seedMatch.thumbnail_url,
            tplRow.id,
          ]
        );
        updatedTplCount++;
      } else {
        // Mẫu cá nhân do user lưu (`is_system = 0`)
        const pagesArr = parseJson(tplRow.pages_json, []);
        let tplChanged = false;
        const nextPages = pagesArr.map((pg) => {
          const { nodes, changed } = upgradePageMenuAst(
            pg.nodes_json,
            pg.root_node_id || 'root',
            null
          );
          if (changed) tplChanged = true;
          return { ...pg, nodes_json: nodes };
        });
        if (tplChanged) {
          await conn.query('UPDATE templates SET pages_json = ? WHERE id = ?', [
            JSON.stringify(nextPages),
            tplRow.id,
          ]);
          updatedTplCount++;
        }
      }
    }
    console.log(`[MySQL Templates] Đã đồng bộ ${updatedTplCount} bản ghi trong bảng templates.`);

    // Bước 4: Cập nhật toàn bộ bảng `pages` của các dự án Website
    const websiteById = new Map(websitesRows.map((w) => [w.id, w]));
    const summaryRows = [];

    for (const pgRow of pagesRows) {
      const site = websiteById.get(pgRow.website_id);
      const subdomain = site?.subdomain || '';
      const presetId = WEBSITE_SUBDOMAIN_TO_PRESET[subdomain] || null;
      const presetMenu = presetId ? presetMenuMap.get(presetId) : null;

      const currentNodes = parseJson(pgRow.nodes_json, {});
      const { nodes: nextNodes, changed, appliedType } = upgradePageMenuAst(
        currentNodes,
        pgRow.root_node_id || 'root',
        presetMenu
      );

      if (changed) {
        await conn.query('UPDATE pages SET nodes_json = ? WHERE id = ?', [
          JSON.stringify(nextNodes),
          pgRow.id,
        ]);
      }

      if (site) {
        const activeMenuTypes = Object.values(nextNodes)
          .filter((n) => n && isAnyMenuType(n.type))
          .map((n) => n.type);
        summaryRows.push({
          name: site.name,
          subdomain,
          slug: pgRow.slug,
          menuType: appliedType || activeMenuTypes.join(',') || '(none)',
        });
      }
    }

    await conn.commit();

    // Bước 5: Xác nhận 0 key cũ còn sót lại trong MySQL
    const [verifyPages] = await conn.query('SELECT id, website_id, nodes_json FROM pages');
    const [verifyTpls] = await conn.query('SELECT id, pages_json FROM templates');
    let leftoverCount = 0;

    for (const vp of verifyPages) {
      const nodes = parseJson(vp.nodes_json, {});
      for (const n of Object.values(nodes)) {
        if (n && (LEGACY_MENU_TYPES.has(n.type) || /^MenuSection/i.test(n.type || ''))) {
          leftoverCount++;
          console.error('Leftover legacy menu in page:', vp.id, n.type);
        }
      }
    }
    for (const vt of verifyTpls) {
      const pgs = parseJson(vt.pages_json, []);
      for (const pg of pgs) {
        for (const n of Object.values(pg.nodes_json || {})) {
          if (n && (LEGACY_MENU_TYPES.has(n.type) || /^MenuSection/i.test(n.type || ''))) {
            leftoverCount++;
            console.error('Leftover legacy menu in template:', vt.id, n.type);
          }
        }
      }
    }

    console.log('\n================ BẢNG ÁNH XẠ 12 WEBSITE <-> 12 THỰC ĐƠN MỚI ================');
    summaryRows
      .sort((a, b) => a.name.localeCompare(b.name, 'vi'))
      .forEach((r, i) => {
        console.log(
          `${String(i + 1).padStart(2, '0')} | ${r.name} | /site/${r.subdomain} | ${r.menuType}`
        );
      });
    console.log('============================================================================');
    console.log(`[Verify] Số block thực đơn cũ còn sót trong MySQL: ${leftoverCount}`);
    if (leftoverCount > 0) process.exitCode = 1;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    await conn.end();
  }
}

main().catch((err) => {
  console.error('[Migration Error]', err);
  process.exit(1);
});
