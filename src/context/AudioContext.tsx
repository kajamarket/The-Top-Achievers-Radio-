import React, { createContext, useContext, useRef, useState, useEffect, useCallback } from 'react';
import {
  BRAND,
  LIVE_STREAM_URL,
  RadioShow,
  ShowEpisode,
  isLiveStreamConfigured,
  getCurrentScheduledShow,
} from '../data/radioData';

export type AudioMode = 'idle' | 'live' | 'show';

export interface AudioState {
  mode: AudioMode;
  isPlaying: boolean;
  isLoading: boolean;
  error: string | null;
  activeShow: RadioShow | null;
  activeEpisodeIndex: number;
  activeEpisode: ShowEpisode | null;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  liveConfigured: boolean;
}

export interface AudioContextValue extends AudioState {
  playLive: () => void;
  toggleLive: () => void;
  playShowEpisode: (show: RadioShow, episodeIndex?: number) => void;
  togglePlayShow: (show: RadioShow, episodeIndex?: number) => void;
  togglePlayPause: () => void;
  pause: () => void;
  stop: () => void;
  nextEpisode: () => void;
  prevEpisode: () => void;
  seek: (seconds: number) => void;
  setVolume: (val: number) => void;
  toggleMute: () => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const liveConfigured = isLiveStreamConfigured(LIVE_STREAM_URL);

