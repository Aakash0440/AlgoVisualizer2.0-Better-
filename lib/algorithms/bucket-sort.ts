export interface SortStep {
  array: number[]
  comparing: number[]
  sorted: number[]
  swaps: number
  comparisons: number
}

export function generateBucketSortSteps(inputArray: number[]): SortStep[] {
  const array = [...inputArray]
  const steps: SortStep[] = []
  let comparisons = 0
  let swaps = 0

  if (array.length === 0) return steps

  const max = Math.max(...array)
  const min = Math.min(...array)
  const bucketCount = Math.floor(Math.sqrt(array.length))
  const bucketRange = (max - min) / bucketCount || 1

  // Create buckets
  const buckets: number[][] = Array.from({ length: bucketCount }, () => [])

  // Distribute elements into buckets
  for (let i = 0; i < array.length; i++) {
    const bucketIdx = Math.floor((array[i] - min) / bucketRange)
    const idx = Math.min(bucketIdx, bucketCount - 1)
    buckets[idx].push(array[i])
    comparisons++

    steps.push({
      array: array.slice(),
      comparing: [i],
      sorted: [],
      swaps,
      comparisons,
    })
  }

  // Sort individual buckets and concatenate
  let index = 0
  for (let i = 0; i < bucketCount; i++) {
    buckets[i].sort((a, b) => a - b)

    for (let j = 0; j < buckets[i].length; j++) {
      array[index] = buckets[i][j]
      index++
      swaps++

      steps.push({
        array: array.slice(),
        comparing: [],
        sorted: Array.from({ length: index }, (_, idx) => idx),
        swaps,
        comparisons,
      })
    }
  }

  return steps
}
