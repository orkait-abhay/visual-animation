'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import {
  BrainCircuit,
  CheckCircle2,
  Gauge,
  PlayCircle,
  Sparkles,
  Target,
} from 'lucide-react'

type StoryStep = {
  id: string
  step: string
  title: string
  subtitle: string
  description: string
  points: string[]
  gradient: string
  icon: LucideIcon
}

const storySteps: StoryStep[] = [
  {
    id: 'pick',
    step: '01',
    title: 'Pick the Right Algorithm',
    subtitle: 'Choose in seconds',
    description:
      'Start with a curated list and smart hints so first-time users know what to run immediately.',
    points: [
      'Filter by topic and difficulty',
      'See expected complexity up front',
      'Load sample input with one click',
    ],
    gradient:
      'radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.28), rgba(99, 102, 241, 0.16) 45%, rgba(15, 23, 42, 0.05) 100%)',
    icon: BrainCircuit,
  },
  {
    id: 'watch',
    step: '02',
    title: 'Watch Every Operation Live',
    subtitle: 'Visual-first execution',
    description:
      'The visualizer maps code to state changes so users understand what each line does in real time.',
    points: [
      'Step-by-step transitions with traces',
      'Color-coded state updates',
      'Code and visualization stay synchronized',
    ],
    gradient:
      'radial-gradient(circle at 78% 22%, rgba(56, 189, 248, 0.24), rgba(99, 102, 241, 0.22) 45%, rgba(217, 70, 239, 0.12) 100%)',
    icon: PlayCircle,
  },
  {
    id: 'master',
    step: '03',
    title: 'Practice and Lock It In',
    subtitle: 'Retention-focused feedback',
    description:
      'Finish with guided checks and performance insight so users leave with confidence, not guesswork.',
    points: [
      'Micro quizzes after each run',
      'Track speed and accuracy gains',
      'Save progress across sessions',
    ],
    gradient:
      'radial-gradient(circle at 50% 25%, rgba(34, 197, 94, 0.22), rgba(59, 130, 246, 0.18) 45%, rgba(168, 85, 247, 0.14) 100%)',
    icon: Target,
  },
]

const MORPH_EASE = [0.22, 1, 0.36, 1] as const
const AUTO_ADVANCE_MS = 4800

