import type { ReactNode } from 'react';
import { Maximize2 } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ImageHoverOverlayProps {
  children: ReactNode;
  onExpand?: () => void;
  ariaLabel?: string;
  caption?: string;
  tone?: 'charcoal' | 'burgundy';
  className?: string;
}

/**
 * Full-image hover overlay with centred expand icon (⤢).
 * Default state: clean, unobstructed image.
 * Hover/focus state: dark translucent overlay covering all 4 edges + centred expand icon.
 */
export function ImageHoverOverlay({
  children,
  onExpand,
  ariaLabel = 'Expand photograph',
  caption,
  tone = 'charcoal',
  className,
}: ImageHoverOverlayProps) {
  const overlayBg =
    tone === 'burgundy' ? 'bg-burgundy-deep/65' : 'bg-charcoal/65';

  const content = (
    <div className={cn('group/overlay relative overflow-hidden', className)}>
      <div className="transition-transform duration-700 ease-out group-hover/overlay:scale-[1.04]">
        {children}
      </div>

      {/* Full-coverage dark translucent overlay */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center opacity-0 transition-opacity duration-300 group-hover/overlay:opacity-100 group-focus-within/overlay:opacity-100',
          overlayBg
        )}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-burgundy-deep/75 text-gold-light shadow-editorial backdrop-blur-sm transition-transform duration-300 scale-75 group-hover/overlay:scale-100 group-focus-within/overlay:scale-100">
          <Maximize2 className="h-5 w-5" />
        </span>

        {caption && (
          <span className="mt-3 max-w-[80%] truncate px-3 text-[11px] uppercase tracking-[0.2em] text-ivory-warm">
            {caption}
          </span>
        )}
      </div>
    </div>
  );

  if (!onExpand) return content;

  return (
    <button
      type="button"
      onClick={onExpand}
      aria-label={ariaLabel}
      className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      {content}
    </button>
  );
}
