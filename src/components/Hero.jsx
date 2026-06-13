import React from 'react';

/**
 * Hero SHELL — layout + slots only, no domain copy.
 *
 * Props:
 *   eyebrow   small label above the title (string or node)
 *   title     main headline (string or node — wrap a phrase in
 *             <span className="gradient-text"> to wear the door gradient)
 *   subtitle  supporting paragraph (string or node)
 *   children  action slot (CTA buttons, an input — the app supplies these)
 *   className extra classes on the <section>
 */
export default function Hero({ eyebrow, title, subtitle, children, className = '' }) {
  return (
    <section className={`py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-5xl px-4">
        {eyebrow && (
          <p className="animate-fade-up mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
            {eyebrow}
          </p>
        )}
        {title && (
          <h1 className="animate-fade-up max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="animate-fade-up anim-delay-1 mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {subtitle}
          </p>
        )}
        {children && (
          <div className="animate-fade-up anim-delay-2 mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
