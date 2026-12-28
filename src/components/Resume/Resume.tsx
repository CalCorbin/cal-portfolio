import { faArrowLeft, faDownload } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { GITHUB_URL, LINKEDIN_URL } from '../../constants/profile';
import {
  RESUME_LOCATION,
  RESUME_PDF,
  RESUME_SUMMARY,
} from '../../constants/resume';
import ROUTES from '../../constants/routes';
import Background from './Background';
import Experience from './Experience';
import styles from './Resume.module.css';

const CONTACTS = [
  { label: 'calcorbin@gmail.com', href: 'mailto:calcorbin@gmail.com' },
  { label: 'github.com/CalCorbin', href: GITHUB_URL },
  { label: 'linkedin.com/in/calcorbin', href: LINKEDIN_URL },
];

const download = (
  <a className={styles.download} href={RESUME_PDF} download>
    <FontAwesomeIcon icon={faDownload} />
    download pdf
  </a>
);

const backHome = (label: string, href: string) => (
  <a className={styles.home} href={href}>
    <FontAwesomeIcon icon={faArrowLeft} />
    {label}
  </a>
);

const Resume = () => (
  <div data-testid="resume-page" className={styles.page}>
    <nav aria-label="résumé" className={styles.bar}>
      {backHome('cal corbin', ROUTES.LANDING)}
      {download}
    </nav>
    <main className={styles.sheet}>
      <header className={styles.header}>
        <h1>cal corbin</h1>
        <p className={styles.title}>senior software engineer</p>
        <p className={styles.location}>{RESUME_LOCATION}</p>
        <ul className={styles.contact}>
          {CONTACTS.map(({ label, href }) => (
            <li key={href}>
              <a className={styles.inline} href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.summary}>{RESUME_SUMMARY}</p>
      </header>
      <Experience />
      <Background />
    </main>
    <footer className={styles.close}>
      {download}
      {backHome('see the projects', `${ROUTES.LANDING}#projects`)}
    </footer>
  </div>
);

export default Resume;
