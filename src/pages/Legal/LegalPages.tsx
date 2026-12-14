import { SectionHeading } from '@/components/common/SectionHeading';
import { SITE_CONFIG } from '@/config/site';
import { usePageMeta } from '@/hooks/usePageMeta';

export function PrivacyPolicyPage() {
  usePageMeta({
    title: 'Privacy Policy | SP Collections',
    description: 'Privacy Policy for SP Collections custom tailoring and designer fashion enquiries.',
    canonicalPath: '/privacy-policy',
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
      <SectionHeading
        align="left"
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${SITE_CONFIG.brandName} handles enquiry details and measurements.`}
      />
      <div className="space-y-4 text-sm leading-relaxed text-charcoal-soft">
        <p>
          {SITE_CONFIG.brandName} collects contact details, design preferences, and garment
          measurements solely to provide custom tailoring consultations, quotations, and fitting
          services.
        </p>
        <p>
          When you initiate a WhatsApp enquiry from this website, your message is sent directly
          through WhatsApp to our studio. We do not sell or rent client information to third
          parties.
        </p>
      </div>
    </div>
  );
}

export function TermsPage() {
  usePageMeta({
    title: 'Terms & Conditions | SP Collections',
    description: 'Terms and Conditions for custom tailoring orders and consultations at SP Collections.',
    canonicalPath: '/terms-and-conditions',
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
      <SectionHeading
        align="left"
        eyebrow="Legal"
        title="Terms &amp; Conditions"
        description={`Custom tailoring guidelines for ${SITE_CONFIG.brandName}.`}
      />
      <div className="space-y-4 text-sm leading-relaxed text-charcoal-soft">
        <p>
          All custom tailoring orders are confirmed after design discussion, measurement
          verification, and quotation approval via WhatsApp or in-person consultation.
        </p>
        <p>
          Because handwoven and natural silk textiles vary subtly in weave and texture, minor
          natural variations are part of their authentic craft.
        </p>
      </div>
    </div>
  );
}
