import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Float } from '@react-three/drei';
import { GridVisualizationStep, GridCell } from '@/lib/visualizationTypes';
import * as THREE from 'three';

interface GridVisualizerProps {
    step: GridVisualizationStep;
    autoRotate?: boolean;
}

function GridCellMesh({
    cell,
    isCurrent,
    isExploring,
    isPath
}: {
    cell: GridCell;
    isCurrent: boolean;
    isExploring: boolean;
    isPath: boolean;
}) {
    const meshRef = useRef<THREE.Mesh>(null);

    const color = useMemo(() => {
        if (isCurrent) return '#00ffff';
        if (isPath) return '#00ff00';
        if (isExploring) return '#facc15';
        if (cell.type === 'wall') return '#374151';
        if (cell.type === 'start') return '#22c55e';
        if (cell.type === 'end') return '#ef4444';
        if (cell.type === 'visited') return '#9333ea';
        return '#1f2937';
    }, [cell.type, isCurrent, isExploring, isPath]);

    const emissive = useMemo(() => {
        if (isCurrent) return '#00ffff';
        if (isPath) return '#00ff00';
        return '#000000';
    }, [isCurrent, isPath]);

    return (
        <group position={[cell.col - 5, -cell.row + 5, 0]}>
            <mesh ref={meshRef}>
                <boxGeometry args={[0.9, 0.9, 0.2]} />
                <meshStandardMaterial
                    color={color}
                    emissive={emissive}
                    emissiveIntensity={isCurrent || isPath ? 0.5 : 0}
                    transparent
                    opacity={0.8}
                />
            </mesh>
            {cell.value !== undefined && (
                <Text
                    position={[0, 0, 0.15]}
                    fontSize={0.3}
                    color="white"
                    anchorX="center"
                    anchorY="middle"
                >
                    {cell.value.toString()}
                </Text>
            )}
        </group>
    );
}

function GridScene({ step, autoRotate }: GridVisualizerProps) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame(() => {
        if (groupRef.current && autoRotate) {
            groupRef.current.rotation.y += 0.001;
        }
    });

    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <group ref={groupRef}>
                {step.grid.flat().map((cell, idx) => {
                    const isCurrent = step.currentCell?.[0] === cell.row && step.currentCell?.[1] === cell.col;
                    const isExploring = step.exploringCells?.some(([r, c]) => r === cell.row && c === cell.col) || false;
                    const isPath = step.path?.some(([r, c]) => r === cell.row && c === cell.col) || false;

                    return (
                        <GridCellMesh
                            key={`cell-${cell.row}-${cell.col}`}
                            cell={cell}
                            isCurrent={isCurrent}
                            isExploring={isExploring}
                            isPath={isPath}
                        />
                    );
                })}
            </group>
            <OrbitControls enableDamping dampingFactor={0.05} />
        </>
    );
}

export function GridVisualizer({ step, autoRotate = false }: GridVisualizerProps) {
    if (!step || !step.grid) return null;

    return (
        <div className="w-full h-full relative">
            <Canvas camera={{ position: [0, 0, 12], fov: 50 }}>
                <color attach="background" args={['#0a0a0a']} />
                <GridScene step={step} autoRotate={autoRotate} />
            </Canvas>

            {/* Legend / Overlay */}
            <div className="absolute bottom-4 left-4 p-4 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-xs text-white pointer-events-none">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-sm bg-cyan-400" />
                        <span>Current</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-sm bg-green-500" />
                        <span>Path / Solution</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-sm bg-purple-600" />
                        <span>Visited</span>
                    </div>
                    {step.backtracking && (
                        <div className="mt-2 text-yellow-400 font-bold animate-pulse">
                            Backtracking...
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
