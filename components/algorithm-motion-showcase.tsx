'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Sparkles } from 'lucide-react'

interface AnimationScene {
  title: string
  description: string
  type: 'sort' | 'search' | 'tree' | 'graph'
}

const scenes: AnimationScene[] = [
  {
    title: 'Bubble Sort',
    description: 'Comparing and swapping adjacent elements',
    type: 'sort'
  },
  {
    title: 'Binary Search',
    description: 'Dividing search space in half',
    type: 'search'
  },
  {
    title: 'Tree Traversal',
    description: 'Exploring nodes level by level',
    type: 'tree'
  },
  {
    title: 'Graph Pathfinding',
    description: 'Finding shortest path between nodes',
    type: 'graph'
  }
]

// Bubble Sort Animation
function BubbleSortAnimation() {
  const [array, setArray] = useState([64, 34, 25, 12, 22, 11, 90])
  const [comparing, setComparing] = useState<number[]>([])
  const [sorted, setSorted] = useState<number[]>([])

  useEffect(() => {
    let step = 0
    const arr = [...array]
    const sortedIndices: number[] = []

    const animate = () => {
      const n = arr.length
      let i = Math.floor(step / (n - 1))
      let j = step % (n - 1)

      if (i >= n - 1) {
        setSorted(Array.from({ length: n }, (_, k) => k))
        setTimeout(() => {
          step = 0
          setArray([64, 34, 25, 12, 22, 11, 90])
          setSorted([])
          setComparing([])
        }, 2000)
        return
      }

      setComparing([j, j + 1])

      setTimeout(() => {
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
          setArray([...arr])
        }

        if (j === n - i - 2) {
          sortedIndices.push(n - i - 1)
          setSorted([...sortedIndices])
        }

        step++
        animate()
      }, 800)
    }

    const timer = setTimeout(animate, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="flex items-end justify-center gap-2 h-64">
      {array.map((value, index) => {
        const isComparing = comparing.includes(index)
        const isSorted = sorted.includes(index)
        const height = (value / 90) * 100

        return (
          <div key={index} className="flex flex-col items-center gap-2 flex-1 max-w-12">
            <motion.div
              animate={{ opacity: isComparing ? 1 : 0.6 }}
              className="text-xs font-mono font-bold text-foreground"
            >
              {value}
            </motion.div>

            <motion.div
              className={`w-full rounded-t relative ${
                isSorted
                  ? 'bg-gradient-to-t from-green-600 to-green-400'
                  : isComparing
                  ? 'bg-gradient-to-t from-yellow-600 to-yellow-400'
                  : 'bg-gradient-to-t from-blue-600 to-blue-400'
              }`}
              animate={{
                height: `${height}%`,
                scale: isComparing ? 1.1 : 1,
              }}
              transition={{
                height: { type: 'spring', stiffness: 300, damping: 30 },
                scale: { type: 'spring', stiffness: 400, damping: 20 },
              }}
            >
              {isComparing && (
                <motion.div
                  className="absolute inset-0 rounded-t bg-white/40"
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 0.6, repeat: Infinity }}
                />
              )}
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}

// Binary Search Animation
function BinarySearchAnimation() {
  const array = [11, 12, 22, 25, 34, 64, 90]
  const target = 25
  const [left, setLeft] = useState(0)
  const [right, setRight] = useState(6)
  const [mid, setMid] = useState(3)
  const [found, setFound] = useState(false)

  useEffect(() => {
    let l = 0
    let r = array.length - 1
    let step = 0

    const animate = () => {
      if (l > r || found) {
        setTimeout(() => {
          setLeft(0)
          setRight(6)
          setMid(3)
          setFound(false)
        }, 2000)
        return
      }

      const m = Math.floor((l + r) / 2)
      setMid(m)
      setLeft(l)
      setRight(r)

      setTimeout(() => {
        if (array[m] === target) {
          setFound(true)
        } else if (array[m] < target) {
          l = m + 1
        } else {
          r = m - 1
        }
        step++
        animate()
      }, 1200)
    }

    const timer = setTimeout(animate, 500)
    return () => clearTimeout(timer)
  }, [found])

  return (
    <div className="flex flex-col items-center justify-center h-64 gap-8">
      <div className="flex items-center gap-2">
        <Badge className="bg-accent/20 text-accent border-accent/30">
          Target: {target}
        </Badge>
      </div>

      <div className="flex items-center gap-2">
        {array.map((value, index) => {
          const isInRange = index >= left && index <= right
          const isMid = index === mid
          const isFound = found && index === mid

          return (
            <motion.div
              key={index}
              className={`w-16 h-16 rounded-lg flex items-center justify-center font-mono font-bold text-lg relative ${
                isFound
                  ? 'bg-gradient-to-br from-green-600 to-green-400 text-white'
                  : isMid
                  ? 'bg-gradient-to-br from-yellow-600 to-yellow-400 text-white'
                  : isInRange
                  ? 'bg-gradient-to-br from-blue-600 to-blue-400 text-white'
                  : 'bg-secondary text-muted-foreground'
              }`}
              animate={{
                scale: isMid ? 1.15 : isInRange ? 1.05 : 0.95,
                y: isMid ? -10 : 0,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {value}
              {isMid && !isFound && (
                <motion.div
                  className="absolute inset-0 rounded-lg border-2 border-white"
                  animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
              {isFound && (
                <motion.div
                  className="absolute -top-2 -right-2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: 360 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <Sparkles className="h-5 w-5 text-yellow-300" />
                </motion.div>
              )}
            </motion.div>
          )
        })}
      </div>

      <div className="flex gap-8 text-sm font-mono">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-muted-foreground">Search Range</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="text-muted-foreground">Middle</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-muted-foreground">Found</span>
        </div>
      </div>
    </div>
  )
}

// Tree Traversal Animation
function TreeTraversalAnimation() {
  const nodes = [
    { id: 1, x: 50, y: 10, label: '1' },
    { id: 2, x: 25, y: 35, label: '2' },
    { id: 3, x: 75, y: 35, label: '3' },
    { id: 4, x: 12, y: 60, label: '4' },
    { id: 5, x: 38, y: 60, label: '5' },
    { id: 6, x: 62, y: 60, label: '6' },
    { id: 7, x: 88, y: 60, label: '7' },
  ]

  const edges = [
    { from: 1, to: 2 },
    { from: 1, to: 3 },
    { from: 2, to: 4 },
    { from: 2, to: 5 },
    { from: 3, to: 6 },
    { from: 3, to: 7 },
  ]

  const traversalOrder = [1, 2, 3, 4, 5, 6, 7] // BFS order
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visited, setVisited] = useState<number[]>([])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % (traversalOrder.length + 2)
        if (next === 0) {
          setVisited([])
          return 0
        }
        if (next <= traversalOrder.length) {
          setVisited((v) => [...v, traversalOrder[next - 1]])
        }
        return next
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const activeNode = currentIndex > 0 && currentIndex <= traversalOrder.length 
    ? traversalOrder[currentIndex - 1] 
    : null

  return (
    <div className="flex items-center justify-center h-64">
      <svg className="w-full h-full max-w-md" viewBox="0 0 100 70" preserveAspectRatio="xMidYMid meet">
        <defs>
          <filter id="glow-tree">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Edges */}
        {edges.map((edge, idx) => {
          const from = nodes.find((n) => n.id === edge.from)!
          const to = nodes.find((n) => n.id === edge.to)!
          const isActive =
            visited.includes(edge.from) && visited.includes(edge.to)

          return (
            <motion.line
              key={idx}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={isActive ? '#3b82f6' : '#64748b'}
              strokeWidth={isActive ? '0.8' : '0.4'}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1, opacity: isActive ? 1 : 0.3 }}
              transition={{ duration: 0.5 }}
            />
          )
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const isVisited = visited.includes(node.id)
          const isActive = activeNode === node.id

          return (
            <g key={node.id}>
              <motion.circle
                cx={node.x}
                cy={node.y}
                r="5"
                fill={
                  isActive
                    ? '#eab308'
                    : isVisited
                    ? '#3b82f6'
                    : '#1e293b'
                }
                stroke={isActive ? '#fff' : '#64748b'}
                strokeWidth="0.5"
                initial={{ scale: 0 }}
                animate={{ scale: isActive ? 1.3 : 1 }}
                transition={{ type: 'spring', stiffness: 300 }}
                filter={isActive ? 'url(#glow-tree)' : undefined}
              />
              <text
                x={node.x}
                y={node.y}
                dy="0.35em"
                textAnchor="middle"
                fontSize="4"
                fill={isActive || isVisited ? '#fff' : '#94a3b8'}
                fontWeight="bold"
                className="select-none"
              >
                {node.label}
              </text>
              {isActive && (
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="7"
                  fill="none"
                  stroke="#eab308"
                  strokeWidth="0.5"
                  initial={{ scale: 0.8, opacity: 1 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

// Graph Pathfinding Animation
function GraphPathfindingAnimation() {
  const nodes = [
    { id: 'A', x: 15, y: 30 },
    { id: 'B', x: 35, y: 15 },
    { id: 'C', x: 35, y: 45 },
    { id: 'D', x: 55, y: 30 },
    { id: 'E', x: 75, y: 15 },
    { id: 'F', x: 75, y: 45 },
  ]

  const edges = [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'D' },
    { from: 'C', to: 'D' },
    { from: 'D', to: 'E' },
    { from: 'D', to: 'F' },
  ]

  const path = ['A', 'B', 'D', 'E']
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % (path.length + 2))
    }, 1200)

    return () => clearInterval(interval)
  }, [])

  const visitedNodes = path.slice(0, currentStep)
  const activeNode = currentStep > 0 && currentStep <= path.length ? path[currentStep - 1] : null

  return (
    <div className="flex items-center justify-center h-64">
      <svg className="w-full h-full max-w-lg" viewBox="0 0 100 60" preserveAspectRatio="xMidYMid meet">
        <defs>
          <filter id="glow-graph">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Edges */}
        {edges.map((edge, idx) => {
          const from = nodes.find((n) => n.id === edge.from)!
          const to = nodes.find((n) => n.id === edge.to)!
          const isInPath =
            visitedNodes.includes(edge.from) && visitedNodes.includes(edge.to) &&
            Math.abs(visitedNodes.indexOf(edge.from) - visitedNodes.indexOf(edge.to)) === 1

          return (
            <motion.line
              key={idx}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={isInPath ? '#10b981' : '#64748b'}
              strokeWidth={isInPath ? '1' : '0.5'}
              initial={{ opacity: 0.3 }}
              animate={{ opacity: isInPath ? 1 : 0.3 }}
              transition={{ duration: 0.5 }}
              filter={isInPath ? 'url(#glow-graph)' : undefined}
            />
          )
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const isVisited = visitedNodes.includes(node.id)
          const isActive = activeNode === node.id
          const isStart = node.id === 'A'
          const isEnd = node.id === 'E'

          return (
            <g key={node.id}>
              <motion.circle
                cx={node.x}
                cy={node.y}
                r="6"
                fill={
                  isActive
                    ? '#eab308'
                    : isVisited
                    ? '#10b981'
                    : isStart || isEnd
                    ? '#3b82f6'
                    : '#1e293b'
                }
                stroke="#fff"
                strokeWidth="0.8"
                initial={{ scale: 0 }}
                animate={{ scale: isActive ? 1.2 : 1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              />
              <text
                x={node.x}
                y={node.y}
                dy="0.35em"
                textAnchor="middle"
                fontSize="5"
                fill="#fff"
                fontWeight="bold"
                className="select-none"
              >
                {node.id}
              </text>
              {isActive && (
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="8"
                  fill="none"
                  stroke="#eab308"
                  strokeWidth="0.8"
                  initial={{ scale: 0.8, opacity: 1 }}
                  animate={{ scale: 1.8, opacity: 0 }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export function AlgorithmMotionShowcase() {
  const [currentScene, setCurrentScene] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScene((prev) => (prev + 1) % scenes.length)
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  const scene = scenes[currentScene]

  return (
    <div className="w-full">
      {/* Header */}
      <motion.div
        className="mb-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Badge className="mb-4 bg-accent/10 text-accent border-accent/30">
          <Sparkles className="h-3 w-3 mr-1" />
          Live Algorithm Visualization
        </Badge>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          See Algorithms in Action
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Watch data structures and algorithms come to life with beautiful, 
          real-time animations that make complex concepts crystal clear.
        </p>
      </motion.div>

      {/* Main Visualization */}
      <motion.div
        className="rounded-2xl border border-border/50 bg-gradient-to-br from-card/80 via-card/50 to-card/80 backdrop-blur-xl overflow-hidden shadow-2xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {/* Scene Header */}
        <div className="bg-background/80 border-b border-border/50 px-6 py-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScene}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-xl font-bold text-foreground mb-1">
                {scene.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {scene.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Animation Container */}
        <div className="p-8 min-h-[400px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScene}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              {scene.type === 'sort' && <BubbleSortAnimation />}
              {scene.type === 'search' && <BinarySearchAnimation />}
              {scene.type === 'tree' && <TreeTraversalAnimation />}
              {scene.type === 'graph' && <GraphPathfindingAnimation />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Scene Indicators */}
        <div className="bg-background/50 border-t border-border/50 px-6 py-4 flex items-center justify-center gap-2">
          {scenes.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentScene(index)}
              className="group relative"
            >
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentScene
                    ? 'w-8 bg-accent'
                    : 'w-2 bg-muted-foreground/30 group-hover:bg-muted-foreground/50'
                }`}
              />
            </button>
          ))}
        </div>
      </motion.div>

      {/* Feature Pills */}
      <motion.div
        className="mt-8 flex flex-wrap items-center justify-center gap-3"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        {['Real-time Updates', 'Smooth Animations', 'Interactive Learning', 'Visual Clarity'].map(
          (feature, index) => (
            <Badge
              key={index}
              variant="outline"
              className="px-4 py-2 text-sm border-border/50 bg-card/50 backdrop-blur"
            >
              {feature}
            </Badge>
          )
        )}
      </motion.div>
    </div>
  )
}
