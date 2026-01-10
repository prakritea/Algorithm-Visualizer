import {
    GraphNode,
    GraphEdge,
    GraphVisualizationStep,
    TreeNode,
    TreeVisualizationStep,
    GridCell,
    GridVisualizationStep,
} from './visualizationTypes';

// ============= GRAPH ALGORITHMS =============

export class GraphAlgorithms {
    private steps: GraphVisualizationStep[] = [];

    // Helper to create a sample graph
    generateSampleGraph(nodeCount: number = 8): { nodes: GraphNode[]; edges: GraphEdge[] } {
        const nodes: GraphNode[] = [];
        const edges: GraphEdge[] = [];

        for (let i = 0; i < nodeCount; i++) {
            const angle = (i / nodeCount) * 2 * Math.PI;
            nodes.push({
                id: i,
                label: `${i}`,
                x: Math.cos(angle) * 3,
                y: Math.sin(angle) * 3,
                z: 0,
            });
        }

        for (let i = 0; i < nodeCount; i++) {
            const next = (i + 1) % nodeCount;
            edges.push({ from: i, to: next, weight: Math.floor(Math.random() * 10) + 1 });
            if (Math.random() > 0.5 && i < nodeCount - 2) {
                const target = i + 2;
                edges.push({ from: i, to: target, weight: Math.floor(Math.random() * 10) + 1 });
            }
        }

        return { nodes, edges };
    }

    private addStep(
        nodes: GraphNode[],
        edges: GraphEdge[],
        visitedNodes: number[],
        currentNode?: number,
        exploringEdge?: [number, number],
        path?: number[],
        distances?: Map<number, number>
    ) {
        this.steps.push({
            nodes: [...nodes],
            edges: [...edges],
            visitedNodes: [...visitedNodes],
            currentNode,
            exploringEdge,
            path: path ? [...path] : undefined,
            distances: distances ? new Map(distances) : undefined,
        });
    }

