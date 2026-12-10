import { ArrowUpRight, Eye } from 'lucide-react';
import type { CategoryConfig, TemplateConfig } from '../types/template';
import { TemplateThumbnailPreview } from './TemplateThumbnailPreview';

interface TemplateCardProps {
  template: TemplateConfig;
  category?: CategoryConfig;
  onViewDemo: (slug: string) => void;
  onViewDetails: (slug: string) => void;
}

export function TemplateCard({
  template,
  category,
  onViewDemo,
  onViewDetails,
}: TemplateCardProps) {
  return (
    <article
      className="group bg-white rounded-xl border border-slate-200 hover:border-slate-300 overflow-hidden flex flex-col transition-all duration-200"
      data-testid="template-card"
    >
      {/* Bespoke Live Miniature Homepage Preview */}
      <button
        type="button"
        onClick={() => onViewDetails(template.slug)}
        aria-label={`Xem chi tiết mẫu ${template.name}`}
        className="w-full text-left overflow-hidden border-b border-slate-200 cursor-pointer block focus-visible:outline-2 focus-visible:outline-blue-700"
      >
        <div className="transition-transform duration-300 ease-out group-hover:scale-[1.02]">
          <TemplateThumbnailPreview template={template} size="card" />
        </div>
      </button>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          {/* Unboxed Metadata Line (Zero-pill discipline) */}
          <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-xs text-slate-500">
            <span className="font-medium text-slate-700">
              {category ? `${category.number}. ${category.name}` : template.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{template.websiteType}</span>
          </div>

          {/* Primary Title + Vietnamese Subtitle */}
          <div>
            <h3 className="font-display text-lg font-bold tracking-tight text-slate-950 leading-snug">
              <button
                type="button"
                onClick={() => onViewDetails(template.slug)}
                className="text-left hover:text-blue-700 transition-colors cursor-pointer"
              >
                {template.name}
              </button>
            </h3>
            <p className="text-sm text-slate-600 mt-0.5">{template.nameVi}</p>
          </div>

          {/* Design Style Tags as Clean Unboxed Text with Separators */}
          <p className="text-xs font-medium text-blue-700/90">
            {template.tags.join('  ·  ')}
          </p>

          {/* Key Standout Features */}
          <ul className="space-y-1.5 text-sm text-slate-600 pt-1">
            {template.features.slice(0, 3).map((feature) => (
              <li key={feature} className="leading-snug flex items-start gap-2">
                <span className="text-slate-400 select-none shrink-0" aria-hidden="true">
                  —
                </span>
                <span className="line-clamp-1">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions Footer */}
        <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onViewDemo(template.slug)}
            aria-label={`View Demo ${template.name}`}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-sm font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap min-h-[42px]"
          >
            <span>View Demo</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onViewDetails(template.slug)}
            aria-label={`View Details ${template.name}`}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-200 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap min-h-[42px]"
          >
            <Eye className="w-4 h-4 shrink-0 text-slate-500" aria-hidden="true" />
            <span>View Details</span>
          </button>
        </div>
      </div>
    </article>
  );
}
