import crypto from 'node:crypto';
import { SYSTEM_TEMPLATES_SEED } from '../config/templateSeeds.js';

export const VALID_MEDIA_CATEGORIES = new Set(['restaurant', 'salon', 'business', 'general']);

const NON_IMAGE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'youtu.be',
  'img.youtube.com',
  'openstreetmap.org',
  'www.openstreetmap.org',
  'facebook.com',
  'www.facebook.com',
  'instagram.com',
  'www.instagram.com',
  'maps.google.com',
  'maps.googleapis.com',
  'maps.gstatic.com',
  'google.com',
  'www.google.com',
  'placehold.co',
  'via.placeholder.com',
  'example.com',
]);

const GENERIC_TITLES = new Set([
  '',
  'home',
  'hình ảnh mẫu từ giao diện',
  'hình ảnh từ liên kết url',
  'ảnh từ url',
  'hình ảnh tải lên',
  'ảnh tải lên',
  'hình ảnh thư viện mẫu',
]);

/**
 * Từ điển tiêu đề tiếng Việt chuẩn xác cho các mã ảnh mẫu chuyên ngành
 * giúp Thư viện Media dễ tìm kiếm và mô tả rõ ràng từng món ăn / không gian.
 */
export const CURATED_PHOTO_TITLES = {
  'photo-1517248135467-4c7edcad34c4': 'Không gian Nhà hàng Bistro & Đông Dương ấm cúng',
  'photo-1544025162-d76694265947': 'Thăn bò Ribeye & Wagyu nướng lửa gỗ sồi',
  'photo-1559339352-11d035aa65de': 'Bàn tiệc Hải sản & Rượu vang tuyển chọn',
  'photo-1560066984-138dadb4c035': 'Không gian Hair Salon & Spa cao cấp',
  'photo-1540555700478-4be289fbecef': 'Phòng Spa trị liệu đá nóng & Thư giãn',
  'photo-1522337360788-8b13dee7a37e': 'Tinh chất dưỡng da Organic thuần chay',
  'photo-1519823551278-64ac92734fb1': 'Liệu pháp hương thơm tinh dầu Aromatherapy',
  'photo-1487412947147-5cebf100ffc2': 'Trang điểm & Tạo mẫu Salon chuyên nghiệp',
  'photo-1497366216548-37526070297c': 'Không gian Văn phòng Doanh nghiệp & Agency hiện đại',
  'photo-1522071820081-009f0129c71c': 'Họp hoạch định chiến lược cùng đối tác B2B',
  'photo-1552664730-d307ca884978': 'Workshop chuyển đổi số & Đào tạo doanh nghiệp',
  'photo-1600880292203-757bb62b4baf': 'Đội ngũ chuyên gia tư vấn doanh nghiệp cấp cao',
  'photo-1486406146926-c627a92ad1ab': 'Tòa nhà văn phòng trung tâm tài chính',
  'photo-1558030006-450675393462': 'Tomahawk Steak & Thịt bò ủ khô nướng than hồng',
  'photo-1509440159596-0249088772ff': 'Bánh mì Sourdough ủ men tự nhiên 72 giờ nướng lò củi',
  'photo-1495474472287-4d71bcdd2085': 'Cà phê Specialty Pour-Over & All-Day Brunch',
  'photo-1551183053-bf91a1d81141': 'Mỳ Ý Pasta tươi cán tay thủ công & Sốt San Marzano',
  'photo-1574071318508-1cdbab80d002': 'Pizza Neapolitan nướng lò củi sồi 485°C',
  'photo-1526318896980-cf78c088247c': 'Xiên nướng than trắng Binchotan & Mì Nhật Izakaya',
  'photo-1541544741938-0af808871cc0': 'Bàn tiệc Izakaya đêm & Bia thủ công Highball',
  'photo-1544787219-7f47ccb76574': 'Trà đạo ấm gốm thủ công & Không gian Zen tĩnh lặng',
  'photo-1550966871-3ed3cdb5ed0c': 'Sảnh tiệc Bistro ánh đèn đồng cổ điển',
  'photo-1504674900247-0877df9cc836': 'Bàn tiệc ẩm thực đương đại & Món đặc sản Bếp trưởng',
  'photo-1555396273-367ea4eb4db5': 'Không gian sân vườn ánh đèn dây & Bàn tiệc tối',
  'photo-1566417713940-fe7c737a9ef2': 'Sân thượng Rooftop Sky Lounge ngắm chân trời về đêm',
  'photo-1514362545857-3bc16c4c7d1b': 'Cocktail Negroni xông khói nghệ thuật tại Sky Bar',
  'photo-1464226184884-fa280b87c399': 'Nông trại rau hữu cơ Farm-to-Table thu hoạch bình minh',
  'photo-1540420773420-3366772f4999': 'Rau củ hữu cơ tươi sớm mai & Salad nông trại',
  'photo-1512621776951-a57141f2eefd': 'Mâm món Chay thực dưỡng & Rau hạt hữu cơ thanh lành',
  'photo-1568901346375-23c9450c58cd': 'Double Cheddar Smash Burger bò ủ khô ép giòn cạnh',
  'photo-1550547660-d9450f859349': 'Burger bò nướng phô mai & Bánh Potato Brioche',
  'photo-1559737558-2f5a35f4523b': 'Tôm hùm bông & Hải sản bơi sống chế biến tại bàn',
  'photo-1579871494447-9811cf80d66c': 'Tuyệt phẩm Nigiri Sushi Edomae trên quầy gỗ Hinoki',
  'photo-1553621042-f6e147245754': 'Sashimi & Nhím biển Uni Hokkaido tươi theo mùa',
  'photo-1554118811-1e0d58224f24': 'Không gian Garden Bistro ngập nắng & Brunch cuối tuần',
  'photo-1552566626-52f8b828add9': 'Sảnh đại tiệc gia đình & Quầy Buffet ấm cúng',
  'photo-1414235077428-338989a2e8c0': 'Bàn tiệc Fine Dining ánh nến & Rượu vang Pháp',
};

