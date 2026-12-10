import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ExternalLink,
  Monitor,
  Smartphone,
  Tablet,
} from 'lucide-react';
import { getCategoryById, getRelatedTemplates } from '../data/catalog';
import type { TemplateConfig } from '../types/template';
import { buildDemoFramePath } from '../utils/router';
import { TemplateCard } from './TemplateCard';
import { TemplateThumbnailPreview } from './TemplateThumbnailPreview';

interface TemplateDetailViewProps {
  template: TemplateConfig;
  onBackToGallery: () => void;
  onOpenDemo: (slug: string) => void;
  onViewDetails: (slug: string) => void;
  onRequestDesign: (template: TemplateConfig) => void;
  onFilterByCategory: (categoryId: string) => void;
}

export function TemplateDetailView({
  template,
  onBackToGallery,
  onOpenDemo,
  onViewDetails,
  onRequestDesign,
  onFilterByCategory,
}: TemplateDetailViewProps) {
  const category = getCategoryById(template.category);
  const related = getRelatedTemplates(template);

  return (
    <main className="bg-[#FAFAFA] min-h-screen pb-20">
      {/* Breadcrumb & Back Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center flex-wrap gap-2 text-sm text-slate-500">
            <button
              type="button"
              onClick={onBackToGallery}
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-blue-700 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Quay lại thư viện
            </button>
            <span aria-hidden="true">/</span>
            {category && (
              <>
                <button
                  type="button"
                  onClick={() => onFilterByCategory(category.id)}
                  className="hover:text-blue-700 transition-colors cursor-pointer"
                >
                  {category.number}. {category.name}
                </button>
                <span aria-hidden="true">/</span>
              </>
            )}
            <span className="font-semibold text-slate-950">{template.name}</span>
          </div>

          <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
            {category ? `Danh mục ${category.number}` : 'Thư viện mẫu'} · {template.websiteType}
          </span>
        </div>
      </div>

      {/* Hero Split: Large Preview + Primary Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Large Preview Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
              <TemplateThumbnailPreview template={template} size="large" />
            </div>

            {/* Responsive Guarantee Strip */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <Monitor className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-950">Desktop 1440px</p>
                  <p className="text-xs text-slate-600 mt-0.5">Bố cục lưới rộng chuẩn studio</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Tablet className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-950">Tablet 768px</p>
                  <p className="text-xs text-slate-600 mt-0.5">Tự động cân chỉnh lưới 2 cột cân đối</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Smartphone className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-950">Mobile 390px</p>
                  <p className="text-xs text-slate-600 mt-0.5">Điều hướng gọn, nút chạm ≥ 44px</p>
                </div>
              </div>
            </div>
          </div>

          {/* Template Specifications Column */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-6">
            <div>
              <p className="text-xs font-medium text-blue-700">
                {category ? `${category.number}. ${category.name} — ${category.nameVi}` : template.category}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 mt-2">
                {template.name}
              </h1>
              <p className="text-base font-medium text-slate-700 mt-1">
                {template.nameVi} · Demo thương hiệu: {template.demoConfig.brandName}
              </p>
              <p className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {template.description}
              </p>
            </div>

            {/* Key Specifications Table */}
            <dl className="divide-y divide-slate-100 border-y border-slate-200 text-sm">
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-slate-500">Phong cách thiết kế</dt>
                <dd className="font-semibold text-slate-950 text-right">{template.designStyle}</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-slate-500">Loại hình website</dt>
                <dd className="font-semibold text-slate-950 text-right">{template.websiteType}</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-slate-500">Thẻ phong cách</dt>
                <dd className="font-medium text-slate-800 text-right">
                  {template.tags.join(' · ')}
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-slate-500">Khả năng Responsive</dt>
                <dd className="font-semibold text-emerald-700 text-right">
                  Desktop · Tablet · Mobile
                </dd>
              </div>
            </dl>

            {/* Primary CTAs */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => onOpenDemo(template.slug)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[46px]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onRequestDesign(template)}
                  className="flex-1 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:border-slate-900 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[46px]"
                >
                  Yêu cầu thiết kế
                </button>
              </div>
              <a
                href={buildDemoFramePath(template.slug)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-700 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Mở bản Demo toàn trang ở tab mới</span>
              </a>
            </div>
          </div>
        </div>

        {/* Features & Included Pages Two-Column Details */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
            <h2 className="font-display text-xl font-bold text-slate-950 mb-4">
              Tính năng nổi bật trong mẫu giao diện
            </h2>
            <ul className="space-y-3">
              {template.features.map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-1" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
            <h2 className="font-display text-xl font-bold text-slate-950 mb-4">
              Danh sách trang có trong mẫu ({template.pages.length} trang)
            </h2>
            <ol className="divide-y divide-slate-100">
              {template.pages.map((page, idx) => (
                <li
                  key={page}
                  className="py-2.5 flex items-center justify-between text-sm text-slate-700"
                >
                  <span className="font-medium text-slate-900">
                    <span className="font-mono-code text-xs text-slate-400 mr-3 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {page}
                  </span>
                  <span className="text-xs text-slate-500">Đã cấu trúc</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Related Templates in Same Industry */}
        {related.length > 0 && (
          <div className="mt-16 pt-12 border-t border-slate-200">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-sm font-medium text-blue-700">Cùng danh mục ngành nghề</p>
                <h2 className="font-display text-2xl font-bold text-slate-950 mt-1">
                  Các mẫu khác trong {category?.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onBackToGallery}
                className="text-sm font-semibold text-slate-700 hover:text-blue-700 underline underline-offset-4 cursor-pointer"
              >
                Xem toàn bộ 45 mẫu
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {related.map((item) => (
                <TemplateCard
                  key={item.id}
                  template={item}
                  category={category}
                  onViewDemo={onOpenDemo}
                  onViewDetails={onViewDetails}
                />
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
