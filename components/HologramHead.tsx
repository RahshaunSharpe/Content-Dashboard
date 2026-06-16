'use client';
import { useId } from 'react';

interface Props {
  agentId: string;
  color: string;
  size?: number;
  animated?: boolean;
}

export default function HologramHead({ agentId, color, size = 56, animated = true }: Props) {
  const id = `holo-${agentId}-${useId().replace(/:/g, '')}`;

  const heads: Record<string, React.ReactNode> = {
    scout: <ScoutHead color={color} id={id} />,
    hooks: <HooksHead color={color} id={id} />,
    planner: <PlannerHead color={color} id={id} />,
    analyst: <AnalystHead color={color} id={id} />,
    dm: <DMHead color={color} id={id} />,
  };

  return (
    <div
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        position: 'relative',
      }}
      className={animated ? 'float' : ''}
    >
      <svg
        viewBox="0 0 56 56"
        width={size}
        height={size}
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* Glow filter */}
          <filter id={`${id}-glow`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Scan line clip */}
          <clipPath id={`${id}-clip`}>
            <rect x="8" y="4" width="40" height="48" rx="4" />
          </clipPath>
          {/* Hologram gradient */}
          <linearGradient id={`${id}-grad`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.9" />
            <stop offset="60%" stopColor={color} stopOpacity="0.6" />
            <stop offset="100%" stopColor={color} stopOpacity="0.1" />
          </linearGradient>
          {/* Radial glow for base ring */}
          <radialGradient id={`${id}-ring`} cx="50%" cy="100%" r="50%">
            <stop offset="0%" stopColor={color} stopOpacity="0.7" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Base glow ring */}
        <ellipse cx="28" cy="52" rx="16" ry="3" fill={`url(#${id}-ring)`} />
        <ellipse cx="28" cy="52" rx="10" ry="1.5" fill={color} opacity="0.4" />

        {/* Head content */}
        <g filter={`url(#${id}-glow)`}>
          {heads[agentId]}
        </g>

        {/* Scan line overlay */}
        <g clipPath={`url(#${id}-clip)`} opacity="0.15">
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="8" y1={4 + i * 4}
              x2="48" y2={4 + i * 4}
              stroke={color}
              strokeWidth="0.6"
            />
          ))}
        </g>

        {/* Hologram flicker lines */}
        <line x1="8" y1="22" x2="48" y2="22" stroke={color} strokeWidth="0.4" opacity="0.3" />
        <line x1="8" y1="34" x2="48" y2="34" stroke={color} strokeWidth="0.4" opacity="0.2" />
      </svg>

      {/* CSS pulse ring */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '32px',
          height: '6px',
          borderRadius: '50%',
          background: color,
          opacity: 0.2,
          filter: `blur(4px)`,
        }}
      />
    </div>
  );
}

/* ── Individual head SVGs ── */

function ScoutHead({ color, id }: { color: string; id: string }) {
  return (
    <g>
      {/* Neck */}
      <rect x="24" y="42" width="8" height="6" rx="2" fill={color} opacity="0.5" />
      {/* Head shape */}
      <ellipse cx="28" cy="26" rx="13" ry="15" fill="none" stroke={color} strokeWidth="1.5" />
      <ellipse cx="28" cy="26" rx="11" ry="13" fill={color} opacity="0.08" />
      {/* Visor / telescope eye */}
      <ellipse cx="28" cy="25" rx="8" ry="5" fill="none" stroke={color} strokeWidth="1.2" />
      <ellipse cx="28" cy="25" rx="5" ry="3" fill={color} opacity="0.3" />
      {/* Telescope lens glint */}
      <circle cx="28" cy="25" r="1.5" fill={color} opacity="0.9" />
      <circle cx="30" cy="23.5" r="0.6" fill="white" opacity="0.7" />
      {/* Antenna */}
      <line x1="28" y1="11" x2="28" y2="6" stroke={color} strokeWidth="1" />
      <circle cx="28" cy="5.5" r="1.5" fill={color} />
      <circle cx="28" cy="5.5" r="1" fill="white" opacity="0.6" />
      {/* Side detail */}
      <line x1="15" y1="26" x2="18" y2="26" stroke={color} strokeWidth="1" opacity="0.6" />
      <line x1="38" y1="26" x2="41" y2="26" stroke={color} strokeWidth="1" opacity="0.6" />
    </g>
  );
}

