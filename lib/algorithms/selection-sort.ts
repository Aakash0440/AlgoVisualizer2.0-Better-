export interface SortStep {
  array: number[]
  comparing: number[]
  sorted: number[]
  swaps: number
  comparisons: number
}

export function generateSelectionSortSteps(inputArray: number[]): SortStep[] {
  const array = [...inputArray]
  const steps: SortStep[] = []
  let comparisons = 0
  let swaps = 0

  for (let i = 0; i < array.length; i++) {
    let minIdx = i
    const comparing = [i]

    for (let j = i + 1; j < array.length; j++) {
      comparisons++
      comparing.push(j)
      steps.push({
        array: [...array],
        comparing: [...comparing],
        sorted: Array.from({ length: i }, (_, idx) => idx),
        swaps,
        comparisons,
      })
      comparing.pop()

      if (array[j] < array[minIdx]) {
        minIdx = j
      }
    }

    if (minIdx !== i) {
      [array[i], array[minIdx]] = [array[minIdx], array[i]]
      swaps++
    }

    steps.push({
      array: [...array],
      comparing: [],
      sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
      swaps,
      comparisons,
    })
  }

  return steps
}
