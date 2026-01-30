export interface SortStep {
  array: number[]
  comparing: number[]
  sorted: number[]
  swaps: number
  comparisons: number
}

export function generateRadixSortSteps(inputArray: number[]): SortStep[] {
  const array = [...inputArray]
  const steps: SortStep[] = []
  let comparisons = 0
  let swaps = 0

  if (array.length === 0) return steps

  const max = Math.max(...array)
  let exp = 1

  while (Math.floor(max / exp) > 0) {
    // Counting sort for digits represented by exp
    const count = new Array(10).fill(0)
    const output = new Array(array.length)

    for (let i = 0; i < array.length; i++) {
      const digit = Math.floor(array[i] / exp) % 10
      count[digit]++
    }

    for (let i = 1; i < 10; i++) {
      count[i] += count[i - 1]
    }

    for (let i = array.length - 1; i >= 0; i--) {
      const digit = Math.floor(array[i] / exp) % 10
      output[count[digit] - 1] = array[i]
      count[digit]--
      swaps++

      steps.push({
        array: output.slice(),
        comparing: [i],
        sorted: [],
        swaps,
        comparisons,
      })
    }

    for (let i = 0; i < array.length; i++) {
      array[i] = output[i]
    }

    exp *= 10
  }

  return steps
}
