import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { getBlockDefinition, isBannerBlockType } from '../../../registry/index.js';
import { getIndustryStrategy } from '../../dashboard/IndustryConfig/industryStrategies.js';
import {
  buildPageAstFromBlockTypes,
  buildPresetPageAst,
  RESTAURANT_FULL_PRESETS,
} from './restaurantPresets.js';

const MAX_HISTORY_STEPS = 50;

function cloneDeep(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function generateNodeId(type) {
  const rand = Math.random().toString(36).slice(2, 7);
  return `node_${type.toLowerCase()}_${Date.now().toString(36)}_${rand}`;
}

/**
 * Kiểm tra xem candidateParentId có nằm bên trong cây con của nodeId hay không (chống vòng lặp đệ quy khi moveNode)
 */
function isDescendant(nodes, nodeId, candidateParentId) {
  if (nodeId === candidateParentId) return true;
  const target = nodes[nodeId];
  if (!target || !Array.isArray(target.childrenIds)) return false;

  for (const childId of target.childrenIds) {
    if (childId === candidateParentId || isDescendant(nodes, childId, candidateParentId)) {
      return true;
    }
  }
  return false;
}

/**
 * Xóa đệ quy một node cùng toàn bộ hậu duệ khỏi bảng phẳng `nodes`
 */
function deleteSubtreeRecursive(nodes, nodeId) {
  const target = nodes[nodeId];
  if (!target) return [];

  const removedIds = [nodeId];
  if (Array.isArray(target.childrenIds)) {
    for (const childId of target.childrenIds) {
      removedIds.push(...deleteSubtreeRecursive(nodes, childId));
    }
  }
  delete nodes[nodeId];
  return removedIds;
}

/**
 * Nhân bản đệ quy một nhánh node với ID mới
 */
function cloneSubtreeRecursive(nodes, sourceNodeId, newParentId) {
  const source = nodes[sourceNodeId];
  if (!source) return null;

  const newId = generateNodeId(source.type);
  const clonedChildrenIds = [];

  if (Array.isArray(source.childrenIds)) {
    for (const childId of source.childrenIds) {
      const clonedChildId = cloneSubtreeRecursive(nodes, childId, newId);
      if (clonedChildId) clonedChildrenIds.push(clonedChildId);
    }
  }

  nodes[newId] = {
    id: newId,
    type: source.type,
    parentId: newParentId,
    props: cloneDeep(source.props || {}),
    childrenIds: clonedChildrenIds,
  };

  return newId;
}

/**
 * Cây Normalized JSON AST khởi tạo mặc định (O(1) lookup theo id + mảng childrenIds)
 */
export const INITIAL_NODES = {
  root: {
    id: 'root',
    type: 'Container',
    parentId: null,
    props: {
      paddingY: 0,
      paddingX: 0,
      backgroundColor: '#ffffff',
      maxWidth: '100%',
    },
    childrenIds: ['node_nav_1', 'node_hero_1', 'node_mosaic_1', 'node_footer_1'],
  },
  node_nav_1: {
    id: 'node_nav_1',
    type: 'NavClassic',
    parentId: 'root',
    props: {
      logoUrl: '{{business.logo_url}}',
      brandName: '{{business.name}}',
      menuItems: [
        { label: 'Trang chủ', href: '#' },
        { label: 'Thực đơn', href: '#menu' },
        { label: 'Giới thiệu', href: '#about' },
        { label: 'Không gian', href: '#gallery' },
        { label: 'Liên hệ', href: '#booking' },
      ],
      ctaLabel: 'Đặt bàn: {{business.phone}}',
      ctaHref: '#booking',
      backgroundColor: '#ffffff',
      textColor: '#0f172a',
      accentColor: '#2563eb',
      sticky: true,
    },
    childrenIds: [],
  },
  node_hero_1: {
    id: 'node_hero_1',
    type: 'BannerFineDining',
    parentId: 'root',
    props: {
      sectionId: 'hero',
      eyebrow: 'AUTUMN – WINTER TASTING SYMPHONY',
      titleLine1: 'Nghệ Thuật',
      titleAccent: 'Ẩm Thực Thượng Lưu',
      titleLine3: 'Tinh Tế.',
      subtitle:
        'Không gian sang trọng và ấm cúng ngay trung tâm — {{business.address}}. Đặt bàn ngay hôm nay để thưởng thức thực đơn đặc sắc của Bếp trưởng.',
      primaryCtaLabel: 'Book a Table',
      secondaryCtaLabel: 'View Menu',
      primaryCtaHref: '#booking',
      secondaryCtaHref: '#menu',
      ctaBehavior: 'anchor',
    },
    childrenIds: [],
  },
  node_mosaic_1: {
    id: 'node_mosaic_1',
    type: 'Mosaic5',
    parentId: 'root',
    props: {
      heading: 'Không gian & Món ăn đặc trưng của {{business.name}}',
      subheading: 'Sự kết hợp hài hòa giữa nguyên liệu tươi ngon và nghệ thuật bài trí hiện đại.',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
          caption: 'Bít tết sườn nướng than hoa',
        },
        {
          url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
          caption: 'Quầy Bar & Rượu vang tuyển chọn',
        },
        {
          url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
          caption: 'Cocktail thủ công đặc biệt',
        },
        {
          url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
          caption: 'Món Âu chuẩn vị bếp trưởng',
        },
        {
          url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
          caption: 'Không gian tiệc tối lãng mạn',
        },
      ],
      gap: 16,
      borderRadius: 16,
      rowHeight: 210,
      backgroundColor: '#ffffff',
    },
    childrenIds: [],
  },
  node_footer_1: {
    id: 'node_footer_1',
    type: 'FooterDefault',
    parentId: 'root',
    props: {
      copyright: '© 2026 {{business.name}} — Địa chỉ: {{business.address}} | Hotline: {{business.phone}}',
      backgroundColor: '#0f172a',
      textColor: '#cbd5e1',
    },
    childrenIds: [],
  },
};

