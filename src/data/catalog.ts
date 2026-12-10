import { CATEGORIES } from './categories';
import { TEMPLATES_PART_1 } from './templatesPart1';
import { TEMPLATES_PART_2 } from './templatesPart2';
import { TEMPLATES_PART_3 } from './templatesPart3';
import type { CategoryConfig, TemplateConfig, WebsiteType } from '../types/template';

export { CATEGORIES };

export const TEMPLATES: TemplateConfig[] = [
  ...TEMPLATES_PART_1,
  ...TEMPLATES_PART_2,
  ...TEMPLATES_PART_3,
];

export const WEBSITE_TYPES: WebsiteType[] = [
  'Thương mại điện tử',
  'Doanh nghiệp & Dịch vụ',
  'Đặt lịch & Lưu trú',
  'Giới thiệu & Portfolio',
  'Giáo dục & Nội dung',
];

export function getCategoryById(categoryId: string): CategoryConfig | undefined {
  return CATEGORIES.find((cat) => cat.id === categoryId);
}

export function getTemplateBySlug(slug: string): TemplateConfig | undefined {
  return TEMPLATES.find((tpl) => tpl.slug === slug);
}

export function getTemplatesByCategory(categoryId: string): TemplateConfig[] {
  return TEMPLATES.filter((tpl) => tpl.category === categoryId);
}

export function getRelatedTemplates(template: TemplateConfig): TemplateConfig[] {
  return TEMPLATES.filter(
    (tpl) => tpl.category === template.category && tpl.slug !== template.slug
  );
}

export function getAdjacentTemplates(slug: string): {
  prev: TemplateConfig;
  next: TemplateConfig;
  index: number;
} {
  const index = TEMPLATES.findIndex((tpl) => tpl.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const prevIndex = (safeIndex - 1 + TEMPLATES.length) % TEMPLATES.length;
  const nextIndex = (safeIndex + 1) % TEMPLATES.length;
  return {
    prev: TEMPLATES[prevIndex],
    next: TEMPLATES[nextIndex],
    index: safeIndex,
  };
}
