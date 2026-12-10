import { RotateCcw, SearchX } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CategoryGrid } from './components/CategoryGrid';
import { ConsultationModal } from './components/ConsultationModal';
import { DemoViewportPage } from './components/DemoViewportPage';
import { GalleryFooter } from './components/GalleryFooter';
import { GalleryHeader } from './components/GalleryHeader';
import { GalleryHero } from './components/GalleryHero';
import { SearchFilterBar } from './components/SearchFilterBar';
import { TemplateCard } from './components/TemplateCard';
import { TemplateDetailView } from './components/TemplateDetailView';
import { DemoSiteRenderer } from './components/demos/DemoSiteRenderer';
import {
  CATEGORIES,
  TEMPLATES,
  getCategoryById,
  getTemplateBySlug,
} from './data/catalog';
import type { ConsultationRequest, TemplateConfig, WebsiteType } from './types/template';
import {
  DEFAULT_FILTER_STATE,
  filterTemplates,
  type TemplateFilterState,
} from './utils/filterTemplates';
import {
  loadConsultationRequests,
  saveConsultationRequest,
} from './utils/inquiryValidation';
import { buildDemoPath, buildDetailPath, useAppRouter } from './utils/router';

export default function App() {
  const { route, navigate } = useAppRouter();

  const [filterState, setFilterState] = useState<TemplateFilterState>(DEFAULT_FILTER_STATE);
  const [savedRequests, setSavedRequests] = useState<ConsultationRequest[]>(() =>
    loadConsultationRequests()
  );
  const [consultationModal, setConsultationModal] = useState<{
    isOpen: boolean;
    mode: 'form' | 'history';
    template: TemplateConfig | null;
  }>({
    isOpen: false,
    mode: 'form',
    template: null,
  });

  const filteredTemplates = useMemo(
    () => filterTemplates(TEMPLATES, CATEGORIES, filterState),
    [filterState]
  );

  const activeCategory =
    filterState.categoryId !== 'all' ? getCategoryById(filterState.categoryId) : undefined;

  const openConsultation = (template: TemplateConfig | null = null, mode: 'form' | 'history' = 'form') => {
    setConsultationModal({
      isOpen: true,
      mode,
      template,
    });
  };

  const handleSaveRequest = (record: ConsultationRequest) => {
    const updated = saveConsultationRequest(record);
    setSavedRequests(updated);
  };

  const scrollToGallerySection = (sectionId: string) => {
    if (route.view !== 'gallery') {
      navigate('/', { scrollTop: false });
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectCategory = (categoryId: string) => {
    setFilterState((prev) => ({
      ...prev,
      categoryId,
    }));
    if (categoryId !== 'all') {
      window.setTimeout(() => {
        document.getElementById('templates-section')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 40);
    }
  };

  const handleCategoryFromDetail = (categoryId: string) => {
    setFilterState({
      ...DEFAULT_FILTER_STATE,
      categoryId,
    });
    navigate('/');
    window.setTimeout(() => {
      document.getElementById('templates-section')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
  };

  // 1. Standalone Iframe Demo Route (/demo-frame/:slug) — zero gallery chrome
  if (route.view === 'demo-frame') {
    const template = getTemplateBySlug(route.slug);
    if (!template) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center bg-slate-50">
          <h1 className="font-display text-2xl font-bold text-slate-950">
            Không tìm thấy mẫu Demo
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Đường dẫn mẫu website không tồn tại trong thư viện 45 mẫu.
          </p>
        </div>
      );
    }
    return <DemoSiteRenderer template={template} />;
  }

  // 2. Interactive Demo Viewport Route (/demo/:slug)
  if (route.view === 'demo') {
    const template = getTemplateBySlug(route.slug);
    if (!template) {
      return (
        <div className="min-h-screen bg-[#FAFAFA] flex flex-col">
          <GalleryHeader
            onNavigateHome={() => navigate('/')}
            onJumpToSection={scrollToGallerySection}
            onOpenConsultation={() => openConsultation(null, 'form')}
          />
          <main className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <h1 className="font-display text-2xl font-bold text-slate-950">
              Không tìm thấy bản Demo yêu cầu
            </h1>
            <p className="text-sm text-slate-600 mt-2 max-w-md">
              Đường dẫn Demo không hợp lệ. Vui lòng quay lại thư viện để chọn từ 45 mẫu website.
            </p>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
            >
              Quay lại thư viện mẫu
            </button>
          </main>
        </div>
      );
    }

    return (
      <>
        <DemoViewportPage
          template={template}
          onBackToGallery={() => navigate('/')}
          onOpenDetails={(slug) => navigate(buildDetailPath(slug))}
          onSwitchTemplate={(slug) => navigate(buildDemoPath(slug))}
          onRequestDesign={(tpl) => openConsultation(tpl, 'form')}
        />
        <ConsultationModal
          isOpen={consultationModal.isOpen}
          initialMode={consultationModal.mode}
          preselectedTemplate={consultationModal.template}
          savedRequests={savedRequests}
          onClose={() => setConsultationModal((prev) => ({ ...prev, isOpen: false }))}
          onSubmitRequest={handleSaveRequest}
        />
      </>
    );
  }

  // 3. Template Detail Route (/templates/:slug)
  if (route.view === 'detail') {
    const template = getTemplateBySlug(route.slug);
    return (
      <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
        <GalleryHeader
          onNavigateHome={() => navigate('/')}
          onJumpToSection={scrollToGallerySection}
          onOpenConsultation={() => openConsultation(template ?? null, 'form')}
        />
        {template ? (
          <TemplateDetailView
            template={template}
            onBackToGallery={() => navigate('/')}
            onOpenDemo={(slug) => navigate(buildDemoPath(slug))}
            onViewDetails={(slug) => navigate(buildDetailPath(slug))}
            onRequestDesign={(tpl) => openConsultation(tpl, 'form')}
            onFilterByCategory={handleCategoryFromDetail}
          />
        ) : (
          <main className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <h1 className="font-display text-2xl font-bold text-slate-950">
              Mẫu website không tồn tại
            </h1>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg cursor-pointer"
            >
              Quay lại thư viện mẫu
            </button>
          </main>
        )}
        <GalleryFooter
          savedRequestsCount={savedRequests.length}
          onOpenConsultation={() => openConsultation(template ?? null, 'form')}
          onOpenSavedRequests={() => openConsultation(null, 'history')}
          onJumpToSection={scrollToGallerySection}
        />
        <ConsultationModal
          isOpen={consultationModal.isOpen}
          initialMode={consultationModal.mode}
          preselectedTemplate={consultationModal.template}
          savedRequests={savedRequests}
          onClose={() => setConsultationModal((prev) => ({ ...prev, isOpen: false }))}
          onSubmitRequest={handleSaveRequest}
        />
      </div>
    );
  }

  // 4. Main Website Template Gallery (/)
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      <GalleryHeader
        onNavigateHome={() => {
          setFilterState(DEFAULT_FILTER_STATE);
          navigate('/');
        }}
        onJumpToSection={scrollToGallerySection}
        onOpenConsultation={() => openConsultation(null, 'form')}
      />

      <main className="flex-1">
        <GalleryHero
          onExploreTemplates={() => scrollToGallerySection('templates-section')}
          onExploreCategories={() => scrollToGallerySection('categories-section')}
        />

        {/* 15 Industry Categories Section */}
        <CategoryGrid
          categories={CATEGORIES}
          activeCategoryId={filterState.categoryId}
          onSelectCategory={handleSelectCategory}
        />

        {/* 45 Website Templates Showcase + Search & Filter */}
        <section id="templates-section" className="py-14 lg:py-20 bg-[#FAFAFA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-blue-700 mb-2">
                  {activeCategory
                    ? `Danh mục ${activeCategory.number} · ${activeCategory.nameVi}`
                    : 'Website Templates · Thư viện đầy đủ'}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
                  {activeCategory
                    ? `${activeCategory.number}. ${activeCategory.name} (${filteredTemplates.length} mẫu)`
                    : 'Toàn bộ 45 mẫu thiết kế website theo ngành nghề'}
                </h2>
                {activeCategory && (
                  <p className="mt-2 text-sm text-slate-600">{activeCategory.description}</p>
                )}
              </div>
            </div>

            <SearchFilterBar
              filterState={filterState}
              totalCount={TEMPLATES.length}
              filteredCount={filteredTemplates.length}
              onSearchChange={(value) =>
                setFilterState((prev) => ({ ...prev, searchQuery: value }))
              }
              onCategoryChange={(categoryId) =>
                setFilterState((prev) => ({ ...prev, categoryId }))
              }
              onWebsiteTypeChange={(websiteType: WebsiteType | 'all') =>
                setFilterState((prev) => ({ ...prev, websiteType }))
              }
              onResetFilters={() => setFilterState(DEFAULT_FILTER_STATE)}
            />

            {filteredTemplates.length === 0 ? (
              <div
                className="bg-white border border-slate-200 rounded-xl px-6 py-16 text-center max-w-2xl mx-auto"
                data-testid="empty-search-state"
              >
                <SearchX className="w-10 h-10 text-slate-400 mx-auto mb-3" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-slate-950">
                  Không tìm thấy mẫu website phù hợp
                </h3>
                <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
                  Thử nhập từ khóa ngắn hơn (ví dụ: “Nhà hàng”, “Spa”, “Bất động sản”, “Portfolio”)
                  hoặc khôi phục bộ lọc để xem toàn bộ 45 mẫu.
                </p>
                <button
                  type="button"
                  onClick={() => setFilterState(DEFAULT_FILTER_STATE)}
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer min-h-[42px]"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Khôi phục danh sách 45 mẫu
                </button>
              </div>
            ) : (
              <div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
                data-testid="template-grid"
              >
                {filteredTemplates.map((template) => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    category={getCategoryById(template.category)}
                    onViewDemo={(slug) => navigate(buildDemoPath(slug))}
                    onViewDetails={(slug) => navigate(buildDetailPath(slug))}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <GalleryFooter
        savedRequestsCount={savedRequests.length}
        onOpenConsultation={() => openConsultation(null, 'form')}
        onOpenSavedRequests={() => openConsultation(null, 'history')}
        onJumpToSection={scrollToGallerySection}
      />

      <ConsultationModal
        isOpen={consultationModal.isOpen}
        initialMode={consultationModal.mode}
        preselectedTemplate={consultationModal.template}
        savedRequests={savedRequests}
        onClose={() => setConsultationModal((prev) => ({ ...prev, isOpen: false }))}
        onSubmitRequest={handleSaveRequest}
      />
    </div>
  );
}