    bfs(startNode: number = 0): GraphVisualizationStep[] {
        this.steps = [];
        const { nodes, edges } = this.generateSampleGraph();
        const adjList = new Map<number, number[]>();
        nodes.forEach(n => adjList.set(n.id, []));
        edges.forEach(e => {
            adjList.get(e.from)!.push(e.to);
            if (!e.directed) adjList.get(e.to)!.push(e.from);
        });
        const visited = new Set<number>();
        const queue: number[] = [startNode];
        visited.add(startNode);
        this.addStep(nodes, edges, [startNode], startNode);
        while (queue.length > 0) {
            const current = queue.shift()!;
            this.addStep(nodes, edges, Array.from(visited), current);
            const neighbors = adjList.get(current) || [];
            for (const neighbor of neighbors) {
                this.addStep(nodes, edges, Array.from(visited), current, [current, neighbor]);
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                    this.addStep(nodes, edges, Array.from(visited), neighbor);
                }
            }
        }
        this.addStep(nodes, edges, Array.from(visited));
        return this.steps;
    }

    dfs(startNode: number = 0): GraphVisualizationStep[] {
        this.steps = [];
        const { nodes, edges } = this.generateSampleGraph();
        const adjList = new Map<number, number[]>();
        nodes.forEach(n => adjList.set(n.id, []));
        edges.forEach(e => {
            adjList.get(e.from)!.push(e.to);
            if (!e.directed) adjList.get(e.to)!.push(e.from);
        });
        const visited = new Set<number>();
        const dfsHelper = (node: number) => {
            visited.add(node);
            this.addStep(nodes, edges, Array.from(visited), node);
            const neighbors = adjList.get(node) || [];
            for (const neighbor of neighbors) {
                this.addStep(nodes, edges, Array.from(visited), node, [node, neighbor]);
                if (!visited.has(neighbor)) dfsHelper(neighbor);
            }
        };
        dfsHelper(startNode);
        this.addStep(nodes, edges, Array.from(visited));
        return this.steps;
    }

    dijkstra(startNode: number = 0, endNode?: number): GraphVisualizationStep[] {
        this.steps = [];
        const { nodes, edges } = this.generateSampleGraph();
        const adjList = new Map<number, Array<{ node: number; weight: number }>>();
        nodes.forEach(n => adjList.set(n.id, []));
        edges.forEach(e => {
            adjList.get(e.from)!.push({ node: e.to, weight: e.weight || 1 });
            if (!e.directed) adjList.get(e.to)!.push({ node: e.from, weight: e.weight || 1 });
        });
        const distances = new Map<number, number>();
        const previous = new Map<number, number | null>();
        const visited = new Set<number>();
        const pq: Array<{ node: number; dist: number }> = [];
        nodes.forEach(n => {
            distances.set(n.id, n.id === startNode ? 0 : Infinity);
            previous.set(n.id, null);
        });
        pq.push({ node: startNode, dist: 0 });
        this.addStep(nodes, edges, [], startNode, undefined, undefined, distances);
        while (pq.length > 0) {
            pq.sort((a, b) => a.dist - b.dist);
            const { node: current } = pq.shift()!;
            if (visited.has(current)) continue;
            visited.add(current);
            this.addStep(nodes, edges, Array.from(visited), current, undefined, undefined, distances);
            if (endNode !== undefined && current === endNode) {
                const path: number[] = [];
                let curr: number | null = endNode;
                while (curr !== null) {
                    path.unshift(curr);
                    curr = previous.get(curr)!;
                }
                this.addStep(nodes, edges, Array.from(visited), current, undefined, path, distances);
                break;
            }
            const neighbors = adjList.get(current) || [];
            for (const { node: neighbor, weight } of neighbors) {
                this.addStep(nodes, edges, Array.from(visited), current, [current, neighbor], undefined, distances);
                const newDist = distances.get(current)! + weight;
                if (newDist < distances.get(neighbor)!) {
                    distances.set(neighbor, newDist);
                    previous.set(neighbor, current);
                    pq.push({ node: neighbor, dist: newDist });
                    this.addStep(nodes, edges, Array.from(visited), current, undefined, undefined, distances);
                }
            }
        }
        return this.steps;
    }

    primMST(startNode: number = 0): GraphVisualizationStep[] {
        this.steps = [];
        const { nodes, edges } = this.generateSampleGraph();
        const adjList = new Map<number, Array<{ node: number; weight: number }>>();
        nodes.forEach(n => adjList.set(n.id, []));
        edges.forEach(e => {
            adjList.get(e.from)!.push({ node: e.to, weight: e.weight || 1 });
            adjList.get(e.to)!.push({ node: e.from, weight: e.weight || 1 });
        });
        const visited = new Set<number>();
        const mstEdges: [number, number][] = [];
        const pq: Array<{ from: number; to: number; weight: number }> = [];
        visited.add(startNode);
        this.addStep(nodes, edges, [startNode], startNode);
        adjList.get(startNode)?.forEach(({ node, weight }) => pq.push({ from: startNode, to: node, weight }));
        while (pq.length > 0 && visited.size < nodes.length) {
            pq.sort((a, b) => a.weight - b.weight);
            const edge = pq.shift()!;
            if (visited.has(edge.to)) continue;
            visited.add(edge.to);
            mstEdges.push([edge.from, edge.to]);
            this.steps.push({
                nodes: [...nodes],
                edges: [...edges],
                visitedNodes: Array.from(visited),
                currentNode: edge.to,
                exploringEdge: [edge.from, edge.to],
                mstEdges: [...mstEdges],
            });
            adjList.get(edge.to)?.forEach(({ node, weight }) => {
                if (!visited.has(node)) pq.push({ from: edge.to, to: node, weight });
            });
        }
        return this.steps;
    }

    topologicalSort(): GraphVisualizationStep[] {
        this.steps = [];
        const { nodes, edges } = this.generateSampleGraph(8);
        edges.forEach(e => e.directed = true);
        const inDegree = new Map<number, number>();
        nodes.forEach(n => inDegree.set(n.id, 0));
        edges.forEach(e => inDegree.set(e.to, inDegree.get(e.to)! + 1));
        const queue: number[] = [];
        nodes.forEach(n => { if (inDegree.get(n.id) === 0) queue.push(n.id); });
        const topoOrder: number[] = [];
        this.addStep(nodes, edges, [], undefined);
        while (queue.length > 0) {
            const current = queue.shift()!;
            topoOrder.push(current);
            this.steps.push({
                nodes: [...nodes],
                edges: [...edges],
                visitedNodes: [...topoOrder],
                currentNode: current,
                topologicalOrder: [...topoOrder]
            });
            edges.filter(e => e.from === current).forEach(edge => {
                this.steps.push({
                    nodes: [...nodes],
                    edges: [...edges],
                    visitedNodes: [...topoOrder],
                    currentNode: current,
                    exploringEdge: [edge.from, edge.to],
                    topologicalOrder: [...topoOrder]
                });
                inDegree.set(edge.to, inDegree.get(edge.to)! - 1);
                if (inDegree.get(edge.to) === 0) queue.push(edge.to);
            });
        }
        return this.steps;
    }

    bellmanFord(startNode: number = 0): GraphVisualizationStep[] {
        this.steps = [];
        const { nodes, edges } = this.generateSampleGraph(6);
        const distances = new Map<number, number>();
        nodes.forEach(n => distances.set(n.id, n.id === startNode ? 0 : Infinity));
        this.addStep(nodes, edges, [], startNode, undefined, undefined, distances);
        for (let i = 0; i < nodes.length - 1; i++) {
            let changed = false;
            for (const edge of edges) {
                const u = edge.from;
                const v = edge.to;
                const weight = edge.weight || 1;
                this.addStep(nodes, edges, [], u, [u, v], undefined, distances);
                if (distances.get(u) !== Infinity && distances.get(u)! + weight < distances.get(v)!) {
                    distances.set(v, distances.get(u)! + weight);
                    changed = true;
                    this.addStep(nodes, edges, [], v, undefined, undefined, distances);
                }
            }
            if (!changed) break;
        }
        return this.steps;
    }

    floydWarshall(): GraphVisualizationStep[] {
        this.steps = [];
        const { nodes, edges } = this.generateSampleGraph(5);
        const distMatrix = Array.from({ length: nodes.length }, () => Array.from({ length: nodes.length }, () => Infinity));
        for (let i = 0; i < nodes.length; i++) distMatrix[i][i] = 0;
        edges.forEach(e => {
            distMatrix[e.from][e.to] = e.weight || 1;
            if (!e.directed) distMatrix[e.to][e.from] = e.weight || 1;
        });
        const getDists = (src: number) => {
            const dists = new Map<number, number>();
            for (let i = 0; i < nodes.length; i++) dists.set(i, distMatrix[src][i]);
            return dists;
        };
        for (let k = 0; k < nodes.length; k++) {
            for (let i = 0; i < nodes.length; i++) {
                for (let j = 0; j < nodes.length; j++) {
                    if (distMatrix[i][k] !== Infinity && distMatrix[k][j] !== Infinity) {
                        if (distMatrix[i][k] + distMatrix[k][j] < distMatrix[i][j]) {
                            distMatrix[i][j] = distMatrix[i][k] + distMatrix[k][j];
                            this.steps.push({
                                nodes: [...nodes],
                                edges: [...edges],
                                visitedNodes: [k],
                                currentNode: i,
                                exploringEdge: [k, j],
                                distances: getDists(i)
                            });
                        }
                    }
                }
            }
        }
        return this.steps;
    }

    aStar(startNode: number = 0, endNode: number = 7): GraphVisualizationStep[] {
        this.steps = [];
        const { nodes, edges } = this.generateSampleGraph(10);
        const adjList = new Map<number, Array<{ node: number; weight: number }>>();
        nodes.forEach(n => adjList.set(n.id, []));
        edges.forEach(e => {
            adjList.get(e.from)!.push({ node: e.to, weight: e.weight || 1 });
            if (!e.directed) adjList.get(e.to)!.push({ node: e.from, weight: e.weight || 1 });
        });
        const targetNode = nodes.find(n => n.id === endNode)!;
        const h = (id: number) => {
            const n = nodes.find(node => node.id === id)!;
            return Math.sqrt(Math.pow(n.x! - targetNode.x!, 2) + Math.pow(n.y! - targetNode.y!, 2));
        };
        const gScore = new Map<number, number>();
        const fScore = new Map<number, number>();
        const previous = new Map<number, number | null>();
        const openSet = new Set<number>([startNode]);
        nodes.forEach(n => { gScore.set(n.id, Infinity); fScore.set(n.id, Infinity); });
        gScore.set(startNode, 0);
        fScore.set(startNode, h(startNode));
        while (openSet.size > 0) {
            let current = Array.from(openSet).reduce((a, b) => fScore.get(a)! < fScore.get(b)! ? a : b);
            if (current === endNode) {
                const path: number[] = [];
                let temp: number | null = current;
                while (temp !== null) { path.unshift(temp); temp = previous.get(temp)!; }
                this.addStep(nodes, edges, Array.from(openSet), current, undefined, path, gScore);
                return this.steps;
            }
            openSet.delete(current);
            this.addStep(nodes, edges, Array.from(openSet), current, undefined, undefined, gScore);
            adjList.get(current)?.forEach(({ node: neighbor, weight }) => {
                const tentativeG = gScore.get(current)! + weight;
                if (tentativeG < gScore.get(neighbor)!) {
                    previous.set(neighbor, current);
                    gScore.set(neighbor, tentativeG);
                    fScore.set(neighbor, tentativeG + h(neighbor));
                    openSet.add(neighbor);
                    this.addStep(nodes, edges, Array.from(openSet), current, [current, neighbor], undefined, gScore);
                }
            });
        }
        return this.steps;
    }

    kruskalMST(): GraphVisualizationStep[] {
        this.steps = [];
        const { nodes, edges } = this.generateSampleGraph(8);
        const sortedEdges = [...edges].sort((a, b) => (a.weight || 0) - (b.weight || 0));
        const parent = new Map<number, number>();
        nodes.forEach(n => parent.set(n.id, n.id));
        const find = (i: number): number => {
            if (parent.get(i) === i) return i;
            const res = find(parent.get(i)!);
            parent.set(i, res);
            return res;
        };
        const union = (i: number, j: number) => {
            const rootI = find(i), rootJ = find(j);
            if (rootI !== rootJ) { parent.set(rootI, rootJ); return true; }
            return false;
        };
        const mstEdges: [number, number][] = [], visited = new Set<number>();
        for (const edge of sortedEdges) {
            this.steps.push({ nodes: [...nodes], edges: [...edges], visitedNodes: [...visited], exploringEdge: [edge.from, edge.to], mstEdges: [...mstEdges] });
            if (union(edge.from, edge.to)) {
                mstEdges.push([edge.from, edge.to]); visited.add(edge.from); visited.add(edge.to);
                this.steps.push({ nodes: [...nodes], edges: [...edges], visitedNodes: [...visited], mstEdges: [...mstEdges] });
            }
        }
        return this.steps;
    }

    kosarajuSCC(): GraphVisualizationStep[] {
        this.steps = [];
        const { nodes, edges } = this.generateSampleGraph(6);
        edges.forEach(e => e.directed = true);
        const adj = new Map<number, number[]>(), revAdj = new Map<number, number[]>();
        nodes.forEach(n => { adj.set(n.id, []); revAdj.set(n.id, []); });
        edges.forEach(e => { adj.get(e.from)!.push(e.to); revAdj.get(e.to)!.push(e.from); });
        const stack: number[] = [], visited = new Set<number>();
        const fillOrder = (u: number) => {
            visited.add(u);
            for (const v of adj.get(u)!) if (!visited.has(v)) fillOrder(v);
            stack.push(u);
        };
        nodes.forEach(n => { if (!visited.has(n.id)) fillOrder(n.id); });
        visited.clear();
        const components: number[][] = [];
        const dfsRev = (u: number, comp: number[]) => {
            visited.add(u); comp.push(u);
            this.steps.push({ nodes: [...nodes], edges: [...edges], visitedNodes: [...visited], currentNode: u, components: [...components, comp] });
            for (const v of revAdj.get(u)!) if (!visited.has(v)) dfsRev(v, comp);
        };
        while (stack.length > 0) {
            const u = stack.pop()!;
            if (!visited.has(u)) { const comp: number[] = []; dfsRev(u, comp); components.push(comp); }
        }
        return this.steps;
    }

    tarjanSCC(): GraphVisualizationStep[] {
        this.steps = [];
        const { nodes, edges } = this.generateSampleGraph(6);
        edges.forEach(e => e.directed = true);
        const adj = new Map<number, number[]>();
        nodes.forEach(n => adj.set(n.id, []));
        edges.forEach(e => adj.get(e.from)!.push(e.to));
        const ids = new Map<number, number>(), low = new Map<number, number>(), onStack = new Map<number, boolean>(), stack: number[] = [];
        let idCount = 0; const components: number[][] = [], visited = new Set<number>();
        const dfs = (at: number) => {
            stack.push(at); onStack.set(at, true); ids.set(at, idCount); low.set(at, idCount); idCount++; visited.add(at);
            this.addStep(nodes, edges, [...visited], at);
            adj.get(at)?.forEach(to => {
                if (ids.get(to) === undefined) { dfs(to); low.set(at, Math.min(low.get(at)!, low.get(to)!)); }
                else if (onStack.get(to)) low.set(at, Math.min(low.get(at)!, ids.get(to)!));
                this.addStep(nodes, edges, [...visited], at, [at, to]);
            });
            if (ids.get(at) === low.get(at)) {
                const comp: number[] = [];
                while (stack.length > 0) { const node = stack.pop()!; onStack.set(node, false); comp.push(node); if (node === at) break; }
                components.push(comp);
                this.steps.push({ nodes: [...nodes], edges: [...edges], visitedNodes: [...visited], currentNode: at, components: [...components] });
            }
        };
        nodes.forEach(n => { if (ids.get(n.id) === undefined) dfs(n.id); });
        return this.steps;
    }

    eulerPath(): GraphVisualizationStep[] {
        this.steps = [];
        const nodes: GraphNode[] = [], edges: GraphEdge[] = [], n = 6;
        for (let i = 0; i < n; i++) {
            nodes.push({ id: i, label: `${i}`, x: Math.cos(i * 2 * Math.PI / n) * 3, y: Math.sin(i * 2 * Math.PI / n) * 3 });
            edges.push({ from: i, to: (i + 1) % n, directed: true });
        }
        const adj = new Map<number, number[]>();
        nodes.forEach(node => adj.set(node.id, []));
        edges.forEach(e => adj.get(e.from)!.push(e.to));
        const res: number[] = [], stack: number[] = [0];
        while (stack.length > 0) {
            const u = stack[stack.length - 1];
            if (adj.get(u)!.length > 0) {
                const v = adj.get(u)!.shift()!; stack.push(v); this.addStep(nodes, edges, res, u, [u, v]);
            } else { res.unshift(stack.pop()!); this.addStep(nodes, edges, res, u); }
        }
        return this.steps;
    }

    hamiltonianPath(): GraphVisualizationStep[] {
        this.steps = [];
        const { nodes, edges } = this.generateSampleGraph(5);
        const adj = new Map<number, number[]>();
        nodes.forEach(n => adj.set(n.id, []));
        edges.forEach(e => { adj.get(e.from)!.push(e.to); adj.get(e.to)!.push(e.from); });
        const path: number[] = [], visited = new Set<number>();
        const solve = (u: number): boolean => {
            path.push(u); visited.add(u);
            this.addStep(nodes, edges, [...visited], u, undefined, [...path]);
            if (path.length === nodes.length) return true;
            for (const v of adj.get(u)!) {
                if (!visited.has(v)) {
                    this.addStep(nodes, edges, [...visited], u, [u, v], [...path]);
                    if (solve(v)) return true;
                }
            }
            path.pop(); visited.delete(u);
            this.addStep(nodes, edges, [...visited], u, undefined, [...path]);
            return false;
        };
        solve(0);
        return this.steps;
    }
}

