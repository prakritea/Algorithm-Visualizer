import { useState } from "react";
import { AlgorithmType } from "@/lib/algorithms";
import { Play, Pause, RotateCcw, Plus, Minus, Upload, Minimize2, Search, X, ChevronDown, Sparkles } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface VisualizerControlsProps {
  algorithm: AlgorithmType;
  onAlgorithmChange: (algo: AlgorithmType) => void;
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  arraySize: number;
  onArraySizeChange: (size: number) => void;
  progress: number;
  totalSteps: number;
  onStepChange: (step: number) => void;
  onCustomDataClick: () => void;
  autoRotate: boolean;
  onAutoRotateToggle: () => void;
}

const ALGORITHM_GROUPS: {
  label: string;
  algorithms: { value: AlgorithmType; label: string; description: string }[];
}[] = [
    {
      label: "Sorting Algorithms",
      algorithms: [
        { value: "bubble", label: "Bubble Sort", description: "Simple comparison-based sorting" },
        { value: "insertion", label: "Insertion Sort", description: "Building sorted array" },
        { value: "selection", label: "Selection Sort", description: "Select minimum element" },
        { value: "quick", label: "Quick Sort", description: "Divide and conquer approach" },
        { value: "merge", label: "Merge Sort", description: "Stable divide and conquer" },
        { value: "heap", label: "Heap Sort", description: "Binary heap data structure" },
        { value: "shell", label: "Shell Sort", description: "Generalized insertion sort" },
        { value: "comb", label: "Comb Sort", description: "Improved bubble sort with gap" },
        { value: "counting", label: "Counting Sort", description: "Integer sorting using counts" },
        { value: "cycle", label: "Cycle Sort", description: "Minimize memory writes" },
        { value: "cocktail", label: "Cocktail Sort", description: "Bidirectional bubble sort" },
        { value: "oddeven", label: "Odd-Even Sort", description: "Parallel sorting variant" },
        { value: "gnome", label: "Gnome Sort", description: "Simple position-based sort" },
        { value: "pancake", label: "Pancake Sort", description: "Flip-based sorting" },
        { value: "stooge", label: "Stooge Sort", description: "Recursive divide-and-conquer" },
        { value: "mergebottomup", label: "Merge Sort (Bottom-Up)", description: "Iterative merge sort" },
        { value: "radixlsd", label: "Radix Sort (LSD)", description: "Least significant digit radix" },
        { value: "radixmsd", label: "Radix Sort (MSD)", description: "Most significant digit radix" },
        { value: "bucket", label: "Bucket Sort", description: "Distribution sort" },
        { value: "timsort", label: "Tim Sort", description: "Hybrid merge/insertion" },
        { value: "introsort", label: "Intro Sort", description: "Hybrid quick/heap/insertion" },
        { value: "bitonic", label: "Bitonic Sort", description: "Parallel sorting network" },
        { value: "smoothsort", label: "Smooth Sort", description: "Adaptive heap sort" },
      ]
    },
    {
      label: "Searching Algorithms",
      algorithms: [
        { value: "linear", label: "Linear Search", description: "Sequential search" },
        { value: "binary", label: "Binary Search", description: "Divide and conquer search" },
        { value: "jump", label: "Jump Search", description: "Block-based search" },
        { value: "interpolation", label: "Interpolation Search", description: "Position estimation search" },
        { value: "exponential", label: "Exponential Search", description: "Range doubling search" },
        { value: "ternary", label: "Ternary Search", description: "Three-way divide search" },
      ]
    },
    {
      label: "Graph Algorithms",
      algorithms: [
        { value: "bfs", label: "BFS", description: "Breadth-first search" },
        { value: "dfs", label: "DFS", description: "Depth-first search" },
        { value: "topo", label: "Topological Sort", description: "Linear ordering of vertices" },
        { value: "dijkstra", label: "Dijkstra", description: "Shortest path algorithm" },
        { value: "bellmanford", label: "Bellman-Ford", description: "Shortest path (negative weights)" },
        { value: "floyd", label: "Floyd-Warshall", description: "All-pairs shortest paths" },
        { value: "astar", label: "A* Search", description: "Heuristic-based pathfinding" },
        { value: "prim", label: "Prim's MST", description: "Minimum spanning tree" },
        { value: "kruskal", label: "Kruskal's MST", description: "Edge-based minimum spanning tree" },
        { value: "kosaraju", label: "Kosaraju's SCC", description: "Strongly connected components" },
        { value: "tarjan", label: "Tarjan's SCC", description: "Efficient SCC algorithm" },
        { value: "euler", label: "Euler Path", description: "Visit every edge once" },
        { value: "hamiltonian", label: "Hamiltonian Path", description: "Visit every vertex once" },
      ]
    },
    {
      label: "Tree Algorithms",
      algorithms: [
        { value: "inorder", label: "Inorder Traversal", description: "Left-Root-Right" },
        { value: "preorder", label: "Preorder Traversal", description: "Root-Left-Right" },
        { value: "postorder", label: "Postorder Traversal", description: "Left-Right-Root" },
        { value: "levelorder", label: "Level Order Traversal", description: "BFS traversal" },
        { value: "bst-insert", label: "BST Insert", description: "Binary search tree insertion" },
        { value: "bst-delete", label: "BST Delete", description: "Binary search tree deletion" },
        { value: "avl-rotate", label: "AVL Rotation", description: "Self-balancing tree rotation" },
        { value: "morris", label: "Morris Traversal", description: "O(1) space traversal" },
        { value: "rb-insert", label: "Red-Black Tree", description: "Color-based balancing" },
        { value: "threaded", label: "Threaded Binary Tree", description: "Null-pointer threads" },
      ]
    },
    {
      label: "Grid & Backtracking",
      algorithms: [
        { value: "nqueens", label: "N-Queens", description: "Place N queens safely" },
        { value: "rat-maze", label: "Rat in a Maze", description: "Find path in maze" },
        { value: "sudoku", label: "Sudoku Solver", description: "9x9 grid solver" },
        { value: "word-search", label: "Word Search", description: "Find word in grid" },
      ]
    },
    {
      label: "Dynamic Programming",
      algorithms: [
        { value: "fibonacci", label: "Fibonacci (DP)", description: "Sequence computation" },
        { value: "knapsack", label: "0/1 Knapsack", description: "Optimization problem" },
        { value: "lcs", label: "LCS", description: "Longest common subsequence" },
        { value: "edit-distance", label: "Edit Distance", description: "Min transform operations" },
        { value: "lis", label: "LIS", description: "Longest increasing subsequence" },
      ]
    }
  ];

