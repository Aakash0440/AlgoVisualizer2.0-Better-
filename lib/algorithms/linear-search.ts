export interface SearchStep {
  array: number[]
  target: number
  current: number
  comparisons: number
  comparingIndices: number[]
  foundIndex: number | null
}

export function generateLinearSearchSteps(
  inputArray: number[],
  target: number,
): SearchStep[] {
  const array = [...inputArray]
  const steps: SearchStep[] = []
  let comparisons = 0

  for (let i = 0; i < array.length; i++) {
    comparisons++

    steps.push({
      array,
      target,
      current: i,
      comparisons,
      comparingIndices: [i],
      foundIndex: array[i] === target ? i : null,
    })

    if (array[i] === target) {
      break
    }
  }

  return steps
}
