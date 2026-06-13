import React from 'react';

/**
 * Glass-card content section with an optional icon + title + subtitle header.
 * Ported verbatim from ai-crawlability-check.
 */
export default function Section({ title, subtitle, children, icon: Icon, className = '', style }) {
  return (
    <section className={`glass-card rounded-2xl p-6 md:p-8 animate-fade-up ${className}`} style={style}>
      {title && (
        <div className="mb-6 flex items-start gap-3">
          {Icon && (
            <div className="w-9 h-9 rounded-lg bg-secondary/60 flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-primary" />
            </div>
          )}
          <div>
            <h2 className="text-lg font-bold tracking-tight">{title}</h2>
            {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
          </div>
        </div>
      )}
      {children}
    </section>
  );
}
