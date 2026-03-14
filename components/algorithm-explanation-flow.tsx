'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import ReactFlow, {
  Node,
  Edge,
  Background,
  Handle,
  Position,
  useNodesState,
  useEdgesState,
  MarkerType,
} from 'reactflow'
import 'reactflow/dist/style.css'

const codeText = `function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}`

const TYPE_SPEED_MS = 1
const LOOP_RESTART_DELAY_MS = 1400

// Custom node component with golden shine effect
function ExplanationNode({ data }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className={`relative rounded-lg border ${data.color} p-6 backdrop-blur shadow-xl w-[400px] overflow-hidden`}
      style={{ background: data.bgGradient }}
    >
      <Handle
        type="target"
        position={Position.Left}
        style={{ width: 8, height: 8, opacity: 0, border: 'none', background: 'transparent' }}
      />
      <Handle
        type="source"
        position={Position.Right}
        style={{ width: 8, height: 8, opacity: 0, border: 'none', background: 'transparent' }}
      />

      {/* Golden shine border effect */}
      <motion.div
        className="absolute inset-0 rounded-lg"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.5), transparent)',
        }}
        animate={{
          x: ['-200%', '200%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
          repeatDelay: 2,
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-lg font-bold mb-3 text-foreground leading-tight">
          {data.question}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {data.answer}
        </p>
      </div>

      {/* Corner glow */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-400/20 blur-2xl rounded-full" />
      <div className="absolute bottom-0 left-0 w-20 h-20 bg-orange-400/20 blur-2xl rounded-full" />
    </motion.div>
  )
}

// Custom code block node
function CodeBlockNode({ data }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      <Handle
        type="target"
        position={Position.Left}
        style={{ width: 8, height: 8, opacity: 0, border: 'none', background: 'transparent' }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        style={{ width: 8, height: 8, opacity: 0, border: 'none', background: 'transparent' }}
      />

      <div className="rounded-lg border border-accent/50 bg-[#1e1e1e] overflow-hidden shadow-xl w-[500px]">
        {/* Golden shine effect */}
        <motion.div
          className="absolute inset-0 rounded-lg pointer-events-none z-10"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.4), transparent)',
          }}
          animate={{
            x: ['-200%', '200%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear',
            repeatDelay: 2,
          }}
        />

        <div className="bg-background/80 border-b border-border/50 px-4 py-3 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-sm font-mono text-muted-foreground ml-2">
            bubbleSort.js
          </span>
        </div>

        <div className="p-4 font-mono text-sm min-h-[400px]">
          <pre className="text-gray-200 whitespace-pre-wrap leading-relaxed">
            {data.code}
            {!data.complete && (
              <motion.span
                className="inline-block w-2 h-5 bg-accent ml-1 align-middle"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            )}
          </pre>
        </div>
      </div>
    </motion.div>
  )
}

const nodeTypes = {
  explanation: ExplanationNode,
  codeBlock: CodeBlockNode,
}

