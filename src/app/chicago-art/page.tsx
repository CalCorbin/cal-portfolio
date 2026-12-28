import ArtSearchLanding from '../../components/ChicagoArt/ArtSearchLanding';
import { JsonLd, pageMetadata, webPageJsonLd } from '../seo';

const seo = {
  title: 'Chicago Art Institute Explorer',
  description: 'Explore the Chicago Art Institute public collection data',
  image: 'https://images.pexels.com/photos/1563259/pexels-photo-1563259.jpeg',
  url: 'https://calcorbin.com/chicago-art',
};

export const metadata = pageMetadata(seo);

const ArtSearchLandingPage = () => (
  <>
    <JsonLd data={webPageJsonLd(seo)} />
    <ArtSearchLanding />
  </>
);

export default ArtSearchLandingPage;
