import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '@/data/gallery';
import { SectionHeading } from '@/components/common/SectionHeading';
import { AnimatedImageReveal, type RevealDirection } from '@/components/animations/AnimatedImageReveal';
import { ImageHoverOverlay } from '@/components/animations/ImageHoverOverlay';
import { usePageMeta } from '@/hooks/usePageMeta';
import { cn } from '@/utils/cn';

const REVEAL_DIRECTIONS: RevealDirection[] = [
  'bottom-to-top',
  'left-to-right',
  'diagonal-bl-tr',
  'right-to-left',
  'top-to-bottom',
  'diagonal-tr-bl',
  'diagonal-tl-br',
  'diagonal-br-tl',
];

export function GalleryPage() {
  usePageMeta({
    title: 'Atelier Gallery | SP Collections — Blouses, Embroidery & Studio',
    description:
      'Explore SP Collections photography: designer blouses, contemporary outfits, bridal designs, embroidery, and studio craftsmanship.',
    canonicalPath: '/gallery',
  });

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const filteredItems = useMemo(
    () =>
      activeCategory === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="bg-ivory min-h-screen">
      <section className="bg-atelier-silk text-ivory pt-28 pb-14 sm:pt-32 sm:pb-20 border-b border-gold/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="dark"
            eyebrow="Visual Archive"
            scriptAccent="Craft in Focus"
            title="Atelier Gallery"
            description="Designer blouses, bridal detailing, curated fabrics, embroidery, stitching work, and finished creations."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-wrap justify-center gap-2">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={cn(
                'rounded-full px-4 py-1.5 text-xs font-medium transition-all',
                activeCategory === cat
                  ? 'bg-burgundy text-ivory shadow-sm'
                  : 'border border-gold/40 bg-ivory-pure text-charcoal-soft hover:border-burgundy'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 space-y-5">
          {filteredItems.map((item, idx) => {
            const aspectMap = {
              portrait: 'aspect-[3/4]',
              landscape: 'aspect-[4/3]',
              square: 'aspect-square',
            };
            return (
              <div
                key={item.id}
                className="break-inside-avoid overflow-hidden rounded-editorial border border-gold/30 bg-ivory-pure shadow-sm transition-shadow hover:shadow-editorial"
              >
                <ImageHoverOverlay
                  onExpand={() => setLightboxIndex(idx)}
                  ariaLabel={`Expand ${item.title}`}
                  caption={item.category}
                  tone="charcoal"
                >
                  <AnimatedImageReveal
                    src={item.src}
                    alt={item.title}
                    revealDirection={REVEAL_DIRECTIONS[idx % REVEAL_DIRECTIONS.length]}
                    overlayColour={idx % 2 === 0 ? 'burgundy' : 'wine'}
                    aspectClass={aspectMap[item.aspect]}
                    objectPosition="center top"
                  />
                </ImageHoverOverlay>
                <div className="p-4 space-y-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-wine">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-burgundy">
                    {item.title}
                  </h3>
                  <p className="text-xs text-charcoal-soft">{item.fabricNote}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-burgundy-deep/95 p-4 backdrop-blur-md"
            onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const diff = e.changedTouches[0].clientX - touchStartX;
              if (Math.abs(diff) > 45) {
                setLightboxIndex(
                  diff < 0
                    ? (lightboxIndex + 1) % filteredItems.length
                    : (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                );
              }
              setTouchStartX(null);
            }}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 rounded-full border border-gold/40 p-2 text-ivory hover:bg-gold hover:text-burgundy-deep transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                )
              }
              aria-label="Previous image"
              className="hidden sm:inline-flex absolute left-5 rounded-full border border-gold/40 p-3 text-ivory hover:bg-gold hover:text-burgundy-deep transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="w-full max-w-2xl space-y-4">
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="max-h-[75vh] w-full rounded-editorial border border-gold/40 object-contain bg-charcoal"
              />
              <div className="flex items-center justify-between text-ivory">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold-light">
                    {activeItem.category} · {activeItem.fabricNote}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold">{activeItem.title}</h3>
                </div>
                <span className="text-xs text-rose-soft">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
              aria-label="Next image"
              className="hidden sm:inline-flex absolute right-5 rounded-full border border-gold/40 p-3 text-ivory hover:bg-gold hover:text-burgundy-deep transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
