import { getBlockDefinition } from '../../../registry/index.js';
import { RESTAURANT_PRESETS_1_TO_5 } from './presets1to5.js';
import { RESTAURANT_PRESETS_6_TO_9 } from './presets6to9.js';
import { RESTAURANT_PRESETS_10_TO_12 } from './presets10to12.js';

function cloneDeep(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Xây dựng cây Normalized JSON AST hoàn chỉnh từ danh sách các khối Section (Header -> Footer).
 * Hỗ trợ cả mảng tên khối `['NavClassic', ...]` lẫn mảng cấu hình chi tiết `[{ type, props }, ...]`.
 */
export function buildPageAstFromBlockTypes(blockEntries = [], rootProps = {}) {
  const firstObjEntry = Array.isArray(blockEntries)
    ? blockEntries.find((e) => e && typeof e === 'object' && e.props)
    : null;
  const inferredBg =
    rootProps.backgroundColor ||
    firstObjEntry?.props?.wrapperBg ||
    firstObjEntry?.props?.backgroundColor ||
    '#ffffff';

  const nodes = {
    root: {
      id: 'root',
      type: 'Container',
      parentId: null,
      props: {
        paddingY: 0,
        paddingX: 0,
        backgroundColor: inferredBg,
        maxWidth: '100%',
        ...cloneDeep(rootProps),
      },
      childrenIds: [],
    },
  };

  if (!Array.isArray(blockEntries)) return nodes;

  blockEntries.forEach((rawEntry, idx) => {
    const entry =
      typeof rawEntry === 'string'
        ? { type: rawEntry, props: {} }
        : rawEntry || {};
    if (!entry.type) return;

    const def = getBlockDefinition(entry.type);
    if (!def) return;

    const nodeId = `node_${entry.type.toLowerCase()}_${idx + 1}`;
    nodes[nodeId] = {
      id: nodeId,
      type: entry.type,
      parentId: 'root',
      props: {
        ...cloneDeep(def.defaultProps || {}),
        ...cloneDeep(entry.props || {}),
      },
      childrenIds: [],
    };
    nodes.root.childrenIds.push(nodeId);
  });

  return nodes;
}

/**
 * Xây dựng AST hoàn chỉnh cho một Preset theo object hoặc presetId
 */
export function buildPresetPageAst(presetOrId) {
  const preset =
    typeof presetOrId === 'string'
      ? RESTAURANT_FULL_PRESETS.find((p) => p.id === presetOrId)
      : presetOrId;
  if (!preset) return buildPageAstFromBlockTypes([]);
  return buildPageAstFromBlockTypes(preset.blocks, {
    backgroundColor: preset.rootBg || '#ffffff',
  });
}

/**
 * 12 Bộ Mẫu Trang Web Nhà Hàng Chuyên Nghiệp Chuẩn UX từ Header (01) đến Footer (11)
 * Ánh xạ 1-1 đủ 12 Hero Banner chuyển động chuyên biệt (không có 2 mẫu nào dùng trùng 1 loại banner).
 */
export const RESTAURANT_FULL_PRESETS = [
  ...RESTAURANT_PRESETS_1_TO_5,
  ...RESTAURANT_PRESETS_6_TO_9,
  ...RESTAURANT_PRESETS_10_TO_12,
].map((preset) => ({
  ...preset,
  blockTypes: preset.blocks.map((b) => (typeof b === 'string' ? b : b.type)),
}));
