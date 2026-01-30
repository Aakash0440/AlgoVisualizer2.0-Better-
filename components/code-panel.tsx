'use client'

import { Code2 } from 'lucide-react'

interface CodePanelProps {
  algorithm: string
}

const algorithmsCode: Record<string, string> = {
  bubble: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap
        [arr[j], arr[j + 1]] = 
          [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}`,
  merge: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  while (left.length && right.length) {
    if (left[0] <= right[0]) {
      result.push(left.shift());
    } else {
      result.push(right.shift());
    }
  }
  return result.concat(left, right);
}`,
  quick: `function quickSort(arr) {
  if (arr.length <= 1) return arr;
  
  const pivot = arr[0];
  const left = arr.slice(1)
    .filter(x => x < pivot);
  const right = arr.slice(1)
    .filter(x => x >= pivot);
  
  return [
    ...quickSort(left),
    pivot,
    ...quickSort(right)
  ];
}`,
  insertion: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`,
}

export function CodePanel({ algorithm }: CodePanelProps) {
  const code = algorithmsCode[algorithm] || algorithmsCode.bubble

  return (
    <div className="h-full flex flex-col bg-background border-b border-border">
      <div className="flex items-center gap-2 p-4 border-b border-border">
        <Code2 className="w-4 h-4 text-primary" />
        <h3 className="font-semibold text-foreground">Code</h3>
      </div>
      <pre className="flex-1 overflow-auto p-4 font-mono text-sm text-foreground bg-muted/50 rounded">
        <code>{code}</code>
      </pre>
    </div>
  )
}
