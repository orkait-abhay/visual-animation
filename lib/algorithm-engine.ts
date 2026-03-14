// Algorithm execution engine with step-by-step tracking
export interface ExecutionStep {
  stepNumber: number;
  lineNumber: number;
  variables: Record<string, unknown>;
  arrayState: ArrayElementState[];
  activeComparisons: number[];
  sortedIndices: number[];
  invariant: string;
  description: string;
}

export interface ArrayElementState {
  value: number;
  state: 'default' | 'sorted' | 'active' | 'comparing' | 'searching';
}

export interface AlgorithmExecution {
  algorithmName: string;
  pseudocode: string[];
  steps: ExecutionStep[];
  totalSteps: number;
  timeComplexity: string;
  spaceComplexity: string;
}

export class SelectionSortEngine {
  static generateSteps(arr: number[]): AlgorithmExecution {
    const steps: ExecutionStep[] = [];
    let stepNumber = 0;
    const workingArr = [...arr];
    const arrayLength = workingArr.length;
    const sortedIndices: number[] = [];
    const pseudocode = [
      'function selectionSort(arr):',
      '    for i = 0 to arr.length - 2:',
      '        minIdx = i',
      '        for j = i + 1 to arr.length - 1:',
      '            if arr[j] < arr[minIdx]:',
      '                minIdx = j',
      '        swap(arr[i], arr[minIdx])',
      '    return arr'
    ];

    // Initial state
    steps.push({
      stepNumber: stepNumber++,
      lineNumber: 0,
      variables: { i: null, minIdx: null, j: null, temp: null },
      arrayState: workingArr.map(v => ({ value: v, state: 'default' })),
      activeComparisons: [],
      sortedIndices: [],
      invariant: 'Array is unsorted',
      description: 'Starting selection sort algorithm'
    });

    // Main loop
    for (let i = 0; i < arrayLength - 1; i++) {
      // Line 2: for i = 0 to arr.length - 2
      steps.push({
        stepNumber: stepNumber++,
        lineNumber: 1,
        variables: { i, minIdx: null, j: null, temp: null },
        arrayState: workingArr.map((v, idx) => ({
          value: v,
          state: sortedIndices.includes(idx) ? 'sorted' : idx === i ? 'active' : 'default'
        })),
        activeComparisons: [i],
        sortedIndices,
        invariant: `Array[0..${i - 1}] is sorted`,
        description: `Outer loop iteration: i = ${i}`
      });

      // Line 3: minIdx = i
      let minIdx = i;
      steps.push({
        stepNumber: stepNumber++,
        lineNumber: 2,
        variables: { i, minIdx, j: null, temp: null },
        arrayState: workingArr.map((v, idx) => ({
          value: v,
          state: sortedIndices.includes(idx) ? 'sorted' : idx === i ? 'active' : 'default'
        })),
        activeComparisons: [i],
        sortedIndices,
        invariant: `Array[0..${i - 1}] is sorted`,
        description: `Set minIdx = ${minIdx}`
      });

      // Inner loop
      for (let j = i + 1; j < arrayLength; j++) {
        // Line 4: for j = i + 1 to arr.length - 1
        steps.push({
          stepNumber: stepNumber++,
          lineNumber: 3,
          variables: { i, minIdx, j, temp: null },
          arrayState: workingArr.map((v, idx) => ({
            value: v,
            state: sortedIndices.includes(idx)
              ? 'sorted'
              : idx === i || idx === minIdx
                ? 'active'
                : idx === j
                  ? 'comparing'
                  : 'default'
          })),
          activeComparisons: [i, minIdx, j],
          sortedIndices,
          invariant: `Array[0..${i - 1}] is sorted`,
          description: `Inner loop: j = ${j}`
        });

        // Line 5: if arr[j] < arr[minIdx]
        steps.push({
          stepNumber: stepNumber++,
          lineNumber: 4,
          variables: { i, minIdx, j, temp: null },
          arrayState: workingArr.map((v, idx) => ({
            value: v,
            state: sortedIndices.includes(idx)
              ? 'sorted'
              : idx === i || idx === minIdx
                ? 'active'
                : idx === j
                  ? 'comparing'
                  : 'default'
          })),
          activeComparisons: [minIdx, j],
          sortedIndices,
          invariant: `Array[0..${i - 1}] is sorted`,
          description: `Comparing arr[${j}] = ${workingArr[j]} with arr[${minIdx}] = ${workingArr[minIdx]}`
        });

        if (workingArr[j] < workingArr[minIdx]) {
          minIdx = j;
          // Line 6: minIdx = j
          steps.push({
            stepNumber: stepNumber++,
            lineNumber: 5,
            variables: { i, minIdx, j, temp: null },
            arrayState: workingArr.map((v, idx) => ({
              value: v,
              state: sortedIndices.includes(idx)
                ? 'sorted'
                : idx === i || idx === minIdx
                  ? 'active'
                  : 'default'
            })),
            activeComparisons: [i, minIdx],
            sortedIndices,
            invariant: `Array[0..${i - 1}] is sorted`,
            description: `Found smaller element at ${j}, minIdx = ${minIdx}`
          });
        }
      }

      // Line 7: swap(arr[i], arr[minIdx])
      if (i !== minIdx) {
        steps.push({
          stepNumber: stepNumber++,
          lineNumber: 6,
          variables: { i, minIdx, j: arrayLength - 1, temp: workingArr[i] },
          arrayState: workingArr.map((v, idx) => ({
            value: v,
            state: sortedIndices.includes(idx) ? 'sorted' : idx === i || idx === minIdx ? 'comparing' : 'default'
          })),
          activeComparisons: [i, minIdx],
          sortedIndices,
          invariant: `Array[0..${i - 1}] is sorted`,
          description: `Swapping arr[${i}] = ${workingArr[i]} with arr[${minIdx}] = ${workingArr[minIdx]}`
        });

        // Perform swap
        [workingArr[i], workingArr[minIdx]] = [workingArr[minIdx], workingArr[i]];
      }

      sortedIndices.push(i);

      // After swap state
      steps.push({
        stepNumber: stepNumber++,
        lineNumber: 6,
        variables: { i, minIdx, j: arrayLength - 1, temp: null },
        arrayState: workingArr.map((v, idx) => ({
          value: v,
          state: sortedIndices.includes(idx) ? 'sorted' : 'default'
        })),
        activeComparisons: [],
        sortedIndices: [...sortedIndices],
        invariant: `Array[0..${i}] is sorted`,
        description: `Iteration complete. Element at position ${i} is now in correct position.`
      });
    }

    // Final state
    sortedIndices.push(arrayLength - 1);
    steps.push({
      stepNumber: stepNumber++,
      lineNumber: 7,
      variables: { i: arrayLength - 1, minIdx: null, j: null, temp: null },
      arrayState: workingArr.map(v => ({ value: v, state: 'sorted' })),
      activeComparisons: [],
      sortedIndices,
      invariant: 'Entire array is sorted',
      description: 'Selection sort complete!'
    });

    return {
      algorithmName: 'Selection Sort',
      pseudocode,
      steps,
      totalSteps: steps.length,
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)'
    };
  }
}

