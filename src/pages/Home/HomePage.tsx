import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  ChevronDown,
  Instagram,
  Ruler,
  Scissors,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  Palette,
} from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { GeometricImage, type GeometricShape } from '@/components/common/GeometricImage';
import { AnimatedImageReveal, type RevealDirection } from '@/components/animations/AnimatedImageReveal';
import { ImageHoverOverlay } from '@/components/animations/ImageHoverOverlay';
import { ScrollTextReveal } from '@/components/animations/ScrollTextReveal';
import { AnimatedDecorativeLine } from '@/components/animations/AnimatedDecorativeLine';
import { WhatsAppButton } from '@/components/buttons/WhatsAppButton';
import { ProductCard } from '@/components/products/ProductCard';
import { HowItWorksSequentialSection } from '@/components/sections/HowItWorksSequentialSection';
import { SpiralTrailCarousel } from '@/components/sections/SpiralTrailCarousel';
import { VerticalImageColumns } from '@/components/sections/VerticalImageColumns';
import { FragmentedProductBanner } from '@/components/sections/FragmentedProductBanner';
import { MEDIA_MANIFEST } from '@/config/media';
import { COLLECTION_CATEGORIES } from '@/data/categories';
import { PRODUCTS } from '@/data/products';
import { GALLERY_ITEMS } from '@/data/gallery';
import { FAQS } from '@/data/faq';
import { TESTIMONIALS } from '@/data/testimonials';
import { SITE_CONFIG } from '@/config/site';
import { buildCustomOrderWhatsAppMessage } from '@/config/whatsapp';
import { usePageMeta } from '@/hooks/usePageMeta';
import { cn } from '@/utils/cn';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const COLLECTION_SHAPES: GeometricShape[] = [
  'editorial-polygon',
  'rounded-asymmetric',
  'hexagon',
  'diamond',
  'slanted-polygon',
  'parallelogram',
  'rectangle',
];

const COLLECTION_REVEALS: RevealDirection[] = [
  'left-to-right',
  'bottom-to-top',
  'diagonal-bl-tr',
  'right-to-left',
  'diagonal-tl-br',
  'top-to-bottom',
  'diagonal-br-tl',
];

const PRODUCT_REVEALS: RevealDirection[] = [
  'bottom-to-top',
  'left-to-right',
  'diagonal-bl-tr',
  'right-to-left',
  'diagonal-tr-bl',
  'top-to-bottom',
];

const CONTEMPORARY_STYLES = [
  { title: 'Modern Ethnic Wear', desc: 'Clean tailored drapes with contemporary structure.' },
  { title: 'Designer Blouse Combinations', desc: 'Sculpted necklines paired with contrast silk weaves.' },
  { title: 'Contemporary Saree Styling', desc: 'Balanced blouse silhouettes that elevate modern drapes.' },
  { title: 'Festive Designer Outfits', desc: 'Luminous colours and fluid kalis for celebrations.' },
  { title: 'Bridal & Occasion Wear', desc: 'Hand-guided detailing crafted for milestone moments.' },
  { title: 'Fusion Fashion & Custom Creations', desc: 'Indo-western co-ords and bespoke studio designs.' },
];

const WHY_CHOOSE_POINTS = [
  {
    icon: HeartHandshake,
    title: 'Personalised Design Discussions',
    desc: 'One-on-one guidance on necklines, sleeves, and silhouettes that flatter your frame.',
  },
  {
    icon: Ruler,
    title: 'Attention to Measurements',
    desc: 'Individual pattern drafting for balanced shoulder grip, comfort, and posture.',
  },
  {
    icon: Palette,
    title: 'Thoughtful Design Selection',
    desc: 'Coordinated linings, piping, and border placement tailored to your chosen fabric.',
  },
  {
    icon: Scissors,
    title: 'Quality-Conscious Stitching',
    desc: 'Steady machine tension and clean inner seam allowances built for lasting wear.',
  },
  {
    icon: ShieldCheck,
    title: 'Detailed Finishing',
    desc: 'Hand-trimmed threads, neatly secured hooks, buttons, and final pressing.',
  },
  {
    icon: Sparkles,
    title: 'Contemporary & Traditional Inspiration',
    desc: 'Bridging timeless Indian craft with modern designer aesthetics.',
  },
];

