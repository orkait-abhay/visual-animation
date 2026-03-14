'use client'

import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  TrendingUp, 
  BookOpen, 
  Trophy, 
  Clock, 
  Zap,
  CheckCircle2,
  ArrowRight,
  Calendar
} from 'lucide-react'

const RECENT_ACTIVITY = [
  { icon: CheckCircle2, title: 'Completed Bubble Sort', time: '2 hours ago', color: 'text-green-500' },
  { icon: Zap, title: 'Achieved 50% complexity score', time: '5 hours ago', color: 'text-accent' },
  { icon: Trophy, title: 'Won Quick Sort Challenge', time: '1 day ago', color: 'text-yellow-500' },
  { icon: BookOpen, title: 'Started Dynamic Programming course', time: '2 days ago', color: 'text-blue-500' },
]

const RECOMMENDED = [
  { title: 'Merge Sort', difficulty: 'Medium', progress: 45, category: 'Sorting' },
  { title: 'Tree Traversal', difficulty: 'Medium', progress: 30, category: 'Trees' },
  { title: 'Graph Algorithms', difficulty: 'Hard', progress: 15, category: 'Graphs' },
]

const LEARNING_PATHS = [
  { 
    title: 'Master Sorting Algorithms', 
    progress: 60, 
    lessons: 8, 
    completed: 5,
    nextLesson: 'Merge Sort Advanced'
  },
  { 
    title: 'Graph Theory Fundamentals', 
    progress: 35, 
    lessons: 12, 
    completed: 4,
    nextLesson: 'DFS & BFS'
  },
  { 
    title: 'Dynamic Programming Mastery', 
    progress: 20, 
    lessons: 15, 
    completed: 3,
    nextLesson: 'Fibonacci & Memoization'
  },
]

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Welcome Section */}
      <section className="border-b border-border/50 bg-gradient-to-b from-primary/5 to-background/50 py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="mb-2 text-4xl font-bold tracking-tight">Welcome back, Learner!</h1>
            <p className="text-lg text-muted-foreground">
              Continue your journey to master algorithms
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            <div className="rounded-lg border border-border/50 bg-card/50 p-4 backdrop-blur">
              <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">Total XP</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-accent">2,450</span>
                <span className="text-xs text-green-500">+120 today</span>
              </div>
            </div>

            <div className="rounded-lg border border-border/50 bg-card/50 p-4 backdrop-blur">
              <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">Streak</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-foreground">7 days</span>
                <span className="text-xs text-muted-foreground">🔥</span>
              </div>
            </div>

            <div className="rounded-lg border border-border/50 bg-card/50 p-4 backdrop-blur">
              <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">Rank</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-foreground">#145</span>
                <span className="text-xs text-muted-foreground">Global</span>
              </div>
            </div>

            <div className="rounded-lg border border-border/50 bg-card/50 p-4 backdrop-blur">
              <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">Completed</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-foreground">24</span>
                <span className="text-xs text-muted-foreground">algorithms</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Continue Learning */}
      <section className="border-b border-border/50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="mb-6 text-2xl font-bold">Continue Learning</h2>

          <div className="mb-8 rounded-lg border border-accent/50 bg-gradient-to-r from-accent/10 to-primary/10 p-6 backdrop-blur">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="mb-1 font-semibold text-foreground">Quick Sort Deep Dive</h3>
                <p className="text-sm text-muted-foreground mb-3">Master the quicksort algorithm with interactive visualization</p>
                <div className="mb-3 h-2 w-48 rounded-full bg-background/50">
                  <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-accent to-primary" />
                </div>
                <p className="text-xs text-muted-foreground">60% complete</p>
              </div>
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 whitespace-nowrap">
                Resume
              </Button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {RECOMMENDED.map((item, idx) => (
              <div key={idx} className="group overflow-hidden rounded-lg border border-border/50 bg-card/50 backdrop-blur transition-all hover:border-accent/50 hover:bg-card">
                <div className="p-4">
                  <div className="mb-3 flex items-start justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase text-muted-foreground">{item.category}</p>
                      <h4 className="mt-1 font-semibold text-foreground">{item.title}</h4>
                    </div>
                    <Badge 
                      className={`ml-2 border text-xs ${
                        item.difficulty === 'Hard'
                          ? 'bg-red-500/20 text-red-400 border-red-500/30'
                          : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                      }`}
                      variant="outline"
                    >
                      {item.difficulty}
                    </Badge>
                  </div>
                  <div className="mb-3 h-2 rounded-full bg-background/50">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-accent to-primary transition-all"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">{item.progress}% complete</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="border-b border-border/50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="mb-6 text-2xl font-bold">Your Learning Paths</h2>

          <div className="space-y-4">
            {LEARNING_PATHS.map((path, idx) => (
              <div key={idx} className="overflow-hidden rounded-lg border border-border/50 bg-card/50 backdrop-blur p-6">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{path.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Lesson: <span className="font-mono text-accent">{path.nextLesson}</span>
                    </p>
                  </div>
                  <Button size="sm" variant="outline" className="border-border/50 bg-transparent">
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>

                <div className="mb-4 h-2 rounded-full bg-background/50">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-accent to-primary transition-all"
                    style={{ width: `${path.progress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {path.completed} of {path.lessons} lessons completed
                  </span>
                  <span className="font-semibold text-foreground">{path.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats & Activity */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Recent Activity */}
            <div className="lg:col-span-2">
              <h2 className="mb-6 text-2xl font-bold">Recent Activity</h2>

              <div className="space-y-3">
                {RECENT_ACTIVITY.map((activity, idx) => {
                  const Icon = activity.icon
                  return (
                    <div 
                      key={idx} 
                      className="flex items-center gap-4 rounded-lg border border-border/50 bg-card/30 p-4 backdrop-blur"
                    >
                      <Icon className={`h-5 w-5 flex-shrink-0 ${activity.color}`} />
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{activity.title}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Statistics */}
            <div>
              <h2 className="mb-6 text-2xl font-bold">This Week</h2>

              <div className="space-y-4">
                <div className="rounded-lg border border-border/50 bg-card/50 p-4 backdrop-blur">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Time Spent</span>
                    <span className="font-mono font-semibold text-accent">12h 45m</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-background/50">
                    <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-accent to-primary" />
                  </div>
                </div>

                <div className="rounded-lg border border-border/50 bg-card/50 p-4 backdrop-blur">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Algorithms Learned</span>
                    <span className="font-mono font-semibold text-foreground">5</span>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div 
                        key={i}
                        className="flex-1 h-1 rounded-full bg-gradient-to-r from-accent to-primary"
                      />
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-border/50 bg-card/50 p-4 backdrop-blur">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Challenges Won</span>
                    <span className="font-mono font-semibold text-green-400">8</span>
                  </div>
                  <div className="text-xs text-muted-foreground">vs 6 last week</div>
                </div>

                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  View Full Stats
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
