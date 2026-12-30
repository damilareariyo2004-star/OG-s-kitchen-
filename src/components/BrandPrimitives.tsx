import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BRAND_MEDIA } from '../data/menuConfig';
import type { SpiceLevel } from '../types';

interface BrandLogoProps {
  variant: 'red' | 'white';
  className?: string;
  alt?: string;
}

/**
 * Renders the real OG's Kitchen logo PNG files (`og-logo-red.png` / `og-logo-white.png`).
 * Falls back cleanly to inverted red PNG if white PNG is ever missing.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant,
  className = 'h-9 w-auto object-contain',
  alt = "OG's Kitchen",
}) => {
  const [fallbackToRedInverted, setFallbackToRedInverted] = useState(false);

  const src =
    variant === 'white' && !fallbackToRedInverted
      ? BRAND_MEDIA.logoWhite
      : BRAND_MEDIA.logoRed;

  return (
    <img
      src={src}
      alt={alt}
      onError={() => {
        if (variant === 'white' && !fallbackToRedInverted) {
          setFallbackToRedInverted(true);
        }
      }}
      className={`${className} ${
        variant === 'white' && fallbackToRedInverted
          ? 'brightness-0 invert'
          : ''
      }`}
    />
  );
};

interface SpiceDotsProps {
  level: SpiceLevel;
  showLabel?: boolean;
  dark?: boolean;
}

const SPICE_LABELS: Record<SpiceLevel, string> = {
  0: 'No Spice',
  1: 'Mild',
  2: 'Classic',
  3: 'Fiery',
};

export const SpiceDots: React.FC<SpiceDotsProps> = ({
  level,
  showLabel = false,
  dark = false,
}) => {
  const inactiveColor = dark ? '#3B3431' : '#DFD8CE';
  return (
    <span
      className="inline-flex items-center gap-1.5"
      title={`Spice level: ${SPICE_LABELS[level]}`}
      aria-label={`Spice level: ${SPICE_LABELS[level]}`}
    >
      <span className="inline-flex items-center gap-[3px]">
        {[1, 2, 3].map((dot) => (
          <span
            key={dot}
            className="block h-[5px] w-[5px] rounded-full transition-colors duration-200"
            style={{
              backgroundColor: dot <= level ? '#C81010' : inactiveColor,
            }}
          />
        ))}
      </span>
      {showLabel && (
        <span
          className={`font-mono-tabular text-[10px] uppercase tracking-[0.08em] ${
            dark ? 'text-[#B8AEA5]' : 'text-[#635B54]'
          }`}
        >
          {SPICE_LABELS[level]}
        </span>
      )}
    </span>
  );
};

interface DishImageProps {
  src: string;
  alt: string;
  initials: string;
  fallbackLabel?: string;
  objectPosition?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  compact?: boolean;
}

/**
 * Reusable `<DishImage />` component:
 * - Renders local `/images/<file>` with `object-cover` and smooth load fade-in.
 * - On missing file (`onError`), renders a clean matte espresso editorial fallback card
 *   (`#1A1513` background, subtle grain, faint 10% opacity OG mark, clean JetBrains Mono label).
 * - Never shows a broken browser icon or substitutes another dish's photo.
 */
export const DishImage: React.FC<DishImageProps> = ({
  src,
  alt,
  initials,
  fallbackLabel = 'IMAGE PENDING',
  objectPosition = 'object-center',
  className = '',
  imgClassName = '',
  loading = 'lazy',
  compact = false,
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`relative flex select-none items-center justify-center overflow-hidden bg-[#1A1513] text-[#FAF8F4] ${className}`}
        role="img"
        aria-label={`${alt} — image pending`}
      >
        <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.06]" />
        {/* Faint 10% opacity OG monogram watermark */}
        <img
          src={BRAND_MEDIA.logoWhite}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute h-[52%] w-auto max-w-[70%] object-contain opacity-[0.08]"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = 'none';
          }}
        />
        <div className="relative z-10 px-2 text-center">
          <span
            className={`font-display block font-semibold tracking-[-0.03em] text-[#FAF8F4]/85 ${
              compact ? 'text-[16px]' : 'text-[26px]'
            }`}
          >
            {initials}
          </span>
          {!compact && (
            <span className="font-mono-tabular mt-1 block text-[9.5px] uppercase tracking-[0.2em] text-[#B8AEA5]">
              {fallbackLabel}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#1D1816] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${objectPosition} transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
};

/** Minimal single-stroke functional icons only */
export const IconBag: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
    <path d="M5 6.5h10l1 10.5H4L5 6.5Z" />
    <path d="M7.5 6.5V5a2.5 2.5 0 0 1 5 0v1.5" />
  </svg>
);

export const IconClose: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
    <path d="M5 5l10 10M15 5L5 15" />
  </svg>
);

export const IconCheck: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
    <path d="M4 10.5l4 4L16 6" />
  </svg>
);

export const IconWhatsApp: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
    <path d="M20.5 11.8a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 15.7-4.4Z" />
    <path d="M9.4 9.1c.2-.4.5-.4.8-.4h.6c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .6.4.7 1 1.3 1.8 1.7.2.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .6-.4 1.3-1 1.6-.5.3-1.2.4-2.1.1-1.3-.4-2.7-1.3-3.9-2.5-1.1-1.2-2-2.5-2.3-3.7-.2-.8-.1-1.5.3-2.1.2-.3.5-.6 1-.8Z" />
  </svg>
);

export const EditorialEase = [0.22, 1, 0.36, 1] as const;

export const MotionReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.04 }}
    transition={{ duration: 0.6, delay, ease: EditorialEase }}
    className={className}
  >
    {children}
  </motion.div>
);
