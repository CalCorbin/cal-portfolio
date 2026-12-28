import PROJECTS, { PROJECT_GROUPS } from '../../../constants/projects';
import Card from '../../Card/Card';
import styles from './Projects.module.css';

const Projects = () => (
  <div id="projects" data-testid="projects-section" className={styles.projects}>
    {PROJECT_GROUPS.map((group) => (
      <section
        key={group.kind}
        data-testid={`projects-${group.kind}`}
        aria-labelledby={`projects-${group.kind}-heading`}
        className={styles.projectGroup}
      >
        <h2 id={`projects-${group.kind}-heading`}>{group.heading}</h2>
        {group.blurb ? (
          <p className={styles.groupBlurb}>{group.blurb}</p>
        ) : null}
        <div className={styles.projectsContainer}>
          {PROJECTS.filter((project) => project.kind === group.kind).map(
            (project) => (
              <Card key={project.id} data={project} />
            )
          )}
        </div>
      </section>
    ))}
  </div>
);

export default Projects;
