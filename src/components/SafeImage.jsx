import React from 'react';

const DEFAULT_FALLBACK = '/images/placeholder.svg';

export default function SafeImage({ src, alt, className, fallbackSrc, ...props }) {
  const handleError = (e) => {
    const fb = fallbackSrc || DEFAULT_FALLBACK;
    if (e?.target && e.target.src !== fb) e.target.src = fb;
  };

  return (
    <img
      src={src || fallbackSrc || DEFAULT_FALLBACK}
      alt={alt || ''}
      className={className}
      onError={handleError}
      {...props}
    />
  );
}
