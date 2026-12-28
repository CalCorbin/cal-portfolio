import styles from './Resume.module.css';

import type { ReactNode } from 'react';

const Section = ({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) => (
  <section aria-labelledby={id} className={styles.section}>
    <h2 id={id}>{title}</h2>
    {children}
  </section>
);

export default Section;
