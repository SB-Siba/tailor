import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { cn } from '@/utils/cn';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type RevealDirection =
  | 'bottom-to-top'
  | 'top-to-bottom'
  | 'left-to-right'
  | 'right-to-left'
  | 'diagonal-bl-tr'
  | 'diagonal-tr-bl'
  | 'diagonal-tl-br'
  | 'diagonal-br-tl';

export type BrandOverlayColour = 'burgundy' | 'wine' | 'gold' | 'charcoal';

const OVERLAY_CLASSES: Record<BrandOverlayColour, string> = {
  burgundy: 'bg-burgundy',
  wine: 'bg-wine',
  gold: 'bg-gold',
  charcoal: 'bg-charcoal',
};

const REVERSE_ACCENT_CLASSES: Record<BrandOverlayColour, string> = {
  burgundy: 'bg-gold',
  wine: 'bg-burgundy',
  gold: 'bg-wine',
  charcoal: 'bg-burgundy',
};

interface DirectionVectors {
  fromX: string;
  fromY: string;
  toX: string;
  toY: string;
}

const DIRECTION_VECTORS: Record<RevealDirection, DirectionVectors> = {
  'bottom-to-top': { fromX: '0%', fromY: '100%', toX: '0%', toY: '-102%' },
  'top-to-bottom': { fromX: '0%', fromY: '-100%', toX: '0%', toY: '102%' },
  'left-to-right': { fromX: '-100%', fromY: '0%', toX: '102%', toY: '0%' },
  'right-to-left': { fromX: '100%', fromY: '0%', toX: '-102%', toY: '0%' },
  'diagonal-bl-tr': { fromX: '-100%', fromY: '100%', toX: '102%', toY: '-102%' },
  'diagonal-tr-bl': { fromX: '100%', fromY: '-100%', toX: '-102%', toY: '102%' },
  'diagonal-tl-br': { fromX: '-100%', fromY: '-100%', toX: '102%', toY: '102%' },
  'diagonal-br-tl': { fromX: '100%', fromY: '100%', toX: '-102%', toY: '-102%' },
};

interface AnimatedImageRevealProps {
  src: string;
  alt: string;
  revealDirection?: RevealDirection;
  duration?: number;
  delay?: number;
  overlayColour?: BrandOverlayColour;
  triggerMode?: 'scroll' | 'immediate';
  reverseReveal?: boolean;
  once?: boolean;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  objectPosition?: string;
}

export function AnimatedImageReveal({
  src,
  alt,
  revealDirection = 'bottom-to-top',
  duration = 0.85,
  delay = 0,
  overlayColour = 'burgundy',
  triggerMode = 'scroll',
  reverseReveal = true,
  once = true,
  aspectClass = 'aspect-[3/4]',
  className,
  imgClassName,
  priority = false,
  objectPosition = 'center center',
}: AnimatedImageRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const primaryMaskRef = useRef<HTMLDivElement>(null);
  const reverseMaskRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const img = imgRef.current;
      const primary = primaryMaskRef.current;
      const secondary = reverseMaskRef.current;
      if (!wrapper || !img || !primary) return;

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(img, { autoAlpha: 1, scale: 1 });
        gsap.set(primary, { autoAlpha: 0 });
        if (secondary) gsap.set(secondary, { autoAlpha: 0 });
        return;
      }

      const vec = DIRECTION_VECTORS[revealDirection];
      const isDiagonal = revealDirection.startsWith('diagonal');

      // Initially hide image completely behind brand-coloured layer
      gsap.set(img, { autoAlpha: 0, scale: 1.08 });
      gsap.set(primary, {
        x: '0%',
        y: '0%',
        autoAlpha: 1,
        scale: isDiagonal ? 1.45 : 1.02,
      });
      if (secondary) {
        gsap.set(secondary, {
          x: vec.toX,
          y: vec.toY,
          autoAlpha: 0,
          scale: isDiagonal ? 1.45 : 1.02,
        });
      }

      const tl = gsap.timeline({
        delay,
        ...(triggerMode === 'scroll'
          ? {
              scrollTrigger: {
                trigger: wrapper,
                start: 'top 86%',
                once,
              },
            }
          : {}),
      });

      // Pass 1: Primary brand layer sweeps out to opposite edge while image reveals & settles
      tl.to(img, { autoAlpha: 1, duration: 0.05 }, 0)
        .to(
          primary,
          {
            x: vec.toX,
            y: vec.toY,
            duration: duration * 0.72,
            ease: 'power3.inOut',
          },
          0
        )
        .to(
          img,
          {
            scale: 1,
            duration: duration * 1.15,
            ease: 'power2.out',
          },
          0.08
        );

      // Pass 2: Optional reverse accent pass sweeps back cleanly then exits
      if (reverseReveal && secondary) {
        tl.set(secondary, { autoAlpha: 0.85 }, duration * 0.35)
          .to(
            secondary,
            {
              x: vec.fromX,
              y: vec.fromY,
              duration: duration * 0.65,
              ease: 'power3.inOut',
            },
            duration * 0.36
          )
          .set(secondary, { autoAlpha: 0 });
      }

      tl.set(primary, { autoAlpha: 0 });
    },
    { scope: wrapperRef, dependencies: [revealDirection, overlayColour, triggerMode] }
  );

  return (
    <div
      ref={wrapperRef}
      className={cn(
        'relative overflow-hidden bg-burgundy-deep',
        aspectClass,
        className
      )}
    >
      {!imgError ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setImgError(true)}
          style={{ objectPosition }}
          className={cn('h-full w-full object-cover will-change-transform', imgClassName)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-burgundy p-4 text-center text-xs text-gold-light">
          {alt}
        </div>
      )}

      {/* Primary Brand Mask Layer (No Green — SP Collections Palette Only) */}
      <div
        ref={primaryMaskRef}
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 z-10 will-change-transform',
          OVERLAY_CLASSES[overlayColour]
        )}
      />

      {/* Secondary Reverse Pass Layer */}
      {reverseReveal && (
        <div
          ref={reverseMaskRef}
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 z-20 will-change-transform',
            REVERSE_ACCENT_CLASSES[overlayColour]
          )}
        />
      )}
    </div>
  );
}
