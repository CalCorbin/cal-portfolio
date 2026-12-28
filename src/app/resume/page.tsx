import Resume from '../../components/Resume/Resume';
import { PROFILE_IMAGE } from '../../constants/profile';
import { RESUME_SUMMARY } from '../../constants/resume';
import ROUTES from '../../constants/routes';
import { JsonLd, pageMetadata, webPageJsonLd } from '../seo';

const seo = {
  title: 'Résumé | Cal Corbin',
  description: `Cal Corbin, senior software engineer. ${RESUME_SUMMARY}`,
  image: PROFILE_IMAGE,
  url: `https://calcorbin.com${ROUTES.RESUME}`,
};

export const metadata = pageMetadata(seo);

const ResumePage = () => (
  <>
    <JsonLd data={webPageJsonLd(seo)} />
    <Resume />
  </>
);

export default ResumePage;
