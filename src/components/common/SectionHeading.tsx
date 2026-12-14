import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  scriptAccent?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  scriptAccent,
  title,
  description,
  align = 'center',
  theme = 'light',
  className,
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={cn(
        'max-w-3xl space-y-3',
        isCenter ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'text-xs font-semibold uppercase tracking-[0.26em]',
            isDark ? 'text-gold-light' : 'text-wine'
          )}
        >
          {eyebrow}
        </p>
      )}

      {scriptAccent && (
        <p
          className={cn(
            'font-script text-2xl sm:text-3xl leading-none',
            isDark ? 'text-rose-soft' : 'text-gold-dark'
          )}
        >
          {scriptAccent}
        </p>
      )}

      <h2
        className={cn(
          'font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.12]',
          isDark ? 'text-ivory' : 'text-burgundy'
        )}
      >
        {title}
      </h2>

      <div
        className={cn(
          'gold-hairline w-28 pt-1',
          isCenter ? 'mx-auto' : 'mr-auto'
        )}
      />

      {description && (
        <p
          className={cn(
            'text-sm sm:text-base leading-relaxed pt-1',
            isDark ? 'text-ivory-warm/85' : 'text-charcoal-soft'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
