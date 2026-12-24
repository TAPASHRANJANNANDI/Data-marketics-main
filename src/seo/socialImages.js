// Social-image metadata (Open Graph + Twitter) for every page.
// The build writes these tags into each page's HTML (vite.config.mjs) and
// <SocialImage /> renders the same tags in the browser, so the image of a
// previously visited page never stays behind after in-app navigation.
// Blog articles are not listed: BlogPost renders their image tags itself.
import { SEO as technographicSEO } from '../data/technographicSeo.js';

const SITE = 'https://datamarketics.com';

// Pages with their own card at public/og/<slug>.png. The alt text keeps each
// page's original title; the SEO metadata update did not change image text.
export const SOCIAL_IMAGE_ALT = {
  '/': 'Data Marketics — B2B data and lead generation',
  '/about-us': 'About Data Marketics | Business Data and Lead Generation',
  '/features': 'Data and Lead Generation Features | Data Marketics',
  '/services': 'B2B Data and Lead Generation Services | Data Marketics',
  '/contact': 'Contact Data Marketics | Data and Lead Generation Solutions',
  '/b2b-demand-generation': 'Demand Generation Services | Data Marketics',
  '/lead-generation-services': 'B2B Lead Generation Services | Data Marketics',
  '/best-data-enrichment-services-and-agencies': 'Data Enrichment Services | Data Marketics',
  '/intent-data': 'Intent Data and Buyer Insights | Data Marketics',
  '/appointment-setting': 'Appointment Setting Services | Data Marketics',
  '/exhibitors-data': 'Exhibitor Data and Prospecting Solutions | Data Marketics',
  '/industries/finance': 'Finance Industry Leads and Business Data | Data Marketics',
  '/industries/healthcare': 'Healthcare Leads and Business Data | Data Marketics',
  '/industries/manufacturing': 'Manufacturing Leads and Company Data | Data Marketics',
  '/industries/saas': 'SaaS Leads and Contact Data | Data Marketics',
  '/industries/technology': 'Technology Leads and Contact Data | Data Marketics',
  '/blog': 'B2B Lead Generation and Data Insights Blog | Data Marketics',
  '/privacy-policy': 'Privacy Policy | Data Marketics',
  '/technographic-data': technographicSEO.title,
};

// The site-wide banner from index.html, for pages without a card of their own.
export const DEFAULT_SOCIAL_IMAGE = {
  url: `${SITE}/og-banner.png`,
  type: 'image/png',
  width: '1734',
  height: '907',
  alt: 'Data Marketics B2B Lead Generation Services Banner',
};
const DEFAULT_IMAGE_PAGES = new Set(['/sitemap']);

export const ogImageSlug = (route) =>
  route === '/' ? 'home' : route.replace(/^\//, '').replace(/\//g, '-');

const normalize = (pathname) =>
  pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

// The image for a page, or null when the page has no social image tags
// (Thank You, 404) or renders its own (blog articles).
export const socialImageFor = (pathname) => {
  const route = normalize(pathname);
  const alt = SOCIAL_IMAGE_ALT[route];
  if (alt) {
    return {
      url: `${SITE}/og/${ogImageSlug(route)}.png`,
      type: 'image/png',
      width: '1200',
      height: '630',
      alt,
    };
  }
  return DEFAULT_IMAGE_PAGES.has(route) ? DEFAULT_SOCIAL_IMAGE : null;
};

// [attribute, key, value] for every image tag, in page-source order.
export const socialImageTags = (image) => [
  ['property', 'og:image', image.url],
  ['property', 'og:image:secure_url', image.url],
  ['property', 'og:image:type', image.type],
  ['property', 'og:image:width', image.width],
  ['property', 'og:image:height', image.height],
  ['property', 'og:image:alt', image.alt],
  ['name', 'twitter:image', image.url],
  ['name', 'twitter:image:alt', image.alt],
];
