export interface TreeStep {
  type: string
  nodes: number[]
  edges: [number, number][]
  current: number
  order: number[]
  visiting: number[]
  step: number
}

export function generateInorderTraversalSteps(): TreeStep[] {
  const steps: TreeStep[] = []
  const nodes = [1, 2, 3, 4, 5, 6, 7]
  const edges: [number, number][] = [
    [1, 2],
    [1, 3],
    [2, 4],
    [2, 5],
    [3, 6],
    [3, 7],
  ]
  const order: number[] = []
  let step = 0

  function inorder(node: number) {
    if (node === -1) return

    const left = node * 2
    const right = node * 2 + 1

    if (left <= nodes.length) {
      inorder(left)
    }

    order.push(node)
    step++

    steps.push({
      type: 'inorder',
      nodes,
      edges,
      current: node,
      order: order.slice(),
      visiting: [node],
      step,
    })

    if (right <= nodes.length) {
      inorder(right)
    }
  }

  inorder(1)
  return steps
}

export function generatePreorderTraversalSteps(): TreeStep[] {
  const steps: TreeStep[] = []
  const nodes = [1, 2, 3, 4, 5, 6, 7]
  const edges: [number, number][] = [
    [1, 2],
    [1, 3],
    [2, 4],
    [2, 5],
    [3, 6],
    [3, 7],
  ]
  const order: number[] = []
  let step = 0

  function preorder(node: number) {
    if (node === -1) return

    order.push(node)
    step++

    steps.push({
      type: 'preorder',
      nodes,
      edges,
      current: node,
      order: order.slice(),
      visiting: [node],
      step,
    })

    const left = node * 2
    const right = node * 2 + 1

    if (left <= nodes.length) {
      preorder(left)
    }

    if (right <= nodes.length) {
      preorder(right)
    }
  }

  preorder(1)
  return steps
}

export function generateBSTInsertSteps(values: number[]): TreeStep[] {
  const steps: TreeStep[] = []
  const nodes: number[] = []
  const edges: [number, number][] = []
  let step = 0

  const nodeMap: Record<number, number> = {}
  let nodeId = 1

  for (const value of values) {
    if (!nodes.includes(value)) {
      nodes.push(value)
      nodeMap[value] = nodeId++
    }

    step++
    steps.push({
      type: 'bst-insert',
      nodes: nodes.slice(),
      edges: edges.slice(),
      current: value,
      order: [],
      visiting: [value],
      step,
    })
  }

  return steps
}
