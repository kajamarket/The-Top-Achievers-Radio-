import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AudioProvider } from '../context/AudioContext';
import { InnerHeader, PersistentMiniPlayer, StationFooter } from './SiteChrome';

const SCENE_PATHS = new Set(['/', '/archives', '/archives/']);

const LayoutShell: React.FC = () => {
  const { pathname } = useLocation();
  const isSceneRoute = SCENE_PATHS.has(pathname);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#e9e9ec] text-[#17181c] flex flex-col">
      {!isSceneRoute && <InnerHeader />}
      <main className="flex-1">
        <Outlet />
      </main>
      <StationFooter />
      <PersistentMiniPlayer />
    </div>
  );
};

export const Layout: React.FC = () => {
  return (
    <AudioProvider>
      <LayoutShell />
    </AudioProvider>
  );
};
