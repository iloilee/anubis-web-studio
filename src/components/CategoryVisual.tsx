import type { CategoryConfig } from '../types/template';
import { ResilientImage } from './ResilientImage';

interface CategoryVisualProps {
  category: CategoryConfig;
}

const OBJECT_POSITIONS: Record<string, string> = {
  'restaurant-coffee': 'object-center',
  'fashion-accessories': 'object-center',
  'beauty-aesthetic': 'object-left',
  'business-corporate': 'object-center',
  'real-estate': 'object-right',
  'healthcare-medical': 'object-right',
  'sports-fitness': 'object-bottom',
  'hotel-hospitality': 'object-center',
  'education-training': 'object-left',
  'cosmetics-skincare': 'object-right',
  'construction-interior': 'object-top',
  'electronics-technology': 'object-left',
  'travel-tourism': 'object-left',
  'personal-portfolio': 'object-right',
  'law-accounting': 'object-top',
};

export function CategoryVisual({ category }: CategoryVisualProps) {
  const posClass = OBJECT_POSITIONS[category.id] ?? 'object-center';

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
      <ResilientImage
        mediaKey={category.mediaKey}
        alt={`${category.name} — ${category.nameVi}`}
        fallbackTitle={category.name}
        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${posClass}`}
      />
      {/* Measured contrast scrim tinted subtly with category accent */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/10"
        aria-hidden="true"
      />
      {/* Subtle bespoke architectural geometry linework per industry */}
      <svg
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
        viewBox="0 0 320 180"
        fill="none"
        aria-hidden="true"
      >
        {category.visualPattern === 'arch' && (
          <path d="M220 180 V80 A50 50 0 0 1 320 80" stroke="white" strokeWidth="1" />
        )}
        {category.visualPattern === 'blueprint' && (
          <>
            <line x1="210" y1="0" x2="210" y2="180" stroke="white" strokeWidth="0.75" strokeDasharray="4 4" />
            <rect x="230" y="24" width="68" height="44" stroke="white" strokeWidth="0.75" />
          </>
        )}
        {category.visualPattern === 'columns' && (
          <>
            <line x1="230" y1="18" x2="230" y2="162" stroke="white" strokeWidth="0.75" />
            <line x1="265" y1="18" x2="265" y2="162" stroke="white" strokeWidth="0.75" />
            <line x1="300" y1="18" x2="300" y2="162" stroke="white" strokeWidth="0.75" />
          </>
        )}
        {category.visualPattern === 'grid' && (
          <>
            <line x1="0" y1="120" x2="320" y2="120" stroke="white" strokeWidth="0.75" />
            <line x1="220" y1="0" x2="220" y2="180" stroke="white" strokeWidth="0.75" />
          </>
        )}
        {category.visualPattern === 'waves' && (
          <path d="M180 150 Q230 110 280 140 T330 120" stroke="white" strokeWidth="1" />
        )}
        {category.visualPattern === 'prism' && (
          <polygon points="260,20 305,95 215,95" stroke="white" strokeWidth="0.85" />
        )}
      </svg>

      {/* Editorial numeric index & accent hairline */}
      <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between text-white">
        <span className="font-mono-code text-[11px] font-medium tracking-wider opacity-90 tabular-nums">
          {category.number}
        </span>
        <span
          className="h-1.5 w-8 rounded-full opacity-90"
          style={{ backgroundColor: category.accentHex }}
          aria-hidden="true"
        />
      </div>

      {/* Bottom editorial overlay */}
      <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
        <p className="text-[11px] font-medium text-white/80 truncate">{category.nameVi}</p>
        <p className="font-display text-base font-semibold tracking-tight leading-snug truncate">
          {category.name}
        </p>
      </div>
    </div>
  );
}