export function sanitizeMediaCategory(raw) {
  const clean = String(raw || 'general').trim().toLowerCase();
  return VALID_MEDIA_CATEGORIES.has(clean) ? clean : 'general';
}

export function isGenericMediaTitle(title = '') {
  const norm = String(title || '').trim().toLowerCase();
  return GENERIC_TITLES.has(norm);
}

/**
 * Kiểm tra URL có phải tài nguyên hình ảnh hợp lệ (`http://`, `https://`, `/uploads/...`),
 * loại bỏ hoàn toàn biến template `{{...}}`, chuỗi mẫu `...`, trang web ngoài và ảnh placeholder lỗi.
 */
export function isValidImageAssetUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return false;
  const s = rawUrl.trim();
  if (!s || s.includes('{{') || s.includes('${') || s.includes('...')) return false;

  if (s.startsWith('/uploads/')) {
    const cleanPath = s.split('?')[0].split('#')[0].replace(/\/+$/, '');
    return cleanPath.length > '/uploads/'.length;
  }

  if (!/^https?:\/\/\S+$/i.test(s)) return false;

  try {
    const parsed = new URL(s);
    const host = parsed.hostname.toLowerCase();
    const bareHost = host.replace(/^www\./, '');
    if (NON_IMAGE_HOSTS.has(host) || NON_IMAGE_HOSTS.has(bareHost)) return false;
    if (!parsed.pathname || parsed.pathname === '/') return false;
    return true;
  } catch {
    return false;
  }
}

/**
 * Chuẩn hóa URL thành khóa nhận diện duy nhất (Canonical Image Key):
 * - Bỏ toàn bộ query params (`?w=800&q=80` vs `?w=1200&q=80` -> cùng 1 khóa gốc `origin + pathname`).
 * - Chuẩn hóa chữ thường hostname, bỏ `www.`, trim khoảng trắng và dấu `/` cuối.
 * - Đồng nhất đường dẫn `/uploads/<filename>` dù lưu dạng tương đối hay kèm `http://localhost:4000/uploads/...`.
 */
export function normalizeMediaUrlKey(rawUrl) {
  const s = String(rawUrl || '').trim();
  if (!s) return '';

  if (s.startsWith('/uploads/')) {
    const cleanPath = s.split('?')[0].split('#')[0].replace(/\/+$/, '');
    try {
      return decodeURIComponent(cleanPath);
    } catch {
      return cleanPath;
    }
  }

  try {
    const parsed = new URL(s);
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    const cleanPathname = parsed.pathname.replace(/\/+$/, '');

    if (/^(localhost|127\.0\.0\.1|backend)$/i.test(host) && cleanPathname.startsWith('/uploads/')) {
      try {
        return decodeURIComponent(cleanPathname);
      } catch {
        return cleanPathname;
      }
    }

    return `https://${host}${cleanPathname}`;
  } catch {
    return s.split('?')[0].split('#')[0].replace(/\/+$/, '');
  }
}

/**
 * Điểm ưu tiên độ phân giải từ query string (ví dụ `?w=1400` > `?w=800` > `?w=300`)
 */
