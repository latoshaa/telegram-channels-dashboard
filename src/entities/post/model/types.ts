export type PostStatus = 'PENDING' | 'PUBLISHED' | 'DRAFT';

export interface Post {
  id: string;
  channelId: string;
  title: string;
  content: string;
  status: PostStatus;
  createdAt: string;
}