export function AlgorithmExplanationFlow() {
  const [displayedCode, setDisplayedCode] = useState('')
  const [typingComplete, setTypingComplete] = useState(false)
  const [visibleNodes, setVisibleNodes] = useState<string[]>(['code'])

  // Initial nodes setup - moved outside to prevent recreation
  const initialNodes: Node[] = [
    {
      id: 'code',
      type: 'codeBlock',
      position: { x: 700, y: 100 },
      data: { code: '', complete: false },
    },
    {
      id: 'box1',
      type: 'explanation',
      position: { x: 50, y: 50 },
      data: {
        question: 'What is that algorithm say?',
        answer: 'Bubble Sort repeatedly compares adjacent elements and swaps them if they are in wrong order. Larger elements "bubble up" to the end.',
        color: 'border-blue-500/50',
        bgGradient: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(37, 99, 235, 0.2))',
      },
      hidden: true,
    },
    {
      id: 'box2',
      type: 'explanation',
      position: { x: 50, y: 250 },
      data: {
        question: 'Best approach to solve the problem',
        answer: 'Use nested loops with optimization: reduce inner loop range after each pass and add early exit if no swaps occur.',
        color: 'border-green-500/50',
        bgGradient: 'linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(22, 163, 74, 0.2))',
      },
      hidden: true,
    },
    {
      id: 'box3',
      type: 'explanation',
      position: { x: 50, y: 450 },
      data: {
        question: 'Space and time complexity and why',
        answer: 'Time: O(n²) due to nested loops comparing all pairs. Space: O(1) as only one temp variable is used for swapping.',
        color: 'border-purple-500/50',
        bgGradient: 'linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(147, 51, 234, 0.2))',
      },
      hidden: true,
    },
    {
      id: 'box4',
      type: 'explanation',
      position: { x: 250, y: 700 },
      data: {
        question: 'When to use this algorithm',
        answer: 'Best for small datasets or educational purposes. Use when simplicity is more important than performance.',
        color: 'border-orange-500/50',
        bgGradient: 'linear-gradient(135deg, rgba(249, 115, 22, 0.1), rgba(234, 88, 12, 0.2))',
      },
      hidden: true,
    },
    {
      id: 'box5',
      type: 'explanation',
      position: { x: 750, y: 700 },
      data: {
        question: 'Real-world applications',
        answer: 'Used in embedded systems with limited memory, teaching sorting concepts, and situations where code simplicity matters.',
        color: 'border-pink-500/50',
        bgGradient: 'linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(219, 39, 119, 0.2))',
      },
      hidden: true,
    },
  ]

  const initialEdges: Edge[] = [
    {
      id: 'box1-code',
      source: 'box1',
      target: 'code',
      type: 'smoothstep',
      animated: true,
      style: { stroke: '#f59e0b', strokeWidth: 3 },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#f59e0b',
      },
    },
    {
      id: 'box2-code',
      source: 'box2',
      target: 'code',
      type: 'smoothstep',
      animated: true,
      style: { stroke: '#f59e0b', strokeWidth: 3 },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#f59e0b',
      },
    },
    {
      id: 'box3-code',
      source: 'box3',
      target: 'code',
      type: 'smoothstep',
      animated: true,
      style: { stroke: '#f59e0b', strokeWidth: 3 },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#f59e0b',
      },
    },
    {
      id: 'code-box4',
      source: 'code',
      target: 'box4',
      type: 'smoothstep',
      animated: true,
      style: { stroke: '#f59e0b', strokeWidth: 3 },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#f59e0b',
      },
    },
    {
      id: 'code-box5',
      source: 'code',
      target: 'box5',
      type: 'smoothstep',
      animated: true,
      style: { stroke: '#f59e0b', strokeWidth: 3 },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#f59e0b',
      },
    },
  ]

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)

  // Repeat forever: type code and reveal explanation boxes progressively in parallel
  useEffect(() => {
    let isMounted = true
    let typingInterval: ReturnType<typeof setInterval> | null = null
    let restartTimeout: ReturnType<typeof setTimeout> | null = null

    const runCycle = () => {
      setVisibleNodes(['code', 'box1'])
      setTypingComplete(false)
      setDisplayedCode('')

      const boxes = ['box1', 'box2', 'box3', 'box4', 'box5']
      const charsPerBox = Math.max(1, Math.floor(codeText.length / boxes.length))
      let nextBoxIndex = 1
      let index = 0

      typingInterval = setInterval(() => {
        if (!isMounted) return

        if (index <= codeText.length) {
          setDisplayedCode(codeText.slice(0, index))

          while (
            nextBoxIndex < boxes.length &&
            index >= charsPerBox * nextBoxIndex
          ) {
            const boxId = boxes[nextBoxIndex]
            setVisibleNodes((prev) => (prev.includes(boxId) ? prev : [...prev, boxId]))
            nextBoxIndex++
          }

          index++
          return
        }

        if (typingInterval) {
          clearInterval(typingInterval)
          typingInterval = null
        }

        while (nextBoxIndex < boxes.length) {
          const boxId = boxes[nextBoxIndex]
          setVisibleNodes((prev) => (prev.includes(boxId) ? prev : [...prev, boxId]))
          nextBoxIndex++
        }

        setTypingComplete(true)

        restartTimeout = setTimeout(() => {
          if (isMounted) {
            runCycle()
          }
        }, LOOP_RESTART_DELAY_MS)
      }, TYPE_SPEED_MS)
    }

    runCycle()

    return () => {
      isMounted = false
      if (typingInterval) clearInterval(typingInterval)
      if (restartTimeout) clearTimeout(restartTimeout)
    }
  }, [])

  // Update code node when typing
  useEffect(() => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === 'code') {
          return {
            ...node,
            data: { ...node.data, code: displayedCode, complete: typingComplete },
          }
        }
        return node
      })
    )
  }, [displayedCode, typingComplete, setNodes])

  // Update node visibility based on visibleNodes
  useEffect(() => {
    setNodes((nds) =>
      nds.map((node) => ({
        ...node,
        hidden: !visibleNodes.includes(node.id),
      }))
    )
  }, [visibleNodes, setNodes])

  return (
    <div className="w-full py-12">
      <motion.div
        className="mb-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Learn with Visual Explanations
        </h2>
        <p className="text-muted-foreground text-xl max-w-3xl mx-auto">
          Watch how the algorithm connects to key concepts
        </p>
      </motion.div>

      <div className="w-full h-[900px] rounded-lg border border-border/50 bg-background/50 backdrop-blur shadow-xl reactflow-wrapper">
        <style jsx global>{`
          .reactflow-wrapper .react-flow__edges {
            z-index: 1000 !important;
          }
          .reactflow-wrapper .react-flow__edge {
            pointer-events: all !important;
          }
          .reactflow-wrapper .react-flow__edge-path {
            stroke: #f59e0b !important;
            stroke-width: 3px !important;
          }
          .reactflow-wrapper .react-flow__edge.animated path {
            stroke-dasharray: 5;
            animation: dashdraw 0.5s linear infinite;
          }
          .reactflow-wrapper .react-flow__edge .react-flow__edge-path {
            stroke: #f59e0b !important;
          }
          .reactflow-wrapper marker path {
            fill: #f59e0b !important;
            stroke: #f59e0b !important;
          }
          @keyframes dashdraw {
            from {
              stroke-dashoffset: 10;
            }
            to {
              stroke-dashoffset: 0;
            }
          }
        `}</style>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          defaultViewport={{ x: 50, y: 0, zoom: 0.85 }}
          minZoom={0.5}
          maxZoom={1.5}
          fitView={false}
          attributionPosition="bottom-left"
          proOptions={{ hideAttribution: true }}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          panOnDrag={false}
          panOnScroll={false}
          preventScrolling={true}
        >
          <Background color="#333" gap={20} size={1} />
        </ReactFlow>
      </div>
    </div>
  )
}
