import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, XCircle, Info, Lock, Lightbulb } from 'lucide-react';

const SEVERITY = {
  fail: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' },
  warning: { icon: AlertTriangle, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
  info: { icon: Info, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  pass: { icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
};

// Sort order for severity-sorted finding lists. Apps depend on this export.
export const SEVERITY_RANK = { fail: 0, warning: 1, info: 2, pass: 3 };

export default function FindingCard({ finding, index = 0, locked = false }) {
  const config = SEVERITY[finding.severity] || SEVERITY.info;
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 8) * 0.06 }}
      className={`relative rounded-xl border ${config.border} ${config.bg} p-4 ${locked ? 'select-none' : ''}`}
      aria-hidden={locked || undefined}
    >
      {locked && (
        <div className="absolute inset-0 rounded-xl backdrop-blur-md bg-background/60 z-10 flex items-center justify-center">
          <span className="text-xs font-medium text-muted-foreground inline-flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" /> Unlock with email
          </span>
        </div>
      )}
      <div className="flex gap-3">
        <div className={`mt-0.5 shrink-0 ${config.color}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-semibold">{finding.title}</h4>
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{finding.description}</p>
          {finding.recommendation && (
            <p className="flex items-start gap-2 text-xs text-secondary-foreground mt-2 bg-secondary/50 rounded-lg px-3 py-2 leading-relaxed">
              <Lightbulb className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
              <span>{finding.recommendation}</span>
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
