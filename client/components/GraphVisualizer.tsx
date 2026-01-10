import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Line } from '@react-three/drei';
import { GraphVisualizationStep } from '@/lib/visualizationTypes';
import * as THREE from 'three';

interface GraphVisualizerProps {
    step: GraphVisualizationStep;
    autoRotate?: boolean;
}

function GraphNode({
    x,
    y,
    z,
    label,
    isVisited,
    isCurrent
}: {
    x: number;
    y: number;
    z: number;
    label: string;
    isVisited: boolean;
    isCurrent: boolean;
}) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame(() => {
        if (meshRef.current && isCurrent) {
            meshRef.current.scale.setScalar(1 + Math.sin(Date.now() * 0.005) * 0.2);
        } else if (meshRef.current) {
            meshRef.current.scale.setScalar(1);
        }
    });

    return (
        <group position={[x, y, z]}>
            <mesh ref={meshRef}>
                <sphereGeometry args={[0.3, 32, 32]} />
                <meshStandardMaterial
                    color={isCurrent ? '#00ffff' : isVisited ? '#9333ea' : '#ffffff'}
                    emissive={isCurrent ? '#00ffff' : isVisited ? '#9333ea' : '#000000'}
                    emissiveIntensity={isCurrent ? 0.5 : isVisited ? 0.3 : 0}
                />
            </mesh>
            <Text
                position={[0, 0.6, 0]}
                fontSize={0.3}
                color="white"
                anchorX="center"
                anchorY="middle"
            >
                {label}
            </Text>
            {/* Distance label for Dijkstra */}
        </group>
    );
}

function GraphEdge({
    from,
    to,
    isExploring,
    isMST,
    isPath
}: {
    from: [number, number, number];
    to: [number, number, number];
    isExploring: boolean;
    isMST: boolean;
    isPath: boolean;
}) {
    const points = useMemo(() => [
        new THREE.Vector3(...from),
        new THREE.Vector3(...to)
    ], [from, to]);

    let color = '#ffffff40';
    let lineWidth = 2;

    if (isPath) {
        color = '#00ff00';
        lineWidth = 4;
    } else if (isMST) {
        color = '#9333ea';
        lineWidth = 3;
    } else if (isExploring) {
        color = '#00ffff';
        lineWidth = 3;
    }

    return (
        <Line
            points={points}
            color={color}
            lineWidth={lineWidth}
        />
    );
}

function GraphScene({ step, autoRotate }: GraphVisualizerProps) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame(() => {
        if (groupRef.current && autoRotate) {
            groupRef.current.rotation.y += 0.002;
        }
    });

    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />

            <group ref={groupRef}>
                {/* Render edges first (behind nodes) */}
                {step.edges.map((edge, idx) => {
                    const fromNode = step.nodes.find(n => n.id === edge.from);
                    const toNode = step.nodes.find(n => n.id === edge.to);

                    if (!fromNode || !toNode) return null;

                    const isExploring = step.exploringEdge
                        ? (step.exploringEdge[0] === edge.from && step.exploringEdge[1] === edge.to) ||
                        (step.exploringEdge[0] === edge.to && step.exploringEdge[1] === edge.from)
                        : false;

                    const isMST = step.mstEdges
                        ? step.mstEdges.some(([a, b]) =>
                            (a === edge.from && b === edge.to) || (a === edge.to && b === edge.from))
                        : false;

                    const isPath = step.path
                        ? step.path.some((nodeId, i) => {
                            if (i === step.path!.length - 1) return false;
                            const nextId = step.path![i + 1];
                            return (nodeId === edge.from && nextId === edge.to) ||
                                (nodeId === edge.to && nextId === edge.from);
                        })
                        : false;

                    return (
                        <GraphEdge
                            key={`edge-${idx}`}
                            from={[fromNode.x || 0, fromNode.y || 0, fromNode.z || 0]}
                            to={[toNode.x || 0, toNode.y || 0, toNode.z || 0]}
                            isExploring={isExploring}
                            isMST={isMST}
                            isPath={isPath}
                        />
                    );
                })}

                {/* Render nodes */}
                {step.nodes.map((node) => (
                    <GraphNode
                        key={node.id}
                        x={node.x || 0}
                        y={node.y || 0}
                        z={node.z || 0}
                        label={node.label}
                        isVisited={step.visitedNodes.includes(node.id)}
                        isCurrent={step.currentNode === node.id}
                    />
                ))}
            </group>

            <OrbitControls enableDamping dampingFactor={0.05} />
        </>
    );
}

export function GraphVisualizer({ step, autoRotate = false }: GraphVisualizerProps) {
    return (
        <div className="w-full h-full">
            <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
                <color attach="background" args={['#0a0a0a']} />
                <GraphScene step={step} autoRotate={autoRotate} />
            </Canvas>
        </div>
    );
}
