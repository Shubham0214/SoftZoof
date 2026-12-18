"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import type * as THREE from "three";

function ModularCluster() {
  const groupRef = React.useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.22 + state.pointer.x * 0.25;
    groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.1 + state.pointer.y * 0.15;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.4} floatIntensity={0.3}>
        <RoundedBox args={[1.1, 1.1, 1.1]} radius={0.1} position={[-0.7, 0.35, 0]}>
          <meshStandardMaterial color="#1A1D20" roughness={0.25} metalness={0.6} />
        </RoundedBox>
        <RoundedBox args={[0.9, 0.9, 0.9]} radius={0.1} position={[0.75, -0.3, 0.35]}>
          <meshStandardMaterial color="#272B30" roughness={0.25} metalness={0.6} />
        </RoundedBox>
        <mesh position={[0.1, 0.1, -0.4]}>
          <octahedronGeometry args={[0.52, 0]} />
          <meshStandardMaterial
            color="#C8FF48"
            emissive="#C8FF48"
            emissiveIntensity={0.8}
            roughness={0.2}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
          <torusGeometry args={[1.65, 0.014, 16, 80]} />
          <meshBasicMaterial color="#C8FF48" transparent opacity={0.35} />
        </mesh>
      </Float>
    </group>
  );
}

export default function About3DCanvas() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.4], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 5, 4]} intensity={1.4} />
      <pointLight position={[0, 0, 1]} intensity={1.5} color="#C8FF48" distance={5} />
      <ModularCluster />
    </Canvas>
  );
}
