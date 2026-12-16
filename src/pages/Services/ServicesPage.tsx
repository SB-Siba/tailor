import { Check } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { SectionHeading } from '@/components/common/SectionHeading';
import { EditorialMediaFrame } from '@/components/common/EditorialMediaFrame';
import { WhatsAppButton } from '@/components/buttons/WhatsAppButton';
import { buildServiceWhatsAppMessage } from '@/config/whatsapp';
import { usePageMeta } from '@/hooks/usePageMeta';

export function ServicesPage() {
  usePageMeta({
    title: 'Tailoring Services | SP Collections — Custom Blouses, Bridal & Alterations',
    description:
      'Custom blouse stitching, bridal tailoring, Odisha traditional outfit stitching, embroidery, alterations, and personalised design consultations.',
    canonicalPath: '/services',
  });

  return (
    <div className="bg-ivory min-h-screen">
      <section className="bg-atelier-silk text-ivory pt-28 pb-14 sm:pt-32 sm:pb-20 border-b border-gold/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="dark"
            eyebrow="Bespoke Atelier Services"
            scriptAccent="Tailored to Perfection"
            title="Our Tailoring Services"
            description="Every garment is crafted around your comfort, occasion, and fabric—never rushed, never one-size-fits-all."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        {SERVICES.map((service, idx) => (
          <article
            key={service.id}
            id={service.slug}
            className="scroll-mt-24 grid grid-cols-1 items-center gap-8 rounded-editorial border border-gold/30 bg-ivory-pure p-6 sm:p-8 lg:grid-cols-12 shadow-sm"
          >
            <div className={idx % 2 === 1 ? 'lg:col-span-5 lg:order-2' : 'lg:col-span-5'}>
              <EditorialMediaFrame
                src={service.assetPath}
                alt={service.name}
                label={service.name}
                sublabel={service.tagline}
                swatchColor={idx % 2 === 0 ? '#421626' : '#681F3C'}
                isPlaceholder={true}
                aspectClass="aspect-[4/3]"
              />
            </div>

            <div className={idx % 2 === 1 ? 'lg:col-span-7 lg:order-1 space-y-4' : 'lg:col-span-7 space-y-4'}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-wine">
                Service {String(idx + 1).padStart(2, '0')}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-burgundy">
                {service.name}
              </h2>
              <p className="text-sm leading-relaxed text-charcoal-soft">{service.description}</p>

              <div className="rounded-editorial bg-ivory p-4 border border-gold/20 text-xs">
                <span className="font-semibold text-burgundy">Ideal For: </span>
                <span className="text-charcoal-soft">{service.suitableFor}</span>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-burgundy">
                  Available Customisations
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-charcoal-soft">
                  {service.customisations.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-gold-dark shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <WhatsAppButton
                  label={`Enquire About ${service.name}`}
                  message={buildServiceWhatsAppMessage(service.name)}
                />
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
