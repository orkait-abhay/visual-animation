'use client';

import { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

interface PlaybackControlsProps {
  totalSteps: number;
  currentStep: number;
  isPlaying: boolean;
  playbackSpeed: number;
  onStepChange: (step: number) => void;
  onPlayToggle: () => void;
  onSpeedChange: (speed: number) => void;
  onReset: () => void;
}

export function PlaybackControls({
  totalSteps,
  currentStep,
  isPlaying,
  playbackSpeed,
  onStepChange,
  onPlayToggle,
  onSpeedChange,
  onReset,
}: PlaybackControlsProps) {
  const progressPercentage = totalSteps > 0 ? (currentStep / totalSteps) * 100 : 0;

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      onStepChange(currentStep - 1);
    }
  };

  const handleNextStep = () => {
    if (currentStep < totalSteps - 1) {
      onStepChange(currentStep + 1);
    }
  };

  return (
    <div className="space-y-3 md:space-y-4 p-3 md:p-4 bg-gradient-to-br from-card to-secondary/20 rounded-lg border border-border/50">
      {/* Progress Bar */}
      <div className="space-y-1.5 md:space-y-2">
        <div className="flex items-center justify-between text-xs md:text-sm">
          <span className="font-semibold text-foreground">Step {currentStep + 1} / {totalSteps}</span>
          <span className="text-[10px] md:text-xs text-accent font-mono font-bold">{Math.round(progressPercentage)}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2 md:h-3 overflow-hidden border border-border/30">
          <div
            className="h-full bg-gradient-to-r from-accent to-primary transition-all duration-300 rounded-full"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Slider for direct navigation */}
      <div className="pt-1">
        <Slider
          value={[currentStep]}
          min={0}
          max={totalSteps - 1}
          step={1}
          onValueChange={(value) => onStepChange(value[0])}
          className="w-full cursor-pointer"
          disabled={isPlaying}
        />
      </div>

      {/* Playback Controls */}
      <div className="flex gap-1.5 md:gap-2 items-center justify-center pt-1">
        <Button
          variant="outline"
          size="icon"
          onClick={onReset}
          title="Reset"
          disabled={currentStep === 0}
          className={`h-9 w-9 md:h-11 md:w-11 rounded-lg transition-all ${
            currentStep === 0
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:bg-accent/20 hover:border-accent active:scale-95'
          }`}
        >
          <RotateCcw className="w-4 h-4 md:w-5 md:h-5" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={handlePreviousStep}
          title="Previous"
          disabled={currentStep === 0 || isPlaying}
          className={`h-9 w-9 md:h-11 md:w-11 rounded-lg transition-all ${
            currentStep === 0 || isPlaying
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:bg-accent/20 hover:border-accent active:scale-95'
          }`}
        >
          <SkipBack className="w-4 h-4 md:w-5 md:h-5" />
        </Button>

        <Button
          size="icon"
          onClick={onPlayToggle}
          className="h-11 w-11 md:h-14 md:w-14 rounded-lg bg-gradient-to-br from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground shadow-lg transition-all active:scale-95"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause className="w-5 h-5 md:w-6 md:h-6" /> : <Play className="w-5 h-5 md:w-6 md:h-6" />}
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={handleNextStep}
          title="Next"
          disabled={currentStep === totalSteps - 1 || isPlaying}
          className={`h-9 w-9 md:h-11 md:w-11 rounded-lg transition-all ${
            currentStep === totalSteps - 1 || isPlaying
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:bg-accent/20 hover:border-accent active:scale-95'
          }`}
        >
          <SkipForward className="w-4 h-4 md:w-5 md:h-5" />
        </Button>
      </div>

      {/* Speed Control */}
      <div className="space-y-2 md:space-y-3 border-t border-border/30 pt-2 md:pt-3">
        <div className="flex items-center justify-between">
          <span className="text-xs md:text-sm font-semibold text-foreground">Speed</span>
          <span className="font-mono text-accent font-bold text-sm md:text-base">{playbackSpeed.toFixed(2)}x</span>
        </div>
        <Slider
          value={[playbackSpeed]}
          min={0.25}
          max={3}
          step={0.25}
          onValueChange={(value) => onSpeedChange(value[0])}
          className="w-full cursor-pointer"
        />
        <div className="flex justify-between text-[10px] md:text-xs text-muted-foreground font-mono">
          <span>0.25x</span>
          <span>1x</span>
          <span>3x</span>
        </div>
      </div>

      {/* Stats */}
      <div className="border-t border-border/30 pt-2 text-[10px] md:text-xs space-y-1.5 bg-secondary/40 rounded-md p-2 md:p-3">
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground font-medium">Total:</span>
          <span className="font-mono font-bold text-foreground">{totalSteps}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground font-medium">Current:</span>
          <span className="font-mono font-bold text-accent">{currentStep + 1}</span>
        </div>
      </div>
    </div>
  );
}
