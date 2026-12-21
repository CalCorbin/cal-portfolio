import styles from './Bio.module.css';

const STRENGTHS = [
  'untangling legacy code',
  'test-driven code (TDD) people trust',
  'smoothing out the developer experience',
];

const Bio = () => (
  <section data-testid="bio-section" className={styles.bio}>
    <p className={styles.lead}>
      I do the unglamorous work that makes teams{' '}
      <span className={styles.mark}>faster</span>.
    </p>
    <ul className={styles.strengths}>
      {STRENGTHS.map((strength) => (
        <li key={strength}>{strength}</li>
      ))}
    </ul>
    <p className={styles.stack}>
      A decade of building for the web, mostly in TypeScript, JavaScript, Go,
      and Python.
    </p>
  </section>
);

export default Bio;
