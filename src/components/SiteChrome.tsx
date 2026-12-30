import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Play, Pause, Radio, X, SkipBack, SkipForward, Menu } from 'lucide-react';
import { BRAND, CATEGORIES } from '../data/radioData';
import { useAudio } from '../context/AudioContext';
import { StationLogo, Equalizer, SafeCoverImage } from './RadioBrand';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about/' },
  { label: 'Programs', to: '/programs/' },
  { label: 'Live Stream', to: '/live-stream/' },
  { label: 'Schedule', to: '/schedule/' },
  { label: 'Archives', to: '/archives/' },
];

export function useStationClock(): { time: string; date: string } {
  const format = (d: Date) => {
    const time = d.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const date = d.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
    return { time, date };
  };

  const [clock, setClock] = useState<{ time: string; date: string }>({
    time: '00:00',
    date: 'Monday 30 November',
  });

  useEffect(() => {
    setClock(format(new Date()));
    const id = window.setInterval(() => setClock(format(new Date())), 15000);
    return () => window.clearInterval(id);
  }, []);

  return clock;
}

export const InnerHeader: React.FC = () => {
  const { pathname } = useLocation();
  const { mode, isPlaying, toggleLive } = useAudio();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isLiveActive = mode === 'live' && isPlaying;

  return (
    <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-[#17181c]/10">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-[#17181c] whitespace-nowrap shrink-0 focus-visible:outline-2"
        >
          <StationLogo size={30} />
          <span className="font-extrabold text-[15px] tracking-[-0.02em] leading-none">
            {BRAND.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-[#17181c]/70"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.to === '/'
                ? pathname === '/'
                : pathname.startsWith(item.to.replace(/\/$/, ''));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#17181c] ${
                  active
                    ? 'text-[#17181c] font-semibold underline underline-offset-[6px] decoration-[#17181c]'
                    : ''
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleLive}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#17181c] text-white text-[11px] font-mono uppercase tracking-[0.08em] rounded-[4px] hover:bg-[#17181c]/85 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Radio className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isLiveActive ? 'Pause Live' : 'Listen Live'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-[4px] border border-[#17181c]/15 text-[#17181c] cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-white border-t border-[#17181c]/10 px-5 py-4 flex flex-col gap-3"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-[14px] font-medium text-[#17181c] py-1.5 border-b border-[#17181c]/6 last:border-b-0"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={BRAND.supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] font-mono uppercase tracking-[0.06em] text-[#17181c]/60 pt-2"
          >
            Support ↗
          </a>
        </nav>
      )}
    </header>
  );
};