/**
 * Push snapshot hiện tại vào history.past để hỗ trợ Undo/Redo
 */
function pushHistorySnapshot(state) {
  state.history.past.push({
    nodes: cloneDeep(state.nodes),
    rootNodeId: state.rootNodeId,
  });
  if (state.history.past.length > MAX_HISTORY_STEPS) {
    state.history.past.shift();
  }
  state.history.future = [];
}

const ACTIVE_WEBSITE_STORAGE_KEY = 'wb_active_website_id';

function readPersistedWebsiteId() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(ACTIVE_WEBSITE_STORAGE_KEY) || 'web-default';
    }
  } catch {
    // ignore storage errors
  }
  return 'web-default';
}

function persistWebsiteId(id) {
  try {
    if (id && typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(ACTIVE_WEBSITE_STORAGE_KEY, id);
    }
  } catch {
    // ignore storage errors
  }
}

export const useBuilderStore = create(
  immer((set, get) => ({
    // 1. Metadata Website & Hồ sơ Doanh nghiệp (nguồn cho DataBinder)
    businessId: 'biz-default',
    websiteId: readPersistedWebsiteId(),
    websiteName: 'La Maison Bistro — Trang chính',
    websiteStatus: 'published',
    publishedVersion: 'v1.0.0',
    subdomain: 'lamaison',
    websitesList: [],
    business: {
      id: 'biz-default',
      name: 'La Maison Bistro',
      industry: 'restaurant',
      email: 'contact@lamaison.vn',
      phone: '0901 234 567',
      address: '128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
      logo_url: 'https://placehold.co/160x48/0f172a/ffffff?text=La+Maison',
    },

    // Quản lý danh sách trang
    pages: [
      { id: 'page-home-default', name: 'Home', slug: '/' },
      { id: 'page-shop', name: 'Online-Shop', slug: '/shop' },
      { id: 'page-booking', name: 'Booking', slug: '/booking' },
    ],
    activePageSlug: '/',
    // Danh sách slug đã tồn tại trong DB (đồng bộ từ getWebsite) để BuilderLayout
    // không gọi tải những trang gợi ý cục bộ chưa từng lưu -> tránh 404 trong console.
    savedPageSlugs: [],
    syncedPagesWebsiteId: null,

    // 2. Normalized JSON Tree (AST) — Mặc định dựng sẵn đầy đủ 1 trang Nhà hàng từ Header (01) đến Footer (11)
    nodes: buildPresetPageAst(RESTAURANT_FULL_PRESETS[0]),
    rootNodeId: 'root',

    // 3. UI & Selection State
    selectedNodeId: null,
    hoveredNodeId: null,
    viewport: 'desktop', // 'desktop' | 'tablet' | 'mobile'
    zoom: 100,
    isEditMode: true,
    isDirty: false,

    // 4. Lịch sử Undo / Redo
    history: {
      past: [],
      future: [],
    },

    // =========================================================================
    // ACTIONS: Selection & Viewport
    // =========================================================================

    selectNode: (nodeId) =>
      set((state) => {
        state.selectedNodeId = nodeId && state.nodes[nodeId] ? nodeId : null;
      }),

    setHoveredNode: (nodeId) =>
      set((state) => {
        state.hoveredNodeId = nodeId && state.nodes[nodeId] ? nodeId : null;
      }),

    setViewport: (viewport) =>
      set((state) => {
        if (['desktop', 'tablet', 'mobile'].includes(viewport)) {
          state.viewport = viewport;
        }
      }),

    setZoom: (zoom) =>
      set((state) => {
        state.zoom = Math.min(200, Math.max(50, Number(zoom) || 100));
      }),

    setEditMode: (isEditMode) =>
      set((state) => {
        state.isEditMode = Boolean(isEditMode);
        if (!isEditMode) {
          state.selectedNodeId = null;
          state.hoveredNodeId = null;
        }
      }),

    setActivePageSlug: (slug) =>
      set((state) => {
        state.activePageSlug = slug;
        state.selectedNodeId = null;
        state.hoveredNodeId = null;
      }),

    setBusiness: (businessData) =>
      set((state) => {
        state.business = { ...state.business, ...businessData };
        if (Array.isArray(businessData?.websites) && businessData.websites.length > 0) {
          if (state.websitesList.length === 0) {
            state.websitesList = businessData.websites;
          }
          const matched =
            businessData.websites.find((w) => w.id === state.websiteId) ||
            businessData.websites[0];
          if (matched) {
            state.websiteId = matched.id || state.websiteId;
            if (matched.name) state.websiteName = matched.name;
            if (matched.subdomain) state.subdomain = matched.subdomain;
            if (matched.status) state.websiteStatus = matched.status;
            if (matched.published_version) state.publishedVersion = matched.published_version;
            persistWebsiteId(state.websiteId);
          }
        }
      }),

    setWebsitesList: (list) =>
      set((state) => {
        const cleanList = Array.isArray(list) ? list : [];
        state.websitesList = cleanList;
        if (cleanList.length > 0) {
          const matched = cleanList.find((w) => w.id === state.websiteId) || cleanList[0];
          if (matched) {
            state.websiteId = matched.id;
            if (matched.name) state.websiteName = matched.name;
            if (matched.subdomain) state.subdomain = matched.subdomain;
            if (matched.status) state.websiteStatus = matched.status;
            if (matched.published_version) state.publishedVersion = matched.published_version;
            persistWebsiteId(matched.id);
          }
        }
      }),

    setSubdomain: (subdomain) =>
      set((state) => {
        if (subdomain) {
          state.subdomain = subdomain;
          const idx = state.websitesList.findIndex((w) => w.id === state.websiteId);
          if (idx >= 0) {
            state.websitesList[idx].subdomain = subdomain;
          }
        }
      }),

    /**
     * Đồng bộ metadata của Website đang mở hoặc được chọn trên Dashboard / Builder
     */
    setActiveWebsiteMeta: (site) =>
      set((state) => {
        if (!site) return;
        if (site.id) {
          state.websiteId = site.id;
          persistWebsiteId(site.id);
        }
        if (site.name) state.websiteName = site.name;
        if (site.subdomain) state.subdomain = site.subdomain;
        if (site.status) state.websiteStatus = site.status;
        if (site.published_version) state.publishedVersion = site.published_version;
        if (site.global_config && typeof site.global_config === 'object') {
          state.globalConfig = { ...(state.globalConfig || {}), ...site.global_config };
        }

        if (site.id && Array.isArray(state.websitesList)) {
          const existingIdx = state.websitesList.findIndex((w) => w.id === site.id);
          if (existingIdx >= 0) {
            state.websitesList[existingIdx] = {
              ...state.websitesList[existingIdx],
              ...site,
            };
          } else if (site.name && site.subdomain) {
            state.websitesList.unshift(site);
          }
        }

        if (site.business && typeof site.business === 'object') {
          state.business = { ...state.business, ...site.business };
        }
        if (Array.isArray(site.pages) && site.pages.length > 0) {
          state.pages = site.pages.map((p) => ({
            id: p.id,
            name: p.name,
            slug: p.slug,
          }));
          state.savedPageSlugs = state.pages.map((p) => p.slug);
          state.syncedPagesWebsiteId = site.id || state.websiteId;
          const hasCurrentSlug = state.pages.some((p) => p.slug === state.activePageSlug);
          if (!hasCurrentSlug) {
            const homePage = state.pages.find((p) => p.slug === '/') || state.pages[0];
            state.activePageSlug = homePage.slug;
          }
        }
      }),

    /**
     * Áp dụng Strategy Pattern khi đổi ngành nghề:
     * - Cập nhật industry của doanh nghiệp
     * - Cập nhật danh sách trang theo menu gợi ý của ngành
     * - Đồng bộ menuItems & CTA của khối NavClassic (và tùy chọn cập nhật mẫu HeroBanner)
     */
    applyIndustryStrategy: (industryCode, options = { syncNavAndPages: true, syncHero: false }) =>
      set((state) => {
        const strategy = getIndustryStrategy(industryCode);
        state.business.industry = strategy.id;

        if (options.syncNavAndPages !== false) {
          state.pages = [
            { id: 'page-home-default', name: 'Home', slug: '/' },
            ...strategy.suggestedSidebarMenus.map((item) => ({
              id: `page-${item.id}`,
              name: item.label,
              slug: item.slug,
            })),
          ];

          Object.values(state.nodes).forEach((node) => {
            if (node.type === 'NavClassic') {
              node.props.menuItems = cloneDeep(strategy.defaultNavItems);
              node.props.ctaLabel = strategy.ctaLabel;
              node.props.accentColor = strategy.accentColor;
            }
            if (options.syncHero && node.type === 'HeroBanner') {
              node.props = {
                ...node.props,
                ...cloneDeep(strategy.heroPreset),
                ctaColor: strategy.accentColor,
              };
            }
          });
          state.isDirty = true;
        }
      }),

    ensurePageBySlug: (slug, name) =>
      set((state) => {
        const exists = state.pages.some((p) => p.slug === slug);
        if (!exists) {
          state.pages.push({
            id: `page-${slug.replace(/[^a-z0-9]/gi, '') || 'sub'}`,
            name: name || slug,
            slug,
          });
        }
        state.activePageSlug = slug;
        state.selectedNodeId = null;
      }),

    // Xoá 1 trang con khỏi danh sách (trang chủ "/" được bảo vệ, không xoá được).
    // Nếu trang bị xoá đang mở thì tự chuyển về trang chủ để BuilderLayout nạp lại nội dung Home.
    removePageBySlug: (slug) =>
      set((state) => {
        if (!slug || slug === '/') return;
        state.pages = state.pages.filter((p) => p.slug !== slug);
        if (state.activePageSlug === slug) {
          const homePage = state.pages.find((p) => p.slug === '/') || state.pages[0];
          state.activePageSlug = homePage ? homePage.slug : '/';
        }
        state.selectedNodeId = null;
        state.hoveredNodeId = null;
      }),

    markPageSaved: (slug) =>
      set((state) => {
        if (slug && !state.savedPageSlugs.includes(slug)) {
          state.savedPageSlugs.push(slug);
        }
      }),

    /**
     * Nạp nhanh 1 trong 9 Mẫu Trang Nhà Hàng Hoàn Chỉnh (Header 01 -> Footer 11) hoặc tạo trang trắng
     */
    applyRestaurantPreset: (presetId) =>
      set((state) => {
        pushHistorySnapshot(state);

        if (presetId === 'blank') {
          state.nodes = buildPageAstFromBlockTypes([]);
        } else {
          const preset =
            RESTAURANT_FULL_PRESETS.find((p) => p.id === presetId) || RESTAURANT_FULL_PRESETS[0];
          state.nodes = buildPresetPageAst(preset);
        }

        state.rootNodeId = 'root';
        state.selectedNodeId = null;
        state.hoveredNodeId = null;
        state.isDirty = true;
      }),

    // =========================================================================
    // ACTIONS: Thao tác trên Normalized AST (addNode, updateNodeProps, moveNode, deleteNode)
    // =========================================================================

    /**
     * Thay thế ngay khối Hero Banner hiện tại trên trang bằng 1 trong 6 Mẫu Banner mới
     * (hoặc chèn mới ngay dưới thanh Điều hướng nếu trang chưa có Banner), sau đó chọn khối để chỉnh sửa trong RightInspector.
     */
    replaceOrInsertBanner: (bannerType, overrideProps = {}) =>
      set((state) => {
        const definition = getBlockDefinition(bannerType);
        const rootNode = state.nodes[state.rootNodeId];
        if (!definition || !rootNode) return;

        pushHistorySnapshot(state);

        const rootChildren = Array.isArray(rootNode.childrenIds) ? rootNode.childrenIds : [];
        const existingBannerId = rootChildren.find((cid) => {
          const n = state.nodes[cid];
          return n && isBannerBlockType(n.type);
        });

        const nextProps = {
          ...cloneDeep(definition.defaultProps || {}),
          ctaBehavior: 'anchor',
          ...cloneDeep(overrideProps || {}),
        };

        if (existingBannerId && state.nodes[existingBannerId]) {
          state.nodes[existingBannerId].type = bannerType;
          state.nodes[existingBannerId].props = nextProps;
          state.selectedNodeId = existingBannerId;
        } else {
          const newId = generateNodeId(bannerType);
          state.nodes[newId] = {
            id: newId,
            type: bannerType,
            parentId: state.rootNodeId,
            props: nextProps,
            childrenIds: [],
          };
          const navIdx = rootChildren.findIndex((cid) => {
            const n = state.nodes[cid];
            return n && getBlockDefinition(n.type)?.category === '01_navigation';
          });
          const insertIdx = navIdx >= 0 ? navIdx + 1 : 0;
          rootNode.childrenIds.splice(insertIdx, 0, newId);
          state.selectedNodeId = newId;
        }

        state.isEditMode = true;
        state.isDirty = true;
      }),

    addNode: (blockType, parentId, index = -1) =>
      set((state) => {
        const definition = getBlockDefinition(blockType);
        const targetParentId = parentId && state.nodes[parentId] ? parentId : state.rootNodeId;
        const parentNode = state.nodes[targetParentId];

        if (!definition || !parentNode) return;

        pushHistorySnapshot(state);

        const newId = generateNodeId(blockType);
        const newNode = {
          id: newId,
          type: blockType,
          parentId: targetParentId,
          props: cloneDeep(definition.defaultProps || {}),
          childrenIds: [],
        };

        state.nodes[newId] = newNode;

        if (!Array.isArray(parentNode.childrenIds)) {
          parentNode.childrenIds = [];
        }

        if (index >= 0 && index <= parentNode.childrenIds.length) {
          parentNode.childrenIds.splice(index, 0, newId);
        } else {
          parentNode.childrenIds.push(newId);
        }

        state.selectedNodeId = newId;
        state.isDirty = true;
      }),

    updateNodeProps: (nodeId, partialProps, options = { recordHistory: true }) =>
      set((state) => {
        const targetNode = state.nodes[nodeId];
        if (!targetNode || !partialProps || typeof partialProps !== 'object') return;

        if (options.recordHistory !== false) {
          pushHistorySnapshot(state);
        }

        targetNode.props = {
          ...targetNode.props,
          ...partialProps,
        };
        state.isDirty = true;
      }),

    moveNode: (nodeId, targetParentId, targetIndex) =>
      set((state) => {
        if (!nodeId || nodeId === state.rootNodeId) return;

        const node = state.nodes[nodeId];
        const nextParentId = targetParentId || node?.parentId || state.rootNodeId;
        const nextParent = state.nodes[nextParentId];

        if (!node || !nextParent) return;
        // Chặn kéo một Container vào chính nó hoặc con cháu của nó
        if (isDescendant(state.nodes, nodeId, nextParentId)) return;

        const oldParent = state.nodes[node.parentId];
        if (!oldParent || !Array.isArray(oldParent.childrenIds)) return;

        const currentIndex = oldParent.childrenIds.indexOf(nodeId);
        if (oldParent.id === nextParent.id && currentIndex === targetIndex) return;

        pushHistorySnapshot(state);

        // Gỡ khỏi parent cũ
        if (currentIndex !== -1) {
          oldParent.childrenIds.splice(currentIndex, 1);
        }

        if (!Array.isArray(nextParent.childrenIds)) {
          nextParent.childrenIds = [];
        }

        const clampedIndex =
          typeof targetIndex === 'number' && targetIndex >= 0
            ? Math.min(targetIndex, nextParent.childrenIds.length)
            : nextParent.childrenIds.length;

        nextParent.childrenIds.splice(clampedIndex, 0, nodeId);
        node.parentId = nextParentId;
        state.isDirty = true;
      }),

    moveNodeStep: (nodeId, direction = 'up') => {
      const state = get();
      const node = state.nodes[nodeId];
      if (!node || !node.parentId) return;
      const parent = state.nodes[node.parentId];
      if (!parent || !Array.isArray(parent.childrenIds)) return;

      const idx = parent.childrenIds.indexOf(nodeId);
      if (idx === -1) return;

      const nextIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (nextIdx < 0 || nextIdx >= parent.childrenIds.length) return;

      get().moveNode(nodeId, parent.id, nextIdx);
    },

    duplicateNode: (nodeId) =>
      set((state) => {
        if (!nodeId || nodeId === state.rootNodeId) return;
        const source = state.nodes[nodeId];
        if (!source || !source.parentId) return;

        const parent = state.nodes[source.parentId];
        if (!parent || !Array.isArray(parent.childrenIds)) return;

        pushHistorySnapshot(state);

        const clonedRootId = cloneSubtreeRecursive(state.nodes, nodeId, parent.id);
        if (!clonedRootId) return;

        const idx = parent.childrenIds.indexOf(nodeId);
        parent.childrenIds.splice(idx + 1, 0, clonedRootId);
        state.selectedNodeId = clonedRootId;
        state.isDirty = true;
      }),

    deleteNode: (nodeId) =>
      set((state) => {
        if (!nodeId || nodeId === state.rootNodeId || !state.nodes[nodeId]) return;

        pushHistorySnapshot(state);

        const target = state.nodes[nodeId];
        const parent = target.parentId ? state.nodes[target.parentId] : null;

        if (parent && Array.isArray(parent.childrenIds)) {
          parent.childrenIds = parent.childrenIds.filter((id) => id !== nodeId);
        } else {
          // Fallback quét nếu node cũ chưa lưu parentId
          Object.values(state.nodes).forEach((n) => {
            if (Array.isArray(n.childrenIds)) {
              n.childrenIds = n.childrenIds.filter((id) => id !== nodeId);
            }
          });
        }

        const removedIds = deleteSubtreeRecursive(state.nodes, nodeId);

        if (state.selectedNodeId && removedIds.includes(state.selectedNodeId)) {
          state.selectedNodeId = null;
        }
        if (state.hoveredNodeId && removedIds.includes(state.hoveredNodeId)) {
          state.hoveredNodeId = null;
        }

        state.isDirty = true;
      }),

    // =========================================================================
    // ACTIONS: Undo / Redo & Đồng bộ Server
    // =========================================================================

    undo: () =>
      set((state) => {
        if (state.history.past.length === 0) return;

        const previous = state.history.past.pop();
        state.history.future.unshift({
          nodes: cloneDeep(state.nodes),
          rootNodeId: state.rootNodeId,
        });

        state.nodes = previous.nodes;
        state.rootNodeId = previous.rootNodeId;

        if (state.selectedNodeId && !state.nodes[state.selectedNodeId]) {
          state.selectedNodeId = null;
        }
        state.isDirty = true;
      }),

    redo: () =>
      set((state) => {
        if (state.history.future.length === 0) return;

        const next = state.history.future.shift();
        state.history.past.push({
          nodes: cloneDeep(state.nodes),
          rootNodeId: state.rootNodeId,
        });

        state.nodes = next.nodes;
        state.rootNodeId = next.rootNodeId;

        if (state.selectedNodeId && !state.nodes[state.selectedNodeId]) {
          state.selectedNodeId = null;
        }
        state.isDirty = true;
      }),

    loadPageTree: ({ nodes, rootNodeId = 'root', slug }) =>
      set((state) => {
        // Chuẩn hóa tương thích nếu dữ liệu cũ từ DB dùng `children` thay vì `childrenIds`
        const normalized = {};
        Object.entries(nodes || {}).forEach(([id, rawNode]) => {
          normalized[id] = {
            ...rawNode,
            id,
            childrenIds: Array.isArray(rawNode.childrenIds)
              ? rawNode.childrenIds
              : Array.isArray(rawNode.children)
                ? rawNode.children
                : [],
          };
        });

        // Đảm bảo parentId đầy đủ
        Object.values(normalized).forEach((parent) => {
          parent.childrenIds.forEach((childId) => {
            if (normalized[childId]) {
              normalized[childId].parentId = parent.id;
            }
          });
        });

        state.nodes = normalized;
        state.rootNodeId = rootNodeId;
        if (slug) state.activePageSlug = slug;
        state.selectedNodeId = null;
        state.hoveredNodeId = null;
        state.history = { past: [], future: [] };
        state.isDirty = false;
      }),

    markSaved: () =>
      set((state) => {
        state.isDirty = false;
      }),
  }))
);
