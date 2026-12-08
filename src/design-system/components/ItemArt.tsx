/**
 * ItemArt — illustrations for shop items (heart, shield, XP potion, chest).
 * One light source (top-left), gradient bodies, a thin rim light and one specular highlight per item;
 * no ink outlines. Motion only answers a purchase (`play` increments) or an action in progress
 * (`active`), uses transform/opacity, and is skipped under prefers-reduced-motion (MotionConfig "user").
 */
import React, { useId } from 'react';
import { motion } from 'motion/react';

export type ItemArtName = 'heart' | 'shield' | 'potion' | 'chest';

export interface ItemArtProps {
  name: ItemArtName;
  size?: number;
  className?: string;
  /** Increment to play the one-shot "bought" animation. 0 = still. */
  play?: number;
  /** Long-running state, e.g. the chest being opened. */
  active?: boolean;
  /** Heart only: drawn full of liquid (e.g. "refill all hearts"). */
  full?: boolean;
}

type ArtProps = { id: string; play: number; active: boolean; full: boolean };

/** Shared curve for every item animation: fast start, long soft settle, no overshoot. */
const EASE = [0.22, 1, 0.36, 1] as const;
const fillBox = { transformBox: 'fill-box', transformOrigin: 'center' } as const;
const once = (play: number, keyframes: Record<string, number[]>, duration = 0.45) =>
  play ? { initial: false as const, animate: keyframes, transition: { duration, ease: EASE } } : {};

const Shadow = () => <ellipse cx="24" cy="44.2" rx="11" ry="1.8" fill="#000" opacity="0.18" />;

/* Heart: a glass heart half full of red liquid; the liquid rises and the heart beats once. */
const HeartArt: React.FC<ArtProps> = ({ id, play, full }) => {
  const shape =
    'M24 41C22.4 40 7.5 30.3 7.5 18.8 7.5 13 11.8 8.8 17 8.8c3.2 0 5.7 1.6 7 4.1 1.3-2.5 3.8-4.1 7-4.1 5.2 0 9.5 4.2 9.5 10C40.5 30.3 25.6 40 24 41Z';
  return (
    <>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF8C96" />
          <stop offset="1" stopColor="#E0304A" />
        </linearGradient>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C8102E" stopOpacity="0.55" />
          <stop offset="1" stopColor="#8E0A22" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <path d={shape} />
        </clipPath>
      </defs>
      <Shadow />
      <motion.g key={play} style={fillBox} {...once(play, { scale: [1, 1.08, 1] })}>
        <path d={shape} fill={`url(#${id}b)`} />
        <g clipPath={`url(#${id}c)`}>
          <g transform={full ? 'translate(0 -12)' : undefined}>
            <motion.path
              key={play}
              d="M0 26c6-2.6 11-2.6 17 0s11 2.6 17 0 11-2.6 17 0V60H0Z"
              fill={`url(#${id}l)`}
              {...once(play, { y: [8, 0], x: [-6, 0] })}
            />
          </g>
          <circle cx="19" cy="31" r="1.4" fill="#fff" opacity="0.55" />
          <circle cx="28.5" cy="29" r="0.9" fill="#fff" opacity="0.45" />
        </g>
        <path d={shape} stroke={`url(#${id}r)`} strokeWidth="1.2" />
        <path d="M12.6 17.6c.5-3 2.8-5 5.6-5" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
        <circle cx="12.4" cy="21.3" r="1.2" fill="#fff" opacity="0.7" />
      </motion.g>
    </>
  );
};

