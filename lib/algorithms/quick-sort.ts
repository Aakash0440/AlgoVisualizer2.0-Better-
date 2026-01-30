import type { SortStep } from './bubble-sort'

export function generateQuickSortSteps(arr: number[]): SortStep[] {
  const steps: SortStep[] = []
  const array = [...arr]
  let comparisons = 0
  let swaps = 0

  steps.push({
    array: [...array],
    comparisons: 0,
    swaps: 0,
    comparing: [],
    sorted: [],
    highlighted: [],
  })

  function partition(low: number, high: number): number {
    const pivot = array[high]
    let i = low - 1

    for (let j = low; j < high; j++) {
      comparisons++

      steps.push({
        array: [...array],
        comparisons,
        swaps,
        comparing: [j, high],
        sorted: [],
        highlighted: [],
      })

      if (array[j] < pivot) {
        i++
        ;[array[i], array[j]] = [array[j], array[i]]
        swaps++

        steps.push({
          array: [...array],
          comparisons,
          swaps,
          comparing: [],
          sorted: [],
          highlighted: [i, j],
        })
      }
    }

    ;[array[i + 1], array[high]] = [array[high], array[i + 1]]
    swaps++

    steps.push({
      array: [...array],
      comparisons,
      swaps,
      comparing: [],
      sorted: [],
      highlighted: [i + 1],
    })

    return i + 1
  }

  function quickSort(low: number, high: number) {
    if (low < high) {
      const pi = partition(low, high)
      quickSort(low, pi - 1)
      quickSort(pi + 1, high)
    }
  }

  quickSort(0, array.length - 1)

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