// ============= TREE ALGORITHMS =============

export class TreeAlgorithms {
    private steps: TreeVisualizationStep[] = [];

    generateSampleBST(): TreeNode {
        const values = [50, 30, 70, 20, 40, 60, 80];
        let root: TreeNode | null = null;
        const insert = (node: TreeNode | null, val: number): TreeNode => {
            if (!node) return { id: val, value: val };
            if (val < node.value) node.left = insert(node.left || null, val);
            else node.right = insert(node.right || null, val);
            return node;
        };
        values.forEach(v => root = insert(root, v));
        return root!;
    }

    private addStep(root: TreeNode | null, highlighted: number[], current?: number, op?: 'insert' | 'delete' | 'search' | 'rotate', order?: number[]) {
        this.steps.push({
            root: root ? JSON.parse(JSON.stringify(root)) : null,
            highlightedNodes: [...highlighted],
            currentNode: current,
            operation: op,
            traversalOrder: order ? [...order] : undefined,
        });
    }

    inorderTraversal(): TreeVisualizationStep[] {
        this.steps = []; const root = this.generateSampleBST(), order: number[] = [];
        const inorder = (n: TreeNode | null) => {
            if (!n) return; inorder(n.left || null); order.push(n.value);
            this.addStep(root, [n.value], n.value, 'search', order);
            inorder(n.right || null);
        };
        this.addStep(root, [], undefined, 'search', []);
        inorder(root);
        return this.steps;
    }

