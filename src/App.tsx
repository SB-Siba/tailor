import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { PageSkeleton } from '@/components/common/PageSkeleton';
import { HomePage } from '@/pages/Home/HomePage';

const CollectionsPage = lazy(() =>
  import('@/pages/Collections/CollectionsPage').then((m) => ({ default: m.CollectionsPage }))
);
const ProductDetailsPage = lazy(() =>
  import('@/pages/ProductDetails/ProductDetailsPage').then((m) => ({
    default: m.ProductDetailsPage,
  }))
);
const GalleryPage = lazy(() =>
  import('@/pages/Gallery/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const ServicesPage = lazy(() =>
  import('@/pages/Services/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const AboutPage = lazy(() =>
  import('@/pages/About/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const HowItWorksPage = lazy(() =>
  import('@/pages/HowItWorks/HowItWorksPage').then((m) => ({ default: m.HowItWorksPage }))
);
const ContactPage = lazy(() =>
  import('@/pages/Contact/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('@/pages/Legal/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('@/pages/Legal/LegalPages').then((m) => ({ default: m.TermsPage }))
);

function RouteWithSkeleton({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  return <Suspense fallback={<PageSkeleton pathname={pathname} />}>{children}</Suspense>;
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/collections"
            element={
              <RouteWithSkeleton>
                <CollectionsPage />
              </RouteWithSkeleton>
            }
          />
          <Route
            path="/collections/:slug"
            element={
              <RouteWithSkeleton>
                <ProductDetailsPage />
              </RouteWithSkeleton>
            }
          />
          <Route
            path="/gallery"
            element={
              <RouteWithSkeleton>
                <GalleryPage />
              </RouteWithSkeleton>
            }
          />
          <Route
            path="/services"
            element={
              <RouteWithSkeleton>
                <ServicesPage />
              </RouteWithSkeleton>
            }
          />
          <Route
            path="/about"
            element={
              <RouteWithSkeleton>
                <AboutPage />
              </RouteWithSkeleton>
            }
          />
          <Route
            path="/how-it-works"
            element={
              <RouteWithSkeleton>
                <HowItWorksPage />
              </RouteWithSkeleton>
            }
          />
          <Route
            path="/contact"
            element={
              <RouteWithSkeleton>
                <ContactPage />
              </RouteWithSkeleton>
            }
          />
          <Route
            path="/privacy-policy"
            element={
              <RouteWithSkeleton>
                <PrivacyPolicyPage />
              </RouteWithSkeleton>
            }
          />
          <Route
            path="/terms-and-conditions"
            element={
              <RouteWithSkeleton>
                <TermsPage />
              </RouteWithSkeleton>
            }
          />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
