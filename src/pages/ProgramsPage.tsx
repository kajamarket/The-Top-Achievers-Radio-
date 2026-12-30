import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { BRAND, SHOWS, GENRES, PLAYLISTS, CATEGORIES } from '../data/radioData';

const ARCHIVE_LINKS = [
  {
    to: '/archives/',
    label: 'Show Archives',
    count: `${SHOWS.length} shows`,
    description:
      'Browse every published broadcast on the interactive Record Wall shelf and searchable text index.',
  },
  {
    to: '/genre-archives/',
    label: 'Genre Archives',
    count: `${GENRES.length} genres`,
    description:
      'Explore station shows grouped by musical and editorial style—from hymns and worship to teaching and news.',
  },
  {
    to: '/playlist-archives/',
    label: 'Playlist Archives',
    count: `${PLAYLISTS.length} playlists`,
    description:
      'Hand-picked music selections including the Upcoming Gospel Artists playlist.',
  },
];

export const ProgramsPage: React.FC = () => {
  return (
    <div className="bg-[#e9e9ec] py-12 md:py-16 px-5 md:px-8">
      <Seo
        title="Programs"
        description={`Explore all programs, archives, genres, and playlists on ${BRAND.name}.`}
        path="/programs/"
        type="website"
        breadcrumbs={[{ name: 'Programs', path: '/programs/' }]}
      />

      <div className="max-w-[1080px] mx-auto bg-white border border-[#17181c]/10 rounded-[6px] p-7 sm:p-12 md:p-14">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-3">
          Programming Directory
        </p>
        <h1 className="text-[36px] md:text-[46px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#17181c] mb-4">
          Programs & Archives
        </h1>
        <p className="text-[16px] text-[#17181c]/68 leading-relaxed max-w-2xl mb-12">
          Move smoothly between all twenty-two regular shows, genre collections, and curated station playlists.
        </p>

        {/* Links to the 3 Archive Pages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-[#17181c]/10">
          {ARCHIVE_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group border border-[#17181c]/12 rounded-[5px] p-6 flex flex-col hover:border-[#17181c] transition-colors bg-white"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#17181c]/46 mb-3 tabular-nums">
                {item.count}
              </span>
              <h2 className="text-[20px] font-extrabold tracking-[-0.02em] text-[#17181c] mb-2">
                {item.label}
              </h2>
              <p className="text-[13.5px] text-[#17181c]/65 leading-relaxed flex-1 mb-5">
                {item.description}
              </p>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.09em] text-[#17181c] group-hover:translate-x-0.5 transition-transform">
                <span>Open Archive</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        {/* 10 Podcast Series overview */}
        <div className="pt-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="text-[22px] font-extrabold tracking-[-0.02em] text-[#17181c]">
              Ten Podcast Series
            </h2>
            <Link
              to="/schedule/"
              className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#17181c]/70 hover:text-[#17181c] underline underline-offset-4"
            >
              Full Station Schedule
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/${cat.slug}/`}
                className="flex items-center justify-between gap-4 py-3.5 border-b border-[#17181c]/10 group"
              >
                <div>
                  <div className="text-[14px] font-bold text-[#17181c] group-hover:opacity-70 transition-opacity">
                    {cat.name}
                  </div>
                  <div className="text-[12.5px] text-[#17181c]/55 mt-0.5">
                    {cat.description}
                  </div>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#17181c]/55 group-hover:text-[#17181c] shrink-0">
                  Episodes →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
