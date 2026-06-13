import React from 'react';

/**
 * Sticky top navbar SHELL — layout + slots only, no domain copy.
 *
 * Props:
 *   logo      left slot (typically <Logo /> or <DoorMark />, wrapped in a link)
 *   children  right slot (nav links, CTA button — the app supplies these)
 *   className extra classes on the <header>
 */
export default function Navbar({ logo, children, className = '' }) {
  return (
    <header
      className={`animate-fade-in sticky top-0 z-50 border-b border-border/50 bg-background/70 backdrop-blur-xl ${className}`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4">
        <div className="flex shrink-0 items-center">{logo}</div>
        <div className="flex items-center gap-6">{children}</div>
      </div>
    </header>
  );
}
