import { faDownload } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { RESUME_PDF } from '../../constants/resume';
import styles from './Resume.module.css';

const DownloadLink = () => (
  <a className={styles.download} href={RESUME_PDF} download>
    <FontAwesomeIcon icon={faDownload} />
    download pdf
  </a>
);

export default DownloadLink;
