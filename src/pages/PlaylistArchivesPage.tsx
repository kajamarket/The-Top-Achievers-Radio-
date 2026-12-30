import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { SafeCoverImage } from '../components/RadioBrand';
import { BRAND, PLAYLISTS } from '../data/radioData';

export const PlaylistArchivesPage: React.FC = () => {
  return (
    <div className="bg-[#e9e9ec] py-12 md:py-16 px-5 md:px-8">
      <Seo
        title="Playlist Archives"
        description={`Curated music playlists on ${BRAND.name}.`}
        path="/playlist-archives/"
        type="website"
        breadcrumbs={[
          { name: 'Programs', path: '/programs/' },
          { name: 'Playlist Archives', path: '/playlist-archives/' },
        ]}
      />

      <div className="max-w-[1080px] mx-auto bg-white border border-[#17181c]/10 rounded-[6px] p-7 sm:p-12 md:p-14">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-2">
          Programs · Playlists
        </p>
        <h1 className="text-[34px] md:text-[44px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#17181c] mb-4">
          Playlist Archives
        </h1>
        <p className="text-[15px] text-[#17181c]/65 max-w-2xl mb-10">
          Curated rotations and artist spotlights assembled by our station programming team.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {PLAYLISTS.map((pl) => (
            <article key={pl.slug} className="group flex flex-col">
              <Link
                to={`/playlist/${pl.slug}/`}
                className="block aspect-square rounded-[5px] overflow-hidden mb-4 bg-[#f4f4f6]"
                style={{ boxShadow: '0 16px 32px -18px rgba(23, 24, 28, 0.4)' }}
              >
                <SafeCoverImage
                  src={pl.coverUrl}
                  alt={pl.title}
                  fallbackColor={pl.color}
                  fallbackLabel={pl.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>

              <div className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#17181c]/46 mb-1.5">
                {pl.updated} · {pl.tracks.length} tracks
              </div>

              <h2 className="text-[19px] font-extrabold tracking-[-0.02em] text-[#17181c] mb-2">
                <Link to={`/playlist/${pl.slug}/`} className="hover:opacity-70">
                  {pl.title}
                </Link>
              </h2>

              <p className="text-[13.5px] text-[#17181c]/65 leading-relaxed flex-1 mb-4">
                {pl.description}
              </p>

              <Link
                to={`/playlist/${pl.slug}/`}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.09em] text-[#17181c]"
              >
                <span>Open Playlist</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
