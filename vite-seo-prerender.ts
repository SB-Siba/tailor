import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { buildSync } from 'esbuild';
import type { Plugin } from 'vite';

const SITE_URL = 'https://spcollections.vercel.app';
const BRAND_NAME = 'SP Collections';
const WHATSAPP_DISPLAY = '+91 63723 02910';
const WHATSAPP_LINK = 'https://wa.me/916372302910';

interface ProductData {
  slug: string;
  name: string;
  categoryName: string;
  shortDescription: string;
  fullDescription: string;
  fabric: string;
  media: { src: string; alt: string }[];
}

interface CategoryData {
  slug: string;
  name: string;
  description: string;
}

interface ServiceData {
  slug: string;
  name: string;
  description: string;
}

interface FaqData {
  question: string;
  answer: string;
}

function loadTsModule<T>(entryRelativePath: string, outName: string): T {
  const entryPath = path.resolve(process.cwd(), entryRelativePath);
  const tempDir = path.resolve(process.cwd(), 'node_modules/.vite-seo-tmp');
  fs.mkdirSync(tempDir, { recursive: true });
  const outFile = path.join(tempDir, `${outName}.mjs`);

  buildSync({
    entryPoints: [entryPath],
    outfile: outFile,
    bundle: true,
    platform: 'node',
    format: 'esm',
    alias: {
      '@': path.resolve(process.cwd(), 'src'),
    },
    logLevel: 'silent',
  });

  // Dynamic import via file URL; synchronous wait not needed since closeBundle is async
  return outFile as unknown as T;
}

async function importCompiled<T>(entryRelativePath: string, outName: string): Promise<T> {
  const outFile = loadTsModule<string>(entryRelativePath, outName);
  const mod = await import(`${pathToFileURL(outFile).href}?t=${Date.now()}`);
  return mod as T;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

interface PrerenderRoute {
  route: string;
  title: string;
  description: string;
  ogImage: string;
  priority: string;
  changefreq: string;
  jsonLd: Record<string, unknown>;
  seoBodyHtml: string;
}

function injectRouteHeadAndBody(
  templateHtml: string,
  page: PrerenderRoute,
  renderedAppHtml: string
): string {
  const canonicalUrl = `${SITE_URL}${page.route === '/' ? '/' : page.route}`;
  const fullImage = page.ogImage.startsWith('http')
    ? page.ogImage
    : `${SITE_URL}${page.ogImage}`;

  let html = templateHtml;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(page.title)}</title>`
  );

  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(page.description)}" />`
  );

  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );

  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(fullImage)}" />`
  );

  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(fullImage)}" />`
  );

  const jsonLdScript = `<script id="sp-collections-jsonld" type="application/ld+json">${JSON.stringify(
    page.jsonLd
  )}</script>`;

  html = html.replace('</head>', `    ${jsonLdScript}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${renderedAppHtml}</div>`);

  return html;
}

