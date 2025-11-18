/**
 * Sorting Algorithms with step-by-step tracking for visualization
 */

/**
 * Bubble Sort
 * Time Complexity: O(n²)
 * Space Complexity: O(1)
 */
export const bubbleSort = (arr, trackSteps = false) => {
  const array = [...arr];
  const steps = [];
  const n = array.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (trackSteps) {
        steps.push({
          array: [...array],
          comparing: [j, j + 1],
          sorted: Array.from({ length: n - i }, (_, idx) => n - 1 - idx),
          description: `Comparing ${array[j]} and ${array[j + 1]}`
        });
      }

      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];

        if (trackSteps) {
          steps.push({
            array: [...array],
            swapped: [j, j + 1],
            sorted: Array.from({ length: n - i }, (_, idx) => n - 1 - idx),
            description: `Swapped ${array[j]} and ${array[j + 1]}`
          });
        }
      }
    }
  }

  if (trackSteps) {
    steps.push({
      array: [...array],
      sorted: Array.from({ length: n }, (_, idx) => idx),
      description: 'Array is sorted!'
    });
  }

  return trackSteps ? { sorted: array, steps } : array;
};

/**
 * Quick Sort
 * Time Complexity: O(n log n) average, O(n²) worst
 * Space Complexity: O(log n)
 */
export const quickSort = (arr, trackSteps = false) => {
  const array = [...arr];
  const steps = [];

  const partition = (low, high) => {
    const pivot = array[high];
    let i = low - 1;

    if (trackSteps) {
      steps.push({
        array: [...array],
        pivot: high,
        range: [low, high],
        description: `Pivot selected: ${pivot}`
      });
    }

    for (let j = low; j < high; j++) {
      if (trackSteps) {
        steps.push({
          array: [...array],
          comparing: [j, high],
          pivot: high,
          description: `Comparing ${array[j]} with pivot ${pivot}`
        });
      }

      if (array[j] < pivot) {
        i++;
        [array[i], array[j]] = [array[j], array[i]];

        if (trackSteps) {
          steps.push({
            array: [...array],
            swapped: [i, j],
            pivot: high,
            description: `Swapped ${array[i]} and ${array[j]}`
          });
        }
      }
    }

    [array[i + 1], array[high]] = [array[high], array[i + 1]];

    if (trackSteps) {
      steps.push({
        array: [...array],
        swapped: [i + 1, high],
        description: `Placed pivot ${pivot} at correct position`
      });
    }

    return i + 1;
  };

  const quickSortHelper = (low, high) => {
    if (low < high) {
      const pi = partition(low, high);
      quickSortHelper(low, pi - 1);
      quickSortHelper(pi + 1, high);
    }
  };

  quickSortHelper(0, array.length - 1);

  if (trackSteps) {
    steps.push({
      array: [...array],
      sorted: Array.from({ length: array.length }, (_, idx) => idx),
      description: 'Array is sorted!'
    });
  }

  return trackSteps ? { sorted: array, steps } : array;
};

/**
 * Merge Sort
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 */
export const mergeSort = (arr, trackSteps = false) => {
  const steps = [];

  const merge = (left, right, startIdx) => {
    const result = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
      if (trackSteps) {
        steps.push({
          comparing: [left[i], right[j]],
          description: `Comparing ${left[i]} and ${right[j]}`
        });
      }

      if (left[i] <= right[j]) {
        result.push(left[i++]);
      } else {
        result.push(right[j++]);
      }
    }

    const merged = result.concat(i < left.length ? left.slice(i) : right.slice(j));

    if (trackSteps) {
      steps.push({
        merged,
        description: `Merged: [${merged.join(', ')}]`
      });
    }

    return merged;
  };

  const mergeSortHelper = (array) => {
    if (array.length <= 1) return array;

    const mid = Math.floor(array.length / 2);
    const left = mergeSortHelper(array.slice(0, mid));
    const right = mergeSortHelper(array.slice(mid));

    return merge(left, right, 0);
  };

  const sorted = mergeSortHelper([...arr]);

  if (trackSteps) {
    steps.push({
      array: sorted,
      sorted: Array.from({ length: sorted.length }, (_, idx) => idx),
      description: 'Array is sorted!'
    });
  }

  return trackSteps ? { sorted, steps } : sorted;
};

/**
 * Insertion Sort
 * Time Complexity: O(n²)
 * Space Complexity: O(1)
 */
export const insertionSort = (arr, trackSteps = false) => {
  const array = [...arr];
  const steps = [];

  for (let i = 1; i < array.length; i++) {
    const key = array[i];
    let j = i - 1;

    if (trackSteps) {
      steps.push({
        array: [...array],
        current: i,
        sorted: Array.from({ length: i }, (_, idx) => idx),
        description: `Inserting ${key} into sorted portion`
      });
    }

    while (j >= 0 && array[j] > key) {
      array[j + 1] = array[j];

      if (trackSteps) {
        steps.push({
          array: [...array],
          comparing: [j, j + 1],
          description: `Moving ${array[j]} to the right`
        });
      }

      j--;
    }

    array[j + 1] = key;

    if (trackSteps) {
      steps.push({
        array: [...array],
        inserted: j + 1,
        sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
        description: `Placed ${key} at position ${j + 1}`
      });
    }
  }

  if (trackSteps) {
    steps.push({
      array: [...array],
      sorted: Array.from({ length: array.length }, (_, idx) => idx),
      description: 'Array is sorted!'
    });
  }

  return trackSteps ? { sorted: array, steps } : array;
};
