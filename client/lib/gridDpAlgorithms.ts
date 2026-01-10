import {
    GridCell,
    GridVisualizationStep,
    TextVisualizationStep,
    NumberVisualizationStep
} from './visualizationTypes';

// ============= GRID & BACKTRACKING ALGORITHMS =============

export class GridAlgorithms {
    private steps: GridVisualizationStep[] = [];

    private addStep(grid: GridCell[][], current?: [number, number], exploring?: [number, number][], path?: [number, number][], backtracking?: boolean) {
        this.steps.push({
            grid: JSON.parse(JSON.stringify(grid)),
            currentCell: current,
            exploringCells: exploring ? [...exploring] : undefined,
            path: path ? [...path] : undefined,
            backtracking
        });
    }

    // N-Queens Problem
    nQueens(n: number = 8): GridVisualizationStep[] {
        this.steps = [];
        const grid: GridCell[][] = Array.from({ length: n }, (_, r) =>
            Array.from({ length: n }, (_, c) => ({
                row: r, col: c, type: 'empty'
            }))
        );

        const solve = (row: number): boolean => {
            if (row === n) return true;

            for (let col = 0; col < n; col++) {
                grid[row][col].type = 'exploring';
                this.addStep(grid, [row, col]);

                if (this.isSafe(grid, row, col, n)) {
                    grid[row][col].type = 'path'; // Representing a queen
                    this.addStep(grid, [row, col]);

                    if (solve(row + 1)) return true;

                    // Backtrack
                    grid[row][col].type = 'visited';
                    this.addStep(grid, [row, col], undefined, undefined, true);
                    grid[row][col].type = 'empty';
                } else {
                    grid[row][col].type = 'visited';
                    this.addStep(grid, [row, col]);
                    grid[row][col].type = 'empty';
                }
            }
            return false;
        };

        solve(0);
        return this.steps;
    }

    private isSafe(grid: GridCell[][], row: number, col: number, n: number): boolean {
        // Check column
        for (let i = 0; i < row; i++) if (grid[i][col].type === 'path') return false;
        // Check upper left diagonal
        for (let i = row, j = col; i >= 0 && j >= 0; i--, j--) if (grid[i][j].type === 'path') return false;
        // Check upper right diagonal
        for (let i = row, j = col; i >= 0 && j < n; i--, j++) if (grid[i][j].type === 'path') return false;
        return true;
    }

    // Rat in a Maze
    ratInMaze(n: number = 5): GridVisualizationStep[] {
        this.steps = [];
        const grid: GridCell[][] = Array.from({ length: n }, (_, r) =>
            Array.from({ length: n }, (_, c) => ({
                row: r, col: c, type: Math.random() > 0.3 ? 'empty' : 'wall'
            }))
        );
        grid[0][0].type = 'start';
        grid[n - 1][n - 1].type = 'end';

        const path: [number, number][] = [];
        const solve = (r: number, c: number): boolean => {
            if (r < 0 || c < 0 || r >= n || c >= n || grid[r][c].type === 'wall' || grid[r][c].type === 'visited' || grid[r][c].type === 'path') return false;

            path.push([r, c]);
            const prevType = grid[r][c].type;
            grid[r][c].type = 'path';
            this.addStep(grid, [r, c], undefined, [...path]);

            if (r === n - 1 && c === n - 1) return true;

            if (solve(r + 1, c)) return true;
            if (solve(r, c + 1)) return true;
            if (solve(r - 1, c)) return true;
            if (solve(r, c - 1)) return true;

            // Backtrack
            path.pop();
            grid[r][c].type = 'visited';
            this.addStep(grid, [r, c], undefined, [...path], true);
            return false;
        };

        solve(0, 0);
        return this.steps;
    }

