export interface GraphStep {
  nodes: number[]
  edges: [number, number][]
  visited: number[]
  current: number
  queue: number[]
  order: number[]
  distance: number[]
  step: number
}

export function generateDFSSteps(nodeCount: number, startNode: number): GraphStep[] {
  const steps: GraphStep[] = []
  const visited = new Array(nodeCount).fill(false)
  const order: number[] = []
  const stack: number[] = [startNode]
  let step = 0

  while (stack.length > 0) {
    const node = stack.pop()!
    if (!visited[node]) {
      visited[node] = true
      order.push(node)
      step++

      steps.push({
        nodes: Array.from({ length: nodeCount }, (_, i) => i),
        edges: Array.from({ length: nodeCount }, (_, i) => [
          i,
          (i + 1) % nodeCount,
        ]),
        visited: visited.slice(),
        current: node,
        queue: stack.slice(),
        order: order.slice(),
        distance: new Array(nodeCount).fill(-1),
        step,
      })

      for (let i = nodeCount - 1; i >= 0; i--) {
        if (!visited[i] && Math.abs(i - node) <= 2) {
          stack.push(i)
        }
      }
    }
  }

  return steps
}

export function generateBFSSteps(nodeCount: number, startNode: number): GraphStep[] {
  const steps: GraphStep[] = []
  const visited = new Array(nodeCount).fill(false)
  const queue: number[] = [startNode]
  const order: number[] = []
  const distance = new Array(nodeCount).fill(-1)
  distance[startNode] = 0
  let step = 0

  while (queue.length > 0) {
    const node = queue.shift()!
    if (!visited[node]) {
      visited[node] = true
      order.push(node)
      step++

      steps.push({
        nodes: Array.from({ length: nodeCount }, (_, i) => i),
        edges: Array.from({ length: nodeCount }, (_, i) => [
          i,
          (i + 1) % nodeCount,
        ]),
        visited: visited.slice(),
        current: node,
        queue: queue.slice(),
        order: order.slice(),
        distance: distance.slice(),
        step,
      })

      for (let i = 0; i < nodeCount; i++) {
        if (!visited[i] && Math.abs(i - node) <= 2) {
          if (distance[i] === -1) {
            distance[i] = distance[node] + 1
          }
          queue.push(i)
        }
      }
    }
  }

  return steps
}
