import { MEDIA_MANIFEST } from '@/config/media';

export interface ServiceItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  suitableFor: string;
  customisations: string[];
  assetPath: string;
  alt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-blouse-stitching',
    slug: 'custom-blouse-stitching',
    name: 'Custom Blouse Stitching',
    tagline: 'Precision-drafted everyday and occasion saree blouses',
    description:
      'Every blouse is individually drafted from your measurements for balanced shoulder grip, comfortable armhole depth, and clean inner finishing.',
    suitableFor: 'Daily saree wearers, working professionals, and festive occasions',
    customisations: [
      'Princess cut, katori, four-dart, or boat-neck patterns',
      'Padded or non-padded construction',
      'Piping, potli buttons, and matching tassel tie-backs',
    ],
    assetPath: MEDIA_MANIFEST.studioParallaxSewing.src,
    alt: MEDIA_MANIFEST.studioParallaxSewing.alt,
  },
  {
    id: 'designer-blouse-creation',
    slug: 'designer-blouse-creation',
    name: 'Designer Blouse Creation',
    tagline: 'Statement necklines, contemporary sleeves, and couture silhouettes',
    description:
      'From architectural backs and sheer organza yokes to ruffled or puffed sleeves, we translate your inspiration into a one-of-a-kind designer blouse.',
    suitableFor: 'Receptions, sangeet nights, festive parties, and modern saree styling',
    customisations: [
      'Custom neckline & back geometry',
      'Contrast fabric panelling and border placement',
      'Hidden zippers and tailored inner structure where requested',
    ],
    assetPath: MEDIA_MANIFEST.heroTailorStudio.src,
    alt: MEDIA_MANIFEST.heroTailorStudio.alt,
  },
  {
    id: 'bridal-blouse-tailoring',
    slug: 'bridal-blouse-tailoring',
    name: 'Bridal Blouse Tailoring',
    tagline: 'Heirloom bridal craftsmanship tailored for your wedding day',
    description:
      'Meticulous bridal blouse construction with rich silk linings, hand-embroidered borders, and multi-stage fitting checks for lasting comfort.',
    suitableFor: 'Brides, sisters of the bride, and close family wedding ensembles',
    customisations: [
      'Saree border and motif alignment',
      'Custom embroidery coordination and tassel detailing',
      'Extra seam allowance for future adjustments',
    ],
    assetPath: MEDIA_MANIFEST.finalRevealCouture.src,
    alt: MEDIA_MANIFEST.finalRevealCouture.alt,
  },
  {
    id: 'custom-outfit-stitching',
    slug: 'custom-outfit-stitching',
    name: 'Custom Outfit Stitching',
    tagline: 'Bespoke kurtis, Indo-western sets, and tailored dresses',
    description:
      'Bring your own fabric or select from curated textiles to create bespoke kurtis, co-ord sets, or occasion dresses tailored exclusively to your proportions.',
    suitableFor: 'Clients seeking personalised silhouettes beyond standard sizing',
    customisations: [
      'Length, flare, pocket, and collar customisations',
      'Choice of breathable cotton, crepe, or silk linings',
      'Coordinated bottoms (straight pants, palazzos, skirts)',
    ],
    assetPath: MEDIA_MANIFEST.contemporaryEthnic.src,
    alt: MEDIA_MANIFEST.contemporaryEthnic.alt,
  },
  {
    id: 'traditional-garment-tailoring',
    slug: 'traditional-garment-tailoring',
    name: 'Traditional Garment Tailoring',
    tagline: 'Classic Indian ethnic ensembles with timeless grace',
    description:
      'Tailoring for silk suits, chudidars, lehengas, and festive anarkalis with authentic respect for delicate weaves and zari borders.',
    suitableFor: 'Weddings, festive celebrations, and cultural gatherings',
    customisations: [
      'Careful pattern matching for woven borders',
      'Pre-shrinking and colour-safe lining selection',
      'Custom dupatta edging and saree fall-pico finishing',
    ],
    assetPath: MEDIA_MANIFEST.festiveAnarkali.src,
    alt: MEDIA_MANIFEST.festiveAnarkali.alt,
  },
  {
    id: 'alterations',
    slug: 'alterations',
    name: 'Alterations',
    tagline: 'Refined resizing, restyling, and fit restoration',
    description:
      'Thoughtful alterations for blouses, sarees, lehengas, and ethnic wear—preserving original embroidery and borders while perfecting the fit.',
    suitableFor: 'Ready-made garments, heirloom outfits, and seasonal wardrobe updates',
    customisations: [
      'Shoulder, bust, waist, and sleeve resizing',
      'Neckline adjustments and lining replacement',
      'Hook, zipper, and hem restoration',
    ],
    assetPath: MEDIA_MANIFEST.measuringFitting.src,
    alt: MEDIA_MANIFEST.measuringFitting.alt,
  },
  {
    id: 'embroidery-decorative-detailing',
    slug: 'embroidery-decorative-detailing',
    name: 'Embroidery & Decorative Detailing',
    tagline: 'Fine threadwork, piping, beadwork, and artisanal borders',
    description:
      'Elevate simple silks and cottons with delicate embroidery, hand-placed borders, fabric-covered buttons, and custom tassels.',
    suitableFor: 'Bridal trousseaus, festive blouses, and personalised gifting',
    customisations: [
      'Thread, zari, and subtle sequin or pearl accents',
      'Custom sleeve and neckline border framing',
      'Handcrafted fabric tassels and button loops',
    ],
    assetPath: MEDIA_MANIFEST.finalRevealCouture.src,
    alt: MEDIA_MANIFEST.finalRevealCouture.alt,
  },
  {
    id: 'personalised-design-consultation',
    slug: 'personalised-design-consultation',
    name: 'Personalised Design Consultation',
    tagline: 'Collaborative styling from inspiration to pattern sketch',
    description:
      'One-on-one guidance to choose necklines, sleeve proportions, and garment silhouettes that flatter your frame and complement your saree or occasion.',
    suitableFor: 'Brides, festive shoppers, and first-time custom tailoring clients',
    customisations: [
      'Neckline & sleeve proportion recommendations',
      'Reference design & border placement planning',
      'Clear customisation & quotation walkthrough',
    ],
    assetPath: MEDIA_MANIFEST.heroTailorStudio.src,
    alt: MEDIA_MANIFEST.heroTailorStudio.alt,
  },
  {
    id: 'fabric-selection-assistance',
    slug: 'fabric-selection-assistance',
    name: 'Fabric Selection Assistance',
    tagline: 'Pairing textures, linings, and contemporary colour palettes',
    description:
      'Guidance on pairing silk, cotton, velvet, georgette, chiffon, and linen with the right lining and contrast trims.',
    suitableFor: 'Clients matching unstitched sarees or planning coordinated family outfits',
    customisations: [
      'Contrast blouse and border colour matching',
      'Climate-appropriate lining & drape advice',
      'Trim, piping, and tassel colour pairing',
    ],
    assetPath: MEDIA_MANIFEST.studioParallaxSewing.src,
    alt: MEDIA_MANIFEST.studioParallaxSewing.alt,
  },
  {
    id: 'measurement-and-fitting',
    slug: 'measurement-and-fitting',
    name: 'Measurement and Fitting',
    tagline: 'Detailed anatomical measuring and final fit verification',
    description:
      'Comprehensive measurement recording followed by a dedicated fitting check to verify comfort, posture, and silhouette.',
    suitableFor: 'Every custom tailoring and bridal client',
    customisations: [
      'In-person studio measurement session',
      'Approved guided measurement submission process',
      'Post-stitching trial & micro-adjustment verification',
    ],
    assetPath: MEDIA_MANIFEST.measuringFitting.src,
    alt: MEDIA_MANIFEST.measuringFitting.alt,
  },
];
