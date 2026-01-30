export interface SortStep {
  array: number[]
  comparing: number[]
  sorted: number[]
  swaps: number
  comparisons: number
}

export function generateShellSortSteps(inputArray: number[]): SortStep[] {
  const array = [...inputArray]
  const steps: SortStep[] = []
  let comparisons = 0
  let swaps = 0

  let gap = Math.floor(array.length / 2)

  while (gap > 0) {
    for (let i = gap; i < array.length; i++) {
      const temp = array[i]
      let j = i

      while (j >= gap && array[j - gap] > temp) {
        comparisons++
        array[j] = array[j - gap]
        swaps++

        steps.push({
          array: [...array],
          comparing: [j, j - gap],
          sorted: [],
          swaps,
          comparisons,
        })

        j -= gap
      }

      array[j] = temp

      steps.push({
        array: [...array],
        comparing: [],
        sorted: [],
        swaps,
        comparisons,
      })
    }

    gap = Math.floor(gap / 2)
  }

  return steps
}
