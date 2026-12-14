import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandLogo } from './BrandLogo';

export function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setVisible(false), reducedMotion ? 400 : 2200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex min-h-screen w-full flex-col items-center justify-center bg-ivory px-6 py-10 text-center"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full max-w-xs sm:max-w-sm flex-col items-center gap-4"
          >
            <BrandLogo size="lg" asLink={false} className="max-w-[200px] sm:max-w-none" />

            <div className="h-[2px] w-40 sm:w-52 overflow-hidden rounded-full bg-gold/25">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.0, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-gradient-to-r from-burgundy via-gold to-wine"
              />
            </div>

            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] sm:tracking-[0.32em] text-wine">
              Custom Tailoring &amp; Designer Fashion
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
