'use client'

import { Header } from '@/components/header'
import { FeatureCard } from '@/components/feature-card'
import { Button } from '@/components/ui/button'
import { 
  Zap, 
  Calculator, 
  GitBranch, 
  BarChart3, 
  Clock, 
  Layers,
  ChevronRight
} from 'lucide-react'

const TOOLS = [
  {
    icon: Calculator,
    title: 'Complexity Calculator',
    description: 'Analyze and calculate Big O time and space complexity of your code',
  },
  {
    icon: BarChart3,
    title: 'Sorting Algorithm Comparator',
    description: 'Compare different sorting algorithms side-by-side with real data',
  },
  {
    icon: GitBranch,
    title: 'Regex Visualizer',
    description: 'Visualize regular expressions and test patterns interactively',
  },
  {
    icon: Layers,
    title: 'Data Structure Inspector',
    description: 'Explore and understand how different data structures work internally',
  },
  {
    icon: Clock,
    title: 'Performance Profiler',
    description: 'Profile and analyze the performance of your algorithms',
  },
  {
    icon: Zap,
    title: 'Algorithm Generator',
    description: 'Generate optimized code snippets for common algorithm patterns',
  },
]

export default function ToolsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Header Section */}
      <section className="border-b border-border/50 py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="mb-2 flex items-center gap-2 text-4xl font-bold tracking-tight">
              <Zap className="h-8 w-8 text-accent" />
              Developer Tools
            </h1>
            <p className="text-lg text-muted-foreground">
              Powerful utilities to help you master algorithms and optimize code
            </p>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((tool, idx) => (
              <div key={idx} className="group">
                <FeatureCard
                  icon={tool.icon}
                  title={tool.title}
                  description={tool.description}
                />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="mt-3 w-full justify-start text-accent hover:bg-accent/10"
                >
                  Open Tool
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Highlight */}
      <section className="border-t border-border/50 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Why Use AlgoViz Tools?</h2>
            <p className="text-lg text-muted-foreground">
              Accelerate your learning with specialized tools designed for algorithm mastery
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-lg border border-border/50 bg-card/50 p-6 backdrop-blur">
              <div className="mb-4 inline-flex rounded-lg bg-accent/20 p-3">
                <BarChart3 className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">Real-time Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Get instant feedback on algorithm performance and complexity
              </p>
            </div>

            <div className="rounded-lg border border-border/50 bg-card/50 p-6 backdrop-blur">
              <div className="mb-4 inline-flex rounded-lg bg-accent/20 p-3">
                <GitBranch className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">Pattern Matching</h3>
              <p className="text-sm text-muted-foreground">
                Identify algorithm patterns and optimize your code structure
              </p>
            </div>

            <div className="rounded-lg border border-border/50 bg-card/50 p-6 backdrop-blur">
              <div className="mb-4 inline-flex rounded-lg bg-accent/20 p-3">
                <Layers className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">Deep Insights</h3>
              <p className="text-sm text-muted-foreground">
                Understand the internals of data structures and algorithms
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border/50 py-16">
        <div className="container mx-auto px-4">
          <div className="overflow-hidden rounded-lg border border-accent/30 bg-gradient-to-br from-accent/10 to-primary/10 px-6 py-16 md:px-12 text-center">
            <h2 className="mb-4 text-2xl font-bold">Start Using Advanced Tools</h2>
            <p className="mb-8 max-w-xl mx-auto text-muted-foreground">
              Unlock the full potential of our toolkit to accelerate your algorithm learning journey
            </p>
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Explore All Tools
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
