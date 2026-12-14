/**
 * Biểu thức nhận diện biến động dạng {{business.name}} hoặc có fallback {{business.phone || 0900000000}}
 */
const BINDING_TOKEN_REGEX = /\{\{\s*([^}|]+?)(?:\|\|\s*([^}]+?))?\s*\}\}/g;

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
 * Nội suy một chuỗi chứa biến {{business.*}}
 */
export function resolveBindingString(input, context = {}) {
  if (typeof input !== 'string' || !input.includes('{{')) {
    return input;
  }

  return input.replace(BINDING_TOKEN_REGEX, (fullMatch, pathExpr, fallbackExpr) => {
    const value = getValueByPath(context, pathExpr);
    if (value !== undefined && value !== null && String(value) !== '') {
      return String(value);
    }
    if (fallbackExpr !== undefined) {
      return fallbackExpr.trim();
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
      resolved[key] = bindPropsWithData(val, context);
    }
    return resolved;
  }

  return props;
}
