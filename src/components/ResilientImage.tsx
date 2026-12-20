import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#35231B] via-[#241711] to-[#1A100C] p-6 text-center text-[#E8D4BC] ${className}`}
      >
        <UtensilsCrossed className="h-7 w-7 text-[#D7A65B]/80" aria-hidden="true" />
        <span className="max-w-[20ch] text-xs font-medium tracking-wide text-[#CBB9A7]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={{ objectPosition }}
    />
  );
}
