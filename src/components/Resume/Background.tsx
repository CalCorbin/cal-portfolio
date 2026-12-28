import {
  RESUME_EDUCATION,
  RESUME_PROJECTS,
  RESUME_SKILLS,
} from '../../constants/resume';
import styles from './Resume.module.css';
import Section from './Section';

const Background = () => (
  <>
    <Section id="skills" title="skills">
      <dl className={styles.skills}>
        {RESUME_SKILLS.map(({ group, items }) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
    </Section>
    <Section id="education" title="education">
      <p className={styles.education}>
        {RESUME_EDUCATION.degree}{' '}
        <span className={styles.org}>{RESUME_EDUCATION.school}</span>
      </p>
    </Section>
    <Section id="projects" title="projects">
      <ul className={styles.projects}>
        {RESUME_PROJECTS.map((project) => (
          <li key={project.name}>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <a className={styles.inline} href={project.href}>
              {project.linkText}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  </>
);

export default Background;
