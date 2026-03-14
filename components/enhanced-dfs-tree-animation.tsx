"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"

// Tree Structure
const nodes = [
  { id: 1, x: 50, y: 10, label: "A" },
  { id: 2, x: 25, y: 35, label: "B" },
  { id: 3, x: 75, y: 35, label: "C" },
  { id: 4, x: 12, y: 65, label: "D" },
  { id: 5, x: 38, y: 65, label: "E" },
  { id: 6, x: 62, y: 65, label: "F" },
  { id: 7, x: 88, y: 65, label: "G" },
]

const edges = [
  { from: 1, to: 2 },
  { from: 1, to: 3 },
  { from: 2, to: 4 },
  { from: 2, to: 5 },
  { from: 3, to: 6 },
  { from: 3, to: 7 },
]

// DFS Traversal Path (visiting and backtracking)
const traversalPath = [
  1, // Start A
  2, // Visit B
  4, // Visit D
  2, // Back to B
  5, // Visit E
  2, // Back to B
  1, // Back to A
  3, // Visit C
  6, // Visit F
  3, // Back to C
  7, // Visit G
  3, // Back to C
  1  // Back to Start
]

export function EnhancedDFSTreeAnimation() {
  const [currentStep, setCurrentStep] = useState(0)
  const [visited, setVisited] = useState<number[]>([])
  const [previousNode, setPreviousNode] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)
  const { theme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        setPreviousNode(traversalPath[prev])
        const next = (prev + 1) % traversalPath.length
        if (next === 0) {
          setVisited([]) // Reset visited on loop
        }
        return next
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const nodeId = traversalPath[currentStep]
    if (!visited.includes(nodeId)) {
      setVisited(prev => [...prev, nodeId])
    }
  }, [currentStep, visited])

  const activeNodeId = traversalPath[currentStep]

  // Find active edge
  const getActivePath = () => {
    if (previousNode === null) return null
    return edges.find(
      e => (e.from === previousNode && e.to === activeNodeId) ||
           (e.from === activeNodeId && e.to === previousNode)
    )
  }

  const activePath = getActivePath()

  // Colors - use consistent colors to avoid hydration mismatch
  const nodeColor = "#1e293b"
  const strokeColor = "#475569"
  const activeColor = "#3b82f6"
  const visitedColor = "#10b981"
  const textColor = "#ffffff"
  const pathColor = "#f59e0b" // Amber for active path

  // Don't render until mounted to avoid hydration issues
  if (!mounted) {
    return (
      <div className="relative w-full h-full min-h-[300px] flex items-center justify-center bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 shadow-xl overflow-hidden p-4">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-full min-h-[300px] flex items-center justify-center bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 shadow-xl overflow-hidden p-4">
      <div className="absolute top-4 left-4 bg-background/80 px-3 py-1 rounded-full text-xs font-mono border border-border">
        DFS Traversal: {nodes.find(n => n.id === activeNodeId)?.label}
      </div>

      <svg className="w-full h-full" viewBox="0 0 100 80" preserveAspectRatio="xMidYMid meet">
        {/* SVG Filters */}
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="strong-glow">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Edges */}
        {edges.map((edge, idx) => {
          const from = nodes.find(n => n.id === edge.from)!
          const to = nodes.find(n => n.id === edge.to)!
          const isActive = activePath?.from === edge.from && activePath?.to === edge.to

          return (
            <g key={`edge-${idx}`}>
              {/* Base edge */}
              <motion.line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={strokeColor}
                strokeWidth="0.5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: idx * 0.1 }}
              />

              {/* Active glowing trail */}
              {isActive && (
                <>
                  <motion.line
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={pathColor}
                    strokeWidth="1.5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    filter="url(#strong-glow)"
                  />
                  {/* Animated particle along path */}
                  <motion.circle
                    cx={from.x}
                    cy={from.y}
                    r="1"
                    fill={pathColor}
                    initial={{ opacity: 0 }}
                    animate={{
                      cx: [from.x, to.x],
                      cy: [from.y, to.y],
                      opacity: [0, 1, 1, 0],
                    }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    filter="url(#glow)"
                  />
                </>
              )}
            </g>
          )
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const isVisited = visited.includes(node.id)
          const isActive = node.id === activeNodeId

          return (
            <g key={node.id}>
              {/* Node shadow */}
              <motion.circle
                cx={node.x}
                cy={node.y + 0.5}
                r="4"
                fill="rgba(0,0,0,0.2)"
                initial={{ scale: 0 }}
                animate={{ scale: isActive ? 1.1 : 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
              />

              {/* Main node */}
              <motion.circle
                cx={node.x}
                cy={node.y}
                r="4"
                fill={isActive ? activeColor : isVisited ? visitedColor : nodeColor}
                stroke={isActive ? "#fff" : strokeColor}
                strokeWidth={isActive ? "0.5" : "0.2"}
                initial={{ scale: 0 }}
                animate={{ scale: isActive ? 1.15 : 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
                filter={isActive ? "url(#glow)" : undefined}
              />

              {/* Node label */}
              <text
                x={node.x}
                y={node.y}
                dy="0.3em"
                textAnchor="middle"
                fontSize="3"
                fill={isActive ? "#fff" : textColor}
                fontWeight="bold"
                className="select-none pointer-events-none"
              >
                {node.label}
              </text>

              {/* Halo effect for active node */}
              {isActive && (
                <>
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="6"
                    fill="none"
                    stroke={activeColor}
                    strokeWidth="0.3"
                    initial={{ scale: 0.8, opacity: 1 }}
                    animate={{ scale: 1.8, opacity: 0 }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="6"
                    fill="none"
                    stroke={activeColor}
                    strokeWidth="0.2"
                    initial={{ scale: 0.8, opacity: 1 }}
                    animate={{ scale: 2.2, opacity: 0 }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                  />
                </>
              )}

              {/* Visited checkmark */}
              {isVisited && !isActive && (
                <motion.text
                  x={node.x + 5}
                  y={node.y - 4}
                  fontSize="2.5"
                  fill={visitedColor}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  ✓
                </motion.text>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