/* Shield: a faceted ice shield with a snowflake; a light sweep crosses it once. */
const ShieldArt: React.FC<ArtProps> = ({ id, play }) => {
  const shape =
    'M24 5.5 38.6 10.9c.9.3 1.4 1.1 1.4 2V23c0 9.4-6.4 16.3-15.2 19.7-.5.2-1.1.2-1.6 0C14.4 39.3 8 32.4 8 23V12.9c0-.9.5-1.7 1.4-2Z';
  const arm = (
    <>
      <path d="M24 15v16" />
      <path d="M21.4 17.2 24 19.6l2.6-2.4M21.4 28.8 24 26.4l2.6 2.4" />
    </>
  );
  return (
    <>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8EE0FF" />
          <stop offset="1" stopColor="#2A78DC" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <path d={shape} />
        </clipPath>
      </defs>
      <Shadow />
      <motion.g key={play} style={fillBox} {...once(play, { scale: [1, 1.08, 1] })}>
        <path d={shape} fill={`url(#${id}b)`} />
        <g clipPath={`url(#${id}c)`}>
          {/* right facet in shade */}
          <path d="M24 5.5V44h16V5.5Z" fill="#164E9E" opacity="0.28" />
          <motion.rect
            key={play}
            x="-14"
            y="-4"
            width="7"
            height="56"
            fill="#fff"
            opacity={play ? 0.55 : 0}
            transform="rotate(18 24 24)"
            {...once(play, { x: [0, 64] }, 0.5)}
          />
        </g>
        <path
          d={shape}
          transform="translate(24 24) scale(0.8) translate(-24 -24)"
          stroke="#fff"
          strokeOpacity="0.5"
          strokeWidth="1.6"
        />
        <g stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {arm}
          <g transform="rotate(60 24 23)">{arm}</g>
          <g transform="rotate(-60 24 23)">{arm}</g>
        </g>
        <path d="M11.6 14.2v6" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      </motion.g>
    </>
  );
};

