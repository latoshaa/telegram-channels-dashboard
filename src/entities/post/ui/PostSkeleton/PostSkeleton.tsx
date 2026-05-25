import React from 'react';
import styles from './PostSkeleton.module.scss';

export const PostSkeleton: React.FC = () => {
  return (
    <div className={styles.postSkeleton}>
      <div className={styles.postSkeletonHeader}>
        <div className={styles.postSkeletonTitle} />
        <div className={styles.postSkeletonBadge} />
      </div>
      
      <div className={styles.postSkeletonContent} />
      <div className={styles.postSkeletonContent} />
      <div className={styles.postSkeletonContent} />
      
      <div className={styles.postSkeletonFooter}>
        <div className={styles.postSkeletonDate} />
        <div className={styles.postSkeletonButton} />
      </div>
    </div>
  )
}