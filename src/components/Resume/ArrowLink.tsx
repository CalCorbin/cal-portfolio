import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import styles from './Resume.module.css';

import type { ReactNode } from 'react';

const ArrowLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => (
  <a className={styles.home} href={href}>
    <FontAwesomeIcon icon={faArrowLeft} />
    {children}
  </a>
);

export default ArrowLink;
