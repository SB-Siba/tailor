import { Link } from 'react-router-dom';
import { Instagram, Facebook, MapPin, Clock, Phone, Mail } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { WhatsAppButton } from '@/components/buttons/WhatsAppButton';
import {
  FOOTER_COLLECTION_LINKS,
  FOOTER_SERVICE_LINKS,
  PRIMARY_NAV_LINKS,
} from '@/config/navigation';
import { SITE_CONFIG } from '@/config/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-atelier-silk text-ivory border-t border-gold/30">
      <div className="h-1 w-full bg-couture-trim opacity-80" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-block">
              <BrandLogo size="lg" />
            </div>
            <p className="text-sm leading-relaxed text-ivory-warm/80 max-w-sm">
              {SITE_CONFIG.description}
            </p>
            <WhatsAppButton
              variant="whatsapp"
              size="sm"
              label="Start Custom Enquiry"
            />
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SP Collections on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-gold-light hover:bg-gold hover:text-burgundy-deep transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SP Collections on Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-gold-light hover:bg-gold hover:text-burgundy-deep transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-gold-light tracking-wide">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory-warm/80">
              {PRIMARY_NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-gold-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-gold-light tracking-wide">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory-warm/80">
              {FOOTER_COLLECTION_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-gold-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-gold-light tracking-wide">
              Services &amp; Studio
            </h3>
            <ul className="space-y-2 text-sm text-ivory-warm/80">
              {FOOTER_SERVICE_LINKS.slice(0, 4).map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-gold-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-gold/20 space-y-2 text-xs text-ivory-warm/75">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-gold mt-0.5" />
                <span>
                  {SITE_CONFIG.contact.addressLine1}, {SITE_CONFIG.contact.cityState}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <span>{SITE_CONFIG.contact.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-gold" />
                <span>{SITE_CONFIG.contact.businessHours}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gold/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory-warm/70">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>
              &copy; {year} {SITE_CONFIG.brandName}. All rights reserved.
            </p>
            <span className="hidden sm:inline text-gold/40">·</span>
            <p>
              Crafted by{' '}
              <a
                href="http://siba-portfolio.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold-light hover:text-gold underline underline-offset-4 transition-colors"
              >
                SIBANANDA
              </a>
            </p>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-gold-light transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-gold-light transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
