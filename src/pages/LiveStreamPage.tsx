import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Volume2, VolumeX, Radio, ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { useAudio } from '../context/AudioContext';
import { Equalizer, SafeCoverImage } from '../components/RadioBrand';
import { BRAND, STREAM_PLAYLIST_URLS, getCurrentScheduledShow } from '../data/radioData';

export const LiveStreamPage: React.FC = () => {
  const {
    mode,
    isPlaying,
    isLoading,
    error,
    volume,
    muted,
    liveConfigured,
    toggleLive,
    setVolume,
    toggleMute,
  } = useAudio();

  const currentShow = getCurrentScheduledShow();
  const isLiveMode = mode === 'live';
  const isLivePlaying = isLiveMode && isPlaying;

  return (
    <div className="bg-[#e9e9ec] py-12 md:py-16 px-5 md:px-8">
      <Seo
        title="Live Stream"
        description={`Listen live to ${BRAND.name} online Christian radio broadcast.`}
        path="/live-stream/"
        type="website"
        breadcrumbs={[{ name: 'Live Stream', path: '/live-stream/' }]}
      />

      <div className="max-w-[960px] mx-auto bg-white border border-[#17181c]/10 rounded-[6px] p-7 sm:p-12 md:p-14">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-6 border-b border-[#17181c]/10">
          <div className="flex items-center gap-2.5">
            <Radio className="w-4 h-4 text-[#17181c]" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]">
              {isLivePlaying
                ? 'LIVE · On Air'
                : isLiveMode && isLoading
                  ? 'LIVE · Connecting'
                  : 'LIVE · Ready'}
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#17181c]/46">
            {BRAND.stationTimezone}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
          <div className="md:col-span-5">
            <div
              className="aspect-square rounded-[6px] overflow-hidden bg-[#17181c]"
              style={{ boxShadow: '0 24px 48px -20px rgba(23, 24, 28, 0.35)' }}
            >
              <SafeCoverImage
                src={currentShow.coverUrl}
                alt={`${currentShow.title} artwork`}
                fallbackColor={currentShow.spineColor}
                fallbackLabel={currentShow.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#17181c]/46 mb-2">
              On Schedule Now
            </p>
            <h1 className="text-[32px] sm:text-[42px] font-extrabold tracking-[-0.035em] leading-[0.98] uppercase text-[#17181c] mb-3">
              {currentShow.title}
            </h1>
            <p className="font-mono text-[11px] text-[#17181c]/55 mb-5">
              {currentShow.host ? `${currentShow.host} · ` : ''}
              {currentShow.showTimes}
            </p>
            <p className="text-[15px] text-[#17181c]/70 leading-relaxed mb-8">
              {currentShow.summary}
            </p>

            {/* Primary Live Controls */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <button
                type="button"
                onClick={toggleLive}
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#17181c] text-white font-mono text-[11px] uppercase tracking-[0.1em] rounded-[4px] hover:bg-[#17181c]/85 transition-colors cursor-pointer"
              >
                {isLivePlaying ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pause Stream</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>{isLiveMode && isLoading ? 'Connecting...' : 'Start Live Stream'}</span>
                  </>
                )}
              </button>

              <Equalizer playing={isLivePlaying} className="text-[#17181c] h-[18px]" />
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-3 max-w-[260px] mb-6">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Unmute' : 'Mute'}
                className="text-[#17181c]/70 hover:text-[#17181c] cursor-pointer"
              >
                {muted || volume === 0 ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={muted ? 0 : volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                aria-label="Stream volume"
                className="flex-1 accent-[#17181c] cursor-pointer"
              />
              <span className="font-mono text-[10px] text-[#17181c]/46 w-8 text-right tabular-nums">
                {Math.round((muted ? 0 : volume) * 100)}%
              </span>
            </div>

            {/* Alternate External Stream Formats */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 font-mono text-[10px] uppercase tracking-[0.08em] text-[#17181c]/55">
              <span>External players:</span>
              <a
                href={STREAM_PLAYLIST_URLS.direct}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#17181c] underline underline-offset-4 hover:opacity-70"
              >
                Direct ↗
              </a>
              <a
                href={STREAM_PLAYLIST_URLS.m3u}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#17181c] underline underline-offset-4 hover:opacity-70"
              >
                M3U ↗
              </a>
              <a
                href={STREAM_PLAYLIST_URLS.pls}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#17181c] underline underline-offset-4 hover:opacity-70"
              >
                PLS ↗
              </a>
            </div>

            {/* Status / Error Feedback */}
            {!liveConfigured && (
              <div className="border border-[#17181c]/15 bg-[#f4f4f6] rounded-[4px] p-4 text-[12.5px] text-[#17181c]/75 leading-relaxed">
                Live stream URL is currently unavailable. Please try again later.
              </div>
            )}

            {liveConfigured && isLiveMode && error && (
              <div className="border border-[#c5141d]/30 bg-[#c5141d]/5 rounded-[4px] p-4 text-[12.5px] text-[#c5141d]">
                {error}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#17181c]/10 flex flex-wrap items-center justify-between gap-4 text-[12px] font-mono">
          <Link
            to="/schedule/"
            className="inline-flex items-center gap-1.5 uppercase tracking-[0.08em] text-[#17181c] hover:opacity-70"
          >
            <span>Full Station Schedule</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            to={`/show/${currentShow.slug}/`}
            className="inline-flex items-center gap-1.5 uppercase tracking-[0.08em] text-[#17181c]/65 hover:text-[#17181c]"
          >
            <span>Open {currentShow.title}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};
