import { ArrowRight } from 'lucide-react';
import type { CategoryConfig } from '../types/template';
import { CategoryVisual } from './CategoryVisual';

interface CategoryGridProps {
  categories: CategoryConfig[];
  activeCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
}

export function CategoryGrid({
  categories,
  activeCategoryId,
  onSelectCategory,
}: CategoryGridProps) {
  return (
    <section
      id="categories-section"
      className="py-14 lg:py-20 bg-[#FAFAFA] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700 mb-2">
              15 Ngành nghề kinh doanh
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
              Chọn danh mục lĩnh vực để xem 3 mẫu thiết kế chuyên biệt
            </h2>
          </div>
          {activeCategoryId !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="self-start md:self-auto text-sm font-semibold text-blue-700 hover:text-blue-900 underline underline-offset-4 cursor-pointer whitespace-nowrap min-h-[40px] flex items-center"
            >
              Xem tất cả 45 mẫu website
            </button>
          )}
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          data-testid="category-grid"
        >
          {categories.map((category) => {
            const isSelected = activeCategoryId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                aria-pressed={isSelected}
                className={`group text-left bg-white rounded-xl overflow-hidden border transition-all duration-200 cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                  isSelected
                    ? 'border-blue-700 ring-2 ring-blue-700/15'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <CategoryVisual category={category} />

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                        {category.number}. {category.name}
                      </h3>
                    </div>
                    <p className="text-sm font-medium text-slate-700 mt-0.5">
                      {category.nameVi}
                    </p>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {category.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium">
                    <span className="text-slate-500 tabular-nums">
                      {category.templateCount} Templates
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 transition-transform duration-150 group-hover:translate-x-0.5 ${
                        isSelected ? 'text-blue-700 font-semibold' : 'text-slate-700'
                      }`}
                    >
                      {isSelected ? 'Đang hiển thị' : 'Xem 3 mẫu'}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
