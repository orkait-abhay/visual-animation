export type Difficulty = 'Easy' | 'Medium' | 'Hard'
export type Category = 'Sorting' | 'Searching' | 'Graph' | 'Dynamic Programming' | 'Greedy' | 'Backtracking' | 'Math'

export interface AlgorithmMetadata {
  id: string
  slug: string
  title: string
  category: Category
  difficulty: Difficulty
  description: string
  shortDescription: string
  complexity: {
    time: string
    space: string
  }
  keyPoints: string[]
  code: string
  codeImplementations: {
    python: string
    cpp: string
    java: string
  }
  pseudocode: string[]
  article: string
  image?: string
  tags: string[]
  relatedAlgorithms: string[]
}

export const ALGORITHMS: Record<string, AlgorithmMetadata> = {
  'bubble-sort': {
    id: 'bubble-sort',
    slug: 'bubble-sort',
    title: 'Bubble Sort',
    category: 'Sorting',
    difficulty: 'Easy',
    description: 'Bubble Sort is an elementary sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in wrong order. It is named because smaller elements "bubble" to the top of the list.',
    shortDescription: 'Elementary sorting algorithm that repeatedly steps through the list',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    article: `## Introduction to Bubble Sort

Bubble Sort is one of the simplest sorting algorithms, often used in introductory computer science courses. It works by repeatedly stepping through the list, comparing adjacent elements, and swapping them if they are in the wrong order.

## How It Works

The algorithm gets its name from the way the largest elements "bubble" to the end of the list after each pass. In each iteration:

1. Compare the first element with the second
2. If the first is greater, swap them
3. Move to the next pair and repeat
4. After each complete pass, the largest unsorted element is in its final position

## Algorithm Complexity

- **Time Complexity**: O(n²) - In the worst case, we need n passes, each comparing n elements
- **Space Complexity**: O(1) - Only requires a constant amount of additional space for swapping

## Best and Worst Cases

- **Best Case**: O(n) - When the array is already sorted (with optimization)
- **Worst Case**: O(n²) - When the array is reverse sorted
- **Average Case**: O(n²) - For random data

## Advantages

1. Simple to understand and implement
2. Requires no additional memory (in-place sorting)
3. Stable sorting algorithm (maintains relative order of equal elements)
4. Good for educational purposes

## Disadvantages

1. Very inefficient for large datasets
2. Time complexity of O(n²) is poor compared to modern algorithms
3. Not adaptive - doesn't perform better on partially sorted data
4. Rarely used in practice due to better alternatives

## When to Use

- **Small datasets**: Effective for arrays with fewer than 50 elements
- **Educational purposes**: Great for learning sorting concepts
- **Nearly sorted data**: Can perform well with optimization
- **Memory constraints**: When extra space is not available

## Variations

1. **Optimized Bubble Sort**: Stop if no swaps occur in a pass
2. **Cocktail Shaker Sort**: Bubble sort in both directions
3. **Comb Sort**: Uses gap sequence instead of adjacent comparisons`,
    keyPoints: [
      'Compares adjacent elements',
      'Swaps if in wrong order',
      'Largest element "bubbles" to end',
      'Stable sorting algorithm',
      'In-place sorting',
      'Not suitable for large datasets'
    ],
    code: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}`,
    pseudocode: [
      'procedure bubbleSort(A)',
      '  n = length(A)',
      '  for i = 0 to n-2',
      '    for j = 0 to n-i-2',
      '      if A[j] > A[j+1]',
      '        swap(A[j], A[j+1])',
      '      end if',
      '    end for',
      '  end for',
      'end procedure'
    ],
    tags: ['sorting', 'comparison', 'simple', 'beginner'],
    relatedAlgorithms: ['selection-sort', 'insertion-sort']
  },
  'selection-sort': {
    id: 'selection-sort',
    slug: 'selection-sort',
    title: 'Selection Sort',
    category: 'Sorting',
    difficulty: 'Easy',
    description: 'Selection Sort is a simple sorting algorithm that divides the input list into two parts: sorted and unsorted. It repeatedly finds the minimum element from the unsorted part and places it at the beginning.',
    shortDescription: 'Algorithm that selects the minimum element and places it at the beginning',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    article: `## Introduction to Selection Sort

Selection Sort is a straightforward sorting algorithm that divides the input array into two regions: sorted and unsorted. It works by repeatedly finding the minimum element from the unsorted region and moving it to the sorted region.

## How It Works

The algorithm operates by maintaining a boundary between sorted and unsorted portions:

1. Start with the entire array as unsorted
2. Find the minimum element in the unsorted portion
3. Swap it with the first element of the unsorted portion
4. Move the boundary one position to the right
5. Repeat until the entire array is sorted

## Algorithm Complexity

- **Time Complexity**: O(n²) - We perform (n-1) + (n-2) + ... + 1 = n(n-1)/2 comparisons
- **Space Complexity**: O(1) - Only requires a constant amount of additional space

## Best and Worst Cases

- **Best Case**: O(n²) - Even when array is sorted, we still make comparisons
- **Worst Case**: O(n²) - When the array is reverse sorted
- **Average Case**: O(n²) - For random data

## Advantages

1. Simple and easy to understand
2. In-place sorting (minimal extra memory)
3. Performs well on small datasets
4. Guaranteed number of comparisons: n(n-1)/2
5. Useful when memory write is expensive

## Disadvantages

1. Unstable sorting (doesn't preserve relative order of equal elements)
2. O(n²) time complexity is inefficient for large datasets
3. No optimization possible (always performs the same comparisons)
4. Not adaptive to existing order in the data

## When to Use

- **Small arrays**: Efficient for arrays with fewer than 50 elements
- **Memory-constrained systems**: When you need minimal extra space
- **Write minimization**: When memory writes are expensive (flash memory)
- **Nearly sorted data**: Actually no better than random data

## Comparison with Bubble Sort

- Selection Sort does fewer swaps than Bubble Sort
- Both have O(n²) time complexity
- Selection Sort is more predictable
- Bubble Sort is more adaptive with optimization

## Real-world Applications

- Sorting small collections
- Educational demonstrations
- Systems where memory writes are costly
- Situations requiring deterministic behavior`,
    keyPoints: [
      'Divides list into sorted and unsorted',
      'Finds minimum element repeatedly',
      'Non-adaptive sorting',
      'In-place sorting',
      'Unstable sorting algorithm',
      'Good for small datasets'
    ],
    code: `function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
  }
  return arr;
}`,
    pseudocode: [
      'procedure selectionSort(A)',
      '  n = length(A)',
      '  for i = 0 to n-2',
      '    minIdx = i',
      '    for j = i+1 to n-1',
      '      if A[j] < A[minIdx]',
      '        minIdx = j',
      '      end if',
      '    end for',
      '    swap(A[i], A[minIdx])',
      '  end for',
      'end procedure'
    ],
    tags: ['sorting', 'comparison', 'simple', 'beginner'],
    relatedAlgorithms: ['bubble-sort', 'insertion-sort']
  },
  'insertion-sort': {
    id: 'insertion-sort',
    slug: 'insertion-sort',
    title: 'Insertion Sort',
    category: 'Sorting',
    difficulty: 'Easy',
    description: 'Insertion Sort builds the final sorted array one item at a time. It is much less efficient on large lists than more advanced algorithms such as quicksort, heapsort, or merge sort.',
    shortDescription: 'Builds the sorted array one item at a time',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    article: `## Introduction to Insertion Sort

