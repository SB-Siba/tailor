import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MoveHorizontal } from 'lucide-react';
import { MEDIA_GROUPS } from '@/config/media';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ScrollTextReveal } from '@/components/animations/ScrollTextReveal';
import { AnimatedDecorativeLine } from '@/components/animations/AnimatedDecorativeLine';
import { cn } from '@/utils/cn';

const TOTAL_CARDS = 20;

export function SpiralTrailCarousel() {
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastXRef = useRef(0);
  const hoveredIdxRef = useRef<number | null>(null);
  const [renderTick, setRenderTick] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

  // Build 20-card sequence cycling cleanly through our 13 distinct photographs
  const cards = useMemo(() => {
    const srcList = MEDIA_GROUPS.carouselImages;
    return Array.from({ length: TOTAL_CARDS }, (_, i) => {
      const item = srcList[i % srcList.length];
      return {
        id: `spiral-${i}`,
        ...item,
      };
    });
  }, []);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Calm, self-paced 60fps animation loop with drag inertia & hover pause (not scroll-driven)
  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const tick = () => {
      if (!isDraggingRef.current && hoveredIdxRef.current === null) {
        progressRef.current += 0.00045 + velocityRef.current;
        velocityRef.current *= 0.92;
      } else if (!isDraggingRef.current) {
        velocityRef.current *= 0.85;
      }
      setRenderTick((t) => (t + 1) % 100000);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const isMobile = viewportWidth < 640;
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024;
  const radiusX = isMobile ? Math.min(115, viewportWidth * 0.28) : isTablet ? 210 : 320;
  const radiusY = isMobile ? 55 : isTablet ? 85 : 110;
  const cardW = isMobile ? 116 : isTablet ? 152 : 182;
  const cardH = isMobile ? 158 : isTablet ? 208 : 248;

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    lastXRef.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    progressRef.current -= dx * 0.0022;
    velocityRef.current = -dx * 0.00045;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  // Reduced-motion static fanned composition
  if (reducedMotion) {
    return (
      <section className="py-16 sm:py-24 bg-burgundy-deep text-ivory overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-light">
              The Collection in Motion
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold">Spiral of Style</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {cards.slice(0, 10).map((c) => (
              <div key={c.id} className="overflow-hidden rounded-editorial border border-gold/30">
                <img src={c.src} alt={c.alt} className="aspect-[3/4] w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Spiral of Style 3D fashion carousel"
      className="relative py-16 sm:py-24 bg-atelier-silk text-ivory overflow-hidden border-y border-gold/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
          The Collection in Motion
        </p>
        <ScrollTextReveal
          as="h2"
          text="Spiral of Style"
          mode="words"
          className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-ivory"
        />
        <AnimatedDecorativeLine direction="horizontal-center" className="mx-auto" />
        <p className="mx-auto max-w-xl text-xs sm:text-sm text-ivory-warm/80">
          Drag horizontally or hover any frame to pause and explore our bespoke blouses, bridal
          couture, and contemporary silhouettes.
        </p>
      </div>

      {/* 3D Perspective Spiral Stage — centered across all viewports */}
      <div
        ref={stageRef}
        data-tick={renderTick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative mx-auto mt-8 h-[390px] sm:h-[480px] lg:h-[550px] w-full max-w-7xl overflow-hidden cursor-grab active:cursor-grabbing select-none touch-pan-y"
        style={{
          perspective: isMobile ? '750px' : '1150px',
          perspectiveOrigin: '50% 50%',
        }}
      >
        <div
          className="relative h-full w-full"
          style={{ transformStyle: 'preserve-3d', transformOrigin: '50% 50%' }}
        >
          {cards.map((card, i) => {
            // Normalized position t in [0, 1) along the spiral loop
            const raw = (i / TOTAL_CARDS + progressRef.current) % 1;
            const t = raw < 0 ? raw + 1 : raw;

            // Symmetrical 2-turn spiral coiling around exact center (0, 0)
            const angle = t * Math.PI * 4.0;
            const x = Math.sin(angle) * radiusX * (0.35 + t * 0.65);
            const y = -Math.cos(angle) * radiusY * (0.4 + t * 0.6);
            const z = -820 + t * 1020;
            const rotateY = Math.sin(angle) * 26;
            const rotateZ = Math.cos(angle) * 5;
            const baseScale = 0.44 + t * 0.68;
            const isHovered = hoveredIdx === i;
            const opacity = t < 0.08 ? t / 0.08 : t > 0.92 ? (1 - t) / 0.08 : 1;

            return (
              <div
                key={card.id}
                onMouseEnter={() => {
                  hoveredIdxRef.current = i;
                  setHoveredIdx(i);
                }}
                onMouseLeave={() => {
                  hoveredIdxRef.current = null;
                  setHoveredIdx(null);
                }}
                style={{
                  width: `${cardW}px`,
                  height: `${cardH}px`,
                  left: '50%',
                  top: '50%',
                  opacity,
                  zIndex: isHovered ? 999 : Math.round(t * 100),
                  transform: `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${(y + (isHovered ? -14 : 0)).toFixed(1)}px), ${z.toFixed(1)}px) rotateY(${isHovered ? 0 : rotateY.toFixed(1)}deg) rotateZ(${isHovered ? 0 : rotateZ.toFixed(1)}deg) scale(${(baseScale * (isHovered ? 1.14 : 1)).toFixed(3)})`,
                  transition: isHovered
                    ? 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
                    : 'none',
                }}
                className={cn(
                  'group absolute overflow-hidden rounded-editorial border bg-burgundy-deep shadow-editorial will-change-transform',
                  isHovered ? 'border-gold shadow-gold' : 'border-gold/40'
                )}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-burgundy-deep/90 via-burgundy-deep/40 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="text-[9px] uppercase tracking-[0.18em] text-gold-light">
                    {card.category}
                  </p>
                  <p className="font-serif text-sm font-semibold text-ivory truncate">
                    {card.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-rose-soft/85">
          <MoveHorizontal className="h-4 w-4 text-gold-light" />
          <span>Drag to Explore</span>
        </span>
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light hover:bg-gold hover:text-burgundy-deep transition-colors"
        >
          <span>View Full Catalogue</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
