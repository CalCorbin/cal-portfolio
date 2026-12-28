import { faHome } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';

import SearchBar from '../SearchBar/SearchBar';
import styles from './NavBar.module.css';

const NavBar = ({ query }: { query?: string }) => {
  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.homeButton}>
        <FontAwesomeIcon
          icon={faHome}
          className={styles.homeIcon}
          data-testid="home-icon"
        />
      </Link>
      <SearchBar query={query} />
    </nav>
  );
};

export default NavBar;
