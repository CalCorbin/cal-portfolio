import styles from './CardSkeleton.module.css';

const SKELETON_KEYS = Array.from(
  { length: 12 },
  (_, position) => `card-skeleton-${position}`
);

const LoadingSkeleton = () => {
  return SKELETON_KEYS.map((key) => (
    <div key={key} className={styles.skeletonCard} data-testid="card-skeleton">
      <div className={styles.skeletonImage} />
      <div className={styles.skeletonTitle} />
      <div className={styles.skeletonArtist} />
    </div>
  ));
};

export default LoadingSkeleton;
