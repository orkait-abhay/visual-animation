'use client'

interface ArrayVisualizerProps {
  array: number[]
  highlightIndices?: number[]
  compareIndices?: number[]
  isSorted?: boolean
}

export function ArrayVisualizer({
  array,
  highlightIndices = [],
  compareIndices = [],
  isSorted = false,
}: ArrayVisualizerProps) {
  const maxValue = Math.max(...array, 100)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end justify-center gap-2 px-4">
        {array.map((value, idx) => {
          const isHighlighted = highlightIndices.includes(idx)
          const isCompare = compareIndices.includes(idx)

          return (
            <div
              key={idx}
              className="group relative transition-all duration-500"
              style={{
                height: `${(value / maxValue) * 200}px`,
              }}
            >
              <div
                className={`h-full w-12 rounded-t-md transition-all duration-300 ${
                  isHighlighted
                    ? 'bg-gradient-to-t from-accent to-accent/70 shadow-lg shadow-accent/50'
                    : isCompare
                    ? 'bg-gradient-to-t from-yellow-500 to-yellow-400 shadow-lg shadow-yellow-500/50'
                    : isSorted && idx < array.length / 2
                    ? 'bg-gradient-to-t from-green-500 to-green-400'
                    : 'bg-gradient-to-t from-primary to-primary/70'
                }`}
              />
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-mono text-muted-foreground">
                {value}
              </span>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-3 gap-4 text-center text-sm">
        <div>
          <p className="text-muted-foreground">Comparisons</p>
          <p className="font-mono text-lg text-foreground">1,240</p>
        </div>
        <div>
          <p className="text-muted-foreground">Swaps</p>
          <p className="font-mono text-lg text-foreground">623</p>
        </div>
        <div>
          <p className="text-muted-foreground">Operations</p>
          <p className="font-mono text-lg text-foreground">1,863</p>
        </div>
      </div>
    </div>
  )
}
