import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  darkFallback?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = '7 RANE',
  fallbackSubtitle = '320 GSM ARCHIVE',
  darkFallback = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center select-none ${
          darkFallback
            ? 'bg-dark-surface-container text-dark-on-surface'
            : 'bg-light-surface-container text-light-on-surface'
        } ${className}`}
      >
        <span className="inline-flex items-center gap-1.5 mb-3" aria-hidden="true">
          <span className={`w-2 h-2 rounded-full ${darkFallback ? 'bg-dark-on-surface' : 'bg-light-primary'}`} />
          <span className={`w-2 h-2 rounded-full ${darkFallback ? 'bg-dark-on-surface' : 'bg-light-primary'}`} />
          <span className={`w-2 h-2 rounded-full ${darkFallback ? 'bg-dark-on-surface' : 'bg-light-primary'}`} />
          <span className={`w-2 h-2 rounded-full ${darkFallback ? 'bg-dark-on-surface' : 'bg-light-primary'}`} />
        </span>
        <p className="font-display text-title-md uppercase tracking-widest">{fallbackTitle}</p>
        <p
          className={`font-label text-label-sm uppercase mt-1 ${
            darkFallback ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant'
          }`}
        >
          {fallbackSubtitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
