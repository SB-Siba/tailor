import { useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MEDIA_GROUPS, type MediaAsset } from '@/config/media';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ScrollTextReveal } from '@/components/animations/ScrollTextReveal';
import { AnimatedDecorativeLine } from '@/components/animations/AnimatedDecorativeLine';
import { ImageHoverOverlay } from '@/components/animations/ImageHoverOverlay';
import { cn } from '@/utils/cn';

export function VerticalImageColumns() {
  const reducedMotion = useReducedMotion();
  const [lightboxItem, setLightboxItem] = useState<MediaAsset | null>(null);
  const all = MEDIA_GROUPS.editorialGalleryImages;

  const col1 = [all[0], all[3], all[6], all[9]];
  const col2 = [all[1], all[4], all[7], all[10]];
  const col3 = [all[2], all[5], all[8], all[11]];

  const renderColumn = (
    items: MediaAsset[],
    direction: 'down' | 'up',
    hideOnMobile = false
  ) => (
    <div
      className={cn(
        'relative h-[520px] sm:h-[620px] overflow-hidden',
        hideOnMobile && 'hidden md:block'
      )}
    >
      <div
        className={cn(
          'flex flex-col gap-4 will-change-transform hover:[animation-play-state:paused]',
          !reducedMotion &&
            (direction === 'down' ? 'animate-column-down' : 'animate-column-up')
        )}
      >
        {(reducedMotion ? items : [...items, ...items]).map((item, idx) => {
          const isSquare = idx % 3 === 1;
          return (
            <div
              key={`${item.src}-${idx}`}
              className="overflow-hidden rounded-editorial shadow-editorial"
            >
              <ImageHoverOverlay
                onExpand={() => setLightboxItem(item)}
                ariaLabel={`Expand ${item.label}`}
                caption={item.label}
                tone="burgundy"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className={cn(
                    'w-full object-cover object-top',
                    isSquare ? 'aspect-square' : 'aspect-[3/4]'
                  )}
                />
              </ImageHoverOverlay>
            </div>
          );
        })}
      </div>

      {/* Soft top & bottom gradient fade — no hard borders */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-ivory to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ivory-warm to-transparent z-10"
      />
    </div>
  );

  return (
    <section
      aria-label="Three-column fashion editorial flow"
      className="py-16 sm:py-24 bg-gradient-to-b from-ivory via-ivory-warm/75 to-ivory overflow-hidden"
    >
      <style>{`
        @keyframes colScrollUp {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(0, -50%, 0); }
        }
        @keyframes colScrollDown {
          0% { transform: translate3d(0, -50%, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .animate-column-up {
          animation: colScrollUp 32s linear infinite;
        }
        .animate-column-down {
          animation: colScrollDown 34s linear infinite;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-wine">
            Editorial Showcase
          </p>
          <ScrollTextReveal
            as="h2"
            text="An Expression of Style"
            mode="words"
            className="font-serif text-3xl sm:text-5xl font-semibold text-burgundy"
          />
          <AnimatedDecorativeLine direction="horizontal-center" className="mx-auto" />
          <p className="text-sm text-charcoal-soft">
            Explore the details, silhouettes and creations that make every design unique.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {renderColumn(col1, 'down')}
          {renderColumn(col2, 'up')}
          {renderColumn(col3, 'down', true)}
        </div>
      </div>

      {/* Lightbox */}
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
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-xl w-full space-y-3"
            >
              <img
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                className="max-h-[78vh] w-full rounded-editorial object-contain bg-charcoal shadow-editorial"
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