export class BubbleSortEngine {
  static generateSteps(arr: number[]): AlgorithmExecution {
    const steps: ExecutionStep[] = [];
    let stepNumber = 0;
    const workingArr = [...arr];
    const arrayLength = workingArr.length;
    const sortedIndices: number[] = [];
    const pseudocode = [
      'function bubbleSort(arr):',
      '    for i = 0 to arr.length - 1:',
      '        for j = 0 to arr.length - i - 2:',
      '            if arr[j] > arr[j + 1]:',
      '                swap(arr[j], arr[j + 1])',
      '    return arr'
    ];

    steps.push({
      stepNumber: stepNumber++,
      lineNumber: 0,
      variables: { i: null, j: null, temp: null },
      arrayState: workingArr.map(v => ({ value: v, state: 'default' })),
      activeComparisons: [],
      sortedIndices: [],
      invariant: 'Array is unsorted',
      description: 'Starting bubble sort algorithm'
    });

    for (let i = 0; i < arrayLength; i++) {
      for (let j = 0; j < arrayLength - i - 1; j++) {
        steps.push({
          stepNumber: stepNumber++,
          lineNumber: 2,
          variables: { i, j, temp: null },
          arrayState: workingArr.map((v, idx) => ({
            value: v,
            state:
              sortedIndices.includes(idx) || idx >= arrayLength - i
                ? 'sorted'
                : idx === j || idx === j + 1
                  ? 'comparing'
                  : 'default'
          })),
          activeComparisons: [j, j + 1],
          sortedIndices,
          invariant: `Array[${arrayLength - i}..${arrayLength - 1}] is sorted`,
          description: `Comparing arr[${j}] = ${workingArr[j]} with arr[${j + 1}] = ${workingArr[j + 1]}`
        });

        if (workingArr[j] > workingArr[j + 1]) {
          [workingArr[j], workingArr[j + 1]] = [workingArr[j + 1], workingArr[j]];

          steps.push({
            stepNumber: stepNumber++,
            lineNumber: 4,
            variables: { i, j, temp: workingArr[j] },
            arrayState: workingArr.map((v, idx) => ({
              value: v,
              state:
                sortedIndices.includes(idx) || idx >= arrayLength - i
                  ? 'sorted'
                  : idx === j || idx === j + 1
                    ? 'comparing'
                    : 'default'
            })),
            activeComparisons: [j, j + 1],
            sortedIndices,
            invariant: `Array[${arrayLength - i}..${arrayLength - 1}] is sorted`,
            description: `Swapped arr[${j}] and arr[${j + 1}]`
          });
        }
      }
      sortedIndices.push(arrayLength - i - 1);
    }

    steps.push({
      stepNumber: stepNumber++,
      lineNumber: 5,
      variables: { i: arrayLength - 1, j: 0, temp: null },
      arrayState: workingArr.map(v => ({ value: v, state: 'sorted' })),
      activeComparisons: [],
      sortedIndices: Array.from({ length: arrayLength }, (_, i) => i),
      invariant: 'Entire array is sorted',
      description: 'Bubble sort complete!'
    });

    return {
      algorithmName: 'Bubble Sort',
      pseudocode,
      steps,
      totalSteps: steps.length,
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)'
    };
  }
}

