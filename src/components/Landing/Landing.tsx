import {
  faGithub,
  faLinkedin,
  faDiscord,
} from '@fortawesome/free-brands-svg-icons';
import { faArrowRight, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';

import ContactModal from '../../components/ContactModal/ContactModal';
import Bio from '../../components/Landing/Bio/Bio';
import Projects from '../../components/Landing/Projects/Projects';
import Talks from '../../components/Landing/Talks/Talks';
import { GITHUB_URL, LINKEDIN_URL } from '../../constants/profile';
import ROUTES from '../../constants/routes';
import styles from './Landing.module.css';

const Landing = () => {
  return (
    <div data-testid="landing-page" className={styles.landing}>
      <header data-testid="header-title" className={styles.header}>
        <h1>cal corbin</h1>
        <div data-testid="about-me" className={styles.jobTitle}>
          senior software engineer
        </div>
        <div className={styles.social}>
          <a
            data-testid="cal-email"
            aria-label="Email Cal"
            href="mailto:calcorbin@gmail.com"
          >
            <FontAwesomeIcon size="2x" icon={faEnvelope} />
          </a>
          <a
            data-testid="cal-linkedin"
            aria-label="Cal on LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
            href={LINKEDIN_URL}
          >
            <FontAwesomeIcon size="2x" icon={faLinkedin} />
          </a>
          <a
            data-testid="cal-github"
            aria-label="Cal on GitHub"
            target="_blank"
            rel="noopener noreferrer"
            href={GITHUB_URL}
          >
            <FontAwesomeIcon size="2x" icon={faGithub} />
          </a>
          <a
            data-testid="cal-discord"
            aria-label="Cal on Discord"
            target="_blank"
            rel="noopener noreferrer"
            href="https://discord.com/users/102269541530218496"
          >
            <FontAwesomeIcon size="2x" icon={faDiscord} />
          </a>
        </div>
        <a
          data-testid="cal-email-text"
          className={styles.email}
          href="mailto:calcorbin@gmail.com"
        >
          calcorbin@gmail.com
        </a>
        <a
          data-testid="resume-link"
          className={styles.resume}
          href={ROUTES.RESUME}
        >
          read my résumé
          <FontAwesomeIcon icon={faArrowRight} />
        </a>
      </header>
      <main className={styles.main}>
        <Bio />
        <Talks />
        <Projects />
      </main>
      <ContactModal />
    </div>
  );
};

export default Landing;
