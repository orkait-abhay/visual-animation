'use client'

import { type LucideIcon } from 'lucide-react'
import { motion } from 'framer-motion'
import { Enhanced3DTiltCard } from '@/components/ui/enhanced-3d-tilt-card'

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  badge?: string
}

export function FeatureCard({ icon: Icon, title, description, badge }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="feature-card-parallax"
    >
      <Enhanced3DTiltCard className="group h-full relative overflow-hidden rounded-lg border border-border/50 bg-card/50 p-6 backdrop-blur transition-all hover:border-accent/50 hover:bg-card">
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-accent/5 blur-2xl" />
        </div>

        <div className="relative space-y-3">
          <div className="flex items-start justify-between">
            <motion.div
              className="rounded-lg bg-gradient-to-br from-accent/20 to-primary/20 p-3"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Icon className="h-6 w-6 text-accent" />
            </motion.div>
            {badge && (
              <span className="inline-flex rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">
                {badge}
              </span>
            )}
          </div>

          <div>
            <h3 className="font-semibold text-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
      </Enhanced3DTiltCard>
    </motion.div>
  )
}