export const PersistentMiniPlayer: React.FC = () => {
  const {
    mode,
    isPlaying,
    isLoading,
    error,
    activeShow,
    activeEpisode,
    togglePlayPause,
    nextEpisode,
    prevEpisode,
    stop,
  } = useAudio();

  if (mode === 'idle') return null;

  const title =
    mode === 'live'
      ? `${BRAND.name} · Live`
      : activeShow?.title || BRAND.name;

  const subtitle = error
    ? error
    : isLoading
      ? 'Connecting...'
      : mode === 'live'
        ? activeShow?.title || 'Live Broadcast'
        : activeEpisode?.title || 'No episodes yet';

  const canStep = mode === 'show' && Boolean(activeShow && activeShow.episodes.length > 1);

  return (
    <div
      role="region"
      aria-label="Persistent audio player"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:w-[340px] z-50 bg-white/90 backdrop-blur-md border border-[#17181c]/12 rounded-[9px] shadow-[0_18px_40px_-18px_rgba(23,24,28,0.35)] px-3 py-2.5 flex items-center gap-3"
    >
      <div className="w-10 h-10 rounded-[4px] overflow-hidden shrink-0 bg-[#17181c]">
        {activeShow ? (
          <SafeCoverImage
            src={activeShow.coverUrl}
            alt={activeShow.title}
            fallbackColor={activeShow.spineColor}
            fallbackLabel={activeShow.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <StationLogo size={40} />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          {mode === 'live' && (
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] font-medium text-[#c5141d]">
              LIVE
            </span>
          )}
          <span className="text-[12px] font-semibold text-[#17181c] truncate">
            {title}
          </span>
        </div>
        <p
          className={`text-[10px] font-mono truncate ${
            error ? 'text-[#c5141d]' : 'text-[#17181c]/55'
          }`}
        >
          {subtitle}
        </p>
      </div>

      <Equalizer playing={isPlaying} className="text-[#17181c] shrink-0" />

      <div className="flex items-center gap-1 shrink-0">
        {canStep && (
          <button
            type="button"
            onClick={prevEpisode}
            aria-label="Previous track"
            className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-[#17181c]/8 text-[#17181c] cursor-pointer"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>
        )}
        <button
          type="button"
          onClick={togglePlayPause}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          className="w-8 h-8 inline-flex items-center justify-center rounded-full bg-[#17181c] text-white hover:bg-[#17181c]/85 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-[1px]" />}
        </button>
        {canStep && (
          <button
            type="button"
            onClick={nextEpisode}
            aria-label="Next track"
            className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-[#17181c]/8 text-[#17181c] cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        )}
        <button
          type="button"
          onClick={stop}
          aria-label="Close player"
          className="w-6 h-6 inline-flex items-center justify-center rounded-full hover:bg-[#17181c]/8 text-[#17181c]/50 hover:text-[#17181c] cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export const StationFooter: React.FC = () => {
  return (
    <footer className="bg-white border-t border-[#17181c]/10 mt-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <StationLogo size={34} />
            <div>
              <p className="font-extrabold text-[15px] tracking-[-0.02em] text-[#17181c] leading-tight">
                {BRAND.name}
              </p>
              <p className="text-[11px] text-[#17181c]/50">{BRAND.tagline}</p>
            </div>
          </div>
          <p className="text-[14px] text-[#17181c]/65 leading-relaxed max-w-sm">
            A Christian online radio station broadcasting worship, Bible study, prayer, gospel music, and inspiring conversations worldwide.
          </p>
          <a
            href={BRAND.supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-mono text-[11px] uppercase tracking-[0.08em] text-[#17181c] underline underline-offset-4 hover:text-[#17181c]/70"
          >
            Support The Top Achievers ↗
          </a>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46">
            Station
          </h3>
          <ul className="space-y-2 text-[13px] text-[#17181c]/75">
            <li><Link to="/" className="hover:text-[#17181c]">Home</Link></li>
            <li><Link to="/about/" className="hover:text-[#17181c]">About</Link></li>
            <li><Link to="/programs/" className="hover:text-[#17181c]">Programs</Link></li>
            <li><Link to="/live-stream/" className="hover:text-[#17181c]">Live Stream</Link></li>
            <li><Link to="/schedule/" className="hover:text-[#17181c]">Schedule</Link></li>
            <li><Link to="/archives/" className="hover:text-[#17181c]">Show Archives</Link></li>
            <li><Link to="/genre-archives/" className="hover:text-[#17181c]">Genre Archives</Link></li>
            <li><Link to="/playlist-archives/" className="hover:text-[#17181c]">Playlist Archives</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46">
            Series
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-[13px] text-[#17181c]/75">
            {CATEGORIES.slice(0, 8).map((cat) => (
              <li key={cat.slug}>
                <Link to={`/${cat.slug}/`} className="hover:text-[#17181c] line-clamp-1">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#17181c]/8">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-5 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-[#17181c]/46">
          <span>© {new Date().getFullYear()} {BRAND.name}</span>
          <div className="flex items-center gap-4">
            <Link to="/search/" className="hover:text-[#17181c]">Search</Link>
            <Link to="/contact/" className="hover:text-[#17181c]">Contact</Link>
            <span>radio.thetopachievers.org</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