  const [mode, setMode] = useState<AudioMode>('idle');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeShow, setActiveShow] = useState<RadioShow | null>(null);
  const [activeEpisodeIndex, setActiveEpisodeIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.9);
  const [muted, setMuted] = useState(false);

  const activeEpisode =
    mode === 'show' && activeShow && activeShow.episodes[activeEpisodeIndex]
      ? activeShow.episodes[activeEpisodeIndex]
      : null;

  // Bind HTML5 audio events once
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
    audio.muted = muted;

    const onPlay = () => {
      setIsPlaying(true);
      setIsLoading(false);
      setError(null);
    };
    const onPause = () => {
      setIsPlaying(false);
    };
    const onWaiting = () => {
      setIsLoading(true);
    };
    const onCanPlay = () => {
      setIsLoading(false);
    };
    const onPlaying = () => {
      setIsPlaying(true);
      setIsLoading(false);
      setError(null);
    };
    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0);
    };
    const onDurationChange = () => {
      const d = audio.duration;
      setDuration(Number.isFinite(d) ? d : 0);
    };
    const onError = () => {
      setIsLoading(false);
      setIsPlaying(false);
      if (mode === 'live') {
        setError('Unable to connect to the live broadcast stream.');
      } else if (mode === 'show') {
        setError('Audio file could not be loaded right now.');
      }
    };
    const onEnded = () => {
      if (mode === 'show' && activeShow && activeShow.episodes.length > 0) {
        if (activeEpisodeIndex < activeShow.episodes.length - 1) {
          const nextIdx = activeEpisodeIndex + 1;
          setActiveEpisodeIndex(nextIdx);
          audio.src = activeShow.episodes[nextIdx].url;
          setIsLoading(true);
          audio.play().catch(() => {
            setIsLoading(false);
            setIsPlaying(false);
          });
        } else {
          setIsPlaying(false);
        }
      } else {
        setIsPlaying(false);
      }
    };

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('durationchange', onDurationChange);
    audio.addEventListener('error', onError);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('durationchange', onDurationChange);
      audio.removeEventListener('error', onError);
      audio.removeEventListener('ended', onEnded);
    };
  }, [mode, activeShow, activeEpisodeIndex, volume, muted]);

  const playLive = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    setMode('live');
    setActiveShow(getCurrentScheduledShow());
    setActiveEpisodeIndex(0);
    setCurrentTime(0);
    setDuration(0);

    if (!liveConfigured) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      setIsPlaying(false);
      setIsLoading(false);
      setError('Live stream URL is pending setup ([LIVE_STREAM_URL]).');
      return;
    }

    setError(null);
    setIsLoading(true);
    if (audio.src !== LIVE_STREAM_URL) {
      audio.src = LIVE_STREAM_URL;
      audio.load();
    }
    audio.play().catch(() => {
      setIsLoading(false);
      setIsPlaying(false);
      setError('Playback was blocked or stream could not start. Press Play to retry.');
    });
  }, [liveConfigured]);

  const toggleLive = useCallback(() => {
    if (mode === 'live' && isPlaying) {
      audioRef.current?.pause();
    } else {
      playLive();
    }
  }, [mode, isPlaying, playLive]);

  const playShowEpisode = useCallback((show: RadioShow, episodeIndex = 0) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!show.episodes || show.episodes.length === 0) {
      setActiveShow(show);
      setMode('show');
      setError('No episodes yet');
      setIsPlaying(false);
      setIsLoading(false);
      return;
    }

    const safeIdx = Math.max(0, Math.min(episodeIndex, show.episodes.length - 1));
    const ep = show.episodes[safeIdx];

    setMode('show');
    setActiveShow(show);
    setActiveEpisodeIndex(safeIdx);
    setError(null);
    setIsLoading(true);

    if (audio.src !== ep.url) {
      audio.src = ep.url;
      audio.load();
    }

    audio.play().catch(() => {
      setIsLoading(false);
      setIsPlaying(false);
      setError('Unable to play this episode right now. Press Play to retry.');
    });
  }, []);

  const togglePlayShow = useCallback(
    (show: RadioShow, episodeIndex?: number) => {
      const audio = audioRef.current;
      if (!audio) return;

      if (!show.episodes || show.episodes.length === 0) {
        return;
      }

      const targetIdx =
        episodeIndex !== undefined
          ? episodeIndex
          : mode === 'show' && activeShow?.slug === show.slug
            ? activeEpisodeIndex
            : 0;

      if (mode === 'show' && activeShow?.slug === show.slug && activeEpisodeIndex === targetIdx) {
        if (isPlaying) {
          audio.pause();
        } else {
          setError(null);
          setIsLoading(true);
          audio.play().catch(() => {
            setIsLoading(false);
            setIsPlaying(false);
            setError('Playback could not resume. Press Play to retry.');
          });
        }
      } else {
        playShowEpisode(show, targetIdx);
      }
    },
    [mode, activeShow, activeEpisodeIndex, isPlaying, playShowEpisode]
  );

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (mode === 'idle') {
      playLive();
      return;
    }

    if (mode === 'live' && !liveConfigured) {
      setError('Live stream URL is pending setup ([LIVE_STREAM_URL]).');
      return;
    }

    if (isPlaying) {
      audio.pause();
    } else {
      setError(null);
      setIsLoading(true);
      audio.play().catch(() => {
        setIsLoading(false);
        setIsPlaying(false);
        setError('Unable to start playback right now.');
      });
    }
  }, [mode, isPlaying, liveConfigured, playLive]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const stop = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    setMode('idle');
    setIsPlaying(false);
    setIsLoading(false);
    setError(null);
    setCurrentTime(0);
    setDuration(0);
  }, []);

  const nextEpisode = useCallback(() => {
    if (mode === 'show' && activeShow && activeShow.episodes.length > 1) {
      const next = (activeEpisodeIndex + 1) % activeShow.episodes.length;
      playShowEpisode(activeShow, next);
    }
  }, [mode, activeShow, activeEpisodeIndex, playShowEpisode]);

  const prevEpisode = useCallback(() => {
    if (mode === 'show' && activeShow && activeShow.episodes.length > 1) {
      const prev =
        (activeEpisodeIndex - 1 + activeShow.episodes.length) % activeShow.episodes.length;
      playShowEpisode(activeShow, prev);
    }
  }, [mode, activeShow, activeEpisodeIndex, playShowEpisode]);

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio || mode !== 'show' || !Number.isFinite(seconds)) return;
    audio.currentTime = Math.max(0, seconds);
    setCurrentTime(audio.currentTime);
  }, [mode]);

  const setVolume = useCallback((val: number) => {
    const clamped = Math.max(0, Math.min(1, val));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
    if (clamped > 0 && muted) {
      setMuted(false);
      if (audioRef.current) audioRef.current.muted = false;
    }
  }, [muted]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      return next;
    });
  }, []);

  // Update browser media session metadata when supported
  useEffect(() => {
    if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
      try {
        const title =
          mode === 'live'
            ? `${BRAND.name} — Live Broadcast`
            : activeEpisode?.title || activeShow?.title || BRAND.name;
        const artist =
          mode === 'live'
            ? activeShow?.title || 'Streaming Live'
            : activeShow?.host || BRAND.name;
        navigator.mediaSession.metadata = new MediaMetadata({
          title,
          artist,
          album: BRAND.name,
          artwork: activeShow?.coverUrl ? [{ src: activeShow.coverUrl }] : undefined,
        });
      } catch {
        // Ignore unsupported mediaSession environments
      }
    }
  }, [mode, activeShow, activeEpisode]);

  return (
    <AudioContext.Provider
      value={{
        mode,
        isPlaying,
        isLoading,
        error,
        activeShow,
        activeEpisodeIndex,
        activeEpisode,
        currentTime,
        duration,
        volume,
        muted,
        liveConfigured,
        playLive,
        toggleLive,
        playShowEpisode,
        togglePlayShow,
        togglePlayPause,
        pause,
        stop,
        nextEpisode,
        prevEpisode,
        seek,
        setVolume,
        toggleMute,
      }}
    >
      {/* Single persistent HTML5 audio element — never autoplay */}
      <audio ref={audioRef} preload="none" className="hidden" aria-hidden="true" />
      {children}
    </AudioContext.Provider>
  );
};

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return ctx;
}
