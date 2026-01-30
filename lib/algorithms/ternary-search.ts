export interface SearchStep {
  array: number[]
  target: number
  left: number
  right: number
  mid1: number
  mid2: number
  comparisons: number
  comparingIndices: number[]
  foundIndex: number | null
}

export function generateTernarySearchSteps(
  inputArray: number[],
  target: number,
): SearchStep[] {
  const array = [...inputArray].sort((a, b) => a - b)
  const steps: SearchStep[] = []
  let comparisons = 0
  let left = 0
  let right = array.length - 1
  let foundIndex: number | null = null

  while (left <= right) {
    const mid1 = left + Math.floor((right - left) / 3)
    const mid2 = right - Math.floor((right - left) / 3)
    comparisons += 2

    steps.push({
      array,
      target,
      left,
      right,
      mid1,
      mid2,
      comparisons,
      comparingIndices: [mid1, mid2],
      foundIndex,
    })

    if (array[mid1] === target) {
      foundIndex = mid1
      break
    }
    if (array[mid2] === target) {
      foundIndex = mid2
      break
    }

    if (target < array[mid1]) {
      right = mid1 - 1
    } else if (target > array[mid2]) {
      left = mid2 + 1
    } else {
      left = mid1 + 1
      right = mid2 - 1
    }
  }

  steps.push({
    array,
    target,
    left,
    right,
    mid1: 0,
    mid2: 0,
    comparisons,
    comparingIndices: [],
    foundIndex,
  })

  return steps
}
