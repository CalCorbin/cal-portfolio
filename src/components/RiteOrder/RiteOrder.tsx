import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { RITE_ORDER_LEDE } from '../../constants/riteOrder';
import ROUTES from '../../constants/routes';
import LiveLink from './LiveLink';
import styles from './RiteOrder.module.css';
import Stage from './Stage';
import WriteUp from './WriteUp';

const RiteOrder = () => (
  <div data-testid="rite-order-page" className={styles.page}>
    <nav className={styles.topNav}>
      <a className={styles.home} href={ROUTES.LANDING}>
        <FontAwesomeIcon icon={faArrowLeft} />
        all projects
      </a>
    </nav>
    <header className={styles.header}>
      <h1>rite order</h1>
      <p className={styles.lede}>{RITE_ORDER_LEDE}</p>
      <LiveLink />
    </header>
    <Stage />
    <WriteUp />
    <footer className={styles.close}>
      <LiveLink />
      <a className={styles.home} href={ROUTES.LANDING}>
        back to all projects
      </a>
    </footer>
  </div>
);

export default RiteOrder;
