'use client'

interface TraceStep {
  step: number
  line: number
  operation: string
  variables: Record<string, string | number>
  active?: boolean
}

interface ExecutionTraceProps {
  steps: TraceStep[]
  currentStep?: number
}

export function ExecutionTrace({
  steps,
  currentStep = 0,
}: ExecutionTraceProps) {
  const current = steps[currentStep]

  return (
    <div className="flex flex-col gap-4">
      {/* Current State */}
      {current && (
        <div className="rounded-lg border border-accent/50 bg-accent/5 p-4 backdrop-blur">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-muted-foreground">
              Step {current.step}
            </span>
            <span className="font-mono text-sm text-accent">Line {current.line}</span>
          </div>
          <p className="mb-3 font-mono text-sm text-foreground">{current.operation}</p>
          <div className="space-y-1">
            {Object.entries(current.variables).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between font-mono text-xs">
                <span className="text-muted-foreground">{key}</span>
                <span className="text-accent">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Trace Timeline */}
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className={`rounded-md border p-3 transition-all cursor-pointer ${
              idx === currentStep
                ? 'border-accent/50 bg-accent/10 backdrop-blur'
                : 'border-border/50 bg-card/30 hover:bg-card/50'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase text-muted-foreground">
                    Step {step.step}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">L{step.line}</span>
                </div>
                <p className="font-mono text-xs text-foreground line-clamp-1">
                  {step.operation}
                </p>
              </div>
              <div className="text-xs text-muted-foreground">
                {Object.keys(step.variables).length} vars
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2 border-t border-border/50 pt-3 text-xs">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-accent" />
          <span className="text-muted-foreground">Current execution</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-500" />
          <span className="text-muted-foreground">Completed steps</span>
        </div>
      </div>
    </div>
  )
}
