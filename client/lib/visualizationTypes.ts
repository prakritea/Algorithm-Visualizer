// Visualization type definitions for different algorithm categories

// ============= GRAPH VISUALIZATION =============

export interface GraphNode {
    id: number;
    label: string;
    x?: number;  // Position for layout
    y?: number;
    z?: number;
}

export interface GraphEdge {
    from: number;
    to: number;
    weight?: number;
    directed?: boolean;
}

export interface GraphVisualizationStep {
    nodes: GraphNode[];
    edges: GraphEdge[];
    visitedNodes: number[];      // Nodes that have been visited
    currentNode?: number;         // Currently processing node
    exploringEdge?: [number, number];  // Edge being explored
    path?: number[];              // Final path (for pathfinding)
    distances?: Map<number, number>;   // Distance labels (Dijkstra, etc.)
    mstEdges?: [number, number][];     // MST edges (Prim's, Kruskal's)
    topologicalOrder?: number[];       // Result of topological sort
    components?: number[][];           // Strongly connected components
}

// ============= TREE VISUALIZATION =============

export interface TreeNode {
    id: number;
    value: number;
    left?: TreeNode;
    right?: TreeNode;
    height?: number;      // For AVL trees
    balanceFactor?: number;
    color?: 'red' | 'black'; // For Red-Black trees
}

export interface TreeVisualizationStep {
    root: TreeNode | null;
    highlightedNodes: number[];   // Nodes being examined
    currentNode?: number;         // Currently processing node
    operation?: 'insert' | 'delete' | 'search' | 'rotate';
    rotationType?: 'left' | 'right' | 'left-right' | 'right-left';
    traversalOrder?: number[];    // For traversal algorithms
}

// ============= GRID VISUALIZATION =============

export interface GridCell {
    row: number;
    col: number;
    type: 'empty' | 'wall' | 'start' | 'end' | 'path' | 'visited' | 'exploring';
    value?: number | string;  // For DP table values or board characters
}

export interface GridVisualizationStep {
    grid: GridCell[][];
    currentCell?: [number, number];
    exploringCells?: [number, number][];
    path?: [number, number][];
    backtracking?: boolean;
}

// ============= TEXT/STRING VISUALIZATION =============

export interface TextVisualizationStep {
    text1: string;
    text2?: string;  // For comparison algorithms (LCS, Edit Distance)
    highlightedIndices: number[];
    currentIndex?: number;
    dpTable?: number[][];  // For DP string algorithms
    matches?: [number, number][];  // Matching characters
}

// ============= NUMBER/SEQUENCE VISUALIZATION =============

export interface NumberVisualizationStep {
    sequence: number[];
    dpTable?: number[] | number[][];
    highlightedIndices: number[];
    currentValue?: number;
    operation?: string;  // Description of current operation
}

// ============= UNIFIED VISUALIZATION STEP =============

export type VisualizationType =
    | 'array'
    | 'graph'
    | 'tree'
    | 'grid'
    | 'text'
    | 'number';

export interface UnifiedVisualizationStep {
    type: VisualizationType;
    data:
    | import('./algorithms').VisualizationStep  // Array visualization
    | GraphVisualizationStep
    | TreeVisualizationStep
    | GridVisualizationStep
    | TextVisualizationStep
    | NumberVisualizationStep;
    description?: string;  // Optional step description
}

// ============= ALGORITHM METADATA =============

export interface AlgorithmMetadata {
    name: string;
    category: 'sorting' | 'searching' | 'graph' | 'tree' | 'dp' | 'backtracking' | 'greedy' | 'crypto' | 'number-theory' | 'data-structure' | 'os';
    visualizationType: VisualizationType;
    timeComplexity: string;
    spaceComplexity: string;
    description: string;
}
