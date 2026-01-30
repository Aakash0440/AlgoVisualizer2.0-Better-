'use client'

import { useEffect, useState } from 'react'
import { Header } from './header'
import { Sidebar } from './sidebar'
import { Visualizer } from './visualizer'
import { CodePanel } from './code-panel'
import { ChatPanel } from './chat-panel'
import { ControlPanel } from './control-panel'
import { generateBubbleSortSteps } from '@/lib/algorithms/bubble-sort'
import { generateMergeSortSteps } from '@/lib/algorithms/merge-sort'
import { generateQuickSortSteps } from '@/lib/algorithms/quick-sort'
import { generateInsertionSortSteps } from '@/lib/algorithms/insertion-sort'

export function MainLayout({ user }: { user: any }) {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<'bubble' | 'merge' | 'quick' | 'insertion'>('bubble')
  const [arraySize, setArraySize] = useState(20)
  const [speed, setSpeed] = useState(500)
  const [isRunning, setIsRunning] = useState(false)
  const [steps, setSteps] = useState<any[]>([])
  const [currentStep, setCurrentStep] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [chatOpen, setChatOpen] = useState(true)
  const [codeOpen, setCodeOpen] = useState(false)

  // Helper function to generate steps for selected algorithm
  const generateStepsForAlgorithm = (algo: string, size: number) => {
    const initialArray = Array.from({ length: size }, () =>
      Math.floor(Math.random() * 100) + 1,
    )

    switch (algo) {
      case 'merge':
        return generateMergeSortSteps(initialArray)
      case 'quick':
        return generateQuickSortSteps(initialArray)
      case 'insertion':
        return generateInsertionSortSteps(initialArray)
      case 'bubble':
      default:
        return generateBubbleSortSteps(initialArray)
    }
  }

  // Generate initial steps on mount
  useEffect(() => {
    const initialSteps = generateStepsForAlgorithm(selectedAlgorithm, arraySize)
    setSteps(initialSteps)
    setCurrentStep(0)
    setIsRunning(false)
  }, [selectedAlgorithm, arraySize])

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
        onChatClick={() => setChatOpen(!chatOpen)}
      />

      <div className="flex flex-1 overflow-hidden">
        {sidebarOpen && (
          <Sidebar
            selectedAlgorithm={selectedAlgorithm}
            onSelectAlgorithm={setSelectedAlgorithm}
            user={user}
          />
        )}

        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 flex overflow-hidden">
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-auto p-6">
                <Visualizer
                  algorithm={selectedAlgorithm}
                  arraySize={arraySize}
                  steps={steps}
                  currentStep={currentStep}
                  isRunning={isRunning}
                />
              </div>

              {codeOpen && (
                <div className="h-64 border-t border-border">
                  <CodePanel algorithm={selectedAlgorithm} />
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-border bg-background p-4">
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
              algorithm={selectedAlgorithm}
              onGenerateSteps={setSteps}
              onToggleCode={() => setCodeOpen(!codeOpen)}
            />
          </div>
        </div>

        {chatOpen && (
          <div className="w-80 border-l border-border bg-background flex flex-col">
            <ChatPanel algorithm={selectedAlgorithm} user={user} />
          </div>
        )}
      </div>
    </div>
  )
}
