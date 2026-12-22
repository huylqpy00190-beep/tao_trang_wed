import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

/**
 * Plugin PostCSS đồng bộ Responsive Breakpoints cho khung mô phỏng Mobile / Tablet / Desktop trong Builder Canvas:
 * - Trên trang thật (/site/:subdomain): @media (min-width: ...) hoạt động tự nhiên 100%.
 * - Trong khung mô phỏng Mobile (data-bp-lock="mobile"): khóa toàn bộ sm (640px), md (768px), lg (1024px), xl (1280px)+.
 * - Trong khung mô phỏng Tablet (data-bp-lock="tablet"): cho phép sm, md và khóa lg (1024px), xl (1280px)+.
 * - Trong khung mô phỏng Desktop 1280px (data-bp-desktop="true"): kích hoạt đầy đủ sm..xl ngay cả khi cửa sổ trình duyệt đang chia đôi màn hình (< 1024px).
 */
function builderViewportSimulatorPlugin() {
  const PSEUDO_ELEMENT_REGEX = /((?:::[\w-]+|:(?:before|after|first-line|first-letter))(?:\([^)]*\))?.*)$/;
  const processedAtRules = new WeakSet();

  function appendGuard(selector, guard) {
    const trimmed = selector.trim();
    if (!trimmed || trimmed.includes('data-bp-lock') || trimmed.includes('data-bp-desktop')) {
      return selector;
    }
    if (PSEUDO_ELEMENT_REGEX.test(trimmed)) {
      return trimmed.replace(PSEUDO_ELEMENT_REGEX, `${guard}$1`);
    }
    return `${trimmed}${guard}`;
  }

  function prefixDesktopScope(selector) {
    const trimmed = selector.trim();
    if (!trimmed || trimmed.includes('data-bp-desktop')) return null;
    if (/^(?:html|body|:root)(?=$|[\s.:#\[>+~])/.test(trimmed)) return null;
    return `[data-bp-desktop="true"] ${trimmed}`;
  }

  return {
    postcssPlugin: 'builder-viewport-simulator',
    OnceExit(root) {
      root.walkAtRules('media', (atRule) => {
        const match = atRule.params.match(/min-width:\s*(\d+)px/);
        if (!match) return;
        const minPx = Number(match[1]);
        if (Number.isNaN(minPx) || minPx < 600) return;

        // 1. Tạo bản sao rule cho khung Desktop 1280px (sm: 640 -> xl: 1280) trước khi gắn guard
        const isPureMinWidth = /^\(\s*min-width:\s*\d+px\s*\)$/.test(atRule.params.trim());
        const desktopClones = [];
        if (isPureMinWidth && minPx >= 640 && minPx <= 1280) {
          atRule.walkRules((rule) => {
            if (!rule.selectors || rule.parent !== atRule) return;
            const desktopSelectors = rule.selectors
              .map((sel) => prefixDesktopScope(sel))
              .filter(Boolean);
            if (desktopSelectors.length > 0) {
              const cloned = rule.clone();
              cloned.selectors = desktopSelectors;
              desktopClones.push(cloned);
            }
          });
        }

        // 2. Gắn guard khóa Mobile / Tablet trên @media gốc
        const guard =
          minPx < 1024
            ? ':not([data-bp-lock="mobile"] *)'
            : ':not([data-bp-lock] *)';

        atRule.walkRules((rule) => {
          if (!rule.selectors) return;
          rule.selectors = rule.selectors.map((sel) => appendGuard(sel, guard));
        });

        // 3. Chèn các rule Desktop theo đúng thứ tự gốc ngay sau @media để giữ nguyên thứ tự ưu tiên sm -> md -> lg -> xl
        let cursor = atRule;
        for (const clonedRule of desktopClones) {
          cursor.after(clonedRule);
          cursor = clonedRule;
        }
      });
    },
  };
}
builderViewportSimulatorPlugin.postcss = true;

export default {
  plugins: [tailwindcss(), builderViewportSimulatorPlugin(), autoprefixer()],
};
