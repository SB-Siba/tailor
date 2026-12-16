import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MEDIA_MANIFEST } from '@/config/media';
import { WhatsAppButton } from '@/components/buttons/WhatsAppButton';
import { buildCustomOrderWhatsAppMessage } from '@/config/whatsapp';
import { cn } from '@/utils/cn';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Choose Your Fabric',
    description:
      'Explore colours, fabrics, textures, and materials—from luminous silks and breathable cottons to rich velvets and georgettes.',
    image: MEDIA_MANIFEST.heroTailorStudio.src,
    alt: MEDIA_MANIFEST.heroTailorStudio.alt,
  },
  {
    number: '02',
    title: 'Select Your Design',
    description:
      'Choose neckline geometry, sleeve silhouettes, embroidery, borders, and custom details tailored to your occasion.',
    image: MEDIA_MANIFEST.finalRevealCouture.src,
    alt: MEDIA_MANIFEST.finalRevealCouture.alt,
  },
  {
    number: '03',
    title: 'Share Your Measurements',
    description:
      'Provide the measurements required for your chosen garment in person at our studio or via our approved guided process.',
    image: MEDIA_MANIFEST.measuringFitting.src,
    alt: MEDIA_MANIFEST.measuringFitting.alt,
  },
  {
    number: '04',
    title: 'Design Confirmation',
    description:
      'Discuss your preferences, confirm every customisation detail and lining choice, and receive a clear quotation.',
    image: MEDIA_MANIFEST.contemporaryEthnic.src,
    alt: MEDIA_MANIFEST.contemporaryEthnic.alt,
  },
  {
    number: '05',
    title: 'Stitching and Craftsmanship',
    description:
      'Our tailoring process brings your selected fabric and design together with steady machine precision and clean seams.',
    image: MEDIA_MANIFEST.studioParallaxSewing.src,
    alt: MEDIA_MANIFEST.studioParallaxSewing.alt,
  },
  {
    number: '06',
    title: 'Finishing and Quality Check',
    description:
      'Your garment undergoes hand finishing, hook and button detailing, thread trimming, pressing, and fitting verification.',
    image: MEDIA_MANIFEST.measuringFitting.src,
    alt: MEDIA_MANIFEST.measuringFitting.alt,
  },
  {
    number: '07',
    title: 'Your Creation Is Ready',
    description:
      'Your personalised outfit is ready for collection or delivery, depending on available business arrangements.',
    image: MEDIA_MANIFEST.festiveAnarkali.src,
    alt: MEDIA_MANIFEST.festiveAnarkali.alt,
  },
];

export function HowItWorksSequentialSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const trigger = ScrollTrigger.create({
          trigger: el,
          start: 'top top',
          end: '+=3200',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              PROCESS_STEPS.length - 1,
              Math.floor(self.progress * PROCESS_STEPS.length)
            );
            setActiveStep(idx);
          },
        });
        return () => trigger.kill();
      });

      mm.add('(max-width: 1023px)', () => {
        // Mobile uses native horizontal snap scrolling synced via onScroll
        return () => {};
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const current = PROCESS_STEPS[activeStep];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-label="How SP Collections Works"
      className="relative bg-atelier-silk text-ivory border-y border-gold/30 overflow-hidden"
    >
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-4 pt-24 pb-10 sm:px-6 lg:px-8 lg:pt-28 lg:pb-12">
        {/* Header & Step Selector */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-light">
              The Bespoke Process
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold">
              How It Works
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Tailoring steps">
            {PROCESS_STEPS.map((step, idx) => (
              <button
                key={step.number}
                type="button"
                role="tab"
                aria-selected={activeStep === idx}
                onClick={() => {
                  setActiveStep(idx);
                  const track = mobileTrackRef.current;
                  const card = track?.children[idx] as HTMLElement | undefined;
                  card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                }}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-xs font-medium transition-all',
                  activeStep === idx
                    ? 'bg-gold text-burgundy-deep font-semibold shadow-gold'
                    : 'border border-gold/30 text-ivory-warm/80 hover:border-gold'
                )}
              >
                {step.number}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Pinned Split View */}
        <div className="my-8 hidden lg:grid grid-cols-12 items-center gap-12 flex-1">
          <div className="col-span-6 relative aspect-[4/3] overflow-hidden rounded-editorial border border-gold/35 shadow-editorial">
            {PROCESS_STEPS.map((step, idx) => (
              <img
                key={step.number}
                src={step.image}
                alt={step.alt}
                loading="lazy"
                className={cn(
                  'absolute inset-0 h-full w-full object-cover transition-all duration-700',
                  activeStep === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                )}
              />
            ))}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-burgundy-deep/65 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-5 font-serif text-6xl font-semibold text-gold/90">
              {current.number}
            </span>
          </div>

          <div className="col-span-6 space-y-6">
            <div className="inline-block rounded-full border border-gold/40 bg-burgundy-deep/60 px-4 py-1 text-xs uppercase tracking-[0.2em] text-gold-light">
              Step {current.number} of 07
            </div>

            <h3 className="font-serif text-4xl xl:text-5xl font-semibold leading-tight text-ivory">
              {current.title}
            </h3>

            <div className="gold-hairline w-28" />

            <p className="text-base leading-relaxed text-ivory-warm/85 max-w-xl">
              {current.description}
            </p>

            <div className="pt-2 flex items-center gap-4">
              <WhatsAppButton
                variant="whatsapp"
                size="md"
                label="Start Your Custom Order"
                message={buildCustomOrderWhatsAppMessage()}
              />
            </div>

            {/* Step Progress Dots */}
            <div className="pt-4 space-y-2">
              <div className="h-1 w-full rounded-full bg-burgundy-deep overflow-hidden">
                <div
                  className="h-full bg-gold transition-all duration-300"
                  style={{ width: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
                />
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-rose-soft/80">
                Scroll to reveal each stage sequentially
              </p>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Horizontal Snap-Scrolling View */}
        <div className="my-8 lg:hidden space-y-4">
          <div
            ref={mobileTrackRef}
            onScroll={(e) => {
              const el = e.currentTarget;
              const maxScroll = el.scrollWidth - el.clientWidth;
              if (maxScroll <= 0) return;
              const ratio = el.scrollLeft / maxScroll;
              const idx = Math.min(
                PROCESS_STEPS.length - 1,
                Math.round(ratio * (PROCESS_STEPS.length - 1))
              );
              setActiveStep(idx);
            }}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 -mx-4 px-4 sm:-mx-6 sm:px-6"
          >
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.number}
                className={cn(
                  'mobile-step-item w-[82vw] sm:w-[62vw] shrink-0 snap-center rounded-editorial border p-4 transition-all duration-300 space-y-4',
                  activeStep === idx
                    ? 'border-gold bg-burgundy-deep/80 shadow-editorial'
                    : 'border-gold/25 bg-burgundy-deep/40'
                )}
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-editorial">
                  <img
                    src={step.image}
                    alt={step.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-2 left-3 font-serif text-4xl font-semibold text-gold-light drop-shadow">
                    {step.number}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold-light">
                    Step {step.number} of 07
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-ivory">{step.title}</h3>
                  <p className="text-xs leading-relaxed text-ivory-warm/85">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <div className="h-1 w-full rounded-full bg-burgundy-deep overflow-hidden">
              <div
                className="h-full bg-gold transition-all duration-300"
                style={{ width: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
              />
            </div>
            <p className="text-center text-[10px] uppercase tracking-[0.2em] text-rose-soft/80">
              Swipe horizontally to explore all 7 steps
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
