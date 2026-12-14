import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/footer/Footer';
import { FloatingWhatsAppButton } from '@/components/buttons/WhatsAppButton';
import { ScrollProgress } from '@/components/common/ScrollProgress';
import { CustomCursor } from '@/components/common/CustomCursor';
import { PageLoader } from '@/components/common/PageLoader';
import { PageSkeleton } from '@/components/common/PageSkeleton';

export function SiteLayout() {
  const { pathname, hash } = useLocation();
  const isFirstRender = useRef(true);
  const [isRouteLoading, setIsRouteLoading] = useState(false);

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  // Show structured page skeleton briefly on route transitions (skip initial PageLoader)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    setIsRouteLoading(true);
    const timer = window.setTimeout(() => setIsRouteLoading(false), 420);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <PageLoader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="flex-1">
        {isRouteLoading ? <PageSkeleton pathname={pathname} /> : <Outlet />}
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
