import React, { useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import styles from './PostDrawer.module.scss';
import { useUIStore } from '../../shared/store/uiStore';
import { fetchPostsByChannel, deletePost } from '../../entities/channel/api/mockApi';
import { PostCard } from '../../entities/post/ui/PostCard/PostCard';
import { PostSkeleton } from '../../entities/post/ui/PostSkeleton/PostSkeleton';
import { PostFilters } from '../PostFilters/PostFilters';
import { EmptyState } from '../../shared/ui/EmptyState/EmptyState';
import type { Post } from '../../entities/post/model/types';
import { useDebounce } from '../../shared/lib/useDebounce';

export const PostDrawer: React.FC = () => {
  const { 
    selectedChannelId, 
    isDrawerOpen, 
    closeDrawer, 
    statusFilter, 
    searchQuery
  } = useUIStore();

  const queryClient = useQueryClient();
  const debouncedSearch = useDebounce(searchQuery, 300);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDrawer();
      }
    };

    if (isDrawerOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isDrawerOpen, closeDrawer])

  const {
    data: posts,
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['posts', selectedChannelId],
    queryFn: () => fetchPostsByChannel(selectedChannelId!),
    enabled: !!selectedChannelId,
    staleTime: 30000,
    gcTime: 5 * 60 * 1000
  });

  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onMutate: async (postId: string) => {
      await queryClient.cancelQueries({ queryKey: ['posts', selectedChannelId] });
      
      const previousPosts = queryClient.getQueryData<Post[]>(['posts', selectedChannelId]);
      
      queryClient.setQueryData<Post[]>(['posts', selectedChannelId], (old) => 
        old?.filter(post => post.id !== postId) ?? []
      );

      return { previousPosts };
    },
    onError: (_error, _postId, context) => {
      if (context?.previousPosts) {
        queryClient.setQueryData(['posts', selectedChannelId], context.previousPosts);
      }
    },
    onSettled: () => {
    }
  });

  if (!isDrawerOpen) return null;

  const filteredPosts = posts?.filter(post => {
    const matchesStatus = statusFilter === 'ALL' || post.status === statusFilter;
    const matchesSearch = post.title.toLowerCase().includes(debouncedSearch.toLowerCase());
    return matchesStatus && matchesSearch;
  }) ?? []

  const getEmptyMessage = () => {
    if (!posts || posts.length === 0) {
      return {
        icon: '📝',
        title: 'No posts yet',
        description: 'This channel doesn\'t have any posts yet.'
      };
    }
    if (filteredPosts.length === 0) {
      return {
        icon: '🔍',
        title: 'No posts found',
        description: 'Try adjusting your filters or search query.'
      };
    }
    return null;
  }

  const emptyMessage = getEmptyMessage();

  return (
    <>
      <div className={styles.overlay} onClick={closeDrawer} />
      <div className={styles.drawer}>
        <div className={styles.drawerHeader}>
          <h2>Channel Posts</h2>
          <button className={styles.drawerCloseBtn} onClick={closeDrawer}>
            ✕
          </button>
        </div>

        <div className={styles.drawerContent}>
          <PostFilters />

          {isLoading && (
            <div>
              {Array.from({ length: 4 }, (_, i) => (
                <PostSkeleton key={i} />
              ))}
            </div>
          )}

          {error && (
            <div className={styles.drawerError}>
              <h3>Failed to load posts</h3>
              <button onClick={() => refetch()}>Retry</button>
            </div>
          )}

          {!isLoading && !error && emptyMessage && (
            <EmptyState 
              icon={emptyMessage.icon}
              title={emptyMessage.title}
              description={emptyMessage.description}
            />
          )}

          {!isLoading && !error && filteredPosts.length > 0 && (
            <div className={styles.drawerPosts}>
              {filteredPosts.map(post => (
                <PostCard
                  key={post.id}
                  post={post}
                  onDelete={(postId) => deleteMutation.mutate(postId)}
                  isDeleting={deleteMutation.isPending && deleteMutation.variables === post.id}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}