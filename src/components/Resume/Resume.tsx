import { GITHUB_URL, LINKEDIN_URL } from '../../constants/profile';
import { RESUME_LOCATION, RESUME_SUMMARY } from '../../constants/resume';
import ROUTES from '../../constants/routes';
import ArrowLink from './ArrowLink';
import Background from './Background';
import DownloadLink from './DownloadLink';
import Experience from './Experience';
import styles from './Resume.module.css';

const CONTACTS = [
  { label: 'calcorbin@gmail.com', href: 'mailto:calcorbin@gmail.com' },
  { label: 'github.com/CalCorbin', href: GITHUB_URL },
  { label: 'linkedin.com/in/calcorbin', href: LINKEDIN_URL },
];

const Resume = () => (
  <div data-testid="resume-page" className={styles.page}>
    <nav aria-label="résumé" className={styles.bar}>
      <ArrowLink href={ROUTES.LANDING}>cal corbin</ArrowLink>
      <DownloadLink />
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
      <DownloadLink />
      <ArrowLink href={`${ROUTES.LANDING}#projects`}>
        see the projects
      </ArrowLink>
    </footer>
  </div>
);

export default Resume;
