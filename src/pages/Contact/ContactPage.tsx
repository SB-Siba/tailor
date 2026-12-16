import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Phone, Clock, Mail, Instagram, Facebook, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { CustomSelect } from '@/components/common/CustomSelect';
import { WhatsAppButton } from '@/components/buttons/WhatsAppButton';
import { SITE_CONFIG } from '@/config/site';
import { buildWhatsAppUrl } from '@/config/whatsapp';
import { FAQS } from '@/data/faq';
import { usePageMeta } from '@/hooks/usePageMeta';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  phone: z.string().min(7, 'Please enter a valid contact or WhatsApp number.'),
  serviceType: z.string().min(1, 'Please select an enquiry topic.'),
  message: z.string().min(10, 'Please share a few details about your outfit or requirement.'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactPage() {
  usePageMeta({
    title: 'Contact Us | SP Collections — Studio Enquiry & WhatsApp',
    description:
      'Contact SP Collections for custom tailoring consultations, designer blouses, bridal orders, and studio appointments.',
    canonicalPath: '/contact',
  });

  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      serviceType: 'Custom Blouse Stitching',
    },
  });

  const serviceTypeValue = watch('serviceType');

  const onSubmit = (data: ContactFormValues) => {
    const composed = `Hello SP Collections! My name is ${data.name} (${data.phone}). Enquiry: ${data.serviceType}. Details: ${data.message}`;
    window.open(buildWhatsAppUrl(composed), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    reset();
  };

  return (
    <div className="bg-ivory min-h-screen">
      <section className="bg-atelier-silk text-ivory pt-28 pb-14 sm:pt-32 sm:pb-20 border-b border-gold/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            theme="dark"
            eyebrow="Get in Touch"
            scriptAccent="We Would Love to Hear From You"
            title="Contact SP Collections"
            description="Reach us directly on WhatsApp for custom tailoring enquiries, fabric consultations, or fitting appointments."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Studio Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-editorial border border-gold/35 bg-ivory-pure p-6 sm:p-8 space-y-6">
              <h2 className="font-serif text-2xl font-semibold text-burgundy">
                Studio Information
              </h2>

              <div className="space-y-4 text-sm text-charcoal-soft">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-wine shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-burgundy">Business Address</p>
                    <p>{SITE_CONFIG.contact.addressLine1}</p>
                    <p>{SITE_CONFIG.contact.addressLine2}</p>
                    <p>{SITE_CONFIG.contact.cityState}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-wine shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-burgundy">Phone</p>
                    <p>{SITE_CONFIG.contact.phoneDisplay}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-wine shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-burgundy">Email</p>
                    <p>{SITE_CONFIG.contact.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-wine shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-burgundy">Business Hours</p>
                    <p>{SITE_CONFIG.contact.businessHours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <WhatsAppButton
                  label="Message Us on WhatsApp"
                  size="lg"
                  className="w-full"
                />
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={SITE_CONFIG.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-burgundy hover:text-wine"
                  >
                    <Instagram className="h-4 w-4" />
                    <span>Instagram</span>
                  </a>
                  <span className="text-gold">·</span>
                  <a
                    href={SITE_CONFIG.social.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-burgundy hover:text-wine"
                  >
                    <Facebook className="h-4 w-4" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Slot — renders iframe only when actual address embed URL is supplied */}
            <div className="rounded-editorial border border-gold/30 bg-ivory-pure p-6 text-xs text-charcoal-soft">
              {SITE_CONFIG.contact.googleMapsEmbedUrl ? (
                <iframe
                  title="SP Collections Studio Location"
                  src={SITE_CONFIG.contact.googleMapsEmbedUrl}
                  className="h-64 w-full rounded-editorial border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="space-y-1.5">
                  <p className="font-serif text-lg font-semibold text-burgundy">
                    Studio Map Location
                  </p>
                  <p>
                    Google Maps will appear here once the verified studio address and embed URL
                    are configured in <code className="font-mono text-wine">src/config/site.ts</code>.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-editorial border border-gold/35 bg-ivory-pure p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-burgundy">
                  Send a Tailoring Enquiry
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-charcoal-soft">
                  Submit your enquiry below to open a pre-filled WhatsApp conversation with our
                  studio.
                </p>
              </div>

              {submitted && (
                <div className="flex items-center gap-2.5 rounded-editorial border border-emerald-600/30 bg-emerald-50 p-4 text-xs text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                  <span>
                    Your enquiry has been prepared for WhatsApp. If the WhatsApp window did not
                    open, please click the WhatsApp button on this page.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-semibold text-burgundy">
                      Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      {...register('name')}
                      className="w-full rounded-editorial border border-gold/40 bg-ivory px-3.5 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                      placeholder="Enter your full name"
                    />
                    {errors.name && (
                      <p className="text-xs text-wine">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-xs font-semibold text-burgundy">
                      WhatsApp / Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      {...register('phone')}
                      className="w-full rounded-editorial border border-gold/40 bg-ivory px-3.5 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                      placeholder="Your contact number"
                    />
                    {errors.phone && (
                      <p className="text-xs text-wine">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="serviceType" className="text-xs font-semibold text-burgundy">
                    Enquiry Topic
                  </label>
                  <CustomSelect
                    id="serviceType"
                    label="Enquiry Topic"
                    value={serviceTypeValue}
                    onChange={(val) => setValue('serviceType', val, { shouldValidate: true })}
                    options={[
                      { value: 'Custom Blouse Stitching', label: 'Custom Blouse Stitching' },
                      { value: 'Bridal Blouse Stitching', label: 'Bridal Blouse Stitching' },
                      {
                        value: 'Traditional & Festive Outfit',
                        label: 'Traditional & Festive Outfit',
                      },
                      {
                        value: 'Designer Kurti / Custom Dress',
                        label: 'Designer Kurti / Custom Dress',
                      },
                      { value: 'Embroidery & Alterations', label: 'Embroidery & Alterations' },
                    ]}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-semibold text-burgundy">
                    Outfit &amp; Customisation Details
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    {...register('message')}
                    className="w-full rounded-editorial border border-gold/40 bg-ivory px-3.5 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                    placeholder="Share your fabric type, occasion date, or design ideas..."
                  />
                  {errors.message && (
                    <p className="text-xs text-wine">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-gold-sheen w-full rounded-editorial bg-burgundy px-6 py-3.5 text-sm font-semibold text-ivory shadow-editorial hover:bg-wine transition-colors"
                >
                  Continue to WhatsApp Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Contact FAQs */}
        <div className="pt-8 border-t border-gold/25 space-y-6">
          <SectionHeading align="left" eyebrow="Helpful Answers" title="Frequently Asked Questions" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {FAQS.map((faq) => (
              <div
                key={faq.id}
                className="rounded-editorial border border-gold/30 bg-ivory-pure p-5 space-y-2"
              >
                <h3 className="font-serif text-lg font-semibold text-burgundy">{faq.question}</h3>
                <p className="text-xs leading-relaxed text-charcoal-soft">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
