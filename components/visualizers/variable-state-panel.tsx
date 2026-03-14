'use client';

interface VariableStatePanelProps {
  variables: Record<string, unknown>;
  title?: string;
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined) {
    return '—';
  }
  if (typeof value === 'number') {
    return value.toString();
  }
  if (typeof value === 'boolean') {
    return value ? 'true' : 'false';
  }
  if (Array.isArray(value)) {
    return `[${value.join(', ')}]`;
  }
  return String(value);
}

export function VariableStatePanel({
  variables,
  title = 'Variables',
}: VariableStatePanelProps) {
  const entries = Object.entries(variables).sort(([a], [b]) => a.localeCompare(b));

  return (
    <div className="w-full flex flex-col gap-2 md:gap-3 p-3 md:p-4 bg-gradient-to-br from-card to-secondary/20 rounded-lg border border-border/50">
      {title && <h3 className="text-sm md:text-base font-bold text-foreground">{title}</h3>}

      <div className="space-y-1.5 md:space-y-2 max-h-48 overflow-y-auto">
        {entries.length === 0 ? (
          <p className="text-xs text-muted-foreground italic px-2 py-3 text-center">No variables to display</p>
        ) : (
          entries.map(([name, value]) => (
            <div
              key={name}
              className="flex items-center justify-between bg-gradient-to-r from-secondary/60 to-secondary/40 hover:from-secondary/80 hover:to-secondary/60 rounded-md md:rounded-lg px-2 md:px-3 py-2 transition-all cursor-default border border-border/30 hover:border-accent/30 group"
            >
              <div className="font-mono text-xs md:text-sm font-bold text-accent group-hover:text-primary transition-colors truncate mr-2">
                {name}
              </div>
              <div className="font-mono text-xs md:text-sm font-bold text-foreground break-words text-right bg-secondary/40 rounded px-2 py-0.5 md:py-1 flex-shrink-0">
                {formatValue(value)}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="text-[10px] md:text-xs text-muted-foreground border-t border-border/30 pt-2">
        <span className="font-semibold">Total variables:</span> <span className="font-mono text-accent font-bold ml-1">{entries.length}</span>
      </div>
    </div>
  );
}
