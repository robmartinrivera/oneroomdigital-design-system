import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, Loader2, Mail } from 'lucide-react';

import { Button } from '../primitives/Button';
import { Input } from '../primitives/Input';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Lead-capture gate — SUPERSET of the datalayer + crawl variants.
 *
 * Props:
 *   onSubmit(email)  required — receives the trimmed, client-validated email.
 *                    PAYLOAD-AGNOSTIC: this component does NOT call /api/lead;
 *                    the consuming App owns the POST and its app-specific body.
 *   isLoading        disables the submit button + shows a spinner.
 *   error            optional SERVER-side error string (e.g. lead POST failed).
 *   lockedCount      optional count of still-locked findings; renders a badge.
 *
 * Client-side: rejects malformed emails before calling onSubmit (EMAIL_RE +
 * `invalid` state + noValidate). The server `error` and the client `invalid`
 * message are independent and can both surface.
 */
export default function EmailGate({ onSubmit, isLoading, error, lockedCount }) {
  const [email, setEmail] = useState('');
  const [invalid, setInvalid] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const clean = email.trim();
    if (!EMAIL_RE.test(clean)) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    onSubmit(clean);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-accent/5 p-8"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-5">
          <Lock className="w-6 h-6 text-primary" />
        </div>

        {lockedCount > 0 && (
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/15 border border-primary/25 text-primary text-xs font-semibold mb-3">
            {lockedCount} more {lockedCount === 1 ? 'finding' : 'findings'}
          </span>
        )}

        <h3 className="text-xl font-bold text-foreground">Unlock your full report</h3>
        <p className="text-sm text-muted-foreground mt-2 max-w-md">
          Enter your email and the remaining findings unlock instantly on this page.
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-sm mt-6 flex gap-2" noValidate>
          <div className="relative flex-1">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground z-10" />
            <Input
              type="email"
              id="gate-email"
              name="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="pl-10 bg-secondary/50 border-border/50 h-11"
            />
          </div>
          <Button type="submit" variant="gradient" disabled={isLoading} className="h-11 px-5">
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                Unlock <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </form>

        {invalid && (
          <p className="text-xs text-red-400 mt-3">
            That doesn't look like an email address — try again.
          </p>
        )}
        {error && <p className="text-xs text-red-400 mt-3">{error}</p>}

        <p className="text-[10px] text-muted-foreground/60 mt-3 max-w-sm">
          No spam — one email with your score summary, that's it. We store your email, the URL
          you scanned, and your three scores — nothing else.
        </p>
      </div>
    </motion.div>
  );
}