    preorderTraversal(): TreeVisualizationStep[] {
        this.steps = []; const root = this.generateSampleBST(), order: number[] = [];
        const preorder = (n: TreeNode | null) => {
            if (!n) return; order.push(n.value);
            this.addStep(root, [n.value], n.value, 'search', order);
            preorder(n.left || null); preorder(n.right || null);
        };
        this.addStep(root, [], undefined, 'search', []);
        preorder(root);
        return this.steps;
    }

    postorderTraversal(): TreeVisualizationStep[] {
        this.steps = []; const root = this.generateSampleBST(), order: number[] = [];
        const postorder = (n: TreeNode | null) => {
            if (!n) return; postorder(n.left || null); postorder(n.right || null);
            order.push(n.value); this.addStep(root, [n.value], n.value, 'search', order);
        };
        this.addStep(root, [], undefined, 'search', []);
        postorder(root);
        return this.steps;
    }

    bstInsert(val: number): TreeVisualizationStep[] {
        this.steps = []; let root = this.generateSampleBST();
        const insert = (n: TreeNode | null, v: number, path: number[]): TreeNode => {
            if (!n) { const newNode = { id: v, value: v }; this.addStep(root, path, v, 'insert'); return newNode; }
            path.push(n.value); this.addStep(root, path, n.value, 'insert');
            if (v < n.value) n.left = insert(n.left || null, v, path);
            else n.right = insert(n.right || null, v, path);
            return n;
        };
        this.addStep(root, [], undefined, 'insert'); root = insert(root, val, []);
        return this.steps;
    }