Insertion Sort is a simple sorting algorithm that builds the final sorted array (or list) one item at a time. It is much less efficient on large lists than more advanced algorithms such as quicksort, heapsort, or merge sort.

## How It Works

The algorithm works similarly to how you might sort playing cards in your hand:

1. Start with the second element (the first element is considered sorted)
2. Compare it with the elements before it
3. Shift elements greater than the key to the right
4. Insert the key in its correct position
5. Repeat for all elements

## Algorithm Complexity

- **Time Complexity**: O(n²) - In the worst case, we compare each element with all previous elements
- **Space Complexity**: O(1) - Only requires a constant amount of additional space

## Best and Worst Cases

- **Best Case**: O(n) - When the array is already sorted
- **Worst Case**: O(n²) - When the array is reverse sorted
- **Average Case**: O(n²) - For random data

## Advantages

1. Simple implementation
2. Efficient for small data sets
3. Adaptive (efficient for data sets that are already substantially sorted)
4. Stable sorting algorithm
5. In-place sorting
6. Online (can sort a list as it receives it)

## Disadvantages

1. Inefficient for large lists
2. Performs more writes than Selection Sort

## When to Use

- **Small arrays**: Efficient for small number of elements
- **Nearly sorted data**: Very fast if the input is nearly sorted
- **Online sorting**: When data is coming in one by one

