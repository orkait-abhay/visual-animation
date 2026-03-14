'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface ExecutionStep {
  line: number
  variables: Record<string, any>
  arrayState: number[]
  highlightIndices: number[]
  description: string
  action: string
}

const codeLines = [
  { line: 1, indent: 0, tokens: [{ text: 'function', type: 'keyword' }, { text: ' bubbleSort', type: 'function' }, { text: '(', type: 'punctuation' }, { text: 'arr', type: 'parameter' }, { text: ') {', type: 'punctuation' }] },
  { line: 2, indent: 1, tokens: [{ text: 'for', type: 'keyword' }, { text: ' (', type: 'punctuation' }, { text: 'let', type: 'keyword' }, { text: ' i = ', type: 'text' }, { text: '0', type: 'number' }, { text: '; i < arr.length; i', type: 'text' }, { text: '++', type: 'operator' }, { text: ') {', type: 'punctuation' }] },
  { line: 3, indent: 2, tokens: [{ text: 'for', type: 'keyword' }, { text: ' (', type: 'punctuation' }, { text: 'let', type: 'keyword' }, { text: ' j = ', type: 'text' }, { text: '0', type: 'number' }, { text: '; j < arr.length - i - ', type: 'text' }, { text: '1', type: 'number' }, { text: '; j', type: 'text' }, { text: '++', type: 'operator' }, { text: ') {', type: 'punctuation' }] },
  { line: 4, indent: 3, tokens: [{ text: 'if', type: 'keyword' }, { text: ' (arr[j] ', type: 'text' }, { text: '>', type: 'operator' }, { text: ' arr[j + ', type: 'text' }, { text: '1', type: 'number' }, { text: ']) {', type: 'punctuation' }] },
  { line: 5, indent: 4, tokens: [{ text: '// Swap elements', type: 'comment' }] },
  { line: 6, indent: 4, tokens: [{ text: 'let', type: 'keyword' }, { text: ' temp = arr[j];', type: 'text' }] },
  { line: 7, indent: 4, tokens: [{ text: 'arr[j] = arr[j + ', type: 'text' }, { text: '1', type: 'number' }, { text: '];', type: 'punctuation' }] },
  { line: 8, indent: 4, tokens: [{ text: 'arr[j + ', type: 'text' }, { text: '1', type: 'number' }, { text: '] = temp;', type: 'text' }] },
  { line: 9, indent: 3, tokens: [{ text: '}', type: 'punctuation' }] },
  { line: 10, indent: 2, tokens: [{ text: '}', type: 'punctuation' }] },
  { line: 11, indent: 1, tokens: [{ text: '}', type: 'punctuation' }] },
  { line: 12, indent: 1, tokens: [{ text: 'return', type: 'keyword' }, { text: ' arr;', type: 'text' }] },
  { line: 13, indent: 0, tokens: [{ text: '}', type: 'punctuation' }] },
]

const getTokenColor = (type: string) => {
  const colors: Record<string, string> = {
    keyword: 'text-purple-400',
    function: 'text-blue-400',
    parameter: 'text-orange-400',
    number: 'text-green-400',
    operator: 'text-pink-400',
    comment: 'text-gray-500 italic',
    punctuation: 'text-gray-300',
    text: 'text-gray-200',
  }
  return colors[type] || 'text-gray-200'
}

