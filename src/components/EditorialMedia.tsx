import React, { useState } from 'react';
import { IMAGES } from '../data/salonData';

export type MediaVariant =
  | 'hero-cover'
  | 'hair-main'
  | 'hair-closeup'
  | 'nails-main'
  | 'facials-main'
  | 'essentials-main'
  | 'spa-main'
  | 'bridal-main'
  | 'studio-main'
  | 'team-main';

interface EditorialMediaProps {
  variant: MediaVariant;
  alt: string;
  className?: string;
  imgClassName?: string;
  showFrameAccent?: boolean;
}

const PHOTO_MAP: Record<
  MediaVariant,
  {
    src: string;
    objectPos: string;
    filterStyle?: string;
    overlayTint?: string;
    accentColor: string;
    plateLabel: string;
  }
> = {
  'hero-cover': {
    src: IMAGES.heroCover,
    objectPos: 'object-[50%_18%]',
    accentColor: '#FF0055',
    plateLabel: 'Editorial Cover',
  },
  'hair-main': {
    src: IMAGES.hairEditorial,
    objectPos: 'object-[50%_16%]',
    accentColor: '#FF0055',
    plateLabel: 'Hair Studio',
  },
  'hair-closeup': {
    src: IMAGES.hairCloseup,
    objectPos: 'object-center',
    accentColor: '#00FFA6',
    plateLabel: 'Texture & Shine',
  },
  'nails-main': {
    src: IMAGES.nailsStudio,
    objectPos: 'object-center',
    accentColor: '#FF7700',
    plateLabel: 'Nail Atelier',
  },
  'facials-main': {
    src: IMAGES.heroCover,
    objectPos: 'object-[50%_22%]',
    filterStyle: 'brightness(1.06) contrast(0.95) saturate(0.92)',
    overlayTint:
      'linear-gradient(155deg, rgba(246,247,248,0.18) 0%, rgba(0,255,166,0.08) 55%, rgba(1,22,39,0.28) 100%)',
    accentColor: '#00FFA6',
    plateLabel: 'Skincare Edit',
  },
  'essentials-main': {
    src: IMAGES.nailsStudio,
    objectPos: 'object-[70%_55%]',
    filterStyle: 'contrast(1.04) saturate(1.06)',
    overlayTint:
      'linear-gradient(135deg, rgba(255,0,85,0.12) 0%, rgba(255,119,0,0.08) 60%, rgba(1,22,39,0.18) 100%)',
    accentColor: '#FF0055',
    plateLabel: 'Everyday Collection',
  },
  'spa-main': {
    src: IMAGES.hairCloseup,
    objectPos: 'object-[45%_35%]',
    filterStyle: 'brightness(0.74) contrast(1.08) saturate(0.75)',
    overlayTint:
      'linear-gradient(115deg, rgba(1,22,39,0.78) 0%, rgba(1,22,39,0.35) 55%, rgba(0,255,166,0.12) 100%)',
    accentColor: '#00FFA6',
    plateLabel: 'Spa Sanctuary',
  },
  'bridal-main': {
    src: IMAGES.heroCover,
    objectPos: 'object-[50%_14%]',
    filterStyle: 'contrast(1.06) saturate(1.12)',
    overlayTint:
      'linear-gradient(160deg, rgba(255,0,85,0.16) 0%, rgba(255,119,0,0.1) 48%, rgba(1,22,39,0.52) 100%)',
    accentColor: '#FF7700',
    plateLabel: 'Indian Bridal Editorial',
  },
  'studio-main': {
    src: IMAGES.nailsStudio,
    objectPos: 'object-[50%_40%]',
    filterStyle: 'brightness(0.92) contrast(1.04)',
    overlayTint:
      'linear-gradient(180deg, rgba(1,22,39,0.18) 0%, rgba(1,22,39,0.48) 100%)',
    accentColor: '#00FFA6',
    plateLabel: 'Pali Hill Studio',
  },
  'team-main': {
    src: IMAGES.hairEditorial,
    objectPos: 'object-[50%_20%]',
    filterStyle: 'contrast(1.02)',
    overlayTint:
      'linear-gradient(180deg, rgba(1,22,39,0.05) 0%, rgba(1,22,39,0.35) 100%)',
    accentColor: '#FF0055',
    plateLabel: 'Studio Craft',
  },
};

export const EditorialMedia: React.FC<EditorialMediaProps> = ({
  variant,
  alt,
  className = '',
  imgClassName = '',
  showFrameAccent = false,
}) => {
  const [failed, setFailed] = useState(false);
  const config = PHOTO_MAP[variant];

  return (
    <div
      className={`relative overflow-hidden bg-[#011627] select-none ${className}`}
    >
      {!failed ? (
        <img
          src={config.src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          style={config.filterStyle ? { filter: config.filterStyle } : undefined}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${config.objectPos} ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#011627] via-[#062138] to-[#011627] text-[#F6F7F8]">
          <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            className="mb-4 opacity-90"
            aria-hidden="true"
          >
            <circle cx="32" cy="32" r="26" stroke={config.accentColor} strokeWidth="1.2" />
            <path
              d="M18 42C24 26 40 26 46 42"
              stroke="#00FFA6"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="32" cy="24" r="5" stroke="#F6F7F8" strokeWidth="1.2" />
          </svg>
          <span className="font-editorial italic text-lg text-[#F6F7F8]">
            {config.plateLabel}
          </span>
        </div>
      )}

      {config.overlayTint && !failed && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: config.overlayTint }}
          aria-hidden="true"
        />
      )}

      {/* Bespoke editorial SVG line motifs tailored per beauty discipline */}
      {variant === 'facials-main' && (
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
          viewBox="0 0 400 500"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-10 380C80 310 175 440 280 365C340 322 375 260 415 240"
            stroke="#00FFA6"
            strokeWidth="1.2"
          />
          <circle cx="332" cy="74" r="34" stroke="#FF7700" strokeWidth="1" strokeDasharray="3 4" />
        </svg>
      )}

      {variant === 'bridal-main' && (
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-60"
          viewBox="0 0 400 520"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <rect x="18" y="18" width="364" height="484" stroke="#FF7700" strokeWidth="0.9" strokeOpacity="0.55" />
          <path d="M18 42 L42 18 M358 18 L382 42 M18 478 L42 502 M358 502 L382 478" stroke="#FF0055" strokeWidth="1.4" />
        </svg>
      )}

      {variant === 'spa-main' && (
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
          viewBox="0 0 800 450"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 320 C180 260 320 390 520 310 C640 260 720 295 800 250"
            stroke="#00FFA6"
            strokeWidth="1.2"
          />
          <path
            d="M0 345 C200 285 340 415 540 335 C660 285 730 320 800 275"
            stroke="#00FFA6"
            strokeWidth="0.7"
            strokeOpacity="0.6"
          />
        </svg>
      )}

      {showFrameAccent && (
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-1"
          style={{ backgroundColor: config.accentColor }}
          aria-hidden="true"
        />
      )}
    </div>
  );
};