export function seoPrerenderPlugin(): Plugin {
  return {
    name: 'sp-collections-seo-prerender',
    apply: 'build',
    async closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const templateHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
      const today = new Date().toISOString().split('T')[0];

      const [{ PRODUCTS }, { COLLECTION_CATEGORIES }, { SERVICES }, { FAQS }] =
        await Promise.all([
          importCompiled<{ PRODUCTS: ProductData[] }>('src/data/products.ts', 'products'),
          importCompiled<{ COLLECTION_CATEGORIES: CategoryData[] }>(
            'src/data/categories.ts',
            'categories'
          ),
          importCompiled<{ SERVICES: ServiceData[] }>('src/data/services.ts', 'services'),
          importCompiled<{ FAQS: FaqData[] }>('src/data/faq.ts', 'faq'),
        ]);

      const staticRoutes: PrerenderRoute[] = [
        {
          route: '/',
          title: 'SP Collections | Luxury Custom Tailoring & Designer Fashion',
          description:
            'Where Every Stitch Becomes a Statement. Discover custom tailoring, designer blouses, bridal couture, and contemporary Indian fashion at SP Collections.',
          ogImage: '/og-image.jpg',
          priority: '1.0',
          changefreq: 'weekly',
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebSite',
                name: BRAND_NAME,
                url: SITE_URL,
              },
              {
                '@type': 'LocalBusiness',
                name: BRAND_NAME,
                url: SITE_URL,
                telephone: WHATSAPP_DISPLAY,
                image: `${SITE_URL}/images/hero-tailor-studio.jpg`,
                logo: `${SITE_URL}/logo.png`,
                description:
                  'Premium custom tailoring, designer blouses, bridal ensembles, and contemporary Indian fashion.',
              },
              {
                '@type': 'FAQPage',
                mainEntity: FAQS.map((f) => ({
                  '@type': 'Question',
                  name: f.question,
                  acceptedAnswer: { '@type': 'Answer', text: f.answer },
                })),
              },
            ],
          },
          seoBodyHtml: `<main><h1>SP Collections — Where Every Stitch Becomes a Statement.</h1><p>Premium custom tailoring, designer blouses, bridal collections, and contemporary Indian fashion. Enquire on WhatsApp: ${WHATSAPP_DISPLAY}.</p></main>`,
        },
        {
          route: '/collections',
          title: 'Collections | SP Collections — Designer Blouses, Bridal & Ethnic Wear',
          description:
            'Browse SP Collections: Designer Blouses, Traditional Blouses, Bridal Collections, Festive Wear, Designer Kurtis, and Custom Creations.',
          ogImage: '/images/studio/final-reveal-couture.jpg',
          priority: '0.9',
          changefreq: 'weekly',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'SP Collections Catalogue',
            url: `${SITE_URL}/collections`,
            description:
              'Custom-tailored designer blouses, bridal couture, festive wear, kurtis, and contemporary Indian outfits.',
          },
          seoBodyHtml: `<main><h1>SP Collections</h1><ul>${COLLECTION_CATEGORIES.map(
            (c) => `<li><h2>${escapeHtml(c.name)}</h2><p>${escapeHtml(c.description)}</p></li>`
          ).join('')}</ul></main>`,
        },
        {
          route: '/services',
          title: 'Tailoring Services | SP Collections — Custom Blouses, Bridal & Alterations',
          description:
            'Custom blouse stitching, designer blouse creation, bridal blouse tailoring, traditional garment tailoring, embroidery, alterations, and fittings.',
          ogImage: '/images/studio-parallax-sewing.jpg',
          priority: '0.9',
          changefreq: 'monthly',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Service',
            provider: { '@type': 'LocalBusiness', name: BRAND_NAME, url: SITE_URL },
            serviceType: 'Custom Tailoring & Designer Fashion',
            url: `${SITE_URL}/services`,
          },
          seoBodyHtml: `<main><h1>Tailoring Services — SP Collections</h1><ul>${SERVICES.map(
            (s) => `<li><h2>${escapeHtml(s.name)}</h2><p>${escapeHtml(s.description)}</p></li>`
          ).join('')}</ul></main>`,
        },
        {
          route: '/gallery',
          title: 'Atelier Gallery | SP Collections — Blouses, Embroidery & Studio',
          description:
            'Explore SP Collections photography: designer blouses, contemporary outfits, bridal designs, embroidery, tailoring work, and finished creations.',
          ogImage: '/images/products/festive-anarkali.jpg',
          priority: '0.8',
          changefreq: 'weekly',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'ImageGallery',
            name: 'SP Collections Atelier Gallery',
            url: `${SITE_URL}/gallery`,
          },
          seoBodyHtml: `<main><h1>SP Collections Atelier Gallery</h1><p>Designer blouses, bridal designs, embroidery, fabrics, and studio photography.</p></main>`,
        },
        {
          route: '/how-it-works',
          title: 'How It Works | SP Collections — 7-Stage Custom Tailoring Journey',
          description:
            'Discover how SP Collections crafts your custom outfit in 7 stages: fabric choice, design selection, measurements, confirmation, stitching, finishing, and delivery.',
          ogImage: '/images/studio/measuring-fitting.jpg',
          priority: '0.8',
          changefreq: 'monthly',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: 'How Custom Tailoring Works at SP Collections',
            url: `${SITE_URL}/how-it-works`,
          },
          seoBodyHtml: `<main><h1>How It Works — SP Collections</h1><p>From choosing your fabric and design to measurements, stitching, finishing, and final fitting.</p></main>`,
        },
        {
          route: '/about',
          title: 'About Us | SP Collections — Tradition in Every Thread',
          description:
            'Tradition in Every Thread. Elegance in Every Creation. Learn about the SP Collections tailoring philosophy, craftsmanship, and personalised approach.',
          ogImage: '/images/hero-tailor-studio.jpg',
          priority: '0.7',
          changefreq: 'monthly',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'About SP Collections',
            url: `${SITE_URL}/about`,
          },
          seoBodyHtml: `<main><h1>Tradition in Every Thread. Elegance in Every Creation.</h1><p>Learn about SP Collections custom tailoring and contemporary Indian designer fashion.</p></main>`,
        },
        {
          route: '/contact',
          title: 'Contact Us | SP Collections — WhatsApp Tailoring Enquiry',
          description:
            'Contact SP Collections via WhatsApp (+91 63723 02910) for custom tailoring enquiries, designer blouse consultations, and bridal orders.',
          ogImage: '/images/studio-parallax-sewing.jpg',
          priority: '0.8',
          changefreq: 'monthly',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'Contact SP Collections',
            url: `${SITE_URL}/contact`,
          },
          seoBodyHtml: `<main><h1>Contact SP Collections</h1><p>WhatsApp Enquiry: ${WHATSAPP_DISPLAY} (${WHATSAPP_LINK})</p></main>`,
        },
        {
          route: '/privacy-policy',
          title: 'Privacy Policy | SP Collections',
          description: 'Privacy Policy for SP Collections custom tailoring and designer fashion enquiries.',
          ogImage: '/logo.png',
          priority: '0.3',
          changefreq: 'yearly',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Privacy Policy | SP Collections',
            url: `${SITE_URL}/privacy-policy`,
          },
          seoBodyHtml: `<main><h1>Privacy Policy</h1><p>How SP Collections handles enquiry details and measurements.</p></main>`,
        },
        {
          route: '/terms-and-conditions',
          title: 'Terms & Conditions | SP Collections',
          description: 'Terms and Conditions for custom tailoring orders and consultations at SP Collections.',
          ogImage: '/logo.png',
          priority: '0.3',
          changefreq: 'yearly',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Terms & Conditions | SP Collections',
            url: `${SITE_URL}/terms-and-conditions`,
          },
          seoBodyHtml: `<main><h1>Terms &amp; Conditions</h1><p>Custom tailoring guidelines for SP Collections.</p></main>`,
        },
      ];

      const productRoutes: PrerenderRoute[] = PRODUCTS.map((p) => ({
        route: `/collections/${p.slug}`,
        title: `${p.name} | SP Collections`,
        description: p.shortDescription,
        ogImage: p.media[0]?.src || '/images/studio/final-reveal-couture.jpg',
        priority: '0.85',
        changefreq: 'weekly',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: p.name,
          description: p.fullDescription,
          category: p.categoryName,
          material: p.fabric,
          image: `${SITE_URL}${p.media[0]?.src || '/images/studio/final-reveal-couture.jpg'}`,
          brand: { '@type': 'Brand', name: BRAND_NAME },
          url: `${SITE_URL}/collections/${p.slug}`,
        },
        seoBodyHtml: `<main><h1>${escapeHtml(p.name)}</h1><p>${escapeHtml(p.fullDescription)}</p><p>Fabric: ${escapeHtml(p.fabric)}</p></main>`,
      }));

      const allRoutes = [...staticRoutes, ...productRoutes];

      // 1. Prerender full React HTML for every route via esbuild-compiled Node SSR bundle
      const tempDir = path.resolve(process.cwd(), 'node_modules/.vite-seo-tmp');
      fs.mkdirSync(tempDir, { recursive: true });
      const ssrOutFile = path.join(tempDir, 'entry-server.cjs');

      buildSync({
        entryPoints: [path.resolve(process.cwd(), 'src/entry-server.tsx')],
        outfile: ssrOutFile,
        bundle: true,
        platform: 'node',
        format: 'cjs',
        jsx: 'automatic',
        alias: {
          '@': path.resolve(process.cwd(), 'src'),
        },
        logLevel: 'silent',
      });

      const nodeRequire = createRequire(import.meta.url);
      const { render } = nodeRequire(ssrOutFile) as { render: (url: string) => string };

      for (const page of allRoutes) {
        const renderedAppHtml = render(page.route);
        const rendered = injectRouteHeadAndBody(templateHtml, page, renderedAppHtml);
        if (page.route === '/') {
          fs.writeFileSync(indexHtmlPath, rendered, 'utf-8');
        } else {
          const targetDir = path.join(distDir, page.route.replace(/^\//, ''));
          fs.mkdirSync(targetDir, { recursive: true });
          fs.writeFileSync(path.join(targetDir, 'index.html'), rendered, 'utf-8');
        }
      }

      // 2. Write dist/sitemap.xml
      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.route === '/' ? '/' : r.route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

      // 3. Write dist/robots.txt
      const robotsTxt = `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
# LLM Discovery: ${SITE_URL}/llms.txt
`;
      fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

      // 4. Write dist/llms.txt
      const llmsTxt = `# ${BRAND_NAME}

> Premium Custom Tailoring, Designer Outfits, and Contemporary Indian Fashion.
> Official Website: ${SITE_URL}/
> WhatsApp Enquiry: ${WHATSAPP_DISPLAY} (${WHATSAPP_LINK})

## Brand Overview
SP Collections is a contemporary Indian designer fashion and bespoke tailoring studio specialising in custom-fitted saree blouses, bridal couture, festive wear, designer kurtis, and modern ethnic ensembles. Orders are personalised via direct WhatsApp consultation—there is no automated e-commerce checkout.

## Primary Pages
- [Home](${SITE_URL}/): Cinematic studio overview, 7-step bespoke tailoring process, featured designs, and FAQs.
- [Collections](${SITE_URL}/collections): Browse designer blouses, bridal collections, festive wear, kurtis, and contemporary ethnic wear.
- [Services](${SITE_URL}/services): Custom blouse stitching, bridal blouse tailoring, embroidery, alterations, and consultations.
- [Gallery](${SITE_URL}/gallery): Editorial photography of finished creations, embroidery, and studio tailoring work.
- [How It Works](${SITE_URL}/how-it-works): 7-stage customer journey from fabric choice to final fitting.
- [About](${SITE_URL}/about): Brand philosophy and commitment to craftsmanship.
- [Contact](${SITE_URL}/contact): Direct WhatsApp enquiry and studio consultation details.

## Featured Creations
${PRODUCTS.map((p) => `- [${p.name}](${SITE_URL}/collections/${p.slug}): ${p.shortDescription}`).join('\n')}

## Tailoring Services
${SERVICES.map((s) => `- **${s.name}**: ${s.description}`).join('\n')}
`;
      fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf-8');

      // Clean up temporary compiled module directory
      fs.rmSync(tempDir, { recursive: true, force: true });
    },
  };
}
