'use client'

import { Button } from '@/components/ui/button'
import { Play } from 'lucide-react'
import { motion } from 'framer-motion'
import { MagneticButton } from '@/components/ui/magnetic-button'
import { AnimatedCounter } from '@/components/ui/animated-counter'
import { TypewriterText } from '@/components/ui/typewriter-text'
import { ParticleBackground } from '@/components/ui/particle-background'
import { EnhancedDFSTreeAnimation } from '@/components/enhanced-dfs-tree-animation'
import { AnimatedHeading } from '@/components/ui/animated-heading'
import { MagneticCursor } from '@/components/ui/magnetic-cursor'

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  const blobVariants = {
    animate: {
      scale: [1, 1.1, 0.9, 1],
      x: [0, 30, -20, 0],
      y: [0, -40, 20, 0],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  const blobVariants2 = {
    animate: {
      scale: [1, 1.2, 0.8, 1],
      x: [0, -30, 20, 0],
      y: [0, 40, -20, 0],
      transition: {
        duration: 10,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  return (
    <section className="hero-section relative overflow-hidden border-b border-border/50 py-20 md:py-32">
      <ParticleBackground />

      <div className="pointer-events-none absolute inset-0 opacity-20">
        <motion.div
          variants={blobVariants}
          animate="animate"
          className="hero-blob-1 absolute left-1/3 top-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
        />
        <motion.div
          variants={blobVariants2}
          animate="animate"
          className="hero-blob-2 absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
        />
      </div>

      <div className="container relative mx-auto px-4 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-left"
          >
            <AnimatedHeading className="text-balance mb-6 text-4xl font-bold tracking-tight md:text-6xl">
              Master Algorithms Through Visual Learning
            </AnimatedHeading>

            <motion.p variants={itemVariants} className="text-balance mb-8 text-lg text-muted-foreground max-w-xl">
              Step through code execution, visualize data structures in real-time, and understand complex algorithms with interactive animations. Learn DSA the right way.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
              <MagneticCursor strength={0.2}>
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Start Learning
                </Button>
              </MagneticCursor>
              <MagneticCursor strength={0.15}>
                <Button size="lg" variant="outline" className="border-border/50 text-foreground hover:bg-secondary hover:text-foreground bg-transparent">
                  <Play className="mr-2 h-4 w-4" />
                  Watch Demo
                </Button>
              </MagneticCursor>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-12 grid grid-cols-3 gap-6 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 max-w-2xl">
              <div className="flex flex-col gap-1">
                <div className="text-2xl font-bold text-accent">
                  <AnimatedCounter value={50} suffix="+" />
                </div>
                <div className="text-xs text-muted-foreground">Algorithms</div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="text-2xl font-bold text-accent">
                  <AnimatedCounter value={1} suffix="M+" />
                </div>
                <div className="text-xs text-muted-foreground">Learners</div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="text-2xl font-bold text-accent">
                  <AnimatedCounter value={95} suffix="%" />
                </div>
                <div className="text-xs text-muted-foreground">Success Rate</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Animation Box */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full aspect-square max-h-[500px] lg:h-auto"
          >
            <MagneticCursor strength={0.1}>
              <div className="w-full h-full rounded-2xl border border-border/50 bg-background/30 backdrop-blur-md shadow-2xl p-2 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                <EnhancedDFSTreeAnimation />
              </div>
            </MagneticCursor>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
