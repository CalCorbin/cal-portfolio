import {
  faGithub,
  faLinkedin,
  faDiscord,
} from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';

import Card from '../../components/Card/Card';
import ContactModal from '../../components/ContactModal/ContactModal';
import Talks from '../../components/Landing/Talks/Talks';
import {
  GITHUB_URL,
  LINKEDIN_URL,
  PROFILE_DESCRIPTION,
  PROFILE_IMAGE,
  PROFILE_JSON_LD,
  PROFILE_TITLE,
  SITE_URL,
} from '../../constants/profile';
import PROJECTS from '../../constants/projects';
import MetaDataTags from '../MetaDataTags/MetaDataTags';
import styles from './Landing.module.css';

const Landing = () => {
  return (
    <div data-testid="landing-page" className={styles.landing}>
      <MetaDataTags
        title={PROFILE_TITLE}
        description={PROFILE_DESCRIPTION}
        image={PROFILE_IMAGE}
        url={SITE_URL}
        jsonLd={PROFILE_JSON_LD}
      />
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
      </header>
      <section data-testid="bio-section" className={styles.bioSection}>
        <p className={styles.bioText}>
          Full-stack senior software engineer with 7+ years of experience
          building web applications with React, JavaScript, Go, and Python. I
          specialize in modernizing legacy systems, implementing comprehensive
          testing strategies, and creating enjoyable developer experiences that
          scale.
        </p>
      </section>
      <Talks />
      <h2>projects</h2>
      <div data-testid="projects-section" className={styles.projectsContainer}>
        {PROJECTS.map((project) => (
          <Card key={project.id} data={project} />
        ))}
      </div>
      <ContactModal />
    </div>
  );
};

export default Landing;
