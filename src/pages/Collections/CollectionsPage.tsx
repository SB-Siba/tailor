import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { COLLECTION_CATEGORIES } from '@/data/categories';
import { PRODUCTS } from '@/data/products';
import { SectionHeading } from '@/components/common/SectionHeading';
import { CustomSelect } from '@/components/common/CustomSelect';
import { ProductCard } from '@/components/products/ProductCard';
import { WhatsAppButton } from '@/components/buttons/WhatsAppButton';
import { buildCustomOrderWhatsAppMessage } from '@/config/whatsapp';
import { usePageMeta } from '@/hooks/usePageMeta';
import { cn } from '@/utils/cn';

type SortOption = 'featured' | 'name-asc' | 'name-desc';

export function CollectionsPage() {
  usePageMeta({
    title: 'Collections | SP Collections — Designer Blouses, Sarees & Custom Outfits',
    description:
      'Browse SP Collections: Designer Blouses, Traditional Blouses, Bridal Blouses, Odisha Saree Collections, Kurtis, and Custom Outfits.',
    canonicalPath: '/collections',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const setCategory = (slug: string) => {
    if (slug === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', slug);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.categorySlug === activeCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'name-asc') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'name-desc') return [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <div className="bg-ivory min-h-screen">
      {/* Header Banner */}
      <section className="bg-atelier-silk text-ivory pt-28 pb-14 sm:pt-32 sm:pb-20 border-b border-gold/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="dark"
            eyebrow="Curated Catalogue"
            scriptAccent="Timeless Silhouettes"
            title="SP Collections"
            description="Every creation is tailored to your measurements and fabric preferences. Explore our configurable collections and enquire directly on WhatsApp."
          />
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by design, fabric, or category..."
              aria-label="Search collections"
              className="w-full rounded-editorial border border-gold/40 bg-ivory-pure py-2.5 pl-10 pr-4 text-sm text-charcoal placeholder:text-charcoal-muted focus:border-burgundy focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <SlidersHorizontal className="h-4 w-4 text-wine shrink-0" />
            <span className="text-xs uppercase tracking-[0.16em] text-charcoal-soft shrink-0">
              Sort:
            </span>
            <CustomSelect
              id="sort-select"
              label="Sort collections"
              value={sortBy}
              onChange={(val) => setSortBy(val as SortOption)}
              options={[
                { value: 'featured', label: 'Featured First' },
                { value: 'name-asc', label: 'Name (A–Z)' },
                { value: 'name-desc', label: 'Name (Z–A)' },
              ]}
              className="w-44"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={cn(
              'rounded-full px-4 py-1.5 text-xs font-medium transition-all',
              activeCategory === 'all'
                ? 'bg-burgundy text-ivory shadow-sm'
                : 'border border-gold/40 bg-ivory-pure text-charcoal-soft hover:border-burgundy'
            )}
          >
            All Collections
          </button>
          {COLLECTION_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.slug)}
              className={cn(
                'rounded-full px-4 py-1.5 text-xs font-medium transition-all',
                activeCategory === cat.slug
                  ? 'bg-burgundy text-ivory shadow-sm'
                  : 'border border-gold/40 bg-ivory-pure text-charcoal-soft hover:border-burgundy'
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-editorial border border-gold/35 bg-ivory-pure p-10 text-center space-y-4">
            <h3 className="font-serif text-2xl font-semibold text-burgundy">
              Custom Creations Available in This Category
            </h3>
            <p className="mx-auto max-w-lg text-xs sm:text-sm text-charcoal-soft">
              No pre-listed items matched your current filter, or this category is crafted purely
              to custom order. Message us on WhatsApp with your fabric or reference design.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setSearchQuery('');
                }}
                className="rounded-editorial border border-burgundy/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy hover:bg-burgundy/5"
              >
                Reset Filters
              </button>
              <WhatsAppButton
                label="Request Custom Design on WhatsApp"
                message={buildCustomOrderWhatsAppMessage()}
              />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
