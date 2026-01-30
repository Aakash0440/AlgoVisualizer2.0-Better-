'use client'

import { ALGORITHMS } from '@/lib/algorithm-catalog'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface LearningPanelProps {
  algorithmId: string
}

export function LearningPanel({ algorithmId }: LearningPanelProps) {
  const algo = ALGORITHMS[algorithmId]

  if (!algo) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        Select an algorithm to view details
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto p-4 space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <div>
              <CardTitle>{algo.name}</CardTitle>
              <CardDescription className="mt-2">{algo.description}</CardDescription>
            </div>
            <Badge
              variant={
                algo.difficulty === 'Easy'
                  ? 'secondary'
                  : algo.difficulty === 'Medium'
                    ? 'default'
                    : 'destructive'
              }
            >
              {algo.difficulty}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">Time Complexity</h4>
              <p className="text-lg font-mono text-primary">{algo.complexity.time}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">Space Complexity</h4>
              <p className="text-lg font-mono text-primary">{algo.complexity.space}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Learning Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {algo.learningTips.map((tip, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center">
                  {idx + 1}
                </span>
                <span className="text-sm text-foreground">{tip}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">How to Use</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-foreground">
          <p>1. Adjust the input size using the Array Size slider</p>
          <p>2. Click "Generate New Array" for fresh data</p>
          <p>3. Press "Play" to watch the algorithm in action</p>
          <p>4. Use "Step" button to go through manually</p>
          <p>5. Adjust speed to see details or full execution</p>
          <p>6. Click the Code icon to view implementation</p>
        </CardContent>
      </Card>
    </div>
  )
}