function HooksHead({ color, id }: { color: string; id: string }) {
  return (
    <g>
      {/* Neck */}
      <rect x="24" y="42" width="8" height="6" rx="2" fill={color} opacity="0.5" />
      {/* Head - slightly more angular / creative */}
      <path
        d="M28,11 C18,11 15,17 15,25 C15,35 18,41 28,42 C38,41 41,35 41,25 C41,17 38,11 28,11 Z"
        fill="none" stroke={color} strokeWidth="1.5"
      />
      <path
        d="M28,11 C18,11 15,17 15,25 C15,35 18,41 28,42 C38,41 41,35 41,25 C41,17 38,11 28,11 Z"
        fill={color} opacity="0.08"
      />
      {/* Eyes — expressive, creative */}
      <ellipse cx="23" cy="24" rx="3" ry="3.5" fill="none" stroke={color} strokeWidth="1.2" />
      <ellipse cx="33" cy="24" rx="3" ry="3.5" fill="none" stroke={color} strokeWidth="1.2" />
      <circle cx="23" cy="24.5" r="1.5" fill={color} opacity="0.8" />
      <circle cx="33" cy="24.5" r="1.5" fill={color} opacity="0.8" />
      {/* Glints */}
      <circle cx="24" cy="23.5" r="0.5" fill="white" opacity="0.8" />
      <circle cx="34" cy="23.5" r="0.5" fill="white" opacity="0.8" />
      {/* Smile / smirk */}
      <path d="M23,33 Q28,37 33,33" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      {/* Pen nib on forehead */}
      <path d="M25,14 L28,11 L31,14" fill="none" stroke={color} strokeWidth="1" />
      <line x1="28" y1="11" x2="28" y2="16" stroke={color} strokeWidth="0.8" />
    </g>
  );
}

function PlannerHead({ color, id }: { color: string; id: string }) {
  return (
    <g>
      {/* Neck */}
      <rect x="24" y="42" width="8" height="6" rx="2" fill={color} opacity="0.5" />
      {/* Head — clean, organized */}
      <rect x="15" y="12" width="26" height="30" rx="7" fill="none" stroke={color} strokeWidth="1.5" />
      <rect x="15" y="12" width="26" height="30" rx="7" fill={color} opacity="0.07" />
      {/* Calendar grid on face */}
      <rect x="20" y="18" width="16" height="14" rx="2" fill="none" stroke={color} strokeWidth="0.8" opacity="0.7" />
      {/* Grid lines */}
      <line x1="20" y1="23" x2="36" y2="23" stroke={color} strokeWidth="0.5" opacity="0.6" />
      <line x1="20" y1="27" x2="36" y2="27" stroke={color} strokeWidth="0.5" opacity="0.6" />
      <line x1="26" y1="18" x2="26" y2="32" stroke={color} strokeWidth="0.5" opacity="0.6" />
      <line x1="31" y1="18" x2="31" y2="32" stroke={color} strokeWidth="0.5" opacity="0.6" />
      {/* Highlighted cells */}
      <rect x="27" y="24" width="4" height="3" rx="0.5" fill={color} opacity="0.5" />
      <rect x="21" y="28" width="4" height="3" rx="0.5" fill={color} opacity="0.3" />
      {/* Check mark */}
      <path d="M29,25.2 L30.2,26.5 L32,24.5" fill="none" stroke="white" strokeWidth="0.7" strokeLinecap="round" />
      {/* Clock on forehead */}
      <circle cx="28" cy="10" r="3" fill="none" stroke={color} strokeWidth="1" />
      <line x1="28" y1="8.5" x2="28" y2="10" stroke={color} strokeWidth="0.8" strokeLinecap="round" />
      <line x1="28" y1="10" x2="29.5" y2="10" stroke={color} strokeWidth="0.8" strokeLinecap="round" />
    </g>
  );
}

