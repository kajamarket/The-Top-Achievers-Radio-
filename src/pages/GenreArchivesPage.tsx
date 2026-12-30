import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { SafeCoverImage } from '../components/RadioBrand';
import { BRAND, GENRES, getShowsByGenre } from '../data/radioData';

export const GenreArchivesPage: React.FC = () => {
  const [selectedGenre, setSelectedGenre] = useState<string>('all');

  const visibleGenres =
    selectedGenre === 'all'
      ? GENRES
      : GENRES.filter((g) => g.slug === selectedGenre);

  return (
    <div className="bg-[#e9e9ec] py-12 md:py-16 px-5 md:px-8">
      <Seo
        title="Genre Archives"
        description={`Browse ${BRAND.name} shows organized by genre.`}
        path="/genre-archives/"
        type="website"
        breadcrumbs={[
          { name: 'Programs', path: '/programs/' },
          { name: 'Genre Archives', path: '/genre-archives/' },
        ]}
      />

      <div className="max-w-[1080px] mx-auto bg-white border border-[#17181c]/10 rounded-[6px] p-7 sm:p-12 md:p-14">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-2">
          Programs · Genres
        </p>
        <h1 className="text-[34px] md:text-[44px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#17181c] mb-4">
          Genre Archives
        </h1>
        <p className="text-[15px] text-[#17181c]/65 max-w-2xl mb-8">
          Filter station broadcasts by style, format, or focus area.
        </p>

        {/* Genre Filter Controls */}
        <div className="flex flex-wrap items-center gap-1.5 pb-6 mb-8 border-b border-[#17181c]/10">
          <button
            type="button"
            onClick={() => setSelectedGenre('all')}
            className={`px-3 py-1.5 rounded-[3px] font-mono text-[10px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
              selectedGenre === 'all'
                ? 'bg-[#17181c] text-white'
                : 'bg-[#f4f4f6] text-[#17181c]/70 hover:text-[#17181c]'
            }`}
          >
            All Genres
          </button>
          {GENRES.map((genre) => (
            <button
              key={genre.slug}
              type="button"
              onClick={() => setSelectedGenre(genre.slug)}
              className={`px-3 py-1.5 rounded-[3px] font-mono text-[10px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                selectedGenre === genre.slug
                  ? 'bg-[#17181c] text-white'
                  : 'bg-[#f4f4f6] text-[#17181c]/70 hover:text-[#17181c]'
              }`}
            >
              {genre.name}
            </button>
          ))}
        </div>

        <div className="space-y-12">
          {visibleGenres.map((genre) => {
            const genreShows = getShowsByGenre(genre.slug);
            return (
              <section key={genre.slug} className="border-b border-[#17181c]/10 pb-10 last:border-b-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                  <div>
                    <h2 className="text-[22px] font-extrabold tracking-[-0.02em] text-[#17181c]">
                      {genre.name}
                    </h2>
                    <p className="text-[13.5px] text-[#17181c]/60 mt-1">
                      {genre.description}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-[#17181c]/46 tabular-nums">
                    {genreShows.length} {genreShows.length === 1 ? 'show' : 'shows'}
                  </span>
                </div>

                {genreShows.length === 0 ? (
                  <div className="py-6 px-5 bg-[#f4f4f6] rounded-[4px] text-[13.5px] text-[#17181c]/60">
                    No shows are currently filed under this genre.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {genreShows.map((show) => (
                      <Link
                        key={show.slug}
                        to={`/show/${show.slug}/`}
                        className="group flex items-center gap-3.5 p-3 border border-[#17181c]/10 rounded-[4px] hover:border-[#17181c] transition-colors"
                      >
                        <div className="w-12 h-12 rounded-[3px] overflow-hidden shrink-0">
                          <SafeCoverImage
                            src={show.coverUrl}
                            alt={show.title}
                            fallbackColor={show.spineColor}
                            fallbackLabel={show.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[14px] font-extrabold text-[#17181c] truncate">
                            {show.title}
                          </div>
                          <div className="font-mono text-[9.5px] text-[#17181c]/46 truncate">
                            {show.showTimes}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
