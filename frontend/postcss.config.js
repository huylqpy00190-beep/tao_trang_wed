import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

/**
 * Plugin PostCSS đồng bộ Responsive Breakpoints cho khung mô phỏng Mobile / Tablet trong Builder Canvas:
 * - Trên thiết bị di động thật (/site/:subdomain): @media (min-width: ...) hoạt động tự nhiên 100%.
 * - Trong khung mô phỏng Mobile (data-bp-lock="mobile"): khóa toàn bộ sm (640px), md (768px), lg (1024px), xl (1280px)+.
 * - Trong khung mô phỏng Tablet (data-bp-lock="tablet"): cho phép sm, md và khóa lg (1024px), xl (1280px)+.
 */
function builderViewportSimulatorPlugin() {
  const PSEUDO_ELEMENT_REGEX = /((?:::[\w-]+|:(?:before|after|first-line|first-letter))(?:\([^)]*\))?.*)$/;

  function appendGuard(selector, guard) {
    const trimmed = selector.trim();
    if (!trimmed || trimmed.includes('data-bp-lock')) return selector;
    if (PSEUDO_ELEMENT_REGEX.test(trimmed)) {
      return trimmed.replace(PSEUDO_ELEMENT_REGEX, `${guard}$1`);
    }
    return `${trimmed}${guard}`;
  }

  return {
    postcssPlugin: 'builder-viewport-simulator',
    AtRule: {
      media(atRule) {
        const match = atRule.params.match(/min-width:\s*(\d+)px/);
        if (!match) return;
        const minPx = Number(match[1]);
        if (Number.isNaN(minPx) || minPx < 600) return;

        // < 1024px (sm: 640px, md: 768px) -> chỉ chặn khi mô phỏng Mobile
        // >= 1024px (lg: 1024px, xl: 1280px, 2xl: 1536px) -> chặn cả Mobile lẫn Tablet
        const guard =
          minPx < 1024
            ? ':not([data-bp-lock="mobile"] *)'
            : ':not([data-bp-lock] *)';

        atRule.walkRules((rule) => {
          if (!rule.selectors) return;
          rule.selectors = rule.selectors.map((sel) => appendGuard(sel, guard));
        });
      },
    },
  };
}
builderViewportSimulatorPlugin.postcss = true;

export default {
  plugins: [tailwindcss(), builderViewportSimulatorPlugin(), autoprefixer()],
};
