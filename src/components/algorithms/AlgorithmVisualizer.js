import React, { useState, useEffect } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Grid,
  Chip,
  Card,
  CardContent
} from '@material-ui/core';
import PlayArrowIcon from '@material-ui/icons/PlayArrow';
import PauseIcon from '@material-ui/icons/Pause';
import SkipNextIcon from '@material-ui/icons/SkipNext';
import SkipPreviousIcon from '@material-ui/icons/SkipPrevious';
import ReplayIcon from '@material-ui/icons/Replay';
import { bubbleSort, quickSort, mergeSort, insertionSort } from '../../algorithms/sorting';
import { linearSearch, binarySearch, jumpSearch } from '../../algorithms/searching';
import { breadthFirstSearch, depthFirstSearch, shortestPath } from '../../algorithms/graph';
import { reverseString, isPalindrome, longestUniqueSubstring, twoSum, maxSubarraySum } from '../../algorithms/arrayString';

const useStyles = makeStyles((theme) => ({
  container: {
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
  },
  paper: {
    padding: theme.spacing(3),
    marginBottom: theme.spacing(3),
  },
  visualizationBox: {
    minHeight: 300,
    padding: theme.spacing(3),
    backgroundColor: '#f5f5f5',
    borderRadius: theme.spacing(1),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing(1),
  },
  arrayElement: {
    padding: theme.spacing(2),
    minWidth: 60,
    textAlign: 'center',
    backgroundColor: '#fff',
    border: '2px solid #ccc',
    borderRadius: theme.spacing(1),
    fontWeight: 'bold',
    fontSize: '1.2rem',
    transition: 'all 0.3s ease',
  },
  comparing: {
    backgroundColor: '#fff3cd',
    borderColor: '#ffc107',
  },
  swapped: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },
  sorted: {
    backgroundColor: '#d1ecf1',
    borderColor: '#17a2b8',
  },
  found: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },
  controls: {
    display: 'flex',
    gap: theme.spacing(2),
    alignItems: 'center',
    marginTop: theme.spacing(2),
    flexWrap: 'wrap',
  },
  description: {
    marginTop: theme.spacing(2),
    padding: theme.spacing(2),
    backgroundColor: '#e3f2fd',
    borderRadius: theme.spacing(1),
  },
  graphNode: {
    padding: theme.spacing(2),
    minWidth: 50,
    minHeight: 50,
    textAlign: 'center',
    backgroundColor: '#fff',
    border: '2px solid #ccc',
    borderRadius: '50%',
    fontWeight: 'bold',
    fontSize: '1.2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  visited: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },
  current: {
    backgroundColor: '#ffc107',
    borderColor: '#ff9800',
  },
}));