export function extractResolutionScore(rawUrl = '') {
  const s = String(rawUrl || '');
  const wMatch = /[?&](?:w|width)=(\d+)/i.exec(s);
  if (wMatch) return Number(wMatch[1]);
  const hMatch = /[?&](?:h|height)=(\d+)/i.exec(s);
  if (hMatch) return Number(hMatch[1]);
  return 900;
}

export function cleanDescriptiveTitle(rawTitle = '') {
  const cleaned = String(rawTitle || '')
    .replace(/\{\{[^}]+\}\}/g, '')
    .replace(/\s+(?:Tại|Cùng|Của|Ở)\s*$/gi, '')
    .replace(/\s+[—–·|-]\s*$/g, '')
    .replace(/^\s*[—–·|-]\s+/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (cleaned.length > 110) {
    return `${cleaned.slice(0, 107).trim()}...`;
  }
  return cleaned;
}

export function lookupCuratedTitleByUrl(rawUrl = '') {
  const key = normalizeMediaUrlKey(rawUrl);
  const slug = key.split('/').pop() || '';
  return CURATED_PHOTO_TITLES[slug] || '';
}

/**
 * Quét đệ quy một cấu trúc Template/AST kèm ngữ cảnh để lấy danh sách ảnh đã gán `title` & `category` chuẩn.
 */
export function collectContextualMediaFromObject(node, category = 'restaurant', fallbackTitle = '', catalog = new Map()) {
  if (!node) return catalog;

  if (typeof node === 'string') {
    if (!isValidImageAssetUrl(node)) return catalog;
    const key = normalizeMediaUrlKey(node);
    if (!key) return catalog;

    if (!catalog.has(key)) {
      catalog.set(key, {
        key,
        urls: new Set(),
        titles: [],
        categories: new Set(),
      });
    }
    const entry = catalog.get(key);
    entry.urls.add(node.trim());

    const curated = lookupCuratedTitleByUrl(node);
    if (curated) entry.titles.push(curated);

    const cleanedHint = cleanDescriptiveTitle(fallbackTitle);
    if (cleanedHint && cleanedHint.length >= 4 && !isGenericMediaTitle(cleanedHint)) {
      entry.titles.push(cleanedHint);
    }
    if (category && VALID_MEDIA_CATEGORIES.has(category)) {
      entry.categories.add(category);
    }
    return catalog;
  }

  if (Array.isArray(node)) {
    for (const item of node) {
      collectContextualMediaFromObject(item, category, fallbackTitle, catalog);
    }
    return catalog;
  }

  if (typeof node === 'object') {
    const localTitle =
      node.caption ||
      node.cap ||
      node.dishName ||
      node.chefDishName ||
      node.plaqueDish ||
      node.drinkTitle ||
      node.insetTitle ||
      node.cutOriginTitle ||
      node.featuredDishName ||
      node.chefName ||
      (node.name && node.name !== 'Home' && !node.nodes_json && !node.pages_json ? node.name : '') ||
      node.title ||
      node.headline ||
      node.heading ||
      node.label ||
      fallbackTitle;

    const localCategory =
      node.industry && VALID_MEDIA_CATEGORIES.has(node.industry) ? node.industry : category;

    for (const [field, val] of Object.entries(node)) {
      let fieldHint = localTitle;
      if ((field === 'thumbnail_url' || field === 'thumbnail') && node.name) {
        fieldHint = `Ảnh đại diện ${node.name}`;
      } else if (field === 'backdropImage' && (node.titleLine1 || node.heading)) {
        fieldHint = `Không gian ${[node.titleLine1, node.titleAccent].filter(Boolean).join(' ') || node.heading}`;
      }
      collectContextualMediaFromObject(val, localCategory, fieldHint, catalog);
    }
  }

  return catalog;
}

/**
 * Rút trích danh sách ảnh chuẩn hóa (1 ảnh duy nhất / base URL) từ một Map catalog đã quét.
 */
