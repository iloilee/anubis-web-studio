export type WebsiteType =
  | 'Thương mại điện tử'
  | 'Doanh nghiệp & Dịch vụ'
  | 'Đặt lịch & Lưu trú'
  | 'Giới thiệu & Portfolio'
  | 'Giáo dục & Nội dung';

export type HeroArchetype =
  | 'editorial-split'
  | 'fullbleed-cinema'
  | 'commerce-lookbook'
  | 'search-booking-hero'
  | 'bento-product-grid'
  | 'dark-terminal-studio'
  | 'warm-craft-centered'
  | 'corporate-metrics-hero';

export type InteractiveModuleType =
  | 'menu-reservation'
  | 'ecommerce-catalog'
  | 'service-booking'
  | 'property-explorer'
  | 'class-schedule'
  | 'hospitality-booking'
  | 'course-curriculum'
  | 'portfolio-showcase'
  | 'enterprise-advisor';

export type DemoFontStyle = 'editorial-serif' | 'modern-sans' | 'technical-mono' | 'athletic-bold';

export type SectionBlockKey =
  | 'metrics'
  | 'interactive'
  | 'story'
  | 'gallery'
  | 'testimonials'
  | 'contact';

export type MediaAssetKey =
  | 'studio'
  | 'culinary'
  | 'fashion'
  | 'architecture'
  | 'wellness'
  | 'tech';

export interface CategoryConfig {
  id: string;
  number: string;
  name: string;
  nameVi: string;
  description: string;
  mediaKey: MediaAssetKey;
  accentHex: string;
  surfaceHex: string;
  visualPattern: 'grid' | 'arch' | 'waves' | 'columns' | 'blueprint' | 'prism';
  templateCount: number;
}

export interface DemoItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  price?: string;
  numericPrice?: number;
  meta: string;
  badge?: string;
  description: string;
  specs?: string[];
}

export interface DemoMetric {
  value: string;
  label: string;
}

export interface DemoTestimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface DemoTheme {
  bg: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  accent: string;
  accentText: string;
  border: string;
  isDark: boolean;
  fontStyle: DemoFontStyle;
}

export interface DemoConfig {
  brandName: string;
  domainSlug: string;
  navLinks: string[];
  heroArchetype: HeroArchetype;
  heroKicker: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  interactiveModule: InteractiveModuleType;
  moduleHeading: string;
  moduleSubheading: string;
  moduleCategories: string[];
  items: DemoItem[];
  metrics: DemoMetric[];
  storyHeading: string;
  storyLead: string;
  storyPoints: { title: string; detail: string }[];
  galleryItems: { title: string; caption: string; tag: string }[];
  testimonials: DemoTestimonial[];
  contactHeading: string;
  contactAddress: string;
  contactHours: string;
  contactPhone: string;
  contactEmail: string;
  sectionOrder: SectionBlockKey[];
  theme: DemoTheme;
}

export interface TemplateConfig {
  id: string;
  slug: string;
  name: string;
  nameVi: string;
  category: string;
  websiteType: WebsiteType;
  description: string;
  thumbnail: MediaAssetKey;
  designStyle: string;
  tags: string[];
  features: string[];
  pages: string[];
  demoRoute: string;
  demoConfig: DemoConfig;
}

export interface ConsultationRequest {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  templateSlug: string;
  templateName: string;
  packageScope: string;
  notes: string;
  createdAt: string;
}
