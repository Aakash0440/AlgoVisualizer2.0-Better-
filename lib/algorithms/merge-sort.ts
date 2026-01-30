import type { SortStep } from './bubble-sort'

export function generateMergeSortSteps(arr: number[]): SortStep[] {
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

  function merge(left: number, mid: number, right: number) {
    const leftArr = array.slice(left, mid + 1)
    const rightArr = array.slice(mid + 1, right + 1)
    let i = 0,
      j = 0,
      k = left

    while (i < leftArr.length && j < rightArr.length) {
      comparisons++

      steps.push({
        array: [...array],
        comparisons,
        swaps,
        comparing: [left + i, mid + 1 + j],
        sorted: [],
        highlighted: [],
      })

      if (leftArr[i] <= rightArr[j]) {
        array[k++] = leftArr[i++]
      } else {
        array[k++] = rightArr[j++]
      }
      swaps++
    }

    while (i < leftArr.length) {
      array[k++] = leftArr[i++]
      swaps++
    }

    while (j < rightArr.length) {
      array[k++] = rightArr[j++]
      swaps++
    }

    steps.push({
      array: [...array],
      comparisons,
      swaps,
      comparing: [],
      sorted: Array.from({ length: right - left + 1 }, (_, idx) => left + idx),
      highlighted: [],
    })
  }

  function mergeSort(left: number, right: number) {
    if (left < right) {
      const mid = Math.floor((left + right) / 2)
      mergeSort(left, mid)
      mergeSort(mid + 1, right)
      merge(left, mid, right)
    }
  }

  mergeSort(0, array.length - 1)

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
