'use client';

interface CodeEditorHighlightedProps {
  pseudocode: string[];
  currentLineNumber: number;
  title?: string;
}

export function CodeEditorHighlighted({
  pseudocode,
  currentLineNumber,
  title = 'Pseudocode',
}: CodeEditorHighlightedProps) {
  return (
    <div className="w-full flex flex-col gap-2 md:gap-3 p-3 md:p-4 bg-gradient-to-br from-card to-secondary/20 rounded-lg border border-border/50">
      {title && <h3 className="text-sm md:text-base font-bold text-foreground">{title}</h3>}

      <div className="overflow-auto bg-gradient-to-b from-secondary/40 to-secondary/20 rounded-lg p-2 md:p-3 font-mono text-xs md:text-sm border border-border/30 max-h-96 lg:max-h-[500px]">
        {pseudocode.map((line, index) => (
          <div
            key={index}
            className={`transition-all duration-200 px-2 md:px-3 py-1.5 md:py-2 rounded mb-0.5 ${
              index === currentLineNumber
                ? 'bg-accent/70 text-accent-foreground font-bold shadow-md ring-1 ring-accent/50'
                : 'text-foreground hover:bg-secondary/30'
            }`}
          >
            <span className="inline-block w-6 md:w-8 text-muted-foreground/60 text-right mr-2 md:mr-3 select-none text-[10px] md:text-xs">
              {index}
            </span>
            <span className="break-words text-[11px] md:text-sm">{line}</span>
          </div>
        ))}
      </div>

      <div className="text-[10px] md:text-xs text-muted-foreground border-t border-border/30 pt-2 flex items-center justify-between">
        <span className="font-semibold">Current Line</span>
        <span className="font-mono bg-accent/20 text-accent px-1.5 md:px-2 py-0.5 md:py-1 rounded font-bold">
          {currentLineNumber + 1} / {pseudocode.length}
        </span>
      </div>
    </div>
  );
}
