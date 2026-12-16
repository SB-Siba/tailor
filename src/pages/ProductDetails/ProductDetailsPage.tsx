import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Check } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { EditorialMediaFrame } from '@/components/common/EditorialMediaFrame';
import { WhatsAppButton } from '@/components/buttons/WhatsAppButton';
import { ProductCard } from '@/components/products/ProductCard';
import { buildProductWhatsAppMessage } from '@/config/whatsapp';
import { SITE_CONFIG } from '@/config/site';
import { usePageMeta } from '@/hooks/usePageMeta';
import { cn } from '@/utils/cn';

export function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const [selectedMediaIdx, setSelectedMediaIdx] = useState(0);

  const productUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `${SITE_CONFIG.siteUrl}/collections/${slug ?? ''}`;

  usePageMeta({
    title: product ? `${product.name} | SP Collections` : 'Creation Not Found | SP Collections',
    description: product?.shortDescription || SITE_CONFIG.description,
    canonicalPath: product ? `/collections/${product.slug}` : '/collections',
    jsonLd: product
      ? {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.fullDescription,
          category: product.categoryName,
          brand: { '@type': 'Brand', name: SITE_CONFIG.brandName },
          material: product.fabric,
        }
      : null,
  });

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center space-y-5">
        <h1 className="font-serif text-4xl font-semibold text-burgundy">Creation Not Found</h1>
        <p className="text-sm text-charcoal-soft">
          The requested item could not be found. Browse our full collections or message us on
          WhatsApp for a custom design.
        </p>
        <Link
          to="/collections"
          className="inline-block rounded-editorial bg-burgundy px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ivory"
        >
          Back to Collections
        </Link>
      </div>
    );
  }

  const activeMedia = product.media[selectedMediaIdx] || product.media[0];
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="bg-ivory min-h-screen pt-24 pb-12 sm:pt-28 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-charcoal-muted">
          <Link to="/" className="hover:text-burgundy">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/collections" className="hover:text-burgundy">
            Collections
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-burgundy font-medium truncate">{product.name}</span>
        </nav>

        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <EditorialMediaFrame
              src={activeMedia.src}
              alt={activeMedia.alt}
              label={product.name}
              sublabel={activeMedia.caption}
              swatchColor={product.availableColours[0]?.hex || '#681F3C'}
              isPlaceholder={activeMedia.isPlaceholder}
              aspectClass="aspect-[4/5]"
              priority
            />

            {product.media.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.media.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMediaIdx(idx)}
                    className={cn(
                      'overflow-hidden rounded-editorial border-2 transition-all',
                      selectedMediaIdx === idx
                        ? 'border-burgundy shadow-sm'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    )}
                  >
                    <EditorialMediaFrame
                      src={m.src}
                      alt={m.alt}
                      label={m.caption}
                      swatchColor={product.availableColours[0]?.hex || '#681F3C'}
                      isPlaceholder={m.isPlaceholder}
                      aspectClass="aspect-square"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-wine">
                {product.categoryName}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-burgundy leading-tight">
                {product.name}
              </h1>
              <div className="gold-hairline w-24" />
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-charcoal-soft">
              {product.fullDescription}
            </p>

            {/* Fabric & Craft */}
            <div className="rounded-editorial border border-gold/30 bg-ivory-pure p-5 space-y-2.5 text-sm">
              <div className="flex justify-between gap-4 border-b border-gold/15 pb-2">
                <span className="text-charcoal-muted">Fabric</span>
                <span className="font-medium text-burgundy text-right">{product.fabric}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-charcoal-muted">Craft &amp; Weave</span>
                <span className="font-medium text-burgundy text-right">{product.weaveOrCraft}</span>
              </div>
            </div>

            {/* Available Colours */}
            {product.availableColours.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-burgundy">
                  Available Colour Palette
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.availableColours.map((c) => (
                    <div
                      key={c.name}
                      className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-ivory-pure px-3 py-1.5 text-xs text-charcoal"
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-gold/60"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Design Details */}
            <div className="space-y-2.5">
              <h2 className="font-serif text-xl font-semibold text-burgundy">Design Details</h2>
              <ul className="space-y-2 text-xs sm:text-sm text-charcoal-soft">
                {product.designDetails.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customisation Information */}
            <div className="space-y-2.5">
              <h2 className="font-serif text-xl font-semibold text-burgundy">
                Customisation Options
              </h2>
              <ul className="space-y-1.5 text-xs sm:text-sm text-charcoal-soft">
                {product.customisationOptions.map((opt) => (
                  <li key={opt} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-wine shrink-0" />
                    <span>{opt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Primary WhatsApp CTA */}
            <div className="pt-3 space-y-3">
              <WhatsAppButton
                size="lg"
                variant="primary"
                label="Enquire on WhatsApp"
                message={buildProductWhatsAppMessage(product.name, productUrl)}
                className="w-full"
              />
              <p className="text-[11px] text-center text-charcoal-muted">
                No online checkout — discuss fabric, customisations, and quotation directly with our
                atelier.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="pt-8 border-t border-gold/25 space-y-8">
            <h2 className="font-serif text-3xl font-semibold text-burgundy">
              You May Also Admire
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
