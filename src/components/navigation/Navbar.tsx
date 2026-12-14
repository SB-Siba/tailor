import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PRIMARY_NAV_LINKS } from '@/config/navigation';
import { BrandLogo } from '@/components/common/BrandLogo';
import { WhatsAppButton } from '@/components/buttons/WhatsAppButton';
import { cn } from '@/utils/cn';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const savedScrollY = useRef(0);

  // Close drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
    }, 50);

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

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-300',
          scrolled
            ? 'bg-ivory/95 backdrop-blur-md border-b border-gold/30 shadow-sm'
            : 'bg-ivory/90 backdrop-blur-sm border-b border-gold/15'
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
          <BrandLogo size="md" />

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {PRIMARY_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'relative py-1 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-200',
                    isActive
                      ? 'text-burgundy font-semibold'
                      : 'text-charcoal-soft hover:text-burgundy'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-gold"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <WhatsAppButton label="Consult Now" size="sm" variant="whatsapp" />
          </div>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-editorial border border-gold/45 bg-ivory-pure text-burgundy lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Fixed Overlay Mobile Drawer — never shifts homepage content */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col bg-atelier-silk text-ivory lg:hidden"
          >
            {/* Subtle top couture trim */}
            <div className="h-1 w-full bg-couture-trim opacity-80" />

            <div className="flex items-center justify-between px-5 py-4 border-b border-gold/25">
              <BrandLogo size="sm" />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-editorial border border-gold/50 bg-burgundy-deep/60 text-ivory hover:bg-gold hover:text-burgundy-deep transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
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
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + idx * 0.04, duration: 0.28 }}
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
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.3 }}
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
