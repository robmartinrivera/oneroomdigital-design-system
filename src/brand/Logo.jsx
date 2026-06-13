import React from 'react';
import DoorMark from './DoorMark';

/**
 * Logo — door-frame glyph + "One Room Digital" wordmark.
 *
 * Props:
 *   variant   'full' (mark + wordmark, default) | 'mark' (glyph only)
 *   accent    override the door-end gradient color (passed to DoorMark)
 *   size      glyph size in px (default 28)
 *   wordmark  override the wordmark text (default "One Room Digital")
 *   className extra classes on the wrapper
 */
export default function Logo({
  variant = 'full',
  accent,
  size = 28,
  wordmark = 'One Room Digital',
  className = '',
}) {
  if (variant === 'mark') {
    return <DoorMark size={size} accent={accent} className={className} />;
  }

  return (
    <span className={`inline-flex items-center gap-2.5 font-bold tracking-tight ${className}`}>
      <DoorMark size={size} accent={accent} />
      <span>{wordmark}</span>
    </span>
  );
}
