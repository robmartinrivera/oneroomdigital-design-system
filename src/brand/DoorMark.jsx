import React from 'react';

let _uid = 0;

/**
 * DoorMark — the One Room Digital door-frame glyph, icon-only.
 *
 * A door frame with an opening: violet (the room / --primary) sweeping to the
 * per-tool accent (the door). Formalizes the original DoorOpen lucide motif.
 *
 * Props:
 *   size     px (default 28)
 *   accent   override the door-end gradient color (CSS color). Defaults to the
 *            current site's --gradient-end so the mark wears each door.
 *   className extra classes on the <svg>
 */
export default function DoorMark({ size = 28, accent, className = '', ...props }) {
  const id = React.useMemo(() => `ord-door-${++_uid}`, []);
  const start = 'hsl(var(--primary))';
  const end = accent || 'hsl(var(--gradient-end))';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      role="img"
      aria-label="One Room Digital"
      className={className}
      {...props}
    >
      <defs>
        <linearGradient id={id} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor={start} />
          <stop offset="1" stopColor={end} />
        </linearGradient>
      </defs>
      {/* Door frame */}
      <rect
        x="6"
        y="4"
        width="20"
        height="24"
        rx="2.5"
        stroke={`url(#${id})`}
        strokeWidth="2.4"
      />
      {/* Open door leaf, swung inward */}
      <path
        d="M11 7.5 L20 9.5 V27 L11 25 Z"
        fill={`url(#${id})`}
        fillOpacity="0.9"
      />
      {/* Door handle */}
      <circle cx="13" cy="16.5" r="1.1" fill="hsl(var(--background))" />
    </svg>
  );
}
