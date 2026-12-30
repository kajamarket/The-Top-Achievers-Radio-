import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, Pause, Phone, Clock, ArrowLeft, ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { SafeCoverImage } from '../components/RadioBrand';
import {
  BRAND,
  SHOWS,
  PLAYLISTS,
  getShowBySlug,
  getCategoryBySlug,
} from '../data/radioData';
import { useAudio } from '../context/AudioContext';

interface CommentEntry {
  id: string;
  name: string;
  message: string;
  date: string;
}

export function getStaticPaths(): string[] {
  return SHOWS.map((s) => `/show/${s.slug}`);
}

export const ShowDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const show = slug ? getShowBySlug(slug) : undefined;
  const { mode, isPlaying, activeShow, activeEpisodeIndex, togglePlayShow } = useAudio();

  const storageKey = `ttar_comments_${slug || 'show'}`;
  const [comments, setComments] = useState<CommentEntry[]>([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        setComments(JSON.parse(saved));
      } else {
        setComments([]);
      }
    } catch {
      setComments([]);
    }
    setSubmittedNote(null);
  }, [storageKey]);

  if (!show) {
    return (
      <div className="bg-[#e9e9ec] py-20 px-5 text-center">
        <div className="max-w-md mx-auto bg-white border border-[#17181c]/10 rounded-[6px] p-10">
          <h1 className="text-[28px] font-extrabold text-[#17181c] mb-3">
            Show not found
          </h1>
          <p className="text-[14px] text-[#17181c]/65 mb-6">
            We could not find a broadcast matching that address.
          </p>
          <Link
            to="/archives/"
            className="inline-block px-5 py-2.5 bg-[#17181c] text-white font-mono text-[10px] uppercase tracking-[0.09em] rounded-[4px]"
          >
            Browse Archives
          </Link>
        </div>
      </div>
    );
  }

  const category = getCategoryBySlug(show.categorySlug);
  const linkedPlaylists = PLAYLISTS.filter((p) => show.playlistSlugs.includes(p.slug));
  const isThisShowActive = mode === 'show' && activeShow?.slug === show.slug;

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanMessage) return;

    const nextEntry: CommentEntry = {
      id: `${Date.now()}`,
      name: cleanName,
      message: cleanMessage,
      date: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };

    const updated = [nextEntry, ...comments];
    setComments(updated);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    setName('');
    setMessage('');
    setSubmittedNote('Your note has been posted below.');
  };

  return (
    <div className="bg-[#e9e9ec] py-10 md:py-16 px-5 md:px-8">
      <Seo
        title={show.title}
        description={show.summary}
        path={`/show/${show.slug}/`}
        type="website"
        breadcrumbs={[
          { name: 'Archives', path: '/archives/' },
          { name: show.title, path: `/show/${show.slug}/` },
        ]}
      />

      <div className="max-w-[1040px] mx-auto bg-white border border-[#17181c]/10 rounded-[6px] p-6 sm:p-10 md:p-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-5 border-b border-[#17181c]/10">
          <Link
            to="/archives/"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.09em] text-[#17181c]/65 hover:text-[#17181c]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Archives</span>
          </Link>

          <Link
            to="/schedule/"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.09em] text-[#17181c] hover:opacity-70"
          >
            <span>Full Station Schedule</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Hero Split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-[#17181c]/10">
          <div className="md:col-span-5">
            <div
              className="aspect-square rounded-[5px] overflow-hidden"
              style={{
                backgroundColor: show.spineColor,
                boxShadow: '0 22px 44px -20px rgba(23, 24, 28, 0.35)',
              }}
            >
              <SafeCoverImage
                src={show.coverUrl}
                alt={`${show.title} cover artwork`}
                fallbackColor={show.spineColor}
                fallbackLabel={show.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col justify-center">
            {category && (
              <Link
                to={`/${category.slug}/`}
                className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#17181c]/50 hover:text-[#17181c] mb-2"
              >
                {category.name}
              </Link>
            )}

            <h1 className="text-[34px] sm:text-[46px] font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[#17181c] mb-4">
              {show.title}
            </h1>

            {show.host && (
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#17181c]/68 mb-5">
                Hosted by {show.host}
              </p>
            )}

            <p className="text-[16px] text-[#17181c]/75 leading-relaxed mb-7">
              {show.summary}
            </p>

            {/* Show Info Meta */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#17181c]/10 mb-7 text-[13px]">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#17181c]/50 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#17181c]/46">
                    Show Times
                  </dt>
                  <dd className="font-medium text-[#17181c] mt-0.5">
                    {show.showTimes}
                  </dd>
                  <dd className="font-mono text-[10px] text-[#17181c]/46">
                    {show.timezone}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#17181c]/50 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#17181c]/46">
                    Studio Call-In
                  </dt>
                  <dd className="font-medium text-[#17181c] mt-0.5 tabular-nums">
                    {show.callIn || BRAND.callInLine}
                  </dd>
                </div>
              </div>
            </dl>

            {/* Play Action */}
            <div>
              {show.episodes.length > 0 ? (
                <button
                  type="button"
                  onClick={() => togglePlayShow(show, isThisShowActive ? activeEpisodeIndex : 0)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#17181c] text-white font-mono text-[11px] uppercase tracking-[0.09em] rounded-[4px] hover:bg-[#17181c]/85 transition-colors cursor-pointer"
                >
                  {isThisShowActive && isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>Pause Episode</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      <span>Play Latest Selection</span>
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#f4f4f6] text-[#17181c]/45 font-mono text-[11px] uppercase tracking-[0.09em] rounded-[4px] cursor-not-allowed"
                >
                  No episodes yet
                </button>
              )}
            </div>
          </div>
        </div>

        {/* About This Show */}
        <section className="py-10 border-b border-[#17181c]/10 max-w-[68ch]">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-4">
            About This Show
          </h2>
          <div className="space-y-4 text-[15px] text-[#17181c]/78 leading-[1.75]">
            {show.about.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </section>

        {/* Audio Episodes */}
        <section className="py-10 border-b border-[#17181c]/10">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46">
              Audio Archive ({show.episodes.length})
            </h2>
          </div>

          {show.episodes.length === 0 ? (
            <div className="py-8 px-6 border border-[#17181c]/10 bg-[#f4f4f6]/60 rounded-[4px] text-[14px] text-[#17181c]/60">
              No episodes yet. Check back after the next live broadcast or view the{' '}
              <Link to="/schedule/" className="underline underline-offset-2 text-[#17181c]">
                Full Station Schedule
              </Link>
              .
            </div>
          ) : (
            <div className="divide-y divide-[#17181c]/10">
              {show.episodes.map((ep, idx) => {
                const isActiveEp = isThisShowActive && activeEpisodeIndex === idx;
                const isEpPlaying = isActiveEp && isPlaying;
                return (
                  <div
                    key={ep.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <button
                        type="button"
                        onClick={() => togglePlayShow(show, idx)}
                        aria-label={isEpPlaying ? `Pause ${ep.title}` : `Play ${ep.title}`}
                        className={`w-9 h-9 rounded-full inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                          isActiveEp
                            ? 'bg-[#17181c] text-white'
                            : 'bg-[#f4f4f6] text-[#17181c] hover:bg-[#17181c] hover:text-white'
                        }`}
                      >
                        {isEpPlaying ? (
                          <Pause className="w-3.5 h-3.5" />
                        ) : (
                          <Play className="w-3.5 h-3.5 ml-[1px]" />
                        )}
                      </button>
                      <div className="min-w-0">
                        <div className="text-[14px] font-bold text-[#17181c] truncate">
                          {ep.title}
                        </div>
                        {ep.date && (
                          <div className="font-mono text-[10px] text-[#17181c]/46">
                            {ep.date}
                          </div>
                        )}
                      </div>
                    </div>

                    <a
                      href={ep.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#17181c]/55 hover:text-[#17181c] shrink-0"
                    >
                      Stream ↗
                    </a>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Related Playlists */}
        {linkedPlaylists.length > 0 && (
          <section className="py-10 border-b border-[#17181c]/10">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-4">
              Featured Playlists
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {linkedPlaylists.map((pl) => (
                <Link
                  key={pl.slug}
                  to={`/playlist/${pl.slug}/`}
                  className="flex items-center gap-4 p-4 border border-[#17181c]/12 rounded-[4px] hover:border-[#17181c] transition-colors"
                >
                  <div className="w-12 h-12 rounded-[3px] overflow-hidden shrink-0">
                    <SafeCoverImage
                      src={pl.coverUrl}
                      alt={pl.title}
                      fallbackColor={pl.color}
                      fallbackLabel={pl.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-extrabold text-[#17181c] truncate">
                      {pl.title}
                    </div>
                    <div className="font-mono text-[10px] text-[#17181c]/46">
                      Curated by {pl.curator}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#17181c]/40 shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Listener Comments (local browser storage) */}
        <section className="pt-10">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-5">
            Listener Notes & Comments
          </h2>

          <form onSubmit={handleCommentSubmit} className="space-y-4 max-w-xl mb-8">
            <div>
              <label
                htmlFor="comment-name"
                className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#17181c]/60 mb-1.5"
              >
                Your Name
              </label>
              <input
                id="comment-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full px-3.5 py-2.5 border border-[#17181c]/18 rounded-[4px] text-[14px] bg-white text-[#17181c] focus:border-[#17181c] outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="comment-message"
                className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#17181c]/60 mb-1.5"
              >
                Comment or Prayer Request
              </label>
              <textarea
                id="comment-message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a reflection or prayer request..."
                className="w-full px-3.5 py-2.5 border border-[#17181c]/18 rounded-[4px] text-[14px] bg-white text-[#17181c] focus:border-[#17181c] outline-none resize-y"
              />
            </div>

            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#17181c] text-white font-mono text-[10px] uppercase tracking-[0.09em] rounded-[4px] hover:bg-[#17181c]/85 cursor-pointer"
              >
                Post Comment
              </button>
              {submittedNote && (
                <span className="text-[12.5px] text-[#17181c]/65">{submittedNote}</span>
              )}
            </div>
          </form>

          {comments.length === 0 ? (
            <p className="text-[13.5px] text-[#17181c]/50">
              No comments yet. Be the first to leave a note for this show.
            </p>
          ) : (
            <div className="divide-y divide-[#17181c]/10 max-w-xl">
              {comments.map((c) => (
                <div key={c.id} className="py-4">
                  <div className="flex items-center gap-2 text-[12px] mb-1">
                    <span className="font-bold text-[#17181c]">{c.name}</span>
                    <span className="text-[#17181c]/35">·</span>
                    <span className="font-mono text-[10px] text-[#17181c]/46">
                      {c.date}
                    </span>
                  </div>
                  <p className="text-[14px] text-[#17181c]/75 leading-relaxed">
                    {c.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
