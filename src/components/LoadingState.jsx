import React from 'react';
import { Check, Loader2 } from 'lucide-react';

/**
 * Default 5-step progression. Apps pass their own `steps` array naming the REAL
 * checks their engine performs (no fake percentages). This generic default
 * keeps the component usable out of the box.
 */
export const DEFAULT_STEPS = [
  'Fetching your page…',
  'Running checks…',
  'Reading the response…',
  'Analyzing structure…',
  'Scoring results…',
];

export default function LoadingState({
  currentStep = 0,
  steps = DEFAULT_STEPS,
  title = 'Running your scan',
  subtitle = 'Usually takes about 10 seconds',
}) {
  return (
    <div className="flex items-center justify-center px-4 pt-24 pb-16 animate-fade-in">
      <div className="glass-card rounded-2xl p-8 md:p-10 w-full max-w-md">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl gradient-accent flex items-center justify-center">
            <Loader2 className="w-5 h-5 text-white animate-spin" />
          </div>
          <div>
            <p className="font-semibold">{title}</p>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </div>
        </div>

        <div className="space-y-1">
          {steps.map((step, i) => {
            const done = i < currentStep;
            const current = i === currentStep;
            return (
              <div
                key={step}
                className={`flex items-center gap-3 py-2.5 transition-opacity duration-300 ${
                  done || current ? 'opacity-100' : 'opacity-40'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    done
                      ? 'bg-accent text-white'
                      : current
                      ? 'border-2 border-primary'
                      : 'border border-border'
                  }`}
                >
                  {done ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : current ? (
                    <Loader2 className="w-3.5 h-3.5 text-primary animate-spin" />
                  ) : null}
                </div>
                <span className={`text-sm ${current ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