## Comparison with Selection Sort

- Insertion Sort is adaptive (faster if sorted), Selection Sort is not
- Selection Sort makes fewer writes (O(n)), Insertion Sort makes O(n²) writes
- Both have O(n²) time complexity`,
    keyPoints: [
      'Builds sorted array one by one',
      'Adaptive to sorted data',
      'Stable sorting algorithm',
      'In-place sorting',
      'Efficient for small datasets'
    ],
    code: `function insertionSort(arr) {
  const n = arr.length;
  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j = j - 1;
    }
    arr[j + 1] = key;
  }
  return arr;
}`,
    pseudocode: [
      'procedure insertionSort(A)',
      '  i = 1',
      '  while i < length(A)',
      '    key = A[i]',
      '    j = i - 1',
      '    while j >= 0 and A[j] > key',
      '      A[j + 1] = A[j]',
      '      j = j - 1',
      '    end while',
      '    A[j + 1] = key',
      '    i = i + 1',
      '  end while',
      'end procedure'
    ],
    tags: ['sorting', 'comparison', 'simple', 'beginner'],
    relatedAlgorithms: ['bubble-sort', 'selection-sort']
  },
  'merge-sort': {
    id: 'merge-sort',
    slug: 'merge-sort',
    title: 'Merge Sort',
    category: 'Sorting',
    difficulty: 'Medium',
    description: 'Merge Sort is a divide-and-conquer algorithm that divides the input list into halves, sorts them recursively, and then merges them back together. It guarantees O(n log n) time complexity.',
    shortDescription: 'Divide-and-conquer sorting algorithm using merge operations',
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    article: `## Introduction to Merge Sort

Merge Sort is a highly efficient sorting algorithm that uses the divide-and-conquer paradigm. It's one of the most important algorithms in computer science and forms the basis for external sorting and many database operations.

## How It Works

The algorithm works in two phases:

**Divide Phase**:
1. Divide the array into two halves
2. Recursively divide each half until you have single elements
3. Continue until the entire array is divided

**Conquer/Merge Phase**:
1. Compare elements from both halves
2. Pick the smaller element and add to result array
3. Move the pointer of the array from which element was taken
4. Repeat until all elements are merged

## Algorithm Complexity

- **Time Complexity**: O(n log n) - Dividing takes O(log n) and merging takes O(n)
- **Space Complexity**: O(n) - Requires temporary arrays for merging

## Best and Worst Cases

- **Best Case**: O(n log n) - Even if array is sorted
- **Worst Case**: O(n log n) - Consistent performance
- **Average Case**: O(n log n) - For random data

## Advantages

1. Guaranteed O(n log n) performance
2. Stable sorting algorithm
3. Predictable behavior
4. Good for linked lists
5. Suitable for external sorting (large datasets on disk)

## Disadvantages

1. Requires O(n) extra space
2. Not in-place sorting
3. Higher constant factors than quicksort
4. Slower for small arrays due to overhead

## When to Use

- **Large datasets**: Excellent for sorting millions of elements
- **Linked lists**: More efficient than quicksort for linked lists
- **External sorting**: Ideal for sorting data larger than RAM
- **Stable sorting requirement**: When maintaining order of equal elements is important
- **Predictable performance**: When worst-case guarantee is critical

