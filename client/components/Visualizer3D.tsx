import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { VisualizationStep } from "@/lib/algorithms";

interface Bar3DProps {
  index: number;
  height: number;
  isComparing: boolean;
  isSorted: boolean;
  totalBars: number;
  animationProgress: number;
}

function Bar3D({ index, height, isComparing, isSorted, totalBars, animationProgress }: Bar3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const scale = 80 / totalBars;
  const x = (index - (totalBars - 1) / 2) * scale;
  const barHeight = Math.max(1, height / 25); // Increased scaling for taller bars

  useEffect(() => {
    if (meshRef.current && meshRef.current.material) {
      const material = meshRef.current.material as THREE.MeshStandardMaterial;
      // Determine color based on state
      let targetColor = isSorted ? "#00ff88" : isComparing ? "#ff006e" : "#a855f7";
      material.color.setStyle(targetColor);
    }
  }, [height, isComparing, isSorted]);

  return (
    <mesh ref={meshRef} position={[x, barHeight / 2, 0]} scale={[scale * 0.8, barHeight, 2]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        emissive={isSorted ? "#00ff88" : isComparing ? "#ff006e" : "#a855f7"}
        emissiveIntensity={isComparing || isSorted ? 0.9 : 0.5}
        metalness={0.3}
        roughness={0.4}
      />
    </mesh>
  );
}

interface Visualizer3DProps {
  steps: VisualizationStep[];
  currentStep: number;
  arraySize: number;
  autoRotate?: boolean;
}

function Scene({ steps, currentStep, arraySize, autoRotate = true }: Visualizer3DProps) {
  const step = steps[Math.min(currentStep, steps.length - 1)];

  if (!step) return null;

  const comparingSet = new Set(step.comparing);
  const sortedSet = new Set(step.sorted);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 25, 100]} fov={50} />
      <OrbitControls autoRotate={autoRotate} autoRotateSpeed={2} enableZoom={true} enablePan={true} />

      <ambientLight intensity={0.6} />
      <pointLight position={[100, 100, 100]} intensity={1} />
      <pointLight position={[-100, -100, 100]} intensity={0.5} />

      {step.array.map((value, index) => (
        <Bar3D
          key={index}
          index={index}
          height={value}
          isComparing={comparingSet.has(index)}
          isSorted={sortedSet.has(index)}
          totalBars={arraySize}
          animationProgress={0}
        />
      ))}

      <gridHelper args={[150, 30]} position={[0, -5, 0]} />
    </>
  );
}

export function Visualizer3D({ steps, currentStep, arraySize, autoRotate = true }: Visualizer3DProps) {
  return (
    <div className="w-full h-full rounded-lg overflow-hidden border border-neon-purple/30 shadow-2xl shadow-neon-purple/20">
      <Canvas className="w-full h-full bg-gradient-to-b from-black via-black to-black">
        <Scene steps={steps} currentStep={currentStep} arraySize={arraySize} autoRotate={autoRotate} />
      </Canvas>
    </div>
  );
}