    // Sudoku Solver
    sudokuSolver(): GridVisualizationStep[] {
        this.steps = [];
        const grid: GridCell[][] = Array.from({ length: 9 }, (_, r) =>
            Array.from({ length: 9 }, (_, c) => ({
                row: r, col: c, type: 'empty', value: 0
            }))
        );

        // Pre-fill some cells (simple Sudoku)
        const puzzle = [
            [5, 3, 0, 0, 7, 0, 0, 0, 0],
            [6, 0, 0, 1, 9, 5, 0, 0, 0],
            [0, 9, 8, 0, 0, 0, 0, 6, 0],
            [8, 0, 0, 0, 6, 0, 0, 0, 3],
            [4, 0, 0, 8, 0, 3, 0, 0, 1],
            [7, 0, 0, 0, 2, 0, 0, 0, 6],
            [0, 6, 0, 0, 0, 0, 2, 8, 0],
            [0, 0, 0, 4, 1, 9, 0, 0, 5],
            [0, 0, 0, 0, 8, 0, 0, 7, 9]
        ];

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (puzzle[r][c] !== 0) {
                    grid[r][c].value = puzzle[r][c];
                    grid[r][c].type = 'wall'; // Using wall to represent fixed cells
                }
            }
        }

        const solve = (): boolean => {
            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    if (grid[r][c].value === 0) {
                        for (let num = 1; num <= 9; num++) {
                            if (this.isValidSudoku(grid, r, c, num)) {
                                grid[r][c].value = num;
                                grid[r][c].type = 'exploring';
                                this.addStep(grid, [r, c]);

                                if (solve()) return true;

                                grid[r][c].value = 0;
                                grid[r][c].type = 'visited';
                                this.addStep(grid, [r, c], undefined, undefined, true);
                                grid[r][c].type = 'empty';
                            }
                        }
                        return false;
                    }
                }
            }
            return true;
        };

        solve();
        return this.steps;
    }

    private isValidSudoku(grid: GridCell[][], r: number, c: number, num: number): boolean {
        for (let i = 0; i < 9; i++) if (grid[r][i].value === num || grid[i][c].value === num) return false;
        const startRow = r - r % 3, startCol = c - c % 3;
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (grid[startRow + i][startCol + j].value === num) return false;
        return true;
    }

    // Sieve of Eratosthenes
    sieve(n: number = 25): GridVisualizationStep[] {
        this.steps = [];
        const cols = 5;
        const rows = Math.ceil(n / cols);
        const grid: GridCell[][] = Array.from({ length: rows }, (_, r) =>
            Array.from({ length: cols }, (_, c) => {
                const val = r * cols + c + 1;
                return { row: r, col: c, type: val === 1 ? 'wall' : 'empty', value: val > n ? undefined : val };
            })
        );

        for (let p = 2; p * p <= n; p++) {
            const r = Math.floor((p - 1) / cols);
            const c = (p - 1) % cols;
            if (grid[r][c].type !== 'visited') {
                this.addStep(grid, [r, c]);
                for (let i = p * p; i <= n; i += p) {
                    const ir = Math.floor((i - 1) / cols);
                    const ic = (i - 1) % cols;
                    grid[ir][ic].type = 'visited';
                    this.addStep(grid, [ir, ic], [[r, c]]);
                }
                grid[r][c].type = 'path'; // Prime
            }
        }
        return this.steps;
    }

    // Word Search
    wordSearch(word: string = "HELLO"): GridVisualizationStep[] {
        this.steps = [];
        const n = 6;
        const grid: GridCell[][] = Array.from({ length: n }, (_, r) =>
            Array.from({ length: n }, (_, c) => ({
                row: r, col: c, type: 'empty', value: String.fromCharCode(65 + Math.floor(Math.random() * 26)) as any
            }))
        );

        // Hide string in grid
        for (let i = 0; i < word.length; i++) {
            grid[1][i].value = word[i] as any;
        }

        const solve = (r: number, c: number, index: number): boolean => {
            if (index === word.length) return true;
            if (r < 0 || c < 0 || r >= n || c >= n || grid[r][c].value !== word[index] || grid[r][c].type === 'path') return false;

            grid[r][c].type = 'path';
            this.addStep(grid, [r, c]);

            if (solve(r + 1, c, index + 1) || solve(r - 1, c, index + 1) ||
                solve(r, c + 1, index + 1) || solve(r, c - 1, index + 1)) return true;

            grid[r][c].type = 'visited';
            this.addStep(grid, [r, c], undefined, undefined, true);
            grid[r][c].type = 'empty';
            return false;
        };

        for (let r = 0; r < n; r++) {
            for (let c = 0; c < n; c++) {
                if (solve(r, c, 0)) return this.steps;
            }
        }
        return this.steps;
    }
}

// ============= DP & SEQUENCE ALGORITHMS =============

export class DPAlgorithms {
    private textSteps: TextVisualizationStep[] = [];
    private numberSteps: NumberVisualizationStep[] = [];

    // Longest Common Subsequence
    lcs(s1: string = "AGGTAB", s2: string = "GXTXAYB"): TextVisualizationStep[] {
        this.textSteps = [];
        const m = s1.length;
        const n = s2.length;
        const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

        for (let i = 0; i <= m; i++) {
            for (let j = 0; j <= n; j++) {
                if (i === 0 || j === 0) {
                    dp[i][j] = 0;
                } else if (s1[i - 1] === s2[j - 1]) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
                this.textSteps.push({
                    text1: s1,
                    text2: s2,
                    highlightedIndices: [i - 1],
                    currentIndex: j - 1,
                    dpTable: JSON.parse(JSON.stringify(dp))
                });
            }
        }
        return this.textSteps;
    }

