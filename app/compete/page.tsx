'use client'

import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Trophy, Clock, Users, Zap, TrendingUp } from 'lucide-react'
import { useState } from 'react'

const LEADERBOARD_DATA = [
  { rank: 1, name: 'AlgoMaster', score: 15850, challenges: 42, winRate: '89%' },
  { rank: 2, name: 'CodeNinja', score: 15230, challenges: 41, winRate: '85%' },
  { rank: 3, name: 'DataWizard', score: 14950, challenges: 39, winRate: '82%' },
  { rank: 4, name: 'OptimalPath', score: 14120, challenges: 38, winRate: '78%' },
  { rank: 5, name: 'SortingStar', score: 13890, challenges: 36, winRate: '75%' },
  { rank: 6, name: 'GraphGuru', score: 13450, challenges: 35, winRate: '74%' },
  { rank: 7, name: 'SearchPro', score: 13120, challenges: 33, winRate: '71%' },
  { rank: 8, name: 'HeapHero', score: 12890, challenges: 32, winRate: '70%' },
]

const ACTIVE_CHALLENGES = [
  {
    id: 1,
    title: 'Quick Sort Challenge',
    category: 'Sorting',
    difficulty: 'Medium',
    participants: 342,
    timeLeft: '2h 34m',
    prize: '500 XP',
  },
  {
    id: 2,
    title: 'Graph Shortest Path',
    category: 'Graph',
    difficulty: 'Hard',
    participants: 128,
    timeLeft: '5h 12m',
    prize: '750 XP',
  },
  {
    id: 3,
    title: 'DP Optimization',
    category: 'Dynamic Programming',
    difficulty: 'Hard',
    participants: 95,
    timeLeft: '8h 47m',
    prize: '800 XP',
  },
]

export default function CompetePage() {
  const [selectedTab, setSelectedTab] = useState('active')

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Header Section */}
      <section className="border-b border-border/50 py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="mb-2 flex items-center gap-2 text-4xl font-bold tracking-tight">
              <Trophy className="h-8 w-8 text-accent" />
              Compete & Challenge
            </h1>
            <p className="text-lg text-muted-foreground">
              Test your skills, compete with others, and climb the leaderboard
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            <div className="rounded-lg border border-border/50 bg-card/50 p-4 backdrop-blur">
              <p className="text-xs font-semibold uppercase text-muted-foreground">Your Rank</p>
              <p className="mt-2 text-2xl font-bold text-foreground">#145</p>
              <p className="text-xs text-muted-foreground">Top 2%</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-card/50 p-4 backdrop-blur">
              <p className="text-xs font-semibold uppercase text-muted-foreground">Total Score</p>
              <p className="mt-2 text-2xl font-bold text-accent">8,945</p>
              <p className="text-xs text-muted-foreground">+150 this week</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-card/50 p-4 backdrop-blur">
              <p className="text-xs font-semibold uppercase text-muted-foreground">Challenges</p>
              <p className="mt-2 text-2xl font-bold text-foreground">24</p>
              <p className="text-xs text-muted-foreground">12 won</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-card/50 p-4 backdrop-blur">
              <p className="text-xs font-semibold uppercase text-muted-foreground">Win Rate</p>
              <p className="mt-2 text-2xl font-bold text-green-400">50%</p>
              <p className="text-xs text-muted-foreground">50 wins</p>
            </div>
          </div>
        </div>
      </section>

      {/* Active Challenges */}
      <section className="border-b border-border/50 py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-2xl font-bold">Active Challenges</h2>
            <p className="text-muted-foreground">Join challenges and compete with other learners</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ACTIVE_CHALLENGES.map((challenge) => (
              <div key={challenge.id} className="overflow-hidden rounded-lg border border-border/50 bg-card/50 backdrop-blur transition-all hover:border-accent/50 hover:bg-card">
                <div className="p-6">
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase text-muted-foreground">{challenge.category}</p>
                      <h3 className="mt-1 font-semibold text-foreground">{challenge.title}</h3>
                    </div>
                    <Badge 
                      className={`ml-2 border ${
                        challenge.difficulty === 'Hard'
                          ? 'bg-red-500/20 text-red-400 border-red-500/30'
                          : challenge.difficulty === 'Medium'
                          ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                          : 'bg-green-500/20 text-green-400 border-green-500/30'
                      }`}
                      variant="outline"
                    >
                      {challenge.difficulty}
                    </Badge>
                  </div>

                  <div className="mb-4 space-y-2 border-t border-border/50 border-b pt-3 pb-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-muted-foreground">
                        <Users className="h-4 w-4" />
                        Participants
                      </span>
                      <span className="font-semibold text-foreground">{challenge.participants}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        Time Left
                      </span>
                      <span className="font-semibold text-foreground">{challenge.timeLeft}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-muted-foreground">
                        <Zap className="h-4 w-4" />
                        Prize
                      </span>
                      <span className="font-semibold text-accent">{challenge.prize}</span>
                    </div>
                  </div>

                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    Join Challenge
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leaderboard */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="mb-2 text-2xl font-bold">Global Leaderboard</h2>
            <p className="text-muted-foreground">Top performers this month</p>
          </div>

          <div className="overflow-hidden rounded-lg border border-border/50 bg-card/50 backdrop-blur">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50 bg-background/50">
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-muted-foreground">Rank</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-muted-foreground">User</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-muted-foreground">Score</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-muted-foreground">Challenges</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-muted-foreground">Win Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {LEADERBOARD_DATA.map((user, idx) => (
                    <tr 
                      key={user.rank} 
                      className={`border-b border-border/50 transition-colors hover:bg-background/50 ${
                        idx === 0 ? 'bg-accent/5' : ''
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {user.rank <= 3 ? (
                            <Trophy className={`h-5 w-5 ${
                              user.rank === 1 ? 'text-yellow-500' : 
                              user.rank === 2 ? 'text-gray-400' : 
                              'text-orange-600'
                            }`} />
                          ) : (
                            <span className="font-semibold text-muted-foreground">{user.rank}</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-foreground">{user.name}</td>
                      <td className="px-6 py-4 text-right font-mono font-semibold text-accent">{user.score}</td>
                      <td className="px-6 py-4 text-right text-foreground">{user.challenges}</td>
                      <td className="px-6 py-4 text-right">
                        <span className="inline-flex items-center gap-1 rounded-full bg-green-500/10 px-2 py-1 text-sm font-semibold text-green-400">
                          <TrendingUp className="h-3 w-3" />
                          {user.winRate}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