function SelectionVisual() {
  const options = ['Bubble Sort', 'Binary Search', 'Dijkstra']

  return (
    <div className="relative h-full">
      <motion.div
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-cyan-400/25 blur-3xl"
        animate={{ scale: [1, 1.14, 1], opacity: [0.35, 0.7, 0.35] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: MORPH_EASE }}
      />

      <div className="space-y-3">
        {options.map((option, index) => (
          <motion.div
            key={option}
            className="relative overflow-hidden rounded-xl border border-border/50 bg-background/70 px-4 py-3"
            animate={
              index === 1
                ? {
                    scale: [1, 1.02, 1],
                    borderColor: [
                      'rgba(148, 163, 184, 0.35)',
                      'rgba(34, 211, 238, 0.85)',
                      'rgba(148, 163, 184, 0.35)',
                    ],
                  }
                : { opacity: [0.78, 0.96, 0.78] }
            }
            transition={{
              duration: index === 1 ? 2.1 : 2.6,
              repeat: Infinity,
              delay: index * 0.15,
              ease: MORPH_EASE,
            }}
          >
            {index === 1 && (
              <motion.div
                className="absolute inset-y-0 left-0 w-1 rounded-r-full bg-cyan-300"
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: MORPH_EASE }}
              />
            )}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">{option}</span>
              <span className="text-xs text-muted-foreground">Ready</span>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="absolute -bottom-3 right-4 rounded-full border border-border/50 bg-background/80 px-3 py-1 text-xs text-cyan-300"
        animate={{ y: [0, -4, 0], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: MORPH_EASE }}
      >
        auto-select suggestion
      </motion.div>
    </div>
  )
}

function ExecutionVisual() {
  const bars = [38, 74, 52, 88, 66, 44, 78]

  return (
    <div className="relative h-full">
      <motion.div
        className="pointer-events-none absolute left-0 right-0 top-6 h-px bg-cyan-300/60"
        animate={{ y: [0, 152, 0], opacity: [0, 1, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: MORPH_EASE }}
      />

      <div className="flex h-[182px] items-end gap-2">
        {bars.map((height, index) => (
          <motion.div
            key={`${height}-${index}`}
            className="relative flex-1 overflow-hidden rounded-t-md bg-gradient-to-t from-cyan-500/60 via-indigo-500/70 to-fuchsia-500/80"
            initial={{ height: `${Math.max(16, height * 0.42)}%` }}
            animate={{
              height: [
                `${Math.max(16, height * 0.42)}%`,
                `${height}%`,
                `${Math.max(16, height * 0.58)}%`,
              ],
            }}
            transition={{
              duration: 1.9,
              repeat: Infinity,
              delay: index * 0.08,
              ease: MORPH_EASE,
            }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-transparent via-white/20 to-transparent"
              animate={{ y: ['100%', '-100%'] }}
              transition={{ duration: 1.6, repeat: Infinity, delay: index * 0.12, ease: 'linear' }}
            />
          </motion.div>
        ))}
      </div>

      <div className="mt-3 rounded-lg border border-border/50 bg-background/75 px-3 py-2 text-xs text-muted-foreground">
        Comparing indices and swapping when needed...
      </div>
    </div>
  )
}

function MasteryVisual() {
  const milestones = ['Accuracy +42%', 'Runtime -31%', 'Consistency streak x8']

  return (
    <div className="grid h-full grid-cols-[130px_1fr] gap-4">
      <div className="relative flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="h-28 w-28">
          <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(148, 163, 184, 0.3)" strokeWidth="8" />
          <motion.circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="url(#mastery-gradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="264"
            animate={{ strokeDashoffset: [210, 28, 74], rotate: [0, 120, 360] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: MORPH_EASE }}
            style={{ transformOrigin: '50% 50%' }}
          />
          <defs>
            <linearGradient id="mastery-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(34, 197, 94, 0.9)" />
              <stop offset="100%" stopColor="rgba(59, 130, 246, 0.9)" />
            </linearGradient>
          </defs>
        </svg>
        <motion.div
          className="absolute text-center"
          animate={{ scale: [1, 1.06, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 2, repeat: Infinity, ease: MORPH_EASE }}
        >
          <div className="text-lg font-bold text-foreground">87%</div>
          <div className="text-[10px] uppercase tracking-wide text-muted-foreground">mastery</div>
        </motion.div>
      </div>

      <div className="space-y-2 py-1">
        {milestones.map((milestone, index) => (
          <motion.div
            key={milestone}
            className="flex items-center gap-2 rounded-lg border border-border/50 bg-background/75 px-3 py-2"
            animate={{
              x: [0, index === 1 ? 4 : 2, 0],
              borderColor: [
                'rgba(148, 163, 184, 0.25)',
                'rgba(99, 102, 241, 0.55)',
                'rgba(148, 163, 184, 0.25)',
              ],
            }}
            transition={{ duration: 2.2, repeat: Infinity, delay: index * 0.22, ease: MORPH_EASE }}
          >
            <motion.div
              animate={{ scale: [1, 1.12, 1], opacity: [0.72, 1, 0.72] }}
              transition={{ duration: 1.6, repeat: Infinity, delay: index * 0.15, ease: MORPH_EASE }}
              className="text-emerald-400"
            >
              <CheckCircle2 className="h-4 w-4" />
            </motion.div>
            <span className="text-xs text-foreground">{milestone}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function StoryVisualization({ stepIndex }: { stepIndex: number }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={stepIndex}
        className="relative h-[250px] overflow-hidden rounded-2xl border border-border/60 bg-background/80 p-4"
        initial={{ opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
        transition={{ duration: 0.5, ease: MORPH_EASE }}
      >
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: MORPH_EASE }}
        />
        {stepIndex === 0 && <SelectionVisual />}
        {stepIndex === 1 && <ExecutionVisual />}
        {stepIndex === 2 && <MasteryVisual />}
      </motion.div>
    </AnimatePresence>
  )
}

export function HowItWorksSection() {
  const shouldReduceMotion = useReducedMotion()
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    if (shouldReduceMotion) return

    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % storySteps.length)
    }, AUTO_ADVANCE_MS)

    return () => clearInterval(timer)
  }, [shouldReduceMotion])

  const currentStep = storySteps[activeStep]
  const progressPercent = (activeStep / (storySteps.length - 1)) * 100
  const progressDotPercent = 10 + progressPercent * 0.8

  return (
    <div className="w-full py-12">
      <motion.div
        className="mb-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold md:text-5xl">How It Works in 30 Seconds</h2>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground md:text-xl">
          A fast 3-step story for first-time users, with code, visuals, and feedback stitched into one flow.
        </p>
      </motion.div>

      <LayoutGroup id="how-it-works-story">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-background/60 p-4 shadow-xl backdrop-blur md:p-8">
          <motion.div
            className="pointer-events-none absolute -left-16 -top-20 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl"
            animate={{ x: [0, 14, 0], y: [0, 20, 0], scale: [1, 1.12, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: MORPH_EASE }}
          />
          <motion.div
            className="pointer-events-none absolute -bottom-20 -right-16 h-48 w-48 rounded-full bg-cyan-400/20 blur-3xl"
            animate={{ x: [0, -16, 0], y: [0, -20, 0], scale: [1, 1.12, 1] }}
            transition={{ duration: 6.8, repeat: Infinity, ease: MORPH_EASE }}
          />

          <div className="relative z-10">
            <div className="relative mb-6">
              <div className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] overflow-hidden rounded-full bg-border/50 md:block">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400"
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.7, ease: MORPH_EASE }}
                />
              </div>
              <motion.div
                className="absolute top-8 hidden -translate-y-1/2 md:block"
                animate={{ left: `${progressDotPercent}%` }}
                transition={{ duration: 0.7, ease: MORPH_EASE }}
              >
                <motion.div
                  className="h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.8)]"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: MORPH_EASE }}
                />
              </motion.div>

              <div className="flex gap-3 overflow-x-auto pb-1 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:pb-0">
                {storySteps.map((step, index) => {
                  const Icon = step.icon
                  const isActive = index === activeStep

                  return (
                    <button
                      key={step.id}
                      type="button"
                      className="min-w-[240px] text-left md:min-w-0"
                      onClick={() => setActiveStep(index)}
                      onMouseEnter={() => setActiveStep(index)}
                    >
                      <motion.div
                        layout
                        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                        className={`relative h-full overflow-hidden rounded-2xl border px-4 py-4 ${
                          isActive
                            ? 'border-primary/55 bg-background/95 shadow-[0_10px_35px_rgba(59,130,246,0.18)]'
                            : 'border-border/50 bg-background/70 hover:bg-background/80'
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="story-active-shell"
                            className="pointer-events-none absolute inset-0 rounded-2xl border border-cyan-300/40"
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                          />
                        )}
                        <div className="relative z-10 flex items-start gap-3">
                          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border/50 bg-background/80">
                            {isActive && (
                              <motion.div
                                layoutId="story-active-icon-aura"
                                className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-400/30 via-indigo-500/30 to-fuchsia-500/25"
                                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                              />
                            )}
                            <Icon className={`relative z-10 h-5 w-5 ${isActive ? 'text-cyan-300' : 'text-muted-foreground'}`} />
                          </div>

                          <div className="min-w-0">
                            <div className="text-xs font-semibold tracking-wider text-muted-foreground">
                              STEP {step.step}
                            </div>
                            <h3 className="mt-1 text-base font-semibold leading-tight text-foreground">
                              {step.title}
                            </h3>
                          </div>
                        </div>
                      </motion.div>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
              <motion.div
                layout
                className="relative overflow-hidden rounded-2xl border border-border/60 bg-background/80 p-6"
                transition={{ type: 'spring', stiffness: 220, damping: 30 }}
              >
                <motion.div
                  className="pointer-events-none absolute inset-0 opacity-80"
                  animate={{ background: currentStep.gradient }}
                  transition={{ duration: 0.9, ease: MORPH_EASE }}
                />
                <motion.div
                  className="pointer-events-none absolute -right-12 top-6 h-36 w-36 rounded-full bg-white/10 blur-3xl"
                  animate={{ x: [0, -18, 0], y: [0, 12, 0], scale: [1, 1.08, 1] }}
                  transition={{ duration: 5.6, repeat: Infinity, ease: MORPH_EASE }}
                />

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentStep.id}
                    className="relative z-10"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.45, ease: MORPH_EASE }}
                  >
                    <div className="inline-flex items-center gap-2 rounded-full border border-border/55 bg-background/70 px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground">
                      <Gauge className="h-3.5 w-3.5" />
                      {currentStep.subtitle}
                    </div>
                    <h3 className="mt-4 text-3xl font-bold leading-tight text-foreground">
                      {currentStep.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                      {currentStep.description}
                    </p>

                    <div className="mt-6 grid gap-2 sm:grid-cols-2">
                      {currentStep.points.map((point, index) => (
                        <motion.div
                          key={`${currentStep.id}-${point}`}
                          className="flex items-start gap-2 rounded-lg border border-border/55 bg-background/70 px-3 py-2"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.35, delay: index * 0.08, ease: MORPH_EASE }}
                        >
                          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                          <span className="text-sm text-foreground">{point}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              <StoryVisualization stepIndex={activeStep} />
            </div>
          </div>
        </div>
      </LayoutGroup>
    </div>
  )
}
