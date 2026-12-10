import { RotateCcw, Search, X } from 'lucide-react';
import { CATEGORIES, WEBSITE_TYPES } from '../data/catalog';
import type { WebsiteType } from '../types/template';
import { hasActiveFilters, type TemplateFilterState } from '../utils/filterTemplates';

interface SearchFilterBarProps {
  filterState: TemplateFilterState;
  totalCount: number;
  filteredCount: number;
  onSearchChange: (value: string) => void;
  onCategoryChange: (categoryId: string) => void;
  onWebsiteTypeChange: (websiteType: WebsiteType | 'all') => void;
  onResetFilters: () => void;
}

export function SearchFilterBar({
  filterState,
  totalCount,
  filteredCount,
  onSearchChange,
  onCategoryChange,
  onWebsiteTypeChange,
  onResetFilters,
}: SearchFilterBarProps) {
  const active = hasActiveFilters(filterState);

  return (
    <div
      className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4"
      role="region"
      aria-label="Tìm kiếm và lọc mẫu website"
    >
      {/* Top Row: Search Input + Category Dropdown + Reset */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-6 relative">
          <label htmlFor="template-search-input" className="sr-only">
            Tìm kiếm theo tên mẫu website
          </label>
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="template-search-input"
            type="search"
            value={filterState.searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm theo tên mẫu, ngành nghề hoặc tính năng (vd: Restaurant, Nha khoa, Portfolio...)"
            className="w-full pl-10 pr-9 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15 transition-colors min-h-[44px]"
          />
          {filterState.searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Xóa từ khóa tìm kiếm"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="md:col-span-4">
          <label htmlFor="category-filter-select" className="sr-only">
            Lọc theo danh mục ngành nghề
          </label>
          <select
            id="category-filter-select"
            value={filterState.categoryId}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15 transition-colors min-h-[44px] cursor-pointer"
          >
            <option value="all">Tất cả 15 danh mục ngành nghề ({totalCount})</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.number}. {cat.name} — {cat.nameVi} ({cat.templateCount})
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-2">
          <button
            type="button"
            onClick={onResetFilters}
            disabled={!active}
            className={`w-full md:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap min-h-[44px] ${
              active
                ? 'border-slate-300 text-slate-800 hover:bg-slate-100 cursor-pointer'
                : 'border-slate-200 text-slate-400 bg-slate-50 cursor-not-allowed'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Xóa bộ lọc
          </button>
        </div>
      </div>

      {/* Bottom Row: Website Type Interactive Filter Buttons + Result Count */}
      <div className="pt-3 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Lọc theo loại hình website"
        >
          <button
            type="button"
            onClick={() => onWebsiteTypeChange('all')}
            aria-pressed={filterState.websiteType === 'all'}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[34px] ${
              filterState.websiteType === 'all'
                ? 'bg-slate-950 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Tất cả loại hình
          </button>
          {WEBSITE_TYPES.map((type) => {
            const isSelected = filterState.websiteType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => onWebsiteTypeChange(type)}
                aria-pressed={isSelected}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[34px] ${
                  isSelected
                    ? 'bg-blue-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>

        <p
          className="text-sm text-slate-600 whitespace-nowrap shrink-0 tabular-nums"
          aria-live="polite"
          data-testid="template-result-count"
        >
          Hiển thị <strong className="font-semibold text-slate-950">{filteredCount}</strong> /{' '}
          {totalCount} mẫu website
        </p>
      </div>
    </div>
  );
}