/* Potion: round-bottom flask of glowing gold liquid; bubbles rise once. */
const PotionArt: React.FC<ArtProps> = ({ id, play }) => {
  const flask = 'M20.5 10.5h7v7.1a13 13 0 1 1-7 0Z';
  const bubbles = [
    { cx: 19.5, cy: 35, r: 1.4, d: 0 },
    { cx: 28.5, cy: 33, r: 1, d: 0.06 },
    { cx: 25, cy: 39, r: 0.9, d: 0.12 },
  ];
  return (
    <>
      <defs>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE58A" />
          <stop offset="0.5" stopColor="#F7AE1E" />
          <stop offset="1" stopColor="#E07A06" />
        </linearGradient>
        <linearGradient id={`${id}k`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#DDA26B" />
          <stop offset="1" stopColor="#A2663A" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <path d={flask} />
        </clipPath>
      </defs>
      <Shadow />
      {/* clear glass: a faint tint plus a brighter rim reads as glass on both light and dark surfaces */}
      <path d={flask} fill="#EAF3FC" fillOpacity="0.16" />
      <g clipPath={`url(#${id}c)`}>
        <motion.path
          key={play}
          d="M0 25.5c6-2.4 11-2.4 17 0s11 2.4 17 0 11-2.4 17 0V48H0Z"
          fill={`url(#${id}l)`}
          {...once(play, { y: [4, 0], x: [-5, 0] })}
        />
        <motion.path
          key={`s${play}`}
          d="m24 29.5 1.3 2.7 2.7 1.3-2.7 1.3-1.3 2.7-1.3-2.7-2.7-1.3 2.7-1.3Z"
          fill="#fff"
          opacity="0.9"
          style={fillBox}
          {...once(play, { scale: [0.6, 1.2, 1] })}
        />
        {bubbles.map((b, i) => (
          <motion.circle
            key={`${i}-${play}`}
            cx={b.cx}
            cy={b.cy}
            r={b.r}
            fill="#fff"
            opacity="0.6"
            {...(play
              ? {
                  initial: false as const,
                  animate: { y: [0, -12], opacity: [0.6, 0.9, 0] },
                  transition: { duration: 0.5, delay: b.d, ease: EASE },
                }
              : {})}
          />
        ))}
      </g>
      <path d={flask} stroke="#D3DEEA" strokeOpacity="0.9" strokeWidth="1.5" />
      <rect x="19.5" y="9.6" width="9" height="2.2" rx="1.1" fill="#B7C4D2" />
      <rect x="20" y="4.6" width="8" height="5.4" rx="1.6" fill={`url(#${id}k)`} />
      <path d="M14.8 28a9.5 9.5 0 0 1 4.4-6.4" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
    </>
  );
};

/* Chest: wooden chest with gold bands; the lid lifts and gold light spills out while it opens. */
const ChestArt: React.FC<ArtProps> = ({ id, play, active }) => (
  <>
    <defs>
      <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#C77C3F" />
        <stop offset="1" stopColor="#874621" />
      </linearGradient>
      <linearGradient id={`${id}t`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#DE9858" />
        <stop offset="1" stopColor="#A65D2B" />
      </linearGradient>
      <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFDD7E" />
        <stop offset="1" stopColor="#DD9D1C" />
      </linearGradient>
      <radialGradient id={`${id}glow`}>
        <stop offset="0" stopColor="#FFEFB0" />
        <stop offset="1" stopColor="#FFC94A" stopOpacity="0" />
      </radialGradient>
    </defs>
    <Shadow />
    <ellipse
      cx="24"
      cy="21"
      rx="17"
      ry="9"
      fill={`url(#${id}glow)`}
      style={{ opacity: active ? 1 : 0, transition: 'opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1)' }}
    />
    <rect x="7" y="23" width="34" height="18" rx="3.5" fill={`url(#${id}w)`} />
    <path d="M9 32.5h30" stroke="#6E3818" strokeOpacity="0.45" />
    <rect x="12" y="23" width="3.5" height="18" fill={`url(#${id}g)`} />
    <rect x="32.5" y="23" width="3.5" height="18" fill={`url(#${id}g)`} />
    <motion.g
      style={{ transformBox: 'fill-box', transformOrigin: '0% 100%' }}
      initial={false}
      animate={active ? { y: -4, rotate: -12 } : { y: 0, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 170, damping: 26 }}
    >
      <path d="M7 23v-4.5C7 14.4 10.4 11 14.5 11h19c4.1 0 7.5 3.4 7.5 7.5V23Z" fill={`url(#${id}t)`} />
      <rect x="12" y="11" width="3.5" height="12" fill={`url(#${id}g)`} />
      <rect x="32.5" y="11" width="3.5" height="12" fill={`url(#${id}g)`} />
      <path d="M10.6 15.6c1-1.7 2.6-2.6 4.4-2.6h4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
      <rect x="7" y="21.6" width="34" height="2.4" rx="1" fill="#E7AE36" />
    </motion.g>
    <rect x="20.5" y="21" width="7" height="8" rx="1.8" fill={`url(#${id}g)`} />
    <circle cx="24" cy="24.4" r="1.2" fill="#5A2E12" />
    <rect x="23.4" y="24.6" width="1.2" height="2.4" rx="0.6" fill="#5A2E12" />
    {play > 0 &&
      [
        { x: 15, d: 0 },
        { x: 24, d: 0.06 },
        { x: 33, d: 0.12 },
      ].map((s, i) => (
        <motion.path
          key={`${i}-${play}`}
          d={`m${s.x} 14 1.6 2.4-1.6 2.4-1.6-2.4Z`}
          fill="var(--gem-fill)"
          initial={{ y: 4, opacity: 0 }}
          animate={{ y: [4, -6], opacity: [0, 1, 0] }}
          transition={{ duration: 0.5, delay: s.d, ease: EASE }}
        />
      ))}
  </>
);

const ART: Record<ItemArtName, React.FC<ArtProps>> = {
  heart: HeartArt,
  shield: ShieldArt,
  potion: PotionArt,
  chest: ChestArt,
};

export const ItemArt: React.FC<ItemArtProps> = ({
  name,
  size = 48,
  className,
  play = 0,
  active = false,
  full = false,
}) => {
  const id = `ia${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const Art = ART[name];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
      style={{ display: 'block', flexShrink: 0, overflow: 'visible' }}
    >
      <Art id={id} play={play} active={active} full={full} />
    </svg>
  );
};
