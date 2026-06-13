import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

import { scoreReveal } from '../lib/motion';

/**
 * Canonical 3-band score scale (Refined Midnight). Colors read the design
 * tokens so each site's accent never leaks into score semantics.
 *   >= 80  Strong     (success)
 *   >= 50  Needs work (warning)
 *   <  50  Critical   (destructive)
 *
 * NOTE: this intentionally replaces datalayer's older 4-band scale
 * (Excellent/Good/Needs Work/Critical). 3 bands is canonical estate-wide.
 */
export function scoreMeta(score) {
  if (score >= 80) return { color: 'hsl(var(--success))', label: 'Strong', tone: 'success' };
  if (score >= 50) return { color: 'hsl(var(--warning))', label: 'Needs work', tone: 'warning' };
  return { color: 'hsl(var(--destructive))', label: 'Critical', tone: 'destructive' };
}

export default function ScoreGauge({ score = 0, label, size = 140, delay = 0 }) {
  const [animated, setAnimated] = useState(0);
  const meta = scoreMeta(score);
  const stroke = Math.max(8, Math.round(size / 14));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated / 100) * circumference;

  useEffect(() => {
    const t = setTimeout(() => setAnimated(score), delay * 1000 + 200);
    return () => clearTimeout(t);
  }, [score, delay]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth={stroke}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={meta.color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            {...scoreReveal(circumference, offset, delay)}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-extrabold tabular-nums"
            style={{ color: meta.color, fontSize: size / 4 }}
          >
            {Math.round(animated)}
          </span>
          <span
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: meta.color }}
          >
            {meta.label}
          </span>
        </div>
      </div>
      {label && (
        <p className="mt-3 text-sm font-medium text-muted-foreground text-center">{label}</p>
      )}
    </div>
  );
}
