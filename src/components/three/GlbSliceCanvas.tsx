"use client";

import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, useGLTF } from "@react-three/drei";
import type * as THREE from "three";

interface GlbSliceCanvasProps {
  url: string;
}

function SliceModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    g.rotation.y += delta * 0.28;
    // Gentle pointer-reactive lean
    const targetX = state.pointer.y * 0.22;
    const targetZ = -state.pointer.x * 0.16;
    g.rotation.x += (targetX - g.rotation.x) * 0.06;
    g.rotation.z += (targetZ - g.rotation.z) * 0.06;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.45}>
      <group ref={groupRef}>
        <primitive object={scene} scale={1.5} position={[0, -0.35, 0]} />
      </group>
    </Float>
  );
}

/**
 * Lazy-loaded React Three Fiber GLB canvas for the Hero cake slice.
 * Automatically activates the moment `assets.three.heroSlice.glb` is populated.
 */
export default function GlbSliceCanvas({ url }: GlbSliceCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.85, 4.2], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 4]} intensity={1.45} color="#fff2dc" />
      <pointLight position={[-3, 1, 2]} intensity={0.9} color="#FFC23D" />
      <Suspense fallback={null}>
        <SliceModel url={url} />
        <Environment preset="studio" />
      </Suspense>
    </Canvas>
  );
}
