import React from 'react';
import { useQuery } from '@tanstack/react-query';
import styles from './ChannelList.module.scss';
import { fetchChannels } from '../../entities/channel/api';
import { ChannelCard } from '../../entities/channel/ui/ChannelCard';
import { Skeleton } from '../../shared/ui/Skeleton';
import { useUIStore } from '../../shared/store';

export const ChannelList: React.FC = () => {
  const openDrawer = useUIStore((state) => state.openDrawer);

  const { 
    data: channels, 
    isLoading, 
    error, 
    refetch 
  } = useQuery({
    queryKey: ['channels'],
    queryFn: fetchChannels,
    staleTime: 30000,
    gcTime: 5 * 60 * 1000
  });

  if (isLoading) {
    return (
      <div className={styles.container}>
        <Skeleton variant="title" />
        <Skeleton variant="text" />
        <div className={styles.containerGrid}>
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} variant="card" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.containerError}>
          <h3>Failed to load channels</h3>
          <p>Something went wrong while fetching channels.</p>
          <button onClick={() => refetch()}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.containerTitle}>Channels</h1>
      <p className={styles.containerSubtitle}>
        Manage your Telegram channels and their content
      </p>
      
      <div className={styles.containerGrid}>
        {channels?.map(channel => (
          <ChannelCard
            key={channel.id}
            channel={channel}
            onClick={openDrawer}
          />
        ))}
      </div>
    </div>
  )
}