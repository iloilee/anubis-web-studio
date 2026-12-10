import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Info,
  Maximize2,
  Minimize2,
  Monitor,
  Smartphone,
  Tablet,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { getAdjacentTemplates, getCategoryById } from '../data/catalog';
import type { TemplateConfig } from '../types/template';
import { buildDemoFramePath } from '../utils/router';

type DeviceMode = 'desktop' | 'tablet' | 'mobile';

interface DemoViewportPageProps {
  template: TemplateConfig;
  onBackToGallery: () => void;
  onOpenDetails: (slug: string) => void;
  onSwitchTemplate: (slug: string) => void;
  onRequestDesign: (template: TemplateConfig) => void;
}

const DEVICE_SPECS: Record<DeviceMode, { label: string; width: string; badge: string }> = {
  desktop: { label: 'Desktop', width: '100%', badge: '1440px' },
  tablet: { label: 'Tablet', width: '768px', badge: '768px' },
  mobile: { label: 'Mobile', width: '390px', badge: '390px' },
};

export function DemoViewportPage({
  template,
  onBackToGallery,
  onOpenDetails,
  onSwitchTemplate,
  onRequestDesign,
}: DemoViewportPageProps) {
  const [device, setDevice] = useState<DeviceMode>('desktop');
  const [isFullPage, setIsFullPage] = useState(false);
  const [frameLoadedSlug, setFrameLoadedSlug] = useState<string>('');
  const category = getCategoryById(template.category);
  const { prev, next, index } = getAdjacentTemplates(template.slug);
  const frameUrl = buildDemoFramePath(template.slug);
  const isFrameLoading = frameLoadedSlug !== template.slug;

  useEffect(() => {
    if (!isFullPage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullPage(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullPage]);

  const enterFullPage = () => {
    setDevice('desktop');
    setIsFullPage(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      {/* Studio Demo Preview Control Bar (hidden in 100% Full-Page mode) */}
      {!isFullPage && (
        <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Left: Back + Template Context + Prev/Next */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToGallery}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors cursor-pointer whitespace-nowrap min-h-[38px]"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Quay lại thư viện</span>
            </button>

            <div className="hidden xl:flex items-center gap-1 border-l border-slate-200 pl-3 min-w-0">
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-950 truncate leading-tight">
                  {template.name}{' '}
                  <span className="font-normal text-slate-500">— {template.demoConfig.brandName}</span>
                </p>
                <p className="text-[11px] text-slate-500 truncate">
                  {category ? `${category.number}. ${category.name}` : template.category} · Mẫu{' '}
                  <span className="font-mono-code tabular-nums">{index + 1}/45</span>
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-1 ml-1">
              <button
                type="button"
                onClick={() => onSwitchTemplate(prev.slug)}
                aria-label={`Xem mẫu trước: ${prev.name}`}
                title={`Mẫu trước: ${prev.name}`}
                className="p-2 text-slate-600 hover:text-slate-950 hover:bg-slate-100 rounded-lg border border-slate-200 cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSwitchTemplate(next.slug)}
                aria-label={`Xem mẫu tiếp theo: ${next.name}`}
                title={`Mẫu tiếp theo: ${next.name}`}
                className="p-2 text-slate-600 hover:text-slate-950 hover:bg-slate-100 rounded-lg border border-slate-200 cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center: Device Viewport Switcher (Desktop / Tablet / Mobile) */}
          <div
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200"
            role="group"
            aria-label="Chuyển đổi thiết bị xem trước"
          >
            <button
              type="button"
              onClick={() => setDevice('desktop')}
              aria-pressed={device === 'desktop'}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap min-h-[34px] ${
                device === 'desktop'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setDevice('tablet')}
              aria-pressed={device === 'tablet'}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap min-h-[34px] ${
                device === 'tablet'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Tablet className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tablet</span>
            </button>
            <button
              type="button"
              onClick={() => setDevice('mobile')}
              aria-pressed={device === 'mobile'}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap min-h-[34px] ${
                device === 'mobile'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mobile</span>
            </button>
          </div>

          {/* Right: Full Page + New Tab + Details + Request Design CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={enterFullPage}
              title="Xem toàn màn hình không thanh công cụ (nhấn Esc để thoát)"
              data-testid="demo-fullpage-btn"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-lg border border-slate-200 cursor-pointer whitespace-nowrap min-h-[38px]"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Full trang</span>
            </button>

            <a
              href={frameUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Mở bản Demo độc lập toàn trang ở tab mới"
              data-testid="demo-newtab-link"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors whitespace-nowrap min-h-[38px]"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Mở tab mới</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenDetails(template.slug)}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-lg border border-slate-200 cursor-pointer whitespace-nowrap min-h-[38px]"
            >
              <Info className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Chi tiết</span>
            </button>

            <button
              type="button"
              onClick={() => onRequestDesign(template)}
              className="px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[38px]"
            >
              Yêu cầu thiết kế
            </button>
          </div>
        </header>
      )}

      {/* Resizable Iframe Preview Stage */}
      <main
        className={`flex-1 flex flex-col items-center justify-start ${
          isFullPage || device === 'desktop' ? 'p-0' : 'py-6 px-4'
        }`}
      >
        <div
          data-testid="demo-viewport-frame"
          data-device-mode={device}
          data-full-page={isFullPage ? 'true' : 'false'}
          className={`relative bg-white transition-all duration-300 overflow-hidden flex flex-col ${
            isFullPage
              ? 'w-full h-screen'
              : device === 'desktop'
                ? 'w-full h-[calc(100vh-58px)]'
                : 'rounded-2xl border border-slate-300 shadow-lg h-[calc(100vh-110px)] max-w-full'
          }`}
          style={{ width: isFullPage ? '100%' : DEVICE_SPECS[device].width }}
        >
          {!isFullPage && device !== 'desktop' && (
            <div className="bg-slate-900 text-slate-300 px-4 py-2 text-[11px] font-mono-code flex items-center justify-between shrink-0">
              <span>{template.demoConfig.domainSlug}</span>
              <span className="tabular-nums">
                {DEVICE_SPECS[device].label} · {DEVICE_SPECS[device].badge}
              </span>
            </div>
          )}

          {isFrameLoading && (
            <div className="absolute inset-0 z-10 bg-white flex flex-col items-center justify-center gap-3">
              <div className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-blue-700 animate-spin" />
              <p className="text-sm text-slate-600">
                Đang tải giao diện Demo {template.name}...
              </p>
            </div>
          )}

          <iframe
            key={template.slug}
            src={frameUrl}
            title={`Bản Demo tương tác mẫu ${template.name} — ${template.demoConfig.brandName}`}
            onLoad={() => setFrameLoadedSlug(template.slug)}
            className="w-full flex-1 border-0 bg-white"
          />

          {/* Compact floating restore control when viewing in 100% Full-Page mode */}
          {isFullPage && (
            <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 bg-slate-950/90 backdrop-blur-sm text-white px-2.5 py-2 rounded-lg shadow-xl border border-white/15">
              <button
                type="button"
                onClick={() => setIsFullPage(false)}
                data-testid="demo-exit-fullpage-btn"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/15 rounded-md cursor-pointer whitespace-nowrap"
              >
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hiện thanh điều khiển</span>
              </button>
              <a
                href={frameUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:text-white hover:bg-white/15 rounded-md whitespace-nowrap border-l border-white/15 pl-3"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tab mới</span>
              </a>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
