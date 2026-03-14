'use client';

import { useState, useMemo } from 'react';
import { SelectionSortEngine, BubbleSortEngine, InsertionSortEngine } from '@/lib/algorithm-engine';
import { AlgorithmVisualizer } from '@/components/visualizers/algorithm-visualizer';
import { Button } from '@/components/ui/button';
import { ChevronDown, AlertTriangle } from 'lucide-react';

export default function VisualizerPage() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<'selection' | 'bubble' | 'insertion'>('selection');
  const [showSelector, setShowSelector] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const testArray = [45, 23, 67, 12, 89, 34, 56, 78];

  const execution = useMemo(() => {
    try {
      setError(null);
      switch (selectedAlgorithm) {
        case 'selection':
          return SelectionSortEngine.generateSteps(testArray);
        case 'bubble':
          return BubbleSortEngine.generateSteps(testArray);
        case 'insertion':
          return InsertionSortEngine.generateSteps(testArray);
        default:
          return SelectionSortEngine.generateSteps(testArray);
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMsg);
      console.error('Algorithm execution error:', err);
      return null;
    }
  }, [selectedAlgorithm]);

  const algorithmLabel =
    selectedAlgorithm === 'selection' ? 'Selection Sort' :
    selectedAlgorithm === 'bubble' ? 'Bubble Sort' :
    'Insertion Sort';

  if (error) {
    return (
      <div className="w-full min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-md bg-card border border-destructive/50 rounded-lg p-6 text-center">
          <AlertTriangle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h2 className="text-xl font-bold text-foreground mb-2">Error</h2>
          <p className="text-muted-foreground mb-4 text-sm">{error}</p>
          <Button onClick={() => window.location.reload()} className="w-full">
            Reload Page
          </Button>
        </div>
      </div>
    );
  }

  if (!execution) {
    return (
      <div className="w-full min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4" />
          <p className="text-muted-foreground">Loading algorithm visualizer...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-background">
      {/* Main Visualizer - Scrollable */}
      <AlgorithmVisualizer execution={execution} />

      {/* Algorithm Selector - Fixed Bottom */}
      <div className="fixed bottom-6 left-6 z-50">
        <div className="relative">
          {/* Main Button */}
          <Button
            onClick={() => setShowSelector(!showSelector)}
            className="gap-2 h-11 px-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg shadow-lg border border-primary/50"
          >
            <span className="font-medium">Algorithm: {algorithmLabel}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${showSelector ? 'rotate-180' : ''}`} />
          </Button>

          {/* Dropdown Menu */}
          {showSelector && (
            <div className="absolute bottom-full mb-2 left-0 w-64 bg-card border border-border rounded-lg shadow-2xl p-3 space-y-2 backdrop-blur-sm">
              <div className="px-2 py-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                  Choose Algorithm
                </p>
              </div>

              <button
                onClick={() => {
                  setSelectedAlgorithm('selection');
                  setShowSelector(false);
                }}
                className={`w-full text-left px-3 py-3 rounded-lg transition-all duration-200 cursor-pointer ${
                  selectedAlgorithm === 'selection'
                    ? 'bg-primary/20 border border-primary/40 text-primary font-semibold'
                    : 'bg-secondary hover:bg-secondary/80 text-foreground border border-border/50'
                }`}
              >
                <div className="font-semibold">Selection Sort</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Time: O(n²) | Space: O(1)
                </div>
              </button>

              <button
                onClick={() => {
                  setSelectedAlgorithm('bubble');
                  setShowSelector(false);
                }}
                className={`w-full text-left px-3 py-3 rounded-lg transition-all duration-200 cursor-pointer ${
                  selectedAlgorithm === 'bubble'
                    ? 'bg-primary/20 border border-primary/40 text-primary font-semibold'
                    : 'bg-secondary hover:bg-secondary/80 text-foreground border border-border/50'
                }`}
              >
                <div className="font-semibold">Bubble Sort</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Time: O(n²) | Space: O(1)
                </div>
              </button>

              <button
                onClick={() => {
                  setSelectedAlgorithm('insertion');
                  setShowSelector(false);
                }}
                className={`w-full text-left px-3 py-3 rounded-lg transition-all duration-200 cursor-pointer ${
                  selectedAlgorithm === 'insertion'
                    ? 'bg-primary/20 border border-primary/40 text-primary font-semibold'
                    : 'bg-secondary hover:bg-secondary/80 text-foreground border border-border/50'
                }`}
              >
                <div className="font-semibold">Insertion Sort</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Time: O(n²) | Space: O(1)
                </div>
              </button>

              <div className="border-t border-border/30 pt-3 mt-3">
                <p className="text-xs text-muted-foreground px-2 font-medium mb-2">Test Array</p>
                <div className="bg-secondary/50 rounded-md p-2.5 border border-border/30">
                  <p className="font-mono text-xs text-accent break-words leading-relaxed">
                    {testArray.join(', ')}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Click outside to close dropdown */}
      {showSelector && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowSelector(false)}
        />
      )}
    </div>
  );
}
