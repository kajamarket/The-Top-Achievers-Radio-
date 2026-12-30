import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, Pause, ArrowLeft } from 'lucide-react';
import { Seo } from '../components/Seo';
import { SafeCoverImage } from '../components/RadioBrand';
import {
  PLAYLISTS,
  getPlaylistBySlug,
  getShowBySlug,
} from '../data/radioData';
import { useAudio } from '../context/AudioContext';

export function getStaticPaths(): string[] {
  return PLAYLISTS.map((p) => `/playlist/${p.slug}`);
}

export const PlaylistDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const playlist = slug ? getPlaylistBySlug(slug) : undefined;
  const justMusicShow = getShowBySlug('just-music');
  const { mode, isPlaying, activeShow, activeEpisodeIndex, togglePlayShow } = useAudio();

  if (!playlist) {
    return (
      <div className="bg-[#e9e9ec] py-20 px-5 text-center">
        <div className="max-w-md mx-auto bg-white border border-[#17181c]/10 rounded-[6px] p-10">
          <h1 className="text-[28px] font-extrabold text-[#17181c] mb-3">
            Playlist not found
          </h1>
          <Link
            to="/playlist-archives/"
            className="inline-block px-5 py-2.5 bg-[#17181c] text-white font-mono text-[10px] uppercase tracking-[0.09em] rounded-[4px]"
          >
            All Playlists
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#e9e9ec] py-12 md:py-16 px-5 md:px-8">
      <Seo
        title={playlist.title}
        description={playlist.description}
        path={`/playlist/${playlist.slug}/`}
        type="website"
        breadcrumbs={[
          { name: 'Playlists', path: '/playlist-archives/' },
          { name: playlist.title, path: `/playlist/${playlist.slug}/` },
        ]}
      />

      <div className="max-w-[960px] mx-auto bg-white border border-[#17181c]/10 rounded-[6px] p-7 sm:p-12 md:p-14">
        <Link
          to="/playlist-archives/"
          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.09em] text-[#17181c]/60 hover:text-[#17181c] mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>All Playlists</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-10 border-b border-[#17181c]/10">
          <div className="md:col-span-4">
            <div className="aspect-square rounded-[5px] overflow-hidden" style={{ backgroundColor: playlist.color }}>
              <SafeCoverImage
                src={playlist.coverUrl}
                alt={playlist.title}
                fallbackColor={playlist.color}
                fallbackLabel={playlist.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#17181c]/46 mb-2">
              Playlist · Updated {playlist.updated}
            </p>
            <h1 className="text-[32px] md:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.02] text-[#17181c] mb-3">
              {playlist.title}
            </h1>
            <p className="font-mono text-[11px] text-[#17181c]/55 mb-4">
              Curated by {playlist.curator}
            </p>
            <p className="text-[15px] text-[#17181c]/72 leading-relaxed">
              {playlist.description}
            </p>
          </div>
        </div>

        <div className="pt-8">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-4">
            Tracklist ({playlist.tracks.length})
          </h2>

          {playlist.tracks.length === 0 ? (
            <div className="py-8 px-6 bg-[#f4f4f6] rounded-[4px] text-[14px] text-[#17181c]/60">
              No archived tracks added to this playlist yet.
            </div>
          ) : (
            <div className="divide-y divide-[#17181c]/10">
              {playlist.tracks.map((track, idx) => {
                const isActive =
                  Boolean(track.audioUrl && justMusicShow) &&
                  mode === 'show' &&
                  activeShow?.slug === justMusicShow?.slug &&
                  activeEpisodeIndex === idx;
                const isTrackPlaying = isActive && isPlaying;

                return (
                  <div
                    key={track.number}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="font-mono text-[11px] text-[#17181c]/40 tabular-nums w-6">
                        {track.number}
                      </span>

                      {track.audioUrl && justMusicShow && (
                        <button
                          type="button"
                          onClick={() => togglePlayShow(justMusicShow, idx)}
                          aria-label={isTrackPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                          className={`w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#17181c] text-white'
                              : 'bg-[#f4f4f6] text-[#17181c] hover:bg-[#17181c] hover:text-white'
                          }`}
                        >
                          {isTrackPlaying ? (
                            <Pause className="w-3.5 h-3.5" />
                          ) : (
                            <Play className="w-3.5 h-3.5 ml-[1px]" />
                          )}
                        </button>
                      )}

                      <div className="min-w-0">
                        <div className="text-[14px] font-bold text-[#17181c] truncate">
                          {track.title}
                        </div>
                        <div className="text-[12px] text-[#17181c]/55 truncate">
                          {track.artist} · {track.album}
                        </div>
                      </div>
                    </div>

                    <span className="font-mono text-[10px] text-[#17181c]/46 shrink-0">
                      {track.duration}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