    bstDelete(val: number): TreeVisualizationStep[] {
        this.steps = []; let root = this.generateSampleBST();
        const findMin = (n: TreeNode): TreeNode => { while (n.left) n = n.left; return n; };
        const deleteNode = (n: TreeNode | null, v: number, path: number[]): TreeNode | null => {
            if (!n) return null; path.push(n.value); this.addStep(root, path, n.value, 'delete');
            if (v < n.value) n.left = deleteNode(n.left || null, v, path);
            else if (v > n.value) n.right = deleteNode(n.right || null, v, path);
            else {
                if (!n.left && !n.right) { this.addStep(root, path, n.value, 'delete'); return null; }
                if (!n.left) { this.addStep(root, path, n.value, 'delete'); return n.right!; }
                if (!n.right) { this.addStep(root, path, n.value, 'delete'); return n.left!; }
                const successor = findMin(n.right); n.value = successor.value; n.id = successor.value;
                this.addStep(root, path, n.value, 'delete');
                n.right = deleteNode(n.right, successor.value, path);
            }
            return n;
        };
        this.addStep(root, [], undefined, 'delete'); root = deleteNode(root, val, [])!;
        this.addStep(root, [], undefined, 'delete'); return this.steps;
    }

    levelOrderTraversal(): TreeVisualizationStep[] {
        this.steps = []; const root = this.generateSampleBST(), order: number[] = [];
        if (!root) return this.steps; const queue: TreeNode[] = [root];
        this.addStep(root, [], undefined, 'search', []);
        while (queue.length > 0) {
            const n = queue.shift()!; order.push(n.value);
            this.addStep(root, [n.value], n.value, 'search', order);
            if (n.left) queue.push(n.left); if (n.right) queue.push(n.right);
        }
        return this.steps;
    }

