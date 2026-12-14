import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '@/config/site';
import { cn } from '@/utils/cn';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  asLink?: boolean;
}

const SIZE_CLASSES = {
  sm: 'h-10 sm:h-11',
  md: 'h-12 sm:h-14 md:h-16',
  lg: 'h-20 sm:h-24 md:h-28',
};

/**
 * Renders the provided SP Collections logo (/logo.png) directly without
 * distorting, recolouring, or adding a background box.
 */
export function BrandLogo({ className, size = 'md', asLink = true }: BrandLogoProps) {
  const img = (
    <img
      src={SITE_CONFIG.logoPath}
      alt={SITE_CONFIG.brandName}
      className={cn(
        'w-auto object-contain select-none transition-transform duration-300',
        SIZE_CLASSES[size],
        className
      )}
      loading="eager"
      decoding="async"
    />
  );

  if (!asLink) return img;

  return (
    <Link
      to="/"
      aria-label={`${SITE_CONFIG.brandName} — Return to Home`}
      className="inline-flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
    >
      {img}
    </Link>
  );
}
