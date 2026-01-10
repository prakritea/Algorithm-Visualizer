import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Line } from '@react-three/drei';
import { TreeVisualizationStep, TreeNode as TreeNodeType } from '@/lib/visualizationTypes';
import * as THREE from 'three';

interface TreeVisualizerProps {
    step: TreeVisualizationStep;
    autoRotate?: boolean;
}

interface TreeNodeProps {
    node: TreeNodeType;
    x: number;
    y: number;
    z: number;
    isHighlighted: boolean;
    isCurrent: boolean;
    level: number;
}

function TreeNode({ node, x, y, z, isHighlighted, isCurrent }: TreeNodeProps) {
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
                <sphereGeometry args={[0.4, 32, 32]} />
                <meshStandardMaterial
                    color={isCurrent ? '#00ffff' : isHighlighted ? '#9333ea' : '#ffffff'}
                    emissive={isCurrent ? '#00ffff' : isHighlighted ? '#9333ea' : '#000000'}
                    emissiveIntensity={isCurrent ? 0.5 : isHighlighted ? 0.3 : 0}
                />
            </mesh>
            <Text
                position={[0, 0, 0]}
                fontSize={0.3}
                color="black"
                anchorX="center"
                anchorY="middle"
            >
                {node.value}
            </Text>
        </group>
    );
}

function TreeEdge({ from, to }: { from: [number, number, number]; to: [number, number, number] }) {
    const points = useMemo(() => [
        new THREE.Vector3(...from),
        new THREE.Vector3(...to)
    ], [from, to]);

    return <Line points={points} color="#ffffff60" lineWidth={2} />;
}

function TreeScene({ step, autoRotate }: TreeVisualizerProps) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame(() => {
        if (groupRef.current && autoRotate) {
            groupRef.current.rotation.y += 0.002;
        }
    });

    // Calculate tree layout positions
    const { nodePositions, edges } = useMemo(() => {
        const positions = new Map<number, { x: number; y: number; z: number }>();
        const edgeList: Array<{ from: [number, number, number]; to: [number, number, number] }> = [];

        const calculatePositions = (
            node: TreeNodeType | null | undefined,
            x: number,
            y: number,
            horizontalSpacing: number,
            level: number
        ) => {
            if (!node) return;

            positions.set(node.id, { x, y, z: 0 });

            const nextY = y - 2;
            const nextSpacing = horizontalSpacing / 2;

            if (node.left) {
                const leftX = x - horizontalSpacing;
                positions.set(node.left.id, { x: leftX, y: nextY, z: 0 });
                edgeList.push({
                    from: [x, y, 0],
                    to: [leftX, nextY, 0]
                });
                calculatePositions(node.left, leftX, nextY, nextSpacing, level + 1);
            }

            if (node.right) {
                const rightX = x + horizontalSpacing;
                positions.set(node.right.id, { x: rightX, y: nextY, z: 0 });
                edgeList.push({
                    from: [x, y, 0],
                    to: [rightX, nextY, 0]
                });
                calculatePositions(node.right, rightX, nextY, nextSpacing, level + 1);
            }
        };

        if (step.root) {
            calculatePositions(step.root, 0, 4, 3, 0);
        }

        return { nodePositions: positions, edges: edgeList };
    }, [step.root]);

    // Flatten tree to array for rendering
    const nodeList = useMemo(() => {
        const nodes: Array<{ node: TreeNodeType; level: number }> = [];

        const traverse = (node: TreeNodeType | null | undefined, level: number) => {
            if (!node) return;
            nodes.push({ node, level });
            traverse(node.left, level + 1);
            traverse(node.right, level + 1);
        };

        if (step.root) traverse(step.root, 0);
        return nodes;
    }, [step.root]);

    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />

            <group ref={groupRef}>
                {/* Render edges */}
                {edges.map((edge, idx) => (
                    <TreeEdge key={`edge-${idx}`} from={edge.from} to={edge.to} />
                ))}

                {/* Render nodes */}
                {nodeList.map(({ node, level }) => {
                    const pos = nodePositions.get(node.id);
                    if (!pos) return null;

                    return (
                        <TreeNode
                            key={node.id}
                            node={node}
                            x={pos.x}
                            y={pos.y}
                            z={pos.z}
                            isHighlighted={step.highlightedNodes.includes(node.id)}
                            isCurrent={step.currentNode === node.id}
                            level={level}
                        />
                    );
                })}
            </group>

            <OrbitControls enableDamping dampingFactor={0.05} />
        </>
    );
}

export function TreeVisualizer({ step, autoRotate = false }: TreeVisualizerProps) {
    return (
        <div className="w-full h-full">
            <Canvas camera={{ position: [0, 2, 12], fov: 50 }}>
                <color attach="background" args={['#0a0a0a']} />
                <TreeScene step={step} autoRotate={autoRotate} />
            </Canvas>
        </div>
    );
}
