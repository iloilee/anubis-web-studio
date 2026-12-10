import type { TemplateConfig } from '../types/template';
import { ResilientImage } from './ResilientImage';

interface TemplateThumbnailPreviewProps {
  template: TemplateConfig;
  size?: 'card' | 'large';
}

function getHeadingFontClass(fontStyle: TemplateConfig['demoConfig']['theme']['fontStyle']): string {
  switch (fontStyle) {
    case 'editorial-serif':
      return 'font-serif-editorial';
    case 'technical-mono':
      return 'font-mono-code';
    case 'athletic-bold':
      return 'font-display uppercase tracking-tight';
    default:
      return 'font-display';
  }
}

export function TemplateThumbnailPreview({
  template,
  size = 'card',
}: TemplateThumbnailPreviewProps) {
  const { demoConfig } = template;
  const { theme, heroArchetype } = demoConfig;
  const headingFont = getHeadingFontClass(theme.fontStyle);
  const isLarge = size === 'large';

  return (
    <div
      className="relative w-full aspect-[16/10] overflow-hidden select-none flex flex-col"
      style={{
        backgroundColor: theme.bg,
        color: theme.text,
      }}
      aria-label={`Xem trước giao diện ${template.name} — ${demoConfig.brandName}`}
    >
      {/* Minimalist Architectural Browser Chrome */}
      <div
        className="flex items-center justify-between px-3 py-1.5 shrink-0 border-b text-[10px]"
        style={{
          backgroundColor: theme.surface,
          borderColor: theme.border,
          color: theme.textMuted,
        }}
      >
        <span className="font-medium truncate max-w-[45%]" style={{ color: theme.text }}>
          {demoConfig.brandName}
        </span>
        <span className="font-mono-code text-[9px] truncate opacity-75">
          {demoConfig.domainSlug}
        </span>
      </div>

      {/* Mini Site Navigation Bar */}
      <div
        className={`flex items-center justify-between px-3.5 shrink-0 border-b ${
          isLarge ? 'py-2.5' : 'py-1.5'
        }`}
        style={{
          backgroundColor: theme.bg,
          borderColor: theme.border,
        }}
      >
        <span
          className={`${headingFont} font-bold truncate ${
            isLarge ? 'text-xs' : 'text-[9px]'
          }`}
          style={{ color: theme.text }}
        >
          {demoConfig.brandName}
        </span>
        <div className="hidden sm:flex items-center gap-2.5 overflow-hidden">
          {demoConfig.navLinks.slice(0, 3).map((link) => (
            <span
              key={link}
              className={`${isLarge ? 'text-[10px]' : 'text-[7px]'} whitespace-nowrap`}
              style={{ color: theme.textMuted }}
            >
              {link}
            </span>
          ))}
        </div>
        <span
          className={`px-2 py-0.5 rounded shrink-0 font-medium whitespace-nowrap ${
            isLarge ? 'text-[10px]' : 'text-[7px]'
          }`}
          style={{
            backgroundColor: theme.accent,
            color: theme.accentText,
          }}
        >
          {demoConfig.navLinks[3] || 'Bắt đầu'}
        </span>
      </div>

      {/* Archetype-specific Miniature Homepage Body */}
      <div className="relative flex-1 overflow-hidden">
        {heroArchetype === 'fullbleed-cinema' && (
          <div className="relative w-full h-full">
            <ResilientImage
              mediaKey={template.thumbnail}
              alt={demoConfig.brandName}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15" />
            <div
              className={`absolute inset-x-0 bottom-0 flex flex-col justify-end text-white ${
                isLarge ? 'p-6 gap-2' : 'p-3.5 gap-1'
              }`}
            >
              <span className={`${isLarge ? 'text-[11px]' : 'text-[7px]'} text-white/80 truncate`}>
                {demoConfig.heroKicker}
              </span>
              <p
                className={`${headingFont} font-semibold leading-tight line-clamp-2 ${
                  isLarge ? 'text-xl max-w-lg' : 'text-[11px] max-w-[85%]'
                }`}
              >
                {demoConfig.heroHeadline}
              </p>
              <div className="flex items-center justify-between pt-1.5 border-t border-white/20">
                <span
                  className={`px-2 py-0.5 rounded font-medium ${
                    isLarge ? 'text-[11px]' : 'text-[7.5px]'
                  }`}
                  style={{ backgroundColor: theme.accent, color: theme.accentText }}
                >
                  {demoConfig.heroPrimaryCta}
                </span>
                <span className={`${isLarge ? 'text-[11px]' : 'text-[7px]'} font-mono-code text-white/80 tabular-nums`}>
                  {demoConfig.metrics[0]?.value} · {demoConfig.metrics[1]?.value}
                </span>
              </div>
            </div>
          </div>
        )}

        {heroArchetype === 'editorial-split' && (
          <div className="grid grid-cols-12 h-full">
            <div
              className={`col-span-7 flex flex-col justify-between ${
                isLarge ? 'p-6' : 'p-3.5'
              }`}
            >
              <div className="space-y-1.5">
                <p
                  className={`${isLarge ? 'text-[10px]' : 'text-[7px]'} truncate`}
                  style={{ color: theme.accent }}
                >
                  {demoConfig.heroKicker}
                </p>
                <p
                  className={`${headingFont} font-semibold leading-tight line-clamp-3 ${
                    isLarge ? 'text-lg' : 'text-[10.5px]'
                  }`}
                >
                  {demoConfig.heroHeadline}
                </p>
                {isLarge && (
                  <p className="text-xs line-clamp-2 pt-1" style={{ color: theme.textMuted }}>
                    {demoConfig.heroSubheadline}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <span
                  className={`inline-block px-2 py-0.5 rounded font-medium ${
                    isLarge ? 'text-[11px]' : 'text-[7.5px]'
                  }`}
                  style={{ backgroundColor: theme.accent, color: theme.accentText }}
                >
                  {demoConfig.heroPrimaryCta}
                </span>
                <div
                  className="grid grid-cols-2 gap-2 pt-1.5 border-t"
                  style={{ borderColor: theme.border }}
                >
                  {demoConfig.metrics.slice(0, 2).map((m) => (
                    <div key={m.label}>
                      <div className={`${isLarge ? 'text-xs' : 'text-[8.5px]'} font-bold tabular-nums`}>
                        {m.value}
                      </div>
                      <div
                        className={`${isLarge ? 'text-[9px]' : 'text-[6.5px]'} truncate`}
                        style={{ color: theme.textMuted }}
                      >
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-span-5 relative h-full overflow-hidden">
              <ResilientImage
                mediaKey={template.thumbnail}
                alt={demoConfig.brandName}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}

        {heroArchetype === 'commerce-lookbook' && (
          <div className="grid grid-cols-12 h-full">
            <div className="col-span-5 relative h-full overflow-hidden">
              <ResilientImage
                mediaKey={template.thumbnail}
                alt={demoConfig.brandName}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <div className={`absolute bottom-2 left-2.5 right-2.5 text-white ${isLarge ? 'p-2' : ''}`}>
                <p className={`${headingFont} font-semibold leading-tight line-clamp-2 ${isLarge ? 'text-sm' : 'text-[8.5px]'}`}>
                  {demoConfig.heroHeadline}
                </p>
              </div>
            </div>
            <div
              className={`col-span-7 flex flex-col justify-between ${
                isLarge ? 'p-5' : 'p-3'
              }`}
              style={{ backgroundColor: theme.surface }}
            >
              <div className="flex items-center justify-between">
                <span className={`${isLarge ? 'text-[10px]' : 'text-[7px]'} font-medium`} style={{ color: theme.textMuted }}>
                  {demoConfig.moduleHeading}
                </span>
                <span className={`${isLarge ? 'text-[10px]' : 'text-[7px]'} font-semibold`} style={{ color: theme.accent }}>
                  {demoConfig.items.length} sản phẩm
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 my-auto py-1">
                {demoConfig.items.slice(0, 2).map((item) => (
                  <div
                    key={item.id}
                    className={`rounded border ${isLarge ? 'p-2.5' : 'p-1.5'}`}
                    style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  >
                    <div
                      className={`${isLarge ? 'h-14' : 'h-7'} rounded-sm mb-1.5 overflow-hidden`}
                      style={{ backgroundColor: theme.surfaceAlt }}
                    >
                      <ResilientImage
                        mediaKey={template.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover opacity-85"
                      />
                    </div>
                    <div className={`${isLarge ? 'text-[10px]' : 'text-[7px]'} font-semibold truncate`}>
                      {item.title}
                    </div>
                    <div
                      className={`${isLarge ? 'text-[10px]' : 'text-[7px]'} font-mono-code tabular-nums`}
                      style={{ color: theme.accent }}
                    >
                      {item.price}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-1.5 border-t" style={{ borderColor: theme.border }}>
                <span className={`${isLarge ? 'text-[10px]' : 'text-[6.5px]'} truncate`} style={{ color: theme.textMuted }}>
                  {demoConfig.moduleCategories.slice(1, 3).join(' · ')}
                </span>
                <span
                  className={`px-2 py-0.5 rounded font-medium ${isLarge ? 'text-[10px]' : 'text-[7px]'}`}
                  style={{ backgroundColor: theme.accent, color: theme.accentText }}
                >
                  {demoConfig.heroPrimaryCta}
                </span>
              </div>
            </div>
          </div>
        )}

        {heroArchetype === 'search-booking-hero' && (
          <div className="flex flex-col h-full">
            <div className="relative flex-1 overflow-hidden">
              <ResilientImage
                mediaKey={template.thumbnail}
                alt={demoConfig.brandName}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30" />
              <div className={`relative z-10 h-full flex flex-col justify-center text-white ${isLarge ? 'p-6' : 'p-3.5'}`}>
                <span className={`${isLarge ? 'text-[10px]' : 'text-[6.5px]'} text-white/75 truncate`}>
                  {demoConfig.heroKicker}
                </span>
                <p className={`${headingFont} font-bold leading-tight line-clamp-2 mt-0.5 ${isLarge ? 'text-lg max-w-md' : 'text-[10px] max-w-[88%]'}`}>
                  {demoConfig.heroHeadline}
                </p>
              </div>
            </div>
            {/* Embedded Search / Booking Bar */}
            <div
              className={`border-t flex items-center justify-between gap-2 ${isLarge ? 'px-5 py-3' : 'px-3 py-2'}`}
              style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            >
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <span
                  className={`px-2 py-1 rounded border truncate flex-1 ${isLarge ? 'text-[10px]' : 'text-[6.5px]'}`}
                  style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.textMuted }}
                >
                  {demoConfig.moduleCategories[1] || 'Tất cả danh mục'}
                </span>
                <span
                  className={`px-2 py-1 rounded border truncate hidden sm:inline-block ${isLarge ? 'text-[10px]' : 'text-[6.5px]'}`}
                  style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.textMuted }}
                >
                  {demoConfig.items[0]?.price || 'Sẵn sàng'}
                </span>
              </div>
              <span
                className={`px-2.5 py-1 rounded font-semibold shrink-0 ${isLarge ? 'text-[10px]' : 'text-[7px]'}`}
                style={{ backgroundColor: theme.accent, color: theme.accentText }}
              >
                {demoConfig.heroPrimaryCta}
              </span>
            </div>
          </div>
        )}

        {heroArchetype === 'bento-product-grid' && (
          <div className={`grid grid-cols-12 gap-2 h-full ${isLarge ? 'p-5' : 'p-2.5'}`}>
            <div
              className={`col-span-7 rounded-md border flex flex-col justify-between ${isLarge ? 'p-4' : 'p-2.5'}`}
              style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            >
              <div>
                <p className={`${isLarge ? 'text-[10px]' : 'text-[6.5px]'} truncate`} style={{ color: theme.accent }}>
                  {demoConfig.heroKicker}
                </p>
                <p className={`${headingFont} font-bold leading-tight line-clamp-2 mt-1 ${isLarge ? 'text-base' : 'text-[9.5px]'}`}>
                  {demoConfig.heroHeadline}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span
                  className={`px-2 py-0.5 rounded font-medium ${isLarge ? 'text-[10px]' : 'text-[7px]'}`}
                  style={{ backgroundColor: theme.accent, color: theme.accentText }}
                >
                  {demoConfig.heroPrimaryCta}
                </span>
                <span className={`${isLarge ? 'text-[10px]' : 'text-[6.5px]'} font-mono-code tabular-nums`} style={{ color: theme.textMuted }}>
                  {demoConfig.metrics[0]?.value}
                </span>
              </div>
            </div>
            <div className="col-span-5 grid grid-rows-2 gap-2 h-full">
              <div className="relative rounded-md overflow-hidden border" style={{ borderColor: theme.border }}>
                <ResilientImage
                  mediaKey={template.thumbnail}
                  alt={demoConfig.brandName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className={`rounded-md border flex flex-col justify-center ${isLarge ? 'p-3' : 'p-2'}`}
                style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
              >
                <span className={`${isLarge ? 'text-[10px]' : 'text-[7px]'} font-semibold truncate`}>
                  {demoConfig.items[0]?.title}
                </span>
                <span
                  className={`${isLarge ? 'text-[11px]' : 'text-[7.5px]'} font-mono-code font-bold tabular-nums`}
                  style={{ color: theme.accent }}
                >
                  {demoConfig.items[0]?.price}
                </span>
              </div>
            </div>
          </div>
        )}

        {heroArchetype === 'dark-terminal-studio' && (
          <div className={`grid grid-cols-12 gap-2.5 h-full ${isLarge ? 'p-5' : 'p-3'}`}>
            <div className="col-span-7 flex flex-col justify-between">
              <div>
                <p className={`${isLarge ? 'text-[10px]' : 'text-[6.5px]'} font-mono-code truncate`} style={{ color: theme.accent }}>
                  {demoConfig.heroKicker}
                </p>
                <p className={`${headingFont} font-bold leading-tight line-clamp-3 mt-1 ${isLarge ? 'text-base' : 'text-[9.5px]'}`}>
                  {demoConfig.heroHeadline}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded font-semibold ${isLarge ? 'text-[10px]' : 'text-[7px]'}`}
                  style={{ backgroundColor: theme.accent, color: theme.accentText }}
                >
                  {demoConfig.heroPrimaryCta}
                </span>
                <span className={`${isLarge ? 'text-[10px]' : 'text-[6.5px]'} font-mono-code`} style={{ color: theme.textMuted }}>
                  {demoConfig.metrics[0]?.value}
                </span>
              </div>
            </div>
            <div
              className={`col-span-5 rounded border flex flex-col justify-between font-mono-code ${isLarge ? 'p-3 text-[10px]' : 'p-2 text-[6.5px]'}`}
              style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            >
              <div className="space-y-1">
                {demoConfig.metrics.slice(0, 3).map((m) => (
                  <div
                    key={m.label}
                    className="flex items-center justify-between gap-1 pb-1 border-b"
                    style={{ borderColor: theme.border }}
                  >
                    <span className="truncate" style={{ color: theme.textMuted }}>{m.label}</span>
                    <span className="font-bold shrink-0 tabular-nums" style={{ color: theme.accent }}>{m.value}</span>
                  </div>
                ))}
              </div>
              <div className="truncate opacity-80" style={{ color: theme.text }}>
                {demoConfig.items[0]?.title}
              </div>
            </div>
          </div>
        )}

        {heroArchetype === 'warm-craft-centered' && (
          <div className={`flex flex-col justify-between h-full text-center ${isLarge ? 'p-5' : 'p-3'}`}>
            <div className="space-y-1 max-w-[92%] mx-auto">
              <p className={`${isLarge ? 'text-[10px]' : 'text-[6.5px]'} truncate`} style={{ color: theme.accent }}>
                {demoConfig.heroKicker}
              </p>
              <p className={`${headingFont} font-semibold leading-tight line-clamp-2 ${isLarge ? 'text-lg' : 'text-[10px]'}`}>
                {demoConfig.heroHeadline}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-2 flex-1 min-h-0">
              <div className="col-span-2 relative rounded overflow-hidden">
                <ResilientImage
                  mediaKey={template.thumbnail}
                  alt={demoConfig.brandName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className={`rounded border flex flex-col justify-between text-left ${isLarge ? 'p-2.5' : 'p-1.5'}`}
                style={{ backgroundColor: theme.surface, borderColor: theme.border }}
              >
                <div className="space-y-1">
                  {demoConfig.items.slice(0, 2).map((item) => (
                    <div key={item.id} className="truncate">
                      <div className={`${isLarge ? 'text-[9.5px]' : 'text-[6.5px]'} font-semibold truncate`}>
                        {item.title}
                      </div>
                      <div className={`${isLarge ? 'text-[9px]' : 'text-[6px]'} tabular-nums`} style={{ color: theme.accent }}>
                        {item.price}
                      </div>
                    </div>
                  ))}
                </div>
                <span
                  className={`text-center py-0.5 rounded font-medium ${isLarge ? 'text-[9.5px]' : 'text-[6.5px]'}`}
                  style={{ backgroundColor: theme.accent, color: theme.accentText }}
                >
                  {demoConfig.heroPrimaryCta}
                </span>
              </div>
            </div>
          </div>
        )}

        {heroArchetype === 'corporate-metrics-hero' && (
          <div className={`flex flex-col justify-between h-full ${isLarge ? 'p-5' : 'p-3'}`}>
            <div className="grid grid-cols-12 gap-3 items-center flex-1 min-h-0">
              <div className="col-span-7 space-y-1">
                <p className={`${isLarge ? 'text-[10px]' : 'text-[6.5px]'} font-medium truncate`} style={{ color: theme.accent }}>
                  {demoConfig.heroKicker}
                </p>
                <p className={`${headingFont} font-bold leading-tight line-clamp-2 ${isLarge ? 'text-base' : 'text-[9.5px]'}`}>
                  {demoConfig.heroHeadline}
                </p>
                <span
                  className={`inline-block mt-1 px-2 py-0.5 rounded font-medium ${isLarge ? 'text-[10px]' : 'text-[7px]'}`}
                  style={{ backgroundColor: theme.accent, color: theme.accentText }}
                >
                  {demoConfig.heroPrimaryCta}
                </span>
              </div>
              <div className="col-span-5 h-full max-h-[85%] rounded overflow-hidden border" style={{ borderColor: theme.border }}>
                <ResilientImage
                  mediaKey={template.thumbnail}
                  alt={demoConfig.brandName}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div
              className="grid grid-cols-4 gap-1.5 pt-1.5 mt-1.5 border-t"
              style={{ borderColor: theme.border }}
            >
              {demoConfig.metrics.slice(0, 4).map((m) => (
                <div key={m.label} className="truncate">
                  <div className={`${isLarge ? 'text-xs' : 'text-[8px]'} font-bold tabular-nums`} style={{ color: theme.accent }}>
                    {m.value}
                  </div>
                  <div className={`${isLarge ? 'text-[8.5px]' : 'text-[5.5px]'} truncate`} style={{ color: theme.textMuted }}>
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