const ALL_ALGORITHMS = ALGORITHM_GROUPS.flatMap(group => group.algorithms);

export function VisualizerControls({
  algorithm,
  onAlgorithmChange,
  isPlaying,
  onPlayPause,
  onReset,
  speed,
  onSpeedChange,
  arraySize,
  onArraySizeChange,
  progress,
  totalSteps,
  onStepChange,
  onCustomDataClick,
  autoRotate,
  onAutoRotateToggle,
}: VisualizerControlsProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAlgorithms = ALL_ALGORITHMS.filter(
    (algo) =>
      algo.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      algo.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedAlgo = ALL_ALGORITHMS.find(a => a.value === algorithm);

  return (
    <div className="space-y-6">
      {/* Algorithm Selection */}
      <div>
        <h3 className="text-sm font-semibold text-white/90 mb-3">Select Algorithm</h3>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" />
          <input
            type="text"
            placeholder="Search algorithms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-neon-purple focus:ring-2 focus:ring-neon-purple/50 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Categorized Dropdown */}
        <div className="space-y-4">
          <Select
            value={algorithm}
            onValueChange={(val: string) => {
              onAlgorithmChange(val as AlgorithmType);
              onReset();
              setSearchQuery("");
            }}
          >
            <SelectTrigger className="w-full h-14 bg-white/5 border-white/10 text-white rounded-xl focus:ring-neon-purple/50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-neon-purple/20 text-neon-purple">
                  <Sparkles size={18} />
                </div>
                <div className="text-left">
                  <SelectValue placeholder="Select algorithm" />
                  <div className="text-[10px] text-white/40 uppercase tracking-wider font-bold">
                    {ALGORITHM_GROUPS.find(g => g.algorithms.some(a => a.value === algorithm))?.label || "Algorithm Category"}
                  </div>
                </div>
              </div>
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-white/10 text-white max-h-[400px]">
              {ALGORITHM_GROUPS.map((group) => (
                <SelectGroup key={group.label}>
                  <SelectLabel className="text-neon-purple text-xs font-bold px-4 py-2 uppercase tracking-widest bg-white/5">
                    {group.label}
                  </SelectLabel>
                  {group.algorithms.map((algo) => (
                    <SelectItem
                      key={algo.value}
                      value={algo.value}
                      className="py-3 focus:bg-white/10 focus:text-white cursor-pointer"
                    >
                      <div className="flex flex-col">
                        <span className="font-semibold">{algo.label}</span>
                        <span className="text-[10px] text-white/40">{algo.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>

          {/* Quick Search Results (Inline Buttons for filtered view) */}
          {searchQuery && (
            <div className="grid grid-cols-2 gap-2 max-h-[200px] overflow-y-auto p-1">
              {filteredAlgorithms.slice(0, 6).map((algo) => (
                <button
                  key={algo.value}
                  onClick={() => {
                    onAlgorithmChange(algo.value);
                    onReset();
                    setSearchQuery("");
                  }}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${algorithm === algo.value
                    ? "bg-neon-purple text-white"
                    : "bg-white/5 text-white/60 hover:bg-white/10 border border-white/10"
                    }`}
                >
                  {algo.label}
                </button>
              ))}
              {filteredAlgorithms.length === 0 && (
                <p className="text-xs text-white/40 py-2 col-span-2 text-center">No results found</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Playback Controls */}
      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
        <h3 className="text-sm font-semibold text-white/90 mb-4">Playback</h3>
        <div className="flex flex-wrap gap-3 items-center justify-center sm:justify-start">
          <button
            onClick={onPlayPause}
            className="flex items-center gap-2 px-6 py-2 rounded-lg bg-neon-cyan text-black font-semibold hover:bg-neon-cyan/90 transition-all duration-200 hover:scale-105"
          >
            {isPlaying ? (
              <>
                <Pause size={20} />
                <span className="hidden sm:inline">Pause</span>
              </>
            ) : (
              <>
                <Play size={20} />
                <span className="hidden sm:inline">Play</span>
              </>
            )}
          </button>

          <button
            onClick={onReset}
            className="flex items-center gap-2 px-6 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all border border-white/20 hover:border-white/40"
          >
            <RotateCcw size={20} />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            onClick={onCustomDataClick}
            className="flex items-center gap-2 px-6 py-2 rounded-lg bg-neon-pink/20 text-neon-pink hover:bg-neon-pink/30 transition-all border border-neon-pink/50 hover:border-neon-pink"
          >
            <Upload size={20} />
            <span className="hidden sm:inline">Custom Data</span>
          </button>

          <button
            onClick={onAutoRotateToggle}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg transition-all border ${autoRotate
              ? "bg-neon-green/20 text-neon-green border-neon-green/50 hover:bg-neon-green/30"
              : "bg-white/10 text-white/60 border-white/20 hover:bg-white/20"
              }`}
          >
            <Minimize2 size={20} />
            <span className="hidden sm:inline">{autoRotate ? "Rotating" : "Stopped"}</span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-white/60 mb-2">
            <span>Step {progress + 1}</span>
            <span>{totalSteps} total</span>
          </div>
          <input
            type="range"
            min="0"
            max={totalSteps - 1}
            value={progress}
            onChange={(e) => onStepChange(parseInt(e.target.value))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-white/10"
            style={{
              background: `linear-gradient(to right, hsl(263, 85%, 55%) 0%, hsl(263, 85%, 55%) ${totalSteps > 1 ? ((progress / (totalSteps - 1)) * 100).toFixed(0) : 0
                }%, rgba(255,255,255,0.1) ${totalSteps > 1 ? ((progress / (totalSteps - 1)) * 100).toFixed(0) : 0}%, rgba(255,255,255,0.1) 100%)`,
            }}
          />
        </div>
      </div>

      {/* Speed Control */}
      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
        <h3 className="text-sm font-semibold text-white/90 mb-4">Animation Speed</h3>
        <div className="flex items-center gap-4">
          <button
            onClick={() => onSpeedChange(Math.max(0.25, speed - 0.25))}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
          >
            <Minus size={18} />
          </button>

          <div className="flex-1">
            <input
              type="range"
              min="0.25"
              max="2"
              step="0.25"
              value={speed}
              onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-white/10"
              style={{
                background: `linear-gradient(to right, hsl(200, 100%, 50%) 0%, hsl(200, 100%, 50%) ${((speed - 0.25) / (2 - 0.25)) * 100
                  }%, rgba(255,255,255,0.1) ${((speed - 0.25) / (2 - 0.25)) * 100}%, rgba(255,255,255,0.1) 100%)`,
              }}
            />
          </div>

          <button
            onClick={() => onSpeedChange(Math.min(2, speed + 0.25))}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
          >
            <Plus size={18} />
          </button>

          <div className="text-sm font-semibold text-neon-cyan min-w-12 text-right">{speed.toFixed(2)}x</div>
        </div>
      </div>

      {/* Array Size Control */}
      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
        <h3 className="text-sm font-semibold text-white/90 mb-4">Array Size</h3>
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              onArraySizeChange(Math.max(5, arraySize - 5));
              onReset();
            }}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
          >
            <Minus size={18} />
          </button>

          <div className="flex-1">
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              value={arraySize}
              onChange={(e) => {
                onArraySizeChange(parseInt(e.target.value));
                onReset();
              }}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-white/10"
              style={{
                background: `linear-gradient(to right, hsl(0, 100%, 50%) 0%, hsl(0, 100%, 50%) ${((arraySize - 5) / (50 - 5)) * 100
                  }%, rgba(255,255,255,0.1) ${((arraySize - 5) / (50 - 5)) * 100}%, rgba(255,255,255,0.1) 100%)`,
              }}
            />
          </div>

          <button
            onClick={() => {
              onArraySizeChange(Math.min(50, arraySize + 5));
              onReset();
            }}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
          >
            <Plus size={18} />
          </button>

          <div className="text-sm font-semibold text-neon-pink min-w-12 text-right">{arraySize}</div>
        </div>
      </div>
    </div>
  );
}
