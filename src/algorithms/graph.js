/**
 * Graph Algorithms with step-by-step tracking for visualization
 */

/**
 * Breadth-First Search (BFS)
 * Time Complexity: O(V + E) where V = vertices, E = edges
 * Space Complexity: O(V)
 */
export const breadthFirstSearch = (graph, startNode, trackSteps = false) => {
  const steps = [];
  const visited = new Set();
  const queue = [startNode];
  const result = [];

  visited.add(startNode);

  if (trackSteps) {
    steps.push({
      queue: [...queue],
      visited: Array.from(visited),
      current: null,
      description: `Starting BFS from node ${startNode}`
    });
  }

  while (queue.length > 0) {
    const current = queue.shift();
    result.push(current);

    if (trackSteps) {
      steps.push({
        queue: [...queue],
        visited: Array.from(visited),
        current,
        description: `Visiting node ${current}`
      });
    }

    const neighbors = graph[current] || [];

    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);

        if (trackSteps) {
          steps.push({
            queue: [...queue],
            visited: Array.from(visited),
            current,
            neighbor,
            description: `Adding neighbor ${neighbor} to queue`
          });
        }
      }
    }
  }

  if (trackSteps) {
    steps.push({
      queue: [],
      visited: Array.from(visited),
      result,
      description: `BFS complete! Order: ${result.join(' → ')}`
    });
    return { result, steps };
  }

  return result;
};

/**
 * Depth-First Search (DFS) - Iterative
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 */
export const depthFirstSearch = (graph, startNode, trackSteps = false) => {
  const steps = [];
  const visited = new Set();
  const stack = [startNode];
  const result = [];

  if (trackSteps) {
    steps.push({
      stack: [...stack],
      visited: Array.from(visited),
      current: null,
      description: `Starting DFS from node ${startNode}`
    });
  }

  while (stack.length > 0) {
    const current = stack.pop();

    if (!visited.has(current)) {
      visited.add(current);
      result.push(current);

      if (trackSteps) {
        steps.push({
          stack: [...stack],
          visited: Array.from(visited),
          current,
          description: `Visiting node ${current}`
        });
      }

      const neighbors = graph[current] || [];

      // Add neighbors in reverse order to maintain left-to-right traversal
      for (let i = neighbors.length - 1; i >= 0; i--) {
        const neighbor = neighbors[i];
        if (!visited.has(neighbor)) {
          stack.push(neighbor);

          if (trackSteps) {
            steps.push({
              stack: [...stack],
              visited: Array.from(visited),
              current,
              neighbor,
              description: `Adding neighbor ${neighbor} to stack`
            });
          }
        }
      }
    }
  }

  if (trackSteps) {
    steps.push({
      stack: [],
      visited: Array.from(visited),
      result,
      description: `DFS complete! Order: ${result.join(' → ')}`
    });
    return { result, steps };
  }

  return result;
};

/**
 * Depth-First Search (DFS) - Recursive
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 */
export const depthFirstSearchRecursive = (graph, startNode, trackSteps = false) => {
  const steps = [];
  const visited = new Set();
  const result = [];

  const dfsHelper = (node) => {
    visited.add(node);
    result.push(node);

    if (trackSteps) {
      steps.push({
        visited: Array.from(visited),
        current: node,
        description: `Visiting node ${node}`
      });
    }

    const neighbors = graph[node] || [];

    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        if (trackSteps) {
          steps.push({
            visited: Array.from(visited),
            current: node,
            neighbor,
            description: `Exploring neighbor ${neighbor} from ${node}`
          });
        }
        dfsHelper(neighbor);
      }
    }
  };

  if (trackSteps) {
    steps.push({
      visited: Array.from(visited),
      description: `Starting DFS from node ${startNode}`
    });
  }

  dfsHelper(startNode);

  if (trackSteps) {
    steps.push({
      visited: Array.from(visited),
      result,
      description: `DFS complete! Order: ${result.join(' → ')}`
    });
    return { result, steps };
  }

  return result;
};

/**
 * Find shortest path using BFS
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 */
export const shortestPath = (graph, startNode, endNode, trackSteps = false) => {
  const steps = [];
  const visited = new Set();
  const queue = [[startNode]];
  visited.add(startNode);

  if (trackSteps) {
    steps.push({
      queue: queue.map(path => path.join(' → ')),
      visited: Array.from(visited),
      description: `Finding shortest path from ${startNode} to ${endNode}`
    });
  }

  while (queue.length > 0) {
    const path = queue.shift();
    const node = path[path.length - 1];

    if (trackSteps) {
      steps.push({
        queue: queue.map(p => p.join(' → ')),
        visited: Array.from(visited),
        currentPath: path.join(' → '),
        description: `Exploring path: ${path.join(' → ')}`
      });
    }

    if (node === endNode) {
      if (trackSteps) {
        steps.push({
          path,
          description: `Found shortest path: ${path.join(' → ')}`
        });
        return { path, steps };
      }
      return path;
    }

    const neighbors = graph[node] || [];

    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        const newPath = [...path, neighbor];
        queue.push(newPath);

        if (trackSteps) {
          steps.push({
            queue: queue.map(p => p.join(' → ')),
            visited: Array.from(visited),
            newPath: newPath.join(' → '),
            description: `Adding path: ${newPath.join(' → ')}`
          });
        }
      }
    }
  }

  if (trackSteps) {
    steps.push({
      description: `No path found from ${startNode} to ${endNode}`
    });
    return { path: null, steps };
  }

  return null;
};
