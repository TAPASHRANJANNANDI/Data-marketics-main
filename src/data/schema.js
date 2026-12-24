// JSON-LD structured data (https://schema.org) for the public pages.
//
// The Organization and WebSite nodes live in index.html so every page carries
// them, including before JavaScript runs. Pages reference them here by @id and
// add their own WebPage / BreadcrumbList / Service / FAQPage nodes.

import { publicPath } from '../seo/urls.js';

export const SITE_URL = 'https://datamarketics.com';
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const LOGO_URL = `${SITE_URL}/logo.png`;

// One entry per indexable static route. `name` is the page's short name as
// used in the site navigation; `parent` builds the breadcrumb trail; `service`
// marks pages that describe a service the company offers.
const PAGES = {
    '/': { name: 'Home' },
    '/about-us': { name: 'About Us', type: 'AboutPage' },
    '/features': { name: 'Features' },
    '/services': { name: 'Services', type: 'CollectionPage' },
    '/contact': { name: 'Contact Us', type: 'ContactPage' },
    '/b2b-demand-generation': { name: 'Demand Generation', parent: '/services', service: true },
    '/lead-generation-services': { name: 'B2B Lead Generation', parent: '/services', service: true },
    '/best-data-enrichment-services-and-agencies': { name: 'Data Enrichment Services', parent: '/services', service: true },
    '/intent-data': { name: 'Intent Data Solutions', parent: '/services', service: true },
    '/appointment-setting': { name: 'Appointment Setting', parent: '/services', service: true },
    '/exhibitors-data': { name: 'Exhibitors Data', parent: '/services', service: true },
    '/technographic-data': { name: 'Technographic Data', service: true },
    '/industries/finance': { name: 'Finance Industry' },
    '/industries/healthcare': { name: 'Healthcare Industry' },
    '/industries/manufacturing': { name: 'Manufacturing Industry' },
    '/industries/saas': { name: 'SaaS Industry' },
    '/industries/technology': { name: 'Technology Industry' },
    '/blog': { name: 'Blog', type: 'CollectionPage' },
    '/sitemap': { name: 'Sitemap' },
    '/privacy-policy': { name: 'Privacy Policy' },
};

export const absolute = path => `${SITE_URL}${publicPath(path)}`;
// Sitemap metadata for the static routes, keyed by the same paths as PAGES.
// `source` is the page component, used by scripts/generate-sitemap.mjs to
// read a real <lastmod> from git instead of stamping every URL with one
// hand-typed date. A path listed in PAGES but absent here is deliberately
// kept out of sitemap.xml: /sitemap is an HTML sitemap for people, and
// search engines already have sitemap.xml.
const SITEMAP_META = {
    '/': { source: 'src/pages/Home.jsx', changefreq: 'weekly', priority: '1.0' },

    '/about-us': { source: 'src/pages/About.jsx', changefreq: 'monthly', priority: '0.8' },
    '/features': { source: 'src/pages/Features.jsx', changefreq: 'monthly', priority: '0.8' },
    '/services': { source: 'src/pages/Services.jsx', changefreq: 'weekly', priority: '0.9' },
    '/contact': { source: 'src/pages/Contact.jsx', changefreq: 'monthly', priority: '0.7' },

    '/b2b-demand-generation': { source: 'src/pages/DemandGeneration.jsx', changefreq: 'weekly', priority: '0.9' },
    '/lead-generation-services': { source: 'src/pages/B2BLeadGeneration.jsx', changefreq: 'weekly', priority: '0.9' },
    '/best-data-enrichment-services-and-agencies': { source: 'src/pages/DataEnrichment.jsx', changefreq: 'monthly', priority: '0.8' },
    '/intent-data': { source: 'src/pages/IntentData.jsx', changefreq: 'monthly', priority: '0.8' },
    '/appointment-setting': { source: 'src/pages/AppointmentSetting.jsx', changefreq: 'monthly', priority: '0.8' },
    '/exhibitors-data': { source: 'src/pages/ExhibitorsData.jsx', changefreq: 'monthly', priority: '0.8' },
    '/technographic-data': { source: 'src/pages/TechnographicData.jsx', changefreq: 'monthly', priority: '0.7' },

    '/industries/finance': { source: 'src/pages/industries/FinanceIndustry.jsx', changefreq: 'monthly', priority: '0.7' },
    '/industries/healthcare': { source: 'src/pages/industries/HealthcareIndustry.jsx', changefreq: 'monthly', priority: '0.7' },
    '/industries/manufacturing': { source: 'src/pages/industries/ManufacturingIndustry.jsx', changefreq: 'monthly', priority: '0.7' },
    '/industries/saas': { source: 'src/pages/industries/SaaSIndustry.jsx', changefreq: 'monthly', priority: '0.7' },
    '/industries/technology': { source: 'src/pages/industries/TechnologyIndustry.jsx', changefreq: 'monthly', priority: '0.7' },

    '/blog': { source: 'src/pages/Blog.jsx', changefreq: 'weekly', priority: '0.8' },
    '/privacy-policy': { source: 'src/pages/PrivacyPolicy.jsx', changefreq: 'yearly', priority: '0.3' },
};

// Ordered list of the static URLs that belong in sitemap.xml.
export const SITEMAP_PAGES = Object.entries(SITEMAP_META).map(
    ([path, meta]) => ({ path, ...meta })
);


// items: [{ name, path }] ordered from the homepage down to the current page.
export const breadcrumbNode = (items, id) => ({
    '@type': 'BreadcrumbList',
    '@id': id,
    itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: absolute(item.path),
    })),
});

// faqs: [{ q, a }] — must be the same questions and answers shown on the page.
export const faqNode = (faqs, id) => ({
    '@type': 'FAQPage',
    '@id': id,
    mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
    })),
});

const trail = path => {
    const page = PAGES[path];
    const up = page.parent ? trail(page.parent) : [{ name: 'Home', path: '/' }];
    return [...up, { name: page.name, path }];
};

// Returns the JSON-LD string for a static page, ready for a
// <script type="application/ld+json"> tag inside <Helmet>.
export const pageSchema = (path, { faqs } = {}) => {
    const page = PAGES[path];
    const url = absolute(path);
    const webPage = {
        '@type': page.type || 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.name,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        inLanguage: 'en',
    };
    const graph = [webPage];

    if (path !== '/') {
        webPage.breadcrumb = { '@id': `${url}#breadcrumb` };
        graph.push(breadcrumbNode(trail(path), `${url}#breadcrumb`));
    }
    if (page.service) {
        webPage.mainEntity = { '@id': `${url}#service` };
        graph.push({
            '@type': 'Service',
            '@id': `${url}#service`,
            name: page.name,
            serviceType: page.name,
            url,
            provider: { '@id': ORG_ID },
        });
    }
    if (faqs && faqs.length) {
        graph.push(faqNode(faqs, `${url}#faq`));
    }

    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
};
