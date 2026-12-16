import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { cn } from '@/utils/cn';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface AnimatedDecorativeLineProps {
  direction?: 'horizontal' | 'horizontal-center' | 'vertical';
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function AnimatedDecorativeLine({
  direction = 'horizontal',
  className,
  delay = 0,
  immediate = false,
}: AnimatedDecorativeLineProps) {
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = lineRef.current;
      if (!el) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const isVertical = direction === 'vertical';
      const origin =
        direction === 'horizontal-center'
          ? 'center center'
          : isVertical
            ? 'top center'
            : 'left center';

      gsap.set(el, { transformOrigin: origin });

      gsap.from(el, {
        ...(isVertical ? { scaleY: 0 } : { scaleX: 0 }),
        duration: 0.85,
        delay,
        ease: 'power3.out',
        ...(immediate
          ? {}
          : {
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            }),
      });
    },
    { scope: lineRef }
  );

  return (
    <div
      ref={lineRef}
      aria-hidden="true"
      className={cn(
        direction === 'vertical'
          ? 'w-[1px] h-14 bg-gradient-to-b from-gold via-gold-light to-transparent'
          : 'h-[1px] w-28 bg-gradient-to-r from-transparent via-gold to-transparent',
        className
      )}
    />
  );
}