## Comparison with Quicksort

- Merge Sort: O(n log n) guaranteed, requires O(n) space
- Quick Sort: O(n²) worst case, but usually faster with O(log n) space
- Merge Sort is more predictable, Quicksort usually faster in practice

## Applications

- External sorting
- Counting inversions
- Creating sorted databases
- Parallel sorting
- Merge operations in databases`,
    keyPoints: [
      'Divide-and-conquer approach',
      'Stable sorting',
      'Requires additional space',
      'Consistent performance',
      'Suitable for large datasets',
      'Widely used in practice'
    ],
    code: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  while (left.length && right.length) {
    if (left[0] <= right[0]) result.push(left.shift());
    else result.push(right.shift());
  }
  return [...result, ...left, ...right];
}`,
    pseudocode: [
      'procedure mergeSort(A, p, r)',
      '  if p < r',
      '    q = floor((p+r)/2)',
      '    mergeSort(A, p, q)',
      '    mergeSort(A, q+1, r)',
      '    merge(A, p, q, r)',
      '  end if',
      'end procedure'
    ],
    tags: ['sorting', 'divide-and-conquer', 'stable', 'intermediate'],
    relatedAlgorithms: ['quick-sort', 'heap-sort']
  },
  'binary-search': {
    id: 'binary-search',
    slug: 'binary-search',
    title: 'Binary Search',
    category: 'Searching',
    difficulty: 'Easy',
    description: 'Binary Search is an efficient algorithm for finding an item from a sorted list by repeatedly dividing the search interval in half. It requires the input to be sorted.',
    shortDescription: 'Efficient search algorithm on sorted arrays',
    complexity: { time: 'O(log n)', space: 'O(1)' },
    article: `## Introduction to Binary Search

Binary Search is one of the most important search algorithms, providing O(log n) search time for sorted arrays. It's much faster than linear search and forms the foundation for many advanced data structures and algorithms.

## How It Works

The algorithm works by repeatedly dividing the search space in half:

1. Start with the middle element of the sorted array
2. If it matches the target, return the index
3. If target is smaller, search the left half
4. If target is larger, search the right half
5. Repeat until found or search space is exhausted

## Algorithm Complexity

- **Time Complexity**: O(log n) - Each comparison eliminates half the remaining elements
- **Space Complexity**: O(1) - Iterative version uses constant space

## Prerequisites

- **Input must be sorted**: This is absolutely essential
- Works best on arrays or lists with random access

## Best and Worst Cases

- **Best Case**: O(1) - Element is at the center position
- **Worst Case**: O(log n) - Element at the end or not present
- **Average Case**: O(log n) - For random searches

## Advantages

1. Very efficient - O(log n) time complexity
2. Space efficient - O(1) for iterative version
3. Predictable performance
4. Works on large datasets
5. Can be used for range queries

## Disadvantages

1. Requires sorted input
2. Sorting has O(n log n) cost
3. Slower on small datasets than linear search
4. Not suitable for linked lists without random access

## When to Use

- **Large sorted datasets**: Excellent for searching databases
- **Frequent searches**: When multiple searches make sorting worthwhile
- **Real-time systems**: When O(log n) latency is required
- **Phone books or directories**: Classic use case

## Variations

1. **Recursive Binary Search**: Using recursion instead of iteration
2. **Exponential Search**: Find range first, then binary search
3. **Interpolation Search**: Estimates position based on value
4. **Lower/Upper Bound**: Finding first/last occurrence

## Real-world Applications

- Database index lookups
- Phone directory searches
- Version control systems
- API endpoints
- Memory management systems
- Network routing tables`,
    keyPoints: [
      'Works only on sorted arrays',
      'Eliminates half elements per iteration',
      'Logarithmic time complexity',
      'Space efficient',
      'Two-pointer approach',
      'Fast for large datasets'
    ],
    code: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
}`,
    pseudocode: [
      'procedure binarySearch(A, target)',
      '  left = 0',
      '  right = length(A) - 1',
      '  while left <= right',
      '    mid = floor((left+right)/2)',
      '    if A[mid] == target',
      '      return mid',
      '    else if A[mid] < target',
      '      left = mid + 1',
      '    else',
      '      right = mid - 1',
      '    end if',
      '  end while',
      '  return -1',
      'end procedure'
    ],
    tags: ['searching', 'divide-and-conquer', 'efficient', 'beginner'],
    relatedAlgorithms: ['linear-search']
  },
  'linear-search': {
    id: 'linear-search',
    slug: 'linear-search',
    title: 'Linear Search',
    category: 'Searching',
    difficulty: 'Easy',
    description: 'Linear Search is a basic search algorithm that checks every element in the list sequentially until the target is found or the list is exhausted. Works on both sorted and unsorted arrays.',
    shortDescription: 'Basic search algorithm that checks every element',
    complexity: { time: 'O(n)', space: 'O(1)' },
    article: `## Introduction to Linear Search

