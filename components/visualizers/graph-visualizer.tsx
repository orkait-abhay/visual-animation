'use client'

interface GraphNode {
  id: number
  x: number
  y: number
  visited?: boolean
  current?: boolean
}

interface GraphEdge {
  from: number
  to: number
  weight?: number
  traversed?: boolean
}

interface GraphVisualizerProps {
  nodes: GraphNode[]
  edges: GraphEdge[]
  directed?: boolean
}

export function GraphVisualizer({
  nodes,
  edges,
  directed = false,
}: GraphVisualizerProps) {
  const svgWidth = 600
  const svgHeight = 400
  const nodeRadius = 20

  const getArrowMarker = () => (
    <defs>
      <marker
        id="arrowhead"
        markerWidth="10"
        markerHeight="10"
        refX="9"
        refY="3"
        orient="auto"
      >
        <polygon points="0 0, 10 3, 0 6" fill="oklch(0.55 0.24 260)" />
      </marker>
      <marker
        id="arrowhead-traversed"
        markerWidth="10"
        markerHeight="10"
        refX="9"
        refY="3"
        orient="auto"
      >
        <polygon points="0 0, 10 3, 0 6" fill="oklch(0.65 0.2 40)" />
      </marker>
    </defs>
  )

  return (
    <div className="flex flex-col gap-6">
      <svg
        width="100%"
        height={svgHeight}
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="bg-background rounded-lg border border-border/50"
      >
        {getArrowMarker()}

        {/* Edges */}
        {edges.map((edge, idx) => {
          const fromNode = nodes.find((n) => n.id === edge.from)
          const toNode = nodes.find((n) => n.id === edge.to)

          if (!fromNode || !toNode) return null

          const dx = toNode.x - fromNode.x
          const dy = toNode.y - fromNode.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          const ratio = nodeRadius / distance

          const x1 = fromNode.x + dx * ratio
          const y1 = fromNode.y + dy * ratio
          const x2 = toNode.x - dx * ratio
          const y2 = toNode.y - dy * ratio

          return (
            <g key={`edge-${idx}`}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={edge.traversed ? 'oklch(0.65 0.2 40)' : 'oklch(0.25 0 0)'}
                strokeWidth={edge.traversed ? '3' : '2'}
                markerEnd={
                  directed
                    ? edge.traversed
                      ? 'url(#arrowhead-traversed)'
                      : 'url(#arrowhead)'
                    : undefined
                }
                className="transition-all duration-300"
              />
              {edge.weight && (
                <text
                  x={(x1 + x2) / 2}
                  y={(y1 + y2) / 2 - 8}
                  textAnchor="middle"
                  className="font-mono text-xs fill-muted-foreground"
                >
                  {edge.weight}
                </text>
              )}
            </g>
          )
        })}

        {/* Nodes */}
        {nodes.map((node) => (
          <g key={`node-${node.id}`}>
            <circle
              cx={node.x}
              cy={node.y}
              r={nodeRadius}
              className={`transition-all duration-300 ${
                node.current
                  ? 'fill-accent'
                  : node.visited
                  ? 'fill-green-500'
                  : 'fill-primary'
              }`}
            />
            <text
              x={node.x}
              y={node.y}
              textAnchor="middle"
              dominantBaseline="central"
              className="font-mono font-bold text-sm fill-white"
            >
              {node.id}
            </text>
          </g>
        ))}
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
          <p className="font-mono text-lg text-foreground">{nodes.length}</p>
          <p className="text-xs text-muted-foreground">Nodes</p>
        </div>
      </div>
    </div>
  )
}
