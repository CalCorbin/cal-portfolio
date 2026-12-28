import RiteOrder from '../../components/RiteOrder/RiteOrder';
import { RITE_ORDER_IMAGE, RITE_ORDER_LEDE } from '../../constants/riteOrder';
import ROUTES from '../../constants/routes';
import { JsonLd, pageMetadata, webPageJsonLd } from '../seo';

const seo = {
  title: 'Rite Order case study | Cal Corbin',
  description: RITE_ORDER_LEDE,
  image: `https://calcorbin.com${RITE_ORDER_IMAGE.src}`,
  url: `https://calcorbin.com${ROUTES.RITEORDER}`,
};

export const metadata = pageMetadata(seo);

const RiteOrderPage = () => (
  <>
    <JsonLd data={webPageJsonLd(seo)} />
    <RiteOrder />
  </>
);

export default RiteOrderPage;
