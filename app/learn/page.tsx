'use client'

import { Header } from '@/components/header'
import { CodeEditorBlock } from '@/components/code-editor-block'
import { VisualizationCanvas } from '@/components/visualization-canvas'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BookOpen, Zap, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'
import { getAllAlgorithms } from '@/lib/algorithms-data'

export default function LearnPage() {
  const [selectedAlgo, setSelectedAlgo] = useState('bubble-sort')
  const allAlgorithms = getAllAlgorithms()

  const algorithms = Object.fromEntries(
    allAlgorithms.map(algo => [
      algo.slug,
      {
        name: algo.title,
        difficulty: algo.difficulty,
        category: algo.category,
        description: algo.description,
        code: algo.code,
        complexity: algo.complexity,
        keyPoints: algo.keyPoints,
        slug: algo.slug
      }
    ])
  )

  const algo = algorithms[selectedAlgo] || algorithms['bubble-sort']

  const difficultyColor = {
    Easy: 'bg-green-500/20 text-green-400 border-green-500/30',
    Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Hard: 'bg-red-500/20 text-red-400 border-red-500/30',
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Header Section */}
      <div className="border-b border-border/50 py-8 md:py-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="mb-2 text-3xl md:text-4xl font-bold tracking-tight">Learn Algorithms</h1>
          <p className="text-base md:text-lg text-muted-foreground">
            Master algorithms through interactive step-by-step visualization
          </p>
        </div>
      </div>

      {/* Algorithm Selector */}
      <div className="border-b border-border/50 px-4 md:px-6 lg:px-8 py-4 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2">
          {Object.entries(algorithms).map(([key, alg]) => (
            <button
              key={key}
              onClick={() => setSelectedAlgo(key)}
              className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                selectedAlgo === key
                  ? 'bg-accent text-accent-foreground'
                  : 'border border-border/50 bg-card text-foreground hover:border-accent/50 hover:bg-card'
              }`}
            >
              {alg.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="py-8 md:py-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Left Column - Description and Code */}
            <div className="lg:col-span-2 space-y-6">
              {/* Algorithm Info */}
              <div className="rounded-lg border border-border/50 bg-card p-4 md:p-6 backdrop-blur">
                <div className="mb-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="flex-1">
                    <h2 className="text-2xl sm:text-3xl font-bold">{algo.name}</h2>
                    <p className="mt-1 text-muted-foreground text-sm">{algo.category}</p>
                  </div>
                  <Badge className={`border ${difficultyColor[algo.difficulty]} w-fit`} variant="outline">
                    {algo.difficulty}
                  </Badge>
                </div>

                <p className="mb-6 text-foreground/90 text-sm md:text-base">{algo.description}</p>

                <div className="grid gap-4 grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase text-muted-foreground">Time Complexity</p>
                    <code className="mt-1 block text-base md:text-lg font-mono text-accent">{algo.complexity.time}</code>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase text-muted-foreground">Space Complexity</p>
                    <code className="mt-1 block text-base md:text-lg font-mono text-accent">{algo.complexity.space}</code>
                  </div>
                </div>
              </div>

              {/* Code Block */}
              <CodeEditorBlock code={algo.code} language="javascript" title={`${algo.name}.js`} />

              {/* Key Points */}
              <div className="rounded-lg border border-border/50 bg-card p-4 md:p-6 backdrop-blur">
                <h3 className="mb-4 font-semibold text-lg">Key Points</h3>
                <ul className="space-y-2">
                  {algo.keyPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-accent flex-shrink-0" />
                      <span className="text-muted-foreground text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column - Visualization & Resources */}
            <div className="space-y-6">
              {/* Go to Detail Page */}
              <Link href={`/algorithms/${algo.slug}`}>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2 h-12">
                  <Zap className="h-5 w-5" />
                  <span>Interactive Visualizer</span>
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </Link>

              {/* Learning Resources */}
              <div className="rounded-lg border border-border/50 bg-card p-4 md:p-6 backdrop-blur space-y-3">
                <h3 className="font-semibold flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-accent" />
                  Resources
                </h3>
                <Link href={`/algorithms/${algo.slug}`}>
                  <Button variant="outline" className="w-full justify-start border-border/50 bg-transparent hover:bg-card">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Read Full Article
                  </Button>
                </Link>
                <Button variant="outline" className="w-full justify-start border-border/50 bg-transparent hover:bg-card">
                  <Zap className="mr-2 h-4 w-4" />
                  Practice Problems
                </Button>
              </div>

              {/* Progress */}
              <div className="rounded-lg border border-border/50 bg-card p-4 md:p-6 backdrop-blur">
                <p className="mb-2 text-sm font-semibold text-muted-foreground">Your Progress</p>
                <div className="h-2 w-full rounded-full bg-background">
                  <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-accent to-primary" />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">60% complete</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
