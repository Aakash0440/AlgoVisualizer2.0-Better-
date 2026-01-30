export interface DPStep {
  type: string
  current: number
  memo: Record<number, number>
  computing: number
  completed: number[]
  step: number
}

export function generateFibonacciSteps(n: number): DPStep[] {
  const steps: DPStep[] = []
  const memo: Record<number, number> = {}
  const computing: number[] = []
  const completed: number[] = []
  let step = 0

  function fib(num: number): number {
    if (num in memo) return memo[num]
    if (num <= 1) return num

    computing.push(num)
    step++

    steps.push({
      type: 'fibonacci',
      current: num,
      memo: { ...memo },
      computing: num,
      completed: completed.slice(),
      step,
    })

    computing.pop()
    const result = fib(num - 1) + fib(num - 2)
    memo[num] = result
    completed.push(num)
    step++

    steps.push({
      type: 'fibonacci',
      current: num,
      memo: { ...memo },
      computing: -1,
      completed: completed.slice(),
      step,
    })

    return result
  }

  fib(n)
  return steps
}

export function generateKnapsackSteps(weights: number[], values: number[], capacity: number): DPStep[] {
  const steps: DPStep[] = []
  const n = weights.length
  const dp: number[][] = Array(n + 1)
    .fill(null)
    .map(() => Array(capacity + 1).fill(0))
  let step = 0

  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= capacity; w++) {
      if (weights[i - 1] <= w) {
        dp[i][w] = Math.max(
          values[i - 1] + dp[i - 1][w - weights[i - 1]],
          dp[i - 1][w],
        )
      } else {
        dp[i][w] = dp[i - 1][w]
      }

      step++
      steps.push({
        type: 'knapsack',
        current: i * capacity + w,
        memo: { [i * capacity + w]: dp[i][w] },
        computing: i,
        completed: Array.from({ length: i }, (_, idx) => idx + 1),
        step,
      })
    }
  }

  return steps
}
