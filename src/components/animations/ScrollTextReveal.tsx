import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { cn } from '@/utils/cn';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ScrollTextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  mode?: 'words' | 'chars' | 'fade-up';
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function ScrollTextReveal({
  text,
  as: Tag = 'h2',
  mode = 'words',
  className,
  delay = 0,
  stagger,
  immediate = false,
}: ScrollTextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const targets =
        mode === 'fade-up' ? el : el.querySelectorAll<HTMLElement>('.reveal-unit');

      gsap.from(targets, {
        y: mode === 'fade-up' ? 24 : '105%',
        opacity: 0,
        duration: mode === 'chars' ? 0.55 : 0.75,
        stagger: stagger ?? (mode === 'chars' ? 0.022 : mode === 'words' ? 0.055 : 0),
        delay,
        ease: 'power3.out',
        ...(immediate
          ? {}
          : {
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            }),
      });
    },
    { scope: containerRef }
  );

  if (mode === 'fade-up') {
    return (
      <Tag ref={containerRef as React.RefObject<never>} className={className}>
        {text}
      </Tag>
    );
  }

  const words = text.split(' ');

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      aria-label={text}
      className={cn('inline-block', className)}
    >
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
          {mode === 'chars' ? (
            word.split('').map((char, cIdx) => (
              <span
                key={`${char}-${cIdx}`}
                aria-hidden="true"
                className="reveal-unit inline-block will-change-transform"
              >
                {char}
              </span>
            ))
          ) : (
            <span aria-hidden="true" className="reveal-unit inline-block will-change-transform">
              {word}
            </span>
          )}
        </span>
      ))}
    </Tag>
  );
}
