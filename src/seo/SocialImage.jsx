import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import { socialImageFor, socialImageTags } from './socialImages';

// Renders the current page's social-image tags so React Helmet replaces them
// on every in-app navigation (and removes them on pages that have none).
export default function SocialImage() {
  const { pathname } = useLocation();
  const image = socialImageFor(pathname);
  if (!image) return null;

  return (
    <Helmet>
      {socialImageTags(image).map(([attribute, key, value]) => (
        <meta key={key} {...{ [attribute]: key }} content={value} />
      ))}
    </Helmet>
  );
}
