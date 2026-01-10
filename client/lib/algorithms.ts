export interface VisualizationStep {
  array: number[];
  comparing: number[];
  sorted: number[];
  swapped?: boolean;
}

export interface SearchVisualizationStep {
  array: number[];
  searching: number[];  // Indices being examined
  found?: number;       // Index where target was found
  target: number;       // The value being searched for
  range?: [number, number];  // Current search range
}

export type AlgorithmType =
  // Sorting
  | "bubble" | "quick" | "merge" | "insertion" | "selection" | "heap" | "shell"
  | "counting" | "cocktail" | "gnome" | "comb" | "cycle" | "pancake" | "oddeven" | "stooge"
  | "mergebottomup" | "radixlsd" | "radixmsd" | "bucket" | "timsort" | "introsort" | "bitonic" | "smoothsort"
  // Searching
  | "linear" | "binary" | "jump" | "interpolation" | "exponential" | "ternary"
  // Graph
  | "bfs" | "dfs" | "dijkstra" | "prim" | "topo" | "bellmanford" | "floyd" | "astar" | "kruskal" | "kosaraju" | "tarjan" | "euler" | "hamiltonian"
  // Tree
  | "inorder" | "preorder" | "postorder" | "bst-insert" | "bst-delete" | "levelorder" | "avl-rotate" | "morris" | "rb-insert" | "threaded"
  // Grid/Backtracking
  | "nqueens" | "sudoku" | "rat-maze" | "word-search"
  // Dynamic Programming / Text / Number
  | "lcs" | "edit-distance" | "kmp" | "rabin-karp" | "fibonacci" | "coin-change" | "knapsack" | "lis" | "sieve";

class AlgorithmVisualizer {
  steps: VisualizationStep[] = [];
  originalArray: number[] = [];

  generateRandomArray(size: number, max: number = 100): number[] {
    return Array.from({ length: size }, () => Math.floor(Math.random() * max));
  }

  addStep(array: number[], comparing: number[] = [], sorted: number[] = []) {
    this.steps.push({
      array: [...array],
      comparing: [...comparing],
      sorted: [...sorted],
    });
  }

