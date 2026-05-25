import React from 'react';
import { AppProviders } from './providers/AppProviders';
import { ChannelList } from '../widgets/ChannelList';
import { PostDrawer } from '../widgets/PostDrawer';
import './styles/global.scss';

const App: React.FC = () => {
  return (
    <AppProviders>
      <ChannelList />
      <PostDrawer />
    </AppProviders>
  )
}

export default App
