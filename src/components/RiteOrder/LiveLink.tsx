import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { RITE_ORDER_URL } from '../../constants/riteOrder';
import styles from './RiteOrder.module.css';

const LiveLink = () => (
  <a className={styles.live} href={RITE_ORDER_URL}>
    open riteorder.com
    <FontAwesomeIcon icon={faArrowRight} />
  </a>
);

export default LiveLink;
