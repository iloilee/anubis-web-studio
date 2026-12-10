import { ArrowDownRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface GalleryHeroProps {
  onExploreTemplates: () => void;
  onExploreCategories: () => void;
}

export function GalleryHero({
  onExploreTemplates,
  onExploreCategories,
}: GalleryHeroProps) {
  const stats = [
    { value: '15', label: 'Danh mục ngành nghề kinh doanh' },
    { value: '45', label: 'Mẫu giao diện có bản Demo riêng' },
    { value: '100%', label: 'Tương thích Desktop, Tablet & Mobile' },
    { value: '14 ngày', label: 'Thời gian bàn giao website hoàn chỉnh' },
  ];

  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 lg:pt-16 lg:pb-14">
        {/* Asymmetric 2-column split with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-sm font-medium text-blue-700 mb-4">
                Website Template Gallery · Thư viện mẫu đa ngành nghề
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-bold tracking-tight text-slate-950 leading-[1.12] text-balance">
                45 mẫu thiết kế website chuyên biệt cho 15 lĩnh vực kinh doanh
              </h1>
              <p className="mt-5 text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-xl">
                Duyệt nhanh giao diện theo đúng đặc thù ngành nghề, trực tiếp trải nghiệm bản
                Demo tương tác trên Desktop, Tablet, Mobile và đặt thiết kế theo nhận diện thương
                hiệu riêng của doanh nghiệp bạn.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreTemplates}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Khám phá 45 mẫu website
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onExploreCategories}
                className="inline-flex items-center px-4 py-3 text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors duration-150 cursor-pointer whitespace-nowrap min-h-[44px] underline underline-offset-4 decoration-slate-300 hover:decoration-slate-900"
              >
                Xem 15 danh mục ngành nghề
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full h-64 sm:h-80 lg:h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                mediaKey="studio"
                loading="eager"
                alt="Không gian thiết kế website chuyên nghiệp Anubis Studio"
                fallbackTitle="Anubis Studio Showcase"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column metric strip below the hero split */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 tabular-nums">
                {stat.value}
              </div>
              <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
