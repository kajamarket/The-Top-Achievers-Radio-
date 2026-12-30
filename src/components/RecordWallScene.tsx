import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, SkipBack, SkipForward, ArrowUpRight, Radio } from 'lucide-react';
import {
  BRAND,
  ROOM_IMAGE_URL,
  SHOWS,
  RadioShow,
  getContrastTextColor,
} from '../data/radioData';
import { useAudio } from '../context/AudioContext';
import { StationLogo, SafeCoverImage, Equalizer } from './RadioBrand';
import { useStationClock } from './SiteChrome';

const CANVAS_W = 1600;
const CANVAS_H = 893;
const WALL_X0 = 240;
const WALL_X1 = 1265;
const WALL_Y0 = 62;
const WALL_Y1 = 640;

const SPINE_W = 17.4;
const SPINE_GAP = 0.9;
const SPINE_FOOT_Y = 669;
const SHELF_TOTAL_W = SHOWS.length * SPINE_W + (SHOWS.length - 1) * SPINE_GAP;
const SHELF_START_X = Math.round(420 + (806 - SHELF_TOTAL_W) / 2);

const COVER_SIZE = 120;
const COVER_GAP = 9;
const COVER_STEP = COVER_SIZE + COVER_GAP; // 129px

const WALL_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about/' },
  { label: 'Programs', to: '/programs/' },
  { label: 'Live Stream', to: '/live-stream/' },
  { label: 'Schedule', to: '/schedule/' },
  { label: 'Archives', to: '/archives/' },
];

interface RecordWallSceneProps {
  /** Compact heading level control so /archives/ keeps its own page H1 */
  isHome?: boolean;
}

