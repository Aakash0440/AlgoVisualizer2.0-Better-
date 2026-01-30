export interface SortStep {
  array: number[]
  comparing: number[]
  sorted: number[]
  swaps: number
  comparisons: number
}

export function generateCountingSortSteps(inputArray: number[]): SortStep[] {
  const array = [...inputArray]
  const steps: SortStep[] = []
  let comparisons = 0
  let swaps = 0

  if (array.length === 0) return steps

  const max = Math.max(...array)
  const min = Math.min(...array)
  const range = max - min + 1

  // Count occurrences
  const count = new Array(range).fill(0)
  for (let i = 0; i < array.length; i++) {
    count[array[i] - min]++
  }

  // Modify count array to contain actual positions
  for (let i = 1; i < range; i++) {
    count[i] += count[i - 1]
  }

  // Build output array
  const output = new Array(array.length)
  for (let i = array.length - 1; i >= 0; i--) {
    const index = count[array[i] - min] - 1
    output[index] = array[i]
    count[array[i] - min]--
    swaps++

    steps.push({
      array: output.slice(0, i + 1).concat(array.slice(i + 1)),
      comparing: [i],
      sorted: output.slice(0, i + 1).filter((x) => x !== undefined).map((_, idx) => idx),
      swaps,
      comparisons,
    })
  }

  return steps
}
