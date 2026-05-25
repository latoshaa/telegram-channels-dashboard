export type ChannelMode = 'AUTOPOSTING' | 'PREMODERATION';

export interface PostsCount {
  pending: number;
  published: number;
  draft: number;
}

export interface Channel {
  id: string;
  name: string;
  avatarUrl: string | null;
  mode: ChannelMode;
  postsCount: PostsCount;
}