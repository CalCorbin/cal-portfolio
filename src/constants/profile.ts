export const SITE_URL = 'https://calcorbin.com/';

export const LINKEDIN_URL = 'https://www.linkedin.com/in/calcorbin/';

export const GITHUB_URL = 'https://github.com/CalCorbin';

export const PROFILE_TITLE = 'Cal Corbin | Senior Software Engineer';

export const PROFILE_DESCRIPTION =
  'Cal Corbin is a full-stack senior software engineer building web applications with TypeScript, React, Go, and Python, test-first with TDD. Play with his projects and get in touch.';

export const PROFILE_IMAGE = `${SITE_URL}og.png`;

export const PROFILE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: SITE_URL,
  name: PROFILE_TITLE,
  description: PROFILE_DESCRIPTION,
  mainEntity: {
    '@type': 'Person',
    name: 'Cal Corbin',
    jobTitle: 'Senior Software Engineer',
    url: SITE_URL,
    image: `${SITE_URL}cal_headshot.jpg`,
    sameAs: [LINKEDIN_URL, GITHUB_URL],
  },
};