    // Fibonacci Sequence (DP)
    fibonacci(n: number = 10): NumberVisualizationStep[] {
        this.numberSteps = [];
        const fib = [0, 1];
        this.numberSteps.push({
            sequence: [0, 1],
            dpTable: [0, 1],
            highlightedIndices: [0, 1],
            operation: "Initializing Fibonacci"
        });

        for (let i = 2; i <= n; i++) {
            fib[i] = fib[i - 1] + fib[i - 2];
            this.numberSteps.push({
                sequence: [...fib],
                dpTable: [...fib],
                highlightedIndices: [i - 1, i - 2],
                currentValue: fib[i],
                operation: `Calculating F(${i}) = F(${i - 1}) + F(${i - 2})`
            });
        }
        return this.numberSteps;
    }

    // 0/1 Knapsack Problem
    knapsack(): NumberVisualizationStep[] {
        this.numberSteps = [];
        const weights = [1, 2, 3, 5];
        const values = [1, 6, 10, 16];
        const capacity = 7;
        const n = weights.length;

        const dp = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(0));

        for (let i = 0; i <= n; i++) {
            for (let w = 0; w <= capacity; w++) {
                if (i === 0 || w === 0) {
                    dp[i][w] = 0;
                } else if (weights[i - 1] <= w) {
                    dp[i][w] = Math.max(values[i - 1] + dp[i - 1][w - weights[i - 1]], dp[i - 1][w]);
                } else {
                    dp[i][w] = dp[i - 1][w];
                }
                this.numberSteps.push({
                    sequence: weights,
                    dpTable: JSON.parse(JSON.stringify(dp)),
                    highlightedIndices: [i - 1],
                    operation: `Processing Item ${i}, Weight ${w}`
                });
            }
        }
        return this.numberSteps;
    }

    // Edit Distance
    editDistance(s1: string = "kitten", s2: string = "sitting"): TextVisualizationStep[] {
        this.textSteps = [];
        const m = s1.length, n = s2.length;
        const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
        for (let i = 0; i <= m; i++) {
            for (let j = 0; j <= n; j++) {
                if (i === 0) dp[i][j] = j;
                else if (j === 0) dp[i][j] = i;
                else if (s1[i - 1] === s2[j - 1]) dp[i][j] = dp[i - 1][j - 1];
                else dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
                this.textSteps.push({ text1: s1, text2: s2, highlightedIndices: [i - 1], currentIndex: j - 1, dpTable: JSON.parse(JSON.stringify(dp)) });
            }
        }
        return this.textSteps;
    }

    // Longest Increasing Subsequence
    lis(arr: number[] = [10, 22, 9, 33, 21, 50, 41, 60]): NumberVisualizationStep[] {
        this.numberSteps = [];
        const n = arr.length;
        const lis = Array(n).fill(1);
        for (let i = 1; i < n; i++) {
            for (let j = 0; j < i; j++) {
                if (arr[i] > arr[j] && lis[i] < lis[j] + 1) {
                    lis[i] = lis[j] + 1;
                    this.numberSteps.push({ sequence: arr, dpTable: [...lis], highlightedIndices: [i, j], currentValue: arr[i], operation: `Checking LIS[${i}] with LIS[${j}]` });
                }
            }
        }
        return this.numberSteps;
    }

    // Coin Change (Min Coins)
    coinChange(amount: number = 11, coins: number[] = [1, 2, 5]): NumberVisualizationStep[] {
        this.numberSteps = [];
        const dp = Array(amount + 1).fill(Infinity);
        dp[0] = 0;

        for (let i = 1; i <= amount; i++) {
            for (const coin of coins) {
                if (coin <= i) {
                    const prev = dp[i];
                    dp[i] = Math.min(dp[i], dp[i - coin] + 1);
                    if (dp[i] !== prev) {
                        this.numberSteps.push({
                            sequence: coins,
                            dpTable: [...dp],
                            highlightedIndices: [i, i - coin],
                            operation: `Updating DP[${i}] using coin ${coin}`
                        });
                    }
                }
            }
        }
        return this.numberSteps;
    }
}

export const gridAlgorithms = new GridAlgorithms();
export const dpAlgorithms = new DPAlgorithms();
