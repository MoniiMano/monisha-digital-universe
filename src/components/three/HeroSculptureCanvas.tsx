"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  compact: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function SculptureRig({ compact, pointerRef }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.LineSegments>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  const icosaEdges = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(compact ? 1.85 : 2.15, 1);
    return new THREE.EdgesGeometry(ico);
  }, [compact]);

  useEffect(() => {
    return () => {
      icosaEdges.dispose();
    };
  }, [icosaEdges]);

  // Precomputed orbital satellite nodes
  const satellites = useMemo(() => {
    const count = compact ? 6 : 10;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const radius = (compact ? 2.1 : 2.55) + (i % 2 === 0 ? 0.12 : -0.1);
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle * 2) * 0.45,
        z: Math.sin(angle) * radius,
        accent: i % 3 === 0,
      };
    });
  }, [compact]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const targetX = pointerRef.current.x;
    const targetY = pointerRef.current.y;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetX * 0.48 + t * 0.08,
        dt * 3
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetY * 0.34 + Math.sin(t * 0.25) * 0.08,
        dt * 3
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.z += dt * 0.14;
      coreRef.current.rotation.y += dt * 0.09;
    }

    if (cageRef.current) {
      cageRef.current.rotation.y -= dt * 0.07;
      cageRef.current.rotation.x += dt * 0.04;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.12;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.09;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.38}>
      <group ref={groupRef}>
        {/* Liquid-obsidian sculpted torus knot */}
        <mesh ref={coreRef} castShadow={false}>
          <torusKnotGeometry
            args={[compact ? 0.92 : 1.08, compact ? 0.3 : 0.34, compact ? 128 : 200, 32, 2, 3]}
          />
          <meshPhysicalMaterial
            color="#101218"
            metalness={0.94}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.85}
            iridescenceIOR={1.5}
            iridescenceThicknessRange={[180, 520]}
            reflectivity={1}
            envMapIntensity={1.65}
          />
        </mesh>

        {/* Subtle glowing inner energy core */}
        <mesh>
          <octahedronGeometry args={[compact ? 0.34 : 0.42, 0]} />
          <meshStandardMaterial
            color="#c8ff3e"
            emissive="#c8ff3e"
            emissiveIntensity={1.35}
            roughness={0.2}
            metalness={0.4}
            wireframe
          />
        </mesh>

        {/* Precision faceted geodesic wireframe cage */}
        <lineSegments ref={cageRef} geometry={icosaEdges}>
          <lineBasicMaterial color="#e6e8ec" transparent opacity={0.16} />
        </lineSegments>

        {/* Primary tilted orbital ring */}
        <mesh ref={ringARef} rotation={[Math.PI * 0.38, 0.25, 0]}>
          <torusGeometry args={[compact ? 2.15 : 2.55, 0.008, 8, 128]} />
          <meshBasicMaterial color="#c8ff3e" transparent opacity={0.55} />
        </mesh>

        {/* Secondary counter-tilted cyan ring */}
        <mesh ref={ringBRef} rotation={[-Math.PI * 0.28, -0.42, 0.3]}>
          <torusGeometry args={[compact ? 2.4 : 2.85, 0.007, 8, 128]} />
          <meshBasicMaterial color="#6ee7ff" transparent opacity={0.34} />
        </mesh>

        {/* Satellite telemetry nodes */}
        {satellites.map((sat, idx) => (
          <mesh key={idx} position={[sat.x, sat.y, sat.z]}>
            <sphereGeometry args={[sat.accent ? 0.042 : 0.026, 12, 12]} />
            <meshBasicMaterial
              color={sat.accent ? "#c8ff3e" : "#9aa0ab"}
              transparent
              opacity={sat.accent ? 0.92 : 0.55}
            />
          </mesh>
        ))}

        {/* Restrained ambient micro particles */}
        <Sparkles
          count={compact ? 36 : 70}
          scale={compact ? 5.6 : 7.2}
          size={compact ? 1.4 : 1.75}
          speed={0.22}
          opacity={0.45}
          color="#c8ff3e"
        />
      </group>
    </Float>
  );
}

interface HeroSculptureCanvasProps {
  active: boolean;
  compact: boolean;
}

export default function HeroSculptureCanvas({
  active,
  compact,
}: HeroSculptureCanvasProps) {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (compact) return;
    const handleMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [compact]);

  return (
    <Canvas
      dpr={[1, compact ? 1.25 : 1.6]}
      camera={{ position: [0, 0, compact ? 6.8 : 6.2], fov: 42 }}
      frameloop={active ? "always" : "demand"}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.28} />
      <directionalLight position={[5, 5, 5]} intensity={1.35} color="#f4f4f0" />
      <pointLight position={[-4.5, 2.2, 3.5]} intensity={2.6} distance={14} color="#c8ff3e" />
      <pointLight position={[4.5, -2.8, 2.8]} intensity={2.1} distance={14} color="#6ee7ff" />

      {/* Procedural studio reflections — zero external HDRI fetch */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={3}
          position={[0, 6, 4]}
          rotation={[Math.PI / 3, 0, 0]}
          scale={[10, 2, 1]}
          color="#ffffff"
        />
        <Lightformer
          form="rect"
          intensity={4}
          position={[-6, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 1.4, 1]}
          color="#c8ff3e"
        />
        <Lightformer
          form="rect"
          intensity={3.5}
          position={[6, -2, 1]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[6, 1.8, 1]}
          color="#6ee7ff"
        />
        <Lightformer
          form="ring"
          intensity={1.5}
          position={[0, -5, -4]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={8}
          color="#9397a1"
        />
      </Environment>

      <SculptureRig compact={compact} pointerRef={pointerRef} />
    </Canvas>
  );
}
