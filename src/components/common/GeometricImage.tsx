import { AnimatedImageReveal, type BrandOverlayColour, type RevealDirection } from '@/components/animations/AnimatedImageReveal';
import { ImageHoverOverlay } from '@/components/animations/ImageHoverOverlay';
import { cn } from '@/utils/cn';

export type GeometricShape =
  | 'rectangle'
  | 'square'
  | 'circle'
  | 'ellipse'
  | 'diamond'
  | 'hexagon'
  | 'octagon'
  | 'triangle'
  | 'pentagon'
  | 'parallelogram'
  | 'trapezoid'
  | 'organic-blob'
  | 'slanted-polygon'
  | 'rounded-asymmetric'
  | 'editorial-polygon';

const SHAPE_STYLES: Record<GeometricShape, { clipPath?: string; borderRadius?: string }> = {
  rectangle: { borderRadius: '0.25rem' },
  square: { borderRadius: '0.25rem' },
  circle: { borderRadius: '9999px' },
  ellipse: { borderRadius: '50% / 42%' },
  diamond: { clipPath: 'polygon(50% 2%, 98% 50%, 50% 98%, 2% 50%)' },
  hexagon: { clipPath: 'polygon(25% 3%, 75% 3%, 98% 50%, 75% 97%, 25% 97%, 2% 50%)' },
  octagon: {
    clipPath: 'polygon(30% 2%, 70% 2%, 98% 30%, 98% 70%, 70% 98%, 30% 98%, 2% 70%, 2% 30%)',
  },
  triangle: { clipPath: 'polygon(50% 3%, 97% 96%, 3% 96%)' },
  pentagon: { clipPath: 'polygon(50% 2%, 98% 36%, 80% 97%, 20% 97%, 2% 36%)' },
  parallelogram: { clipPath: 'polygon(12% 0%, 100% 0%, 88% 100%, 0% 100%)' },
  trapezoid: { clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)' },
  'organic-blob': { borderRadius: '58% 42% 64% 36% / 44% 56% 44% 56%' },
  'slanted-polygon': { clipPath: 'polygon(0% 6%, 100% 0%, 100% 94%, 0% 100%)' },
  'rounded-asymmetric': { borderRadius: '44% 12% 44% 12% / 22% 12% 22% 12%' },
  'editorial-polygon': { clipPath: 'polygon(8% 0%, 100% 0%, 100% 88%, 92% 100%, 0% 100%, 0% 12%)' },
};

interface GeometricImageProps {
  src: string;
  alt: string;
  shape?: GeometricShape;
  aspectRatio?: string;
  objectPosition?: string;
  hoverEffect?: boolean;
  onExpand?: () => void;
  revealDirection?: RevealDirection;
  overlayColour?: BrandOverlayColour;
  border?: boolean;
  className?: string;
}

export function GeometricImage({
  src,
  alt,
  shape = 'rectangle',
  aspectRatio = 'aspect-[3/4]',
  objectPosition = 'center top',
  hoverEffect = true,
  onExpand,
  revealDirection = 'bottom-to-top',
  overlayColour = 'burgundy',
  border = true,
  className,
}: GeometricImageProps) {
  const shapeStyle = SHAPE_STYLES[shape];

  const inner = (
    <div
      style={shapeStyle}
      className={cn(
        'relative overflow-hidden transition-transform duration-500',
        border && !shapeStyle.clipPath && 'border border-gold/40 shadow-editorial',
        className
      )}
    >
      <AnimatedImageReveal
        src={src}
        alt={alt}
        aspectClass={aspectRatio}
        objectPosition={objectPosition}
        revealDirection={revealDirection}
        overlayColour={overlayColour}
      />
    </div>
  );

  if (hoverEffect) {
    return (
      <div style={shapeStyle} className="overflow-hidden">
        <ImageHoverOverlay onExpand={onExpand} ariaLabel={`View ${alt}`}>
          {inner}
        </ImageHoverOverlay>
      </div>
    );
  }

  return inner;
}
