export interface SearchStep {
  array: number[]
  target: number
  current: number
  prev: number
  comparisons: number
  comparingIndices: number[]
  foundIndex: number | null
}

export function generateJumpSearchSteps(
  inputArray: number[],
  target: number,
): SearchStep[] {
  const array = [...inputArray].sort((a, b) => a - b)
  const steps: SearchStep[] = []
  let comparisons = 0
  const n = array.length
  const step = Math.floor(Math.sqrt(n))

  let prev = 0
  let current = step

  // Find the block where element is present
  while (array[Math.min(current, n) - 1] < target) {
    comparisons++
    prev = current
    current += step

    steps.push({
      array,
      target,
      current,
      prev,
      comparisons,
      comparingIndices: [Math.min(current, n) - 1],
      foundIndex: null,
    })

    if (prev >= n) break
  }

  // Linear search within the block
  let foundIndex: number | null = null
  while (array[prev] < target) {
    comparisons++
    prev++

    steps.push({
      array,
      target,
      current,
      prev,
      comparisons,
      comparingIndices: [prev],
      foundIndex,
    })

    if (prev === Math.min(current, n)) break
  }

  // Check if element is found
  if (array[prev] === target) {
    comparisons++
    foundIndex = prev
  }

  steps.push({
    array,
    target,
    current,
    prev,
    comparisons,
    comparingIndices: [],
    foundIndex,
  })

  return steps
}
