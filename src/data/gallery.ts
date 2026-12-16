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
    title: 'Burgundy Velvet Sweetheart Blouse',
    category: 'Designer Blouses',
    aspect: 'portrait',
    src: MEDIA_MANIFEST.burgundyVelvetBlouse.src,
    caption: 'Sculpted velvet bodice with champagne gold bias piping.',
    fabricNote: 'Silk-Blend Micro Velvet',
    isPlaceholder: false,
  },
  {
    id: 'gal-2',
    title: 'Royal Wine Bridal Lehenga',
    category: 'Bridal Designs',
    aspect: 'portrait',
    src: MEDIA_MANIFEST.wineBridalLehenga.src,
    caption: 'Antique gold embroidered bridal blouse and flowing silk lehenga.',
    fabricNote: 'Pure Mulberry Raw Silk',
    isPlaceholder: false,
  },
  {
    id: 'gal-3',
    title: 'Zari & Pearl Adda Embroidery',
    category: 'Embroidery',
    aspect: 'square',
    src: MEDIA_MANIFEST.zariEmbroideryAdda.src,
    caption: 'Hand-guided metallic zari and pearl motifs on deep wine silk.',
    fabricNote: 'Silk & Metallic Zari',
    isPlaceholder: false,
  },
  {
    id: 'gal-4',
    title: 'Ivory Champagne Tissue Blouse',
    category: 'Designer Blouses',
    aspect: 'portrait',
    src: MEDIA_MANIFEST.ivoryTissueBlouse.src,
    caption: 'Classic elbow-sleeve silhouette paired with a pleated tissue saree.',
    fabricNote: 'Tissue Silk',
    isPlaceholder: false,
  },
  {
    id: 'gal-5',
    title: 'Champagne Silk-Linen Kurti',
    category: 'Contemporary Outfits',
    aspect: 'portrait',
    src: MEDIA_MANIFEST.champagneKurti.src,
    caption: 'Mandarin-collar tailored kurti paired with wide-leg trousers.',
    fabricNote: 'Silk-Linen Blend',
    isPlaceholder: false,
  },
  {
    id: 'gal-6',
    title: 'Curated Luxury Textile Swatches',
    category: 'Fabrics',
    aspect: 'landscape',
    src: MEDIA_MANIFEST.fabricsFlatlay.src,
    caption: 'Burgundy velvet, champagne silk, rose organza, and gold brocade.',
    fabricNote: 'Velvet, Silk & Organza',
    isPlaceholder: false,
  },
  {
    id: 'gal-7',
    title: 'Charcoal & Champagne Draped Co-ord',
    category: 'Contemporary Outfits',
    aspect: 'portrait',
    src: MEDIA_MANIFEST.contemporaryEthnic.src,
    caption: 'Modern Indo-western tailoring with a draped champagne silk stole.',
    fabricNote: 'Silk Crepe & Satin',
    isPlaceholder: false,
  },
  {
    id: 'gal-8',
    title: 'Precision Machine Stitching in Silk',
    category: 'Tailoring Work',
    aspect: 'landscape',
    src: MEDIA_MANIFEST.studioParallaxSewing.src,
    caption: 'Steady hand-guided stitching on deep wine silk fabric.',
    fabricNote: 'Silk & Fine Thread',
    isPlaceholder: false,
  },
  {
    id: 'gal-9',
    title: 'Champagne Silk Festive Anarkali',
    category: 'Finished Creations',
    aspect: 'portrait',
    src: MEDIA_MANIFEST.festiveAnarkali.src,
    caption: 'Multi-panel kalidar festive ensemble with fluid silk movement.',
    fabricNote: 'Silk Georgette',
    isPlaceholder: false,
  },
  {
    id: 'gal-10',
    title: 'Couture Blouse & Brocade Saree Table',
    category: 'Finished Creations',
    aspect: 'landscape',
    src: MEDIA_MANIFEST.coutureFlatlay.src,
    caption: 'Embroidered wine blouse paired with brocade silk and brass shears.',
    fabricNote: 'Raw Silk & Brocade',
    isPlaceholder: false,
  },
  {
    id: 'gal-11',
    title: 'SP Collections Tailoring Atelier',
    category: 'Studio Photography',
    aspect: 'landscape',
    src: MEDIA_MANIFEST.heroTailorStudio.src,
    caption: 'Sunlit studio workstation with draped champagne and burgundy silks.',
    fabricNote: 'Atelier Workspace',
    isPlaceholder: false,
  },
  {
    id: 'gal-12',
    title: 'Anatomical Measurement & Drafting',
    category: 'Tailoring Work',
    aspect: 'square',
    src: MEDIA_MANIFEST.measuringFitting.src,
    caption: 'Detailed shoulder and bust measurement verification on silk.',
    fabricNote: 'Custom Pattern Drafting',
    isPlaceholder: false,
  },
];
