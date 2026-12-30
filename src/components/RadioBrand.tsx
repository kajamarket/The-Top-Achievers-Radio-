import React, { useState } from 'react';
import { BRAND } from '../data/radioData';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackColor?: string;
  fallbackLabel?: string;
  style?: React.CSSProperties;
}

/** Resilient cover artwork with instant solid-color/typographic fallback */
export const SafeCoverImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackColor = '#17181c',
  fallbackLabel,
  style,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-end justify-start p-3 select-none ${className}`}
        style={{ backgroundColor: fallbackColor, ...style }}
      >
        <span
          className="font-extrabold uppercase tracking-tight leading-none text-white/90 text-[11px] truncate"
          style={{ textShadow: '0 1px 2px rgba(0,0,0,0.35)' }}
        >
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
      draggable={false}
    />
  );
};

interface StationLogoProps {
  size?: number;
  className?: string;
}

export const StationLogo: React.FC<StationLogoProps> = ({ size = 34, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-[4px] bg-[#17181c] text-white font-extrabold text-[10px] tracking-tight shrink-0 ${className}`}
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        TA
      </span>
    );
  }

  return (
    <img
      src={BRAND.logo}
      alt={`${BRAND.name} logo`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      width={size}
      height={size}
      className={`object-contain rounded-[4px] shrink-0 ${className}`}
      style={{ width: size, height: size }}
    />
  );
};

export const Equalizer: React.FC<{ playing: boolean; className?: string }> = ({
  playing,
  className = '',
}) => (
  <span
    className={`inline-flex items-end gap-[2px] h-[12px] ${playing ? 'eq-playing' : ''} ${className}`}
    aria-hidden="true"
  >
    <span className="eq-b1 w-[2px] h-full bg-current origin-bottom" style={{ transform: playing ? undefined : 'scaleY(0.28)' }} />
    <span className="eq-b2 w-[2px] h-full bg-current origin-bottom" style={{ transform: playing ? undefined : 'scaleY(0.5)' }} />
    <span className="eq-b3 w-[2px] h-full bg-current origin-bottom" style={{ transform: playing ? undefined : 'scaleY(0.36)' }} />
    <span className="eq-b4 w-[2px] h-full bg-current origin-bottom" style={{ transform: playing ? undefined : 'scaleY(0.6)' }} />
  </span>
);
