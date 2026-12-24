// Public URL form of each route.
//
// Routes are looked up everywhere by their bare path ('/services'). Most
// pages are published at that bare path, but the pages listed below are
// published with a trailing slash, as the SEO metadata update specifies.
// Every canonical, og:url, sitemap <loc>, schema URL and internal link goes
// through publicPath() so all of them agree with each other and with the
// server redirects in nginx.conf and public/.htaccess.
export const TRAILING_SLASH_ROUTES = new Set([
  '/services',
  '/lead-generation-services',
  '/best-data-enrichment-services-and-agencies',
]);

// '/services/' -> '/services'; '/' stays '/'.
export const routeKey = (path) =>
  path === '/' ? '/' : path.replace(/\/+$/, '');

// '/services' -> '/services/'; '/intent-data' -> '/intent-data'.
export const publicPath = (path) => {
  const key = routeKey(path);
  return TRAILING_SLASH_ROUTES.has(key) ? `${key}/` : key;
};
