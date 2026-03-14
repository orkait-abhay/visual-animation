'use client'

import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { FeatureCard } from '@/components/feature-card'
import { AlgorithmCard } from '@/components/algorithm-card'
import { InteractiveCodeExecution } from '@/components/interactive-code-execution'
import { AlgorithmExplanationFlow } from '@/components/algorithm-explanation-flow'
import { HowItWorksSection } from '@/components/how-it-works-section'
import { AlgorithmUniverseSection } from '@/components/algorithm-universe-section'
import { ScrollProgress } from '@/components/ui/scroll-progress'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { MagneticCursor } from '@/components/ui/magnetic-cursor'
import { useEffect } from 'react'
import { initSmoothScroll, initParallaxEffects } from '@/lib/smooth-scroll'
import { 
  Zap, 
  Eye, 
  Code, 
  Trophy, 
  BookOpen, 
  Layers,
  ChevronRight
} from 'lucide-react'

export default function Home() {
  // Initialize smooth scroll and parallax effects
  useEffect(() => {
    const lenis = initSmoothScroll()
    initParallaxEffects()

    return () => {
      lenis.destroy()
    }
  }, [])

  const features = [
    {
      icon: Eye,
      title: 'Real-time Visualization',
      description: 'Watch algorithms execute step-by-step with smooth animations',
      badge: 'Live'
    },
    {
      icon: Code,
      title: 'Interactive Code',
      description: 'Trace code execution with highlighted variables and states',
      badge: 'New'
    },
    {
      icon: Zap,
      title: 'Instant Feedback',
      description: 'See complexity metrics and performance instantly',
    },
    {
      icon: Trophy,
      title: 'Compete & Learn',
      description: 'Challenge yourself and compete with others on leaderboards',
    },
    {
      icon: BookOpen,
      title: 'Detailed Explanations',
      description: 'Learn from comprehensive guides and best practices',
    },
    {
      icon: Layers,
      title: 'Data Structures',
      description: 'Master arrays, trees, graphs, and more with visual aids',
    },
  ]

  const algorithms = [
    {
      title: 'Bubble Sort',
      category: 'Sorting',
      difficulty: 'Easy' as const,
      description: 'Elementary sorting algorithm that repeatedly steps through the list',
      complexity: { time: 'O(n²)', space: 'O(1)' }
    },
    {
      title: 'Quick Sort',
      category: 'Sorting',
      difficulty: 'Medium' as const,
      description: 'Divide and conquer sorting algorithm with high performance',
      complexity: { time: 'O(n log n)', space: 'O(log n)' }
    },
    {
      title: 'Binary Search',
      category: 'Searching',
      difficulty: 'Easy' as const,
      description: 'Efficient search algorithm on sorted arrays',
      complexity: { time: 'O(log n)', space: 'O(1)' }
    },
    {
      title: 'Graph DFS',
      category: 'Graph Traversal',
      difficulty: 'Medium' as const,
      description: 'Depth-first search for graph exploration and traversal',
      complexity: { time: 'O(V + E)', space: 'O(V)' }
    },
    {
      title: 'Dijkstra',
      category: 'Shortest Path',
      difficulty: 'Hard' as const,
      description: 'Find shortest path in weighted graphs efficiently',
      complexity: { time: 'O((V + E) log V)', space: 'O(V)' }
    },
    {
      title: 'Dynamic Programming',
      category: 'Optimization',
      difficulty: 'Hard' as const,
      description: 'Solve complex problems by breaking into subproblems',
      complexity: { time: 'Varies', space: 'Varies' }
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <ScrollProgress />
      <Header />
      
      <HeroSection />

      {/* Algorithm Universe 3D Section */}
      <section className="border-b border-border/50 py-20 bg-gradient-to-b from-background via-sky-950/20 to-background">
        <div className="container mx-auto px-4">
          <AlgorithmUniverseSection />
        </div>
      </section>

      {/* How It Works in 30 Seconds */}
      <section className="border-b border-border/50 py-20 bg-gradient-to-b from-background via-primary/5 to-background">
        <div className="container mx-auto px-4">
          <HowItWorksSection />
        </div>
      </section>

      {/* Interactive Code Execution Section */}
      <section className="border-b border-border/50 py-20 bg-gradient-to-b from-background via-secondary/5 to-background">
        <div className="container mx-auto px-4">
          <InteractiveCodeExecution />
        </div>
      </section>

      {/* Algorithm Explanation Flow Section */}
      <section className="border-b border-border/50 py-20 bg-gradient-to-b from-background via-secondary/5 to-background">
        <div className="container mx-auto px-4">
          <AlgorithmExplanationFlow />
        </div>
      </section>

      {/* Features Section */}
      <section className="border-b border-border/50 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Powerful Features for Mastery
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to learn and master algorithms
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, idx) => (
              <FeatureCard
                key={idx}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                badge={feature.badge}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Algorithms Showcase */}
      <section className="border-b border-border/50 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h2 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">
                Explore Algorithms
              </h2>
              <p className="text-lg text-muted-foreground">
                50+ algorithms across multiple categories
              </p>
            </div>
            <Button variant="ghost" className="hidden text-accent hover:bg-accent/10 md:flex">
              View All
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {algorithms.map((algo, idx) => (
              <AlgorithmCard key={idx} {...algo} />
            ))}
          </div>

          <div className="mt-8 flex justify-center md:hidden">
            <Button variant="outline" className="border-border/50 bg-transparent">
              View All Algorithms
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-b border-border/50 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-lg border border-accent/30 bg-gradient-to-br from-accent/10 to-primary/10 px-6 py-16 md:px-12"
          >
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="mb-4 text-3xl font-bold">Ready to Master DSA?</h2>
              <p className="mb-8 text-lg text-muted-foreground">
                Join thousands of learners improving their algorithm skills with interactive visualizations and real-time feedback.
              </p>
              <MagneticCursor strength={0.25}>
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Start Learning Today
                </Button>
              </MagneticCursor>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-background/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-primary">
                  <span className="text-sm font-bold text-accent-foreground">AV</span>
                </div>
                <span className="font-bold cursor-default hover:bg-gradient-to-r hover:from-pink-500 hover:via-purple-600 hover:to-pink-500 hover:bg-clip-text hover:text-transparent transition-all duration-500">
                  AlgoViz
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Master algorithms through interactive visual learning
              </p>
            </div>

            <div>
              <h4 className="mb-3 font-semibold">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="transition-colors hover:text-foreground">Library</a></li>
                <li><a href="#" className="transition-colors hover:text-foreground">Learn</a></li>
                <li><a href="#" className="transition-colors hover:text-foreground">Compete</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 font-semibold">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="transition-colors hover:text-foreground">Documentation</a></li>
                <li><a href="#" className="transition-colors hover:text-foreground">Guides</a></li>
                <li><a href="#" className="transition-colors hover:text-foreground">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 font-semibold">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="transition-colors hover:text-foreground">About</a></li>
                <li><a href="#" className="transition-colors hover:text-foreground">Contact</a></li>
                <li><a href="#" className="transition-colors hover:text-foreground">Privacy</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-border/50 pt-8">
            <p className="text-center text-sm text-muted-foreground">
              © 2024 AlgoViz. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
