'use client';

import { useState } from 'react';
import { AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InvariantDisplayProps {
  invariant: string;
  description: string;
}

export function InvariantDisplay({ invariant, description }: InvariantDisplayProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="w-full bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg border border-accent/30 p-4 space-y-3 backdrop-blur-sm">
      {/* Invariant Title */}
      <div className="flex items-start gap-3">
        <div className="mt-1 flex-shrink-0">
          <AlertCircle className="w-5 h-5 text-accent" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-accent mb-1">Loop Invariant</div>
          <div className="text-base font-mono text-foreground break-words leading-relaxed">
            {invariant}
          </div>
        </div>
      </div>

      {/* Description */}
      {description && (
        <div className="pl-8 border-l-2 border-accent/20">
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
      )}

      {/* View Full Code Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 text-xs font-medium text-accent hover:text-accent/80 transition-colors pl-8"
      >
        {isExpanded ? (
          <>
            <ChevronUp className="w-4 h-4" />
            Hide Details
          </>
        ) : (
          <>
            <ChevronDown className="w-4 h-4" />
            View Full Code
          </>
        )}
      </button>

      {/* Expanded Full Code View */}
      {isExpanded && (
        <div className="mt-4 pl-8 border-l-2 border-accent/20 space-y-2">
          <div className="bg-card/50 rounded border border-border p-3">
            <pre className="text-xs text-foreground font-mono whitespace-pre-wrap break-words overflow-auto max-h-48">
              {invariant}
            </pre>
          </div>
          {description && (
            <div className="text-sm text-muted-foreground leading-relaxed">{description}</div>
          )}
        </div>
      )}
    </div>
  );
}
