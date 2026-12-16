import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, MoveHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MEDIA_GROUPS, type MediaAsset } from '@/config/media';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ScrollTextReveal } from '@/components/animations/ScrollTextReveal';
import { AnimatedDecorativeLine } from '@/components/animations/AnimatedDecorativeLine';
import { cn } from '@/utils/cn';

/**
 * CurvedGalleryArc — Responsive 3D cylindrical arc gallery with seamless
 * infinite looping, physics-based drag inertia, calm auto-drift, and lightbox preview.
 */
export function CurvedGalleryArc() {
  const reducedMotion = useReducedMotion();
  const cards = useMemo(() => MEDIA_GROUPS.carouselImages, []);
  const count = cards.length;

  const angleOffsetRef = useRef(0);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragDistanceRef = useRef(0);
  const lastXRef = useRef(0);
  const hoveredIdxRef = useRef<number | null>(null);

  const [tick, setTick] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [lightboxItem, setLightboxItem] = useState<MediaAsset | null>(null);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Calm, self-paced auto-drift + drag inertia
  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const loop = () => {
      if (!isDraggingRef.current && hoveredIdxRef.current === null && !lightboxItem) {
        angleOffsetRef.current += 0.0018 + velocityRef.current;
        velocityRef.current *= 0.93;
      } else if (!isDraggingRef.current) {
        angleOffsetRef.current += velocityRef.current;
        velocityRef.current *= 0.88;
      }
      setTick((t) => (t + 1) % 100000);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, lightboxItem]);

  // Responsive geometry for all screen sizes
  const isSmallMobile = viewportWidth < 480;
  const isMobile = viewportWidth < 640;
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024;

  const cardW = isSmallMobile ? 165 : isMobile ? 190 : isTablet ? 225 : 260;
  const cardH = isSmallMobile ? 225 : isMobile ? 260 : isTablet ? 305 : 350;
  const arcRadius = isSmallMobile ? 310 : isMobile ? 380 : isTablet ? 540 : 760;
  const perspective = isMobile ? 900 : isTablet ? 1200 : 1450;

  const stepAngle = (Math.PI * 2) / count;

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    dragDistanceRef.current = 0;
    lastXRef.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    dragDistanceRef.current += Math.abs(dx);
    const deltaAngle = dx * (isMobile ? 0.0042 : 0.0028);
    angleOffsetRef.current += deltaAngle;
    velocityRef.current = deltaAngle * 0.45;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const nudgeArc = (dir: -1 | 1) => {
    velocityRef.current += dir * 0.045;
  };

  // Reduced-motion static grid fallback
  if (reducedMotion) {
    return (
      <section className="py-16 sm:py-24 bg-atelier-silk text-ivory border-y border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-light">
              The Collection in Motion
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold">
              Curated Lookbook Arc
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {cards.slice(0, 8).map((c) => (
              <div
                key={c.src}
                className="overflow-hidden rounded-editorial border border-gold/30 bg-burgundy-deep"
              >
                <img
                  src={c.src}
                  alt={c.alt}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Curved gallery arc carousel"
      className="relative py-16 sm:py-24 bg-atelier-silk text-ivory overflow-hidden border-y border-gold/25"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
          The Collection in Motion
        </p>
        <ScrollTextReveal
          as="h2"
          text="Curated Lookbook Arc"
          mode="words"
          className="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold text-ivory"
        />
        <AnimatedDecorativeLine direction="horizontal-center" className="mx-auto" />
        <p className="mx-auto max-w-xl text-xs sm:text-sm text-ivory-warm/80">
          Swipe or drag along the curved arc to explore our designer blouses, bridal couture, and
          contemporary silhouettes.
        </p>
      </div>

      {/* Centered 3D Curved Arc Stage */}
      <div
        data-tick={tick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative mx-auto mt-8 h-[310px] sm:h-[380px] lg:h-[440px] w-full max-w-[1600px] overflow-hidden cursor-grab active:cursor-grabbing select-none touch-pan-y"
        style={{
          perspective: `${perspective}px`,
          perspectiveOrigin: '50% 50%',
        }}
      >
        <div
          className="relative h-full w-full"
          style={{ transformStyle: 'preserve-3d', transformOrigin: '50% 50%' }}
        >
          {cards.map((card, i) => {
            // Wrap angle cleanly to [-PI, PI] centered at 0
            let theta = (i * stepAngle + angleOffsetRef.current) % (Math.PI * 2);
            if (theta > Math.PI) theta -= Math.PI * 2;
            if (theta < -Math.PI) theta += Math.PI * 2;

            const absTheta = Math.abs(theta);
            const maxVisible = isMobile ? 1.15 : 1.42;
            const visible = absTheta <= maxVisible;

            // Cylindrical convex arc centered at exact (0, 0)
            const x = Math.sin(theta) * arcRadius;
            const z = (Math.cos(theta) - 1) * arcRadius * 0.85;
            const y = Math.pow(absTheta, 2) * (isMobile ? 12 : 18);
            const rotateYDeg = -(theta * 180) / Math.PI * 0.82;
            const scale = Math.max(0.72, 1 - absTheta * 0.16);
            const opacity = !visible
              ? 0
              : absTheta > maxVisible - 0.35
                ? Math.max(0, (maxVisible - absTheta) / 0.35)
                : 1;

            const isHovered = hoveredIdx === i;

            return (
              <div
                key={`${card.src}-${i}`}
                onMouseEnter={() => {
                  hoveredIdxRef.current = i;
                  setHoveredIdx(i);
                }}
                onMouseLeave={() => {
                  hoveredIdxRef.current = null;
                  setHoveredIdx(null);
                }}
                onClick={() => {
                  if (dragDistanceRef.current < 8) {
                    setLightboxItem(card);
                  }
                }}
                style={{
                  width: `${cardW}px`,
                  height: `${cardH}px`,
                  left: '50%',
                  top: '50%',
                  opacity,
                  pointerEvents: opacity > 0.15 ? 'auto' : 'none',
                  zIndex: isHovered ? 999 : Math.round((1 - absTheta / Math.PI) * 100),
                  transform: `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${(y + (isHovered ? -10 : 0)).toFixed(1)}px), ${z.toFixed(1)}px) rotateY(${rotateYDeg.toFixed(2)}deg) scale(${(scale * (isHovered ? 1.06 : 1)).toFixed(3)})`,
                  transition: isHovered
                    ? 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
                    : 'none',
                }}
                className={cn(
                  'group absolute overflow-hidden rounded-editorial border bg-burgundy-deep shadow-editorial will-change-transform cursor-pointer',
                  isHovered ? 'border-gold shadow-gold' : 'border-gold/35'
                )}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-burgundy-deep/92 via-burgundy-deep/45 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="text-[9px] uppercase tracking-[0.18em] text-gold-light">
                    {card.category}
                  </p>
                  <p className="font-serif text-sm sm:text-base font-semibold text-ivory truncate">
                    {card.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls & Catalogue Link */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-4 px-4">
        <div className="inline-flex items-center gap-2">
          <button
            type="button"
            onClick={() => nudgeArc(1)}
            aria-label="Previous lookbook item"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 bg-burgundy-deep/70 text-gold-light hover:bg-gold hover:text-burgundy-deep transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="inline-flex items-center gap-2 px-2 text-[11px] uppercase tracking-[0.2em] text-rose-soft/85">
            <MoveHorizontal className="h-4 w-4 text-gold-light" />
            <span>Drag or Swipe</span>
          </span>
          <button
            type="button"
            onClick={() => nudgeArc(-1)}
            aria-label="Next lookbook item"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 bg-burgundy-deep/70 text-gold-light hover:bg-gold hover:text-burgundy-deep transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <Link
          to="/collections"
          className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light hover:bg-gold hover:text-burgundy-deep transition-colors"
        >
          <span>View Full Catalogue</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Lightbox Preview */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-burgundy-deep/95 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
              className="absolute right-5 top-5 rounded-full border border-gold/40 p-2 text-ivory hover:bg-gold hover:text-burgundy-deep"
            >
              <X className="h-5 w-5" />
            </button>
            <div onClick={(e) => e.stopPropagation()} className="max-w-xl w-full space-y-3">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                className="max-h-[78vh] w-full rounded-editorial border border-gold/40 object-contain bg-charcoal"
              />
              <div className="text-center text-ivory">
                <p className="text-[11px] uppercase tracking-[0.2em] text-gold-light">
                  {lightboxItem.category}
                </p>
                <p className="font-serif text-2xl">{lightboxItem.label}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
