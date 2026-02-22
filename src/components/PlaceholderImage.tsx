'use client';

import { useState } from 'react';
import Image from 'next/image';

interface PlaceholderImageProps {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
}

export default function PlaceholderImage({ src, alt, label, className = '' }: PlaceholderImageProps) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className={className}
        onError={() => setHasError(true)}
      />
    );
  }

  return (
    <div
      className={`placeholder-img ${className}`}
      role="img"
      aria-label={alt}
    >
      <span className="text-center text-xs text-muted/60">{label || alt}</span>
    </div>
  );
}
