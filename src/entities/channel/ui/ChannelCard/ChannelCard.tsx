import React from 'react';
import styles from './ChannelCard.module.scss';
import type { Channel } from '../../model/types';
import { StatusBadge } from '../StatusBadge/StatusBadge';

interface ChannelCardProps {
  channel: Channel;
  onClick: (channelId: string) => void;
}

const getAvatarColor = (name: string): string => {
  const colors = [
    '#4f46e5', '#7c3aed', '#2563eb', '#0891b2', 
    '#059669', '#d97706', '#dc2626', '#db2777'
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

export const ChannelCard: React.FC<ChannelCardProps> = ({ channel, onClick }) => {
  const firstLetter = channel.name.charAt(0).toUpperCase();
  const avatarColor = getAvatarColor(channel.name);

  return (
    <div className={styles.card} onClick={() => onClick(channel.id)}>
      <div className={styles.cardHeader}>
        <div 
          className={styles.cardAvatar} 
          style={{ backgroundColor: avatarColor }}
        >
          {firstLetter}
        </div>
        <div className={styles.cardInfo}>
          <div className={styles.cardName}>{channel.name}</div>
          <div className={styles.cardMode}>
            <StatusBadge type={channel.mode} />
          </div>
        </div>
      </div>
      
      <div className={styles.cardCounters}>
        <div className={`${styles.cardCounter} ${styles.cardCounterPending}`}>
          <div className={styles.cardCounterValue}>{channel.postsCount.pending}</div>
          <div className={styles.cardCounterLabel}>Pending</div>
        </div>
        <div className={`${styles.cardCounter} ${styles.cardCounterPublished}`}>
          <div className={styles.cardCounterValue}>{channel.postsCount.published}</div>
          <div className={styles.cardCounterLabel}>Published</div>
        </div>
        <div className={`${styles.cardCounter} ${styles.cardCounterDraft}`}>
          <div className={styles.cardCounterValue}>{channel.postsCount.draft}</div>
          <div className={styles.cardCounterLabel}>Draft</div>
        </div>
      </div>
    </div>
  )
}