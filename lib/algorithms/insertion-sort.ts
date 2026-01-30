import type { SortStep } from './bubble-sort'

export function generateInsertionSortSteps(arr: number[]): SortStep[] {
  const steps: SortStep[] = []
  const array = [...arr]
  let comparisons = 0
  let swaps = 0

  steps.push({
    array: [...array],
    comparisons: 0,
    swaps: 0,
    comparing: [],
    sorted: [0],
    highlighted: [],
  })

  for (let i = 1; i < array.length; i++) {
    const key = array[i]
    let j = i - 1

    while (j >= 0 && array[j] > key) {
      comparisons++

      steps.push({
        array: [...array],
        comparisons,
        swaps,
        comparing: [j, i],
        sorted: Array.from({ length: i }, (_, idx) => idx),
        highlighted: [],
      })

      array[j + 1] = array[j]
      swaps++

      steps.push({
        array: [...array],
        comparisons,
        swaps,
        comparing: [],
        sorted: Array.from({ length: i }, (_, idx) => idx),
        highlighted: [j, j + 1],
      })

      j--
    }

    array[j + 1] = key

    steps.push({
      array: [...array],
      comparisons,
      swaps,
      comparing: [],
      sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
      highlighted: [j + 1],
    })
  }

  steps.push({
    array: [...array],
    comparisons,
    swaps,
    comparing: [],
    sorted: Array.from({ length: array.length }, (_, i) => i),
    highlighted: [],
  })

  return steps
}
