import { ArrowRight, Calendar, MapPin, Search } from 'lucide-react';
import { useState } from 'react';
import type { TemplateConfig } from '../../types/template';
import { ResilientImage } from '../ResilientImage';

interface DemoHeroRendererProps {
  template: TemplateConfig;
  headingFontClass: string;
  onPrimaryAction: () => void;
  onSecondaryAction: () => void;
  onQuickSelectCategory: (category: string) => void;
}

export function DemoHeroRenderer({
  template,
  headingFontClass,
  onPrimaryAction,
  onSecondaryAction,
  onQuickSelectCategory,
}: DemoHeroRendererProps) {
  const { demoConfig } = template;
  const { theme, heroArchetype } = demoConfig;
  const [heroCategory, setHeroCategory] = useState(demoConfig.moduleCategories[0] ?? 'Tất cả');
  const [heroKeyword, setHeroKeyword] = useState('');

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSelectCategory(heroCategory);
    onPrimaryAction();
  };

  if (heroArchetype === 'fullbleed-cinema') {
    return (
      <section className="relative min-h-[540px] lg:min-h-[620px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            mediaKey={template.thumbnail}
            loading="eager"
            alt={demoConfig.brandName}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 py-14 lg:py-20 text-white">
          <p className="text-sm font-medium text-white/80 mb-3">{demoConfig.heroKicker}</p>
          <h1
            className={`${headingFontClass} text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.1] max-w-3xl text-balance`}
          >
            {demoConfig.heroHeadline}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            {demoConfig.heroSubheadline}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onPrimaryAction}
              className="px-6 py-3.5 text-sm font-semibold rounded-lg transition-opacity hover:opacity-90 cursor-pointer min-h-[46px]"
              style={{ backgroundColor: theme.accent, color: theme.accentText }}
            >
              {demoConfig.heroPrimaryCta}
            </button>
            <button
              type="button"
              onClick={onSecondaryAction}
              className="px-5 py-3.5 text-sm font-semibold rounded-lg border border-white/35 text-white hover:bg-white/10 transition-colors cursor-pointer min-h-[46px]"
            >
              {demoConfig.heroSecondaryCta}
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (heroArchetype === 'search-booking-hero') {
    return (
      <section className="relative overflow-hidden border-b" style={{ borderColor: theme.border }}>
        <div className="relative min-h-[420px] flex items-center">
          <div className="absolute inset-0">
            <ResilientImage
              mediaKey={template.thumbnail}
              loading="eager"
              alt={demoConfig.brandName}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/35" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 py-14 lg:py-20 text-white">
            <p className="text-sm font-medium text-white/80 mb-3">{demoConfig.heroKicker}</p>
            <h1
              className={`${headingFontClass} text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] max-w-2xl text-balance`}
            >
              {demoConfig.heroHeadline}
            </h1>
            <p className="mt-4 text-base text-white/85 max-w-xl leading-relaxed">
              {demoConfig.heroSubheadline}
            </p>

            {/* Functional Quick Search / Booking Filter Bar */}
            <form
              onSubmit={handleHeroSearchSubmit}
              className="mt-8 p-3 rounded-xl grid grid-cols-1 md:grid-cols-12 gap-3 shadow-lg"
              style={{ backgroundColor: theme.surface, color: theme.text }}
            >
              <div className="md:col-span-5 relative flex items-center">
                <Search className="w-4 h-4 absolute left-3 opacity-50" aria-hidden="true" />
                <input
                  type="text"
                  value={heroKeyword}
                  onChange={(e) => setHeroKeyword(e.target.value)}
                  placeholder="Nhập khu vực, dịch vụ hoặc nhu cầu..."
                  aria-label="Tìm kiếm nhanh trong bản demo"
                  className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border focus:outline-none min-h-[44px]"
                  style={{
                    backgroundColor: theme.bg,
                    borderColor: theme.border,
                    color: theme.text,
                  }}
                />
              </div>
              <div className="md:col-span-4 relative flex items-center">
                <MapPin className="w-4 h-4 absolute left-3 opacity-50 pointer-events-none" aria-hidden="true" />
                <select
                  value={heroCategory}
                  onChange={(e) => setHeroCategory(e.target.value)}
                  aria-label="Chọn danh mục trong bản demo"
                  className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border focus:outline-none min-h-[44px] cursor-pointer"
                  style={{
                    backgroundColor: theme.bg,
                    borderColor: theme.border,
                    color: theme.text,
                  }}
                >
                  {demoConfig.moduleCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-3">
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 text-sm font-semibold rounded-lg transition-opacity hover:opacity-90 cursor-pointer min-h-[44px]"
                  style={{ backgroundColor: theme.accent, color: theme.accentText }}
                >
                  {demoConfig.heroPrimaryCta}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    );
  }

  if (heroArchetype === 'commerce-lookbook') {
    return (
      <section className="border-b" style={{ borderColor: theme.border }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 relative rounded-xl overflow-hidden min-h-[340px] border" style={{ borderColor: theme.border }}>
            <ResilientImage
              mediaKey={template.thumbnail}
              loading="eager"
              alt={demoConfig.brandName}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-2">
            <div>
              <p className="text-sm font-medium mb-3" style={{ color: theme.accent }}>
                {demoConfig.heroKicker}
              </p>
              <h1
                className={`${headingFontClass} text-3xl sm:text-4xl lg:text-[3rem] font-bold tracking-tight leading-[1.12] text-balance`}
              >
                {demoConfig.heroHeadline}
              </h1>
              <p className="mt-4 text-base leading-relaxed max-w-xl" style={{ color: theme.textMuted }}>
                {demoConfig.heroSubheadline}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onPrimaryAction}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg transition-opacity hover:opacity-90 cursor-pointer min-h-[44px]"
                  style={{ backgroundColor: theme.accent, color: theme.accentText }}
                >
                  {demoConfig.heroPrimaryCta}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onSecondaryAction}
                  className="px-5 py-3 text-sm font-semibold rounded-lg border transition-colors cursor-pointer min-h-[44px]"
                  style={{ borderColor: theme.border, color: theme.text }}
                >
                  {demoConfig.heroSecondaryCta}
                </button>
              </div>
            </div>

            {/* Lookbook Featured Highlight Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t" style={{ borderColor: theme.border }}>
              {demoConfig.items.slice(0, 2).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={onPrimaryAction}
                  className="text-left p-4 rounded-lg border transition-colors cursor-pointer"
                  style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                >
                  <p className="text-xs font-medium" style={{ color: theme.textMuted }}>
                    {item.category}
                  </p>
                  <p className="text-sm font-semibold mt-1 line-clamp-1">{item.title}</p>
                  <p className="text-sm font-mono-code font-semibold mt-1 tabular-nums" style={{ color: theme.accent }}>
                    {item.price}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (heroArchetype === 'bento-product-grid') {
    return (
      <section className="border-b" style={{ borderColor: theme.border }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Primary Bento Tile */}
            <div
              className="lg:col-span-7 rounded-xl border p-6 sm:p-8 flex flex-col justify-between gap-6"
              style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            >
              <div>
                <p className="text-sm font-medium mb-3" style={{ color: theme.accent }}>
                  {demoConfig.heroKicker}
                </p>
                <h1
                  className={`${headingFontClass} text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] text-balance`}
                >
                  {demoConfig.heroHeadline}
                </h1>
                <p className="mt-4 text-base leading-relaxed" style={{ color: theme.textMuted }}>
                  {demoConfig.heroSubheadline}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onPrimaryAction}
                  className="px-6 py-3 text-sm font-semibold rounded-lg transition-opacity hover:opacity-90 cursor-pointer min-h-[44px]"
                  style={{ backgroundColor: theme.accent, color: theme.accentText }}
                >
                  {demoConfig.heroPrimaryCta}
                </button>
                <button
                  type="button"
                  onClick={onSecondaryAction}
                  className="px-5 py-3 text-sm font-semibold rounded-lg border cursor-pointer min-h-[44px]"
                  style={{ borderColor: theme.border, color: theme.text }}
                >
                  {demoConfig.heroSecondaryCta}
                </button>
              </div>
            </div>

            {/* Right Asymmetric Bento Stack */}
            <div className="lg:col-span-5 grid grid-rows-2 gap-5">
              <div className="rounded-xl overflow-hidden border min-h-[200px]" style={{ borderColor: theme.border }}>
                <ResilientImage
                  mediaKey={template.thumbnail}
                  loading="eager"
                  alt={demoConfig.brandName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="rounded-xl border p-6 flex flex-col justify-between"
                style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
              >
                <div>
                  <p className="text-xs font-medium" style={{ color: theme.textMuted }}>
                    Nổi bật hôm nay · {demoConfig.items[0]?.category}
                  </p>
                  <h2 className="text-lg font-bold mt-1.5">{demoConfig.items[0]?.title}</h2>
                  <p className="text-sm mt-1" style={{ color: theme.textMuted }}>
                    {demoConfig.items[0]?.meta}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t flex items-center justify-between" style={{ borderColor: theme.border }}>
                  <span className="font-mono-code text-base font-bold tabular-nums" style={{ color: theme.accent }}>
                    {demoConfig.items[0]?.price}
                  </span>
                  <button
                    type="button"
                    onClick={onPrimaryAction}
                    className="text-sm font-semibold underline underline-offset-4 cursor-pointer"
                  >
                    Xem cấu hình
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (heroArchetype === 'dark-terminal-studio') {
    return (
      <section className="border-b" style={{ borderColor: theme.border }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="font-mono-code text-xs sm:text-sm font-medium mb-4" style={{ color: theme.accent }}>
                {demoConfig.heroKicker}
              </p>
              <h1
                className={`${headingFontClass} text-3xl sm:text-4xl lg:text-[2.9rem] font-bold tracking-tight leading-[1.15] text-balance`}
              >
                {demoConfig.heroHeadline}
              </h1>
              <p className="mt-5 text-base leading-relaxed max-w-xl" style={{ color: theme.textMuted }}>
                {demoConfig.heroSubheadline}
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onPrimaryAction}
                className="px-6 py-3 text-sm font-semibold rounded-lg transition-opacity hover:opacity-90 cursor-pointer min-h-[44px]"
                style={{ backgroundColor: theme.accent, color: theme.accentText }}
              >
                {demoConfig.heroPrimaryCta}
              </button>
              <button
                type="button"
                onClick={onSecondaryAction}
                className="px-5 py-3 text-sm font-semibold rounded-lg border cursor-pointer min-h-[44px]"
                style={{ borderColor: theme.border, color: theme.text }}
              >
                {demoConfig.heroSecondaryCta}
              </button>
            </div>
          </div>

          <div
            className="lg:col-span-5 rounded-xl border p-6 flex flex-col justify-between gap-5"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: theme.border }}>
              <span className="font-mono-code text-xs font-semibold" style={{ color: theme.text }}>
                {demoConfig.domainSlug}
              </span>
              <span className="font-mono-code text-xs" style={{ color: theme.accent }}>
                Thông số nổi bật
              </span>
            </div>
            <div className="space-y-3.5">
              {demoConfig.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex items-baseline justify-between gap-4 pb-3 border-b last:border-b-0 last:pb-0"
                  style={{ borderColor: theme.border }}
                >
                  <span className="text-sm" style={{ color: theme.textMuted }}>
                    {m.label}
                  </span>
                  <span className="font-mono-code text-base font-bold shrink-0 tabular-nums" style={{ color: theme.accent }}>
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
            <div className="rounded-lg overflow-hidden h-32 border" style={{ borderColor: theme.border }}>
              <ResilientImage
                mediaKey={template.thumbnail}
                loading="eager"
                alt={demoConfig.brandName}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (heroArchetype === 'warm-craft-centered') {
    return (
      <section className="border-b" style={{ borderColor: theme.border }}>
        <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-14 pb-12 text-center">
          <p className="text-sm font-medium mb-3" style={{ color: theme.accent }}>
            {demoConfig.heroKicker}
          </p>
          <h1
            className={`${headingFontClass} text-3xl sm:text-5xl font-bold tracking-tight leading-[1.14] max-w-3xl mx-auto text-balance`}
          >
            {demoConfig.heroHeadline}
          </h1>
          <p className="mt-5 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: theme.textMuted }}>
            {demoConfig.heroSubheadline}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onPrimaryAction}
              className="px-6 py-3 text-sm font-semibold rounded-lg transition-opacity hover:opacity-90 cursor-pointer min-h-[44px]"
              style={{ backgroundColor: theme.accent, color: theme.accentText }}
            >
              {demoConfig.heroPrimaryCta}
            </button>
            <button
              type="button"
              onClick={onSecondaryAction}
              className="px-5 py-3 text-sm font-semibold rounded-lg border cursor-pointer min-h-[44px]"
              style={{ borderColor: theme.border, color: theme.text }}
            >
              {demoConfig.heroSecondaryCta}
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5 text-left items-stretch">
            <div className="md:col-span-8 rounded-xl overflow-hidden border h-64 sm:h-80" style={{ borderColor: theme.border }}>
              <ResilientImage
                mediaKey={template.thumbnail}
                loading="eager"
                alt={demoConfig.brandName}
                className="w-full h-full object-cover"
              />
            </div>
            <div
              className="md:col-span-4 rounded-xl border p-5 flex flex-col justify-between"
              style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-medium" style={{ color: theme.accent }}>
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Giờ hoạt động</span>
                </div>
                <p className="text-sm font-semibold mt-1.5">{demoConfig.contactHours}</p>
                <p className="text-xs mt-1" style={{ color: theme.textMuted }}>
                  {demoConfig.contactAddress}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t space-y-2" style={{ borderColor: theme.border }}>
                {demoConfig.items.slice(0, 2).map((item) => (
                  <div key={item.id} className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-medium truncate">{item.title}</span>
                    <span className="font-mono-code shrink-0 tabular-nums" style={{ color: theme.accent }}>
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Default: 'editorial-split' and 'corporate-metrics-hero'
  return (
    <section className="border-b" style={{ borderColor: theme.border }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium mb-3" style={{ color: theme.accent }}>
                {demoConfig.heroKicker}
              </p>
              <h1
                className={`${headingFontClass} text-3xl sm:text-4xl lg:text-[2.95rem] font-bold tracking-tight leading-[1.12] text-balance`}
              >
                {demoConfig.heroHeadline}
              </h1>
              <p className="mt-5 text-base leading-relaxed" style={{ color: theme.textMuted }}>
                {demoConfig.heroSubheadline}
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onPrimaryAction}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg transition-opacity hover:opacity-90 cursor-pointer min-h-[44px]"
                style={{ backgroundColor: theme.accent, color: theme.accentText }}
              >
                {demoConfig.heroPrimaryCta}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onSecondaryAction}
                className="px-5 py-3 text-sm font-semibold rounded-lg border cursor-pointer min-h-[44px]"
                style={{ borderColor: theme.border, color: theme.text }}
              >
                {demoConfig.heroSecondaryCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="w-full h-72 sm:h-80 lg:h-full min-h-[320px] rounded-xl overflow-hidden border" style={{ borderColor: theme.border }}>
              <ResilientImage
                mediaKey={template.thumbnail}
                loading="eager"
                alt={demoConfig.brandName}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
