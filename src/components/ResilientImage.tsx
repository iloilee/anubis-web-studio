import { useState } from 'react';
import { MEDIA_ASSETS } from '../data/media';
import type { MediaAssetKey } from '../types/template';

interface ResilientImageProps {
  mediaKey: MediaAssetKey;
  alt?: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  mediaKey,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const asset = MEDIA_ASSETS[mediaKey];

  if (hasError) {
    return (
      <div
        className={`relative flex items-end justify-start p-4 bg-gradient-to-br ${asset.gradient} text-white ${className}`}
        role="img"
        aria-label={alt || asset.alt}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
          aria-hidden="true"
          viewBox="0 0 200 120"
          preserveAspectRatio="none"
        >
          <path d="M0 90 L60 40 L120 75 L200 20 L200 120 L0 120 Z" fill="currentColor" />
        </svg>
        {fallbackTitle && (
          <span className="relative z-10 text-xs font-medium tracking-tight opacity-90">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      alt={alt || asset.alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