export const RecordWallScene: React.FC<RecordWallSceneProps> = ({ isHome = true }) => {
  const {
    mode,
    isPlaying,
    isLoading,
    error,
    activeShow,
    activeEpisode,
    activeEpisodeIndex,
    toggleLive,
    togglePlayShow,
    playShowEpisode,
    togglePlayPause,
  } = useAudio();

  const clock = useStationClock();
  const [viewport, setViewport] = useState<{ w: number; h: number }>({ w: 1440, h: 893 });
  const [roomFailed, setRoomFailed] = useState(false);

  // Focus starts on the 6th show (index 5 = Just Music)
  const [focusedIndex, setFocusedIndex] = useState<number>(5);
  const [pulledIndex, setPulledIndex] = useState<number | null>(null);
  const [sleevePhase, setSleevePhase] = useState<'closed' | 'opening' | 'open' | 'closing'>('closed');
  const [discOut, setDiscOut] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const dragRef = useRef<{ active: boolean; startX: number; accum: number; moved: boolean }>({
    active: false,
    startX: 0,
    accum: 0,
    moved: false,
  });
  const wheelLockRef = useRef<number>(0);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    const update = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    update();
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('resize', update);
      clearTimers();
    };
  }, []);

  // Compute exact cover scale and visible wall rectangle in canvas coordinates
  const metrics = useMemo(() => {
    const scale = Math.max(viewport.w / CANVAS_W, viewport.h / CANVAS_H);
    const offsetX = (viewport.w - CANVAS_W * scale) / 2;
    const offsetY = (viewport.h - CANVAS_H * scale) / 2;

    const vx0 = -offsetX / scale;
    const vx1 = (viewport.w - offsetX) / scale;
    const vy0 = -offsetY / scale;
    const vy1 = (viewport.h - offsetY) / scale;

    const isNarrow = viewport.w < 760;

    const visL = Math.max(WALL_X0, vx0 + 8);
    const visR = Math.min(WALL_X1, vx1 - 8);
    const visT = Math.max(WALL_Y0, vy0 + 8);
    const visB = Math.min(WALL_Y1, vy1 - 8);
    const visW = Math.max(280, visR - visL);
    const visH = Math.max(360, visB - visT);
    const visCX = visL + visW / 2;
    const isCompact = visW < 700;

    // Shelf scroll bounds when viewport is narrower than the full 22-spine row
    const shelfVisibleL = Math.max(0, vx0 + 12);
    const shelfVisibleR = Math.min(CANVAS_W, vx1 - 12);
    const useScrollShelf = isNarrow || shelfVisibleR - shelfVisibleL < SHELF_TOTAL_W + 24;

    return {
      scale,
      offsetX,
      offsetY,
      visL,
      visR,
      visT,
      visB,
      visW,
      visH,
      visCX,
      isCompact,
      isNarrow,
      useScrollShelf,
    };
  }, [viewport]);

  const pulledShow: RadioShow | null = pulledIndex !== null ? SHOWS[pulledIndex] : null;

  const isPulledPlaying = Boolean(
    pulledShow && mode === 'show' && activeShow?.slug === pulledShow.slug && isPlaying
  );
  const isPulledActive = Boolean(
    pulledShow && mode === 'show' && activeShow?.slug === pulledShow.slug
  );
  const isLivePlaying = mode === 'live' && isPlaying;

  // Pull a record choreography
  const pullRecord = useCallback(
    (index: number, swapDirect = false) => {
      const clamped = ((index % SHOWS.length) + SHOWS.length) % SHOWS.length;
      clearTimers();
      setFocusedIndex(clamped);
      setPulledIndex(clamped);

      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion || swapDirect) {
        setSleevePhase('open');
        setDiscOut(true);
        setTextVisible(true);
        return;
      }

      setDiscOut(false);
      setTextVisible(false);
      setSleevePhase('opening');

      timersRef.current.push(
        window.setTimeout(() => {
          setSleevePhase('open');
          setDiscOut(true);
          setTextVisible(true);
        }, 420)
      );
    },
    []
  );

  // Return record back to shelf
  const returnRecord = useCallback(() => {
    if (pulledIndex === null) return;
    clearTimers();

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setDiscOut(false);
      setTextVisible(false);
      setSleevePhase('closed');
      setPulledIndex(null);
      return;
    }

    setDiscOut(false);
    setTextVisible(false);

    timersRef.current.push(
      window.setTimeout(() => {
        setSleevePhase('closing');
      }, 220)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        setSleevePhase('closed');
        setPulledIndex(null);
      }, 740)
    );
  }, [pulledIndex]);

  const stepShow = useCallback(
    (delta: number) => {
      if (pulledIndex !== null) {
        pullRecord(pulledIndex + delta, true);
      } else {
        setFocusedIndex((prev) => ((prev + delta) % SHOWS.length + SHOWS.length) % SHOWS.length);
      }
    },
    [pulledIndex, pullRecord]
  );

  // Keyboard shortcuts: Left/Right arrows, Escape, Space (not while typing)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      const isTyping =
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        Boolean(target?.isContentEditable);

      if (isTyping) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepShow(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepShow(-1);
      } else if (e.key === 'Escape' && pulledIndex !== null) {
        e.preventDefault();
        returnRecord();
      } else if (e.code === 'Space' && pulledShow) {
        e.preventDefault();
        if (pulledShow.episodes.length > 0) {
          togglePlayShow(pulledShow);
        }
      } else if (e.code === 'Space' && !pulledShow && mode !== 'idle') {
        e.preventDefault();
        togglePlayPause();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepShow, pulledIndex, returnRecord, pulledShow, togglePlayShow, togglePlayPause, mode]);

  // Cover row drag handlers (1 cover / 129px)
  const handleRowPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pulledIndex !== null) return;
    dragRef.current = { active: true, startX: e.clientX, accum: 0, moved: false };
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleRowPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || pulledIndex !== null) return;
    const dx = e.clientX - dragRef.current.startX;
    dragRef.current.startX = e.clientX;
    dragRef.current.accum += dx / metrics.scale;

    if (Math.abs(dragRef.current.accum) > 10) {
      dragRef.current.moved = true;
    }

    if (dragRef.current.accum <= -COVER_STEP) {
      dragRef.current.accum += COVER_STEP;
      setFocusedIndex((i) => Math.min(SHOWS.length - 1, i + 1));
    } else if (dragRef.current.accum >= COVER_STEP) {
      dragRef.current.accum -= COVER_STEP;
      setFocusedIndex((i) => Math.max(0, i - 1));
    }
  };

  const handleRowPointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
    window.setTimeout(() => {
      dragRef.current.moved = false;
    }, 30);
  };

  // Trackpad / mouse wheel: 1 step per gesture
  const handleRowWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (pulledIndex !== null) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 12) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 260) return;
    wheelLockRef.current = now;
    e.preventDefault();
    setFocusedIndex((prev) =>
      Math.max(0, Math.min(SHOWS.length - 1, prev + (delta > 0 ? 1 : -1)))
    );
  };

  // Sleeve size adapts gently on ultra-compact mobile walls so disc stays visible
  const sleeveSize = metrics.isCompact ? Math.min(180, Math.round(metrics.visW * 0.48)) : 260;
  const discSize = Math.round(sleeveSize * (236 / 260));
  const discSlide = Math.round(sleeveSize * (128 / 260));
  const sleeveLeft = Math.round(metrics.visCX - 30 * (metrics.isCompact ? 0.5 : 1) - sleeveSize / 2);
  const sleeveTop = Math.round(metrics.visT + (metrics.isCompact ? 132 : 143));

  // Starting offset from spine to sleeve position for unfold animation
  const spineCenterX = (index: number) => SHELF_START_X + index * (SPINE_W + SPINE_GAP) + SPINE_W / 2;
  const spineOriginStyle = useMemo(() => {
    const idx = pulledIndex ?? focusedIndex;
    const sx = spineCenterX(idx) - (sleeveLeft + sleeveSize / 2);
    const sy = SPINE_FOOT_Y - SHOWS[idx].spineHeight / 2 - (sleeveTop + sleeveSize / 2);
    return {
      '--start-x': `${sx}px`,
      '--start-y': `${sy}px`,
      '--start-sx': `${SPINE_W / sleeveSize}`,
      '--start-sy': `${SHOWS[idx].spineHeight / sleeveSize}`,
      '--start-rot': `${SHOWS[idx].spineLean}deg`,
    } as React.CSSProperties;
  }, [pulledIndex, focusedIndex, sleeveLeft, sleeveTop, sleeveSize]);

  // Cover row transform: centre focused cover inside visible wall
  const coverRowOffset = useMemo(() => {
    const beforeW = focusedIndex * COVER_STEP;
    const focusedCenter = beforeW + 22 + COVER_SIZE / 2;
    return Math.round(metrics.visW / 2 - focusedCenter);
  }, [focusedIndex, metrics.visW]);

  const isRecordOut = pulledIndex !== null && sleevePhase !== 'closed';
  const HeadingTag = isHome ? 'h1' : 'h2';

  const currentTrackLabel = useMemo(() => {
    if (!pulledShow) return '';
    if (pulledShow.episodes.length === 0) return 'No episodes yet';
    if (isPulledActive && activeEpisode) return activeEpisode.title;
    return pulledShow.episodes[0].title;
  }, [pulledShow, isPulledActive, activeEpisode]);

  return (
    <section
      aria-label="Interactive Record Wall"
      className="relative w-full h-[100svh] min-h-[600px] overflow-hidden bg-[#e9e9ec] select-none"
    >
      {/* Scaled 1600×893 Scene Canvas */}
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{
          width: `${CANVAS_W}px`,
          height: `${CANVAS_H}px`,
          transform: `translate3d(${metrics.offsetX}px, ${metrics.offsetY}px, 0) scale(${metrics.scale})`,
        }}
      >
        {/* Architectural Room Backdrop (Image + clean fallback) */}
        <div
          className="absolute inset-0 bg-[#f2f2f3]"
          style={{
            backgroundImage:
              'linear-gradient(180deg, #e7e7ea 0%, #ffffff 10%, #ffffff 74%, #dedee2 75%, #d6d6da 100%)',
          }}
        >
          {!roomFailed && (
            <img
              src={ROOM_IMAGE_URL}
              alt="Minimal white living room wall with long low shelf ledge and turntable sideboard"
              referrerPolicy="no-referrer"
              onError={() => setRoomFailed(true)}
              className="w-full h-full object-cover pointer-events-none"
              draggable={false}
            />
          )}
        </div>

        {/* WALL INTERFACE AREA (fits visible wall with 8px inset on narrow viewports) */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: `${metrics.visL}px`,
            top: `${metrics.visT}px`,
            width: `${metrics.visW}px`,
            height: `${metrics.visH}px`,
          }}
        >
          {/* Header Row: 28px side inset, 22px top */}
          <header
            className="absolute left-0 right-0 flex items-start justify-between gap-4 pointer-events-auto"
            style={{
              top: '22px',
              paddingLeft: metrics.isCompact ? '14px' : '28px',
              paddingRight: metrics.isCompact ? '14px' : '28px',
            }}
          >
            {/* Left: 34px Logo + Site Name + Welcome Tagline */}
            <Link to="/" className="flex items-center gap-2.5 text-[#17181c] shrink-0">
              <StationLogo size={metrics.isCompact ? 28 : 34} />
              <div className="min-w-0">
                <div
                  className="font-extrabold tracking-[-0.025em] leading-[1.05] text-[#17181c]"
                  style={{ fontSize: metrics.isCompact ? '12px' : '14px' }}
                >
                  {BRAND.name}
                </div>
                <div
                  className="leading-tight mt-[2px]"
                  style={{
                    fontSize: '10px',
                    color: 'rgba(23, 24, 28, 0.46)',
                  }}
                >
                  {BRAND.tagline}
                </div>
              </div>
            </Link>

            {/* Right: Live Clock (15s refresh) + Support link */}
            <div className="flex items-start gap-4 shrink-0 text-right">
              {!metrics.isCompact && (
                <div className="leading-[1.15]">
                  <div className="font-mono text-[13px] font-medium text-[#17181c] tabular-nums">
                    {clock.time}
                  </div>
                  <div className="font-mono text-[9px] text-[#17181c]/46 whitespace-nowrap">
                    {clock.date}
                  </div>
                </div>
              )}
              <a
                href={BRAND.supportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#17181c]/70 hover:text-[#17181c] border border-[#17181c]/20 rounded-[3px] px-2.5 py-1.5 transition-colors whitespace-nowrap"
              >
                Support
              </a>
            </div>
          </header>

          {/* Top Centre: 2-Segment Outlined Toggle ("Wall" | "Shelf") */}
          <div
            className="absolute left-1/2 -translate-x-1/2 pointer-events-auto"
            style={{ top: '26px' }}
            role="group"
            aria-label="View mode"
          >
            <div className="inline-flex border border-[#17181c] rounded-[3px] overflow-hidden bg-white/70 backdrop-blur-[4px]">
              <button
                type="button"
                onClick={returnRecord}
                aria-pressed={!isRecordOut}
                className={`px-3 py-[5px] font-mono text-[9px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  !isRecordOut
                    ? 'bg-[#17181c] text-white'
                    : 'bg-transparent text-[#17181c] hover:bg-[#17181c]/8'
                }`}
              >
                Wall
              </button>
              <button
                type="button"
                onClick={() => pullRecord(focusedIndex)}
                aria-pressed={isRecordOut}
                className={`px-3 py-[5px] font-mono text-[9px] uppercase tracking-[0.12em] border-l border-[#17181c] transition-colors cursor-pointer ${
                  isRecordOut
                    ? 'bg-[#17181c] text-white'
                    : 'bg-transparent text-[#17181c] hover:bg-[#17181c]/8'
                }`}
              >
                Shelf
              </button>
            </div>
          </div>

          {/* Wall Navigation Row + Clear "Listen Live" button */}
          <div
            className="absolute left-0 right-0 flex items-center justify-between gap-3 pointer-events-auto"
            style={{
              top: metrics.isCompact ? '68px' : '74px',
              paddingLeft: metrics.isCompact ? '14px' : '28px',
              paddingRight: metrics.isCompact ? '14px' : '28px',
            }}
          >
            <nav
              aria-label="Main menu"
              className="flex items-center gap-3.5 overflow-x-auto shelf-scroll py-0.5"
            >
              {WALL_NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="font-mono text-[9px] uppercase tracking-[0.09em] text-[#17181c]/62 hover:text-[#17181c] transition-colors whitespace-nowrap shrink-0"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              onClick={toggleLive}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#17181c] text-white font-mono text-[9px] uppercase tracking-[0.1em] rounded-[3px] hover:bg-[#17181c]/85 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Radio className="w-3 h-3" aria-hidden="true" />
              <span>{isLivePlaying ? 'Pause Live' : 'Listen Live'}</span>
            </button>
          </div>

          {/* Accessible SR-only Heading on Home when no record is out */}
          {isHome && !pulledShow && (
            <h1 className="sr-only">
              {BRAND.name} — {BRAND.tagline}
            </h1>
          )}

          {/* COVER ROW (158px below wall top, 250px tall, clipped) */}
          <div
            className={`absolute left-0 right-0 overflow-hidden transition-all duration-500 ${
              isRecordOut
                ? 'opacity-0 translate-y-[18px] pointer-events-none'
                : 'opacity-100 translate-y-0 pointer-events-auto'
            }`}
            style={{
              top: '158px',
              height: '250px',
              transitionTimingFunction: 'cubic-bezier(.2,.8,.2,1)',
              cursor: isDragging ? 'grabbing' : 'grab',
            }}
            onPointerDown={handleRowPointerDown}
            onPointerMove={handleRowPointerMove}
            onPointerUp={handleRowPointerUp}
            onPointerCancel={handleRowPointerUp}
            onWheel={handleRowWheel}
            aria-label="Show covers carousel"
          >
            <div
              className="flex items-start pt-[40px]"
              style={{
                transform: `translate3d(${coverRowOffset}px, 0, 0)`,
                transition: isDragging
                  ? 'none'
                  : 'transform 0.7s cubic-bezier(.2,.8,.2,1)',
                gap: `${COVER_GAP}px`,
              }}
            >
              {SHOWS.map((show, idx) => {
                const isFocused = idx === focusedIndex;
                return (
                  <div
                    key={show.slug}
                    className="flex flex-col items-center shrink-0"
                    style={{
                      width: `${COVER_SIZE}px`,
                      marginLeft: isFocused ? '22px' : '0px',
                      marginRight: isFocused ? '22px' : '0px',
                      transition: 'margin 0.6s cubic-bezier(.2,.8,.2,1)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (dragRef.current.moved) return;
                        if (isFocused) {
                          pullRecord(idx);
                        } else {
                          setFocusedIndex(idx);
                        }
                      }}
                      aria-label={isFocused ? `Pull ${show.title} record` : `Focus ${show.title}`}
                      className="block rounded-[4px] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#17181c]"
                      style={{
                        width: `${COVER_SIZE}px`,
                        height: `${COVER_SIZE}px`,
                        transform: isFocused ? 'scale(1.3)' : 'scale(1)',
                        transformOrigin: 'center center',
                        boxShadow: isFocused
                          ? '0 22px 38px -16px rgba(42, 30, 92, 0.52)'
                          : '0 14px 26px -14px rgba(42, 30, 92, 0.42)',
                        transition:
                          'transform 0.6s cubic-bezier(.2,.8,.2,1), box-shadow 0.6s cubic-bezier(.2,.8,.2,1)',
                      }}
                    >
                      <SafeCoverImage
                        src={show.coverUrl}
                        alt={`${show.title} cover artwork`}
                        fallbackColor={show.spineColor}
                        fallbackLabel={show.title}
                        className="w-full h-full object-cover"
                      />
                    </button>

                    {/* 10px Caption under focused cover */}
                    <div
                      className="text-center transition-opacity duration-300 mt-[28px] w-[160px]"
                      style={{ opacity: isFocused ? 1 : 0 }}
                    >
                      <div className="text-[10px] font-semibold text-[#17181c] leading-tight truncate">
                        {show.title}
                      </div>
                      {show.subtitle && (
                        <div className="text-[9.5px] text-[#17181c]/46 leading-tight truncate mt-[1px]">
                          {show.subtitle}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* PULLED RECORD TITLE BLOCK (bottom-left of visible wall) */}
          {pulledShow && (
            <div
              className="absolute bottom-[32px] pointer-events-auto transition-all duration-500"
              style={{
                left: metrics.isCompact ? '14px' : '28px',
                maxWidth: metrics.isCompact ? '58%' : '46%',
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? 'translate3d(0,0,0)' : 'translate3d(0,14px,0)',
                transitionTimingFunction: 'cubic-bezier(.2,.8,.2,1)',
              }}
            >
              {(pulledShow.host || pulledShow.subtitle) && (
                <div className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#17181c]/60 mb-1.5 truncate">
                  {pulledShow.host || pulledShow.subtitle}
                </div>
              )}

              <HeadingTag
                className="font-extrabold uppercase text-[#17181c]"
                style={{
                  fontSize: metrics.isCompact ? '27px' : '44px',
                  lineHeight: 0.92,
                  letterSpacing: '-0.04em',
                  textWrap: 'balance',
                }}
              >
                {pulledShow.title}
              </HeadingTag>

              <div className="font-mono text-[9px] text-[#17181c]/46 mt-2">
                {pulledShow.showTimes} · {pulledShow.timezone}
              </div>

              <Link
                to={`/show/${pulledShow.slug}/`}
                className="inline-flex items-center gap-1 mt-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#17181c] border-b border-[#17181c]/40 hover:border-[#17181c] pb-[1px] transition-colors"
              >
                <span>View show</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            </div>
          )}

          {/* PULLED RECORD GLASS PLAYER (bottom-right of visible wall, 236px wide) */}
          {pulledShow && (
            <div
              className="absolute bottom-[32px] pointer-events-auto transition-all duration-500"
              style={{
                right: metrics.isCompact ? '14px' : '28px',
                width: metrics.isCompact ? 'auto' : '236px',
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? 'translate3d(0,0,0)' : 'translate3d(0,14px,0)',
                transitionTimingFunction: 'cubic-bezier(.2,.8,.2,1)',
              }}
            >
              <div
                className="rounded-[9px] border border-[#17181c]/12 px-2.5 py-2 flex items-center gap-2.5"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.55)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  boxShadow: '0 16px 36px -18px rgba(23, 24, 28, 0.34)',
                }}
              >
                {!metrics.isCompact && (
                  <>
                    <div className="w-[40px] h-[40px] rounded-[4px] overflow-hidden shrink-0">
                      <SafeCoverImage
                        src={pulledShow.coverUrl}
                        alt={pulledShow.title}
                        fallbackColor={pulledShow.spineColor}
                        fallbackLabel={pulledShow.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-semibold text-[#17181c] truncate leading-tight">
                        {pulledShow.title}
                      </div>
                      <div className="text-[10px] text-[#17181c]/55 truncate leading-tight mt-[2px]">
                        {isPulledActive && isLoading
                          ? 'Loading...'
                          : isPulledActive && error
                            ? error
                            : currentTrackLabel}
                      </div>
                    </div>

                    <Equalizer playing={isPulledPlaying} className="text-[#17181c] shrink-0" />
                  </>
                )}

                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepShow(-1)}
                    aria-label="Previous show on shelf"
                    className="w-6 h-6 inline-flex items-center justify-center rounded-full hover:bg-[#17181c]/10 text-[#17181c] cursor-pointer"
                  >
                    <SkipBack className="w-3 h-3" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (pulledShow.episodes.length > 0) {
                        togglePlayShow(pulledShow);
                      }
                    }}
                    disabled={pulledShow.episodes.length === 0}
                    aria-label={
                      pulledShow.episodes.length === 0
                        ? 'No episodes yet'
                        : isPulledPlaying
                          ? 'Pause record'
                          : 'Play record'
                    }
                    className={`w-7 h-7 inline-flex items-center justify-center rounded-full transition-colors ${
                      pulledShow.episodes.length === 0
                        ? 'bg-[#17181c]/20 text-[#17181c]/45 cursor-not-allowed'
                        : 'bg-[#17181c] text-white hover:bg-[#17181c]/85 cursor-pointer'
                    }`}
                  >
                    {isPulledPlaying ? (
                      <Pause className="w-3 h-3" />
                    ) : (
                      <Play className="w-3 h-3 ml-[1px]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => stepShow(1)}
                    aria-label="Next show on shelf"
                    className="w-6 h-6 inline-flex items-center justify-center rounded-full hover:bg-[#17181c]/10 text-[#17181c] cursor-pointer"
                  >
                    <SkipForward className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Quick episode selector strip when the pulled show has real tracks */}
              {!metrics.isCompact && pulledShow.episodes.length > 1 && (
                <div className="flex items-center justify-end gap-1 mt-1.5 pr-1">
                  {pulledShow.episodes.map((ep, idx) => {
                    const active = isPulledActive && activeEpisodeIndex === idx;
                    return (
                      <button
                        key={ep.id}
                        type="button"
                        onClick={() => playShowEpisode(pulledShow, idx)}
                        aria-label={`Play ${ep.title}`}
                        title={ep.title}
                        className={`font-mono text-[8.5px] px-1.5 py-[2px] rounded-[2px] transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#17181c] text-white'
                            : 'bg-white/60 text-[#17181c]/65 hover:bg-white hover:text-[#17181c]'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* PULLED RECORD STAGE: Sleeve + Sliding Vinyl Disc + Tonearm (in canvas px) */}
        {pulledShow && sleevePhase !== 'closed' && (
          <div className="pointer-events-none">
            {/* Sliding Grooved Vinyl Disc */}
            <button
              type="button"
              onClick={() => {
                if (pulledShow.episodes.length > 0) {
                  togglePlayShow(pulledShow);
                }
              }}
              disabled={pulledShow.episodes.length === 0}
              aria-label={
                pulledShow.episodes.length === 0
                  ? `${pulledShow.title} — No episodes yet`
                  : isPulledPlaying
                    ? 'Pause record'
                    : 'Play record'
              }
              className="absolute rounded-full pointer-events-auto focus-visible:outline-2 focus-visible:outline-[#17181c]"
              style={{
                width: `${discSize}px`,
                height: `${discSize}px`,
                left: `${sleeveLeft + (sleeveSize - discSize) / 2}px`,
                top: `${sleeveTop + (sleeveSize - discSize) / 2}px`,
                transform: discOut
                  ? `translate3d(${discSlide}px, 0, 0)`
                  : 'translate3d(0px, 0, 0)',
                opacity: discOut ? 1 : 0,
                transition: 'transform 0.8s cubic-bezier(.2,.8,.2,1), opacity 0.45s ease',
                cursor: pulledShow.episodes.length > 0 ? 'pointer' : 'not-allowed',
                zIndex: 22,
              }}
            >
              <span
                className={`block w-full h-full rounded-full relative overflow-hidden ${
                  isPulledPlaying ? 'vinyl-spinning' : ''
                }`}
                style={{
                  background:
                    'radial-gradient(circle at center, #0e0e11 0%, #1d1e24 38%, #0d0d10 42%, #181920 50%, #0e0e12 58%, #1d1e25 66%, #0b0b0e 76%, #18191f 86%, #0a0a0d 100%)',
                  boxShadow: '0 22px 42px -18px rgba(10, 10, 14, 0.65)',
                }}
              >
                {/* Rotating specular sheen */}
                <span
                  className="absolute inset-0 rounded-full opacity-35"
                  style={{
                    background:
                      'conic-gradient(from 15deg, transparent 0deg, rgba(255,255,255,0.4) 38deg, transparent 78deg, transparent 180deg, rgba(255,255,255,0.35) 218deg, transparent 258deg)',
                  }}
                />
                {/* Fine groove lines */}
                <span
                  className="absolute inset-[10px] rounded-full opacity-25"
                  style={{
                    backgroundImage:
                      'repeating-radial-gradient(circle at center, rgba(255,255,255,0.32) 0px, rgba(255,255,255,0.32) 1px, transparent 1px, transparent 4px)',
                  }}
                />
                {/* Centre Label in album shade */}
                <span
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center"
                  style={{
                    width: `${Math.round(discSize * 0.34)}px`,
                    height: `${Math.round(discSize * 0.34)}px`,
                    backgroundColor: pulledShow.spineColor,
                    border: '1px solid rgba(0,0,0,0.2)',
                  }}
                >
                  <span className="w-[8px] h-[8px] rounded-full bg-[#e9e9ec] border border-black/30" />
                </span>
              </span>
            </button>

            {/* Tonearm (fades in right of disc, rest -8°, playing +27° in 0.9s) */}
            <div
              aria-hidden="true"
              className="absolute pointer-events-none"
              style={{
                left: `${sleeveLeft + (sleeveSize - discSize) / 2 + discSlide + discSize - 10}px`,
                top: `${sleeveTop + 26}px`,
                width: '32px',
                height: '32px',
                opacity: discOut ? 1 : 0,
                transition: 'opacity 0.5s ease 0.25s',
                zIndex: 24,
              }}
            >
              {/* Pivot base */}
              <div className="w-[24px] h-[24px] rounded-full bg-[#17181c] border-[3px] border-white/80 shadow-md" />
              {/* Arm rod + angled headshell */}
              <div
                style={{
                  position: 'absolute',
                  left: '10px',
                  top: '12px',
                  width: '4px',
                  height: `${metrics.isCompact ? 82 : 112}px`,
                  transformOrigin: '2px 0px',
                  transform: `rotate(${isPulledPlaying ? 27 : -8}deg)`,
                  transition: 'transform 0.9s cubic-bezier(.2,.8,.2,1)',
                }}
              >
                <div className="w-[3px] h-full bg-[#17181c] rounded-full shadow-sm mx-auto" />
                <div
                  className="absolute -bottom-[8px] -left-[5px] w-[14px] h-[16px] bg-[#17181c] rounded-[2px]"
                  style={{ transform: 'rotate(22deg)' }}
                />
              </div>
            </div>

            {/* Record Sleeve (clicks to return to shelf) */}
            <button
              type="button"
              onClick={returnRecord}
              aria-label="Put the record back"
              className={`absolute rounded-[3px] overflow-hidden pointer-events-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-[#17181c] ${
                sleevePhase === 'opening'
                  ? 'sleeve-enter'
                  : sleevePhase === 'closing'
                    ? 'sleeve-exit'
                    : ''
              }`}
              style={{
                ...spineOriginStyle,
                left: `${sleeveLeft}px`,
                top: `${sleeveTop}px`,
                width: `${sleeveSize}px`,
                height: `${sleeveSize}px`,
                boxShadow: '0 28px 54px -18px rgba(23, 24, 28, 0.55)',
                zIndex: 23,
              }}
            >
              <SafeCoverImage
                src={pulledShow.coverUrl}
                alt={`${pulledShow.title} record sleeve`}
                fallbackColor={pulledShow.spineColor}
                fallbackLabel={pulledShow.title}
                className="w-full h-full object-cover"
              />
            </button>
          </div>
        )}

        {/* HINT ABOVE SPINES (hidden while a record is out) */}
        {!isRecordOut && (
          <div
            className="absolute text-center pointer-events-none font-mono text-[9px] uppercase tracking-[0.14em]"
            style={{
              left: `${metrics.visL}px`,
              width: `${metrics.visW}px`,
              top: `${SPINE_FOOT_Y - 134}px`,
              color: 'rgba(23, 24, 28, 0.46)',
            }}
          >
            Pull a record from the shelf
          </div>
        )}

        {/* SHELF OF 22 VINYL SPINES */}
        {!metrics.useScrollShelf ? (
          <div
            className="absolute pointer-events-auto"
            style={{
              left: `${SHELF_START_X}px`,
              top: `${SPINE_FOOT_Y - 150}px`,
              width: `${SHELF_TOTAL_W}px`,
              height: '154px',
            }}
            role="list"
            aria-label="Show record spines"
          >
            {SHOWS.map((show, idx) => {
              const isPulled = pulledIndex === idx;
              const isHovered = hoveredIndex === idx;
              const isFocused = focusedIndex === idx && pulledIndex === null;
              const lift = isPulled ? 34 : isHovered ? 12 : isFocused ? 4 : 0;
              const textColor = getContrastTextColor(show.spineColor);
              const left = idx * (SPINE_W + SPINE_GAP);

              return (
                <div
                  key={show.slug}
                  role="listitem"
                  className="absolute"
                  style={{
                    left: `${left}px`,
                    bottom: '4px',
                    width: `${SPINE_W}px`,
                    height: `${show.spineHeight}px`,
                  }}
                >
                  {/* Contact shadow on ledge */}
                  <div
                    aria-hidden="true"
                    className="absolute left-[1px] right-[1px] -bottom-[3px] h-[5px] rounded-full blur-[2px]"
                    style={{ backgroundColor: 'rgba(23,24,28,0.28)' }}
                  />

                  <button
                    type="button"
                    aria-label={show.title}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onFocus={() => setHoveredIndex(idx)}
                    onBlur={() => setHoveredIndex(null)}
                    onClick={() => {
                      if (isPulled) {
                        returnRecord();
                      } else {
                        pullRecord(idx, pulledIndex !== null);
                      }
                    }}
                    className="relative w-full h-full rounded-t-[2px] flex flex-col items-center justify-between pt-[6px] pb-[5px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#17181c]"
                    style={{
                      backgroundColor: show.spineColor,
                      color: textColor,
                      boxShadow:
                        'inset 1.5px 0 0 rgba(255,255,255,0.24), inset -2px 0 3px rgba(0,0,0,0.24)',
                      transformOrigin: 'center bottom',
                      transform: `translate3d(0, ${-lift}px, 0) rotate(${isPulled ? 0 : show.spineLean}deg)`,
                      filter: isPulled ? 'brightness(0.72)' : 'none',
                      transition:
                        'transform 0.28s cubic-bezier(.2,.8,.2,1), filter 0.28s ease',
                    }}
                  >
                    {/* Vertical bottom-to-top title + subtitle */}
                    <div
                      className="flex-1 flex items-center justify-center overflow-hidden min-h-0"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      <span
                        className="font-extrabold uppercase truncate leading-none"
                        style={{ fontSize: '6.6px', letterSpacing: '0.02em', maxHeight: '72px' }}
                      >
                        {show.title}
                      </span>
                      {show.subtitle && (
                        <span
                          className="font-mono truncate leading-none opacity-75 mt-[1px]"
                          style={{ fontSize: '5.2px', maxHeight: '42px' }}
                        >
                          {show.subtitle}
                        </span>
                      )}
                    </div>

                    {/* Ring-and-dot glyph at foot */}
                    <span
                      aria-hidden="true"
                      className="w-[7px] h-[7px] rounded-full border flex items-center justify-center shrink-0 mt-[3px]"
                      style={{ borderColor: textColor, opacity: 0.72 }}
                    >
                      <span
                        className="w-[2px] h-[2px] rounded-full"
                        style={{ backgroundColor: textColor }}
                      />
                    </span>
                  </button>

                  {/* Ink Tooltip on hover / focus */}
                  {isHovered && !isPulled && (
                    <div
                      role="tooltip"
                      className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#17181c] text-white font-mono text-[9px] px-2 py-1 rounded-[3px] shadow-md pointer-events-none z-40"
                      style={{ bottom: `${show.spineHeight + 20}px` }}
                    >
                      {show.title}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          /* Horizontally scrollable shelf for phone / narrow screens */
          <div
            className="absolute overflow-x-auto shelf-scroll pointer-events-auto"
            style={{
              left: `${metrics.visL}px`,
              width: `${metrics.visW}px`,
              top: `${SPINE_FOOT_Y - 148}px`,
              height: '154px',
            }}
            role="list"
            aria-label="Scrollable show record spines"
          >
            <div className="flex items-end gap-[3px] px-4 h-full pb-[4px]" style={{ width: 'max-content' }}>
              {SHOWS.map((show, idx) => {
                const isPulled = pulledIndex === idx;
                const textColor = getContrastTextColor(show.spineColor);
                return (
                  <button
                    key={show.slug}
                    role="listitem"
                    type="button"
                    aria-label={show.title}
                    onClick={() => {
                      if (isPulled) {
                        returnRecord();
                      } else {
                        pullRecord(idx, pulledIndex !== null);
                      }
                    }}
                    className="relative rounded-t-[2px] flex flex-col items-center justify-between pt-[6px] pb-[5px] shrink-0 cursor-pointer"
                    style={{
                      width: '26px',
                      height: `${show.spineHeight}px`,
                      backgroundColor: show.spineColor,
                      color: textColor,
                      boxShadow:
                        'inset 1.5px 0 0 rgba(255,255,255,0.24), inset -2px 0 3px rgba(0,0,0,0.24)',
                      transform: `translate3d(0, ${isPulled ? -30 : 0}px, 0)`,
                      filter: isPulled ? 'brightness(0.72)' : 'none',
                      transition: 'transform 0.25s cubic-bezier(.2,.8,.2,1)',
                    }}
                  >
                    <span
                      className="font-extrabold uppercase truncate leading-none"
                      style={{
                        writingMode: 'vertical-rl',
                        transform: 'rotate(180deg)',
                        fontSize: '7px',
                        maxHeight: '78px',
                      }}
                    >
                      {show.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-[7px] h-[7px] rounded-full border flex items-center justify-center shrink-0"
                      style={{ borderColor: textColor, opacity: 0.72 }}
                    >
                      <span
                        className="w-[2px] h-[2px] rounded-full"
                        style={{ backgroundColor: textColor }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
