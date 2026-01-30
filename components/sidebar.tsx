'use client'

import { useState } from 'react'
import { Trophy, BookOpen, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { AchievementsModal } from './achievements-modal'

interface SidebarProps {
  selectedAlgorithm: string
  onSelectAlgorithm: (algo: 'bubble' | 'merge' | 'quick' | 'insertion') => void
  user: any
}

const algorithms = [
  {
    id: 'bubble',
    name: 'Bubble Sort',
    description: 'Compare adjacent elements',
    complexity: 'O(n²)',
  },
  {
    id: 'merge',
    name: 'Merge Sort',
    description: 'Divide and conquer approach',
    complexity: 'O(n log n)',
  },
  {
    id: 'quick',
    name: 'Quick Sort',
    description: 'Partition-based sorting',
    complexity: 'O(n log n)',
  },
  {
    id: 'insertion',
    name: 'Insertion Sort',
    description: 'Build sorted array incrementally',
    complexity: 'O(n²)',
  },
]

export function Sidebar({ selectedAlgorithm, onSelectAlgorithm, user }: SidebarProps) {
  const [achievementsOpen, setAchievementsOpen] = useState(false)

  return (
    <>
      <AchievementsModal
        open={achievementsOpen}
        onOpenChange={setAchievementsOpen}
        userId={user?.id}
      />
      <aside className="w-64 border-r border-border bg-background overflow-y-auto">
        <div className="p-6 space-y-8">
          {/* Algorithms Section */}
          <div>
            <h2 className="text-sm font-semibold text-foreground mb-4">Sorting Algorithms</h2>
            <div className="space-y-2">
              {algorithms.map((algo) => (
                <button
                  key={algo.id}
                  onClick={() => onSelectAlgorithm(algo.id as any)}
                  className={cn(
                    'w-full text-left p-3 rounded-lg transition-colors border',
                    selectedAlgorithm === algo.id
                      ? 'bg-primary/10 border-primary text-primary'
                      : 'bg-background border-border hover:bg-accent text-foreground',
                  )}
                >
                  <div className="font-medium text-sm">{algo.name}</div>
                  <div className="text-xs text-muted-foreground mt-1">{algo.description}</div>
                  <div className="text-xs font-mono text-accent mt-2">{algo.complexity}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Learning Resources */}
          <div>
            <h2 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Resources
            </h2>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start text-sm bg-transparent">
                Algorithm Guide
              </Button>
              <Button variant="outline" className="w-full justify-start text-sm bg-transparent">
                Complexity Analysis
              </Button>
              <Button variant="outline" className="w-full justify-start text-sm bg-transparent">
                Best Practices
              </Button>
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h2 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              Progress
            </h2>
            <Button
              onClick={() => setAchievementsOpen(true)}
              className="w-full bg-accent/20 hover:bg-accent/30 text-accent border border-accent/50"
            >
              View Achievements
            </Button>
          </div>

          {/* Settings */}
          <div className="pt-4 border-t border-border">
            <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
              <Settings className="w-4 h-4" />
              Settings
            </Button>
          </div>
        </div>
      </aside>
    </>
  )
}
