"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Edges } from "@react-three/drei";
import type * as THREE from "three";

function ProductEcosystemCore() {
  const groupRef = React.useRef<THREE.Group>(null);
  const innerCoreRef = React.useRef<THREE.Mesh>(null);
  const ring1Ref = React.useRef<THREE.Mesh>(null);
  const ring2Ref = React.useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Subtle pointer-responsive parallax + gentle rotation
      const targetX = state.pointer.y * 0.22;
      const targetY = state.pointer.x * 0.32 + t * 0.14;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.05;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.55;
      innerCoreRef.current.rotation.z += delta * 0.35;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.22;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.18;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.35}>
        {/* Outer translucent architectural graphite cube */}
        <RoundedBox args={[2.1, 2.1, 2.1]} radius={0.14} smoothness={4}>
          <meshPhysicalMaterial
            color="#1A1D20"
            transparent
            opacity={0.42}
            roughness={0.18}
            metalness={0.35}
            transmission={0.45}
            thickness={0.8}
          />
          <Edges threshold={15} color="#4A525A" />
        </RoundedBox>

        {/* Inner wireframe structural frame */}
        <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <boxGeometry args={[1.42, 1.42, 1.42]} />
          <meshBasicMaterial color="#C8FF48" wireframe transparent opacity={0.28} />
        </mesh>

        {/* Glowing neon lime core: Idea -> Digital Product */}
        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[0.62, 1]} />
          <meshStandardMaterial
            color="#C8FF48"
            emissive="#C8FF48"
            emissiveIntensity={1.25}
            roughness={0.2}
            metalness={0.6}
          />
        </mesh>

        {/* Orbital Ring 1 */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.3, 0]}>
          <torusGeometry args={[1.95, 0.014, 16, 96]} />
          <meshBasicMaterial color="#C8FF48" transparent opacity={0.45} />
        </mesh>

        {/* Orbital Ring 2 */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 3, -0.4, 0.2]}>
          <torusGeometry args={[2.35, 0.012, 16, 96]} />
          <meshBasicMaterial color="#777B7B" transparent opacity={0.35} />
        </mesh>

        {/* Orbiting technical nodes */}
        {[
          [1.95, 0.4, 0.2],
          [-1.7, -0.8, 0.9],
          [0.4, 1.65, -1.2],
          [-0.9, 1.35, 1.4],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]}>
            <octahedronGeometry args={[0.1, 0]} />
            <meshStandardMaterial
              color="#C8FF48"
              emissive="#C8FF48"
              emissiveIntensity={1.1}
            />
          </mesh>
        ))}
      </Float>
    </group>
  );
}

export default function Hero3DCanvas() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.2, 5.8], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 6, 5]} intensity={1.6} color="#ffffff" />
      <pointLight position={[0, 0, 0]} intensity={2.5} color="#C8FF48" distance={6} />
      <pointLight position={[-4, -3, 3]} intensity={0.8} color="#86efac" />
      <ProductEcosystemCore />
    </Canvas>
  );
}
