'use client'

import { Copy, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface CodeEditorBlockProps {
  code: string
  language: string
  title?: string
}

export function CodeEditorBlock({ code, language, title = 'Code' }: CodeEditorBlockProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-border/50 bg-card">
      <div className="border-b border-border/50 bg-background/50 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500/60" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
            <div className="h-3 w-3 rounded-full bg-green-500/60" />
            <span className="ml-3 text-xs font-mono text-muted-foreground">{title}</span>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
            >
              <Copy className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 w-8 p-0 text-muted-foreground hover:text-accent"
            >
              <Play className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto bg-background p-4">
        <pre className="font-mono text-sm text-foreground">
          <code className={`language-${language}`}>
            {code}
          </code>
        </pre>
      </div>
    </div>
  )
}
