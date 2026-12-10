import type { CategoryConfig, TemplateConfig, WebsiteType } from '../types/template';

export interface TemplateFilterState {
  searchQuery: string;
  categoryId: string;
  websiteType: WebsiteType | 'all';
}

export const DEFAULT_FILTER_STATE: TemplateFilterState = {
  searchQuery: '',
  categoryId: 'all',
  websiteType: 'all',
};

/**
 * Normalize Vietnamese text for diacritic-insensitive search matching.
 */
export function normalizeVietnameseText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export function hasActiveFilters(state: TemplateFilterState): boolean {
  return (
    state.searchQuery.trim().length > 0 ||
    state.categoryId !== 'all' ||
    state.websiteType !== 'all'
  );
}

export function filterTemplates(
  templates: TemplateConfig[],
  categories: CategoryConfig[],
  state: TemplateFilterState
): TemplateConfig[] {
  const categoryMap = new Map(categories.map((c) => [c.id, c]));
  const normalizedQuery = normalizeVietnameseText(state.searchQuery);

  return templates.filter((tpl) => {
    if (state.categoryId !== 'all' && tpl.category !== state.categoryId) {
      return false;
    }

    if (state.websiteType !== 'all' && tpl.websiteType !== state.websiteType) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const cat = categoryMap.get(tpl.category);
      const primaryFields = normalizeVietnameseText(
        [
          tpl.name,
          tpl.nameVi,
          tpl.designStyle,
          tpl.websiteType,
          tpl.demoConfig.brandName,
          ...tpl.tags,
          cat?.name ?? '',
          cat?.nameVi ?? '',
        ].join(' ')
      );

      const secondaryFields = normalizeVietnameseText(
        [tpl.description, ...tpl.features].join(' ')
      );

      const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
      const matchesPrimaryTokens = tokens.every((token) => primaryFields.includes(token));
      const matchesPhrase =
        primaryFields.includes(normalizedQuery) || secondaryFields.includes(normalizedQuery);

      if (!matchesPhrase && !matchesPrimaryTokens) {
        return false;
      }
    }

    return true;
  });
}

export function countTemplatesByWebsiteType(
  templates: TemplateConfig[]
): Record<WebsiteType, number> {
  const counts: Record<WebsiteType, number> = {
    'Thương mại điện tử': 0,
    'Doanh nghiệp & Dịch vụ': 0,
    'Đặt lịch & Lưu trú': 0,
    'Giới thiệu & Portfolio': 0,
    'Giáo dục & Nội dung': 0,
  };

  for (const tpl of templates) {
    counts[tpl.websiteType] = (counts[tpl.websiteType] ?? 0) + 1;
  }

  return counts;
}
