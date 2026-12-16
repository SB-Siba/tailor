var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { buildSync } from 'esbuild';
var SITE_URL = 'https://spcollections.vercel.app';
var BRAND_NAME = 'SP Collections';
var WHATSAPP_DISPLAY = '+91 63723 02910';
var WHATSAPP_LINK = 'https://wa.me/916372302910';
function loadTsModule(entryRelativePath, outName) {
    var entryPath = path.resolve(process.cwd(), entryRelativePath);
    var tempDir = path.resolve(process.cwd(), 'node_modules/.vite-seo-tmp');
    fs.mkdirSync(tempDir, { recursive: true });
    var outFile = path.join(tempDir, "".concat(outName, ".mjs"));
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
    return outFile;
}
function importCompiled(entryRelativePath, outName) {
    return __awaiter(this, void 0, void 0, function () {
        var outFile, mod;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    outFile = loadTsModule(entryRelativePath, outName);
                    return [4 /*yield*/, import("".concat(pathToFileURL(outFile).href, "?t=").concat(Date.now()))];
                case 1:
                    mod = _a.sent();
                    return [2 /*return*/, mod];
            }
        });
    });
}
function escapeHtml(value) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
function injectRouteHeadAndBody(templateHtml, page, renderedAppHtml) {
    var canonicalUrl = "".concat(SITE_URL).concat(page.route === '/' ? '/' : page.route);
    var fullImage = page.ogImage.startsWith('http')
        ? page.ogImage
        : "".concat(SITE_URL).concat(page.ogImage);
    var html = templateHtml;
    html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>".concat(escapeHtml(page.title), "</title>"));
    html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, "<meta name=\"description\" content=\"".concat(escapeHtml(page.description), "\" />"));
    html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, "<link rel=\"canonical\" href=\"".concat(escapeHtml(canonicalUrl), "\" />"));
    html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, "<meta property=\"og:url\" content=\"".concat(escapeHtml(canonicalUrl), "\" />"));
    html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, "<meta property=\"og:title\" content=\"".concat(escapeHtml(page.title), "\" />"));
    html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, "<meta property=\"og:description\" content=\"".concat(escapeHtml(page.description), "\" />"));
    html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, "<meta property=\"og:image\" content=\"".concat(escapeHtml(fullImage), "\" />"));
    html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, "<meta name=\"twitter:title\" content=\"".concat(escapeHtml(page.title), "\" />"));
    html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, "<meta name=\"twitter:description\" content=\"".concat(escapeHtml(page.description), "\" />"));
    html = html.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, "<meta name=\"twitter:image\" content=\"".concat(escapeHtml(fullImage), "\" />"));
    var jsonLdScript = "<script id=\"sp-collections-jsonld\" type=\"application/ld+json\">".concat(JSON.stringify(page.jsonLd), "</script>");
    html = html.replace('</head>', "    ".concat(jsonLdScript, "\n  </head>"));
    html = html.replace('<div id="root"></div>', "<div id=\"root\">".concat(renderedAppHtml, "</div>"));
    return html;
}
export function seoPrerenderPlugin() {
    return {
        name: 'sp-collections-seo-prerender',
        apply: 'build',
        closeBundle: function () {
            return __awaiter(this, void 0, void 0, function () {
                var distDir, indexHtmlPath, templateHtml, today, _a, PRODUCTS, COLLECTION_CATEGORIES, SERVICES, FAQS, staticRoutes, productRoutes, allRoutes, tempDir, ssrOutFile, nodeRequire, render, _i, allRoutes_1, page, renderedAppHtml, rendered, targetDir, sitemapXml, robotsTxt, llmsTxt;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            distDir = path.resolve(process.cwd(), 'dist');
                            indexHtmlPath = path.join(distDir, 'index.html');
                            if (!fs.existsSync(indexHtmlPath))
                                return [2 /*return*/];
                            templateHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
                            today = new Date().toISOString().split('T')[0];
                            return [4 /*yield*/, Promise.all([
                                    importCompiled('src/data/products.ts', 'products'),
                                    importCompiled('src/data/categories.ts', 'categories'),
                                    importCompiled('src/data/services.ts', 'services'),
                                    importCompiled('src/data/faq.ts', 'faq'),
                                ])];
                        case 1:
                            _a = _b.sent(), PRODUCTS = _a[0].PRODUCTS, COLLECTION_CATEGORIES = _a[1].COLLECTION_CATEGORIES, SERVICES = _a[2].SERVICES, FAQS = _a[3].FAQS;
                            staticRoutes = [
                                {
                                    route: '/',
                                    title: 'SP Collections | Luxury Custom Tailoring & Designer Fashion',
                                    description: 'Where Every Stitch Becomes a Statement. Discover custom tailoring, designer blouses, bridal couture, and contemporary Indian fashion at SP Collections.',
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
                                                image: "".concat(SITE_URL, "/images/hero-tailor-studio.jpg"),
                                                logo: "".concat(SITE_URL, "/logo.png"),
                                                description: 'Premium custom tailoring, designer blouses, bridal ensembles, and contemporary Indian fashion.',
                                            },
                                            {
                                                '@type': 'FAQPage',
                                                mainEntity: FAQS.map(function (f) { return ({
                                                    '@type': 'Question',
                                                    name: f.question,
                                                    acceptedAnswer: { '@type': 'Answer', text: f.answer },
                                                }); }),
                                            },
                                        ],
                                    },
                                    seoBodyHtml: "<main><h1>SP Collections \u2014 Where Every Stitch Becomes a Statement.</h1><p>Premium custom tailoring, designer blouses, bridal collections, and contemporary Indian fashion. Enquire on WhatsApp: ".concat(WHATSAPP_DISPLAY, ".</p></main>"),
                                },
                                {
                                    route: '/collections',
                                    title: 'Collections | SP Collections — Designer Blouses, Bridal & Ethnic Wear',
                                    description: 'Browse SP Collections: Designer Blouses, Traditional Blouses, Bridal Collections, Festive Wear, Designer Kurtis, and Custom Creations.',
                                    ogImage: '/images/studio/final-reveal-couture.jpg',
                                    priority: '0.9',
                                    changefreq: 'weekly',
                                    jsonLd: {
                                        '@context': 'https://schema.org',
                                        '@type': 'CollectionPage',
                                        name: 'SP Collections Catalogue',
                                        url: "".concat(SITE_URL, "/collections"),
                                        description: 'Custom-tailored designer blouses, bridal couture, festive wear, kurtis, and contemporary Indian outfits.',
                                    },
                                    seoBodyHtml: "<main><h1>SP Collections</h1><ul>".concat(COLLECTION_CATEGORIES.map(function (c) { return "<li><h2>".concat(escapeHtml(c.name), "</h2><p>").concat(escapeHtml(c.description), "</p></li>"); }).join(''), "</ul></main>"),
                                },
                                {
                                    route: '/services',
                                    title: 'Tailoring Services | SP Collections — Custom Blouses, Bridal & Alterations',
                                    description: 'Custom blouse stitching, designer blouse creation, bridal blouse tailoring, traditional garment tailoring, embroidery, alterations, and fittings.',
                                    ogImage: '/images/studio-parallax-sewing.jpg',
                                    priority: '0.9',
                                    changefreq: 'monthly',
                                    jsonLd: {
                                        '@context': 'https://schema.org',
                                        '@type': 'Service',
                                        provider: { '@type': 'LocalBusiness', name: BRAND_NAME, url: SITE_URL },
                                        serviceType: 'Custom Tailoring & Designer Fashion',
                                        url: "".concat(SITE_URL, "/services"),
                                    },
                                    seoBodyHtml: "<main><h1>Tailoring Services \u2014 SP Collections</h1><ul>".concat(SERVICES.map(function (s) { return "<li><h2>".concat(escapeHtml(s.name), "</h2><p>").concat(escapeHtml(s.description), "</p></li>"); }).join(''), "</ul></main>"),
                                },
                                {
                                    route: '/gallery',
                                    title: 'Atelier Gallery | SP Collections — Blouses, Embroidery & Studio',
                                    description: 'Explore SP Collections photography: designer blouses, contemporary outfits, bridal designs, embroidery, tailoring work, and finished creations.',
                                    ogImage: '/images/products/festive-anarkali.jpg',
                                    priority: '0.8',
                                    changefreq: 'weekly',
                                    jsonLd: {
                                        '@context': 'https://schema.org',
                                        '@type': 'ImageGallery',
                                        name: 'SP Collections Atelier Gallery',
                                        url: "".concat(SITE_URL, "/gallery"),
                                    },
                                    seoBodyHtml: "<main><h1>SP Collections Atelier Gallery</h1><p>Designer blouses, bridal designs, embroidery, fabrics, and studio photography.</p></main>",
                                },
                                {
                                    route: '/how-it-works',
                                    title: 'How It Works | SP Collections — 7-Stage Custom Tailoring Journey',
                                    description: 'Discover how SP Collections crafts your custom outfit in 7 stages: fabric choice, design selection, measurements, confirmation, stitching, finishing, and delivery.',
                                    ogImage: '/images/studio/measuring-fitting.jpg',
                                    priority: '0.8',
                                    changefreq: 'monthly',
                                    jsonLd: {
                                        '@context': 'https://schema.org',
                                        '@type': 'HowTo',
                                        name: 'How Custom Tailoring Works at SP Collections',
                                        url: "".concat(SITE_URL, "/how-it-works"),
                                    },
                                    seoBodyHtml: "<main><h1>How It Works \u2014 SP Collections</h1><p>From choosing your fabric and design to measurements, stitching, finishing, and final fitting.</p></main>",
                                },
                                {
                                    route: '/about',
                                    title: 'About Us | SP Collections — Tradition in Every Thread',
                                    description: 'Tradition in Every Thread. Elegance in Every Creation. Learn about the SP Collections tailoring philosophy, craftsmanship, and personalised approach.',
                                    ogImage: '/images/hero-tailor-studio.jpg',
                                    priority: '0.7',
                                    changefreq: 'monthly',
                                    jsonLd: {
                                        '@context': 'https://schema.org',
                                        '@type': 'AboutPage',
                                        name: 'About SP Collections',
                                        url: "".concat(SITE_URL, "/about"),
                                    },
                                    seoBodyHtml: "<main><h1>Tradition in Every Thread. Elegance in Every Creation.</h1><p>Learn about SP Collections custom tailoring and contemporary Indian designer fashion.</p></main>",
                                },
                                {
                                    route: '/contact',
                                    title: 'Contact Us | SP Collections — WhatsApp Tailoring Enquiry',
                                    description: 'Contact SP Collections via WhatsApp (+91 63723 02910) for custom tailoring enquiries, designer blouse consultations, and bridal orders.',
                                    ogImage: '/images/studio-parallax-sewing.jpg',
                                    priority: '0.8',
                                    changefreq: 'monthly',
                                    jsonLd: {
                                        '@context': 'https://schema.org',
                                        '@type': 'ContactPage',
                                        name: 'Contact SP Collections',
                                        url: "".concat(SITE_URL, "/contact"),
                                    },
                                    seoBodyHtml: "<main><h1>Contact SP Collections</h1><p>WhatsApp Enquiry: ".concat(WHATSAPP_DISPLAY, " (").concat(WHATSAPP_LINK, ")</p></main>"),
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
                                        url: "".concat(SITE_URL, "/privacy-policy"),
                                    },
                                    seoBodyHtml: "<main><h1>Privacy Policy</h1><p>How SP Collections handles enquiry details and measurements.</p></main>",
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
                                        url: "".concat(SITE_URL, "/terms-and-conditions"),
                                    },
                                    seoBodyHtml: "<main><h1>Terms &amp; Conditions</h1><p>Custom tailoring guidelines for SP Collections.</p></main>",
                                },
                            ];
                            productRoutes = PRODUCTS.map(function (p) {
                                var _a, _b;
                                return ({
                                    route: "/collections/".concat(p.slug),
                                    title: "".concat(p.name, " | SP Collections"),
                                    description: p.shortDescription,
                                    ogImage: ((_a = p.media[0]) === null || _a === void 0 ? void 0 : _a.src) || '/images/studio/final-reveal-couture.jpg',
                                    priority: '0.85',
                                    changefreq: 'weekly',
                                    jsonLd: {
                                        '@context': 'https://schema.org',
                                        '@type': 'Product',
                                        name: p.name,
                                        description: p.fullDescription,
                                        category: p.categoryName,
                                        material: p.fabric,
                                        image: "".concat(SITE_URL).concat(((_b = p.media[0]) === null || _b === void 0 ? void 0 : _b.src) || '/images/studio/final-reveal-couture.jpg'),
                                        brand: { '@type': 'Brand', name: BRAND_NAME },
                                        url: "".concat(SITE_URL, "/collections/").concat(p.slug),
                                    },
                                    seoBodyHtml: "<main><h1>".concat(escapeHtml(p.name), "</h1><p>").concat(escapeHtml(p.fullDescription), "</p><p>Fabric: ").concat(escapeHtml(p.fabric), "</p></main>"),
                                });
                            });
                            allRoutes = __spreadArray(__spreadArray([], staticRoutes, true), productRoutes, true);
                            tempDir = path.resolve(process.cwd(), 'node_modules/.vite-seo-tmp');
                            fs.mkdirSync(tempDir, { recursive: true });
                            ssrOutFile = path.join(tempDir, 'entry-server.cjs');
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
                            nodeRequire = createRequire(import.meta.url);
                            render = nodeRequire(ssrOutFile).render;
                            for (_i = 0, allRoutes_1 = allRoutes; _i < allRoutes_1.length; _i++) {
                                page = allRoutes_1[_i];
                                renderedAppHtml = render(page.route);
                                rendered = injectRouteHeadAndBody(templateHtml, page, renderedAppHtml);
                                if (page.route === '/') {
                                    fs.writeFileSync(indexHtmlPath, rendered, 'utf-8');
                                }
                                else {
                                    targetDir = path.join(distDir, page.route.replace(/^\//, ''));
                                    fs.mkdirSync(targetDir, { recursive: true });
                                    fs.writeFileSync(path.join(targetDir, 'index.html'), rendered, 'utf-8');
                                }
                            }
                            sitemapXml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n".concat(allRoutes
                                .map(function (r) { return "  <url>\n    <loc>".concat(SITE_URL).concat(r.route === '/' ? '/' : r.route, "</loc>\n    <lastmod>").concat(today, "</lastmod>\n    <changefreq>").concat(r.changefreq, "</changefreq>\n    <priority>").concat(r.priority, "</priority>\n  </url>"); })
                                .join('\n'), "\n</urlset>\n");
                            fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
                            robotsTxt = "User-agent: *\nAllow: /\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\nSitemap: ".concat(SITE_URL, "/sitemap.xml\n# LLM Discovery: ").concat(SITE_URL, "/llms.txt\n");
                            fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
                            llmsTxt = "# ".concat(BRAND_NAME, "\n\n> Premium Custom Tailoring, Designer Outfits, and Contemporary Indian Fashion.\n> Official Website: ").concat(SITE_URL, "/\n> WhatsApp Enquiry: ").concat(WHATSAPP_DISPLAY, " (").concat(WHATSAPP_LINK, ")\n\n## Brand Overview\nSP Collections is a contemporary Indian designer fashion and bespoke tailoring studio specialising in custom-fitted saree blouses, bridal couture, festive wear, designer kurtis, and modern ethnic ensembles. Orders are personalised via direct WhatsApp consultation\u2014there is no automated e-commerce checkout.\n\n## Primary Pages\n- [Home](").concat(SITE_URL, "/): Cinematic studio overview, 7-step bespoke tailoring process, featured designs, and FAQs.\n- [Collections](").concat(SITE_URL, "/collections): Browse designer blouses, bridal collections, festive wear, kurtis, and contemporary ethnic wear.\n- [Services](").concat(SITE_URL, "/services): Custom blouse stitching, bridal blouse tailoring, embroidery, alterations, and consultations.\n- [Gallery](").concat(SITE_URL, "/gallery): Editorial photography of finished creations, embroidery, and studio tailoring work.\n- [How It Works](").concat(SITE_URL, "/how-it-works): 7-stage customer journey from fabric choice to final fitting.\n- [About](").concat(SITE_URL, "/about): Brand philosophy and commitment to craftsmanship.\n- [Contact](").concat(SITE_URL, "/contact): Direct WhatsApp enquiry and studio consultation details.\n\n## Featured Creations\n").concat(PRODUCTS.map(function (p) { return "- [".concat(p.name, "](").concat(SITE_URL, "/collections/").concat(p.slug, "): ").concat(p.shortDescription); }).join('\n'), "\n\n## Tailoring Services\n").concat(SERVICES.map(function (s) { return "- **".concat(s.name, "**: ").concat(s.description); }).join('\n'), "\n");
                            fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf-8');
                            // Clean up temporary compiled module directory
                            fs.rmSync(tempDir, { recursive: true, force: true });
                            return [2 /*return*/];
                    }
                });
            });
        },
    };
}
