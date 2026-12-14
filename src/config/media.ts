/**
 * Centralised Image Manifest for SP Collections.
 * All paths resolve to verified local high-resolution editorial photographs in public/images/.
 * Replace any path here in one place when adding new studio or product shoots.
 */
export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const MEDIA_MANIFEST = {
  heroTailorStudio: {
    src: '/images/hero-tailor-studio.jpg',
    alt: 'Indian woman tailor operating an industrial sewing machine with champagne silk in the SP Collections studio',
    width: 1600,
    height: 900,
  },
  studioParallaxSewing: {
    src: '/images/studio-parallax-sewing.jpg',
    alt: 'Master tailor guiding deep burgundy silk fabric through a professional sewing machine',
    width: 1600,
    height: 900,
  },
  measuringFitting: {
    src: '/images/studio/measuring-fitting.jpg',
    alt: 'Tailor taking precision garment measurements with a flexible measuring tape on silk fabric',
    width: 1200,
    height: 900,
  },
  finalRevealCouture: {
    src: '/images/studio/final-reveal-couture.jpg',
    alt: 'Finished bespoke deep wine-burgundy and antique gold embroidered Indian designer outfit',
    width: 1200,
    height: 1500,
  },
  festiveAnarkali: {
    src: '/images/products/festive-anarkali.jpg',
    alt: 'Indian woman model wearing a flowing champagne gold and burgundy silk festive Anarkali gown',
    width: 1000,
    height: 1333,
  },
  contemporaryEthnic: {
    src: '/images/products/contemporary-ethnic.jpg',
    alt: 'Indian woman model in a tailored charcoal silk Indo-western ensemble with champagne gold drape',
    width: 1000,
    height: 1333,
  },
} as const satisfies Record<string, MediaAsset>;
