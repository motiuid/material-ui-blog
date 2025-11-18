/**
 * Array and String Algorithms
 */

/**
 * Reverse a string
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export const reverseString = (str, trackSteps = false) => {
  const steps = [];
  const chars = str.split('');
  let left = 0;
  let right = chars.length - 1;

  if (trackSteps) {
    steps.push({
      array: [...chars],
      description: `Starting to reverse: "${str}"`
    });
  }

  while (left < right) {
    if (trackSteps) {
      steps.push({
        array: [...chars],
        swapping: [left, right],
        description: `Swapping positions ${left} and ${right}: '${chars[left]}' ↔ '${chars[right]}'`
      });
    }

    [chars[left], chars[right]] = [chars[right], chars[left]];
    left++;
    right--;

    if (trackSteps) {
      steps.push({
        array: [...chars],
        swapped: [left - 1, right + 1],
        description: `After swap: "${chars.join('')}"`
      });
    }
  }

  const result = chars.join('');

  if (trackSteps) {
    steps.push({
      array: [...chars],
      description: `Reversed: "${result}"`
    });
    return { result, steps };
  }

  return result;
};

/**
 * Check if a string is a palindrome
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export const isPalindrome = (str, trackSteps = false) => {
  const steps = [];
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0;
  let right = cleaned.length - 1;

  if (trackSteps) {
    steps.push({
      original: str,
      cleaned,
      description: `Checking if "${str}" is a palindrome`
    });
  }

  while (left < right) {
    if (trackSteps) {
      steps.push({
        cleaned,
        comparing: [left, right],
        chars: [cleaned[left], cleaned[right]],
        description: `Comparing '${cleaned[left]}' at position ${left} with '${cleaned[right]}' at position ${right}`
      });
    }

    if (cleaned[left] !== cleaned[right]) {
      if (trackSteps) {
        steps.push({
          cleaned,
          result: false,
          description: `Not a palindrome: '${cleaned[left]}' ≠ '${cleaned[right]}'`
        });
        return { result: false, steps };
      }
      return false;
    }

    left++;
    right--;
  }

  if (trackSteps) {
    steps.push({
      cleaned,
      result: true,
      description: `"${str}" is a palindrome!`
    });
    return { result: true, steps };
  }

  return true;
};

/**
 * Find the longest substring without repeating characters
 * Time Complexity: O(n)
 * Space Complexity: O(min(n, m)) where m is charset size
 */
export const longestUniqueSubstring = (str, trackSteps = false) => {
  const steps = [];
  const charMap = new Map();
  let maxLength = 0;
  let maxSubstring = '';
  let start = 0;

  if (trackSteps) {
    steps.push({
      string: str,
      description: `Finding longest substring without repeating characters in "${str}"`
    });
  }

  for (let end = 0; end < str.length; end++) {
    const char = str[end];

    if (charMap.has(char) && charMap.get(char) >= start) {
      if (trackSteps) {
        steps.push({
          string: str,
          window: [start, end],
          char,
          description: `Found duplicate '${char}', moving start from ${start} to ${charMap.get(char) + 1}`
        });
      }
      start = charMap.get(char) + 1;
    }

    charMap.set(char, end);
    const currentLength = end - start + 1;

    if (trackSteps) {
      steps.push({
        string: str,
        window: [start, end],
        currentSubstring: str.substring(start, end + 1),
        length: currentLength,
        description: `Current window: "${str.substring(start, end + 1)}" (length: ${currentLength})`
      });
    }

    if (currentLength > maxLength) {
      maxLength = currentLength;
      maxSubstring = str.substring(start, end + 1);

      if (trackSteps) {
        steps.push({
          string: str,
          maxSubstring,
          maxLength,
          description: `New max: "${maxSubstring}" (length: ${maxLength})`
        });
      }
    }
  }

  if (trackSteps) {
    steps.push({
      string: str,
      maxSubstring,
      maxLength,
      description: `Longest substring: "${maxSubstring}" (length: ${maxLength})`
    });
    return { result: maxSubstring, length: maxLength, steps };
  }

  return maxSubstring;
};

/**
 * Two Sum - Find two numbers that add up to target
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export const twoSum = (arr, target, trackSteps = false) => {
  const steps = [];
  const numMap = new Map();

  if (trackSteps) {
    steps.push({
      array: [...arr],
      target,
      description: `Finding two numbers that sum to ${target}`
    });
  }

  for (let i = 0; i < arr.length; i++) {
    const complement = target - arr[i];

    if (trackSteps) {
      steps.push({
        array: [...arr],
        current: i,
        value: arr[i],
        complement,
        description: `Checking ${arr[i]}, need ${complement} to reach ${target}`
      });
    }

    if (numMap.has(complement)) {
      const result = [numMap.get(complement), i];

      if (trackSteps) {
        steps.push({
          array: [...arr],
          result,
          values: [arr[result[0]], arr[result[1]]],
          description: `Found! ${arr[result[0]]} + ${arr[result[1]]} = ${target} at indices [${result[0]}, ${result[1]}]`
        });
        return { result, steps };
      }

      return result;
    }

    numMap.set(arr[i], i);
  }

  if (trackSteps) {
    steps.push({
      array: [...arr],
      description: `No two numbers sum to ${target}`
    });
    return { result: null, steps };
  }

  return null;
};

/**
 * Find maximum subarray sum (Kadane's Algorithm)
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export const maxSubarraySum = (arr, trackSteps = false) => {
  const steps = [];
  let maxSum = arr[0];
  let currentSum = arr[0];
  let start = 0;
  let end = 0;
  let tempStart = 0;

  if (trackSteps) {
    steps.push({
      array: [...arr],
      description: `Finding maximum subarray sum using Kadane's Algorithm`
    });
  }

  for (let i = 1; i < arr.length; i++) {
    if (trackSteps) {
      steps.push({
        array: [...arr],
        index: i,
        currentSum,
        maxSum,
        description: `At index ${i}: value = ${arr[i]}, current sum = ${currentSum}`
      });
    }

    if (currentSum < 0) {
      currentSum = arr[i];
      tempStart = i;

      if (trackSteps) {
        steps.push({
          array: [...arr],
          index: i,
          currentSum,
          description: `Reset: starting new subarray from index ${i}`
        });
      }
    } else {
      currentSum += arr[i];

      if (trackSteps) {
        steps.push({
          array: [...arr],
          subarray: [tempStart, i],
          currentSum,
          description: `Adding ${arr[i]}: new sum = ${currentSum}`
        });
      }
    }

    if (currentSum > maxSum) {
      maxSum = currentSum;
      start = tempStart;
      end = i;

      if (trackSteps) {
        steps.push({
          array: [...arr],
          maxSubarray: [start, end],
          maxSum,
          description: `New max: subarray [${start}, ${end}], sum = ${maxSum}`
        });
      }
    }
  }

  if (trackSteps) {
    steps.push({
      array: [...arr],
      maxSubarray: [start, end],
      subarray: arr.slice(start, end + 1),
      maxSum,
      description: `Maximum subarray: [${arr.slice(start, end + 1).join(', ')}], sum = ${maxSum}`
    });
    return { maxSum, subarray: arr.slice(start, end + 1), indices: [start, end], steps };
  }

  return maxSum;
};
