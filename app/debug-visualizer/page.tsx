'use client';

import { useState } from 'react';
import { SelectionSortEngine } from '@/lib/algorithm-engine';

export default function DebugVisualizerPage() {
  const [log, setLog] = useState<string[]>([]);

  const testArray = [45, 23, 67, 12];

  const handleTest = () => {
    try {
      setLog((prev) => [...prev, '[INFO] Starting algorithm execution...']);

      const execution = SelectionSortEngine.generateSteps(testArray);

      setLog((prev) => [
        ...prev,
        `[SUCCESS] Algorithm generated successfully`,
        `[DATA] Algorithm Name: ${execution.algorithmName}`,
        `[DATA] Total Steps: ${execution.totalSteps}`,
        `[DATA] Steps array length: ${execution.steps.length}`,
        `[DATA] Pseudocode lines: ${execution.pseudocode.length}`,
        `[DATA] First step data:`,
        `  - Step Number: ${execution.steps[0].stepNumber}`,
        `  - Line Number: ${execution.steps[0].lineNumber}`,
        `  - Array State: ${execution.steps[0].arrayState.length} elements`,
        `  - Variables: ${Object.keys(execution.steps[0].variables).length}`,
      ]);
    } catch (error) {
      setLog((prev) => [
        ...prev,
        `[ERROR] ${error instanceof Error ? error.message : 'Unknown error'}`,
      ]);
      console.error('Detailed error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-foreground mb-6">Debug Visualizer</h1>

        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <button
            onClick={handleTest}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Test Algorithm Engine
          </button>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Execution Log</h2>
          <div className="bg-secondary/50 rounded-lg p-4 font-mono text-sm max-h-96 overflow-y-auto space-y-1">
            {log.length === 0 ? (
              <p className="text-muted-foreground">Click the button above to start testing...</p>
            ) : (
              log.map((line, i) => (
                <div
                  key={i}
                  className={`${
                    line.includes('[ERROR]')
                      ? 'text-red-500'
                      : line.includes('[SUCCESS]')
                        ? 'text-green-500'
                        : line.includes('[INFO]')
                          ? 'text-blue-500'
                          : 'text-foreground'
                  }`}
                >
                  {line}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
