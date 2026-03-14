'use client';

import { ArrayElementState } from '@/lib/algorithm-engine';

interface ArrayVisualizerAdvancedProps {
  arrayState: ArrayElementState[];
  activeComparisons: number[];
  sortedIndices: number[];
  title?: string;
}

export function ArrayVisualizerAdvanced({
  arrayState,
  activeComparisons,
  sortedIndices,
  title = 'Array',
}: ArrayVisualizerAdvancedProps) {
  if (arrayState.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-muted-foreground">No array data to visualize</p>
      </div>
    );
  }

  const maxValue = Math.max(...arrayState.map(e => e.value));
  const minValue = Math.min(...arrayState.map(e => e.value));
  const range = maxValue - minValue || 1;

  const getBarColor = (state: string, index: number): string => {
    switch (state) {
      case 'sorted':
        return 'bg-green-500';
      case 'active':
        return 'bg-yellow-500';
      case 'comparing':
        return 'bg-orange-500';
      case 'searching':
        return 'bg-blue-500';
      default:
        return 'bg-muted';
    }
  };

  const getBarHeight = (value: number): number => {
    return ((value - minValue) / range) * 100 || 10;
  };

  return (
    <div className="w-full flex flex-col gap-3 p-3 md:p-4 bg-gradient-to-br from-card to-secondary/10 rounded-lg border border-border/50">
      {title && <h3 className="text-sm md:text-base font-bold text-foreground">{title}</h3>}

      <div className="flex items-end justify-center gap-1 md:gap-1.5 bg-gradient-to-b from-secondary/30 to-secondary/10 rounded-lg p-3 md:p-4 h-48 md:h-64 lg:h-80 border border-border/30 overflow-x-auto">
        {arrayState.map((element, index) => (
          <div
            key={index}
            className="flex-shrink-0 flex flex-col items-center justify-end gap-1.5 md:gap-2 group transition-all min-w-[30px] md:min-w-[40px]"
            style={{ width: `${100 / Math.min(arrayState.length, 15)}%`, maxWidth: '60px' }}
          >
            {/* Bar with enhanced styling */}
            <div className="relative w-full flex flex-col items-center gap-1 group">
              <div
                className={`w-full transition-all duration-300 rounded-md md:rounded-lg shadow-sm hover:shadow-md cursor-pointer ${getBarColor(
                  element.state,
                  index
                )} ${
                  activeComparisons.includes(index)
                    ? 'ring-2 ring-accent scale-105 shadow-md'
                    : 'group-hover:opacity-80'
                }`}
                style={{
                  height: `${Math.max(getBarHeight(element.value) * 1.5, 20)}px`,
                  minHeight: '20px',
                }}
                title={`Index ${index}: ${element.value}`}
              />
              {/* Glow effect for active comparisons */}
              {activeComparisons.includes(index) && (
                <div className="absolute -inset-1 rounded-lg bg-accent/20 blur-sm -z-10" />
              )}
            </div>

            {/* Value Label */}
            <div className="text-[10px] md:text-xs font-bold text-foreground text-center leading-tight font-mono bg-secondary/50 rounded px-1 py-0.5 w-full truncate">
              {element.value}
            </div>

            {/* Index Label */}
            <div className="text-[9px] md:text-xs text-muted-foreground text-center font-mono">[{index}]</div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 text-xs border-t border-border/30 pt-2 md:pt-3">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 md:w-4 md:h-4 rounded bg-green-500" />
          <span className="text-foreground text-[10px] md:text-xs">Sorted</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 md:w-4 md:h-4 rounded bg-yellow-500" />
          <span className="text-foreground text-[10px] md:text-xs">Active</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 md:w-4 md:h-4 rounded bg-orange-500" />
          <span className="text-foreground text-[10px] md:text-xs">Comparing</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 md:w-4 md:h-4 rounded bg-muted" />
          <span className="text-foreground text-[10px] md:text-xs">Default</span>
        </div>
      </div>
    </div>
  );
}
