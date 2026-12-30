import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Seo } from '../components/Seo';
import { SHOWS, CATEGORIES, FEATURE_POSTS, PLAYLISTS, BRAND } from '../data/radioData';

export const SearchPage: React.FC = () => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { shows: SHOWS.slice(0, 6), categories: [], posts: FEATURE_POSTS, playlists: [] };

    return {
      shows: SHOWS.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          (s.host || '').toLowerCase().includes(q) ||
          s.summary.toLowerCase().includes(q)
      ),
      categories: CATEGORIES.filter(
        (c) =>
          c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
      ),
      posts: FEATURE_POSTS.filter(
        (p) =>
          p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)
      ),
      playlists: PLAYLISTS.filter(
        (pl) =>
          pl.title.toLowerCase().includes(q) || pl.description.toLowerCase().includes(q)
      ),
    };
  }, [query]);

  const totalCount =
    results.shows.length +
    results.categories.length +
    results.posts.length +
    results.playlists.length;

  return (
    <div className="bg-[#e9e9ec] py-12 md:py-16 px-5 md:px-8">
      <Seo
        title="Search"
        description={`Search shows, series, playlists, and notes on ${BRAND.name}.`}
        path="/search/"
        type="website"
      />

      <div className="max-w-[920px] mx-auto bg-white border border-[#17181c]/10 rounded-[6px] p-7 sm:p-12 md:p-14">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-2">
          Station Index
        </p>
        <h1 className="text-[32px] md:text-[40px] font-extrabold tracking-[-0.03em] text-[#17181c] mb-6">
          Search
        </h1>

        <div className="relative mb-10">
          <Search
            className="w-4 h-4 text-[#17181c]/45 absolute left-4 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search shows, hosts, series, or playlists..."
            aria-label="Search station"
            autoFocus
            className="w-full pl-11 pr-4 py-3 border border-[#17181c]/20 rounded-[4px] text-[15px] text-[#17181c] bg-white focus:border-[#17181c] outline-none"
          />
        </div>

        {totalCount === 0 ? (
          <div className="py-12 text-center text-[#17181c]/60">
            No matching shows, series, or notes found for "{query}".
          </div>
        ) : (
          <div className="space-y-9">
            {results.shows.length > 0 && (
              <section>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-3">
                  Shows ({results.shows.length})
                </h2>
                <div className="divide-y divide-[#17181c]/10">
                  {results.shows.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/show/${s.slug}/`}
                      className="flex items-center justify-between gap-4 py-3 hover:opacity-70"
                    >
                      <div>
                        <div className="text-[15px] font-bold text-[#17181c]">{s.title}</div>
                        <div className="text-[12.5px] text-[#17181c]/55">{s.showTimes}</div>
                      </div>
                      <span className="font-mono text-[10px] uppercase text-[#17181c]/50">Show →</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {results.categories.length > 0 && (
              <section>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-3">
                  Series ({results.categories.length})
                </h2>
                <div className="divide-y divide-[#17181c]/10">
                  {results.categories.map((c) => (
                    <Link
                      key={c.slug}
                      to={`/${c.slug}/`}
                      className="flex items-center justify-between gap-4 py-3 hover:opacity-70"
                    >
                      <div className="text-[15px] font-bold text-[#17181c]">{c.name}</div>
                      <span className="font-mono text-[10px] uppercase text-[#17181c]/50">Series →</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {results.playlists.length > 0 && (
              <section>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-3">
                  Playlists ({results.playlists.length})
                </h2>
                <div className="divide-y divide-[#17181c]/10">
                  {results.playlists.map((pl) => (
                    <Link
                      key={pl.slug}
                      to={`/playlist/${pl.slug}/`}
                      className="flex items-center justify-between gap-4 py-3 hover:opacity-70"
                    >
                      <div className="text-[15px] font-bold text-[#17181c]">{pl.title}</div>
                      <span className="font-mono text-[10px] uppercase text-[#17181c]/50">Playlist →</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {results.posts.length > 0 && (
              <section>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-3">
                  Notes ({results.posts.length})
                </h2>
                <div className="divide-y divide-[#17181c]/10">
                  {results.posts.map((p) => (
                    <Link
                      key={p.slug}
                      to={`/${p.slug}/`}
                      className="flex items-center justify-between gap-4 py-3 hover:opacity-70"
                    >
                      <div className="text-[15px] font-bold text-[#17181c]">{p.title}</div>
                      <span className="font-mono text-[10px] uppercase text-[#17181c]/50">Read →</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