const generateBubbleSortSteps = (initialArray: number[]): ExecutionStep[] => {
  const steps: ExecutionStep[] = []
  const arr = [...initialArray]
  
  // Initial state
  steps.push({
    line: 0,
    variables: { i: null, j: null, temp: null },
    arrayState: [...arr],
    highlightIndices: [],
    description: 'Starting Bubble Sort',
    action: 'initialize'
  })

  for (let i = 0; i < arr.length; i++) {
    steps.push({
      line: 1,
      variables: { i, j: null, temp: null },
      arrayState: [...arr],
      highlightIndices: [],
      description: `Outer loop: i = ${i}`,
      action: 'outer-loop'
    })

    for (let j = 0; j < arr.length - i - 1; j++) {
      steps.push({
        line: 2,
        variables: { i, j, temp: null },
        arrayState: [...arr],
        highlightIndices: [j, j + 1],
        description: `Inner loop: j = ${j}`,
        action: 'inner-loop'
      })

      steps.push({
        line: 3,
        variables: { i, j, temp: null },
        arrayState: [...arr],
        highlightIndices: [j, j + 1],
        description: `Comparing arr[${j}] (${arr[j]}) with arr[${j + 1}] (${arr[j + 1]})`,
        action: 'compare'
      })

      if (arr[j] > arr[j + 1]) {
        const temp = arr[j]
        
        steps.push({
          line: 5,
          variables: { i, j, temp },
          arrayState: [...arr],
          highlightIndices: [j, j + 1],
          description: `${arr[j]} > ${arr[j + 1]}, swapping...`,
          action: 'swap-start'
        })

        arr[j] = arr[j + 1]
        arr[j + 1] = temp

        steps.push({
          line: 7,
          variables: { i, j, temp: null },
          arrayState: [...arr],
          highlightIndices: [j, j + 1],
          description: `Swapped! Array is now [${arr.join(', ')}]`,
          action: 'swap-complete'
        })
      }
    }
  }

  steps.push({
    line: 11,
    variables: { i: arr.length, j: null, temp: null },
    arrayState: [...arr],
    highlightIndices: [],
    description: 'Sorting complete!',
    action: 'complete'
  })

  return steps
}

