import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setProgress(pct);
      setShowTop(scrollTop > 480);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-[2.5px] w-full bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-burgundy via-gold to-wine transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-20 right-5 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-ivory/95 text-burgundy shadow-editorial backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-burgundy hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </>
  );
}
