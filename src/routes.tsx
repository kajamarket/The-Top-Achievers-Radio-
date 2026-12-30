import React from 'react';
import type { RouteRecord } from 'vite-react-ssg';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { LiveStreamPage } from './pages/LiveStreamPage';
import { SchedulePage } from './pages/SchedulePage';
import { ArchivesPage } from './pages/ArchivesPage';
import { ShowDetailPage, getStaticPaths as getShowPaths } from './pages/ShowDetailPage';
import { GenreArchivesPage } from './pages/GenreArchivesPage';
import { PlaylistArchivesPage } from './pages/PlaylistArchivesPage';
import { PlaylistDetailPage, getStaticPaths as getPlaylistPaths } from './pages/PlaylistDetailPage';
import { SlugPage, getStaticPaths as getSlugPaths } from './pages/SlugPage';
import { SearchPage } from './pages/SearchPage';
import { ContactPage } from './pages/ContactPage';
import { BlogListPage } from './pages/BlogListPage';
import { ArticlePage, getStaticPaths as getArticlePaths } from './pages/ArticlePage';
import { CategoryPage, getStaticPaths as getCategoryPaths } from './pages/CategoryPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { posts } from './data/posts';

const totalPages = Math.max(1, Math.ceil(posts.length / 9));
const paginationPaths = Array.from({ length: totalPages }, (_, i) => `/blog/page/${i + 1}`);

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'programs', element: <ProgramsPage /> },
      { path: 'live-stream', element: <LiveStreamPage /> },
      { path: 'schedule', element: <SchedulePage /> },
      { path: 'archives', element: <ArchivesPage /> },
      {
        path: 'show/:slug',
        element: <ShowDetailPage />,
        getStaticPaths: getShowPaths,
      },
      { path: 'genre-archives', element: <GenreArchivesPage /> },
      { path: 'playlist-archives', element: <PlaylistArchivesPage /> },
      {
        path: 'playlist/:slug',
        element: <PlaylistDetailPage />,
        getStaticPaths: getPlaylistPaths,
      },
      { path: 'search', element: <SearchPage /> },
      { path: 'contact', element: <ContactPage /> },
      // Keep legacy blog/category routes working
      { path: 'blog', element: <BlogListPage /> },
      {
        path: 'blog/page/:n',
        element: <BlogListPage />,
        getStaticPaths: () => paginationPaths,
      },
      {
        path: 'blog/:slug',
        element: <ArticlePage />,
        getStaticPaths: getArticlePaths,
      },
      {
        path: 'category/:slug',
        element: <CategoryPage />,
        getStaticPaths: getCategoryPaths,
      },
      // Dynamic top-level slugs (3 feature posts + 10 home podcast series)
      {
        path: ':slug',
        element: <SlugPage />,
        getStaticPaths: getSlugPaths,
      },
      { path: '404', element: <NotFoundPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
