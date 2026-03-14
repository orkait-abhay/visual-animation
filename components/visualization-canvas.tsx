'use client'

import React from "react"

import { Button } from '@/components/ui/button'
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react'
import { useState } from 'react'

interface VisualizationCanvasProps {
  title: string
  children: React.ReactNode
  onPlay?: () => void
  onPause?: () => void
  onReset?: () => void
  isPlaying?: boolean
}

export function VisualizationCanvas({
  title,
  children,
  onPlay,
  onPause,
  onReset,
  isPlaying = false,
}: VisualizationCanvasProps) {
  const [playing, setPlaying] = useState(isPlaying)

  const handleTogglePlay = () => {
    if (playing) {
      onPause?.()
    } else {
      onPlay?.()
    }
    setPlaying(!playing)
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border/50 bg-card backdrop-blur">
      <div className="border-b border-border/50 bg-background/50 px-6 py-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onReset}
              className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
              title="Reset"
            >
              <SkipBack className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleTogglePlay}
              className="h-8 w-8 p-0 text-muted-foreground hover:text-accent"
              title={playing ? 'Pause' : 'Play'}
            >
              {playing ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
              title="Next"
            >
              <SkipForward className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex min-h-96 items-center justify-center bg-gradient-to-br from-background via-secondary/20 to-background/50 p-8 overflow-auto">
        <div className="w-full h-full flex items-center justify-center">
          {children}
        </div>
      </div>

      <div className="border-t border-border/50 bg-background/50 px-6 py-3">
        <div className="text-xs text-muted-foreground">
          Step visualization with log₂ timing for smooth animations
        </div>
      </div>
    </div>
  )
}
