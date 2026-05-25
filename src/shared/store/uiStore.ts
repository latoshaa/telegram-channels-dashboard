import { create } from 'zustand';
import type { PostStatus } from '../../entities/post/model/types';

interface UIState {
  selectedChannelId: string | null;
  isDrawerOpen: boolean;
  statusFilter: PostStatus | 'ALL';
  searchQuery: string;

  openDrawer: (channelId: string) => void;
  closeDrawer: () => void;
  setStatusFilter: (filter: PostStatus | 'ALL') => void;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  selectedChannelId: null,
  isDrawerOpen: false,
  statusFilter: 'ALL',
  searchQuery: '',

  openDrawer: (channelId: string) => 
    set({ selectedChannelId: channelId, isDrawerOpen: true }),
  
  closeDrawer: () => 
    set({ 
      isDrawerOpen: false,
      statusFilter: 'ALL',
      searchQuery: ''
    }),
  
  setStatusFilter: (filter: PostStatus | 'ALL') => 
    set({ statusFilter: filter }),
  
  setSearchQuery: (query: string) => 
    set({ searchQuery: query }),
  
  resetFilters: () => 
    set({ 
      statusFilter: 'ALL',
      searchQuery: ''
    })
}))