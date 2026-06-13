import React from 'react';

/**
 * OG image template — 1200×630 React/SVG, Refined Midnight.
 *
 * Pure SVG so it renders identically whether rasterized with a headless
 * browser, resvg, or satori. Props let each tool wear its own door:
 *
 *   title      headline (string)
 *   subtitle   supporting line (string)
 *   eyebrow    small label (default "One Room Digital")
 *   accent     door-end gradient color (default teal #2adfc8)
 *
 * Render to public/og.png via scripts/gen-og.mjs in each app (github deps
 * don't populate public/, so OG generation is a per-app step).
 */
export default function OgTemplate({
  title = 'Your tracking won’t tell you what it’s dropping.',
  subtitle = 'Independent marketing-technology audits at the code level.',
  eyebrow = 'One Room Digital',
  accent = '#2adfc8',
}) {
  const primary = '#7c5cfa';
  return (
    <svg
      width="1200"
      height="630"
      viewBox="0 0 1200 630"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <defs>
        <linearGradient id="og-bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0b0e17" />
          <stop offset="1" stopColor="#070912" />
        </linearGradient>
        <radialGradient id="og-glow" cx="0.18" cy="0.0" r="0.9">
          <stop stopColor={primary} stopOpacity="0.22" />
          <stop offset="1" stopColor={primary} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="og-glow2" cx="0.95" cy="0.1" r="0.7">
          <stop stopColor={accent} stopOpacity="0.16" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="og-door" x1="72" y1="80" x2="148" y2="156" gradientUnits="userSpaceOnUse">
          <stop stopColor={primary} />
          <stop offset="1" stopColor={accent} />
        </linearGradient>
        <linearGradient id="og-text" x1="80" y1="280" x2="900" y2="280" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#cbd2f0" />
        </linearGradient>
      </defs>

      <rect width="1200" height="630" fill="url(#og-bg)" />
      <rect width="1200" height="630" fill="url(#og-glow)" />
      <rect width="1200" height="630" fill="url(#og-glow2)" />

      {/* Door mark */}
      <g transform="translate(80, 72)">
        <rect x="2" y="2" width="64" height="80" rx="6" stroke="url(#og-door)" strokeWidth="5" />
        <path d="M14 12 L44 18 V76 L14 70 Z" fill="url(#og-door)" fillOpacity="0.92" />
        <circle cx="20" cy="44" r="3" fill="#0b0e17" />
      </g>
      <text
        x="170"
        y="128"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="30"
        fontWeight="600"
        letterSpacing="2"
        fill={accent}
        style={{ textTransform: 'uppercase' }}
      >
        {eyebrow}
      </text>

      {/* Title */}
      <text
        x="80"
        y="340"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="68"
        fontWeight="800"
        fill="url(#og-text)"
      >
        {title}
      </text>

      {/* Subtitle */}
      <text
        x="80"
        y="420"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="32"
        fontWeight="400"
        fill="#9aa3c0"
      >
        {subtitle}
      </text>

      {/* Accent rule */}
      <rect x="80" y="470" width="120" height="6" rx="3" fill="url(#og-door)" />
    </svg>
  );
}
