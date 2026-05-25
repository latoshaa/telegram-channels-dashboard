import React from 'react';
import styles from './StatusBadge.module.scss';
import type { PostStatus } from '../../../post/model/types';
import type { ChannelMode } from '../../model/types';

type BadgeType = PostStatus | ChannelMode;

interface StatusBadgeProps {
  type: BadgeType;
}

const typeToLabel: Record<BadgeType, string> = {
  PENDING: 'Pending',
  PUBLISHED: 'Published',
  DRAFT: 'Draft',
  AUTOPOSTING: 'Autoposting',
  PREMODERATION: 'Premoderation'
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ type }) => {
  const badgeClass = `${styles.badge} ${styles[`badge${type.charAt(0) + type.slice(1).toLowerCase()}`]}`;

  return (
    <span className={badgeClass}>
      {typeToLabel[type]}
    </span>
  );
}