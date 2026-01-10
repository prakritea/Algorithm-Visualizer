import { useEffect, useState } from "react";
import { Visualizer3D } from "@/components/Visualizer3D";
import { GraphVisualizer } from "@/components/GraphVisualizer";
import { TreeVisualizer } from "@/components/TreeVisualizer";
import { GridVisualizer } from "@/components/GridVisualizer";
import { TextVisualizer } from "@/components/TextVisualizer";
import { NumberVisualizer } from "@/components/NumberVisualizer";
import { VisualizerControls } from "@/components/VisualizerControls";
import { CustomDataInput } from "@/components/CustomDataInput";
import { visualizer, AlgorithmType, VisualizationStep } from "@/lib/algorithms";
import { graphAlgorithms, treeAlgorithms } from "@/lib/graphTreeAlgorithms";
import { gridAlgorithms, dpAlgorithms } from "@/lib/gridDpAlgorithms";
import { GraphVisualizationStep, TreeVisualizationStep, GridVisualizationStep, TextVisualizationStep, NumberVisualizationStep } from "@/lib/visualizationTypes";

export default function Index() {
  const [algorithm, setAlgorithm] = useState<AlgorithmType>("bubble");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState<VisualizationStep[]>([]);
  const [graphSteps, setGraphSteps] = useState<GraphVisualizationStep[]>([]);
  const [treeSteps, setTreeSteps] = useState<TreeVisualizationStep[]>([]);
  const [gridSteps, setGridSteps] = useState<GridVisualizationStep[]>([]);
  const [textSteps, setTextSteps] = useState<TextVisualizationStep[]>([]);
  const [numberSteps, setNumberSteps] = useState<NumberVisualizationStep[]>([]);
  const [speed, setSpeed] = useState(1);
  const [arraySize, setArraySize] = useState(20);
  const [showCustomDataInput, setShowCustomDataInput] = useState(false);
  const [customArray, setCustomArray] = useState<number[] | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);

  // Determine visualization type based on algorithm
  const getVisualizationType = (algo: AlgorithmType): 'array' | 'graph' | 'tree' | 'grid' | 'text' | 'number' => {
    if (['bfs', 'dfs', 'dijkstra', 'prim', 'topo', 'bellmanford', 'floyd', 'astar', 'kruskal', 'kosaraju', 'tarjan', 'euler', 'hamiltonian'].includes(algo)) return 'graph';
    if (['inorder', 'preorder', 'postorder', 'bst-insert', 'bst-delete', 'levelorder', 'avl-rotate', 'morris', 'rb-insert', 'threaded'].includes(algo)) return 'tree';
    if (['nqueens', 'sudoku', 'rat-maze', 'word-search'].includes(algo)) return 'grid';
    if (['lcs', 'edit-distance', 'kmp', 'rabin-karp'].includes(algo)) return 'text';
    if (['fibonacci', 'coin-change', 'knapsack', 'lis', 'sieve'].includes(algo)) return 'number';
    return 'array';
  };

  const visualizationType = getVisualizationType(algorithm);

  // Initialize visualization with random array or custom array
  useEffect(() => {
    if (visualizationType === 'array') {
      const array = customArray || visualizer.generateRandomArray(arraySize, 100);
      const newSteps = visualizer.visualize(algorithm, array);
      setSteps(newSteps);
      setGraphSteps([]);
      setTreeSteps([]);
    } else if (visualizationType === 'graph') {
      let newSteps: GraphVisualizationStep[] = [];
      if (algorithm === 'bfs') newSteps = graphAlgorithms.bfs();
      else if (algorithm === 'dfs') newSteps = graphAlgorithms.dfs();
      else if (algorithm === 'dijkstra') newSteps = graphAlgorithms.dijkstra();
      else if (algorithm === 'prim') newSteps = graphAlgorithms.primMST();
      else if (algorithm === 'topo') newSteps = graphAlgorithms.topologicalSort();
      else if (algorithm === 'bellmanford') newSteps = graphAlgorithms.bellmanFord();
      else if (algorithm === 'floyd') newSteps = graphAlgorithms.floydWarshall();
      else if (algorithm === 'astar') newSteps = graphAlgorithms.aStar();
      else if (algorithm === 'kruskal') newSteps = graphAlgorithms.kruskalMST();
      else if (algorithm === 'kosaraju') newSteps = graphAlgorithms.kosarajuSCC();
      else if (algorithm === 'tarjan') newSteps = graphAlgorithms.tarjanSCC();
      else if (algorithm === 'euler') newSteps = graphAlgorithms.eulerPath();
      else if (algorithm === 'hamiltonian') newSteps = graphAlgorithms.hamiltonianPath();
      setGraphSteps(newSteps);
      setSteps([]);
      setTreeSteps([]);
    } else if (visualizationType === 'tree') {
      let newSteps: TreeVisualizationStep[] = [];
      if (algorithm === 'inorder') newSteps = treeAlgorithms.inorderTraversal();
      else if (algorithm === 'preorder') newSteps = treeAlgorithms.preorderTraversal();
      else if (algorithm === 'postorder') newSteps = treeAlgorithms.postorderTraversal();
      else if (algorithm === 'levelorder') newSteps = treeAlgorithms.levelOrderTraversal();
      else if (algorithm === 'bst-insert') newSteps = treeAlgorithms.bstInsert(Math.floor(Math.random() * 100));
      else if (algorithm === 'bst-delete') newSteps = treeAlgorithms.bstDelete(40);
      else if (algorithm === 'avl-rotate') newSteps = treeAlgorithms.avlRotations();
      else if (algorithm === 'morris') newSteps = treeAlgorithms.morrisTraversal();
      else if (algorithm === 'rb-insert') newSteps = treeAlgorithms.redBlackInsert(Math.floor(Math.random() * 100));
      else if (algorithm === 'threaded') newSteps = treeAlgorithms.threadedBinaryTree();
      setTreeSteps(newSteps);
      setSteps([]);
      setGraphSteps([]);
    } else if (visualizationType === 'grid') {
      let newSteps: GridVisualizationStep[] = [];
      if (algorithm === 'nqueens') newSteps = gridAlgorithms.nQueens(8);
      else if (algorithm === 'rat-maze') newSteps = gridAlgorithms.ratInMaze(6);
      else if (algorithm === 'sudoku') newSteps = gridAlgorithms.sudokuSolver();
      else if (algorithm === 'word-search') newSteps = gridAlgorithms.wordSearch();
      else if (algorithm === 'sieve') newSteps = gridAlgorithms.sieve(30);
      setGridSteps(newSteps);
      setSteps([]);
      setGraphSteps([]);
      setTreeSteps([]);
    } else if (visualizationType === 'text') {
      let newSteps: TextVisualizationStep[] = [];
      if (algorithm === 'lcs') newSteps = dpAlgorithms.lcs();
      else if (algorithm === 'edit-distance') newSteps = dpAlgorithms.editDistance();
      setTextSteps(newSteps);
      setSteps([]);
      setGraphSteps([]);
      setTreeSteps([]);
      setGridSteps([]);
    } else if (visualizationType === 'number') {
      let newSteps: NumberVisualizationStep[] = [];
      if (algorithm === 'fibonacci') newSteps = dpAlgorithms.fibonacci(10);
      else if (algorithm === 'knapsack') newSteps = dpAlgorithms.knapsack();
      else if (algorithm === 'coin-change') newSteps = dpAlgorithms.coinChange();
      else if (algorithm === 'lis') newSteps = dpAlgorithms.lis();
      setNumberSteps(newSteps);
      setSteps([]);
      setGraphSteps([]);
      setTreeSteps([]);
      setGridSteps([]);
      setTextSteps([]);
    }
    setCurrentStep(0);
    setIsPlaying(false);
  }, [algorithm, arraySize, customArray, visualizationType]);

  // Handle animation loop
  useEffect(() => {
    const totalSteps = visualizationType === 'array' ? steps.length :
      visualizationType === 'graph' ? graphSteps.length :
        visualizationType === 'grid' ? gridSteps.length :
          visualizationType === 'text' ? textSteps.length :
            visualizationType === 'number' ? numberSteps.length :
              treeSteps.length;

    if (!isPlaying || totalSteps === 0) return;

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < totalSteps - 1) {
          return prev + 1;
        } else {
          setIsPlaying(false);
          return prev;
        }
      });
    }, 100 / speed);

    return () => clearInterval(interval);
  }, [isPlaying, steps.length, graphSteps.length, treeSteps.length, speed, visualizationType]);

  const handleAlgorithmChange = (algo: AlgorithmType) => {
    setAlgorithm(algo);
  };

  const handlePlayPause = () => {
    const totalSteps = visualizationType === 'array' ? steps.length :
      visualizationType === 'graph' ? graphSteps.length :
        treeSteps.length;
    if (currentStep === totalSteps - 1) {
      setCurrentStep(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handleStepChange = (step: number) => {
    setCurrentStep(step);
    setIsPlaying(false);
  };

  const handleCustomDataSubmit = (data: number[]) => {
    setCustomArray(data);
    setShowCustomDataInput(false);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-pink bg-clip-text text-transparent">
                Algorithm Visualizer
              </h1>
              <p className="text-white/60 text-sm sm:text-base mt-1">
                Interactive 3D visualization of sorting algorithms
              </p>
            </div>
            <div className="text-right text-sm text-white/40">
              <p>Step: {currentStep + 1} / {
                visualizationType === 'array' ? steps.length :
                  visualizationType === 'graph' ? graphSteps.length :
                    visualizationType === 'grid' ? gridSteps.length :
                      visualizationType === 'text' ? textSteps.length :
                        visualizationType === 'number' ? numberSteps.length :
                          treeSteps.length
              }</p>
              <p className="text-xs mt-1">Algorithm: <span className="text-neon-purple font-semibold">{algorithm.toUpperCase()}</span></p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Visualizer - Takes up 2 columns on large screens */}
          <div className="lg:col-span-2 flex flex-col">
            <div className="flex-1 min-h-[400px] sm:min-h-[500px] rounded-xl overflow-hidden">
              {visualizationType === 'array' && steps.length > 0 && (
                <Visualizer3D steps={steps} currentStep={currentStep} arraySize={arraySize} autoRotate={autoRotate} />
              )}
              {visualizationType === 'graph' && graphSteps.length > 0 && (
                <GraphVisualizer step={graphSteps[currentStep]} autoRotate={autoRotate} />
              )}
              {visualizationType === 'tree' && treeSteps.length > 0 && (
                <TreeVisualizer step={treeSteps[currentStep]} autoRotate={autoRotate} />
              )}
              {visualizationType === 'grid' && gridSteps.length > 0 && (
                <GridVisualizer step={gridSteps[currentStep]} autoRotate={autoRotate} />
              )}
              {visualizationType === 'text' && textSteps.length > 0 && (
                <TextVisualizer step={textSteps[currentStep]} />
              )}
              {visualizationType === 'number' && numberSteps.length > 0 && (
                <NumberVisualizer step={numberSteps[currentStep]} />
              )}
            </div>
          </div>

          {/* Controls - Sidebar on large screens */}
          <div className="lg:col-span-1 flex flex-col gap-4">
            <VisualizerControls
              algorithm={algorithm}
              onAlgorithmChange={handleAlgorithmChange}
              isPlaying={isPlaying}
              onPlayPause={handlePlayPause}
              onReset={handleReset}
              speed={speed}
              onSpeedChange={setSpeed}
              arraySize={arraySize}
              onArraySizeChange={setArraySize}
              progress={currentStep}
              totalSteps={
                visualizationType === 'array' ? steps.length :
                  visualizationType === 'graph' ? graphSteps.length :
                    visualizationType === 'grid' ? gridSteps.length :
                      visualizationType === 'text' ? textSteps.length :
                        visualizationType === 'number' ? numberSteps.length :
                          treeSteps.length
              }
              onStepChange={handleStepChange}
              onCustomDataClick={() => setShowCustomDataInput(true)}
              autoRotate={autoRotate}
              onAutoRotateToggle={() => setAutoRotate(!autoRotate)}
            />
          </div>
        </div>
      </main>

      {/* Footer Info */}
      <footer className="border-t border-white/10 mt-12 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            <div>
              <h4 className="font-semibold text-neon-purple mb-2">Time Complexity</h4>
              <p className="text-xs text-white/60">
                {algorithm === "quick"
                  ? "O(n log n) avg"
                  : algorithm === "merge"
                    ? "O(n log n)"
                    : algorithm === "bubble"
                      ? "O(n²)"
                      : algorithm === "insertion"
                        ? "O(n²)"
                        : "O(n²)"}
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-neon-cyan mb-2">Space Complexity</h4>
              <p className="text-xs text-white/60">
                {algorithm === "merge" ? "O(n)" : "O(1) - O(log n)"}
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-neon-pink mb-2">Stability</h4>
              <p className="text-xs text-white/60">
                {["merge", "insertion", "bubble"].includes(algorithm) ? "Stable" : "Unstable"}
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white/80 mb-2">Comparing</h4>
              <p className="text-xs text-white/60 text-neon-pink">■ Elements being compared</p>
            </div>
            <div>
              <h4 className="font-semibold text-white/80 mb-2">Sorted</h4>
              <p className="text-xs text-white/60 text-neon-green">■ Sorted elements</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Custom Data Input Modal */}
      {showCustomDataInput && (
        <CustomDataInput
          onDataSubmit={handleCustomDataSubmit}
          onCancel={() => setShowCustomDataInput(false)}
        />
      )}
    </div>
  );
}