    avlRotations(): TreeVisualizationStep[] {
        this.steps = []; let root: TreeNode = { id: 30, value: 30 };
        root.left = { id: 20, value: 20 }; root.left.left = { id: 10, value: 10 };
        this.addStep(root, [], undefined, 'rotate');
        const rightRotate = (y: TreeNode): TreeNode => {
            const x = y.left!; const T2 = x.right;
            this.addStep(root, [y.value, x.value], y.value, 'rotate');
            x.right = y; y.left = T2;
            this.addStep(x, [x.value, y.value], x.value, 'rotate'); return x;
        };
        root = rightRotate(root); this.addStep(root, [], undefined, 'rotate');
        return this.steps;
    }

    morrisTraversal(): TreeVisualizationStep[] {
        this.steps = []; const root = this.generateSampleBST(), order: number[] = [];
        let current: TreeNode | null = root;
        this.addStep(root, [], undefined, 'search', []);
        while (current) {
            if (!current.left) {
                order.push(current.value); this.addStep(root, [current.value], current.value, 'search', order);
                current = current.right || null;
            } else {
                let pre: TreeNode = current.left;
                while (pre.right && pre.right !== current) pre = pre.right;
                if (!pre.right) {
                    pre.right = current; this.addStep(root, [current.value, pre.value], current.value, 'search', order);
                    current = current.left;
                } else {
                    pre.right = undefined; order.push(current.value);
                    this.addStep(root, [current.value], current.value, 'search', order);
                    current = current.right || null;
                }
            }
        }
        return this.steps;
    }

