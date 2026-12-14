import { useState } from 'react';
import { cn } from '@/utils/cn';

interface EditorialMediaFrameProps {
  src: string;
  alt: string;
  label?: string;
  sublabel?: string;
  swatchColor?: string;
  isPlaceholder?: boolean;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function EditorialMediaFrame({
  src,
  alt,
  label,
  swatchColor = '#681F3C',
  aspectClass = 'aspect-[3/4]',
  className,
  imgClassName,
  priority = false,
}: EditorialMediaFrameProps) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-editorial bg-ivory-warm border border-gold/25',
        aspectClass,
        className
      )}
    >
      {/* Luxury Shimmer Skeleton while image loads */}
      {!loaded && !hasError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-ivory-warm via-gold/15 to-ivory-warm"
        />
      )}

      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setHasError(true)}
          className={cn(
            'h-full w-full object-cover object-center transition-opacity duration-500',
            loaded ? 'opacity-100' : 'opacity-0',
            imgClassName
          )}
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center p-6 text-center text-ivory"
          style={{
            background: `linear-gradient(145deg, ${swatchColor} 0%, #2D0E19 100%)`,
          }}
        >
          <p className="font-serif text-lg text-gold-light">{label || alt}</p>
        </div>
      )}
    </div>
  );
}