export class InsertionSortEngine {
  static generateSteps(arr: number[]): AlgorithmExecution {
    const steps: ExecutionStep[] = [];
    let stepNumber = 0;
    const workingArr = [...arr];
    const arrayLength = workingArr.length;
    const pseudocode = [
      'function insertionSort(arr):',
      '    for i = 1 to arr.length - 1:',
      '        key = arr[i]',
      '        j = i - 1',
      '        while j >= 0 and arr[j] > key:',
      '            arr[j + 1] = arr[j]',
      '            j = j - 1',
      '        arr[j + 1] = key',
      '    return arr'
    ];

    // Initial state
    steps.push({
      stepNumber: stepNumber++,
      lineNumber: 0,
      variables: { i: null, key: null, j: null },
      arrayState: workingArr.map(v => ({ value: v, state: 'default' })),
      activeComparisons: [],
      sortedIndices: [0], // First element is effectively sorted
      invariant: 'Array[0] is sorted',
      description: 'Starting insertion sort algorithm'
    });

    for (let i = 1; i < arrayLength; i++) {
      // Line 2: for i = 1 to arr.length - 1
      steps.push({
        stepNumber: stepNumber++,
        lineNumber: 1,
        variables: { i, key: null, j: null },
        arrayState: workingArr.map((v, idx) => ({
          value: v,
          state: idx < i ? 'sorted' : idx === i ? 'active' : 'default'
        })),
        activeComparisons: [i],
        sortedIndices: Array.from({ length: i }, (_, k) => k),
        invariant: `Array[0..${i - 1}] is sorted`,
        description: `Processing element at index ${i}`
      });

      // Line 3: key = arr[i]
      const key = workingArr[i];
      steps.push({
        stepNumber: stepNumber++,
        lineNumber: 2,
        variables: { i, key, j: null },
        arrayState: workingArr.map((v, idx) => ({
          value: v,
          state: idx < i ? 'sorted' : idx === i ? 'active' : 'default'
        })),
        activeComparisons: [i],
        sortedIndices: Array.from({ length: i }, (_, k) => k),
        invariant: `Array[0..${i - 1}] is sorted`,
        description: `Set key = ${key}`
      });

      // Line 4: j = i - 1
      let j = i - 1;
      steps.push({
        stepNumber: stepNumber++,
        lineNumber: 3,
        variables: { i, key, j },
        arrayState: workingArr.map((v, idx) => ({
          value: v,
          state: idx < i ? 'sorted' : idx === i ? 'active' : 'default'
        })),
        activeComparisons: [i, j],
        sortedIndices: Array.from({ length: i }, (_, k) => k),
        invariant: `Array[0..${i - 1}] is sorted`,
        description: `Initialize j = ${j}`
      });

      // Line 5: while j >= 0 and arr[j] > key
      while (j >= 0 && workingArr[j] > key) {
        steps.push({
          stepNumber: stepNumber++,
          lineNumber: 4,
          variables: { i, key, j },
          arrayState: workingArr.map((v, idx) => ({
            value: v,
            state: idx < i ? 'sorted' : idx === i ? 'active' : 'default'
          })),
          activeComparisons: [j],
          sortedIndices: Array.from({ length: i }, (_, k) => k),
          invariant: `Array[0..${i - 1}] is sorted`,
          description: `Comparing key (${key}) with arr[${j}] (${workingArr[j]})`
        });

        // Line 6: arr[j + 1] = arr[j]
        workingArr[j + 1] = workingArr[j];
        steps.push({
          stepNumber: stepNumber++,
          lineNumber: 5,
          variables: { i, key, j },
          arrayState: workingArr.map((v, idx) => ({
            value: v,
            state: idx < i + 1 ? 'sorted' : 'default' // Visualization tricky during shift
          })),
          activeComparisons: [j, j+1],
          sortedIndices: Array.from({ length: i }, (_, k) => k), // sorted but momentarily duplicated
          invariant: `Array[0..${i - 1}] is sorted`,
          description: `Moved ${workingArr[j]} to index ${j + 1}`
        });

        // Line 7: j = j - 1
        j = j - 1;
        steps.push({
            stepNumber: stepNumber++,
            lineNumber: 6,
            variables: { i, key, j },
            arrayState: workingArr.map((v, idx) => ({
              value: v,
              state: idx < i + 1 ? 'sorted' : 'default'
            })),
            activeComparisons: [],
            sortedIndices: Array.from({ length: i }, (_, k) => k),
            invariant: `Array[0..${i - 1}] is sorted`,
            description: `Decremented j to ${j}`
          });
      }

       // Compare failure step (if j >= 0)
       if (j >= 0) {
        steps.push({
            stepNumber: stepNumber++,
            lineNumber: 4,
            variables: { i, key, j },
            arrayState: workingArr.map((v, idx) => ({
              value: v,
              state: idx < i + 1 ? 'sorted' : 'default'
            })),
            activeComparisons: [j],
            sortedIndices: Array.from({ length: i }, (_, k) => k),
            invariant: `Array[0..${i - 1}] is sorted`,
            description: `Key (${key}) is >= arr[${j}] (${workingArr[j]}), break loop`
          });
       }

      // Line 8: arr[j + 1] = key
      workingArr[j + 1] = key;
      steps.push({
        stepNumber: stepNumber++,
        lineNumber: 7,
        variables: { i, key, j },
        arrayState: workingArr.map((v, idx) => ({
          value: v,
          state: idx <= i ? 'sorted' : 'default'
        })),
        activeComparisons: [j+1],
        sortedIndices: Array.from({ length: i + 1 }, (_, k) => k),
        invariant: `Array[0..${i}] is sorted`,
        description: `Inserted key (${key}) at position ${j + 1}`
      });
    }

    // Final state
    steps.push({
      stepNumber: stepNumber++,
      lineNumber: 8,
      variables: { i: arrayLength, key: null, j: null },
      arrayState: workingArr.map(v => ({ value: v, state: 'sorted' })),
      activeComparisons: [],
      sortedIndices: Array.from({ length: arrayLength }, (_, k) => k),
      invariant: 'Entire array is sorted',
      description: 'Insertion sort complete!'
    });

    return {
      algorithmName: 'Insertion Sort',
      pseudocode,
      steps,
      totalSteps: steps.length,
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)'
    };
  }
}
