import React from 'react';

/**
 * Footer SHELL — normalized chrome. Renders the "free tool by {parent}" line +
 * contact, then slots app-specific content via children.
 *
 * Props:
 *   parentBrand   e.g. "One Room Digital"
 *   parentUrl     e.g. "https://oneroomdigital.com"
 *   contactEmail  e.g. "hello@oneroomdigital.com"
 *   children      optional extra columns / links above the legal line
 *   className     extra classes on the <footer>
 */
export default function Footer({
  parentBrand = 'One Room Digital',
  parentUrl = 'https://oneroomdigital.com',
  contactEmail = 'hello@oneroomdigital.com',
  children,
  className = '',
}) {
  return (
    <footer className={`border-t border-border/50 py-12 md:py-16 ${className}`}>
      <div className="mx-auto max-w-5xl px-4">
        {children && <div className="grid gap-10 sm:grid-cols-2">{children}</div>}

        <div className={`flex flex-wrap items-center justify-between gap-4 ${children ? 'mt-12' : ''}`}>
          <p className="text-sm text-muted-foreground">
            A free tool by{' '}
            <a
              href={parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground transition-colors hover:text-primary"
            >
              {parentBrand}
            </a>
          </p>
          {contactEmail && (
            <a
              href={`mailto:${contactEmail}`}
              className="font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {contactEmail}
            </a>
          )}
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {parentBrand}
        </p>
      </div>
    </footer>
  );
}