  // Bubble Sort
  bubbleSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        this.addStep(arr, [j, j + 1], Array.from({ length: arr.length - i }, (_, k) => arr.length - 1 - k));

        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          this.addStep(arr, [j, j + 1], Array.from({ length: arr.length - i }, (_, k) => arr.length - 1 - k));
        }
      }
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Quick Sort
  quickSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    const partition = (low: number, high: number) => {
      const pivot = arr[high];
      let i = low - 1;

      for (let j = low; j < high; j++) {
        this.addStep(arr, [j, high]);

        if (arr[j] < pivot) {
          i++;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          this.addStep(arr, [i, j]);
        }
      }

      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      this.addStep(arr, [i + 1, high]);
      return i + 1;
    };

    const quickSortHelper = (low: number, high: number) => {
      if (low < high) {
        const pi = partition(low, high);
        quickSortHelper(low, pi - 1);
        quickSortHelper(pi + 1, high);
      }
    };

    quickSortHelper(0, arr.length - 1);
    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Insertion Sort
  insertionSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    for (let i = 1; i < arr.length; i++) {
      let j = i;
      const key = arr[i];

      while (j > 0 && arr[j - 1] > key) {
        this.addStep(arr, [j - 1, j], Array.from({ length: i }, (_, k) => k));
        arr[j] = arr[j - 1];
        j--;
      }

      arr[j] = key;
      this.addStep(arr, [j], Array.from({ length: i + 1 }, (_, k) => k));
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Selection Sort
  selectionSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    for (let i = 0; i < arr.length; i++) {
      let minIdx = i;

      for (let j = i + 1; j < arr.length; j++) {
        this.addStep(arr, [i, j], Array.from({ length: i }, (_, k) => k));

        if (arr[j] < arr[minIdx]) {
          minIdx = j;
        }
      }

      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        this.addStep(arr, [i, minIdx], Array.from({ length: i + 1 }, (_, k) => k));
      }
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Merge Sort
  mergeSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    const merge = (left: number, mid: number, right: number) => {
      const leftArr = arr.slice(left, mid + 1);
      const rightArr = arr.slice(mid + 1, right + 1);
      let i = 0, j = 0, k = left;

      while (i < leftArr.length && j < rightArr.length) {
        this.addStep(arr, [left + i, mid + 1 + j]);

        if (leftArr[i] <= rightArr[j]) {
          arr[k++] = leftArr[i++];
        } else {
          arr[k++] = rightArr[j++];
        }

        this.addStep(arr, [k - 1]);
      }

      while (i < leftArr.length) {
        arr[k++] = leftArr[i++];
        this.addStep(arr, [k - 1]);
      }

      while (j < rightArr.length) {
        arr[k++] = rightArr[j++];
        this.addStep(arr, [k - 1]);
      }
    };

    const mergeSortHelper = (left: number, right: number) => {
      if (left < right) {
        const mid = Math.floor((left + right) / 2);
        mergeSortHelper(left, mid);
        mergeSortHelper(mid + 1, right);
        merge(left, mid, right);
      }
    };

    mergeSortHelper(0, arr.length - 1);
    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Heap Sort
  heapSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    const heapify = (n: number, i: number) => {
      let largest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;

      // Compare with left child
      if (left < n) {
        this.addStep(arr, [largest, left]);
        if (arr[left] > arr[largest]) {
          largest = left;
        }
      }

      // Compare with right child
      if (right < n) {
        this.addStep(arr, [largest, right]);
        if (arr[right] > arr[largest]) {
          largest = right;
        }
      }

      if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        this.addStep(arr, [i, largest]);
        heapify(n, largest);
      }
    };

    // Build max heap
    for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
      heapify(arr.length, i);
    }

    // Extract elements from heap one by one
    for (let i = arr.length - 1; i > 0; i--) {
      [arr[0], arr[i]] = [arr[i], arr[0]];
      this.addStep(arr, [0, i], Array.from({ length: arr.length - i }, (_, k) => arr.length - 1 - k));
      heapify(i, 0);
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Shell Sort
  shellSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    let n = arr.length;
    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      for (let i = gap; i < n; i++) {
        let temp = arr[i];
        let j;
        for (j = i; j >= gap && arr[j - gap] > temp; j -= gap) {
          this.addStep(arr, [j, j - gap]);
          arr[j] = arr[j - gap];
          this.addStep(arr, [j, j - gap]);
        }
        arr[j] = temp;
        this.addStep(arr, [j]);
      }
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Counting Sort
  countingSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    if (arr.length === 0) return this.steps;

    const max = Math.max(...arr);
    const min = Math.min(...arr);
    const range = max - min + 1;
    const count = new Array(range).fill(0);
    const output = new Array(arr.length);

    // Count occurrences
    for (let i = 0; i < arr.length; i++) {
      count[arr[i] - min]++;
      this.addStep(arr, [i]);
    }

    // Cumulative count
    for (let i = 1; i < count.length; i++) {
      count[i] += count[i - 1];
    }

    // Build output array
    for (let i = arr.length - 1; i >= 0; i--) {
      output[count[arr[i] - min] - 1] = arr[i];
      count[arr[i] - min]--;

      // Copy output to arr for visualization
      for (let j = 0; j < arr.length; j++) {
        if (output[j] !== undefined) arr[j] = output[j];
      }
      this.addStep(arr, [i]);
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Cocktail Sort (Bidirectional Bubble Sort)
  cocktailSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    let swapped = true;
    let start = 0;
    let end = arr.length - 1;

    while (swapped) {
      swapped = false;

      // Forward pass
      for (let i = start; i < end; i++) {
        this.addStep(arr, [i, i + 1]);
        if (arr[i] > arr[i + 1]) {
          [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
          swapped = true;
          this.addStep(arr, [i, i + 1]);
        }
      }

      if (!swapped) break;
      swapped = false;
      end--;

      // Backward pass
      for (let i = end - 1; i >= start; i--) {
        this.addStep(arr, [i, i + 1]);
        if (arr[i] > arr[i + 1]) {
          [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
          swapped = true;
          this.addStep(arr, [i, i + 1]);
        }
      }
      start++;
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Gnome Sort
  gnomeSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    let index = 0;
    while (index < arr.length) {
      if (index === 0) {
        index++;
      }
      this.addStep(arr, [index - 1, index]);

      if (arr[index] >= arr[index - 1]) {
        index++;
      } else {
        [arr[index], arr[index - 1]] = [arr[index - 1], arr[index]];
        this.addStep(arr, [index - 1, index]);
        index--;
      }
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Comb Sort
  combSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    let gap = arr.length;
    const shrink = 1.3;
    let sorted = false;

    while (!sorted) {
      gap = Math.floor(gap / shrink);
      if (gap <= 1) {
        gap = 1;
        sorted = true;
      }

      for (let i = 0; i + gap < arr.length; i++) {
        this.addStep(arr, [i, i + gap]);
        if (arr[i] > arr[i + gap]) {
          [arr[i], arr[i + gap]] = [arr[i + gap], arr[i]];
          this.addStep(arr, [i, i + gap]);
          sorted = false;
        }
      }
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Cycle Sort
  cycleSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    for (let cycleStart = 0; cycleStart < arr.length - 1; cycleStart++) {
      let item = arr[cycleStart];
      let pos = cycleStart;

      // Find position where we put the item
      for (let i = cycleStart + 1; i < arr.length; i++) {
        this.addStep(arr, [cycleStart, i]);
        if (arr[i] < item) {
          pos++;
        }
      }

      if (pos === cycleStart) continue;

      // Skip duplicates
      while (item === arr[pos]) {
        pos++;
      }

      // Put the item to its right position
      if (pos !== cycleStart) {
        [item, arr[pos]] = [arr[pos], item];
        this.addStep(arr, [cycleStart, pos]);
      }

      // Rotate rest of the cycle
      while (pos !== cycleStart) {
        pos = cycleStart;

        for (let i = cycleStart + 1; i < arr.length; i++) {
          this.addStep(arr, [pos, i]);
          if (arr[i] < item) {
            pos++;
          }
        }

        while (item === arr[pos]) {
          pos++;
        }

        if (item !== arr[pos]) {
          [item, arr[pos]] = [arr[pos], item];
          this.addStep(arr, [cycleStart, pos]);
        }
      }
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Pancake Sort
  pancakeSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    const flip = (k: number) => {
      let left = 0;
      while (left < k) {
        this.addStep(arr, [left, k]);
        [arr[left], arr[k]] = [arr[k], arr[left]];
        this.addStep(arr, [left, k]);
        left++;
        k--;
      }
    };

    for (let currSize = arr.length; currSize > 1; currSize--) {
      // Find index of maximum element in arr[0..currSize-1]
      let maxIdx = 0;
      for (let i = 0; i < currSize; i++) {
        this.addStep(arr, [i, maxIdx]);
        if (arr[i] > arr[maxIdx]) {
          maxIdx = i;
        }
      }

      // Move maximum to end if it's not already there
      if (maxIdx !== currSize - 1) {
        // Flip to move max to beginning
        if (maxIdx !== 0) {
          flip(maxIdx);
        }
        // Flip to move max to end
        flip(currSize - 1);
      }
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Odd-Even Sort
  oddEvenSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    let sorted = false;
    while (!sorted) {
      sorted = true;

      // Odd phase
      for (let i = 1; i < arr.length - 1; i += 2) {
        this.addStep(arr, [i, i + 1]);
        if (arr[i] > arr[i + 1]) {
          [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
          this.addStep(arr, [i, i + 1]);
          sorted = false;
        }
      }

      // Even phase
      for (let i = 0; i < arr.length - 1; i += 2) {
        this.addStep(arr, [i, i + 1]);
        if (arr[i] > arr[i + 1]) {
          [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
          this.addStep(arr, [i, i + 1]);
          sorted = false;
        }
      }
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Stooge Sort
  stoogeSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    const stoogeSortHelper = (l: number, h: number) => {
      this.addStep(arr, [l, h]);

      if (arr[l] > arr[h]) {
        [arr[l], arr[h]] = [arr[h], arr[l]];
        this.addStep(arr, [l, h]);
      }

      if (h - l + 1 > 2) {
        const t = Math.floor((h - l + 1) / 3);
        stoogeSortHelper(l, h - t);
        stoogeSortHelper(l + t, h);
        stoogeSortHelper(l, h - t);
      }
    };

    stoogeSortHelper(0, arr.length - 1);
    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Merge Sort (Bottom-Up)
  mergeBottomUp(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    const merge = (left: number, mid: number, right: number) => {
      const leftArr = arr.slice(left, mid + 1);
      const rightArr = arr.slice(mid + 1, right + 1);
      let i = 0, j = 0, k = left;

      while (i < leftArr.length && j < rightArr.length) {
        this.addStep(arr, [left + i, mid + 1 + j]);
        if (leftArr[i] <= rightArr[j]) {
          arr[k++] = leftArr[i++];
        } else {
          arr[k++] = rightArr[j++];
        }
        this.addStep(arr, [k - 1]);
      }

      while (i < leftArr.length) {
        arr[k++] = leftArr[i++];
        this.addStep(arr, [k - 1]);
      }

      while (j < rightArr.length) {
        arr[k++] = rightArr[j++];
        this.addStep(arr, [k - 1]);
      }
    };

    // Bottom-up approach
    for (let size = 1; size < arr.length; size *= 2) {
      for (let left = 0; left < arr.length - 1; left += 2 * size) {
        const mid = Math.min(left + size - 1, arr.length - 1);
        const right = Math.min(left + 2 * size - 1, arr.length - 1);
        merge(left, mid, right);
      }
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Radix Sort (LSD - Least Significant Digit)
  radixSortLSD(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    const max = Math.max(...arr);
    const maxDigits = Math.floor(Math.log10(max)) + 1;

    for (let digit = 0; digit < maxDigits; digit++) {
      const buckets: number[][] = Array.from({ length: 10 }, () => []);

      // Distribute into buckets
      for (let i = 0; i < arr.length; i++) {
        const digitValue = Math.floor(arr[i] / Math.pow(10, digit)) % 10;
        buckets[digitValue].push(arr[i]);
        this.addStep(arr, [i]);
      }

      // Collect from buckets
      let index = 0;
      for (let i = 0; i < 10; i++) {
        for (const num of buckets[i]) {
          arr[index] = num;
          this.addStep(arr, [index]);
          index++;
        }
      }
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Radix Sort (MSD - Most Significant Digit)
  radixSortMSD(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    const max = Math.max(...arr);
    const maxDigits = Math.floor(Math.log10(max)) + 1;

    const msdHelper = (low: number, high: number, digit: number) => {
      if (low >= high || digit < 0) return;

      const buckets: number[][] = Array.from({ length: 10 }, () => []);

      for (let i = low; i <= high; i++) {
        const digitValue = Math.floor(arr[i] / Math.pow(10, digit)) % 10;
        buckets[digitValue].push(arr[i]);
        this.addStep(arr, [i]);
      }

      let index = low;
      const boundaries: number[] = [low];
      for (let i = 0; i < 10; i++) {
        for (const num of buckets[i]) {
          arr[index] = num;
          this.addStep(arr, [index]);
          index++;
        }
        boundaries.push(index);
      }

      for (let i = 0; i < 10; i++) {
        if (boundaries[i + 1] - boundaries[i] > 1) {
          msdHelper(boundaries[i], boundaries[i + 1] - 1, digit - 1);
        }
      }
    };

    msdHelper(0, arr.length - 1, maxDigits - 1);
    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Bucket Sort
  bucketSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    if (arr.length === 0) return this.steps;

    const max = Math.max(...arr);
    const min = Math.min(...arr);
    const bucketCount = Math.floor(Math.sqrt(arr.length));
    const bucketSize = Math.ceil((max - min + 1) / bucketCount);
    const buckets: number[][] = Array.from({ length: bucketCount }, () => []);

    // Distribute into buckets
    for (let i = 0; i < arr.length; i++) {
      const bucketIndex = Math.min(
        Math.floor((arr[i] - min) / bucketSize),
        bucketCount - 1
      );
      buckets[bucketIndex].push(arr[i]);
      this.addStep(arr, [i]);
    }

    // Sort each bucket and collect
    let index = 0;
    for (const bucket of buckets) {
      bucket.sort((a, b) => a - b);
      for (const num of bucket) {
        arr[index] = num;
        this.addStep(arr, [index]);
        index++;
      }
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Tim Sort (simplified - hybrid of merge and insertion)
  timSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    const RUN = 32;

    // Insertion sort for small runs
    const insertionSortRun = (left: number, right: number) => {
      for (let i = left + 1; i <= right; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= left && arr[j] > key) {
          this.addStep(arr, [j, j + 1]);
          arr[j + 1] = arr[j];
          j--;
        }
        arr[j + 1] = key;
        this.addStep(arr, [j + 1]);
      }
    };

    // Merge function
    const merge = (left: number, mid: number, right: number) => {
      const leftArr = arr.slice(left, mid + 1);
      const rightArr = arr.slice(mid + 1, right + 1);
      let i = 0, j = 0, k = left;

      while (i < leftArr.length && j < rightArr.length) {
        this.addStep(arr, [k]);
        if (leftArr[i] <= rightArr[j]) {
          arr[k++] = leftArr[i++];
        } else {
          arr[k++] = rightArr[j++];
        }
      }

      while (i < leftArr.length) arr[k++] = leftArr[i++];
      while (j < rightArr.length) arr[k++] = rightArr[j++];
    };

    // Sort individual runs
    for (let start = 0; start < arr.length; start += RUN) {
      insertionSortRun(start, Math.min(start + RUN - 1, arr.length - 1));
    }

    // Merge runs
    for (let size = RUN; size < arr.length; size *= 2) {
      for (let left = 0; left < arr.length; left += 2 * size) {
        const mid = left + size - 1;
        const right = Math.min(left + 2 * size - 1, arr.length - 1);
        if (mid < right) {
          merge(left, mid, right);
        }
      }
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Intro Sort (simplified - hybrid of quick, heap, and insertion)
  introSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    const maxDepth = Math.floor(Math.log2(arr.length)) * 2;

    const insertionSort = (left: number, right: number) => {
      for (let i = left + 1; i <= right; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= left && arr[j] > key) {
          this.addStep(arr, [j, j + 1]);
          arr[j + 1] = arr[j];
          j--;
        }
        arr[j + 1] = key;
        this.addStep(arr, [j + 1]);
      }
    };

    const heapify = (n: number, i: number) => {
      let largest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;

      if (left < n && arr[left] > arr[largest]) largest = left;
      if (right < n && arr[right] > arr[largest]) largest = right;

      if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        this.addStep(arr, [i, largest]);
        heapify(n, largest);
      }
    };

    const heapSort = (left: number, right: number) => {
      const n = right - left + 1;
      for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(n, i + left);
      }
      for (let i = n - 1; i > 0; i--) {
        [arr[left], arr[left + i]] = [arr[left + i], arr[left]];
        this.addStep(arr, [left, left + i]);
        heapify(i, left);
      }
    };

    const partition = (low: number, high: number) => {
      const pivot = arr[high];
      let i = low - 1;
      for (let j = low; j < high; j++) {
        this.addStep(arr, [j, high]);
        if (arr[j] < pivot) {
          i++;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          this.addStep(arr, [i, j]);
        }
      }
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      this.addStep(arr, [i + 1, high]);
      return i + 1;
    };

    const introSortHelper = (low: number, high: number, depth: number) => {
      const size = high - low + 1;

      if (size < 16) {
        insertionSort(low, high);
        return;
      }

      if (depth === 0) {
        heapSort(low, high);
        return;
      }

      if (low < high) {
        const pi = partition(low, high);
        introSortHelper(low, pi - 1, depth - 1);
        introSortHelper(pi + 1, high, depth - 1);
      }
    };

    introSortHelper(0, arr.length - 1, maxDepth);
    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Bitonic Sort (works best with power of 2 sizes)
  bitonicSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    const bitonicMerge = (low: number, cnt: number, dir: boolean) => {
      if (cnt > 1) {
        const k = Math.floor(cnt / 2);
        for (let i = low; i < low + k; i++) {
          this.addStep(arr, [i, i + k]);
          if ((arr[i] > arr[i + k]) === dir) {
            [arr[i], arr[i + k]] = [arr[i + k], arr[i]];
            this.addStep(arr, [i, i + k]);
          }
        }
        bitonicMerge(low, k, dir);
        bitonicMerge(low + k, k, dir);
      }
    };

    const bitonicSortHelper = (low: number, cnt: number, dir: boolean) => {
      if (cnt > 1) {
        const k = Math.floor(cnt / 2);
        bitonicSortHelper(low, k, true);
        bitonicSortHelper(low + k, k, false);
        bitonicMerge(low, cnt, dir);
      }
    };

    // Pad to power of 2 if needed
    const nextPowerOf2 = Math.pow(2, Math.ceil(Math.log2(arr.length)));
    while (arr.length < nextPowerOf2) {
      arr.push(Infinity);
    }

    bitonicSortHelper(0, arr.length, true);

    // Remove padding
    while (arr[arr.length - 1] === Infinity) {
      arr.pop();
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // Smooth Sort (simplified Leonardo heap)
  smoothSort(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    this.addStep(arr);

    // For simplicity, using heap sort with adaptive behavior
    const heapify = (n: number, i: number) => {
      let largest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;

      if (left < n) {
        this.addStep(arr, [largest, left]);
        if (arr[left] > arr[largest]) largest = left;
      }

      if (right < n) {
        this.addStep(arr, [largest, right]);
        if (arr[right] > arr[largest]) largest = right;
      }

      if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        this.addStep(arr, [i, largest]);
        heapify(n, largest);
      }
    };

    for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
      heapify(arr.length, i);
    }

    for (let i = arr.length - 1; i > 0; i--) {
      [arr[0], arr[i]] = [arr[i], arr[0]];
      this.addStep(arr, [0, i], Array.from({ length: arr.length - i }, (_, k) => arr.length - 1 - k));
      heapify(i, 0);
    }

    this.addStep(arr, [], Array.from({ length: arr.length }, (_, i) => i));
    return this.steps;
  }

  // === SEARCHING ALGORITHMS ===
  // Note: For searching algorithms, we first sort the array (except linear search)
  // and pick a target value from the array to ensure it exists

  // Linear Search
  linearSearch(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array];
    const target = arr[Math.floor(Math.random() * arr.length)]; // Pick random target
    this.addStep(arr);

    for (let i = 0; i < arr.length; i++) {
      this.addStep(arr, [i]);
      if (arr[i] === target) {
        this.addStep(arr, [i], [i]); // Mark as found
        break;
      }
    }

    return this.steps;
  }

  // Binary Search
  binarySearch(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array].sort((a, b) => a - b); // Binary search requires sorted array
    const target = arr[Math.floor(Math.random() * arr.length)];
    this.addStep(arr);

    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      this.addStep(arr, [mid, left, right]);

      if (arr[mid] === target) {
        this.addStep(arr, [mid], [mid]); // Found
        break;
      } else if (arr[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    return this.steps;
  }

  // Jump Search
  jumpSearch(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array].sort((a, b) => a - b);
    const target = arr[Math.floor(Math.random() * arr.length)];
    this.addStep(arr);

    const n = arr.length;
    let jump = Math.floor(Math.sqrt(n));
    let prev = 0;

    // Jump to find block
    while (arr[Math.min(jump, n) - 1] < target) {
      this.addStep(arr, [Math.min(jump, n) - 1]);
      prev = jump;
      jump += Math.floor(Math.sqrt(n));
      if (prev >= n) break;
    }

    // Linear search in block
    for (let i = prev; i < Math.min(jump, n); i++) {
      this.addStep(arr, [i]);
      if (arr[i] === target) {
        this.addStep(arr, [i], [i]);
        break;
      }
    }

    return this.steps;
  }

  // Interpolation Search
  interpolationSearch(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array].sort((a, b) => a - b);
    const target = arr[Math.floor(Math.random() * arr.length)];
    this.addStep(arr);

    let low = 0;
    let high = arr.length - 1;

    while (low <= high && target >= arr[low] && target <= arr[high]) {
      if (low === high) {
        this.addStep(arr, [low]);
        if (arr[low] === target) {
          this.addStep(arr, [low], [low]);
        }
        break;
      }

      // Interpolation formula
      const pos = low + Math.floor(
        ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])
      );

      this.addStep(arr, [pos, low, high]);

      if (arr[pos] === target) {
        this.addStep(arr, [pos], [pos]);
        break;
      }

      if (arr[pos] < target) {
        low = pos + 1;
      } else {
        high = pos - 1;
      }
    }

    return this.steps;
  }

  // Exponential Search
  exponentialSearch(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array].sort((a, b) => a - b);
    const target = arr[Math.floor(Math.random() * arr.length)];
    this.addStep(arr);

    if (arr[0] === target) {
      this.addStep(arr, [0], [0]);
      return this.steps;
    }

    // Find range for binary search
    let i = 1;
    while (i < arr.length && arr[i] <= target) {
      this.addStep(arr, [i]);
      i *= 2;
    }

    // Binary search in found range
    let left = Math.floor(i / 2);
    let right = Math.min(i, arr.length - 1);

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      this.addStep(arr, [mid, left, right]);

      if (arr[mid] === target) {
        this.addStep(arr, [mid], [mid]);
        break;
      } else if (arr[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    return this.steps;
  }

  // Ternary Search
  ternarySearch(array: number[]): VisualizationStep[] {
    this.steps = [];
    const arr = [...array].sort((a, b) => a - b);
    const target = arr[Math.floor(Math.random() * arr.length)];
    this.addStep(arr);

    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
      const mid1 = left + Math.floor((right - left) / 3);
      const mid2 = right - Math.floor((right - left) / 3);

      this.addStep(arr, [mid1, mid2, left, right]);

      if (arr[mid1] === target) {
        this.addStep(arr, [mid1], [mid1]);
        break;
      }
      if (arr[mid2] === target) {
        this.addStep(arr, [mid2], [mid2]);
        break;
      }

      if (target < arr[mid1]) {
        right = mid1 - 1;
      } else if (target > arr[mid2]) {
        left = mid2 + 1;
      } else {
        left = mid1 + 1;
        right = mid2 - 1;
      }
    }

    return this.steps;
  }

  visualize(algorithm: AlgorithmType, array: number[]): VisualizationStep[] {
    switch (algorithm) {
      case "bubble":
        return this.bubbleSort(array);
      case "quick":
        return this.quickSort(array);
      case "insertion":
        return this.insertionSort(array);
      case "selection":
        return this.selectionSort(array);
      case "merge":
        return this.mergeSort(array);
      case "heap":
        return this.heapSort(array);
      case "shell":
        return this.shellSort(array);
      case "counting":
        return this.countingSort(array);
      case "cocktail":
        return this.cocktailSort(array);
      case "gnome":
        return this.gnomeSort(array);
      case "comb":
        return this.combSort(array);
      case "cycle":
        return this.cycleSort(array);
      case "pancake":
        return this.pancakeSort(array);
      case "oddeven":
        return this.oddEvenSort(array);
      case "stooge":
        return this.stoogeSort(array);
      case "mergebottomup":
        return this.mergeBottomUp(array);
      case "radixlsd":
        return this.radixSortLSD(array);
      case "radixmsd":
        return this.radixSortMSD(array);
      case "bucket":
        return this.bucketSort(array);
      case "timsort":
        return this.timSort(array);
      case "introsort":
        return this.introSort(array);
      case "bitonic":
        return this.bitonicSort(array);
      case "smoothsort":
        return this.smoothSort(array);
      case "linear":
        return this.linearSearch(array);
      case "binary":
        return this.binarySearch(array);
      case "jump":
        return this.jumpSearch(array);
      case "interpolation":
        return this.interpolationSearch(array);
      case "exponential":
        return this.exponentialSearch(array);
      case "ternary":
        return this.ternarySearch(array);
      default:
        return this.bubbleSort(array);
    }
  }
}

export const visualizer = new AlgorithmVisualizer();
