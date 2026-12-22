import React, { useState } from 'react';
import { Utensils } from 'lucide-react';

export default function ImageWithFallback({ src, alt, className = '', fallbackTitle = 'MealPool', fallbackAccent = '#C96A2B' }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`img-fallback ${className}`}
        style={{ background: fallbackAccent }}
        role="img"
        aria-label={alt || fallbackTitle}
      >
        <Utensils size={28} />
        <span>{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