const AlgorithmVisualizer = () => {
  const classes = useStyles();

  // State management
  const [category, setCategory] = useState('sorting');
  const [algorithm, setAlgorithm] = useState('bubbleSort');
  const [inputArray, setInputArray] = useState([64, 34, 25, 12, 22, 11, 90]);
  const [searchTarget, setSearchTarget] = useState(25);
  const [stringInput, setStringInput] = useState('hello');
  const [graphInput] = useState({
    A: ['B', 'C'],
    B: ['A', 'D', 'E'],
    C: ['A', 'F'],
    D: ['B'],
    E: ['B', 'F'],
    F: ['C', 'E']
  });
  const [startNode, setStartNode] = useState('A');
  const [endNode, setEndNode] = useState('F');

  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1000);

  // Algorithm categories and options
  const categories = {
    sorting: {
      label: 'Sorting',
      algorithms: {
        bubbleSort: 'Bubble Sort',
        quickSort: 'Quick Sort',
        mergeSort: 'Merge Sort',
        insertionSort: 'Insertion Sort',
      }
    },
    searching: {
      label: 'Searching',
      algorithms: {
        linearSearch: 'Linear Search',
        binarySearch: 'Binary Search',
        jumpSearch: 'Jump Search',
      }
    },
    graph: {
      label: 'Graph',
      algorithms: {
        bfs: 'Breadth-First Search',
        dfs: 'Depth-First Search',
        shortestPath: 'Shortest Path',
      }
    },
    arrayString: {
      label: 'Array/String',
      algorithms: {
        reverseString: 'Reverse String',
        isPalindrome: 'Check Palindrome',
        longestUnique: 'Longest Unique Substring',
        twoSum: 'Two Sum',
        maxSubarray: 'Max Subarray Sum',
      }
    }
  };

  // Run algorithm and get steps
  const runAlgorithm = () => {
    let result;

    switch (category) {
      case 'sorting':
        const sortArray = [...inputArray];
        switch (algorithm) {
          case 'bubbleSort':
            result = bubbleSort(sortArray, true);
            break;
          case 'quickSort':
            result = quickSort(sortArray, true);
            break;
          case 'mergeSort':
            result = mergeSort(sortArray, true);
            break;
          case 'insertionSort':
            result = insertionSort(sortArray, true);
            break;
          default:
            result = { steps: [] };
        }
        break;

      case 'searching':
        const searchArray = [...inputArray];
        switch (algorithm) {
          case 'linearSearch':
            result = linearSearch(searchArray, searchTarget, true);
            break;
          case 'binarySearch':
            result = binarySearch(searchArray.sort((a, b) => a - b), searchTarget, true);
            break;
          case 'jumpSearch':
            result = jumpSearch(searchArray.sort((a, b) => a - b), searchTarget, true);
            break;
          default:
            result = { steps: [] };
        }
        break;

      case 'graph':
        switch (algorithm) {
          case 'bfs':
            result = breadthFirstSearch(graphInput, startNode, true);
            break;
          case 'dfs':
            result = depthFirstSearch(graphInput, startNode, true);
            break;
          case 'shortestPath':
            result = shortestPath(graphInput, startNode, endNode, true);
            break;
          default:
            result = { steps: [] };
        }
        break;

      case 'arrayString':
        switch (algorithm) {
          case 'reverseString':
            result = reverseString(stringInput, true);
            break;
          case 'isPalindrome':
            result = isPalindrome(stringInput, true);
            break;
          case 'longestUnique':
            result = longestUniqueSubstring(stringInput, true);
            break;
          case 'twoSum':
            result = twoSum(inputArray, searchTarget, true);
            break;
          case 'maxSubarray':
            result = maxSubarraySum(inputArray, true);
            break;
          default:
            result = { steps: [] };
        }
        break;

      default:
        result = { steps: [] };
    }

    setSteps(result.steps || []);
    setCurrentStep(0);
    setIsPlaying(false);
  };

  // Auto-play effect
  useEffect(() => {
    let interval;
    if (isPlaying && currentStep < steps.length - 1) {
      interval = setInterval(() => {
        setCurrentStep(prev => prev + 1);
      }, speed);
    } else if (currentStep >= steps.length - 1) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentStep, steps.length, speed]);

  // Reset when algorithm or category changes
  useEffect(() => {
    setSteps([]);
    setCurrentStep(0);
    setIsPlaying(false);
  }, [algorithm, category]);

  // Render array visualization
  const renderArrayVisualization = () => {
    const step = steps[currentStep];
    if (!step) return null;

    const array = step.array || [];

    return (
      <Box className={classes.visualizationBox}>
        {array.map((value, index) => {
          let className = classes.arrayElement;

          if (step.comparing && step.comparing.includes(index)) {
            className += ` ${classes.comparing}`;
          }
          if (step.swapped && step.swapped.includes(index)) {
            className += ` ${classes.swapped}`;
          }
          if (step.sorted && step.sorted.includes(index)) {
            className += ` ${classes.sorted}`;
          }
          if (step.found === index || step.checking === index) {
            className += ` ${classes.found}`;
          }
          if (step.current === index) {
            className += ` ${classes.comparing}`;
          }

          return (
            <Box key={index} className={className}>
              {value}
            </Box>
          );
        })}
      </Box>
    );
  };

  // Render graph visualization
  const renderGraphVisualization = () => {
    const step = steps[currentStep];
    if (!step) return null;

    const nodes = Object.keys(graphInput);

    return (
      <Box className={classes.visualizationBox}>
        <Grid container spacing={2} justifyContent="center">
          {nodes.map(node => {
            let className = classes.graphNode;

            if (step.visited && step.visited.includes(node)) {
              className += ` ${classes.visited}`;
            }
            if (step.current === node) {
              className += ` ${classes.current}`;
            }

            return (
              <Grid item key={node}>
                <Box className={className}>{node}</Box>
              </Grid>
            );
          })}
        </Grid>

        {step.queue && (
          <Box mt={2}>
            <Typography variant="subtitle2">Queue:</Typography>
            <Box display="flex" gap={1} mt={1}>
              {step.queue.map((item, idx) => (
                <Chip key={idx} label={item} color="primary" />
              ))}
            </Box>
          </Box>
        )}

        {step.stack && (
          <Box mt={2}>
            <Typography variant="subtitle2">Stack:</Typography>
            <Box display="flex" gap={1} mt={1}>
              {step.stack.map((item, idx) => (
                <Chip key={idx} label={item} color="secondary" />
              ))}
            </Box>
          </Box>
        )}
      </Box>
    );
  };

  // Render string visualization
  const renderStringVisualization = () => {
    const step = steps[currentStep];
    if (!step) return null;

    const chars = step.array || [];

    return (
      <Box className={classes.visualizationBox}>
        {chars.map((char, index) => {
          let className = classes.arrayElement;

          if (step.swapping && step.swapping.includes(index)) {
            className += ` ${classes.comparing}`;
          }
          if (step.comparing && step.comparing.includes(index)) {
            className += ` ${classes.comparing}`;
          }

          return (
            <Box key={index} className={className}>
              {char}
            </Box>
          );
        })}
      </Box>
    );
  };

  // Select appropriate visualization
  const renderVisualization = () => {
    if (steps.length === 0) {
      return (
        <Box className={classes.visualizationBox}>
          <Typography variant="h6" color="textSecondary">
            Click "Run Algorithm" to start visualization
          </Typography>
        </Box>
      );
    }

    if (category === 'graph') {
      return renderGraphVisualization();
    } else if (category === 'arrayString' && (algorithm === 'reverseString' || algorithm === 'isPalindrome')) {
      return renderStringVisualization();
    } else {
      return renderArrayVisualization();
    }
  };

  const currentStepData = steps[currentStep];

  return (
    <Container className={classes.container} maxWidth="lg">
      <Typography variant="h3" gutterBottom>
        Algorithm Visualizer
      </Typography>

      <Paper className={classes.paper}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select value={category} onChange={(e) => setCategory(e.target.value)}>
                {Object.keys(categories).map(cat => (
                  <MenuItem key={cat} value={cat}>{categories[cat].label}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <InputLabel>Algorithm</InputLabel>
              <Select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)}>
                {Object.entries(categories[category].algorithms).map(([key, label]) => (
                  <MenuItem key={key} value={key}>{label}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {(category === 'sorting' || category === 'searching' ||
            (category === 'arrayString' && (algorithm === 'twoSum' || algorithm === 'maxSubarray'))) && (
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Array (comma-separated)"
                value={inputArray.join(', ')}
                onChange={(e) => setInputArray(e.target.value.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n)))}
              />
            </Grid>
          )}

          {category === 'searching' && (
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                type="number"
                label="Search Target"
                value={searchTarget}
                onChange={(e) => setSearchTarget(parseInt(e.target.value))}
              />
            </Grid>
          )}

          {category === 'arrayString' && algorithm !== 'twoSum' && algorithm !== 'maxSubarray' && (
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="String Input"
                value={stringInput}
                onChange={(e) => setStringInput(e.target.value)}
              />
            </Grid>
          )}

          {category === 'arrayString' && algorithm === 'twoSum' && (
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                type="number"
                label="Target Sum"
                value={searchTarget}
                onChange={(e) => setSearchTarget(parseInt(e.target.value))}
              />
            </Grid>
          )}

          {category === 'graph' && (
            <>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  label="Start Node"
                  value={startNode}
                  onChange={(e) => setStartNode(e.target.value)}
                />
              </Grid>
              {algorithm === 'shortestPath' && (
                <Grid item xs={12} sm={6} md={3}>
                  <TextField
                    fullWidth
                    label="End Node"
                    value={endNode}
                    onChange={(e) => setEndNode(e.target.value)}
                  />
                </Grid>
              )}
            </>
          )}
        </Grid>

        <Box mt={3}>
          <Button
            variant="contained"
            color="primary"
            onClick={runAlgorithm}
            fullWidth
          >
            Run Algorithm
          </Button>
        </Box>
      </Paper>

      {steps.length > 0 && (
        <>
          <Paper className={classes.paper}>
            {renderVisualization()}

            {currentStepData && (
              <Card className={classes.description}>
                <CardContent>
                  <Typography variant="h6">Step {currentStep + 1} of {steps.length}</Typography>
                  <Typography variant="body1" style={{ marginTop: 8 }}>
                    {currentStepData.description}
                  </Typography>
                </CardContent>
              </Card>
            )}

            <Box className={classes.controls}>
              <Button
                variant="outlined"
                onClick={() => setCurrentStep(0)}
                disabled={currentStep === 0}
                startIcon={<SkipPreviousIcon />}
              >
                First
              </Button>

              <Button
                variant="outlined"
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
              >
                Previous
              </Button>

              <Button
                variant="contained"
                color="primary"
                onClick={() => setIsPlaying(!isPlaying)}
                disabled={currentStep >= steps.length - 1}
                startIcon={isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
              >
                {isPlaying ? 'Pause' : 'Play'}
              </Button>

              <Button
                variant="outlined"
                onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                disabled={currentStep >= steps.length - 1}
              >
                Next
              </Button>

              <Button
                variant="outlined"
                onClick={() => setCurrentStep(steps.length - 1)}
                disabled={currentStep >= steps.length - 1}
                startIcon={<SkipNextIcon />}
              >
                Last
              </Button>

              <Button
                variant="outlined"
                color="secondary"
                onClick={() => {
                  setCurrentStep(0);
                  setIsPlaying(false);
                }}
                startIcon={<ReplayIcon />}
              >
                Reset
              </Button>
            </Box>

            <Box mt={3}>
              <Typography gutterBottom>Animation Speed: {(2000 - speed) / 10}%</Typography>
              <Slider
                value={speed}
                onChange={(e, newValue) => setSpeed(newValue)}
                min={100}
                max={2000}
                step={100}
                marks
                valueLabelDisplay="auto"
                valueLabelFormat={(value) => `${(2000 - value) / 10}%`}
              />
            </Box>
          </Paper>
        </>
      )}
    </Container>
  );
};

export default AlgorithmVisualizer;
