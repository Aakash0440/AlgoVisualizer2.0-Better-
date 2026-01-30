'use client'

import { useEffect, useState } from 'react'
import { Trophy, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Achievement {
  id: string
  name: string
  description: string
  earned_at: string
}

interface AchievementsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  userId: string
}

export function AchievementsModal({ open, onOpenChange, userId }: AchievementsModalProps) {
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!open) return

    const fetchAchievements = async () => {
      try {
        const response = await fetch('/api/progress')
        const data = await response.json()
        setAchievements(data.achievements || [])
      } catch (error) {
        console.error('Failed to fetch achievements:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAchievements()
  }, [open])

  const defaultAchievements = [
    {
      id: 'first_sort',
      name: 'First Sort',
      description: 'Complete your first sorting algorithm',
      earned: achievements.some((a) => a.id === 'first_sort'),
    },
    {
      id: 'all_sorts',
      name: 'Master Sorter',
      description: 'Complete all sorting algorithms',
      earned: achievements.some((a) => a.id === 'all_sorts'),
    },
    {
      id: 'speed_demon',
      name: 'Speed Demon',
      description: 'Complete a sort with 1000+ elements',
      earned: achievements.some((a) => a.id === 'speed_demon'),
    },
  ]

  return (
    <div
      className={`fixed inset-0 z-50 bg-black/50 transition-opacity ${
        open ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      onClick={() => onOpenChange(false)}
    >
      <div
        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 bg-background rounded-lg border border-border p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Achievements</h2>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">Loading...</div>
          ) : defaultAchievements.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No achievements earned yet</div>
          ) : (
            defaultAchievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`p-3 rounded-lg border transition-colors ${
                  achievement.earned
                    ? 'bg-primary/10 border-primary/50'
                    : 'bg-muted/30 border-border opacity-50'
                }`}
              >
                <div className="font-medium text-sm text-foreground">{achievement.name}</div>
                <div className="text-xs text-muted-foreground mt-1">{achievement.description}</div>
                {achievement.earned && (
                  <div className="text-xs text-primary mt-2 font-semibold">✓ Earned</div>
                )}
              </div>
            ))
          )}
        </div>

        <Button
          onClick={() => onOpenChange(false)}
          className="w-full mt-6"
        >
          Close
        </Button>
      </div>
    </div>
  )
}