export function finalizeScannedMediaCatalog(catalog) {
  const result = new Map();

  for (const [key, entry] of catalog.entries()) {
    const sortedUrls = [...entry.urls].sort(
      (a, b) => extractResolutionScore(b) - extractResolutionScore(a)
    );
    const bestUrl = sortedUrls[0];
    const isUpload = bestUrl.startsWith('/uploads/');

    const curated = lookupCuratedTitleByUrl(bestUrl);
    const vnTitle = entry.titles.find((t) =>
      /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(t)
    );
    const bestTitle = curated || vnTitle || entry.titles[0] || 'Hình ảnh mẫu giao diện';

    let bestCategory = 'restaurant';
    if (entry.categories.has('salon') && !entry.categories.has('restaurant')) {
      bestCategory = 'salon';
    } else if (entry.categories.has('business') && !entry.categories.has('restaurant')) {
      bestCategory = 'business';
    } else if (
      entry.categories.has('salon') &&
      /spa|salon|tóc|dưỡng da|aromatherapy|trang điểm/i.test(bestTitle)
    ) {
      bestCategory = 'salon';
    } else if (
      entry.categories.has('business') &&
      /văn phòng|doanh nghiệp|chiến lược|workshop|chuyên gia|tòa nhà|agency/i.test(bestTitle)
    ) {
      bestCategory = 'business';
    } else if (entry.categories.has('general') && entry.categories.size === 1) {
      bestCategory = 'general';
    }

    result.set(key, {
      key,
      url: bestUrl,
      title: bestTitle,
      category: bestCategory,
      source_type: isUpload ? 'upload' : 'url',
      file_name: isUpload ? decodeURIComponent(bestUrl.replace(/^\/uploads\//, '')) : null,
    });
  }

  return result;
}

/**
 * Xây dựng catalog chuẩn từ `SYSTEM_TEMPLATES_SEED` + `DEFAULT_SEED_MEDIA` (dùng cho Backend runtime).
 */
export function buildSystemTemplateMediaCatalog(extraSeedItems = []) {
  const catalog = new Map();
  for (const item of extraSeedItems) {
    collectContextualMediaFromObject(item.url, item.category || 'general', item.title || '', catalog);
  }
  const orderedTemplates = [...SYSTEM_TEMPLATES_SEED].sort((a, b) =>
    a.industry === 'restaurant' ? 1 : -1
  );
  for (const tpl of orderedTemplates) {
    collectContextualMediaFromObject(tpl, tpl.industry || 'restaurant', tpl.name || '', catalog);
  }
  return finalizeScannedMediaCatalog(catalog);
}

/**
 * Tìm bản ghi Media đã tồn tại trong cùng `business_id` theo khóa URL đã chuẩn hóa (bỏ query params).
 */
export async function findExistingMediaByNormalizedUrl(db, businessId, rawUrl) {
  const targetKey = normalizeMediaUrlKey(rawUrl);
  if (!targetKey) return null;

  const [rows] = await db.query(
    'SELECT * FROM media_files WHERE business_id = ? ORDER BY created_at ASC, id ASC',
    [businessId]
  );

  for (const row of rows) {
    if (normalizeMediaUrlKey(row.url) === targetKey) {
      return row;
    }
  }
  return null;
}

/**
 * Dọn sạch ảnh trùng lặp trong `media_files` theo khóa URL chuẩn hóa (`origin + pathname`, không tính `?w=...`):
 * - Giữ lại ĐÚNG 1 bản ghi duy nhất cho mỗi ảnh (ưu tiên file upload / bản ghi cũ nhất hoặc có tiêu đề rõ ràng).
 * - Nâng cấp URL lên độ phân giải cao nhất và cập nhật `title` / `category` mô tả rõ ràng nếu bản ghi giữ lại đang mang tiêu đề chung.
 * - KHÔNG BAO GIỜ xóa file vật lý trong `/uploads` khi dọn trùng bản ghi DB.
 */
export async function deduplicateBusinessMedia(db, businessId, referenceCatalog = null) {
  const [rows] = await db.query(
    'SELECT * FROM media_files WHERE business_id = ? ORDER BY created_at ASC, id ASC',
    [businessId]
  );

  const groups = new Map();
  for (const row of rows) {
    const key = normalizeMediaUrlKey(row.url);
    if (!key) continue;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  }

  const idsToDelete = [];
  let updatedKeepers = 0;
  const keptByKey = new Map();

  for (const [key, groupRows] of groups.entries()) {
    // Ưu tiên chọn bản ghi giữ lại:
    // 1) Bản ghi upload vật lý (`source_type === 'upload'`)
    // 2) Bản ghi đã có title mô tả cụ thể (không phải title tự động chung)
    // 3) Bản ghi cũ nhất (`created_at` sớm nhất - đã sort ở câu SELECT)
    const sortedCandidates = [...groupRows].sort((a, b) => {
      if (a.source_type === 'upload' && b.source_type !== 'upload') return -1;
      if (b.source_type === 'upload' && a.source_type !== 'upload') return 1;
      const aMeaningful = !isGenericMediaTitle(a.title);
      const bMeaningful = !isGenericMediaTitle(b.title);
      if (aMeaningful && !bMeaningful) return -1;
      if (bMeaningful && !aMeaningful) return 1;
      return 0;
    });

    const keeper = sortedCandidates[0];
    for (let i = 1; i < sortedCandidates.length; i += 1) {
      idsToDelete.push(sortedCandidates[i].id);
    }

    const refMeta = referenceCatalog?.get(key) || null;
    let nextUrl = keeper.url;
    let nextTitle = keeper.title;
    let nextCategory = keeper.category || 'general';

    if (keeper.source_type !== 'upload') {
      const candidateUrls = groupRows.map((r) => r.url);
      if (refMeta?.url) candidateUrls.push(refMeta.url);
      candidateUrls.sort((a, b) => extractResolutionScore(b) - extractResolutionScore(a));
      if (candidateUrls[0]) {
        nextUrl = candidateUrls[0];
      }
    }

    if (isGenericMediaTitle(nextTitle)) {
      const siblingMeaningful = groupRows.find((r) => !isGenericMediaTitle(r.title));
      const curated = lookupCuratedTitleByUrl(nextUrl);
      nextTitle =
        siblingMeaningful?.title ||
        refMeta?.title ||
        curated ||
        nextTitle;
    }

    if (refMeta?.category && (isGenericMediaTitle(keeper.title) || keeper.category === 'restaurant')) {
      nextCategory = refMeta.category;
    }

    if (
      nextUrl !== keeper.url ||
      nextTitle !== keeper.title ||
      nextCategory !== keeper.category
    ) {
      await db.query(
        'UPDATE media_files SET url = ?, title = ?, category = ? WHERE id = ?',
        [nextUrl, nextTitle, nextCategory, keeper.id]
      );
      updatedKeepers += 1;
    }

    keptByKey.set(key, {
      ...keeper,
      url: nextUrl,
      title: nextTitle,
      category: nextCategory,
    });
  }

  if (idsToDelete.length > 0) {
    // Xóa theo lô an toàn, không đụng tới file vật lý trong /uploads
    const chunkSize = 200;
    for (let i = 0; i < idsToDelete.length; i += chunkSize) {
      const slice = idsToDelete.slice(i, i + chunkSize);
      const placeholders = slice.map(() => '?').join(', ');
      await db.query(`DELETE FROM media_files WHERE id IN (${placeholders})`, slice);
    }
  }

  return {
    totalBefore: rows.length,
    deletedDuplicates: idsToDelete.length,
    updatedKeepers,
    remainingBeforeInsert: keptByKey.size,
    keptByKey,
  };
}

/**
 * Bổ sung các ảnh còn thiếu từ `scannedCatalogMap` vào `media_files` (idempotent 100%).
 */
export async function insertMissingCatalogMedia(db, businessId, scannedCatalogMap, existingKeptByKey = null) {
  let keptMap = existingKeptByKey;
  if (!keptMap) {
    const [existingRows] = await db.query('SELECT * FROM media_files WHERE business_id = ?', [
      businessId,
    ]);
    keptMap = new Map();
    for (const r of existingRows) {
      const k = normalizeMediaUrlKey(r.url);
      if (k && !keptMap.has(k)) keptMap.set(k, r);
    }
  }

  const rowsToInsert = [];
  for (const [key, item] of scannedCatalogMap.entries()) {
    if (keptMap.has(key)) continue;
    rowsToInsert.push([
      crypto.randomUUID(),
      businessId,
      item.title || 'Hình ảnh mẫu giao diện',
      sanitizeMediaCategory(item.category),
      item.url,
      item.file_name || null,
      item.source_type === 'upload' ? 'upload' : 'url',
    ]);
  }

  if (rowsToInsert.length > 0) {
    await db.query(
      `INSERT INTO media_files (id, business_id, title, category, url, file_name, source_type)
       VALUES ?`,
      [rowsToInsert]
    );
  }

  return {
    insertedCount: rowsToInsert.length,
    totalAfter: keptMap.size + rowsToInsert.length,
  };
}

/**
 * Tự động đồng bộ các URL ảnh mới (chưa có theo khóa URL chuẩn hóa) từ cấu trúc Website / Page AST
 * vào Thư viện Media khi tạo hoặc lưu website, đảm bảo 100% không bao giờ sinh bản ghi trùng lặp.
 */
export async function syncObjectImagesToMedia(
  db,
  businessId = 'biz-default',
  payload = null,
  category = 'general',
  fallbackTitle = ''
) {
  if (!payload) return { insertedCount: 0 };
  const rawCatalog = collectContextualMediaFromObject(payload, category, fallbackTitle, new Map());
  if (rawCatalog.size === 0) return { insertedCount: 0 };
  const finalized = finalizeScannedMediaCatalog(rawCatalog);
  return insertMissingCatalogMedia(db, businessId, finalized, null);
}

