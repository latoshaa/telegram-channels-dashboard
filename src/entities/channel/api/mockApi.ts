import type { Channel } from '../model/types';
import type { Post, PostStatus } from '../../post/model/types';

const mockChannels: Channel[] = [
  {
    id: 'ch_01',
    name: 'Tech News',
    avatarUrl: null,
    mode: 'AUTOPOSTING',
    postsCount: { pending: 3, published: 12, draft: 2 }
  },
  {
    id: 'ch_02',
    name: 'Marketing Tips',
    avatarUrl: null,
    mode: 'PREMODERATION',
    postsCount: { pending: 5, published: 8, draft: 1 }
  },
  {
    id: 'ch_03',
    name: 'Design Community',
    avatarUrl: null,
    mode: 'AUTOPOSTING',
    postsCount: { pending: 1, published: 15, draft: 3 }
  },
  {
    id: 'ch_04',
    name: 'Startup Hub',
    avatarUrl: null,
    mode: 'PREMODERATION',
    postsCount: { pending: 4, published: 6, draft: 0 }
  },
  {
    id: 'ch_05',
    name: 'Dev Updates',
    avatarUrl: null,
    mode: 'AUTOPOSTING',
    postsCount: { pending: 0, published: 20, draft: 2 }
  },
  {
    id: 'ch_06',
    name: 'Empty Channel',
    avatarUrl: null,
    mode: 'PREMODERATION',
    postsCount: { pending: 0, published: 0, draft: 0 }
  }
];

const generatePosts = (): Post[] => {
  const posts: Post[] = [];
  const statuses: PostStatus[] = ['PENDING', 'PUBLISHED', 'DRAFT'];
  let postId = 1;

  mockChannels.forEach(channel => {
    if (channel.id === 'ch_06') return;

    const postsCount = Math.floor(Math.random() * 5) + 3;

    for (let i = 0; i < postsCount; i++) {
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const daysAgo = Math.floor(Math.random() * 30);
      const date = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

      posts.push({
        id: `post_${String(postId).padStart(3, '0')}`,
        channelId: channel.id,
        title: `Post ${postId}: ${generateTitle(status)}`,
        content: generateContent(),
        status,
        createdAt: date.toISOString()
      });

      postId++;
    }
  });

  return posts;
};

const generateTitle = (status: PostStatus): string => {
  const titles = {
    PENDING: [
      'New Feature Announcement',
      'Upcoming Webinar Details',
      'Product Update Review'
    ],
    PUBLISHED: [
      'How to Improve Your Workflow',
      'Best Practices 2024',
      'Community Highlights'
    ],
    DRAFT: [
      'Draft: Team Meeting Notes',
      'Draft: Quarterly Report',
      'Draft: Event Planning'
    ]
  };

  return titles[status][Math.floor(Math.random() * titles[status].length)];
};

const generateContent = (): string => {
  const contents = [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
    'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.'
  ];

  return contents[Math.floor(Math.random() * contents.length)];
};

const mockPosts = generatePosts();

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const shouldFail = () => Math.random() < 0.1; // 10% шанс ошибки

export const fetchChannels = async (): Promise<Channel[]> => {
  await delay(700);

  if (shouldFail()) {
    throw new Error('Failed to fetch channels');
  }

  return mockChannels;
};

export const fetchPostsByChannel = async (channelId: string): Promise<Post[]> => {
  await delay(600);

  if (shouldFail()) {
    throw new Error('Failed to fetch posts');
  }

  return mockPosts.filter(post => post.channelId === channelId);
};

export const deletePost = async (postId: string): Promise<void> => {
  await delay(500);

  if (shouldFail()) {
    throw new Error('Failed to delete post');
  }

  const index = mockPosts.findIndex(post => post.id === postId);
  if (index !== -1) {
    mockPosts.splice(index, 1);
  }
};