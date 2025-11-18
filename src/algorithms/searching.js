/**
 * Searching Algorithms with step-by-step tracking for visualization
 */

/**
 * Linear Search
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export const linearSearch = (arr, target, trackSteps = false) => {
  const steps = [];

  for (let i = 0; i < arr.length; i++) {
    if (trackSteps) {
      steps.push({
        array: [...arr],
        checking: i,
        description: `Checking index ${i}: ${arr[i]} === ${target}?`
      });
    }

    if (arr[i] === target) {
      if (trackSteps) {
        steps.push({
          array: [...arr],
          found: i,
          description: `Found ${target} at index ${i}!`
        });
        return { index: i, steps };
      }
      return i;
    }
  }

  if (trackSteps) {
    steps.push({
      array: [...arr],
      description: `${target} not found in array`
    });
    return { index: -1, steps };
  }

  return -1;
};

/**
 * Binary Search (requires sorted array)
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 */
export const binarySearch = (arr, target, trackSteps = false) => {
  const steps = [];
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (trackSteps) {
      steps.push({
        array: [...arr],
        left,
        right,
        mid,
        description: `Searching in range [${left}, ${right}], mid = ${mid}, value = ${arr[mid]}`
      });
    }

    if (arr[mid] === target) {
      if (trackSteps) {
        steps.push({
          array: [...arr],
          found: mid,
          description: `Found ${target} at index ${mid}!`
        });
        return { index: mid, steps };
      }
      return mid;
    }

    if (arr[mid] < target) {
      if (trackSteps) {
        steps.push({
          array: [...arr],
          left: mid + 1,
          right,
          description: `${arr[mid]} < ${target}, searching right half`
        });
      }
      left = mid + 1;
    } else {
      if (trackSteps) {
        steps.push({
          array: [...arr],
          left,
          right: mid - 1,
          description: `${arr[mid]} > ${target}, searching left half`
        });
      }
      right = mid - 1;
    }
  }

  if (trackSteps) {
    steps.push({
      array: [...arr],
      description: `${target} not found in array`
    });
    return { index: -1, steps };
  }

  return -1;
};

/**
 * Jump Search (requires sorted array)
 * Time Complexity: O(√n)
 * Space Complexity: O(1)
 */
export const jumpSearch = (arr, target, trackSteps = false) => {
  const steps = [];
  const n = arr.length;
  const jumpSize = Math.floor(Math.sqrt(n));
  let jump = jumpSize;
  let prev = 0;

  if (trackSteps) {
    steps.push({
      array: [...arr],
      description: `Starting jump search with jump size ${jumpSize}`
    });
  }

  // Find the block where target may be present
  while (arr[Math.min(jump, n) - 1] < target) {
    if (trackSteps) {
      steps.push({
        array: [...arr],
        checking: Math.min(jump, n) - 1,
        range: [prev, Math.min(jump, n) - 1],
        description: `Jumping to index ${Math.min(jump, n) - 1}, value = ${arr[Math.min(jump, n) - 1]}`
      });
    }

    prev = jump;
    jump += jumpSize;

    if (prev >= n) {
      if (trackSteps) {
        steps.push({
          array: [...arr],
          description: `${target} not found in array`
        });
        return { index: -1, steps };
      }
      return -1;
    }
  }

  // Linear search in the identified block
  if (trackSteps) {
    steps.push({
      array: [...arr],
      range: [prev, Math.min(jump, n)],
      description: `Performing linear search in block [${prev}, ${Math.min(jump, n)}]`
    });
  }

  while (arr[prev] < target) {
    if (trackSteps) {
      steps.push({
        array: [...arr],
        checking: prev,
        description: `Checking index ${prev}: ${arr[prev]} === ${target}?`
      });
    }

    prev++;

    if (prev === Math.min(jump, n)) {
      if (trackSteps) {
        steps.push({
          array: [...arr],
          description: `${target} not found in array`
        });
        return { index: -1, steps };
      }
      return -1;
    }
  }

  if (arr[prev] === target) {
    if (trackSteps) {
      steps.push({
        array: [...arr],
        found: prev,
        description: `Found ${target} at index ${prev}!`
      });
      return { index: prev, steps };
    }
    return prev;
  }

  if (trackSteps) {
    steps.push({
      array: [...arr],
      description: `${target} not found in array`
    });
    return { index: -1, steps };
  }

  return -1;
};
