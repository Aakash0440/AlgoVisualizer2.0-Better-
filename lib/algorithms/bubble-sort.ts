export interface SortStep {
  array: number[]
  comparisons: number
  swaps: number
  comparing: number[]
  sorted: number[]
  highlighted: number[]
}

export function generateBubbleSortSteps(arr: number[]): SortStep[] {
  const steps: SortStep[] = []
  const array = [...arr]
  let comparisons = 0
  let swaps = 0

  // Initial state
  steps.push({
    array: [...array],
    comparisons: 0,
    swaps: 0,
    comparing: [],
    sorted: [],
    highlighted: [],
  })

  const n = array.length

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++

      steps.push({
        array: [...array],
        comparisons,
        swaps,
        comparing: [j, j + 1],
        sorted: Array.from({ length: n - i }, (_, k) => n - 1 - k),
        highlighted: [],
      })

      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]]
        swaps++

        steps.push({
          array: [...array],
          comparisons,
          swaps,
          comparing: [],
          sorted: Array.from({ length: n - i }, (_, k) => n - 1 - k),
          highlighted: [j, j + 1],
        })
      }
    }
  }

  steps.push({
    array: [...array],
    comparisons,
    swaps,
    comparing: [],
    sorted: Array.from({ length: n }, (_, i) => i),
    highlighted: [],
  })

  return steps
}
