'use client'

interface TreeNode {
  value: number
  left?: TreeNode
  right?: TreeNode
  visited?: boolean
  current?: boolean
}

interface TreeVisualizerProps {
  root?: TreeNode
}

function TreeNodeRenderer({
  node,
  x,
  y,
  offsetX,
  offsetY,
}: {
  node: TreeNode
  x: number
  y: number
  offsetX: number
  offsetY: number
}) {
  const size = 40
  const childOffsetX = offsetX * 0.5

  return (
    <g key={`${x}-${y}`}>
      {/* Left child connector */}
      {node.left && (
        <>
          <line
            x1={x}
            y1={y + size / 2}
            x2={x - offsetX}
            y2={y + offsetY}
            stroke="oklch(0.25 0 0)"
            strokeWidth="2"
          />
          <TreeNodeRenderer
            node={node.left}
            x={x - offsetX}
            y={y + offsetY}
            offsetX={childOffsetX}
            offsetY={offsetY}
          />
        </>
      )}

      {/* Right child connector */}
      {node.right && (
        <>
          <line
            x1={x}
            y1={y + size / 2}
            x2={x + offsetX}
            y2={y + offsetY}
            stroke="oklch(0.25 0 0)"
            strokeWidth="2"
          />
          <TreeNodeRenderer
            node={node.right}
            x={x + offsetX}
            y={y + offsetY}
            offsetX={childOffsetX}
            offsetY={offsetY}
          />
        </>
      )}

      {/* Node circle */}
      <circle
        cx={x}
        cy={y}
        r={size / 2}
        className={`transition-all duration-300 ${
          node.current
            ? 'fill-accent'
            : node.visited
            ? 'fill-green-500'
            : 'fill-primary'
        }`}
      />

      {/* Node value */}
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        className="font-mono font-bold text-xs"
        fill="white"
      >
        {node.value}
      </text>
    </g>
  )
}

export function TreeVisualizer({ root }: TreeVisualizerProps) {
  if (!root) {
    return (
      <div className="flex items-center justify-center text-muted-foreground">
        No tree data to visualize
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <svg
        width="100%"
        height="400"
        viewBox="0 0 600 400"
        className="bg-background rounded-lg border border-border/50"
      >
        <TreeNodeRenderer node={root} x={300} y={30} offsetX={80} offsetY={80} />
      </svg>

      <div className="grid grid-cols-4 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-primary" />
          <span className="text-muted-foreground">Unvisited</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-accent" />
          <span className="text-muted-foreground">Current</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-green-500" />
          <span className="text-muted-foreground">Visited</span>
        </div>
        <div className="text-center">
          <p className="font-mono text-lg text-foreground">Level 3</p>
          <p className="text-xs text-muted-foreground">Depth</p>
        </div>
      </div>
    </div>
  )
}
