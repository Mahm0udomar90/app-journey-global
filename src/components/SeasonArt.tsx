import { useId } from 'react';

/** A brass lantern with coloured glass, hanging from its own chain */
export const Lantern = ({ className = '', glass = '#E0453A', chain = 30 }: { className?: string; glass?: string; chain?: number }) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox={`0 0 60 ${chain + 104}`} className={`season-swing ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}b`} x1="0" x2="1">
          <stop offset="0" stopColor="#8A6418" />
          <stop offset=".45" stopColor="#FFE69A" />
          <stop offset="1" stopColor="#A87B1E" />
        </linearGradient>
        <radialGradient id={`${id}l`}>
          <stop offset="0" stopColor="#FFF6CF" />
          <stop offset=".35" stopColor="#FFC94D" stopOpacity=".85" />
          <stop offset="1" stopColor="#FFB02E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={`M30 0V${chain}`} stroke="#D9B24A" strokeWidth="1.2" strokeDasharray="3 2" />
      <g transform={`translate(0 ${chain})`}>
        <circle cx="30" cy="5" r="4" fill="none" stroke={`url(#${id}b)`} strokeWidth="2" />
        <path d="M30 9C38 15 43 20 44 28H16C17 20 22 15 30 9Z" fill={`url(#${id}b)`} />
        <path d="M12 28h36l4 6H8Z" fill={`url(#${id}b)`} />
        <path d="M10 35h40l-7 46H17Z" fill={glass} />
        <path d="M22 35h16l-2 46H24Z" fill="#FFF" opacity=".16" />
        <circle className="season-flame" cx="30" cy="59" r="27" fill={`url(#${id}l)`} />
        <path d="M30 40l4 7 8 2-6 6 1 9-7-4-7 4 1-9-6-6 8-2Z" fill="none" stroke="#FFE69A" strokeWidth="1.2" opacity=".9" />
        <path d="M10 35 17 81M50 35 43 81M22 35l2 46M38 35l-2 46" stroke={`url(#${id}b)`} strokeWidth="2" />
        <path d="M14 81h32l3 6H11Z" fill={`url(#${id}b)`} />
        <path d="M18 87h24l-4 6H22Z" fill={`url(#${id}b)`} />
        <path d="M30 93v9" stroke="#FFE69A" strokeWidth="1.5" />
      </g>
    </svg>
  );
};

export const Crescent = ({ className = '' }: { className?: string }) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFF6CF" />
        <stop offset="1" stopColor="#D9A520" />
      </linearGradient>
      <path d="M66 8A44 44 0 1 0 94 62 36 36 0 1 1 66 8Z" fill={`url(#${id})`} />
      <path d="m76 26 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" fill="#FFE69A" />
    </svg>
  );
};

/** Domes and minarets along the bottom of a card */
export const Skyline = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 800 150" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M0 150V118h40V98c0-16 14-22 25-32 11 10 25 16 25 32v20h36V60h-5v-7h5V30l9-20 9 20v23h5v7h-5v58h42V96c0-34 34-44 54-70 20 26 54 36 54 70v22h38V72h-5v-7h5V44l8-18 8 18v21h5v7h-5v46h52V92c0-22 22-30 35-46 13 16 35 24 35 46v26h44V50h-5v-7h5V22l9-20 9 20v21h5v7h-5v68h50V98c0-26 26-34 41-54 15 20 41 28 41 54v20h40V78h-5v-7h5V52l8-18 8 18v19h5v7h-5v40H800v32Z"
    />
  </svg>
);
