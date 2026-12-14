export interface NavLink {
  label: string;
  to: string;
}

export const PRIMARY_NAV_LINKS: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/collections' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_COLLECTION_LINKS: NavLink[] = [
  { label: 'Designer Blouses', to: '/collections?category=designer-blouses' },
  { label: 'Bridal Blouses', to: '/collections?category=bridal-blouses' },
  { label: 'Traditional Blouses', to: '/collections?category=traditional-blouses' },
  { label: 'Festive Wear', to: '/collections?category=festive-collections' },
  { label: 'Designer Kurtis', to: '/collections?category=designer-kurtis' },
  { label: 'Custom Creations', to: '/collections?category=custom-outfits' },
];

export const FOOTER_SERVICE_LINKS: NavLink[] = [
  { label: 'Custom Blouse Stitching', to: '/services#custom-blouse-stitching' },
  { label: 'Designer Blouse Creation', to: '/services#designer-blouse-creation' },
  { label: 'Bridal Blouse Tailoring', to: '/services#bridal-blouse-tailoring' },
  { label: 'Embroidery & Detailing', to: '/services#embroidery-decorative-detailing' },
  { label: 'Design Consultation', to: '/services#personalised-design-consultation' },
];
