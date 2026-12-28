import { RESUME_ROLES } from '../../constants/resume';
import styles from './Resume.module.css';
import Section from './Section';

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const monthLabel = (isoMonth: string) => {
  const [year, month] = isoMonth.split('-');
  return `${MONTHS[Number(month) - 1]} ${year}`;
};

const Experience = () => (
  <Section id="experience" title="experience">
    {RESUME_ROLES.map((role) => (
      <article
        key={`${role.company}-${role.startDate}`}
        className={styles.role}
      >
        <header className={styles.roleHead}>
          <h3>
            {role.title} <span className={styles.org}>{role.company}</span>
          </h3>
          <p className={styles.dates}>
            <time dateTime={role.startDate}>{monthLabel(role.startDate)}</time>
            {' – '}
            {role.endDate ? (
              <time dateTime={role.endDate}>{monthLabel(role.endDate)}</time>
            ) : (
              'Present'
            )}
          </p>
        </header>
        <ul className={styles.highlights}>
          {role.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </article>
    ))}
  </Section>
);

export default Experience;
