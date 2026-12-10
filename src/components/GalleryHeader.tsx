import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface GalleryHeaderProps {
  onNavigateHome: () => void;
  onJumpToSection: (sectionId: string) => void;
  onOpenConsultation: () => void;
}

export function GalleryHeader({
  onNavigateHome,
  onJumpToSection,
  onOpenConsultation,
}: GalleryHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'categories-section', label: 'Danh mục' },
    { id: 'templates-section', label: 'Thư viện mẫu' },
    { id: 'process-section', label: 'Quy trình' },
    { id: 'contact-section', label: 'Liên hệ' },
  ];

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    onJumpToSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 rounded"
        >
          Anubis Web Studio
        </a>

        {/* Zone 2: 4 clean single-line text navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="hover:text-slate-950 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 border-transparent hover:border-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 min-h-[40px]"
          >
            Yêu cầu tư vấn
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-slate-700 hover:text-slate-950 rounded-lg border border-slate-200 min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-50 rounded-lg min-h-[44px]"
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
