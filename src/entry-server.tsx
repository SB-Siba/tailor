import { renderToString } from 'react-dom/server';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { HomePage } from '@/pages/Home/HomePage';
import { CollectionsPage } from '@/pages/Collections/CollectionsPage';
import { ProductDetailsPage } from '@/pages/ProductDetails/ProductDetailsPage';
import { GalleryPage } from '@/pages/Gallery/GalleryPage';
import { ServicesPage } from '@/pages/Services/ServicesPage';
import { AboutPage } from '@/pages/About/AboutPage';
import { HowItWorksPage } from '@/pages/HowItWorks/HowItWorksPage';
import { ContactPage } from '@/pages/Contact/ContactPage';
import { PrivacyPolicyPage, TermsPage } from '@/pages/Legal/LegalPages';

export function render(url: string): string {
  return renderToString(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/collections/:slug" element={<ProductDetailsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}
