import React from 'react';
import styles from './PostCard.module.scss';
import type { Post } from '../../model/types';
import { StatusBadge } from '../../../channel/ui/StatusBadge/StatusBadge';

interface PostCardProps {
  post: Post;
  onDelete: (postId: string) => void;
  isDeleting: boolean;
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric' 
  });
}
export const PostCard: React.FC<PostCardProps> = ({ post, onDelete, isDeleting }) => {
  return (
    <div className={styles.postCard}>
      <div className={styles.postCardHeader}>
        <h3 className={styles.postCardTitle}>{post.title}</h3>
        <StatusBadge type={post.status} />
      </div>
      
      <p className={styles.postCardContent}>{post.content}</p>
      
      <div className={styles.postCardFooter}>
        <span className={styles.postCardDate}>
          {formatDate(post.createdAt)}
        </span>
        <button
          className={styles.postCardDeleteBtn}
          onClick={() => onDelete(post.id)}
          disabled={isDeleting}
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  )
}