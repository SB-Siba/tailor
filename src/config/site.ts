/**
 * Centralised Business & SEO Configuration for SP Collections.
 * Update these fields with verified business details before production launch.
 */
export interface SiteConfig {
  brandName: string;
  tagline: string;
  description: string;
  siteUrl: string;
  logoPath: string;
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    addressLine1: string;
    addressLine2: string;
    cityState: string;
    country: string;
    businessHours: string;
    googleMapsEmbedUrl: string | null;
    isVerified: boolean;
  };
  social: {
    instagramUrl: string;
    instagramHandle: string;
    facebookUrl: string;
    pinterestUrl: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'SP Collections',
  tagline: 'Where Every Stitch Becomes a Statement.',
  description:
    'SP Collections — Premium custom tailoring, designer blouses, bridal ensembles, and contemporary Indian fashion crafted with care, precision, and passion.',
  siteUrl: 'https://spcollections.example.com',
  logoPath: '/logo.png',
  contact: {
    phoneDisplay: '+91 63723 02910',
    phoneHref: 'tel:+916372302910',
    email: 'enquiry@spcollections.example.com',
    addressLine1: 'Studio Address — To be updated',
    addressLine2: 'Custom Tailoring & Designer Fashion Studio',
    cityState: 'India',
    country: 'IN',
    businessHours: 'Business hours to be confirmed with studio',
    googleMapsEmbedUrl: null,
    isVerified: false,
  },
  social: {
    instagramUrl: 'https://instagram.com/',
    instagramHandle: '@spcollections',
    facebookUrl: 'https://facebook.com/',
    pinterestUrl: 'https://pinterest.com/',
  },
};
