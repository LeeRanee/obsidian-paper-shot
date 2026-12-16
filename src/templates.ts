// 图片尺寸模板：内置预设与比例计算工具。
// 该模块只处理「尺寸相关」逻辑（宽度 + 宽高比），不涉及分辨率、格式、内边距等。

import L from './L';

export const FREE_TEMPLATE_ID = 'free';
export const CUSTOM_TEMPLATE_ID = 'custom';

// 比例 → 宽高数值映射。free 表示自由长图（不固定高度）。
export const RATIO_MAP: Record<AspectRatioKey, { w: number; h: number } | null> = {
  free: null,
  '9:16': { w: 9, h: 16 },
  '3:4': { w: 3, h: 4 },
  '1:1': { w: 1, h: 1 },
  '4:3': { w: 4, h: 3 },
  '3:2': { w: 3, h: 2 },
  '16:9': { w: 16, h: 9 },
  '21:9': { w: 21, h: 9 },
};

// 内置模板（不可编辑、不持久化）。name 通过 i18n 渲染，此处存 key。
export const BUILTIN_TEMPLATES: ImageTemplate[] = [
  { id: 'free', name: 'free', ratio: 'free', defaultWidth: 640 },
  { id: 'phone-9x16', name: 'phone', ratio: '9:16', defaultWidth: 1080 },
  { id: 'phone-3x4', name: 'phone', ratio: '3:4', defaultWidth: 1080 },
  { id: 'square-1x1', name: 'square', ratio: '1:1', defaultWidth: 1080 },
  { id: 'tablet-4x3', name: 'tablet', ratio: '4:3', defaultWidth: 1600 },
  { id: 'photo-3x2', name: 'photo', ratio: '3:2', defaultWidth: 1600 },
  { id: 'desktop-16x9', name: 'desktop', ratio: '16:9', defaultWidth: 1920 },
  { id: 'ultrawide-21x9', name: 'ultrawide', ratio: '21:9', defaultWidth: 1920 },
];

export function getAllTemplates(custom: ImageTemplate[] = []): ImageTemplate[] {
  return [...BUILTIN_TEMPLATES, ...custom];
}

// 按 id 查找模板（先内置后自定义）
export function findTemplate(
  id: string,
  custom: ImageTemplate[] = [],
): ImageTemplate | undefined {
  return getAllTemplates(custom).find(t => t.id === id);
}

// 模板显示名：内置模板按 name key 走 i18n，自定义模板直接显示用户命名的 name
export function getTemplateLabel(template: ImageTemplate): string {
  switch (template.name) {
    case 'free':
      return L.setting.imageTemplate.free();
    case 'phone':
      return L.setting.imageTemplate.phone();
    case 'tablet':
      return L.setting.imageTemplate.tablet();
    case 'desktop':
      return L.setting.imageTemplate.desktop();
    case 'square':
      return L.setting.imageTemplate.square();
    case 'photo':
      return L.setting.imageTemplate.photo();
    case 'ultrawide':
      return L.setting.imageTemplate.ultrawide();
    default:
      return template.name;
  }
}

// 模板下拉项完整标签：名称 + 比例 + 逻辑尺寸，例如「手机 · 9:16 · 1080×1920」。
// 自由长图不显示比例与尺寸。
export function getTemplateOptionLabel(template: ImageTemplate): string {
  const name = getTemplateLabel(template);
  if (template.ratio === 'free') {
    return name;
  }

  const r = RATIO_MAP[template.ratio];
  const w = template.defaultWidth ?? 640;
  const h = r ? Math.round(w * r.h / r.w) : w;
  return `${name} · ${template.ratio} · ${w}×${h}`;
}

// 应用模板：返回更新后的宽度 + 比例（不改其他设置）。未命中时返回原值。
export function applyTemplate(
  template: ImageTemplate | undefined,
  width: number | undefined,
  ratio: AspectRatioKey,
): { width: number | undefined; ratio: AspectRatioKey } {
  if (!template) {
    return { width, ratio };
  }

  return {
    width: template.defaultWidth ?? width,
    ratio: template.ratio,
  };
}

// 根据宽度与比例计算画布高度（逻辑高度，不含分辨率倍数）。自由长图返回 undefined。
export function getCanvasHeight(
  width: number | undefined,
  ratio: AspectRatioKey,
): number | undefined {
  const r = RATIO_MAP[ratio];
  if (!r) {
    return undefined;
  }

  const w = width || 640;
  return Math.round(w * r.h / r.w);
}

// 根据比例生成「按画布高度分页」的分割位置。
// 每页固定高度 = 画布高度，末页不足时也保持画布高度（底部留白由外层背景补齐），保证每页比例一致。
export function getAspectSplitPositions(
  totalHeight: number,
  canvasHeight: number,
): Array<{ startY: number; height: number }> {
  if (canvasHeight <= 0) {
    return [{ startY: 0, height: totalHeight }];
  }

  const pages = Math.max(1, Math.ceil(totalHeight / canvasHeight));
  const positions: Array<{ startY: number; height: number }> = [];
  for (let i = 0; i < pages; i++) {
    positions.push({ startY: i * canvasHeight, height: canvasHeight });
  }

  return positions;
}

// 判断是否相等
export function isSameRatio(a: AspectRatioKey, b: AspectRatioKey): boolean {
  return a === b;
}

// 比例 key 列表（顺序即下拉展示顺序）
export const RATIO_KEYS: AspectRatioKey[] = [
  'free',
  '9:16',
  '3:4',
  '1:1',
  '4:3',
  '3:2',
  '16:9',
  '21:9',
];

// 判断当前 width + ratio 是否与某模板一致（用于决定是否显示「自定义」）
export function isTemplateApplied(
  template: ImageTemplate | undefined,
  width: number | undefined,
  ratio: AspectRatioKey,
): boolean {
  if (!template) {
    return false;
  }

  if (template.ratio !== ratio) {
    return false;
  }

  if (template.defaultWidth !== undefined && template.defaultWidth !== width) {
    return false;
  }

  return true;
}

// 生成自定义模板 id
export function generateTemplateId(): string {
  return `custom-${Date.now().toString(36)}`;
}
