'use client'

import { Play, Pause, RotateCcw, StepForward, Code2, BookOpen, Shuffle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { generateSteps } from '@/lib/algorithm-engine'

interface ControlPanelProps {
  arraySize: number
  onArraySizeChange: (size: number) => void
  speed: number
  onSpeedChange: (speed: number) => void
  isRunning: boolean
  onToggleRunning: () => void
  currentStep: number
  totalSteps: number
  onStepChange: (step: number) => void
  algorithm: string
  onGenerateSteps: (steps: any[]) => void
  onToggleCode?: () => void
  onToggleLearning?: () => void
}

export function ControlPanel({
  arraySize,
  onArraySizeChange,
  speed,
  onSpeedChange,
  isRunning,
  onToggleRunning,
  currentStep,
  totalSteps,
  onStepChange,
  algorithm,
  onGenerateSteps,
  onToggleCode,
  onToggleLearning,
}: ControlPanelProps) {
  const handleReset = () => {
    onStepChange(0)
    generateNewArray()
  }

  const generateNewArray = () => {
    const steps = generateSteps(algorithm, { arraySize })
    onGenerateSteps(steps)
    onStepChange(0)
  }

  const speedPercent = Math.round(((600 - speed) / 550) * 100)

  return (
    <div className="space-y-4">
      {/* Playback Controls */}
      <div className="flex items-center gap-2">
        <Button
          size="icon"
          onClick={onToggleRunning}
          title={isRunning ? 'Pause' : 'Play'}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {isRunning ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4" />
          )}
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={() => {
            if (currentStep > 0) {
              onStepChange(currentStep - 1)
            }
          }}
          disabled={currentStep === 0}
          title="Previous Step"
        >
          <StepForward className="w-4 h-4 rotate-180" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={() => {
            if (currentStep < totalSteps - 1) {
              onStepChange(currentStep + 1)
            }
          }}
          disabled={currentStep === totalSteps - 1}
          title="Next Step"
        >
          <StepForward className="w-4 h-4" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={handleReset}
          title="Reset"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>

        <div className="flex-1 h-1 bg-muted rounded-full mx-2 cursor-pointer relative group">
          <div
            className="h-full bg-primary rounded-full transition-all"
            style={{ width: `${totalSteps > 0 ? (currentStep / totalSteps) * 100 : 0}%` }}
          />
          <input
            type="range"
            min="0"
            max={totalSteps}
            value={currentStep}
            onChange={(e) => onStepChange(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            title={`Step ${currentStep} of ${totalSteps}`}
          />
        </div>

        <span className="text-xs text-muted-foreground whitespace-nowrap font-medium">
          {currentStep + 1} / {totalSteps}
        </span>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Array Size */}
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-2 block">
            Array Size
          </label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="5"
              max="50"
              value={arraySize}
              onChange={(e) => onArraySizeChange(Number(e.target.value))}
              className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer"
            />
            <span className="text-sm font-semibold text-foreground min-w-8 text-right">
              {arraySize}
            </span>
          </div>
        </div>

        {/* Speed */}
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-2 block">
            Speed
          </label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="50"
              max="600"
              value={speed}
              onChange={(e) => onSpeedChange(Number(e.target.value))}
              className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer"
            />
            <span className="text-sm font-semibold text-foreground min-w-8 text-right">
              {speedPercent}%
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <Button
          onClick={generateNewArray}
          variant="outline"
          className="flex-1 gap-2 bg-transparent"
        >
          <Shuffle className="w-4 h-4" />
          New Array
        </Button>

        {onToggleCode && (
          <Button
            onClick={onToggleCode}
            variant="outline"
            size="icon"
            title="Show Code"
          >
            <Code2 className="w-4 h-4" />
          </Button>
        )}

        {onToggleLearning && (
          <Button
            onClick={onToggleLearning}
            variant="outline"
            size="icon"
            title="Show Learning Panel"
          >
            <BookOpen className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  )
}
