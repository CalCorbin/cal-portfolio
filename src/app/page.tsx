import Landing from '../components/Landing/Landing';
import {
  PROFILE_DESCRIPTION,
  PROFILE_IMAGE,
  PROFILE_JSON_LD,
  PROFILE_TITLE,
  SITE_URL,
} from '../constants/profile';
import { JsonLd, pageMetadata } from './seo';

export const metadata = pageMetadata({
  title: PROFILE_TITLE,
  description: PROFILE_DESCRIPTION,
  image: PROFILE_IMAGE,
  url: SITE_URL,
});

const LandingPage = () => (
  <>
    <JsonLd data={PROFILE_JSON_LD} />
    <Landing />
  </>
);

export default LandingPage;
