import { MEDIA_MANIFEST } from '@/config/media';

export type GalleryCategory =
  | 'All'
  | 'Designer Blouses'
  | 'Contemporary Outfits'
  | 'Bridal Designs'
  | 'Embroidery'
  | 'Tailoring Work'
  | 'Fabrics'
  | 'Finished Creations'
  | 'Studio Photography';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Designer Blouses',
  'Contemporary Outfits',
  'Bridal Designs',
  'Embroidery',
  'Tailoring Work',
  'Fabrics',
  'Finished Creations',
  'Studio Photography',
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  aspect: 'portrait' | 'landscape' | 'square';
  src: string;
  caption: string;
  fabricNote: string;
  isPlaceholder: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Wine-Burgundy Couture Bridal Ensemble',
    category: 'Bridal Designs',
    aspect: 'portrait',
    src: MEDIA_MANIFEST.finalRevealCouture.src,
    caption: 'Antique gold embroidered bridal bodice and coordinated lehenga drape.',
    fabricNote: 'Pure Mulberry Raw Silk',
    isPlaceholder: false,
  },
  {
    id: 'gal-2',
    title: 'Precision Machine Stitching in Silk',
    category: 'Tailoring Work',
    aspect: 'landscape',
    src: MEDIA_MANIFEST.studioParallaxSewing.src,
    caption: 'Steady hand-guided stitching on deep wine silk fabric.',
    fabricNote: 'Silk & Fine Thread',
    isPlaceholder: false,
  },
  {
    id: 'gal-3',
    title: 'Champagne Silk Festive Anarkali',
    category: 'Finished Creations',
    aspect: 'portrait',
    src: MEDIA_MANIFEST.festiveAnarkali.src,
    caption: 'Multi-panel kalidar festive ensemble with fluid silk movement.',
    fabricNote: 'Silk Georgette',
    isPlaceholder: false,
  },
  {
    id: 'gal-4',
    title: 'Contemporary Charcoal & Gold Co-ord',
    category: 'Contemporary Outfits',
    aspect: 'portrait',
    src: MEDIA_MANIFEST.contemporaryEthnic.src,
    caption: 'Modern Indo-western tailoring with a draped champagne silk accent.',
    fabricNote: 'Silk Crepe & Satin',
    isPlaceholder: false,
  },
  {
    id: 'gal-5',
    title: 'SP Collections Tailoring Atelier',
    category: 'Studio Photography',
    aspect: 'landscape',
    src: MEDIA_MANIFEST.heroTailorStudio.src,
    caption: 'Sunlit studio workstation with draped champagne and burgundy silks.',
    fabricNote: 'Atelier Workspace',
    isPlaceholder: false,
  },
  {
    id: 'gal-6',
    title: 'Anatomical Measurement & Fit Drafting',
    category: 'Designer Blouses',
    aspect: 'square',
    src: MEDIA_MANIFEST.measuringFitting.src,
    caption: 'Detailed shoulder and bust measurement verification on silk.',
    fabricNote: 'Custom Pattern Drafting',
    isPlaceholder: false,
  },
  {
    id: 'gal-7',
    title: 'Zari & Threadwork Embroidery Focus',
    category: 'Embroidery',
    aspect: 'square',
    src: MEDIA_MANIFEST.finalRevealCouture.src,
    caption: 'Fine gold embroidery framing the neckline and sleeves.',
    fabricNote: 'Metallic Zari & Silk',
    isPlaceholder: false,
  },
  {
    id: 'gal-8',
    title: 'Curated Champagne & Wine Silks',
    category: 'Fabrics',
    aspect: 'landscape',
    src: MEDIA_MANIFEST.heroTailorStudio.src,
    caption: 'Rich silk and satin textiles prepared for custom tailoring.',
    fabricNote: 'Silk & Satin Textiles',
    isPlaceholder: false,
  },
];
