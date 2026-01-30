'use client'

import { useState } from 'react'
import {
  ALGORITHMS,
  getAllCategories,
  getAlgorithmsByCategory,
  type AlgorithmCategory,
} from '@/lib/algorithm-catalog'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'

interface AlgorithmSelectorProps {
  onSelect: (algorithmId: string) => void
  selectedId: string
}

const categoryLabels: Record<AlgorithmCategory, string> = {
  sorting: 'Sorting',
  searching: 'Searching',
  graph: 'Graph',
  dp: 'Dynamic Programming',
  string: 'String',
  tree: 'Tree',
  backtracking: 'Backtracking',
}

const categoryIcons: Record<AlgorithmCategory, string> = {
  sorting: '↕️',
  searching: '🔍',
  graph: '🕸️',
  dp: '📊',
  string: '📝',
  tree: '🌳',
  backtracking: '⏮️',
}

export function AlgorithmSelector({
  onSelect,
  selectedId,
}: AlgorithmSelectorProps) {
  const categories = getAllCategories()

  return (
    <div className="w-full h-full flex flex-col bg-background">
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-bold text-foreground">Algorithms</h2>
        <p className="text-xs text-muted-foreground mt-1">
          {Object.keys(ALGORITHMS).length} algorithms to learn
        </p>
      </div>

      <Tabs defaultValue={categories[0]} className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="w-full rounded-none border-b border-border px-4 py-2 bg-transparent">
          {categories.map((category) => (
            <TabsTrigger
              key={category}
              value={category}
              className="text-xs"
              title={categoryLabels[category]}
            >
              <span className="mr-1">{categoryIcons[category]}</span>
              <span className="hidden sm:inline">{categoryLabels[category]}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((category) => (
          <TabsContent
            key={category}
            value={category}
            className="flex-1 overflow-y-auto p-4 space-y-2"
          >
            {getAlgorithmsByCategory(category).map((algo) => {
              const isSelected = algo.id === selectedId
              return (
                <Button
                  key={algo.id}
                  onClick={() => onSelect(algo.id)}
                  variant={isSelected ? 'default' : 'outline'}
                  className="w-full justify-start h-auto py-3 flex flex-col items-start gap-1"
                >
                  <div className="flex items-center gap-2 w-full">
                    <span className="font-semibold text-sm">{algo.name}</span>
                    <Badge
                      variant={
                        algo.difficulty === 'Easy'
                          ? 'secondary'
                          : algo.difficulty === 'Medium'
                            ? 'default'
                            : 'destructive'
                      }
                      className="ml-auto text-xs"
                    >
                      {algo.difficulty}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground text-left">
                    {algo.description}
                  </p>
                  <div className="flex gap-2 mt-1 text-xs text-muted-foreground">
                    <span>Time: {algo.complexity.time}</span>
                    <span>Space: {algo.complexity.space}</span>
                  </div>
                </Button>
              )
            })}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
