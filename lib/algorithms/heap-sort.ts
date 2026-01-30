export interface SortStep {
  array: number[]
  comparing: number[]
  sorted: number[]
  swaps: number
  comparisons: number
}

export function generateHeapSortSteps(inputArray: number[]): SortStep[] {
  const array = [...inputArray]
  const steps: SortStep[] = []
  let comparisons = 0
  let swaps = 0
  const n = array.length

  function heapify(size: number, root: number) {
    let largest = root
    const left = 2 * root + 1
    const right = 2 * root + 2

    if (left < size && array[left] > array[largest]) {
      largest = left
    }

    if (right < size && array[right] > array[largest]) {
      largest = right
    }

    comparisons += 2
    if (largest !== root) {
      [array[root], array[largest]] = [array[largest], array[root]]
      swaps++
      steps.push({
        array: [...array],
        comparing: [root, largest],
        sorted: Array.from({ length: n - size }, (_, i) => n - 1 - i),
        swaps,
        comparisons,
      })
      heapify(size, largest)
    }
  }

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i)
  }

  // Extract elements from heap
  for (let i = n - 1; i > 0; i--) {
    [array[0], array[i]] = [array[i], array[0]]
    swaps++
    steps.push({
      array: [...array],
      comparing: [0, i],
      sorted: Array.from({ length: n - i }, (_, j) => i + j),
      swaps,
      comparisons,
    })
    heapify(i, 0)
  }

  return steps
}
