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

export function DFSTreeAnimation() {
  const [currentStep, setCurrentStep] = useState(0)
  const [visited, setVisited] = useState<number[]>([])
  const { theme } = useTheme()

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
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
  const currentNode = nodes.find(n => n.id === activeNodeId)

  // Colors
  const isDark = theme === 'dark'
  const nodeColor = isDark ? "#1e293b" : "#ffffff" // Slate-800 : White
  const strokeColor = isDark ? "#475569" : "#cbd5e1" // Slate-600 : Slate-300
  const activeColor = "#3b82f6" // Blue-500
  const visitedColor = "#10b981" // Emerald-500
  const textColor = isDark ? "#ffffff" : "#0f172a"

  return (
    <div className="relative w-full h-full min-h-[300px] flex items-center justify-center bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 shadow-xl overflow-hidden p-4">
      <div className="absolute top-4 left-4 bg-background/80 px-3 py-1 rounded-full text-xs font-mono border border-border">
        DFS Traversal: {nodes.find(n => n.id === activeNodeId)?.label}
      </div>

      <svg className="w-full h-full" viewBox="0 0 100 80" preserveAspectRatio="xMidYMid meet">
        {/* Edges */}
        {edges.map((edge, idx) => {
          const from = nodes.find(n => n.id === edge.from)!
          const to = nodes.find(n => n.id === edge.to)!

          return (
            <motion.line
              key={`edge-${idx}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={strokeColor}
              strokeWidth="0.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: idx * 0.1 }}
            />
          )
        })}

        {/* Nodes */}
        {nodes.map((node) => {
            const isVisited = visited.includes(node.id)
            const isActive = node.id === activeNodeId

            return (
                <g key={node.id}>
                    <motion.circle
                        cx={node.x}
                        cy={node.y}
                        r="4"
                        fill={isActive ? activeColor : isVisited ? visitedColor : nodeColor}
                        stroke={isActive ? "#fff" : strokeColor}
                        strokeWidth={isActive ? "0.5" : "0.2"}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 10 }}
                    />
                    <text
                        x={node.x}
                        y={node.y}
                        dy="0.3em" // Center vertically
                        textAnchor="middle" // Center horizontally
                        fontSize="3"
                        fill={isActive ? "#fff" : textColor}
                        fontWeight="bold"
                        className="select-none pointer-events-none"
                    >
                        {node.label}
                    </text>
                     {/* Halo effect for active node */}
                     {isActive && (
                        <motion.circle
                            cx={node.x}
                            cy={node.y}
                            r="6"
                            fill="none"
                            stroke={activeColor}
                            strokeWidth="0.2"
                            initial={{ scale: 0.8, opacity: 1 }}
                            animate={{ scale: 1.5, opacity: 0 }}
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
