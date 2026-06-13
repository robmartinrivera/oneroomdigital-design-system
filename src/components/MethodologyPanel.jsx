import React from 'react';
import { motion } from 'framer-motion';
import { FileSearch, ChevronDown } from 'lucide-react';

/**
 * Methodology / transparency panel shell. Two layouts:
 *   collapsible (default) — a <details> disclosure (datalayer's superset form)
 *   static               — an always-open <section> with a framer entrance
 *
 * Domain copy is PASSED IN as `children` (each app owns its own check lists,
 * blind spots, disclosures, and scoring weights). `title` overrides the header.
 */
export default function MethodologyPanel({
  collapsible = true,
  title = 'How this scan works — and what it can’t see',
  delay = 0.7,
  className = '',
  children,
}) {
  if (collapsible) {
    return (
      <details className={`group rounded-2xl glass-card overflow-hidden animate-fade-up ${className}`}>
        <summary className="cursor-pointer list-none p-5 flex items-center justify-between hover:bg-secondary/30 transition-colors [&::-webkit-details-marker]:hidden">
          <span className="text-sm font-bold text-foreground flex items-center gap-2">
            <FileSearch className="w-4 h-4 text-primary" />
            {title}
          </span>
          <ChevronDown className="w-4 h-4 text-muted-foreground transition-transform group-open:rotate-180" />
        </summary>
        <div className="px-5 pb-5">{children}</div>
      </details>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`mt-14 ${className}`}
    >
      <h2 className="text-xl font-bold text-foreground flex items-center gap-2 mb-4">
        <FileSearch className="w-5 h-5 text-primary" />
        {title}
      </h2>
      {children}
    </motion.section>
  );
}
