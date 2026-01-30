export interface StringStep {
  type: string
  text: string
  pattern: string
  current: number
  comparisons: number
  foundIndices: number[]
  comparing: [number, number] | null
  step: number
}

export function generateNaivePatternMatchingSteps(
  text: string,
  pattern: string,
): StringStep[] {
  const steps: StringStep[] = []
  let comparisons = 0
  const foundIndices: number[] = []
  let step = 0

  for (let i = 0; i <= text.length - pattern.length; i++) {
    let j = 0
    let matching = true

    while (j < pattern.length) {
      comparisons++
      step++

      steps.push({
        type: 'naive-pattern',
        text,
        pattern,
        current: i,
        comparisons,
        foundIndices: foundIndices.slice(),
        comparing: [i + j, j],
        step,
      })

      if (text[i + j] !== pattern[j]) {
        matching = false
        break
      }
      j++
    }

    if (matching) {
      foundIndices.push(i)
    }
  }

  return steps
}

export function generateKMPSteps(text: string, pattern: string): StringStep[] {
  const steps: StringStep[] = []
  let comparisons = 0
  const foundIndices: number[] = []
  let step = 0

  // Build failure function
  const lps = new Array(pattern.length).fill(0)
  let j = 0

  for (let i = 1; i < pattern.length; i++) {
    while (j > 0 && pattern[i] !== pattern[j]) {
      j = lps[j - 1]
    }
    if (pattern[i] === pattern[j]) {
      j++
    }
    lps[i] = j
  }

  // Search for pattern
  j = 0
  for (let i = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pattern[j]) {
      j = lps[j - 1]
    }
    if (text[i] === pattern[j]) {
      j++
    }

    comparisons++
    step++

    steps.push({
      type: 'kmp',
      text,
      pattern,
      current: i,
      comparisons,
      foundIndices: foundIndices.slice(),
      comparing: [i, j],
      step,
    })

    if (j === pattern.length) {
      foundIndices.push(i - pattern.length + 1)
      j = lps[j - 1]
    }
  }

  return steps
}
