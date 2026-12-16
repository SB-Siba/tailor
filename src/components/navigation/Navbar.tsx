import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PRIMARY_NAV_LINKS } from '@/config/navigation';
import { BrandLogo } from '@/components/common/BrandLogo';
import { WhatsAppButton } from '@/components/buttons/WhatsAppButton';
import { cn } from '@/utils/cn';

export function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const savedScrollY = useRef(0);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  // Continuous scroll transformation (0 = floating capsule, 1 = full-width bar)
  useEffect(() => {
    const onScroll = () => {
      const p = Math.min(1, Math.max(0, window.scrollY / 140));
      setScrollProgress(p);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll & preserve scroll position while mobile overlay is open; support Escape key
  useEffect(() => {
    if (!mobileOpen) return;

    savedScrollY.current = window.scrollY;
    const bodyStyle = document.body.style;
    const prevPosition = bodyStyle.position;
    const prevTop = bodyStyle.top;
    const prevWidth = bodyStyle.width;
    const prevOverflow = bodyStyle.overflow;

    bodyStyle.position = 'fixed';
    bodyStyle.top = `-${savedScrollY.current}px`;
    bodyStyle.width = '100%';
    bodyStyle.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 80);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      bodyStyle.position = prevPosition;
      bodyStyle.top = prevTop;
      bodyStyle.width = prevWidth;
      bodyStyle.overflow = prevOverflow;
      window.scrollTo(0, savedScrollY.current);
      menuBtnRef.current?.focus();
    };
  }, [mobileOpen]);

  const isExpanded = scrollProgress > 0.85;
  const horizontalMargin = Math.round((1 - scrollProgress) * 18);
  const topMargin = Math.round((1 - scrollProgress) * 14);
  const borderRadius = Math.round((1 - scrollProgress) * 999);

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-40 pointer-events-none flex justify-center transition-[padding] duration-150"
        style={{
          paddingLeft: `${horizontalMargin}px`,
          paddingRight: `${horizontalMargin}px`,
          paddingTop: `${topMargin}px`,
        }}
      >
        <div
          className={cn(
            'pointer-events-auto flex w-full items-center justify-between transition-all duration-300 backdrop-blur-md',
            isExpanded
              ? 'max-w-full border-b border-gold/30 bg-burgundy-deep/95 px-4 py-2 sm:px-6 lg:px-10 shadow-editorial'
              : 'max-w-6xl border border-gold/45 bg-burgundy-deep/88 px-4 py-2 sm:px-6 shadow-editorial'
          )}
          style={{
            borderRadius: isExpanded ? '0px' : `${Math.min(48, borderRadius)}px`,
          }}
        >
          <BrandLogo size="sm" />

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {PRIMARY_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'relative py-1 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-200',
                    isActive
                      ? 'text-gold-light font-semibold'
                      : 'text-ivory-warm/85 hover:text-gold-light'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="capsule-nav-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-gold"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <WhatsAppButton label="Enquire" size="sm" variant="whatsapp" />
          </div>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-burgundy/70 text-ivory lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Fixed Overlay Mobile Drawer with Brand-Coloured Two-Pass Wipe Reveal */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25, delay: 0.1 } }}
            className="fixed inset-0 z-50 flex flex-col bg-burgundy-deep text-ivory lg:hidden overflow-hidden"
          >
            {/* Brand-Coloured Wipe Curtain (enters left-to-right, exits right-to-left) */}
            <motion.div
              aria-hidden="true"
              initial={{ x: '-100%' }}
              animate={{
                x: ['-100%', '0%', '100%'],
                transition: { duration: 0.65, times: [0, 0.45, 1], ease: [0.22, 1, 0.36, 1] },
              }}
              exit={{
                x: ['100%', '0%', '-100%'],
                transition: { duration: 0.5, times: [0, 0.5, 1], ease: [0.22, 1, 0.36, 1] },
              }}
              className="pointer-events-none fixed inset-0 z-50 bg-gradient-to-r from-wine via-burgundy to-gold/90"
            />

            <div className="flex items-center justify-between px-5 py-4 border-b border-gold/25">
              <BrandLogo size="sm" />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-burgundy/70 text-ivory hover:bg-gold hover:text-burgundy-deep transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile links"
              className="flex-1 overflow-y-auto px-6 py-6 flex flex-col justify-between"
            >
              <div className="flex flex-col space-y-1">
                {PRIMARY_NAV_LINKS.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + idx * 0.05, duration: 0.3 }}
                  >
                    <NavLink
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between border-b border-gold/15 py-3.5 font-serif text-2xl transition-colors',
                          isActive ? 'text-gold-light font-semibold' : 'text-ivory hover:text-gold-light'
                        )
                      }
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-sans uppercase tracking-[0.2em] text-gold/70">
                        0{idx + 1}
                      </span>
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.62, duration: 0.3 }}
                className="pt-6 space-y-3"
              >
                <WhatsAppButton
                  label="Enquire on WhatsApp"
                  variant="whatsapp"
                  size="lg"
                  className="w-full"
                />
                <p className="text-center text-[11px] uppercase tracking-[0.2em] text-rose-soft/80">
                  SP Collections · Custom Tailoring Atelier
                </p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
