'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AlgorithmVisualizer } from '@/components/visualizers/algorithm-visualizer'
import { SelectionSortEngine, BubbleSortEngine, InsertionSortEngine } from '@/lib/algorithm-engine'
import { getAlgorithmBySlug, getAllAlgorithms } from '@/lib/algorithms-data'
import { ChevronRight, Copy, Check, BookOpen, Zap, X } from 'lucide-react'
import Link from 'next/link'

const VISUALIZER_CAPABLE = ['bubble-sort', 'selection-sort', 'insertion-sort']

export default function AlgorithmDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const algorithm = getAlgorithmBySlug(slug)
  const [copied, setCopied] = useState(false)
  const [showVisualizer, setShowVisualizer] = useState(false)
  const [showArticle, setShowArticle] = useState(false)

  if (!algorithm) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-2">Algorithm not found</h1>
            <p className="text-muted-foreground mb-4">The algorithm you're looking for doesn't exist.</p>
            <Link href="/library">
              <Button>Back to Library</Button>
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(algorithm.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const getVisualizer = () => {
    switch (slug) {
      case 'bubble-sort':
        return BubbleSortEngine.generateSteps([45, 23, 67, 12, 89, 34, 56, 78])
      case 'selection-sort':
        return SelectionSortEngine.generateSteps([45, 23, 67, 12, 89, 34, 56, 78])
      case 'insertion-sort':
        return InsertionSortEngine.generateSteps([45, 23, 67, 12, 89, 34, 56, 78])
      default:
        return null
    }
  }

  const relatedAlgorithms = algorithm.relatedAlgorithms.map(id => getAlgorithmBySlug(id)).filter(Boolean)

  const difficultyColor = {
    Easy: 'bg-green-500/20 text-green-400 border-green-500/30',
    Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Hard: 'bg-red-500/20 text-red-400 border-red-500/30',
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {showVisualizer && VISUALIZER_CAPABLE.includes(slug) && (
        <div className="fixed inset-0 z-50 bg-background flex flex-col overflow-hidden">
          <div className="flex-shrink-0 flex items-center justify-between px-4 md:px-6 py-3 md:py-4 border-b border-border/50 bg-card/50">
            <h2 className="text-base md:text-lg font-bold text-foreground truncate mr-2">Interactive Visualizer - {algorithm.title}</h2>
            <Button
              onClick={() => setShowVisualizer(false)}
              variant="ghost"
              size="icon"
              className="h-8 w-8 flex-shrink-0"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto overflow-x-hidden">
            <div className="h-full w-full">
              {getVisualizer() && <AlgorithmVisualizer execution={getVisualizer()} />}
            </div>
          </div>
        </div>
      )}

      {showArticle && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm overflow-hidden flex flex-col">
          <div className="flex-shrink-0 flex items-center justify-between px-4 md:px-6 py-4 border-b border-border/50">
            <h2 className="text-lg md:text-xl font-bold text-foreground">{algorithm.title} - Full Article</h2>
            <Button
              onClick={() => setShowArticle(false)}
              variant="ghost"
              size="icon"
              className="h-8 w-8"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 md:px-6 py-8">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-invert max-w-none">
                <div className="text-foreground space-y-6">
                  {algorithm.article && algorithm.article.split('\n\n').map((paragraph, idx) => (
                    <div key={idx}>
                      {paragraph.split('\n').map((line, lineIdx) => {
                        if (line.startsWith('## ')) {
                          return (
                            <h2 key={lineIdx} className="text-2xl md:text-3xl font-bold text-foreground mb-3 mt-6 first:mt-0">
                              {line.substring(3)}
                            </h2>
                          )
                        }
                        if (line.startsWith('- ')) {
                          return (
                            <div key={lineIdx} className="flex gap-3 mb-2">
                              <div className="h-2 w-2 mt-2 rounded-full bg-accent flex-shrink-0" />
                              <span className="text-muted-foreground text-sm md:text-base">{line.substring(2)}</span>
                            </div>
                          )
                        }
                        if (line.startsWith('| ')) {
                          return null
                        }
                        if (line.trim() === '') return null
                        return (
                          <p key={lineIdx} className="text-muted-foreground text-sm md:text-base leading-relaxed mb-2">
                            {line}
                          </p>
                        )
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Breadcrumb */}
      <div className="border-b border-border/50 px-4 md:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/library" className="hover:text-foreground transition-colors">Library</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground font-medium">{algorithm.title}</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="border-b border-border/50 px-4 md:px-6 lg:px-8 py-6 md:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">{algorithm.title}</h1>
              <Badge className={`border ${difficultyColor[algorithm.difficulty]} w-fit`} variant="outline">
                {algorithm.difficulty}
              </Badge>
            </div>
            <p className="text-sm md:text-base text-muted-foreground">{algorithm.description}</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
              <div className="bg-card/50 rounded-lg p-4 border border-border/30">
                <p className="text-xs text-muted-foreground mb-1 font-semibold">Time Complexity</p>
                <code className="text-base md:text-lg font-mono text-accent font-bold">{algorithm.complexity.time}</code>
              </div>
              <div className="bg-card/50 rounded-lg p-4 border border-border/30">
                <p className="text-xs text-muted-foreground mb-1 font-semibold">Space Complexity</p>
                <code className="text-base md:text-lg font-mono text-accent font-bold">{algorithm.complexity.space}</code>
              </div>
              <div className="bg-card/50 rounded-lg p-4 border border-border/30">
                <p className="text-xs text-muted-foreground mb-1 font-semibold">Category</p>
                <p className="text-base font-semibold text-foreground">{algorithm.category}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              {VISUALIZER_CAPABLE.includes(slug) && (
                <Button
                  onClick={() => setShowVisualizer(true)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 h-10 w-full sm:w-auto"
                >
                  <Zap className="h-4 w-4" />
                  Interactive Visualizer
                </Button>
              )}
              <Button 
                onClick={() => setShowArticle(true)}
                variant="outline" 
                className="border-border/50 bg-transparent h-10 w-full sm:w-auto hover:bg-card"
              >
                <BookOpen className="mr-2 h-4 w-4" />
                Read Full Article
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="px-4 md:px-6 lg:px-8 py-8 md:py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Article */}
            {algorithm.article && (
              <div className="prose prose-invert max-w-none">
                <div className="text-foreground space-y-6">
                  {algorithm.article.split('\n\n').map((paragraph, idx) => (
                    <div key={idx}>
                      {paragraph.split('\n').map((line, lineIdx) => {
                        if (line.startsWith('## ')) {
                          return (
                            <h2 key={lineIdx} className="text-2xl font-bold text-foreground mb-3 mt-6">
                              {line.substring(3)}
                            </h2>
                          )
                        }
                        if (line.startsWith('- ')) {
                          return (
                            <div key={lineIdx} className="flex gap-3 mb-2">
                              <div className="h-2 w-2 mt-2 rounded-full bg-accent flex-shrink-0" />
                              <span className="text-muted-foreground">{line.substring(2)}</span>
                            </div>
                          )
                        }
                        if (line.startsWith('| ')) {
                          return null
                        }
                        if (line.trim() === '') return null
                        return (
                          <p key={lineIdx} className="text-muted-foreground leading-relaxed">
                            {line}
                          </p>
                        )
                      })}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Points */}
            <div className="pt-8 border-t border-border/30">
              <h3 className="text-xl font-bold text-foreground mb-4">Key Takeaways</h3>
              <ul className="space-y-3">
                {algorithm.keyPoints.map((point, idx) => (
                  <li key={idx} className="flex gap-3">
                    <div className="h-2 w-2 mt-2 rounded-full bg-accent flex-shrink-0" />
                    <span className="text-muted-foreground">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Code */}
            <div className="pt-8 border-t border-border/30">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                <h3 className="text-xl font-bold text-foreground">Implementation</h3>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-border/50 gap-2 bg-transparent w-full sm:w-auto"
                  onClick={copyToClipboard}
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied' : 'Copy Code'}
                </Button>
              </div>
              <div className="bg-secondary/30 border border-border/30 rounded-lg p-4 md:p-6 overflow-x-auto">
                <pre className="text-xs md:text-sm font-mono text-foreground whitespace-pre-wrap break-words">
                  {algorithm.code}
                </pre>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:h-fit">
            {/* Tags */}
            <div className="bg-card/50 rounded-lg p-4 border border-border/30">
              <h3 className="text-sm font-semibold text-foreground mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {algorithm.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="bg-accent/20 text-accent capitalize text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Related Algorithms */}
            {relatedAlgorithms.length > 0 && (
              <div className="bg-card/50 rounded-lg p-4 border border-border/30">
                <h3 className="text-sm font-semibold text-foreground mb-3">Related</h3>
                <div className="space-y-2">
                  {relatedAlgorithms.map((related) => (
                    related && (
                      <Link key={related.id} href={`/algorithms/${related.slug}`}>
                        <div className="p-3 rounded-lg border border-border/30 bg-background hover:bg-card hover:border-accent/50 transition-all cursor-pointer">
                          <p className="font-medium text-foreground text-xs md:text-sm">{related.title}</p>
                          <p className="text-xs text-muted-foreground mt-1">{related.category}</p>
                        </div>
                      </Link>
                    )
                  ))}
                </div>
              </div>
            )}

            {/* Quick Stats */}
            <div className="bg-card/50 rounded-lg p-4 border border-border/30">
              <h3 className="text-sm font-semibold text-foreground mb-3">Quick Stats</h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Difficulty:</span>
                  <Badge variant="outline">{algorithm.difficulty}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-semibold text-foreground">{algorithm.category}</span>
                </div>
              </div>
            </div>

            {/* Share */}
            <div className="bg-card/50 rounded-lg p-4 border border-border/30">
              <h3 className="text-sm font-semibold text-foreground mb-3">Share</h3>
              <div className="flex flex-col gap-2">
                <Button variant="outline" size="sm" className="w-full border-border/50 bg-transparent text-xs">
                  Share on Twitter
                </Button>
                <Button variant="outline" size="sm" className="w-full border-border/50 bg-transparent text-xs">
                  Share on LinkedIn
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Algorithms Section */}
      {relatedAlgorithms.length > 0 && (
        <section className="border-t border-border/50 px-4 md:px-6 lg:px-8 py-8 md:py-12 bg-background/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Related Algorithms</h2>
            <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {relatedAlgorithms.map((related) => (
                related && (
                  <Link key={related.id} href={`/algorithms/${related.slug}`}>
                    <div className="h-full p-4 md:p-6 rounded-lg border border-border/50 bg-card hover:border-accent/50 hover:bg-card/80 transition-all cursor-pointer">
                      <p className="text-xs font-semibold uppercase text-muted-foreground mb-2">{related.category}</p>
                      <h3 className="text-base md:text-lg font-semibold text-foreground mb-2">{related.title}</h3>
                      <p className="text-xs md:text-sm text-muted-foreground mb-4 line-clamp-2">{related.shortDescription}</p>
                      <div className="flex justify-between text-xs text-muted-foreground pt-2 border-t border-border/30">
                        <span className="font-mono">{related.complexity.time}</span>
                        <Badge variant="outline" className="h-fit text-xs">{related.difficulty}</Badge>
                      </div>
                    </div>
                  </Link>
                )
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