export function InteractiveCodeExecution() {
  const initialArray = [64, 34, 25, 12, 22, 11, 90]
  const [steps] = useState<ExecutionStep[]>(() => generateBubbleSortSteps(initialArray))
  const [currentStep, setCurrentStep] = useState(0)
  const [mounted, setMounted] = useState(false)

  // Prevent SSR issues
  useEffect(() => {
    setMounted(true)
  }, [])

  // Auto-play forever in a loop
  useEffect(() => {
    if (!mounted) return

    const timer = setTimeout(() => {
      setCurrentStep(prev => (prev + 1) % steps.length)
    }, 1200)

    return () => clearTimeout(timer)
  }, [currentStep, steps.length, mounted])

  const currentExecution = steps[currentStep]

  // Safety check - don't render if no steps or not mounted
  if (!mounted || !currentExecution) {
    return (
      <div className="w-full h-96 flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  const getBarColor = (index: number) => {
    if (currentExecution.action === 'complete') return 'bg-gradient-to-t from-green-600 to-green-400'
    if (currentExecution.highlightIndices.includes(index)) {
      if (currentExecution.action === 'compare') return 'bg-gradient-to-t from-yellow-600 to-yellow-400'
      if (currentExecution.action === 'swap-start' || currentExecution.action === 'swap-complete') {
        return 'bg-gradient-to-t from-red-600 to-red-400'
      }
      return 'bg-gradient-to-t from-blue-600 to-blue-400'
    }
    return 'bg-gradient-to-t from-primary/70 to-primary/40'
  }

  const getBarHeight = (value: number) => {
    const maxValue = Math.max(...currentExecution.arrayState)
    return (value / maxValue) * 100
  }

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
          Interactive Learning
        </Badge>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Live Code Execution
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Watch the algorithm execute step-by-step with synchronized visualization. 
          See exactly how each line of code transforms the data.
        </p>
      </motion.div>

      <motion.div 
        className="grid lg:grid-cols-2 gap-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {/* Code Editor Panel */}
        <motion.div 
          className="rounded-lg border border-border/50 bg-card/50 backdrop-blur overflow-hidden shadow-xl"
          whileHover={{ boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
          transition={{ duration: 0.3 }}
        >
          <div className="bg-background/80 border-b border-border/50 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-sm font-mono text-muted-foreground ml-2">
                bubbleSort.js
              </span>
            </div>
            <Badge variant="outline" className="text-xs">
              Step {currentStep + 1} / {steps.length}
            </Badge>
          </div>

          <div className="p-4 font-mono text-sm overflow-x-auto bg-[#1e1e1e]">
            {codeLines.map((lineData, index) => {
              const isActive = currentExecution.line === index
              const lineNumber = lineData.line
              const indentPx = lineData.indent * 16 // 16px per indent level

              return (
                <motion.div
                  key={index}
                  className={`flex gap-4 py-1.5 px-3 rounded-md transition-all duration-300 ${
                    isActive ? 'bg-blue-500/20 border-l-4 border-blue-500 shadow-lg' : 'hover:bg-white/5'
                  }`}
                  animate={{
                    x: isActive ? 4 : 0,
                    scale: isActive ? 1.01 : 1,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-gray-600 select-none w-8 text-right flex-shrink-0 text-xs leading-6">
                    {lineNumber}
                  </span>
                  <code className="flex-1 leading-6" style={{ paddingLeft: `${indentPx}px` }}>
                    {lineData.tokens.map((token, tokenIndex) => (
                      <span
                        key={tokenIndex}
                        className={`${getTokenColor(token.type)} ${
                          isActive ? 'font-semibold' : ''
                        }`}
                      >
                        {token.text}
                      </span>
                    ))}
                  </code>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex-shrink-0 self-center"
                    >
                      <ChevronRight className="h-4 w-4 text-blue-400" />
                    </motion.div>
                  )}
                </motion.div>
              )
            })}
          </div>

          {/* Variables Panel */}
          <div className="border-t border-border/50 bg-background/50 p-4">
            <div className="text-xs font-semibold text-muted-foreground mb-2">
              VARIABLES
            </div>
            <div className="flex gap-4 font-mono text-sm">
              {Object.entries(currentExecution.variables).map(([key, value]) => (
                <motion.div
                  key={key}
                  className="flex items-center gap-2"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <span className="text-muted-foreground">{key}:</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={String(value)}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="text-accent font-semibold"
                    >
                      {value === null ? 'null' : value}
                    </motion.span>
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Visualization Panel */}
        <motion.div 
          className="rounded-lg border border-border/50 bg-card/50 backdrop-blur overflow-hidden shadow-xl"
          whileHover={{ boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
          transition={{ duration: 0.3 }}
        >
          <div className="bg-background/80 border-b border-border/50 px-4 py-3">
            <div className="text-sm font-semibold">Array Visualization</div>
          </div>

          {/* Array Bars */}
          <div className="p-6 h-80 flex items-end justify-center gap-2 relative">
            {/* Background grid */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="absolute left-0 right-0 border-t border-muted-foreground"
                  style={{ bottom: `${(i + 1) * 20}%` }}
                />
              ))}
            </div>
            {currentExecution.arrayState.map((value, index) => {
              const height = getBarHeight(value)
              const color = getBarColor(index)
              const isHighlighted = currentExecution.highlightIndices.includes(index)

              return (
                <div key={`bar-${index}-${value}`} className="flex flex-col items-center justify-end gap-2 flex-1 max-w-20 h-full">
                  {/* Value label */}
                  <motion.div
                    animate={{ 
                      scale: isHighlighted ? 1.2 : 1,
                      y: isHighlighted ? -5 : 0
                    }}
                    className={`text-sm font-mono font-bold ${
                      isHighlighted ? 'text-accent' : 'text-foreground'
                    }`}
                  >
                    {value}
                  </motion.div>

                  {/* Bar */}
                  <motion.div
                    className={`w-full rounded-t-lg ${color} relative shadow-lg overflow-hidden`}
                    animate={{
                      height: `${height}%`,
                      scale: isHighlighted ? 1.08 : 1,
                    }}
                    transition={{
                      height: { type: 'spring', stiffness: 300, damping: 30 },
                      scale: { type: 'spring', stiffness: 400, damping: 20 },
                    }}
                  >
                    {/* Shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent" />
                    
                    {isHighlighted && (
                      <>
                        <motion.div
                          className="absolute inset-0 bg-white/30"
                          animate={{ opacity: [0.3, 0.6, 0.3] }}
                          transition={{ duration: 0.8, repeat: Infinity }}
                        />
                        <motion.div
                          className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow-lg"
                          animate={{ 
                            y: [-8, -16, -8],
                            opacity: [1, 0.5, 1]
                          }}
                          transition={{ duration: 1, repeat: Infinity }}
                        />
                      </>
                    )}
                  </motion.div>

                  {/* Index label */}
                  <div className={`text-xs font-mono mt-1 ${
                    isHighlighted ? 'text-accent font-bold' : 'text-muted-foreground'
                  }`}>
                    [{index}]
                  </div>
                </div>
              )
            })}
          </div>

          {/* Description */}
          <div className="border-t border-border/50 bg-background/50 p-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-sm text-foreground"
              >
                <span className="font-semibold text-accent">Action: </span>
                {currentExecution.description}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>


    </div>
  )
}
