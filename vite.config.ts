import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

const SHOW_SLUGS = [
  'morning-grace-devotional',
  'worship-and-praise-hour',
  'bible-study-deep-dive',
  'prayer-and-intercession-altar',
  'christian-news-brief',
  'just-music',
  'youth-ignite',
  'kingdom-perspectives',
  'mission-field-dispatch',
  'hymns-of-the-ages',
  'contemporary-gospel-mix',
  'evening-psalms',
  'upcoming-gospel-artists',
  'sunday-sanctuary',
  'family-and-faith',
  'choir-and-symphony',
  'wisdom-for-leaders',
  'campus-revival',
  'testimony-live',
  'gospel-classics',
  'outreach-stories',
  'night-watch-prayers',
];

const SERIES_SLUGS = [
  'mission-and-outreach',
  'christian-news-and-current-events',
  'youth-and-young-adults',
  'prayer-and-meditation',
  'talk-shows-and-discussions',
  'classical-and-traditional',
  'devotional-and-inspirational',
  'contemporary-christian-music-ccm',
  'bible-study-and-teaching',
  'worship-and-praise',
];

const FEATURE_SLUGS = [
  'easy-to-listen-to-any-time-and-any-where',
  'easy-to-listen-to-any-time-and-any-where-2',
  'easy-to-listen-to-any-time-and-any-where-3',
];

const PLAYLIST_SLUGS = [
  'upcoming-gospel-artists',
  'morning-worship-essentials',
  'evening-reflection-psalms',
];

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      outDir: 'dist',
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      allowedHosts: true,
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    ssgOptions: {
      dirStyle: 'nested',
      mock: true,
      async includedRoutes(paths) {
        const allRoutes = new Set([
          '/',
          '/about/',
          '/programs/',
          '/live-stream/',
          '/schedule/',
          '/archives/',
          '/genre-archives/',
          '/playlist-archives/',
          '/search/',
          '/contact/',
          '/blog/',
          '/404/',
          ...paths,
        ]);

        for (const s of SHOW_SLUGS) allRoutes.add(`/show/${s}/`);
        for (const c of SERIES_SLUGS) allRoutes.add(`/${c}/`);
        for (const f of FEATURE_SLUGS) allRoutes.add(`/${f}/`);
        for (const p of PLAYLIST_SLUGS) allRoutes.add(`/playlist/${p}/`);

        return Array.from(allRoutes);
      },
    },
  };
});