Linear Search is the simplest search algorithm, often used as the starting point for learning about searching. Despite its simplicity, it remains useful in many practical scenarios, especially for small datasets or unsorted data.

## How It Works

Linear Search is straightforward:

1. Start at the first element
2. Compare it with the target value
3. If it matches, return the index
4. If not, move to the next element
5. Repeat until found or end of array

## Algorithm Complexity

- **Time Complexity**: O(n) - May need to check every element
- **Space Complexity**: O(1) - Only needs to store a few variables

## Best and Worst Cases

- **Best Case**: O(1) - Element is at the first position
- **Worst Case**: O(n) - Element is at the end or not present
- **Average Case**: O(n) - On average need to check n/2 elements

## Advantages

1. Simple to understand and implement
2. Works on unsorted arrays
3. No preprocessing needed
4. Useful for small datasets
5. Optimal for finding multiple occurrences
6. Cache-friendly for sequential access

## Disadvantages

1. Very slow for large datasets - O(n) is inefficient
2. Inefficient compared to binary search on sorted data
3. Always checks every element (even if found early)
4. Not practical for real-time systems with large data

## When to Use

- **Small datasets**: Arrays with fewer than 100 elements
- **Unsorted data**: When sorting cost outweighs search benefit
- **Frequent insertions**: Data constantly changing
- **Simple requirements**: When complexity is not a concern
- **Linked lists**: When random access is not available

## Comparison with Binary Search

- Linear: O(n) for unsorted, O(n) even if sorted
- Binary: O(log n) but requires sorted input
- Break-even point around n = 64 for single search
- If doing multiple searches, sorting becomes worthwhile

## Real-world Applications

- Searching small collections
- Finding all matching items
- Checking if item exists in small list
- Initial implementation before optimization
- Educational purposes

## Optimization Techniques

