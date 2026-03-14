'use client';

import { useState, useEffect, useCallback } from 'react';
import { AlgorithmExecution } from '@/lib/algorithm-engine';
import { ArrayVisualizerAdvanced } from './array-visualizer-advanced';
import { CodeEditorHighlighted } from './code-editor-highlighted';
import { PlaybackControls } from './playback-controls';
import { VariableStatePanel } from './variable-state-panel';
import { InvariantDisplay } from './invariant-display';

interface AlgorithmVisualizerProps {
  execution: AlgorithmExecution;
}

export function AlgorithmVisualizer({ execution }: AlgorithmVisualizerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  // Automatic playback
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < execution.steps.length - 1) {
          return prev + 1;
        } else {
          setIsPlaying(false);
          return prev;
        }
      });
    }, 1000 / playbackSpeed);

    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, execution.steps.length]);

  const handlePlayToggle = useCallback(() => {
    if (currentStep === execution.steps.length - 1) {
      setCurrentStep(0);
    }
    setIsPlaying(!isPlaying);
  }, [isPlaying, currentStep, execution.steps.length]);

  const handleReset = useCallback(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, []);

  const currentExecutionStep = execution.steps[currentStep];

  if (!execution || !execution.steps || execution.steps.length === 0 || !currentExecutionStep) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-muted-foreground">No algorithm execution data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-background">
      {/* Header */}
      <div className="px-4 md:px-6 lg:px-8 py-4 md:py-6 border-b border-border/50 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-2">
            {execution.algorithmName}
          </h1>
          <div className="flex flex-wrap gap-4 md:gap-6 text-sm text-muted-foreground">
            <span className="font-semibold">
              Time: <span className="text-accent font-mono">{execution.timeComplexity}</span>
            </span>
            <span className="font-semibold">
              Space: <span className="text-accent font-mono">{execution.spaceComplexity}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Invariant Display */}
      {currentExecutionStep && (
        <div className="px-4 md:px-6 lg:px-8 py-3 md:py-4 bg-accent/10 border-b border-border/30">
          <div className="max-w-7xl mx-auto">
            <InvariantDisplay
              invariant={currentExecutionStep.invariant}
              description={currentExecutionStep.description}
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-10">
        <div className="max-w-7xl mx-auto">
          {/* Array Visualizer - Full Width */}
          <section className="mb-6 md:mb-8">
            <h2 className="text-lg md:text-xl font-semibold text-foreground mb-4">Array State</h2>
            {currentExecutionStep && (
              <ArrayVisualizerAdvanced
                arrayState={currentExecutionStep.arrayState || []}
                activeComparisons={currentExecutionStep.activeComparisons || []}
                sortedIndices={currentExecutionStep.sortedIndices || []}
                title=""
              />
            )}
          </section>

          {/* Two Column Layout for Code and Variables */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
            {/* Pseudocode Editor */}
            <section>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-4">Pseudocode</h2>
              <CodeEditorHighlighted
                pseudocode={execution.pseudocode || []}
                currentLineNumber={currentExecutionStep?.lineNumber || 0}
                title=""
              />
            </section>

            {/* Variable State Panel */}
            <section>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-4">Variable State</h2>
              {currentExecutionStep && (
                <VariableStatePanel
                  variables={currentExecutionStep.variables || {}}
                  title=""
                />
              )}
            </section>
          </div>

          {/* Playback Controls - Full Width */}
          <section className="pb-20">
            <h2 className="text-lg md:text-xl font-semibold text-foreground mb-4">Playback Controls</h2>
            <PlaybackControls
              totalSteps={execution.totalSteps || execution.steps.length}
              currentStep={currentStep}
              isPlaying={isPlaying}
              playbackSpeed={playbackSpeed}
              onStepChange={setCurrentStep}
              onPlayToggle={handlePlayToggle}
              onSpeedChange={setPlaybackSpeed}
              onReset={handleReset}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
