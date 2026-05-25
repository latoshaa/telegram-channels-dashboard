import React from 'react';
import styles from './Skeleton.module.scss';

interface SkeletonProps {
  variant?: 'text' | 'title' | 'avatar' | 'card';
  count?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({ variant = 'text', count = 1 }) => {
  const items = Array.from({ length: count }, (_, i) => i);

  return (
    <>
      {items.map((i) => (
        <div key={i} className={`${styles.skeleton} ${styles[`skeleton${variant.charAt(0).toUpperCase() + variant.slice(1)}`]}`} />
      ))}
    </>
  )
}