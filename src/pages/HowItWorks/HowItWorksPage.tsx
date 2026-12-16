import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { EditorialMediaFrame } from '@/components/common/EditorialMediaFrame';
import { WhatsAppButton } from '@/components/buttons/WhatsAppButton';
import { MEDIA_MANIFEST } from '@/config/media';
import { buildCustomOrderWhatsAppMessage } from '@/config/whatsapp';
import { usePageMeta } from '@/hooks/usePageMeta';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Choose Your Fabric',
    description:
      'Explore colours, fabrics, textures, and materials—or share your own saree, blouse piece, or unstitched textile.',
    src: MEDIA_MANIFEST.heroTailorStudio.src,
    alt: MEDIA_MANIFEST.heroTailorStudio.alt,
  },
  {
    step: '02',
    title: 'Select Your Design',
    description:
      'Choose neckline geometry, sleeve patterns, embroidery, borders, and custom details tailored to your occasion.',
    src: MEDIA_MANIFEST.finalRevealCouture.src,
    alt: MEDIA_MANIFEST.finalRevealCouture.alt,
  },
  {
    step: '03',
    title: 'Share Your Measurements',
    description:
      'Provide the measurements required for your chosen garment in person at our studio or via our approved guided process.',
    src: MEDIA_MANIFEST.measuringFitting.src,
    alt: MEDIA_MANIFEST.measuringFitting.alt,
  },
  {
    step: '04',
    title: 'Design Confirmation',
    description:
      'Discuss your preferences, confirm design details and lining choices, and receive a clear quotation.',
    src: MEDIA_MANIFEST.contemporaryEthnic.src,
    alt: MEDIA_MANIFEST.contemporaryEthnic.alt,
  },
  {
    step: '05',
    title: 'Stitching and Craftsmanship',
    description:
      'Our tailoring process brings the selected fabric and design together with steady machine precision.',
    src: MEDIA_MANIFEST.studioParallaxSewing.src,
    alt: MEDIA_MANIFEST.studioParallaxSewing.alt,
  },
  {
    step: '06',
    title: 'Finishing and Quality Check',
    description:
      'The garment undergoes finishing, hook and button detailing, thread trimming, pressing, and fitting verification.',
    src: MEDIA_MANIFEST.measuringFitting.src,
    alt: MEDIA_MANIFEST.measuringFitting.alt,
  },
  {
    step: '07',
    title: 'Your Creation Is Ready',
    description:
      'Your personalised outfit is ready for collection or delivery, depending on available business arrangements.',
    src: MEDIA_MANIFEST.festiveAnarkali.src,
    alt: MEDIA_MANIFEST.festiveAnarkali.alt,
  },
];

export function HowItWorksPage() {
  usePageMeta({
    title: 'How It Works | SP Collections — 7-Stage Custom Tailoring Journey',
    description:
      'Learn how SP Collections crafts your custom outfit in 7 clear stages: fabric choice, design selection, measurements, confirmation, stitching, finishing, and delivery.',
    canonicalPath: '/how-it-works',
  });

  const listRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      gsap.utils.toArray<HTMLElement>('.journey-stage').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });
    },
    { scope: listRef }
  );

  return (
    <div className="bg-ivory min-h-screen">
      <section className="bg-atelier-silk text-ivory pt-28 pb-14 sm:pt-32 sm:pb-20 border-b border-gold/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="dark"
            eyebrow="Customer Journey"
            scriptAccent="Step by Step"
            title="How It Works"
            description="From your first WhatsApp message to your final fitting, every stage is personal, transparent, and unhurried."
          />
        </div>
      </section>

      <section ref={listRef} className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
        {PROCESS_STAGES.map((stage, idx) => (
          <div
            key={stage.step}
            className="journey-stage grid grid-cols-1 items-center gap-8 rounded-editorial border border-gold/30 bg-ivory-pure p-6 sm:p-8 lg:grid-cols-12 shadow-sm"
          >
            <div className={idx % 2 === 1 ? 'lg:col-span-5 lg:order-2' : 'lg:col-span-5'}>
              <EditorialMediaFrame
                src={stage.src}
                alt={stage.alt}
                aspectClass="aspect-[16/10]"
              />
            </div>

            <div className={idx % 2 === 1 ? 'lg:col-span-7 lg:order-1 space-y-3' : 'lg:col-span-7 space-y-3'}>
              <span className="inline-block font-serif text-4xl font-semibold text-gold-dark">
                {stage.step}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-burgundy">
                {stage.title}
              </h2>
              <p className="text-sm leading-relaxed text-charcoal-soft">{stage.description}</p>
            </div>
          </div>
        ))}

        <div className="rounded-editorial bg-atelier-silk p-8 sm:p-12 text-center text-ivory space-y-5">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
            Begin Stage 01 Today
          </h2>
          <p className="mx-auto max-w-xl text-sm text-ivory-warm/85">
            Send us a message on WhatsApp with your fabric or design idea and we will guide you
            from there.
          </p>
          <WhatsAppButton
            variant="whatsapp"
            size="lg"
            label="Start Your Custom Order on WhatsApp"
            message={buildCustomOrderWhatsAppMessage()}
          />
        </div>
      </section>
    </div>
  );
}
