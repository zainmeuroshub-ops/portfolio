"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { bindPointer, pointer } from "./pointer";
import { makeGlowTexture } from "./textures";

/** Deterministic PRNG so the brain looks identical on every visit. */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function buildBrain(count: number) {
  const rand = rng(42);
  const nodes: THREE.Vector3[] = [];
  while (nodes.length < count) {
    // Two overlapping ellipsoids = two hemispheres, with a slight groove between.
    const side = nodes.length % 2 ? 1 : -1;
    const u = rand() * Math.PI * 2;
    const v = Math.acos(2 * rand() - 1);
    const r = 0.75 + rand() * 0.25;
    const x = side * (0.55 + Math.abs(Math.sin(v) * Math.cos(u)) * 0.95 * r);
    const y = Math.cos(v) * 1.05 * r * (Math.cos(v) < 0 ? 0.8 : 1);
    const z = Math.sin(v) * Math.sin(u) * 1.45 * r;
    // wrinkle
    const w = 1 + Math.sin(x * 6) * Math.cos(z * 5) * 0.05;
    nodes.push(new THREE.Vector3(x * w * 0.85, y * w, z * w));
  }
  // Connect each node to its nearest neighbours.
  const edges: [number, number][] = [];
  for (let i = 0; i < nodes.length; i++) {
    const near = nodes
      .map((n, j) => ({ j, d: n.distanceToSquared(nodes[i]) }))
      .filter((e) => e.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3);
    near.forEach(({ j, d }) => {
      if (j > i && d < 0.28) edges.push([i, j]);
    });
  }
  return { nodes, edges };
}

function Brain({ mobile }: { mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const pulses = useRef<THREE.Points>(null);
  const glow = useMemo(() => makeGlowTexture(), []);
  const { nodes, edges } = useMemo(() => buildBrain(mobile ? 220 : 420), [mobile]);
  const PULSES = mobile ? 24 : 60;

  const { nodePos, nodeCol, linePos } = useMemo(() => {
    const nodePos = new Float32Array(nodes.length * 3);
    const nodeCol = new Float32Array(nodes.length * 3);
    const a = new THREE.Color("#8b5cf6");
    const b = new THREE.Color("#22d3ee");
    nodes.forEach((n, i) => {
      nodePos.set([n.x, n.y, n.z], i * 3);
      const c = a.clone().lerp(b, (n.x + 1.6) / 3.2);
      nodeCol.set([c.r, c.g, c.b], i * 3);
    });
    const linePos = new Float32Array(edges.length * 6);
    edges.forEach(([i, j], k) => {
      linePos.set([nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z], k * 6);
    });
    return { nodePos, nodeCol, linePos };
  }, [nodes, edges]);

  // Signal pulses travel along random edges.
  const pulseState = useMemo(
    () => Array.from({ length: PULSES }, () => ({ edge: Math.floor(Math.random() * edges.length), t: Math.random(), speed: 0.5 + Math.random() * 0.9 })),
    [PULSES, edges.length],
  );
  const pulsePos = useMemo(() => new Float32Array(PULSES * 3), [PULSES]);

  useEffect(() => () => glow.dispose(), [glow]);

  useFrame((state, dt) => {
    const g = group.current;
    if (g) {
      g.rotation.y += dt * 0.12;
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.y * 0.25, 3, dt);
      g.rotation.z = THREE.MathUtils.damp(g.rotation.z, pointer.x * 0.12, 3, dt);
      const s = 1 + Math.sin(state.clock.elapsedTime * 1.3) * 0.015;
      g.scale.setScalar(s);
    }
    if (!edges.length) return;
    pulseState.forEach((p, k) => {
      p.t += dt * p.speed;
      if (p.t >= 1) {
        p.t = 0;
        p.edge = Math.floor(Math.random() * edges.length);
      }
      const [i, j] = edges[p.edge];
      const a = nodes[i];
      const b = nodes[j];
      pulsePos[k * 3] = a.x + (b.x - a.x) * p.t;
      pulsePos[k * 3 + 1] = a.y + (b.y - a.y) * p.t;
      pulsePos[k * 3 + 2] = a.z + (b.z - a.z) * p.t;
    });
    const attr = pulses.current?.geometry.getAttribute("position") as THREE.BufferAttribute | undefined;
    if (attr) attr.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePos, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#7c6cf6" transparent opacity={0.28} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePos, 3]} />
          <bufferAttribute attach="attributes-color" args={[nodeCol, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.09} map={glow} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </points>
      <points ref={pulses}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pulsePos, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.2} map={glow} color="#f0abfc" transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </points>
      {/* core */}
      <mesh>
        <icosahedronGeometry args={[0.32, 1]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.5} toneMapped={false} />
      </mesh>
      <sprite scale={[2.6, 2.6, 1]}>
        <spriteMaterial map={glow} color="#8b5cf6" transparent opacity={0.45} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
    </group>
  );
}

function Rings() {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (a.current) a.current.rotation.z += dt * 0.3;
    if (b.current) b.current.rotation.z -= dt * 0.2;
  });
  return (
    <group rotation={[Math.PI / 2.4, 0, 0]}>
      <mesh ref={a}>
        <torusGeometry args={[2.35, 0.008, 6, 120, Math.PI * 1.4]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>
      <mesh ref={b}>
        <torusGeometry args={[2.6, 0.006, 6, 120, Math.PI * 0.9]} />
        <meshBasicMaterial color="#ec4899" toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function BrainScene({ mobile, active, reducedMotion }: { mobile: boolean; active: boolean; reducedMotion: boolean }) {
  useEffect(() => bindPointer(), []);
  return (
    <Canvas
      dpr={[1, mobile ? 1.25 : 1.6]}
      camera={{ position: [0, 0, 7.6], fov: 40 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
      frameloop={active && !reducedMotion ? "always" : "demand"}
      aria-hidden
    >
      <Float speed={reducedMotion ? 0 : 1.2} floatIntensity={0.5} rotationIntensity={0.1}>
        <Brain mobile={mobile} />
        <Rings />
      </Float>
    </Canvas>
  );
}