    redBlackInsert(value: number): TreeVisualizationStep[] {
        this.steps = [];
        let root: TreeNode = { id: 50, value: 50, color: 'black' };
        root.left = { id: 30, value: 30, color: 'black' };
        root.right = { id: 70, value: 70, color: 'black' };
        this.addStep(root, [], undefined, 'insert');
        const newNode: TreeNode = { id: value, value: value, color: 'red' };
        if (value < 30) {
            root.left!.left = newNode;
            this.addStep(root, [value], value, 'insert');
            root.left!.color = 'black'; root.right!.color = 'black'; root.color = 'red';
            this.addStep(root, [50, 30, 70], 50, 'rotate');
            root.color = 'black';
        } else if (value > 70) {
            root.right!.right = newNode;
            this.addStep(root, [value], value, 'insert');
        }
        this.addStep(root, [], undefined, 'insert');
        return this.steps;
    }

    threadedBinaryTree(): TreeVisualizationStep[] {
        this.steps = []; const root = this.generateSampleBST(), order: number[] = [];
        this.addStep(root, [], undefined, 'search', []);
        const inorder = (n: TreeNode | null) => {
            if (!n) return; inorder(n.left || null); order.push(n.value);
            this.addStep(root, [n.value], n.value, 'search', order);
            inorder(n.right || null);
        };
        inorder(root);
        return this.steps;
    }
}

export const graphAlgorithms = new GraphAlgorithms();
export const treeAlgorithms = new TreeAlgorithms();
