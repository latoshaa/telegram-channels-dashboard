import React from 'react';
import styles from './PostFilters.module.scss';
import { useUIStore } from '../../shared/store/uiStore';
import type { PostStatus } from '../../entities/post/model/types';

export const PostFilters: React.FC = () => {
  const { statusFilter, searchQuery, setStatusFilter, setSearchQuery } = useUIStore();

  return (
    <div className={styles.filters}>
      <input
        type="text"
        className={styles.filtersSearch}
        placeholder="Search posts by title..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      
      <select
        className={styles.filtersSelect}
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value as PostStatus | 'ALL')}
      >
        <option value="ALL">All Status</option>
        <option value="PENDING">Pending</option>
        <option value="PUBLISHED">Published</option>
        <option value="DRAFT">Draft</option>
      </select>
    </div>
  )
}