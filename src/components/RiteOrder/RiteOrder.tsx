import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import {
  RITE_ORDER_IMAGE,
  RITE_ORDER_LEDE,
  RITE_ORDER_URL,
} from '../../constants/riteOrder';
import ROUTES from '../../constants/routes';
import MetaDataTags from '../MetaDataTags/MetaDataTags';
import styles from './RiteOrder.module.css';
import Stage from './Stage';
import WriteUp from './WriteUp';

const RiteOrder = () => (
  <div data-testid="rite-order-page" className={styles.page}>
    <MetaDataTags
      title="Rite Order case study | Cal Corbin"
      description={RITE_ORDER_LEDE}
      image={`https://calcorbin.com${RITE_ORDER_IMAGE.src}`}
      url={`https://calcorbin.com${ROUTES.RITEORDER}`}
    />
    <nav className={styles.topNav}>
      <a className={styles.home} href={ROUTES.LANDING}>
        <FontAwesomeIcon icon={faArrowLeft} />
        all projects
      </a>
    </nav>
    <header className={styles.header}>
      <h1>rite order</h1>
      <p className={styles.lede}>{RITE_ORDER_LEDE}</p>
      <a className={styles.live} href={RITE_ORDER_URL}>
        open riteorder.com
        <FontAwesomeIcon icon={faArrowRight} />
      </a>
    </header>
    <Stage />
    <WriteUp />
    <footer className={styles.close}>
      <a className={styles.live} href={RITE_ORDER_URL}>
        open riteorder.com
        <FontAwesomeIcon icon={faArrowRight} />
      </a>
      <a className={styles.home} href={ROUTES.LANDING}>
        back to all projects
      </a>
    </footer>
  </div>
);

export default RiteOrder;