function AnalystHead({ color, id }: { color: string; id: string }) {
  return (
    <g>
      {/* Neck */}
      <rect x="24" y="42" width="8" height="6" rx="2" fill={color} opacity="0.5" />
      {/* Head — large, domed (big brain) */}
      <path
        d="M28,8 C16,8 13,16 13,25 C13,35 18,42 28,42 C38,42 43,35 43,25 C43,16 40,8 28,8 Z"
        fill="none" stroke={color} strokeWidth="1.5"
      />
      <path
        d="M28,8 C16,8 13,16 13,25 C13,35 18,42 28,42 C38,42 43,35 43,25 C43,16 40,8 28,8 Z"
        fill={color} opacity="0.07"
      />
      {/* Bar chart eyes */}
      <rect x="19" y="23" width="3" height="6" rx="0.5" fill={color} opacity="0.9" />
      <rect x="23" y="21" width="3" height="8" rx="0.5" fill={color} opacity="0.7" />
      {/* Right eye bars */}
      <rect x="31" y="22" width="3" height="7" rx="0.5" fill={color} opacity="0.9" />
      <rect x="35" y="25" width="3" height="4" rx="0.5" fill={color} opacity="0.6" />
      {/* Neutral expression line */}
      <line x1="23" y1="34" x2="33" y2="34" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      {/* Glasses outline */}
      <rect x="18" y="20" width="9" height="11" rx="2" fill="none" stroke={color} strokeWidth="0.8" opacity="0.5" />
      <rect x="29" y="20" width="9" height="11" rx="2" fill="none" stroke={color} strokeWidth="0.8" opacity="0.5" />
      <line x1="27" y1="25" x2="29" y2="25" stroke={color} strokeWidth="0.8" opacity="0.5" />
      {/* Signal dots on dome */}
      <circle cx="23" cy="13" r="1" fill={color} opacity="0.6" />
      <circle cx="28" cy="10" r="1" fill={color} opacity="0.8" />
      <circle cx="33" cy="13" r="1" fill={color} opacity="0.6" />
    </g>
  );
}

function DMHead({ color, id }: { color: string; id: string }) {
  return (
    <g>
      {/* Neck */}
      <rect x="24" y="42" width="8" height="6" rx="2" fill={color} opacity="0.5" />
      {/* Head */}
      <ellipse cx="28" cy="27" rx="13" ry="15" fill="none" stroke={color} strokeWidth="1.5" />
      <ellipse cx="28" cy="27" rx="11" ry="13" fill={color} opacity="0.07" />
      {/* Message bubble eyes */}
      <rect x="19" y="22" width="8" height="6" rx="3" fill="none" stroke={color} strokeWidth="1.2" />
      <rect x="29" y="22" width="8" height="6" rx="3" fill="none" stroke={color} strokeWidth="1.2" />
      {/* Pupils */}
      <circle cx="23" cy="25" r="1.8" fill={color} opacity="0.85" />
      <circle cx="33" cy="25" r="1.8" fill={color} opacity="0.85" />
      <circle cx="23.6" cy="24.2" r="0.6" fill="white" opacity="0.7" />
      <circle cx="33.6" cy="24.2" r="0.6" fill="white" opacity="0.7" />
      {/* Friendly smile */}
      <path d="M22,33 Q28,38 34,33" fill="none" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      {/* Speech bubble on top */}
      <rect x="20" y="7" width="16" height="8" rx="3" fill="none" stroke={color} strokeWidth="1" />
      <path d="M24,15 L22,18 L27,15" fill={color} opacity="0.6" />
      {/* Dots in bubble */}
      <circle cx="24" cy="11" r="0.8" fill={color} opacity="0.8" />
      <circle cx="28" cy="11" r="0.8" fill={color} opacity="0.8" />
      <circle cx="32" cy="11" r="0.8" fill={color} opacity="0.8" />
    </g>
  );
}
