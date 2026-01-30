export type AlgorithmCategory =
  | 'sorting'
  | 'searching'
  | 'graph'
  | 'dp'
  | 'string'
  | 'tree'
  | 'backtracking'

export interface AlgorithmInfo {
  id: string
  name: string
  category: AlgorithmCategory
  description: string
  complexity: {
    time: string
    space: string
  }
  difficulty: 'Easy' | 'Medium' | 'Hard'
  learningTips: string[]
}

export const ALGORITHMS: Record<string, AlgorithmInfo> = {
  // Sorting Algorithms
  'bubble-sort': {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'sorting',
    description: 'Simple algorithm that repeatedly steps through and swaps adjacent elements',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    difficulty: 'Easy',
    learningTips: [
      'Largest elements "bubble" to the end',
      'Compare adjacent pairs',
      'Multiple passes needed',
      'Good for learning basics',
    ],
  },
  'selection-sort': {
    id: 'selection-sort',
    name: 'Selection Sort',
    category: 'sorting',
    description: 'Divides array into sorted and unsorted parts, repeatedly finds minimum',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    difficulty: 'Easy',
    learningTips: [
      'Find minimum element each iteration',
      'Swap with leftmost unsorted position',
      'Always O(n²) comparisons',
      'Fewer swaps than bubble sort',
    ],
  },
  'insertion-sort': {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    category: 'sorting',
    description: 'Builds sorted array one item at a time by inserting elements in order',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    difficulty: 'Easy',
    learningTips: [
      'Like sorting playing cards',
      'Efficient for small datasets',
      'Adaptive to nearly sorted data',
      'Stable sort algorithm',
    ],
  },
  'merge-sort': {
    id: 'merge-sort',
    name: 'Merge Sort',
    category: 'sorting',
    description: 'Divide-and-conquer algorithm that divides, sorts, and merges subarrays',
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    difficulty: 'Medium',
    learningTips: [
      'Divide problem into smaller parts',
      'Merge sorted subarrays',
      'Consistent O(n log n) performance',
      'Stable sort',
    ],
  },
  'quick-sort': {
    id: 'quick-sort',
    name: 'Quick Sort',
    category: 'sorting',
    description: 'Divide-and-conquer using pivot element to partition array',
    complexity: { time: 'O(n log n) avg', space: 'O(log n)' },
    difficulty: 'Medium',
    learningTips: [
      'Choose a pivot element',
      'Partition around pivot',
      'Recursively sort partitions',
      'Very efficient in practice',
    ],
  },
  'heap-sort': {
    id: 'heap-sort',
    name: 'Heap Sort',
    category: 'sorting',
    description: 'Uses heap data structure to find maximum and build sorted array',
    complexity: { time: 'O(n log n)', space: 'O(1)' },
    difficulty: 'Medium',
    learningTips: [
      'Build max heap first',
      'Extract max element repeatedly',
      'Guaranteed O(n log n)',
      'In-place sorting',
    ],
  },
  'counting-sort': {
    id: 'counting-sort',
    name: 'Counting Sort',
    category: 'sorting',
    description: 'Non-comparison sort that counts occurrences of each value',
    complexity: { time: 'O(n + k)', space: 'O(k)' },
    difficulty: 'Medium',
    learningTips: [
      'Count element frequencies',
      'Works for integer ranges',
      'Linear time complexity',
      'Not comparison-based',
    ],
  },
  'radix-sort': {
    id: 'radix-sort',
    name: 'Radix Sort',
    category: 'sorting',
    description: 'Sorts numbers digit by digit using counting sort as subroutine',
    complexity: { time: 'O(d * n)', space: 'O(n)' },
    difficulty: 'Hard',
    learningTips: [
      'Process digits from least significant',
      'Uses stable sub-algorithm',
      'Efficient for large datasets',
      'Works with integers',
    ],
  },
  'bucket-sort': {
    id: 'bucket-sort',
    name: 'Bucket Sort',
    category: 'sorting',
    description: 'Distributes elements into buckets then sorts each bucket',
    complexity: { time: 'O(n + k)', space: 'O(n + k)' },
    difficulty: 'Medium',
    learningTips: [
      'Distribute to buckets based on value range',
      'Sort individual buckets',
      'Combine sorted buckets',
      'Good for distributed data',
    ],
  },
  'shell-sort': {
    id: 'shell-sort',
    name: 'Shell Sort',
    category: 'sorting',
    description: 'Generalization of insertion sort that sorts elements at gap intervals',
    complexity: { time: 'O(n log n) avg', space: 'O(1)' },
    difficulty: 'Medium',
    learningTips: [
      'Uses gap sequence',
      'Reduce gap with each pass',
      'Faster than insertion sort',
      'In-place sorting',
    ],
  },

  // Searching Algorithms
  'linear-search': {
    id: 'linear-search',
    name: 'Linear Search',
    category: 'searching',
    description: 'Sequentially checks each element until target is found',
    complexity: { time: 'O(n)', space: 'O(1)' },
    difficulty: 'Easy',
    learningTips: [
      'Simplest search algorithm',
      'Works on unsorted arrays',
      'Check each element in order',
      'Best for small arrays',
    ],
  },
  'binary-search': {
    id: 'binary-search',
    name: 'Binary Search',
    category: 'searching',
    description: 'Efficiently searches sorted array by repeatedly halving search space',
    complexity: { time: 'O(log n)', space: 'O(1)' },
    difficulty: 'Easy',
    learningTips: [
      'Requires sorted array',
      'Compare middle element',
      'Eliminate half with each step',
      'Exponentially reduces search space',
    ],
  },
  'ternary-search': {
    id: 'ternary-search',
    name: 'Ternary Search',
    category: 'searching',
    description: 'Divides sorted array into three parts to find target',
    complexity: { time: 'O(log₃ n)', space: 'O(1)' },
    difficulty: 'Medium',
    learningTips: [
      'Split into three parts',
      'Compare at two midpoints',
      'Faster than binary for some cases',
      'Requires sorted data',
    ],
  },
  'jump-search': {
    id: 'jump-search',
    name: 'Jump Search',
    category: 'searching',
    description: 'Searches sorted array by jumping ahead, then linear search',
    complexity: { time: 'O(√n)', space: 'O(1)' },
    difficulty: 'Easy',
    learningTips: [
      'Jump by fixed intervals',
      'Find containing block',
      'Linear search within block',
      'Balanced between linear and binary',
    ],
  },

  // Graph Algorithms
  'dfs': {
    id: 'dfs',
    name: 'Depth-First Search',
    category: 'graph',
    description: 'Explores graph by going as deep as possible before backtracking',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    difficulty: 'Medium',
    learningTips: [
      'Use stack or recursion',
      'Visit nodes depth-wise',
      'Mark visited nodes',
      'Good for topological sort',
    ],
  },
  'bfs': {
    id: 'bfs',
    name: 'Breadth-First Search',
    category: 'graph',
    description: 'Explores graph level by level, visiting all neighbors before going deeper',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    difficulty: 'Medium',
    learningTips: [
      'Use queue for exploration',
      'Visit nodes level-wise',
      'Find shortest paths',
      'Useful for unweighted graphs',
    ],
  },

  // Dynamic Programming
  'fibonacci': {
    id: 'fibonacci',
    name: 'Fibonacci (DP)',
    category: 'dp',
    description: 'Calculates Fibonacci numbers efficiently using memoization',
    complexity: { time: 'O(n)', space: 'O(n)' },
    difficulty: 'Easy',
    learningTips: [
      'Store computed results',
      'Avoid recalculation',
      'Compare recursive vs DP',
      'Understand overlapping subproblems',
    ],
  },
  'knapsack': {
    id: 'knapsack',
    name: '0/1 Knapsack (DP)',
    category: 'dp',
    description: 'Solves classic knapsack problem using dynamic programming',
    complexity: { time: 'O(nW)', space: 'O(nW)' },
    difficulty: 'Hard',
    learningTips: [
      'Optimize value within weight limit',
      'Build DP table bottom-up',
      'Make or skip decisions',
      'Classic DP problem',
    ],
  },

  // String Algorithms
  'naive-pattern': {
    id: 'naive-pattern',
    name: 'Naive Pattern Matching',
    category: 'string',
    description: 'Simple pattern matching by checking all positions in text',
    complexity: { time: 'O(m*n)', space: 'O(1)' },
    difficulty: 'Easy',
    learningTips: [
      'Check pattern at each position',
      'Simple but not efficient',
      'Good for understanding basics',
      'Worst case: many comparisons',
    ],
  },
  'kmp': {
    id: 'kmp',
    name: 'KMP Pattern Matching',
    category: 'string',
    description: 'Efficient pattern matching using failure function',
    complexity: { time: 'O(m + n)', space: 'O(m)' },
    difficulty: 'Hard',
    learningTips: [
      'Build failure function',
      'Avoid redundant comparisons',
      'Linear time complexity',
      'Handle borders efficiently',
    ],
  },

  // Tree Algorithms
  'inorder': {
    id: 'inorder',
    name: 'Inorder Traversal',
    category: 'tree',
    description: 'Visits left subtree, current node, then right subtree',
    complexity: { time: 'O(n)', space: 'O(h)' },
    difficulty: 'Easy',
    learningTips: [
      'Left-Root-Right order',
      'BST inorder gives sorted output',
      'Recursive or stack-based',
      'Useful for BST operations',
    ],
  },
  'preorder': {
    id: 'preorder',
    name: 'Preorder Traversal',
    category: 'tree',
    description: 'Visits current node before subtrees (root-left-right)',
    complexity: { time: 'O(n)', space: 'O(h)' },
    difficulty: 'Easy',
    learningTips: [
      'Root-Left-Right order',
      'Visit node first',
      'Good for copying tree',
      'Recursive traversal',
    ],
  },

  // Backtracking Algorithms
  'n-queens': {
    id: 'n-queens',
    name: 'N-Queens Problem',
    category: 'backtracking',
    description: 'Places N queens on chessboard so no two attack each other',
    complexity: { time: 'O(N!)', space: 'O(N)' },
    difficulty: 'Hard',
    learningTips: [
      'Try and backtrack on conflict',
      'Check constraints for safety',
      'Explore all possibilities',
      'Classic backtracking problem',
    ],
  },
  'rat-maze': {
    id: 'rat-maze',
    name: 'Rat in a Maze',
    category: 'backtracking',
    description: 'Finds path for rat from start to exit in a maze',
    complexity: { time: 'O(4^(n²))', space: 'O(n²)' },
    difficulty: 'Hard',
    learningTips: [
      'Try each direction',
      'Backtrack if dead end',
      'Mark visited cells',
      'Find any valid path',
    ],
  },
}

export function getAlgorithmsByCategory(
  category: AlgorithmCategory,
): AlgorithmInfo[] {
  return Object.values(ALGORITHMS).filter((algo) => algo.category === category)
}

export function getAllCategories(): AlgorithmCategory[] {
  return [
    'sorting',
    'searching',
    'graph',
    'dp',
    'string',
    'tree',
    'backtracking',
  ]
}
