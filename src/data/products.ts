import { MEDIA_MANIFEST } from '@/config/media';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductMediaSlot {
  id: string;
  src: string;
  alt: string;
  caption: string;
  isPlaceholder: boolean;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  fullDescription: string;
  fabric: string;
  weaveOrCraft: string;
  designDetails: string[];
  customisationOptions: string[];
  availableColours: ProductColor[];
  isFeatured?: boolean;
  isPopular?: boolean;
  media: ProductMediaSlot[];
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'prod-royal-bridal-couture-blouse',
    slug: 'royal-bridal-embroidered-blouse',
    name: 'Royal Bridal Hand-Embroidered Blouse',
    categorySlug: 'bridal-blouses',
    categoryName: 'Bridal Collections',
    shortDescription:
      'Rich wine-burgundy raw silk bridal blouse with intricate antique gold embroidery along the neckline and sleeve cuffs.',
    fullDescription:
      'Crafted for wedding ceremonies and receptions, this bridal blouse pairs regal wine-burgundy raw silk with delicate hand-guided gold embroidery, sculpted princess-cut shaping, and cushioned seam finishing.',
    fabric: 'Pure Mulberry Raw Silk',
    weaveOrCraft: 'Hand-Guided Antique Gold Zari & Bead Detailing',
    designDetails: [
      'Princess-cut tailored bodice for a sculpted bridal fit',
      'Embroidered scalloped neckline and sleeve border',
      'Double-layered soft cotton inner lining',
      'Custom tassel accents crafted to match your saree or lehenga',
    ],
    customisationOptions: [
      'Custom motif density and embroidery placement',
      'Sleeve style (Elbow, Bridal Puff, Cap, Full)',
      'Saree-matching colour dyeing and border integration',
    ],
    availableColours: [
      { name: 'Dark Wine', hex: '#681F3C' },
      { name: 'Deep Burgundy', hex: '#421626' },
      { name: 'Muted Rose', hex: '#D9A8AE' },
    ],
    isFeatured: true,
    isPopular: true,
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.finalRevealCouture.src,
        alt: MEDIA_MANIFEST.finalRevealCouture.alt,
        caption: 'Bridal Couture — Sculpted Raw Silk & Gold Embroidery',
        isPlaceholder: false,
      },
      {
        id: 'm2',
        src: MEDIA_MANIFEST.measuringFitting.src,
        alt: MEDIA_MANIFEST.measuringFitting.alt,
        caption: 'Precision Fitting — Custom Shoulder & Bodice Drafting',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'prod-sculpted-silk-designer-blouse',
    slug: 'sculpted-silk-designer-blouse',
    name: 'Sculpted Silk Designer Blouse',
    categorySlug: 'designer-blouses',
    categoryName: 'Designer Blouses',
    shortDescription:
      'Structured contemporary silk blouse with architectural neckline, fine champagne gold piping, and tailored elbow sleeves.',
    fullDescription:
      'Designed to elevate festive and reception sarees, this bespoke designer blouse frames the shoulders with clean bias-cut piping and a supportive cotton-silk inner lining.',
    fabric: 'Lustrous Silk-Cotton Blend',
    weaveOrCraft: 'Precision Darting & Hand-Piped Seams',
    designDetails: [
      'Structured sweetheart front neckline with balanced back closure',
      'Elbow-length sleeves with tailored border placement',
      'Breathable pure cotton lining with reinforced seam allowances',
      'Optional tassel tie-back in matching silk thread',
    ],
    customisationOptions: [
      'Neckline depth & shape (Sweetheart, Boat, Square, Keyhole)',
      'Sleeve length (Short, Elbow, Three-quarter)',
      'Padded or non-padded tailored construction',
      'Front or back hook/zipper preference',
    ],
    availableColours: [
      { name: 'Deep Burgundy', hex: '#421626' },
      { name: 'Champagne Gold', hex: '#C8A66A' },
      { name: 'Warm Ivory', hex: '#F8F3EA' },
    ],
    isFeatured: true,
    isPopular: true,
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.studioParallaxSewing.src,
        alt: MEDIA_MANIFEST.studioParallaxSewing.alt,
        caption: 'Atelier Stitching — Deep Wine Silk Construction',
        isPlaceholder: false,
      },
      {
        id: 'm2',
        src: MEDIA_MANIFEST.finalRevealCouture.src,
        alt: MEDIA_MANIFEST.finalRevealCouture.alt,
        caption: 'Finished Silhouette — Tailored Bodice & Detailing',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'prod-festive-anarkali-ensemble',
    slug: 'champagne-silk-festive-anarkali',
    name: 'Champagne Silk Festive Anarkali',
    categorySlug: 'festive-collections',
    categoryName: 'Festive Wear',
    shortDescription:
      'Multi-panel kalidar silhouette in champagne gold and burgundy silk with graceful movement and custom dupatta edging.',
    fullDescription:
      'A graceful flared festive dress cut in balanced kalis for fluid movement, complete with a tailored bodice and delicately finished dupatta.',
    fabric: 'Silk Georgette with Crepe Lining',
    weaveOrCraft: '16-Kali Panelled Construction & Zari Edging',
    designDetails: [
      'Fitted bodice flowing into a generous 16-panel flare',
      'Full-length breathable crepe lining',
      'Coordinated dupatta with fine gold edging',
    ],
    customisationOptions: [
      'Flare volume and garment length',
      'Sheer or lined sleeve preference',
      'Custom neckline and back keyhole design',
    ],
    availableColours: [
      { name: 'Champagne Gold', hex: '#C8A66A' },
      { name: 'Deep Burgundy', hex: '#421626' },
      { name: 'Muted Rose', hex: '#D9A8AE' },
    ],
    isFeatured: true,
    isPopular: true,
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.festiveAnarkali.src,
        alt: MEDIA_MANIFEST.festiveAnarkali.alt,
        caption: 'Kalidar Silhouette — Flowing Champagne & Burgundy Silk',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'prod-contemporary-draped-coord',
    slug: 'contemporary-draped-ethnic-ensemble',
    name: 'Contemporary Draped Ethnic Co-ord',
    categorySlug: 'ethnic-wear',
    categoryName: 'Contemporary Ethnic Wear',
    shortDescription:
      'Modern tailored charcoal silk Indo-western co-ord accented with a champagne gold draped stole.',
    fullDescription:
      'Tailored for evening celebrations and modern festive gatherings, this contemporary ensemble blends crisp menswear-inspired structure with fluid Indian draping.',
    fabric: 'Silk Crepe & Satin Accent',
    weaveOrCraft: 'Tailored Lapel & Draped Pallu Detailing',
    designDetails: [
      'Structured bodice with clean concealed front fastening',
      'Attached or detachable champagne silk drape',
      'High-waisted tailored trousers for effortless movement',
    ],
    customisationOptions: [
      'Contrast drape colour selection',
      'Sleeve & trouser length customisation',
      'Optional tonal embroidery on cuffs',
    ],
    availableColours: [
      { name: 'Charcoal', hex: '#252024' },
      { name: 'Champagne Gold', hex: '#C8A66A' },
      { name: 'Dark Wine', hex: '#681F3C' },
    ],
    isFeatured: true,
    isPopular: true,
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.contemporaryEthnic.src,
        alt: MEDIA_MANIFEST.contemporaryEthnic.alt,
        caption: 'Modern Couture — Charcoal & Champagne Draped Co-ord',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'prod-classic-traditional-blouse',
    slug: 'classic-traditional-silk-blouse',
    name: 'Classic Traditional Silk Blouse',
    categorySlug: 'traditional-blouses',
    categoryName: 'Traditional Blouses',
    shortDescription:
      'Timeless elbow-sleeve traditional blouse crafted for heirloom silk sarees with clean inner finishing.',
    fullDescription:
      'Designed for comfort across long ceremonies and festive occasions, featuring balanced shoulder grip, pure cotton lining, and neat zari border alignment.',
    fabric: 'Pure Silk & Cotton Lining',
    weaveOrCraft: 'Traditional Four-Dart & Princess Cut Options',
    designDetails: [
      'Classic round or U-back neckline with dori tie option',
      'Precision border placement on sleeves',
      'Generous inner seam allowance for future adjustments',
    ],
    customisationOptions: [
      'Front or back hook placement',
      'Sleeve length and border width',
      'Piping colour matched to saree',
    ],
    availableColours: [
      { name: 'Warm Ivory', hex: '#F8F3EA' },
      { name: 'Deep Burgundy', hex: '#421626' },
      { name: 'Champagne Gold', hex: '#C8A66A' },
    ],
    isFeatured: true,
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.heroTailorStudio.src,
        alt: MEDIA_MANIFEST.heroTailorStudio.alt,
        caption: 'Bespoke Tailoring — Champagne Silk Blouse Craftsmanship',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'prod-tailored-designer-kurti',
    slug: 'tailored-contemporary-designer-kurti',
    name: 'Tailored Contemporary Designer Kurti',
    categorySlug: 'designer-kurtis',
    categoryName: 'Designer Kurtis',
    shortDescription:
      'Refined everyday and occasion kurti tailored in breathable silk-cotton with crisp collar and side-slit finishing.',
    fullDescription:
      'Crafted for effortless elegance from daytime gatherings to evening dinners, combining breathable comfort with sharp tailoring.',
    fabric: 'Breathable Silk-Cotton & Linen',
    weaveOrCraft: 'French Seam Finishing & Tailored Placket',
    designDetails: [
      'Mandarin or notched neckline with fabric-covered buttons',
      'Clean side slits with reinforced inner corners',
      'Pre-shrunk fabric preparation before cutting',
    ],
    customisationOptions: [
      'Kurti length (Knee, Calf, or Long)',
      'Sleeve style (Cuffed three-quarter, Elbow, Roll-up)',
      'Matching straight pant or palazzo tailoring',
    ],
    availableColours: [
      { name: 'Warm Ivory', hex: '#F8F3EA' },
      { name: 'Muted Rose', hex: '#D9A8AE' },
      { name: 'Charcoal', hex: '#252024' },
    ],
    isFeatured: true,
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.contemporaryEthnic.src,
        alt: MEDIA_MANIFEST.contemporaryEthnic.alt,
        caption: 'Tailored Silhouette — Contemporary Kurti & Trouser Set',
        isPlaceholder: false,
      },
    ],
  },
];
