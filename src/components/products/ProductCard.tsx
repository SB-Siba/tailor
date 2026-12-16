import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ProductItem } from '@/data/products';
import { AnimatedImageReveal, type RevealDirection } from '@/components/animations/AnimatedImageReveal';
import { ImageHoverOverlay } from '@/components/animations/ImageHoverOverlay';
import { WhatsAppButton } from '@/components/buttons/WhatsAppButton';
import { buildProductWhatsAppMessage } from '@/config/whatsapp';

interface ProductCardProps {
  product: ProductItem;
  revealDirection?: RevealDirection;
}

export function ProductCard({
  product,
  revealDirection = 'bottom-to-top',
}: ProductCardProps) {
  const primaryMedia = product.media[0];
  const productPath = `/collections/${product.slug}`;
  const fullUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${productPath}` : productPath;

  return (
    <article className="group flex flex-col overflow-hidden rounded-editorial border border-gold/30 bg-ivory-pure shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial">
      <Link to={productPath} className="block relative">
        <ImageHoverOverlay caption="View Details" tone="charcoal">
          <AnimatedImageReveal
            src={primaryMedia.src}
            alt={primaryMedia.alt}
            revealDirection={revealDirection}
            overlayColour="burgundy"
            aspectClass="aspect-[3/4]"
            objectPosition="center top"
          />
        </ImageHoverOverlay>
        <span className="pointer-events-none absolute left-3 top-3 z-30 rounded-full border border-gold/40 bg-ivory/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-burgundy backdrop-blur-sm">
          {product.categoryName}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <Link to={productPath} className="group-hover:text-wine transition-colors">
              <h3 className="font-serif text-xl font-semibold leading-snug text-burgundy">
                {product.name}
              </h3>
            </Link>
            <Link
              to={productPath}
              aria-label={`View ${product.name}`}
              className="mt-1 shrink-0 text-gold-dark hover:text-burgundy transition-colors"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <p className="text-xs leading-relaxed text-charcoal-soft line-clamp-2">
            {product.shortDescription}
          </p>

          <p className="text-[11px] font-medium text-wine">
            Fabric: <span className="text-charcoal">{product.fabric}</span>
          </p>

          {product.availableColours.length > 0 && (
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[10px] uppercase tracking-[0.15em] text-charcoal-muted">
                Colours:
              </span>
              <div className="flex items-center gap-1.5">
                {product.availableColours.map((colour) => (
                  <span
                    key={colour.name}
                    title={colour.name}
                    className="h-3.5 w-3.5 rounded-full border border-gold/60"
                    style={{ backgroundColor: colour.hex }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="pt-2 border-t border-gold/20 flex items-center gap-2">
          <WhatsAppButton
            label="Enquire on WhatsApp"
            size="sm"
            variant="whatsapp"
            message={buildProductWhatsAppMessage(product.name, fullUrl)}
            className="flex-1"
          />
          <Link
            to={productPath}
            className="rounded-editorial border border-gold/45 px-3 py-2 text-xs font-medium text-burgundy hover:bg-burgundy/5 transition-colors"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
