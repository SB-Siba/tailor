import { MEDIA_MANIFEST } from '@/config/media';

export interface CategoryItem {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  featuredOnHome?: boolean;
  swatchColor: string;
  assetPath: string;
  alt: string;
}

export const COLLECTION_CATEGORIES: CategoryItem[] = [
  {
    id: 'designer-blouses',
    slug: 'designer-blouses',
    name: 'Designer Blouses',
    subtitle: 'Architectural Cuts & Artisanal Finishes',
    description:
      'Custom-drafted designer blouses featuring sculpted necklines, hand-finished piping, and balanced drape tailored to your posture.',
    featuredOnHome: true,
    swatchColor: '#681F3C',
    assetPath: MEDIA_MANIFEST.finalRevealCouture.src,
    alt: 'Designer blouse and bespoke couture detailing',
  },
  {
    id: 'traditional-blouses',
    slug: 'traditional-blouses',
    name: 'Traditional Blouses',
    subtitle: 'Classic Silhouettes & Heirloom Borders',
    description:
      'Timeless Indian blouse silhouettes crafted to honour handwoven sarees, zari borders, and classic festive drapes.',
    featuredOnHome: true,
    swatchColor: '#421626',
    assetPath: MEDIA_MANIFEST.studioParallaxSewing.src,
    alt: 'Traditional blouse tailoring with rich wine silk',
  },
  {
    id: 'bridal-blouses',
    slug: 'bridal-blouses',
    name: 'Bridal Collections',
    subtitle: 'Ceremonial Couture & Hand Embroidery',
    description:
      'Heirloom bridal blouses and wedding ensembles with zardozi-inspired detailing and precision inner lining for all-day comfort.',
    featuredOnHome: true,
    swatchColor: '#C8A66A',
    assetPath: MEDIA_MANIFEST.finalRevealCouture.src,
    alt: 'Bridal couture ensemble with antique gold embroidery',
  },
  {
    id: 'festive-collections',
    slug: 'festive-collections',
    name: 'Festive Wear',
    subtitle: 'Celebratory Silks & Rich Hues',
    description:
      'Celebratory palettes in deep burgundy, wine, and champagne gold designed for weddings, receptions, and family festivities.',
    featuredOnHome: true,
    swatchColor: '#681F3C',
    assetPath: MEDIA_MANIFEST.festiveAnarkali.src,
    alt: 'Festive silk Anarkali in champagne gold and burgundy',
  },
  {
    id: 'designer-kurtis',
    slug: 'designer-kurtis',
    name: 'Designer Kurtis',
    subtitle: 'Contemporary Tailored Elegance',
    description:
      'Breathable silk, cotton, and linen kurtis with refined yoke detailing, crisp collars, and effortless movement.',
    featuredOnHome: true,
    swatchColor: '#D9A8AE',
    assetPath: MEDIA_MANIFEST.contemporaryEthnic.src,
    alt: 'Contemporary designer kurti and tailored co-ord set',
  },
  {
    id: 'ethnic-wear',
    slug: 'ethnic-wear',
    name: 'Contemporary Ethnic Wear',
    subtitle: 'Modern Silhouettes & Heritage Craft',
    description:
      'Modern draped ethnic wear, Indo-western co-ords, and tailored salwar sets stitched with clean seam allowances.',
    featuredOnHome: true,
    swatchColor: '#252024',
    assetPath: MEDIA_MANIFEST.contemporaryEthnic.src,
    alt: 'Contemporary Indian ethnic wear in charcoal and champagne gold',
  },
  {
    id: 'custom-outfits',
    slug: 'custom-outfits',
    name: 'Custom Creations',
    subtitle: 'Bespoke From Sketch to Fitting',
    description:
      'One-of-a-kind outfits brought to life from your fabric, reference inspiration, or collaborative studio consultation.',
    featuredOnHome: true,
    swatchColor: '#C8A66A',
    assetPath: MEDIA_MANIFEST.heroTailorStudio.src,
    alt: 'Custom tailoring studio crafting bespoke silk creations',
  },
  {
    id: 'ready-made-collections',
    slug: 'ready-made-collections',
    name: 'Ready-Made Products',
    subtitle: 'Studio-Finished & Ready to Alter',
    description:
      'Select studio pieces available for immediate trial and personalised fitting adjustments.',
    swatchColor: '#D9A8AE',
    assetPath: MEDIA_MANIFEST.festiveAnarkali.src,
    alt: 'Ready-made studio designer collection',
  },
];
