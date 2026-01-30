'use client'

import { useEffect, useRef } from 'react'

interface VisualizerProps {
  algorithm: string
  arraySize: number
  steps: any[]
  currentStep: number
  isRunning: boolean
}

export function Visualizer({
  algorithm,
  arraySize,
  steps,
  currentStep,
  isRunning,
}: VisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * window.devicePixelRatio
    canvas.height = rect.height * window.devicePixelRatio
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)

    // Clear canvas with background color
    ctx.fillStyle = 'rgb(9, 9, 11)' // background
    ctx.fillRect(0, 0, rect.width, rect.height)

    // Get current step
    const step = steps[currentStep]
    if (!step) return

    const currentArray = step.array
    const barWidth = rect.width / currentArray.length
    const maxValue = 100

    // Draw bars
    for (let i = 0; i < currentArray.length; i++) {
      const barHeight = (currentArray[i] / maxValue) * (rect.height - 100)

      // Determine bar color based on state
      let color = '#3b82f6' // primary blue

      if (step.comparing?.includes(i)) {
        color = '#ef4444' // red for comparing
      } else if (step.sorted?.includes(i)) {
        color = '#22c55e' // green for sorted
      } else if (step.highlighted?.includes(i)) {
        color = '#fb923c' // orange for highlighted
      }

      ctx.fillStyle = color
      ctx.fillRect(i * barWidth, rect.height - 100 - barHeight, barWidth - 1, barHeight)
    }

    // Draw statistics
    ctx.fillStyle = '#fafafa'
    ctx.font = 'bold 14px sans-serif'
    ctx.fillText(`Step: ${currentStep + 1}/${steps.length}`, 20, 30)
    ctx.fillText(`Comparisons: ${step.comparisons || 0}`, 20, 55)
    ctx.fillText(`Swaps: ${step.swaps || 0}`, 20, 80)
  }, [steps, currentStep])

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border bg-muted/50 overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-96"
          style={{ backgroundColor: 'transparent' }}
        />
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-accent/10 rounded-lg p-4">
          <div className="text-sm text-muted-foreground mb-1">Algorithm</div>
          <div className="font-semibold text-foreground capitalize">{algorithm}</div>
        </div>
        <div className="bg-accent/10 rounded-lg p-4">
          <div className="text-sm text-muted-foreground mb-1">Array Size</div>
          <div className="font-semibold text-foreground">{arraySize}</div>
        </div>
        <div className="bg-accent/10 rounded-lg p-4">
          <div className="text-sm text-muted-foreground mb-1">Time Complexity</div>
          <div className="font-semibold text-foreground font-mono">O(n²)</div>
        </div>
        <div className="bg-accent/10 rounded-lg p-4">
          <div className="text-sm text-muted-foreground mb-1">Space Complexity</div>
          <div className="font-semibold text-foreground font-mono">O(1)</div>
        </div>
      </div>
    </div>
  )
}

function generateRandomArray(size: number): number[] {
  const arr: number[] = []
  for (let i = 0; i < size; i++) {
    arr.push(Math.floor(Math.random() * 100) + 1)
  }
  return arr
}
