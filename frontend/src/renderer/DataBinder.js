/**
 * Biểu thức nhận diện biến động dạng {{business.name}} hoặc có fallback {{business.phone || 0900000000}}
 */
const BINDING_TOKEN_REGEX = /\{\{\s*([^}|]+?)(?:\|\|\s*([^}]+?))?\s*\}\}/g;

const NBSP = '\u00A0';

/**
 * Giữ nguyên cụm Tên thương hiệu không bị cắt đôi giữa dòng (vd: "La Maison Bistro" -> "La\u00A0Maison\u00A0Bistro").
 * Với tên quá dài (> 4 từ hoặc > 28 ký tự), chỉ khóa 2 từ đầu và 2 từ cuối để không gây tràn khung trên màn hình Mobile nhỏ.
 */
export function formatBrandNonBreaking(rawName = '') {
  const str = String(rawName).trim();
  if (!str || !/\s/.test(str)) return String(rawName);

  const words = str.split(/\s+/);
  if (words.length <= 4 && str.length <= 28) {
    return words.join(NBSP);
  }

  // Tên thương hiệu dài: ghép cụm đầu & cụm cuối để tránh rớt chữ lẻ nhưng vẫn cho phép xuống dòng ở giữa trên Mobile
  const head = `${words[0]}${NBSP}${words[1]}`;
  const tail = `${words[words.length - 2]}${NBSP}${words[words.length - 1]}`;
  const middle = words.slice(2, -2);
  return [head, ...middle, tail].join(' ');
}

/**
 * Bảo vệ các cụm địa danh cố định trong địa chỉ tiếng Việt (vd: "TP. Hồ Chí Minh", "Quận 1", "128 Nguyễn Huệ")
 * bằng non-breaking space (\u00A0), đồng thời giữ khoảng trắng thường sau dấu phẩy để tự động xuống dòng mượt trên Mobile.
 */
export function formatAddressNonBreaking(rawAddress = '') {
  const str = String(rawAddress).trim();
  if (!str || !/\s/.test(str)) return String(rawAddress);

  const protectFixedPhrases = (segment) =>
    segment
      // Cụm Thành phố / Tỉnh phổ biến
      .replace(
        /\b(TP\.?|Thành\s+phố)\s+(Hồ\s+Chí\s+Minh|Hà\s+Nội|Đà\s+Nẵng|Hải\s+Phòng|Cần\s+Thơ|Thủ\s+Đức|Nha\s+Trang|Đà\s+Lạt|Vũng\s+Tàu|Biên\s+Hòa|Phú\s+Quốc|Huế)\b/gi,
        (match) => match.replace(/\s+/g, NBSP)
      )
      .replace(
        /\b(Hồ\s+Chí\s+Minh|Hà\s+Nội|Đà\s+Nẵng|Hải\s+Phòng|Cần\s+Thơ|Thủ\s+Đức|Nha\s+Trang|Đà\s+Lạt|Vũng\s+Tàu|Phú\s+Quốc)\b/gi,
        (match) => match.replace(/\s+/g, NBSP)
      )
      // Cụm Quận / Phường / Tầng / Số nhà đi kèm mã số hoặc tên ngắn
      .replace(/\b(Quận|Huyện|Phường|Xã|Tầng|Lầu|Số)\s+([^\s,;]+)/gi, `$1${NBSP}$2`);

  const segments = str.split(/,\s*/);
  const formattedSegments = segments.map((seg) => {
    const protectedSeg = protectFixedPhrases(seg.trim());
    if (!protectedSeg) return protectedSeg;

    // Nếu vế địa chỉ ngắn gọn (vd: "128 Nguyễn Huệ", "Quận 1", "TP. Hồ Chí Minh") -> giữ nguyên cả cụm trên cùng 1 dòng
    if (protectedSeg.length <= 22) {
      return protectedSeg.replace(/\s+/g, NBSP);
    }

    // Với vế địa chỉ dài: khóa khoảng trắng cuối cùng của vế để không bao giờ rớt 1 từ đơn lẻ (orphan word)
    return protectedSeg.replace(/\s+(\S+)$/, `${NBSP}$1`);
  });

  return formattedSegments.join(', ');
}