export function HomePage() {
  usePageMeta({
    title: 'SP Collections | Luxury Custom Tailoring & Designer Fashion',
    description:
      'Where Every Stitch Becomes a Statement. Discover custom tailoring, designer blouses, bridal couture, and contemporary Indian fashion at SP Collections.',
    canonicalPath: '/',
  });

  const pageRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0]?.id ?? null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      const mm = gsap.matchMedia();

      gsap.from('.hero-entrance', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      mm.add('(min-width: 768px)', () => {
        // Parallax C: Craftsmanship Layered Image
        gsap.to('.parallax-craft-layer', {
          y: -38,
          ease: 'none',
          scrollTrigger: {
            trigger: '.parallax-craft-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        // Parallax D: Final Collection Clip-Path Reveal
        gsap.fromTo(
          '.parallax-reveal-mask',
          { clipPath: 'inset(14% 10% 14% 10%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: '.parallax-reveal-section',
              start: 'top 80%',
              end: 'center center',
              scrub: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.stagger-grid').forEach((grid) => {
        const items = grid.querySelectorAll('.stagger-item');
        if (!items.length) return;
        gsap.from(items, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 92%',
            once: true,
          },
        });
      });

      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300);

      return () => {
        window.clearTimeout(refreshTimer);
        mm.revert();
      };
    },
    { scope: pageRef }
  );

  const featuredCategories = COLLECTION_CATEGORIES.filter((c) => c.featuredOnHome);
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured);

  return (
    <div ref={pageRef} className="overflow-x-clip">
      {/* SECTION 2: CINEMATIC HERO (PARALLAX A — FIXED BACKGROUND + LEFT BLACK TO RIGHT IMAGE) */}
      <section className="hero-section relative min-h-[100svh] flex items-center bg-[#090608] text-ivory overflow-hidden pt-20 pb-24 sm:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: 'inset(0)' }}
        >
          <div className="fixed inset-0 bg-[#090608]">
            <div className="hidden md:block absolute inset-y-0 right-0 left-[32%]">
              <img
                src={MEDIA_MANIFEST.heroTailorStudio.src}
                alt={MEDIA_MANIFEST.heroTailorStudio.alt}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-[28%_center]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, #090608 0%, rgba(9,6,8,0.88) 12%, rgba(9,6,8,0.35) 26%, rgba(9,6,8,0) 42%)',
                }}
              />
            </div>

            <div className="md:hidden absolute inset-0">
              <img
                src={MEDIA_MANIFEST.heroTailorStudio.src}
                alt={MEDIA_MANIFEST.heroTailorStudio.alt}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-[35%_top]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(9,6,8,0.25) 0%, rgba(9,6,8,0.72) 50%, #090608 88%)',
                }}
              />
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="max-w-lg lg:max-w-xl space-y-6">
            <p className="hero-entrance text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
              Contemporary Indian Fashion &amp; Custom Tailoring
            </p>

            <ScrollTextReveal
              as="h1"
              text="Where Every Stitch Becomes a Statement."
              mode="chars"
              immediate
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] text-ivory"
            />

            <AnimatedDecorativeLine direction="horizontal" immediate delay={0.25} />

            <p className="hero-entrance text-sm sm:text-base leading-relaxed text-ivory-warm/90 max-w-xl">
              Discover beautifully crafted designs, personalised tailoring and timeless fashion.
              From choosing your fabric to the final finishing, every creation is made with care,
              precision and passion.
            </p>

            <div className="hero-entrance flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/collections"
                className="btn-gold-sheen inline-flex items-center gap-2 rounded-editorial bg-gold px-6 py-3.5 text-sm font-semibold tracking-wide text-burgundy-deep shadow-gold transition-all hover:bg-gold-light hover:-translate-y-0.5"
              >
                <span>Explore Collections</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <WhatsAppButton
                label="Custom Tailoring Enquiry"
                variant="whatsapp"
                size="lg"
                message={buildCustomOrderWhatsAppMessage()}
              />
            </div>
          </div>
        </div>

        <a
          href="#brand-intro"
          className="hero-entrance absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-center text-[10px] sm:text-xs uppercase tracking-[0.24em] text-rose-soft hover:text-gold-light transition-colors whitespace-nowrap"
        >
          <span>Scroll to Explore the Atelier</span>
          <span className="animate-thread-pulse flex flex-col items-center">
            <span className="block h-5 w-[1px] bg-gradient-to-b from-gold to-transparent" />
            <ChevronDown className="h-4 w-4 text-gold-light -mt-1" />
          </span>
        </a>
      </section>

      {/* SECTION 3: BRAND INTRODUCTION */}
      <section id="brand-intro" className="bg-ivory-layered py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5 relative">
            <ImageHoverOverlay caption="Curated Textiles" tone="burgundy">
              <AnimatedImageReveal
                src={MEDIA_MANIFEST.fabricsFlatlay.src}
                alt={MEDIA_MANIFEST.fabricsFlatlay.alt}
                revealDirection="left-to-right"
                overlayColour="burgundy"
                aspectClass="aspect-[4/5]"
              />
            </ImageHoverOverlay>
            <div className="pointer-events-none -bottom-5 -right-4 hidden sm:block absolute z-30 rounded-editorial border border-gold/40 bg-burgundy px-5 py-3 text-ivory shadow-editorial">
              <p className="font-script text-2xl text-gold-light leading-none">Bespoke Fit</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-ivory-warm/80 mt-1">
                Crafted Around You
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              align="left"
              eyebrow="The SP Collections Philosophy"
              scriptAccent="Personal Expression"
              title="More Than Tailoring. It's Personal Expression."
              description="SP Collections blends thoughtful design, lustrous fabrics, and personalised craftsmanship. Every silhouette is drafted for your posture and comfort—so your outfit feels unmistakably yours."
            />

            <p className="text-sm leading-relaxed text-charcoal-soft">
              Whether you are commissioning a sculpted designer blouse, a hand-detailed bridal
              ensemble, or contemporary ethnic wear, our studio guides you from fabric pairing to
              the final fitting check.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-burgundy hover:text-wine transition-colors"
            >
              <span>Read Our Story</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED COLLECTIONS (GEOMETRIC SHAPES + MULTI-DIRECTIONAL REVEALS) */}
      <section className="py-16 sm:py-24 bg-atelier-weave border-y border-gold/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="Curated Categories"
            title="Featured Collections"
            description="Explore custom-stitched designer blouses, bridal ensembles, festive wear, kurtis, and contemporary ethnic silhouettes."
          />

          <div className="stagger-grid grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCategories.map((cat, idx) => (
              <Link
                key={cat.id}
                to={`/collections?category=${cat.slug}`}
                className={cn(
                  'stagger-item group flex flex-col overflow-hidden rounded-editorial border border-gold/30 bg-ivory-pure p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial',
                  idx === 0 && 'sm:col-span-2 lg:col-span-2'
                )}
              >
                <GeometricImage
                  src={cat.assetPath}
                  alt={cat.alt}
                  shape={COLLECTION_SHAPES[idx % COLLECTION_SHAPES.length]}
                  aspectRatio={idx === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                  objectPosition="center top"
                  revealDirection={COLLECTION_REVEALS[idx % COLLECTION_REVEALS.length]}
                  overlayColour={idx % 2 === 0 ? 'burgundy' : 'wine'}
                  hoverEffect
                  border={false}
                />
                <div className="pt-4 px-1 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-2xl font-semibold text-burgundy group-hover:text-wine transition-colors">
                      {cat.name}
                    </h3>
                    <ArrowRight className="h-4 w-4 text-gold-dark transition-transform group-hover:translate-x-1" />
                  </div>
                  <p className="text-xs leading-relaxed text-charcoal-soft">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: TAILORING STUDIO PARALLAX (PARALLAX B) */}
      <section className="parallax-studio-section relative min-h-[75vh] flex items-center bg-[#090608] text-ivory overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: 'inset(0)' }}
        >
          <div className="fixed inset-0">
            <img
              src={MEDIA_MANIFEST.studioParallaxSewing.src}
              alt={MEDIA_MANIFEST.studioParallaxSewing.alt}
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/60 to-black/45" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="font-script text-3xl sm:text-4xl text-gold-light">
            The Atelier in Motion
          </p>
          <ScrollTextReveal
            as="h2"
            text="Crafted by Hands. Designed for You."
            mode="words"
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight text-ivory"
          />
          <AnimatedDecorativeLine direction="horizontal-center" className="mx-auto" />
          <p className="mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-ivory-warm/90">
            Every curve, dart, and border is guided with steady hands on the machine—turning raw
            silks and delicate textiles into structured, comfortable couture.
          </p>
          <div className="pt-2">
            <WhatsAppButton
              variant="whatsapp"
              size="lg"
              label="Discuss Your Custom Outfit"
              message={buildCustomOrderWhatsAppMessage()}
            />
          </div>
        </div>
      </section>

      {/* SECTION 6: HOW IT WORKS (7-STEP SEQUENTIAL GSAP SCROLL) */}
      <HowItWorksSequentialSection />

      {/* SECTION 7: SPIRAL TRAIL CAROUSEL */}
      <SpiralTrailCarousel />

      {/* SECTION 8: THREE-COLUMN VERTICAL IMAGE FLOW */}
      <VerticalImageColumns />

      {/* SECTION 10: FRAGMENTED PRODUCT REVEAL BANNER */}
      <FragmentedProductBanner />

      {/* SECTION 11: FEATURED DESIGNS */}
      <section className="py-16 sm:py-24 bg-ivory-layered">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="Atelier Showcase"
            title="Featured Designs"
            description="Explore our signature creations—each custom-tailored to your fabric, colour palette, and measurements."
          />

          <div className="stagger-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.slice(0, 6).map((product, idx) => (
              <div key={product.id} className="stagger-item">
                <ProductCard
                  product={product}
                  revealDirection={PRODUCT_REVEALS[idx % PRODUCT_REVEALS.length]}
                />
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/collections"
              className="btn-gold-sheen inline-flex items-center gap-2 rounded-editorial bg-burgundy px-7 py-3.5 text-sm font-medium text-ivory shadow-editorial hover:bg-wine transition-colors"
            >
              <span>View Full Collections</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 12: CONTEMPORARY INDIAN FASHION */}
      <section className="py-16 sm:py-24 bg-burgundy text-ivory">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              align="left"
              theme="dark"
              eyebrow="Modern Couture Aesthetics"
              scriptAccent="Contemporary Grace"
              title="Contemporary Indian Fashion"
              description="From modern ethnic co-ords and fusion silhouettes to statement saree blouses and festive couture, SP Collections brings contemporary polish to Indian dressing."
            />

            <div className="stagger-grid grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CONTEMPORARY_STYLES.map((style) => (
                <div
                  key={style.title}
                  className="stagger-item rounded-editorial border border-gold/25 bg-burgundy-deep/55 p-4 space-y-1"
                >
                  <h3 className="font-serif text-lg font-semibold text-gold-light">
                    {style.title}
                  </h3>
                  <p className="text-xs text-ivory-warm/80">{style.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <ImageHoverOverlay caption="Contemporary Ethnic" tone="charcoal">
              <AnimatedImageReveal
                src={MEDIA_MANIFEST.contemporaryEthnic.src}
                alt={MEDIA_MANIFEST.contemporaryEthnic.alt}
                revealDirection="diagonal-bl-tr"
                overlayColour="gold"
                aspectClass="aspect-[3/4]"
                objectPosition="center top"
              />
            </ImageHoverOverlay>
            <div className="mt-8">
              <ImageHoverOverlay caption="Festive Couture" tone="charcoal">
                <AnimatedImageReveal
                  src={MEDIA_MANIFEST.festiveAnarkali.src}
                  alt={MEDIA_MANIFEST.festiveAnarkali.alt}
                  revealDirection="diagonal-tr-bl"
                  overlayColour="wine"
                  aspectClass="aspect-[3/4]"
                  objectPosition="center top"
                />
              </ImageHoverOverlay>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: CRAFTSMANSHIP AND DETAILS (PARALLAX C) */}
      <section className="parallax-craft-section py-16 sm:py-24 bg-ivory-pure border-y border-gold/20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-center">
            <div className="col-span-7">
              <ImageHoverOverlay caption="Zari &amp; Pearl Work" tone="burgundy">
                <AnimatedImageReveal
                  src={MEDIA_MANIFEST.zariEmbroideryAdda.src}
                  alt={MEDIA_MANIFEST.zariEmbroideryAdda.alt}
                  revealDirection="bottom-to-top"
                  overlayColour="burgundy"
                  aspectClass="aspect-[3/4]"
                />
              </ImageHoverOverlay>
            </div>
            <div className="col-span-5 parallax-craft-layer">
              <ImageHoverOverlay caption="Precision Measuring" tone="charcoal">
                <AnimatedImageReveal
                  src={MEDIA_MANIFEST.measuringFitting.src}
                  alt={MEDIA_MANIFEST.measuringFitting.alt}
                  revealDirection="right-to-left"
                  overlayColour="gold"
                  aspectClass="aspect-square"
                />
              </ImageHoverOverlay>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              align="left"
              eyebrow="Precision &amp; Artistry"
              scriptAccent="Every Detail Matters"
              title="Craftsmanship and Details"
              description="True luxury lives in the details: balanced neckline curves, sculpted sleeve proportions, delicate embroidery, fine bias piping, and clean inner finishing."
            />

            <div className="stagger-grid grid grid-cols-2 gap-3 text-xs text-charcoal-soft pt-2">
              {[
                'Hand-Guided Embroidery',
                'Custom Neckline Geometry',
                'Tailored Sleeve Detailing',
                'Precision Machine Stitching',
                'Clean Inner Linings',
                'Careful Final Finishing',
              ].map((detail) => (
                <div
                  key={detail}
                  className="stagger-item flex items-center gap-2 rounded-editorial border border-gold/25 bg-ivory px-3 py-2.5"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-wine shrink-0" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14: WHY CHOOSE SP COLLECTIONS */}
      <section className="py-16 sm:py-24 bg-atelier-weave">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="The Studio Promise"
            title="Why Choose SP Collections?"
          />

          <div className="stagger-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_POINTS.map((point) => (
              <div
                key={point.title}
                className="stagger-item rounded-editorial border border-gold/30 bg-ivory-pure p-6 space-y-3 shadow-sm transition-all hover:border-gold hover:shadow-editorial"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-burgundy text-gold-light">
                  <point.icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-burgundy">{point.title}</h3>
                <p className="text-xs leading-relaxed text-charcoal-soft">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 15: CUSTOMER TESTIMONIALS */}
      <section className="py-16 sm:py-24 bg-ivory-pure border-y border-gold/20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-center">
          <SectionHeading
            eyebrow="Client Voices"
            title="Customer Testimonials"
            description="We publish only genuine, verified feedback from SP Collections clients."
          />

          {TESTIMONIALS.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 text-left">
              {TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.id}
                  className="rounded-editorial border border-gold/35 bg-ivory p-6 space-y-3"
                >
                  <p className="text-sm italic text-charcoal">“{t.quote}”</p>
                  <footer className="text-xs font-semibold text-burgundy">
                    {t.clientInitials} — {t.garmentType}
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="rounded-editorial border border-dashed border-gold/50 bg-ivory p-8 space-y-2">
              <p className="font-serif text-xl text-burgundy">
                Verified Client Reviews Coming Soon
              </p>
              <p className="text-xs text-charcoal-soft max-w-lg mx-auto">
                SP Collections never fabricates customer reviews. Verified testimonials will be
                published here as clients share their feedback.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 16: FAQ */}
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading eyebrow="Questions &amp; Guidance" title="Frequently Asked Questions" />

          <div className="space-y-3">
            {FAQS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-editorial border border-gold/30 bg-ivory-pure overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-serif text-lg sm:text-xl font-semibold text-burgundy">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-gold-dark transition-transform duration-200',
                        isOpen && 'rotate-180'
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-gold/15 px-5 py-4 text-xs sm:text-sm leading-relaxed text-charcoal-soft">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 17: FINAL CTA & COLLECTION REVEAL (PARALLAX D) */}
      <section className="parallax-reveal-section py-16 sm:py-24 bg-atelier-silk text-ivory overflow-hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-script text-3xl text-gold-light">Bespoke Couture</p>
            <ScrollTextReveal
              as="h2"
              text="Your Perfect Design Begins With a Conversation."
              mode="words"
              className="font-serif text-3xl sm:text-5xl font-semibold leading-tight text-ivory"
            />
            <AnimatedDecorativeLine direction="horizontal" />
            <p className="text-sm sm:text-base text-ivory-warm/85 max-w-xl leading-relaxed">
              Have a design in mind? Share your inspiration and let us help you explore your next
              creation.
            </p>
            <div className="pt-2">
              <WhatsAppButton
                variant="whatsapp"
                size="lg"
                label="Start Your Enquiry on WhatsApp"
                message={buildCustomOrderWhatsAppMessage()}
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="parallax-reveal-mask overflow-hidden rounded-editorial border border-gold/40 shadow-editorial">
              <ImageHoverOverlay caption="Bespoke Bridal Couture" tone="burgundy">
                <img
                  src={MEDIA_MANIFEST.finalRevealCouture.src}
                  alt={MEDIA_MANIFEST.finalRevealCouture.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
              </ImageHoverOverlay>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 18: INSTAGRAM & GALLERY PREVIEW */}
      <section className="py-16 sm:py-24 bg-ivory-pure">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <SectionHeading
              align="left"
              eyebrow="Visual Archive"
              title="Instagram &amp; Gallery Preview"
              description="Explore recent designer blouses, bridal detailing, and studio tailoring work."
            />
            <a
              href={SITE_CONFIG.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-burgundy hover:text-wine shrink-0"
            >
              <Instagram className="h-4 w-4" />
              <span>{SITE_CONFIG.social.instagramHandle}</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {GALLERY_ITEMS.slice(0, 6).map((item, idx) => (
              <Link
                key={item.id}
                to="/gallery"
                className="block overflow-hidden rounded-editorial"
              >
                <ImageHoverOverlay caption={item.category} tone="charcoal">
                  <AnimatedImageReveal
                    src={item.src}
                    alt={item.title}
                    revealDirection={COLLECTION_REVEALS[idx % COLLECTION_REVEALS.length]}
                    overlayColour="burgundy"
                    aspectClass="aspect-square"
                    objectPosition="center top"
                  />
                </ImageHoverOverlay>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