1. **Sentinel Search**: Add target at end to reduce comparisons
2. **Jump Search**: Skip some elements for faster searching
3. **Fibonacci Search**: Non-uniform jumping pattern`,
    keyPoints: [
      'Works on unsorted arrays',
      'Sequential traversal',
      'Simple implementation',
      'Optimal for small datasets',
      'No preprocessing needed',
      'Rarely used for large data'
    ],
    code: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}`,
    pseudocode: [
      'procedure linearSearch(A, target)',
      '  for i = 0 to length(A)-1',
      '    if A[i] == target',
      '      return i',
      '    end if',
      '  end for',
      '  return -1',
      'end procedure'
    ],
    tags: ['searching', 'simple', 'basic', 'beginner'],
    relatedAlgorithms: ['binary-search']
  },
  'graph-dfs': {
    id: 'graph-dfs',
    slug: 'graph-dfs',
    title: 'Graph DFS',
    category: 'Graph',
    difficulty: 'Medium',
    description: 'Depth-First Search (DFS) is a graph traversal algorithm that explores as far as possible along each branch before backtracking. Used for topological sorting and cycle detection.',
    shortDescription: 'Depth-first search for graph exploration and traversal',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    article: `## Introduction to Depth-First Search (DFS)

DFS is a fundamental graph traversal algorithm that explores as far as possible along each branch before backtracking. It's one of the most important algorithms for graph problems and has numerous applications.

## How It Works

DFS can be implemented using recursion or an explicit stack:

**Recursive Approach**:
1. Visit a vertex and mark it as visited
2. Recursively visit all unvisited neighbors
3. Backtrack when all neighbors are visited

**Stack-based Approach**:
1. Push starting vertex onto stack
2. While stack is not empty:
   - Pop vertex from stack
   - If not visited, mark as visited
   - Push all unvisited neighbors

## Algorithm Complexity

- **Time Complexity**: O(V + E) - Visit each vertex and edge once
- **Space Complexity**: O(V) - For the visited set and recursion stack

## Key Characteristics

1. Uses stack (LIFO) - either explicit or call stack
2. Explores deeply before exploring siblings
3. Can find connected components
4. Good for topological sorting
5. Useful for cycle detection

## Advantages

1. Simple implementation using recursion
2. Memory efficient for breadth-limited graphs
3. Good for finding connectivity
4. Useful for topological sorting
5. Natural for problems requiring path finding

## Disadvantages

1. May use significant stack space for deep graphs
2. Not optimal for finding shortest paths
3. Can be slower than BFS for certain problems
4. May revisit the same path in complex graphs

## When to Use

- **Topological sorting**: Ordering tasks with dependencies
- **Cycle detection**: Finding cycles in directed graphs
- **Connected components**: Finding isolated subgraphs
- **Path finding**: Finding any path between vertices
- **Maze solving**: Finding way out of maze
- **Strongly connected components**: Using Kosaraju's algorithm

## Applications

- Social networks (friend recommendations)
- Web crawlers (following links)
- Compiler design (determining dependencies)
- Game tree search (AI algorithms)
- Puzzle solving
- Undo functionality (using call stack)

## Comparison with BFS

- **DFS**: Goes deep, uses stack, good for topological sort
- **BFS**: Goes wide, uses queue, finds shortest paths
- **Memory**: DFS better for tall graphs, BFS better for wide
- **Applications**: DFS for connectivity, BFS for shortest path`,
    keyPoints: [
      'Explores deeply first',
      'Uses stack or recursion',
      'Backtracking approach',
      'Useful for topological sorting',
      'Detects cycles in graphs',
      'Space-efficient with recursion'
    ],
    code: `function dfs(graph, start, visited = new Set()) {
  visited.add(start);
  console.log(start);
  
  for (let neighbor of graph[start] || []) {
    if (!visited.has(neighbor)) {
      dfs(graph, neighbor, visited);
    }
  }
  
  return visited;
}`,
    pseudocode: [
      'procedure DFS(G, v, visited)',
      '  mark v as visited',
      '  for each neighbor u of v',
      '    if u is not visited',
      '      DFS(G, u, visited)',
      '    end if',
      '  end for',
      'end procedure'
    ],
    tags: ['graph', 'traversal', 'recursive', 'intermediate'],
    relatedAlgorithms: ['graph-bfs']
  },
  'graph-bfs': {
    id: 'graph-bfs',
    slug: 'graph-bfs',
    title: 'Graph BFS',
    category: 'Graph',
    difficulty: 'Medium',
    description: 'Breadth-First Search (BFS) is a graph traversal algorithm that explores all vertices at the current depth before moving to the next level. Useful for finding shortest paths in unweighted graphs.',
    shortDescription: 'Breadth-first search for shortest path and level-order traversal',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    article: `## Introduction to Breadth-First Search (BFS)

BFS is a graph traversal algorithm that explores vertices in layers - first visiting all neighbors, then all neighbors of neighbors. It's essential for finding shortest paths in unweighted graphs and is widely used in real applications.

## How It Works

BFS uses a queue (FIFO) to explore the graph:

1. Start with a vertex and add it to queue
2. Mark it as visited
3. While queue is not empty:
   - Remove front vertex from queue
   - For each unvisited neighbor:
     - Mark as visited
     - Add to queue
4. Continue until queue is empty

## Algorithm Complexity

- **Time Complexity**: O(V + E) - Visit each vertex and edge once
- **Space Complexity**: O(V) - Queue can hold all vertices in worst case

## Key Characteristics

1. Uses queue (FIFO) for processing
2. Explores all neighbors at current distance before moving further
3. Finds shortest path in unweighted graphs
4. Visits nodes level by level
5. Always finds solution if it exists

## Advantages

1. Finds shortest paths in unweighted graphs
2. Guarantees finding the minimum distance
3. Can be used for connectivity problems
4. Good for level-order traversal
5. Often faster in practice than DFS
6. Suitable for bipartite checking

## Disadvantages

1. Uses more memory than DFS (stores all nodes at current level)
2. Slower for finding connectivity in deep graphs
3. Cannot easily find all paths (unlike DFS)
4. May use more memory for wide graphs

## When to Use

- **Shortest path**: Finding shortest route in unweighted graphs
- **Social networks**: Friend recommendations (distance 2-3)
- **Puzzle solving**: Finding minimum moves to solve
- **Level-order traversal**: Processing nodes level by level
- **Bipartite checking**: Determining if graph is bipartite
- **Network broadcast**: Reaching all nodes from source

## Applications

- GPS navigation (shortest route)
- Social media connections (degrees of separation)
- Web crawlers (indexing by depth)
- Game AI (finding optimal moves)
- Network protocols (flooding)
- Networking (finding connected components)
- Robotics (pathfinding on grids)

## Variations

1. **Bidirectional BFS**: Search from both ends
2. **0-1 BFS**: Handle weights of 0 and 1
3. **Multi-source BFS**: Start from multiple vertices
4. **Level-order traversal**: BFS on trees

## BFS vs DFS

| Feature | BFS | DFS |
|---------|-----|-----|
| Data Structure | Queue | Stack |
| Shortest Path | Yes (unweighted) | No |
| Memory | More | Less |
| Order | Level-wise | Depth-wise |
| Best For | Shortest path | Connectivity |`,
    keyPoints: [
      'Explores level by level',
      'Uses queue for traversal',
      'Finds shortest paths',
      'Good for connectivity problems',
      'All vertices are explored',
      'Guarantees shortest path in unweighted graphs'
    ],
    code: `function bfs(graph, start) {
  const visited = new Set();
  const queue = [start];
  visited.add(start);
  
  while (queue.length > 0) {
    const v = queue.shift();
    console.log(v);
    
    for (let neighbor of graph[v] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  
  return visited;
}`,
    pseudocode: [
      'procedure BFS(G, s)',
      '  create queue Q',
      '  mark s as visited',
      '  enqueue s into Q',
      '  while Q is not empty',
      '    v = dequeue from Q',
      '    for each neighbor u of v',
      '      if u is not visited',
      '        mark u as visited',
      '        enqueue u into Q',
      '      end if',
      '    end for',
      '  end while',
      'end procedure'
    ],
    tags: ['graph', 'traversal', 'queue', 'intermediate'],
    relatedAlgorithms: ['graph-dfs']
  }
}

export const ALGORITHM_IDS = Object.keys(ALGORITHMS)

export const CATEGORIES: Category[] = [
  'Sorting',
  'Searching',
  'Graph',
  'Dynamic Programming',
  'Greedy',
  'Backtracking',
  'Math'
]

export function getAlgorithmBySlug(slug: string): AlgorithmMetadata | undefined {
  return ALGORITHMS[slug]
}

export function getAlgorithmsByCategory(category: Category): AlgorithmMetadata[] {
  return Object.values(ALGORITHMS).filter(algo => algo.category === category)
}

export function getAlgorithmsByDifficulty(difficulty: Difficulty): AlgorithmMetadata[] {
  return Object.values(ALGORITHMS).filter(algo => algo.difficulty === difficulty)
}

export function getAllAlgorithms(): AlgorithmMetadata[] {
  return Object.values(ALGORITHMS)
}
