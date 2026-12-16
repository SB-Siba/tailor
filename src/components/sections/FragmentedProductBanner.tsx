import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { MEDIA_MANIFEST } from '@/config/media';
import { ScrollTextReveal } from '@/components/animations/ScrollTextReveal';
import { AnimatedDecorativeLine } from '@/components/animations/AnimatedDecorativeLine';
import { cn } from '@/utils/cn';

interface FragmentSpec {
  clipPath: string;
  offsetX: number;
  offsetY: number;
  rotate: number;
}

/**
 * 6 interlocking clip-path polygons covering 100% of the 3x2 grid with zero seams
 * when assembled at translate(0,0).
 */
const FRAGMENTS: FragmentSpec[] = [
  { clipPath: 'polygon(0% 0%, 34% 0%, 34% 51%, 0% 51%)', offsetX: -18, offsetY: -16, rotate: -1.5 },
  { clipPath: 'polygon(33% 0%, 67% 0%, 67% 51%, 33% 51%)', offsetX: 6, offsetY: -22, rotate: 1.2 },
  { clipPath: 'polygon(66% 0%, 100% 0%, 100% 51%, 66% 51%)', offsetX: 20, offsetY: -12, rotate: 1.8 },
  { clipPath: 'polygon(0% 50%, 34% 50%, 34% 100%, 0% 100%)', offsetX: -20, offsetY: 14, rotate: 1.4 },
  { clipPath: 'polygon(33% 50%, 67% 50%, 67% 100%, 33% 100%)', offsetX: -4, offsetY: 22, rotate: -1.2 },
  { clipPath: 'polygon(66% 50%, 100% 50%, 100% 100%, 66% 100%)', offsetX: 18, offsetY: 16, rotate: -1.6 },
];

export function FragmentedProductBanner() {
  const [assembled, setAssembled] = useState(false);

  return (
    <section
      aria-label="Fragmented product reveal banner"
      className="py-16 sm:py-24 bg-atelier-silk text-ivory overflow-hidden"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Fragmented Composition */}
        <div className="lg:col-span-7">
          <div
            role="button"
            tabIndex={0}
            aria-pressed={assembled}
            aria-label="Hover or tap to assemble the bespoke couture photograph"
            onMouseEnter={() => setAssembled(true)}
            onMouseLeave={() => setAssembled(false)}
            onFocus={() => setAssembled(true)}
            onBlur={() => setAssembled(false)}
            onClick={() => setAssembled((prev) => !prev)}
            className="relative aspect-[16/10] w-full cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {FRAGMENTS.map((frag, idx) => (
              <div
                key={idx}
                style={{
                  clipPath: frag.clipPath,
                  transform: assembled
                    ? 'translate3d(0px, 0px, 0px) rotate(0deg)'
                    : `translate3d(${frag.offsetX}px, ${frag.offsetY}px, 0px) rotate(${frag.rotate}deg)`,
                  transition: 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="absolute inset-0 will-change-transform"
              >
                <img
                  src={MEDIA_MANIFEST.coutureFlatlay.src}
                  alt={MEDIA_MANIFEST.coutureFlatlay.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}

            {/* Subtle prompt badge when fragmented */}
            <div
              className={cn(
                'pointer-events-none absolute bottom-4 right-4 z-20 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-burgundy-deep/85 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-gold-light backdrop-blur-sm transition-opacity duration-300',
                assembled ? 'opacity-0' : 'opacity-100'
              )}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Hover to Reconstruct</span>
              <span className="sm:hidden">Tap to Reconstruct</span>
            </div>
          </div>
        </div>

        {/* Editorial Copy & CTA */}
        <div className="lg:col-span-5 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-light">
            Bespoke Precision
          </p>
          <ScrollTextReveal
            as="h2"
            text="Every Detail. One Beautiful Creation."
            mode="words"
            className="font-serif text-3xl sm:text-5xl font-semibold leading-tight text-ivory"
          />
          <AnimatedDecorativeLine direction="horizontal" />
          <p className="text-sm sm:text-base leading-relaxed text-ivory-warm/85">
            Discover the artistry behind every thoughtfully designed piece—where individual seams,
            embroidery motifs, and tailored proportions come together as one.
          </p>
          <div className="pt-2">
            <Link
              to="/collections"
              className="btn-gold-sheen inline-flex items-center gap-2 rounded-editorial bg-gold px-6 py-3.5 text-sm font-semibold text-burgundy-deep shadow-gold hover:bg-gold-light transition-all"
            >
              <span>Explore the Collection</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