/**
 * Giữ nguyên định dạng số điện thoại trên cùng một dòng (vd: "0901 234 567" -> "0901\u00A0234\u00A0567")
 */
export function formatPhoneNonBreaking(rawPhone = '') {
  const str = String(rawPhone).trim();
  if (!str) return String(rawPhone);
  return str.replace(/\s+/g, NBSP);
}

/**
 * Định dạng chống ngắt chữ thông minh theo đường dẫn biến Data Binding
 */
function formatBoundValue(pathExpr, rawValue, rawMode = false) {
  const strVal = String(rawValue);
  if (rawMode || /^(https?:\/\/|\/|#|mailto:|tel:)/i.test(strVal.trim())) {
    return strVal;
  }

  const normalizedPath = pathExpr.trim();
  if (normalizedPath === 'business.name') {
    return formatBrandNonBreaking(strVal);
  }
  if (normalizedPath === 'business.address') {
    return formatAddressNonBreaking(strVal);
  }
  if (normalizedPath === 'business.phone') {
    return formatPhoneNonBreaking(strVal);
  }
  return strVal;
}

/**
 * Chuẩn hóa context doanh nghiệp để hỗ trợ cả snake_case (logo_url) lẫn camelCase (logoUrl)
 */
export function buildDataBindingContext(business = {}, extraContext = {}) {
  const safeBusiness = business || {};
  return {
    ...extraContext,
    business: {
      ...safeBusiness,
      logo_url: safeBusiness.logo_url ?? safeBusiness.logoUrl ?? '',
      logoUrl: safeBusiness.logoUrl ?? safeBusiness.logo_url ?? '',
    },
  };
}

function getValueByPath(context, rawPath) {
  if (!context || !rawPath) return undefined;
  const segments = rawPath.trim().split('.');
  let current = context;

  for (const key of segments) {
    if (current === null || current === undefined || typeof current !== 'object') {
      return undefined;
    }
    current = current[key];
  }
  return current;
}

/**
 * Nội suy một chuỗi chứa biến {{business.*}} kèm xử lý chống rớt chữ thông minh
 */
export function resolveBindingString(input, context = {}, options = {}) {
  if (typeof input !== 'string' || !input.includes('{{')) {
    return input;
  }

  const rawMode = Boolean(options?.raw);

  return input.replace(BINDING_TOKEN_REGEX, (fullMatch, pathExpr, fallbackExpr) => {
    const value = getValueByPath(context, pathExpr);
    if (value !== undefined && value !== null && String(value) !== '') {
      return formatBoundValue(pathExpr, value, rawMode);
    }
    if (fallbackExpr !== undefined) {
      return formatBoundValue(pathExpr, fallbackExpr.trim(), rawMode);
    }
    return fullMatch;
  });
}

/**
 * Đệ quy thay thế toàn bộ biến {{...}} bên trong Object hoặc Array props mà không làm biến đổi AST gốc
 */
export function bindPropsWithData(props, context = {}) {
  if (props === null || props === undefined) return props;

  if (typeof props === 'string') {
    return resolveBindingString(props, context);
  }

  if (Array.isArray(props)) {
    return props.map((item) => bindPropsWithData(item, context));
  }

  if (typeof props === 'object') {
    const resolved = {};
    for (const [key, val] of Object.entries(props)) {
      // Giữ nguyên giá trị raw cho các prop URL / đường dẫn liên kết / mã màu
      const isUrlOrHrefKey = /(url|href|src|image|img|logo|color|bg)$/i.test(key);
      resolved[key] =
        typeof val === 'string' && isUrlOrHrefKey
          ? resolveBindingString(val, context, { raw: true })
          : bindPropsWithData(val, context);
    }
    return resolved;
  }

  return props;
}
