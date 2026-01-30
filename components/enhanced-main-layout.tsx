'use client'

import { useEffect, useState } from 'react'
import { Header } from './header'
import { AlgorithmSelector } from './algorithm-selector'
import { LearningPanel } from './learning-panel'
import { Visualizer } from './visualizer'
import { CodePanel } from './code-panel'
import { ChatModal } from './chat-modal'
import { ControlPanel } from './control-panel'
import { generateSteps } from '@/lib/algorithm-engine'

export function EnhancedMainLayout({ user }: { user: any }) {
  const [selectedAlgorithmId, setSelectedAlgorithmId] = useState('bubble-sort')
  const [arraySize, setArraySize] = useState(20)
  const [speed, setSpeed] = useState(500)
  const [isRunning, setIsRunning] = useState(false)
  const [steps, setSteps] = useState<any[]>([])
  const [currentStep, setCurrentStep] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [codeOpen, setCodeOpen] = useState(false)
  const [learningOpen, setLearningOpen] = useState(false)

  // Map algorithm IDs to visualization names
  const getAlgorithmName = (id: string): string => {
    const isSorting = ['bubble-sort', 'selection-sort', 'insertion-sort', 'merge-sort', 'quick-sort', 'heap-sort', 'counting-sort', 'radix-sort', 'bucket-sort', 'shell-sort'].includes(id)
    if (isSorting) return 'sorting'

    const isSearching = ['linear-search', 'binary-search', 'ternary-search', 'jump-search'].includes(id)
    if (isSearching) return 'searching'

    const isGraph = ['dfs', 'bfs'].includes(id)
    if (isGraph) return 'graph'

    return 'other'
  }

  // Generate steps when algorithm or array size changes
  useEffect(() => {
    const newSteps = generateSteps(selectedAlgorithmId, { arraySize })
    setSteps(newSteps)
    setCurrentStep(0)
    setIsRunning(false)
  }, [selectedAlgorithmId, arraySize])

  // Animation loop
  useEffect(() => {
    if (!isRunning || steps.length === 0) return

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          setIsRunning(false)
          return prev
        }
        return prev + 1
      })
    }, speed)

    return () => clearInterval(interval)
  }, [isRunning, speed, steps.length])

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header
        user={user}
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        onChatClick={() => {}} // Chat is now a modal
      />

      <div className="flex flex-1 overflow-hidden gap-4 p-4">
        {/* Sidebar - Algorithm Selector */}
        {sidebarOpen && (
          <div className="w-80 rounded-lg border border-border bg-card flex flex-col overflow-hidden shadow-sm">
            <AlgorithmSelector
              selectedId={selectedAlgorithmId}
              onSelect={setSelectedAlgorithmId}
            />
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden gap-4">
          {/* Visualizer Container */}
          <div className="flex-1 rounded-lg border border-border bg-card overflow-hidden shadow-sm flex flex-col">
            <div className="p-6 flex-1 overflow-auto bg-background/50">
              <Visualizer
                algorithm={getAlgorithmName(selectedAlgorithmId)}
                arraySize={arraySize}
                steps={steps}
                currentStep={currentStep}
                isRunning={isRunning}
              />
            </div>
          </div>

          {/* Code Panel - Collapsible */}
          {codeOpen && (
            <div className="h-64 rounded-lg border border-border bg-card shadow-sm overflow-hidden">
              <CodePanel algorithm={selectedAlgorithmId} />
            </div>
          )}

          {/* Control Panel */}
          <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
            <ControlPanel
              arraySize={arraySize}
              onArraySizeChange={setArraySize}
              speed={speed}
              onSpeedChange={setSpeed}
              isRunning={isRunning}
              onToggleRunning={() => setIsRunning(!isRunning)}
              currentStep={currentStep}
              totalSteps={steps.length}
              onStepChange={setCurrentStep}
              algorithm={selectedAlgorithmId}
              onGenerateSteps={setSteps}
              onToggleCode={() => setCodeOpen(!codeOpen)}
              onToggleLearning={() => setLearningOpen(!learningOpen)}
            />
          </div>
        </div>

        {/* Learning Panel - Right Sidebar */}
        {learningOpen && (
          <div className="w-80 rounded-lg border border-border bg-card flex flex-col overflow-hidden shadow-sm">
            <div className="p-4 border-b border-border flex items-center justify-between bg-gradient-to-r from-primary/10 to-primary/5">
              <h3 className="font-semibold text-sm text-foreground">Learn</h3>
              <button
                onClick={() => setLearningOpen(false)}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <LearningPanel algorithmId={selectedAlgorithmId} />
            </div>
          </div>
        )}
      </div>

      {/* Chat Modal - Floating */}
      <ChatModal algorithm={selectedAlgorithmId} user={user} />
    </div>
  )
}
