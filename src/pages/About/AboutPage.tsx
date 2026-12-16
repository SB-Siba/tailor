import { SectionHeading } from '@/components/common/SectionHeading';
import { EditorialMediaFrame } from '@/components/common/EditorialMediaFrame';
import { WhatsAppButton } from '@/components/buttons/WhatsAppButton';
import { MEDIA_MANIFEST } from '@/config/media';
import { buildCustomOrderWhatsAppMessage } from '@/config/whatsapp';
import { usePageMeta } from '@/hooks/usePageMeta';

export function AboutPage() {
  usePageMeta({
    title: 'About Us | SP Collections — Craftsmanship & Heritage',
    description:
      'Tradition in Every Thread. Elegance in Every Creation. Discover SP Collections philosophy, personalised tailoring, and contemporary Indian fashion.',
    canonicalPath: '/about',
  });

  return (
    <div className="bg-ivory min-h-screen">
      <section className="bg-atelier-silk text-ivory pt-28 pb-16 sm:pt-32 sm:pb-24 border-b border-gold/30">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-light">
            Our Story &amp; Philosophy
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold">
            Tradition in Every Thread. Elegance in Every Creation.
          </h1>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-ivory-warm/85 leading-relaxed">
            SP Collections is a custom tailoring and contemporary Indian designer fashion studio
            dedicated to thoughtful silhouettes, balanced fit, and refined finishing.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <EditorialMediaFrame
              src={MEDIA_MANIFEST.heroTailorStudio.src}
              alt={MEDIA_MANIFEST.heroTailorStudio.alt}
              aspectClass="aspect-[4/3]"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              align="left"
              eyebrow="Brand Philosophy"
              title="Personalised Tailoring Around Your Proportions"
              description="Standard sizing rarely honours individual posture or the drape of fine Indian textiles. At SP Collections, every piece begins with listening—understanding your fabric, your occasion, and how you want to feel when you wear it."
            />
            <p className="text-sm leading-relaxed text-charcoal-soft">
              From sculpted designer blouses and bridal couture to contemporary kurtis and ethnic
              ensembles, our work unites traditional tailoring discipline with modern elegance.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: 'Commitment to Craftsmanship',
              text: 'Steady machine tension, clean seam allowances, and hand-finished hooks, buttons, and hems.',
            },
            {
              title: 'Personalised Tailoring Approach',
              text: 'Individual neckline, sleeve, and fit customisations tailored to your posture and comfort.',
            },
            {
              title: 'Contemporary & Traditional Fashion',
              text: 'Honouring timeless Indian craft while embracing clean modern designer silhouettes.',
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-editorial border border-gold/30 bg-ivory-pure p-7 space-y-3"
            >
              <h2 className="font-serif text-2xl font-semibold text-burgundy">{pillar.title}</h2>
              <div className="gold-hairline w-16" />
              <p className="text-xs sm:text-sm leading-relaxed text-charcoal-soft">{pillar.text}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 rounded-editorial border border-gold/30 bg-ivory-pure p-6 sm:p-10">
          <div className="lg:col-span-6 space-y-4">
            <SectionHeading
              align="left"
              eyebrow="Inside the Studio"
              title="Attention to Detail &amp; Quality Finishing"
              description="Before any outfit is handed over, we verify measurements, trim stray threads, press every seam, and ensure the final fit meets our studio standards."
            />
            <WhatsAppButton
              variant="whatsapp"
              label="Book a Consultation on WhatsApp"
              message={buildCustomOrderWhatsAppMessage()}
            />
          </div>
          <div className="lg:col-span-6">
            <EditorialMediaFrame
              src={MEDIA_MANIFEST.studioParallaxSewing.src}
              alt={MEDIA_MANIFEST.studioParallaxSewing.alt}
              aspectClass="aspect-[16/10]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
