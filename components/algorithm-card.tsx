'use client'

import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Enhanced3DTiltCard } from '@/components/ui/enhanced-3d-tilt-card'

interface AlgorithmCardProps {
  id?: string
  slug?: string
  title: string
  category: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  description: string
  complexity: {
    time: string
    space: string
  }
}

const difficultyColor = {
  Easy: 'bg-green-500/20 text-green-400 border-green-500/30',
  Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Hard: 'bg-red-500/20 text-red-400 border-red-500/30',
}

export function AlgorithmCard({ 
  id,
  slug,
  title, 
  category, 
  difficulty, 
  description, 
  complexity 
}: AlgorithmCardProps) {
  const href = slug ? `/algorithms/${slug}` : '#'
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="h-full algorithm-card-parallax"
    >
      <Link href={href} className="h-full block">
        <Enhanced3DTiltCard className="group h-full overflow-hidden rounded-lg border border-border/50 bg-card/50 backdrop-blur transition-all hover:border-accent/50 hover:bg-card hover:shadow-lg cursor-pointer">
          <div className="p-6 h-full flex flex-col">
            <div className="mb-3 flex items-start justify-between">
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase text-muted-foreground">{category}</p>
                <h3 className="mt-1 text-lg font-semibold text-foreground group-hover:text-accent transition-colors">{title}</h3>
              </div>
              <Badge className={`ml-2 border ${difficultyColor[difficulty]}`} variant="outline">
                {difficulty}
              </Badge>
            </div>

            <p className="mb-4 text-sm text-muted-foreground flex-1">{description}</p>

            <div className="mb-4 grid grid-cols-2 gap-2 rounded-md bg-background/50 p-3">
              <div>
                <p className="text-xs text-muted-foreground">Time</p>
                <code className="text-xs font-mono text-accent">{complexity.time}</code>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Space</p>
                <code className="text-xs font-mono text-accent">{complexity.space}</code>
              </div>
            </div>

            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-between text-accent hover:bg-accent/10 hover:text-accent mt-auto"
              asChild
            >
              <span>
                Visualize
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
          </div>
        </Enhanced3DTiltCard>
      </Link>
    </motion.div>
  )
}
