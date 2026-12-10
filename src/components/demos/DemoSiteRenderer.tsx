import { Clock, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import type { SectionBlockKey, TemplateConfig } from '../../types/template';
import { ResilientImage } from '../ResilientImage';
import { DemoHeroRenderer } from './DemoHeroRenderer';
import { DemoInteractiveModule } from './DemoInteractiveModule';

interface DemoSiteRendererProps {
  template: TemplateConfig;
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

export function DemoSiteRenderer({ template }: DemoSiteRendererProps) {
  const { demoConfig } = template;
  const { theme } = demoConfig;
  const headingFontClass = getHeadingFontClass(theme.fontStyle);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(demoConfig.moduleCategories[0] ?? 'Tất cả');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const scrollToBlock = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navTargets = [
    'demo-interactive-section',
    'demo-story-section',
    'demo-gallery-section',
    'demo-contact-section',
  ];

  const handleDemoContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) return;
    setContactSent(true);
    setContactName('');
    setContactPhone('');
    setContactMessage('');
  };

  const renderSection = (key: SectionBlockKey) => {
    switch (key) {
      case 'metrics':
        if (
          demoConfig.heroArchetype === 'dark-terminal-studio' ||
          demoConfig.heroArchetype === 'corporate-metrics-hero'
        ) {
          return null;
        }
        return (
          <section
            key="metrics"
            className="border-b py-10"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {demoConfig.metrics.map((metric) => (
                <div key={metric.label}>
                  <div
                    className={`${headingFontClass} text-2xl sm:text-3xl font-bold tabular-nums`}
                    style={{ color: theme.accent }}
                  >
                    {metric.value}
                  </div>
                  <p className="text-xs sm:text-sm mt-1" style={{ color: theme.textMuted }}>
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </section>
        );

      case 'interactive':
        return (
          <DemoInteractiveModule
            key="interactive"
            template={template}
            headingFontClass={headingFontClass}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        );

      case 'story':
        return (
          <section
            key="story"
            id="demo-story-section"
            className="py-14 lg:py-20 border-b"
            style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium uppercase tracking-wider mb-2" style={{ color: theme.accent }}>
                  Giá trị cốt lõi
                </p>
                <h2 className={`${headingFontClass} text-2xl sm:text-3xl font-bold tracking-tight leading-snug`}>
                  {demoConfig.storyHeading}
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed" style={{ color: theme.textMuted }}>
                  {demoConfig.storyLead}
                </p>
              </div>
              <div className="lg:col-span-7 divide-y" style={{ borderColor: theme.border }}>
                {demoConfig.storyPoints.map((point, index) => (
                  <div key={point.title} className="py-5 first:pt-0 last:pb-0 flex items-start gap-4">
                    <span
                      className="font-mono-code text-xs font-bold shrink-0 mt-1 tabular-nums"
                      style={{ color: theme.accent }}
                    >
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-bold">{point.title}</h3>
                      <p className="text-sm mt-1 leading-relaxed" style={{ color: theme.textMuted }}>
                        {point.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'gallery':
        return (
          <section
            key="gallery"
            id="demo-gallery-section"
            className="py-14 lg:py-20 border-b"
            style={{ borderColor: theme.border }}
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
              <div className="mb-8">
                <p className="text-xs font-medium uppercase tracking-wider mb-2" style={{ color: theme.accent }}>
                  Điểm nhấn không gian & Trải nghiệm
                </p>
                <h2 className={`${headingFontClass} text-2xl sm:text-3xl font-bold tracking-tight`}>
                  Hình ảnh thực tế tại {demoConfig.brandName}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {demoConfig.galleryItems.map((gal, idx) => {
                  const cropClasses = [
                    'object-left scale-105',
                    'object-center scale-100',
                    'object-right scale-110',
                  ];
                  return (
                    <figure
                      key={gal.title}
                      className="rounded-xl border overflow-hidden"
                      style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                    >
                      <div className="h-48 overflow-hidden border-b" style={{ borderColor: theme.border }}>
                        <ResilientImage
                          mediaKey={template.thumbnail}
                          alt={gal.title}
                          className={`w-full h-full object-cover ${cropClasses[idx % cropClasses.length]}`}
                        />
                      </div>
                      <figcaption className="p-4 sm:p-5">
                        <p className="text-xs font-medium" style={{ color: theme.accent }}>
                          {gal.tag}
                        </p>
                        <h3 className="text-base font-bold mt-1">{gal.title}</h3>
                        <p className="text-sm mt-1 leading-relaxed" style={{ color: theme.textMuted }}>
                          {gal.caption}
                        </p>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          </section>
        );

      case 'testimonials':
        return (
          <section
            key="testimonials"
            className="py-14 lg:py-16 border-b"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            <div className="max-w-5xl mx-auto px-5 sm:px-8">
              <p className="text-xs font-medium uppercase tracking-wider mb-6" style={{ color: theme.accent }}>
                Phản hồi từ khách hàng
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {demoConfig.testimonials.map((t) => (
                  <blockquote
                    key={t.author}
                    className="p-6 rounded-xl border flex flex-col justify-between gap-4"
                    style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  >
                    <p className="text-sm sm:text-base leading-relaxed">“{t.quote}”</p>
                    <footer className="pt-3 border-t text-xs" style={{ borderColor: theme.border }}>
                      <strong className="block text-sm font-semibold">{t.author}</strong>
                      <span style={{ color: theme.textMuted }}>
                        {t.role} · {t.company}
                      </span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        );

      case 'contact':
        return (
          <section key="contact" id="demo-contact-section" className="py-14 lg:py-20">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider mb-2" style={{ color: theme.accent }}>
                    Liên hệ trực tiếp
                  </p>
                  <h2 className={`${headingFontClass} text-2xl sm:text-3xl font-bold tracking-tight`}>
                    {demoConfig.contactHeading}
                  </h2>
                </div>

                <ul className="space-y-3.5 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 shrink-0 mt-1" style={{ color: theme.accent }} />
                    <span>{demoConfig.contactAddress}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-4 h-4 shrink-0 mt-1" style={{ color: theme.accent }} />
                    <span>{demoConfig.contactHours}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="w-4 h-4 shrink-0 mt-1" style={{ color: theme.accent }} />
                    <span className="font-mono-code tabular-nums">{demoConfig.contactPhone}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="w-4 h-4 shrink-0 mt-1" style={{ color: theme.accent }} />
                    <span>{demoConfig.contactEmail}</span>
                  </li>
                </ul>
              </div>

              <form
                onSubmit={handleDemoContactSubmit}
                className="lg:col-span-7 rounded-xl border p-6 space-y-4"
                style={{ backgroundColor: theme.surface, borderColor: theme.border }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1" style={{ color: theme.textMuted }}>
                      Họ tên *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Nhập họ tên"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border min-h-[42px]"
                      style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1" style={{ color: theme.textMuted }}>
                      Số điện thoại / Email *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="Nhập thông tin liên hệ"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border min-h-[42px]"
                      style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: theme.textMuted }}>
                    Nội dung yêu cầu
                  </label>
                  <textarea
                    rows={3}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Chia sẻ nhu cầu của bạn..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border"
                    style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-sm font-semibold rounded-lg transition-opacity hover:opacity-90 cursor-pointer min-h-[44px]"
                    style={{ backgroundColor: theme.accent, color: theme.accentText }}
                  >
                    Gửi thông tin liên hệ
                  </button>
                  {contactSent && (
                    <span className="text-xs font-medium" style={{ color: theme.accent }}>
                      Đã gửi thành công trong bản Demo.
                    </span>
                  )}
                </div>
              </form>
            </div>
          </section>
        );
    }
  };

  return (
    <div
      className="min-h-screen transition-colors"
      style={{ backgroundColor: theme.bg, color: theme.text }}
      data-testid="demo-site-root"
      data-template-slug={template.slug}
    >
      {/* Standalone Demo Sticky Header (3-zone contract) */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-sm"
        style={{
          backgroundColor: theme.isDark ? `${theme.bg}E6` : `${theme.surface}F2`,
          borderColor: theme.border,
        }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`${headingFontClass} text-base sm:text-lg font-bold tracking-tight whitespace-nowrap shrink-0 cursor-pointer`}
          >
            {demoConfig.brandName}
          </button>

          <nav aria-label="Điều hướng bản demo" className="hidden md:flex items-center gap-6 text-sm font-medium">
            {demoConfig.navLinks.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => scrollToBlock(navTargets[idx] ?? 'demo-interactive-section')}
                className="transition-opacity hover:opacity-100 opacity-80 whitespace-nowrap shrink-0 cursor-pointer"
                style={{ color: theme.text }}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToBlock('demo-interactive-section')}
              className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
              style={{ backgroundColor: theme.accent, color: theme.accentText }}
            >
              {demoConfig.heroPrimaryCta}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Mở menu bản demo"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg border cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
              style={{ borderColor: theme.border }}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            className="md:hidden border-t px-5 py-3 flex flex-col gap-1"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            {demoConfig.navLinks.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => scrollToBlock(navTargets[idx] ?? 'demo-interactive-section')}
                className="text-left py-2.5 text-sm font-medium"
                style={{ color: theme.text }}
              >
                {label}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main>
        <DemoHeroRenderer
          template={template}
          headingFontClass={headingFontClass}
          onPrimaryAction={() => scrollToBlock('demo-interactive-section')}
          onSecondaryAction={() => scrollToBlock('demo-story-section')}
          onQuickSelectCategory={(cat) => setActiveCategory(cat)}
        />

        {demoConfig.sectionOrder.map((key) => renderSection(key))}
      </main>

      {/* Clean Demo Footer */}
      <footer
        className="border-t py-8"
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs" style={{ color: theme.textMuted }}>
          <p className="font-semibold" style={{ color: theme.text }}>
            {demoConfig.brandName} · {demoConfig.domainSlug}
          </p>
          <p>
            Giao diện Demo tương tác cho mẫu <strong>{template.name}</strong> ({template.nameVi})
          </p>
        </div>
      </footer>
    </div>
  );
}
