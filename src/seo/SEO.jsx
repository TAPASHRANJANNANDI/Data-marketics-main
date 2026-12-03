import { Helmet } from "react-helmet";
import { SITE_URL, seoData } from "./seoData";

const DEFAULT_ROBOTS = "index, follow";

const buildCanonical = (path) => {
  if (path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.replace(/\/+$/, "")}`;
};

export default function SEO({ page }) {
  const { title, description, keywords, path, type, robots, ogTitle, ogDescription } = seoData[page];
  const url = buildCanonical(path);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      {robots && robots !== DEFAULT_ROBOTS && <meta name="robots" content={robots} />}
      <link rel="canonical" href={url} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={ogTitle} />
      <meta property="og:description" content={ogDescription} />
      <meta property="og:url" content={url} />
    </Helmet>
  );
}
