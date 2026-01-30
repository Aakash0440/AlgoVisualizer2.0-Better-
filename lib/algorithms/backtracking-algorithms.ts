export interface BacktrackingStep {
  type: string
  board: (number | string)[][]
  current: number[]
  solutions: number[][]
  step: number
  message: string
}

export function generateNQueensSteps(n: number): BacktrackingStep[] {
  const steps: BacktrackingStep[] = []
  const board: (number | string)[][] = Array(n)
    .fill(null)
    .map(() => Array(n).fill(0))
  const solutions: number[][] = []
  let step = 0

  function isSafe(row: number, col: number): boolean {
    // Check row
    for (let i = 0; i < col; i++) {
      if (board[row][i] === 'Q') return false
    }

    // Check diagonal
    for (let i = row, j = col; i >= 0 && j >= 0; i--, j--) {
      if (board[i][j] === 'Q') return false
    }

    for (let i = row, j = col; i < n && j >= 0; i++, j--) {
      if (board[i][j] === 'Q') return false
    }

    return true
  }

  function solve(col: number) {
    if (col === n) {
      solutions.push([...board.flat()])
      return
    }

    for (let row = 0; row < n; row++) {
      if (isSafe(row, col)) {
        board[row][col] = 'Q'
        step++

        steps.push({
          type: 'n-queens',
          board: board.map((r) => [...r]),
          current: [row, col],
          solutions: solutions.map((s) => [...s]),
          step,
          message: `Placing queen at row ${row}, col ${col}`,
        })

        solve(col + 1)
        board[row][col] = 0
      }
    }
  }

  solve(0)
  return steps
}

export function generateRatInMazeSteps(size: number): BacktrackingStep[] {
  const steps: BacktrackingStep[] = []
  const board: (number | string)[][] = Array(size)
    .fill(null)
    .map(() => Array(size).fill(0))
  board[0][0] = 'R'
  const path: number[][] = []
  let step = 0

  function solve(row: number, col: number): boolean {
    if (row === size - 1 && col === size - 1) {
      step++
      steps.push({
        type: 'rat-maze',
        board: board.map((r) => [...r]),
        current: [row, col],
        solutions: [path.slice()],
        step,
        message: 'Reached the end!',
      })
      return true
    }

    // Try moving right
    if (col + 1 < size && board[row][col + 1] === 0) {
      board[row][col + 1] = 'R'
      path.push([row, col + 1])
      step++

      steps.push({
        type: 'rat-maze',
        board: board.map((r) => [...r]),
        current: [row, col + 1],
        solutions: [path.slice()],
        step,
        message: `Moving right to (${row}, ${col + 1})`,
      })

      if (solve(row, col + 1)) return true

      path.pop()
      board[row][col + 1] = 0
    }

    // Try moving down
    if (row + 1 < size && board[row + 1][col] === 0) {
      board[row + 1][col] = 'R'
      path.push([row + 1, col])
      step++

      steps.push({
        type: 'rat-maze',
        board: board.map((r) => [...r]),
        current: [row + 1, col],
        solutions: [path.slice()],
        step,
        message: `Moving down to (${row + 1}, ${col})`,
      })

      if (solve(row + 1, col)) return true

      path.pop()
      board[row + 1][col] = 0
    }

    return false
  }

  solve(0, 0)
  return steps
}
