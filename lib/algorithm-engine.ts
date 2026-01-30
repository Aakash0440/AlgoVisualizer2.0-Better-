import { generateBubbleSortSteps } from './algorithms/bubble-sort'
import { generateSelectionSortSteps } from './algorithms/selection-sort'
import { generateInsertionSortSteps } from './algorithms/insertion-sort'
import { generateMergeSortSteps } from './algorithms/merge-sort'
import { generateQuickSortSteps } from './algorithms/quick-sort'
import { generateHeapSortSteps } from './algorithms/heap-sort'
import { generateCountingSortSteps } from './algorithms/counting-sort'
import { generateRadixSortSteps } from './algorithms/radix-sort'
import { generateBucketSortSteps } from './algorithms/bucket-sort'
import { generateShellSortSteps } from './algorithms/shell-sort'
import { generateLinearSearchSteps } from './algorithms/linear-search'
import { generateBinarySearchSteps } from './algorithms/binary-search'
import { generateTernarySearchSteps } from './algorithms/ternary-search'
import { generateJumpSearchSteps } from './algorithms/jump-search'
import { generateDFSSteps, generateBFSSteps } from './algorithms/graph-algorithms'
import { generateFibonacciSteps, generateKnapsackSteps } from './algorithms/dp-algorithms'
import {
  generateNaivePatternMatchingSteps,
  generateKMPSteps,
} from './algorithms/string-algorithms'
import {
  generateInorderTraversalSteps,
  generatePreorderTraversalSteps,
  generateBSTInsertSteps,
} from './algorithms/tree-algorithms'
import {
  generateNQueensSteps,
  generateRatInMazeSteps,
} from './algorithms/backtracking-algorithms'

export type AlgorithmStep = any

export function generateSteps(
  algorithmId: string,
  options: {
    arraySize?: number
    target?: number
    nodeCount?: number
    n?: number
    weights?: number[]
    values?: number[]
    capacity?: number
    text?: string
    pattern?: string
  } = {},
): AlgorithmStep[] {
  const {
    arraySize = 20,
    target = 50,
    nodeCount = 10,
    n = 6,
    weights = [2, 3, 4, 5],
    values = [3, 4, 5, 6],
    capacity = 5,
    text = 'ABABDABACDABABCABAB',
    pattern = 'ABABCABAB',
  } = options

  // Sorting Algorithms
  if (algorithmId === 'bubble-sort') {
    const array = Array.from({ length: arraySize }, () =>
      Math.floor(Math.random() * 100) + 1,
    )
    return generateBubbleSortSteps(array)
  }

  if (algorithmId === 'selection-sort') {
    const array = Array.from({ length: arraySize }, () =>
      Math.floor(Math.random() * 100) + 1,
    )
    return generateSelectionSortSteps(array)
  }

  if (algorithmId === 'insertion-sort') {
    const array = Array.from({ length: arraySize }, () =>
      Math.floor(Math.random() * 100) + 1,
    )
    return generateInsertionSortSteps(array)
  }

  if (algorithmId === 'merge-sort') {
    const array = Array.from({ length: arraySize }, () =>
      Math.floor(Math.random() * 100) + 1,
    )
    return generateMergeSortSteps(array)
  }

  if (algorithmId === 'quick-sort') {
    const array = Array.from({ length: arraySize }, () =>
      Math.floor(Math.random() * 100) + 1,
    )
    return generateQuickSortSteps(array)
  }

  if (algorithmId === 'heap-sort') {
    const array = Array.from({ length: arraySize }, () =>
      Math.floor(Math.random() * 100) + 1,
    )
    return generateHeapSortSteps(array)
  }

  if (algorithmId === 'counting-sort') {
    const array = Array.from({ length: arraySize }, () =>
      Math.floor(Math.random() * 50) + 1,
    )
    return generateCountingSortSteps(array)
  }

  if (algorithmId === 'radix-sort') {
    const array = Array.from({ length: arraySize }, () =>
      Math.floor(Math.random() * 1000) + 1,
    )
    return generateRadixSortSteps(array)
  }

  if (algorithmId === 'bucket-sort') {
    const array = Array.from({ length: arraySize }, () =>
      Math.floor(Math.random() * 100) + 1,
    )
    return generateBucketSortSteps(array)
  }

  if (algorithmId === 'shell-sort') {
    const array = Array.from({ length: arraySize }, () =>
      Math.floor(Math.random() * 100) + 1,
    )
    return generateShellSortSteps(array)
  }

  // Searching Algorithms
  if (algorithmId === 'linear-search') {
    const array = Array.from({ length: arraySize }, () =>
      Math.floor(Math.random() * 100) + 1,
    )
    return generateLinearSearchSteps(array, target)
  }

  if (algorithmId === 'binary-search') {
    const array = Array.from({ length: arraySize }, () =>
      Math.floor(Math.random() * 100) + 1,
    )
    return generateBinarySearchSteps(array, target)
  }

  if (algorithmId === 'ternary-search') {
    const array = Array.from({ length: arraySize }, () =>
      Math.floor(Math.random() * 100) + 1,
    )
    return generateTernarySearchSteps(array, target)
  }

  if (algorithmId === 'jump-search') {
    const array = Array.from({ length: arraySize }, () =>
      Math.floor(Math.random() * 100) + 1,
    )
    return generateJumpSearchSteps(array, target)
  }

  // Graph Algorithms
  if (algorithmId === 'dfs') {
    return generateDFSSteps(nodeCount, 0)
  }

  if (algorithmId === 'bfs') {
    return generateBFSSteps(nodeCount, 0)
  }

  // DP Algorithms
  if (algorithmId === 'fibonacci') {
    return generateFibonacciSteps(n)
  }

  if (algorithmId === 'knapsack') {
    return generateKnapsackSteps(weights, values, capacity)
  }

  // String Algorithms
  if (algorithmId === 'naive-pattern') {
    return generateNaivePatternMatchingSteps(text, pattern)
  }

  if (algorithmId === 'kmp') {
    return generateKMPSteps(text, pattern)
  }

  // Tree Algorithms
  if (algorithmId === 'inorder') {
    return generateInorderTraversalSteps()
  }

  if (algorithmId === 'preorder') {
    return generatePreorderTraversalSteps()
  }

  if (algorithmId === 'bst-insert') {
    return generateBSTInsertSteps([15, 10, 20, 8, 12, 17, 25])
  }

  // Backtracking Algorithms
  if (algorithmId === 'n-queens') {
    return generateNQueensSteps(n)
  }

  if (algorithmId === 'rat-maze') {
    return generateRatInMazeSteps(n)
  }

  return []
}
