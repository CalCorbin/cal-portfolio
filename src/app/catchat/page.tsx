import CatChat from '../../components/CatChat/CatChat';
import PROJECTS from '../../constants/projects';
import ROUTES from '../../constants/routes';
import { JsonLd, pageMetadata, webPageJsonLd } from '../seo';

const catChat = PROJECTS.find((project) => project.link === ROUTES.CATCHAT);
if (!catChat) throw new Error('PROJECTS has no Cat Chat entry');

const seo = {
  title: catChat.title,
  description: catChat.description,
  image: catChat.img,
  url: `https://calcorbin.com${catChat.link}`,
};

export const metadata = pageMetadata(seo);

const CatChatPage = () => (
  <>
    <JsonLd data={webPageJsonLd(seo)} />
    <CatChat />
  </>
);

export default CatChatPage;
