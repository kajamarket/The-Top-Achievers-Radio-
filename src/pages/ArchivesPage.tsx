import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Search } from 'lucide-react';
import { Seo } from '../components/Seo';
import { RecordWallScene } from '../components/RecordWallScene';
import { SafeCoverImage } from '../components/RadioBrand';
import { BRAND, SHOWS, CATEGORIES } from '../data/radioData';
import { useAudio } from '../context/AudioContext';

export const ArchivesPage: React.FC = () => {
  const { mode, isPlaying, activeShow, togglePlayShow } = useAudio();
  const [query, setQuery] = useState('');

  const filteredShows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SHOWS;
    return SHOWS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        (s.host || '').toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.showTimes.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="bg-[#e9e9ec] text-[#17181c]">
      <Seo
        title="Show Archives"
        description={`Browse all ${SHOWS.length} published shows on ${BRAND.name}.`}
        path="/archives/"
        type="website"
        pageType="CollectionPage"
        breadcrumbs={[{ name: 'Archives', path: '/archives/' }]}
      />

      {/* Interactive Record Wall Shelf Scene */}
      <RecordWallScene isHome={false} />

      {/* Complete Text List of All 22 Shows */}
      <section className="bg-white border-t border-[#17181c]/10">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-16 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-[#17181c]/10">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-2">
                Complete Index · {SHOWS.length} Shows
              </p>
              <h1 className="text-[32px] md:text-[40px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#17181c]">
                Show Archives
              </h1>
            </div>

            <div className="relative w-full sm:w-[280px]">
              <Search
                className="w-3.5 h-3.5 text-[#17181c]/40 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter shows..."
                aria-label="Filter shows"
                className="w-full pl-9 pr-3 py-2 text-[13px] border border-[#17181c]/18 rounded-[4px] bg-white text-[#17181c] placeholder:text-[#17181c]/40 focus:border-[#17181c] outline-none"
              />
            </div>
          </div>

          {filteredShows.length === 0 ? (
            <div className="py-16 text-center text-[#17181c]/60">
              <p className="text-[15px] mb-3">No shows matched "{query}".</p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="font-mono text-[11px] uppercase tracking-[0.08em] underline underline-offset-4 text-[#17181c] cursor-pointer"
              >
                Clear filter
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#17181c]/10">
              {filteredShows.map((show, idx) => {
                const catName =
                  CATEGORIES.find((c) => c.slug === show.categorySlug)?.name || '';
                const hasAudio = show.episodes.length > 0;
                const isThisPlaying =
                  mode === 'show' && activeShow?.slug === show.slug && isPlaying;

                return (
                  <article
                    key={show.slug}
                    className="py-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
                  >
                    <div className="flex items-center gap-4 sm:w-[300px] shrink-0">
                      <span className="font-mono text-[10px] text-[#17181c]/40 tabular-nums w-5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <Link
                        to={`/show/${show.slug}/`}
                        className="w-12 h-12 rounded-[3px] overflow-hidden shrink-0"
                        style={{ backgroundColor: show.spineColor }}
                      >
                        <SafeCoverImage
                          src={show.coverUrl}
                          alt={show.title}
                          fallbackColor={show.spineColor}
                          fallbackLabel={show.title}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="min-w-0">
                        <h2 className="text-[16px] font-extrabold tracking-[-0.015em] text-[#17181c] truncate">
                          <Link
                            to={`/show/${show.slug}/`}
                            className="hover:opacity-70 transition-opacity"
                          >
                            {show.title}
                          </Link>
                        </h2>
                        <div className="font-mono text-[10px] text-[#17181c]/46 truncate mt-0.5">
                          {show.host || show.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-[13.5px] text-[#17181c]/68 line-clamp-2">
                        {show.summary}
                      </p>
                      <div className="font-mono text-[9.5px] text-[#17181c]/46 mt-1">
                        {show.showTimes} · {catName}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {hasAudio ? (
                        <button
                          type="button"
                          onClick={() => togglePlayShow(show)}
                          aria-label={isThisPlaying ? `Pause ${show.title}` : `Play ${show.title}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] bg-[#17181c] text-white font-mono text-[9.5px] uppercase tracking-[0.08em] hover:bg-[#17181c]/85 cursor-pointer"
                        >
                          {isThisPlaying ? (
                            <>
                              <Pause className="w-3 h-3" />
                              <span>Pause</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3 h-3" />
                              <span>{show.episodes.length} Tracks</span>
                            </>
                          )}
                        </button>
                      ) : (
                        <span className="font-mono text-[9.5px] text-[#17181c]/40">
                          No episodes yet
                        </span>
                      )}

                      <Link
                        to={`/show/${show.slug}/`}
                        className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#17181c] hover:opacity-65 whitespace-nowrap"
                      >
                        View →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
