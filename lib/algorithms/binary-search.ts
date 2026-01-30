export interface SearchStep {
  array: number[]
  target: number
  left: number
  right: number
  mid: number
  comparisons: number
  comparingIndices: number[]
  foundIndex: number | null
}

export function generateBinarySearchSteps(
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
    const mid = Math.floor((left + right) / 2)
    comparisons++

    steps.push({
      array,
      target,
      left,
      right,
      mid,
      comparisons,
      comparingIndices: [mid],
      foundIndex,
    })

    if (array[mid] === target) {
      foundIndex = mid
      steps.push({
        array,
        target,
        left,
        right,
        mid,
        comparisons,
        comparingIndices: [mid],
        foundIndex,
      })
      break
    } else if (array[mid] < target) {
      left = mid + 1
    } else {
      right = mid - 1
    }
  }

  return steps
}
