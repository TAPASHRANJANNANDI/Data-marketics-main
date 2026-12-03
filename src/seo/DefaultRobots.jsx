import { Helmet } from 'react-helmet';

export const DEFAULT_ROBOTS = 'index, follow';

// The site-wide robots directive, rendered through React Helmet so it is
// replaced on in-app navigation instead of staying next to a page's own
// directive. Pages that need another one (Thank You, 404) render their own
// robots tag, which takes precedence over this app-level default.
export default function DefaultRobots() {
  return (
    <Helmet>
      <meta name="robots" content={DEFAULT_ROBOTS} />
    </Helmet>
  );
}
