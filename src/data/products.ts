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
    id: 'prod-sculpted-velvet-designer-blouse',
    slug: 'sculpted-burgundy-velvet-blouse',
    name: 'Sculpted Burgundy Velvet Designer Blouse',
    categorySlug: 'designer-blouses',
    categoryName: 'Designer Blouses',
    shortDescription:
      'Plush deep burgundy velvet blouse with a sculpted sweetheart neckline and fine champagne gold bias piping.',
    fullDescription:
      'Designed to elevate festive and reception sarees, this bespoke velvet designer blouse frames the collarbones with clean gold piping, tailored princess-cut shaping, and a breathable cotton inner lining.',
    fabric: 'Silk-Blend Micro Velvet',
    weaveOrCraft: 'Precision Princess Darting & Gold Bias Piping',
    designDetails: [
      'Sculpted sweetheart front neckline with balanced back closure',
      'Clean elbow-length sleeves with subtle gold edge piping',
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
      { name: 'Dark Wine', hex: '#681F3C' },
      { name: 'Charcoal', hex: '#252024' },
    ],
    isFeatured: true,
    isPopular: true,
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.burgundyVelvetBlouse.src,
        alt: MEDIA_MANIFEST.burgundyVelvetBlouse.alt,
        caption: 'Front Silhouette — Sculpted Velvet & Gold Piping',
        isPlaceholder: false,
      },
      {
        id: 'm2',
        src: MEDIA_MANIFEST.fabricsFlatlay.src,
        alt: MEDIA_MANIFEST.fabricsFlatlay.alt,
        caption: 'Textile Palette — Velvet & Silk Lining Options',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'prod-royal-bridal-lehenga-blouse',
    slug: 'royal-wine-bridal-lehenga-ensemble',
    name: 'Royal Wine Bridal Couture Ensemble',
    categorySlug: 'bridal-blouses',
    categoryName: 'Bridal Collections',
    shortDescription:
      'Regal wine-crimson raw silk bridal blouse and lehenga with antique gold zardozi and pearl hand-embroidery.',
    fullDescription:
      'Crafted for wedding ceremonies and receptions, this bridal ensemble pairs luminous wine raw silk with delicate hand-guided gold zari and pearl embroidery, sculpted bodice shaping, and cushioned seam finishing.',
    fabric: 'Pure Mulberry Raw Silk',
    weaveOrCraft: 'Hand-Guided Antique Gold Zari & Pearl Adda Work',
    designDetails: [
      'Princess-cut tailored bridal bodice for a sculpted fit',
      'Embroidered scalloped neckline, sleeve border, and lehenga hem',
      'Double-layered soft cotton inner lining',
      'Custom tassel accents crafted to match the bridal dupatta',
    ],
    customisationOptions: [
      'Custom motif density and embroidery placement',
      'Sleeve style (Elbow, Bridal Puff, Cap, Full)',
      'Custom colour dyeing and dupatta border integration',
    ],
    availableColours: [
      { name: 'Dark Wine', hex: '#681F3C' },
      { name: 'Deep Burgundy', hex: '#421626' },
      { name: 'Champagne Gold', hex: '#C8A66A' },
    ],
    isFeatured: true,
    isPopular: true,
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.wineBridalLehenga.src,
        alt: MEDIA_MANIFEST.wineBridalLehenga.alt,
        caption: 'Bridal Look — Wine Raw Silk & Gold Embroidery',
        isPlaceholder: false,
      },
      {
        id: 'm2',
        src: MEDIA_MANIFEST.zariEmbroideryAdda.src,
        alt: MEDIA_MANIFEST.zariEmbroideryAdda.alt,
        caption: 'Embroidery Close-up — Hand-Guided Zari & Pearl Work',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'prod-ivory-tissue-traditional-blouse',
    slug: 'ivory-champagne-tissue-silk-blouse',
    name: 'Ivory Champagne Tissue-Silk Blouse',
    categorySlug: 'traditional-blouses',
    categoryName: 'Traditional Blouses',
    shortDescription:
      'Timeless elbow-sleeve traditional blouse in luminous ivory tissue silk with antique gold woven border.',
    fullDescription:
      'Designed for comfort across long ceremonies and festive occasions, featuring balanced shoulder grip, pure cotton lining, and clean zari border alignment.',
    fabric: 'Tissue Silk & Pure Cotton Lining',
    weaveOrCraft: 'Traditional Four-Dart & Princess Cut Options',
    designDetails: [
      'Classic round or U-back neckline with dori tie option',
      'Precision zari border placement on elbow sleeves',
      'Generous inner seam allowance for future adjustments',
    ],
    customisationOptions: [
      'Front or back hook placement',
      'Sleeve length and border width',
      'Piping colour matched to saree',
    ],
    availableColours: [
      { name: 'Warm Ivory', hex: '#F8F3EA' },
      { name: 'Champagne Gold', hex: '#C8A66A' },
      { name: 'Muted Rose', hex: '#D9A8AE' },
    ],
    isFeatured: true,
    isPopular: true,
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.ivoryTissueBlouse.src,
        alt: MEDIA_MANIFEST.ivoryTissueBlouse.alt,
        caption: 'Classic Drape — Ivory Tissue Silk & Zari Border',
        isPlaceholder: false,
      },
      {
        id: 'm2',
        src: MEDIA_MANIFEST.measuringFitting.src,
        alt: MEDIA_MANIFEST.measuringFitting.alt,
        caption: 'Studio Fitting — Precision Shoulder & Bust Drafting',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'prod-champagne-silk-kurti-set',
    slug: 'champagne-silk-linen-designer-kurti',
    name: 'Champagne Silk-Linen Designer Kurti Set',
    categorySlug: 'designer-kurtis',
    categoryName: 'Designer Kurtis',
    shortDescription:
      'Full-length tailored champagne gold silk-linen kurti with crisp mandarin collar and wide-leg trousers.',
    fullDescription:
      'Crafted for effortless elegance from daytime gatherings to evening dinners, combining breathable silk-linen comfort with sharp modern tailoring.',
    fabric: 'Breathable Silk-Linen Blend',
    weaveOrCraft: 'French Seam Finishing & Tailored Mandarin Placket',
    designDetails: [
      'Mandarin collar with fabric-covered button placket',
      'Clean side slits with reinforced inner corners',
      'Pre-shrunk fabric preparation before cutting',
    ],
    customisationOptions: [
      'Kurti length (Knee, Calf, or Long)',
      'Sleeve style (Cuffed three-quarter, Elbow, Roll-up)',
      'Matching straight pant or wide-leg palazzo tailoring',
    ],
    availableColours: [
      { name: 'Champagne Gold', hex: '#C8A66A' },
      { name: 'Warm Ivory', hex: '#F8F3EA' },
      { name: 'Muted Rose', hex: '#D9A8AE' },
    ],
    isFeatured: true,
    isPopular: true,
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.champagneKurti.src,
        alt: MEDIA_MANIFEST.champagneKurti.alt,
        caption: 'Tailored Silhouette — Champagne Silk-Linen Kurti',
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
      'Tailored for evening celebrations and modern festive gatherings, this contemporary ensemble blends crisp architectural structure with fluid Indian draping.',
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
    id: 'prod-zardozi-bridal-blouse',
    slug: 'zardozi-wine-silk-bridal-blouse',
    name: 'Zardozi Wine Silk Bridal Blouse',
    categorySlug: 'bridal-blouses',
    categoryName: 'Bridal Collections',
    shortDescription:
      'Hand-embroidered wine-burgundy raw silk bridal blouse richly detailed with floral antique gold zardozi.',
    fullDescription:
      'Tailored for wedding ceremonies and trousseaus, this structured bridal blouse showcases dense botanical zardozi across the sleeves, front placket, and scalloped neckline.',
    fabric: 'Pure Mulberry Raw Silk',
    weaveOrCraft: 'Artisanal Gold Zardozi & Scalloped Hemming',
    designDetails: [
      'Intricate floral zardozi across sleeves and front bodice',
      'Front hook opening with clean concealed placket',
      'Double-layered soft cotton inner lining',
    ],
    customisationOptions: [
      'Custom sleeve embroidery coverage',
      'Back keyhole or deep U-back pattern',
      'Padded or non-padded structure',
    ],
    availableColours: [
      { name: 'Dark Wine', hex: '#681F3C' },
      { name: 'Deep Burgundy', hex: '#421626' },
    ],
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.zardoziBridalBlouseDetail.src,
        alt: MEDIA_MANIFEST.zardoziBridalBlouseDetail.alt,
        caption: 'Bridal Detail — Wine Raw Silk & Gold Zardozi',
        isPlaceholder: false,
      },
      {
        id: 'm2',
        src: MEDIA_MANIFEST.coutureFlatlay.src,
        alt: MEDIA_MANIFEST.coutureFlatlay.alt,
        caption: 'Coordinated Saree Pairing',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'prod-brocade-silk-saree-blouse-set',
    slug: 'antique-gold-brocade-silk-blouse-set',
    name: 'Antique Gold Brocade Silk Saree & Blouse Set',
    categorySlug: 'traditional-blouses',
    categoryName: 'Traditional Blouses',
    shortDescription:
      'Deep burgundy woven brocade silk paired with a coordinated custom-tailored blouse and fall-pico finish.',
    fullDescription:
      'Honouring classic Indian silk weaving, this ensemble pairs rich floral brocade borders with a tailored blouse cut to frame the shoulders and sleeves.',
    fabric: 'Woven Brocade Silk',
    weaveOrCraft: 'Traditional Zari Border Alignment & Hand-Rolled Pico',
    designDetails: [
      'Precision saree fall stitching and neat pico finishing',
      'Custom blouse cut to highlight woven sleeve borders',
      'Breathable cotton inner lining',
    ],
    customisationOptions: [
      'Elbow or short sleeve border placement',
      'Neckline shape & piping colour',
    ],
    availableColours: [
      { name: 'Deep Burgundy', hex: '#421626' },
      { name: 'Champagne Gold', hex: '#C8A66A' },
    ],
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.brocadeSilkSareeBorder.src,
        alt: MEDIA_MANIFEST.brocadeSilkSareeBorder.alt,
        caption: 'Woven Detail — Brocade Zari Border',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'prod-pearl-zari-custom-blouse',
    slug: 'pearl-zari-custom-embroidered-blouse',
    name: 'Pearl & Zari Bespoke Embroidered Blouse',
    categorySlug: 'custom-outfits',
    categoryName: 'Custom Creations',
    shortDescription:
      'Bespoke raw silk blouse commissioned with custom floral zari and ivory pearl adda hand-embroidery.',
    fullDescription:
      'Created entirely to order on a wooden adda frame, allowing you to choose the motif placement, pearl density, and silhouette that matches your saree or lehenga.',
    fabric: 'Pure Silk & Pearl Zari',
    weaveOrCraft: 'Hand-Embroidered Adda Work',
    designDetails: [
      'Hand-stitched ivory pearls & metallic zari leaves',
      'Custom pattern drafted from your measurements',
      'Soft cotton lining with generous seam allowance',
    ],
    customisationOptions: [
      'Choice of base silk colour',
      'Custom motif density on back and sleeves',
      'Coordinated tassels or potli buttons',
    ],
    availableColours: [
      { name: 'Dark Wine', hex: '#681F3C' },
      { name: 'Warm Ivory', hex: '#F8F3EA' },
    ],
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.pearlZariEmbroideryPiece.src,
        alt: MEDIA_MANIFEST.pearlZariEmbroideryPiece.alt,
        caption: 'Adda Craft — Hand-Stitched Pearl & Zari',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'prod-bespoke-textile-tailoring-package',
    slug: 'bespoke-silk-velvet-custom-outfit',
    name: 'Bespoke Velvet & Organza Custom Outfit',
    categorySlug: 'custom-outfits',
    categoryName: 'Custom Creations',
    shortDescription:
      'Custom-tailored ensemble crafted from your choice of burgundy velvet, champagne silk, and muted rose organza.',
    fullDescription:
      'Collaborate directly with SP Collections to pair rich velvets, luminous silks, and sheer organza layers into a personalised blouse, kurti, or festive outfit.',
    fabric: 'Velvet, Silk & Organza Pairing',
    weaveOrCraft: 'Bespoke Pattern Drafting & Contrast Layering',
    designDetails: [
      'Personalised fabric & lining pairing consultation',
      'Tailored silhouette drafted to your measurements',
      'Clean French seams and hand-finished closures',
    ],
    customisationOptions: [
      'Blouse, kurti, anarkali, or co-ord silhouette',
      'Sheer organza sleeves or yoke detailing',
      'Custom piping and trim selection',
    ],
    availableColours: [
      { name: 'Deep Burgundy', hex: '#421626' },
      { name: 'Muted Rose', hex: '#D9A8AE' },
      { name: 'Champagne Gold', hex: '#C8A66A' },
    ],
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.silkVelvetFabricBundle.src,
        alt: MEDIA_MANIFEST.silkVelvetFabricBundle.alt,
        caption: 'Curated Textiles — Velvet, Silk & Organza',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'prod-studio-finished-couture-bodice',
    slug: 'studio-finished-wine-couture-ensemble',
    name: 'Studio-Finished Wine Couture Ensemble',
    categorySlug: 'ready-made-collections',
    categoryName: 'Ready-Made Products',
    shortDescription:
      'Studio-crafted wine and antique gold embroidered couture piece available for trial and personalised fitting.',
    fullDescription:
      'A signature studio-finished creation featuring intricate gold embroidery and rich silk drape, ready for immediate trial and tailored fit adjustments.',
    fabric: 'Raw Silk & Antique Gold Zari',
    weaveOrCraft: 'Couture Embroidery & Tailored Fitting',
    designDetails: [
      'Hand-finished neckline and sleeve detailing',
      'Generous inner seam allowance for quick customisation',
      'Breathable inner lining',
    ],
    customisationOptions: [
      'Studio trial & personalised fit alteration',
      'Optional dupatta or saree pairing',
    ],
    availableColours: [
      { name: 'Dark Wine', hex: '#681F3C' },
      { name: 'Champagne Gold', hex: '#C8A66A' },
    ],
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.coutureBridalBodice.src,
        alt: MEDIA_MANIFEST.coutureBridalBodice.alt,
        caption: 'Studio Piece — Ready for Trial & Adjustment',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'prod-draped-silk-occasion-gown',
    slug: 'draped-champagne-burgundy-silk-gown',
    name: 'Draped Champagne & Burgundy Silk Gown',
    categorySlug: 'ready-made-collections',
    categoryName: 'Ready-Made Products',
    shortDescription:
      'Fluid one-shoulder and wrapped silk occasion gowns tailored on the studio dress form for effortless drape.',
    fullDescription:
      'Designed for cocktail evenings and reception celebrations, these draped silk silhouettes combine sculptural pleating with smooth movement and rapid fitting adjustments.',
    fabric: 'Pure Silk Satin',
    weaveOrCraft: 'Bias Draping & Sculpted Pleating',
    designDetails: [
      'Hand-pleated bodice drape with concealed side zipper',
      'Fluid bias-cut skirt for graceful movement',
      'Soft satin-crepe inner lining',
    ],
    customisationOptions: [
      'Choice of Champagne Gold or Deep Burgundy',
      'Hem length & waist fit adjustment',
    ],
    availableColours: [
      { name: 'Champagne Gold', hex: '#C8A66A' },
      { name: 'Deep Burgundy', hex: '#421626' },
    ],
    media: [
      {
        id: 'm1',
        src: MEDIA_MANIFEST.bespokeTailoredSilkSet.src,
        alt: MEDIA_MANIFEST.bespokeTailoredSilkSet.alt,
        caption: 'Atelier Draping — Champagne & Burgundy Silk Gowns',
        isPlaceholder: false,
      },
    ],
  },
];
