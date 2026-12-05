"use client";

import { Billboard, ContactShadows, Float, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { bindPointer, pointer } from "./pointer";
import { CODE_SNIPPETS, makeCodeTexture, makeGlowTexture, makeLabelTexture, makeSymbolTexture } from "./textures";

const damp = THREE.MathUtils.damp;

/* ─────────────── helpers ─────────────── */

/** A capsule stretched between two points — used for arms and legs. */
function Limb({ from, to, radius, color }: { from: [number, number, number]; to: [number, number, number]; radius: number; color: string }) {
  const { position, quaternion, length } = useMemo(() => {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);
    const dir = b.clone().sub(a);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    return { position: a.add(b).multiplyScalar(0.5), quaternion: q, length: dir.length() };
  }, [from, to]);
  return (
    <mesh position={position} quaternion={quaternion}>
      <capsuleGeometry args={[radius, Math.max(0.01, length - radius), 6, 12]} />
      <meshStandardMaterial color={color} roughness={0.55} metalness={0.1} />
    </mesh>
  );
}

/* ─────────────── developer character ─────────────── */

const SKIN = "#c98e62";
const HOODIE = "#3b2f8f";
const PANTS = "#1b2140";

function Developer() {
  const head = useRef<THREE.Group>(null);
  const leftHand = useRef<THREE.Group>(null);
  const rightHand = useRef<THREE.Group>(null);
  const torso = useRef<THREE.Group>(null);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (head.current) {
      // Head follows the cursor, softly.
      head.current.rotation.y = damp(head.current.rotation.y, pointer.x * 0.55, 4, dt);
      head.current.rotation.x = damp(head.current.rotation.x, -pointer.y * 0.25 + 0.12, 4, dt);
    }
    if (torso.current) torso.current.position.y = Math.sin(t * 1.6) * 0.008; // breathing
    // Typing.
    if (leftHand.current) leftHand.current.position.y = Math.max(0, Math.sin(t * 11)) * 0.025;
    if (rightHand.current) rightHand.current.position.y = Math.max(0, Math.sin(t * 11 + 1.7)) * 0.025;
  });

  return (
    <group position={[0, 0, -1]}>
      {/* chair */}
      <mesh position={[0, 0.42, -0.05]}>
        <boxGeometry args={[0.85, 0.08, 0.75]} />
        <meshStandardMaterial color="#141838" roughness={0.4} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0.98, -0.42]} rotation={[-0.12, 0, 0]}>
        <boxGeometry args={[0.8, 1.05, 0.08]} />
        <meshStandardMaterial color="#141838" roughness={0.4} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0.98, -0.465]} rotation={[-0.12, 0, 0]}>
        <boxGeometry args={[0.04, 0.9, 0.02]} />
        <meshBasicMaterial color="#8b5cf6" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.2, -0.05]}>
        <cylinderGeometry args={[0.04, 0.04, 0.4, 10]} />
        <meshStandardMaterial color="#2a2f5a" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.02, -0.05]}>
        <cylinderGeometry args={[0.35, 0.35, 0.03, 5]} />
        <meshStandardMaterial color="#2a2f5a" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* legs */}
      <Limb from={[-0.17, 0.55, 0]} to={[-0.19, 0.56, 0.48]} radius={0.12} color={PANTS} />
      <Limb from={[0.17, 0.55, 0]} to={[0.19, 0.56, 0.48]} radius={0.12} color={PANTS} />
      <Limb from={[-0.19, 0.56, 0.48]} to={[-0.2, 0.1, 0.52]} radius={0.1} color={PANTS} />
      <Limb from={[0.19, 0.56, 0.48]} to={[0.2, 0.1, 0.52]} radius={0.1} color={PANTS} />
      <mesh position={[-0.2, 0.05, 0.6]}>
        <boxGeometry args={[0.16, 0.08, 0.28]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      <mesh position={[0.2, 0.05, 0.6]}>
        <boxGeometry args={[0.16, 0.08, 0.28]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>

      <group ref={torso}>
        {/* torso */}
        <mesh position={[0, 0.98, 0.02]} rotation={[0.16, 0, 0]}>
          <capsuleGeometry args={[0.31, 0.42, 8, 16]} />
          <meshStandardMaterial color={HOODIE} roughness={0.75} emissive="#1e1660" emissiveIntensity={0.35} />
        </mesh>
        {/* hoodie strings */}
        <mesh position={[-0.07, 1.12, 0.3]} rotation={[0.16, 0, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.22, 6]} />
          <meshStandardMaterial color="#e2e8f0" />
        </mesh>
        <mesh position={[0.07, 1.12, 0.3]} rotation={[0.16, 0, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.22, 6]} />
          <meshStandardMaterial color="#e2e8f0" />
        </mesh>

        {/* arms: shoulder → elbow → hand */}
        <Limb from={[-0.36, 1.24, 0.05]} to={[-0.42, 0.92, 0.36]} radius={0.1} color={HOODIE} />
        <Limb from={[0.36, 1.24, 0.05]} to={[0.42, 0.92, 0.36]} radius={0.1} color={HOODIE} />
        <Limb from={[-0.42, 0.92, 0.36]} to={[-0.2, 0.86, 0.78]} radius={0.085} color={HOODIE} />
        <Limb from={[0.42, 0.92, 0.36]} to={[0.2, 0.86, 0.78]} radius={0.085} color={HOODIE} />
        <group ref={leftHand} position={[-0.19, 0.85, 0.82]}>
          <mesh>
            <sphereGeometry args={[0.075, 12, 12]} />
            <meshStandardMaterial color={SKIN} roughness={0.6} />
          </mesh>
        </group>
        <group ref={rightHand} position={[0.19, 0.85, 0.82]}>
          <mesh>
            <sphereGeometry args={[0.075, 12, 12]} />
            <meshStandardMaterial color={SKIN} roughness={0.6} />
          </mesh>
        </group>

        {/* neck + head */}
        <mesh position={[0, 1.36, 0.08]}>
          <cylinderGeometry args={[0.09, 0.1, 0.16, 12]} />
          <meshStandardMaterial color={SKIN} roughness={0.6} />
        </mesh>
        <group ref={head} position={[0, 1.6, 0.1]}>
          <mesh>
            <sphereGeometry args={[0.25, 32, 32]} />
            <meshStandardMaterial color={SKIN} roughness={0.55} />
          </mesh>
          {/* hair */}
          <mesh position={[0, 0.07, -0.03]} scale={[1, 0.82, 1]}>
            <sphereGeometry args={[0.268, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            <meshStandardMaterial color="#14101f" roughness={0.9} />
          </mesh>
          {/* beard shadow */}
          <mesh position={[0, -0.1, 0.06]} scale={[1, 0.75, 1]}>
            <sphereGeometry args={[0.215, 24, 24, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5]} />
            <meshStandardMaterial color="#2a1d1a" roughness={1} />
          </mesh>
          {/* glasses */}
          <mesh position={[-0.085, 0.02, 0.235]}>
            <torusGeometry args={[0.06, 0.012, 8, 24]} />
            <meshStandardMaterial color="#0b0f2a" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0.085, 0.02, 0.235]}>
            <torusGeometry args={[0.06, 0.012, 8, 24]} />
            <meshStandardMaterial color="#0b0f2a" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[-0.085, 0.02, 0.238]}>
            <circleGeometry args={[0.055, 20]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.35} toneMapped={false} />
          </mesh>
          <mesh position={[0.085, 0.02, 0.238]}>
            <circleGeometry args={[0.055, 20]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.35} toneMapped={false} />
          </mesh>
          {/* headphones */}
          <mesh rotation={[0, 0, 0]} position={[0, 0.03, -0.01]}>
            <torusGeometry args={[0.27, 0.022, 8, 32, Math.PI]} />
            <meshStandardMaterial color="#1f2347" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[-0.27, 0.0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.075, 0.075, 0.06, 20]} />
            <meshStandardMaterial color="#1f2347" metalness={0.6} roughness={0.35} emissive="#8b5cf6" emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[0.27, 0.0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.075, 0.075, 0.06, 20]} />
            <meshStandardMaterial color="#1f2347" metalness={0.6} roughness={0.35} emissive="#8b5cf6" emissiveIntensity={0.6} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/* ─────────────── desk + laptop ─────────────── */

function Workstation() {
  const screenTex = useMemo(() => makeCodeTexture(CODE_SNIPPETS.react, { width: 512, height: 330, repeat: 2, fontSize: 19 }), []);
  useEffect(() => () => screenTex.dispose(), [screenTex]);
  useFrame((_, dt) => {
    screenTex.offset.y = (screenTex.offset.y + dt * 0.03) % 1;
  });

  return (
    <group>
      {/* desk */}
      <mesh position={[0, 0.74, -0.05]}>
        <boxGeometry args={[2.3, 0.05, 1.15]} />
        <meshStandardMaterial color="#161b40" metalness={0.6} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.715, 0.53]}>
        <boxGeometry args={[2.3, 0.012, 0.012]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>
      {[-1.05, 1.05].map((x) => (
        <mesh key={x} position={[x, 0.36, -0.05]}>
          <boxGeometry args={[0.05, 0.72, 0.95]} />
          <meshStandardMaterial color="#1c2150" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}

      {/* mug */}
      <group position={[0.8, 0.83, -0.2]}>
        <mesh>
          <cylinderGeometry args={[0.07, 0.065, 0.16, 20]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.4} />
        </mesh>
        <mesh position={[0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.04, 0.012, 8, 16]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.4} />
        </mesh>
      </group>

      {/* laptop — keyboard toward the developer, screen facing them */}
      <group position={[0, 0.78, -0.05]}>
        <mesh>
          <boxGeometry args={[0.95, 0.035, 0.62]} />
          <meshStandardMaterial color="#c7cce0" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.019, -0.04]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.8, 0.3]} />
          <meshStandardMaterial color="#1a1d33" roughness={0.8} />
        </mesh>
        {/* hinge at far edge, screen tilted back */}
        <group position={[0, 0.02, 0.3]} rotation={[0.28, 0, 0]}>
          <mesh position={[0, 0.31, 0]}>
            <boxGeometry args={[0.95, 0.62, 0.03]} />
            <meshStandardMaterial color="#c7cce0" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* display (faces the developer, -z) */}
          <mesh position={[0, 0.31, -0.017]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[0.88, 0.55]} />
            <meshBasicMaterial map={screenTex} toneMapped={false} />
          </mesh>
          {/* glowing logo on the lid (faces the camera) */}
          <mesh position={[0, 0.33, 0.017]}>
            <circleGeometry args={[0.07, 32]} />
            <meshBasicMaterial color="#a78bfa" toneMapped={false} />
          </mesh>
          <pointLight position={[0, 0.3, -0.35]} color="#22d3ee" intensity={2.2} distance={2.2} decay={2} />
        </group>
      </group>
    </group>
  );
}

/* ─────────────── AI robot companion ─────────────── */

function Robot({ position }: { position: [number, number, number] }) {
  const root = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const glow = useMemo(() => makeGlowTexture(), []);
  useEffect(() => () => glow.dispose(), [glow]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (!root.current) return;
    root.current.position.y = position[1] + Math.sin(t * 1.4) * 0.12;
    root.current.rotation.y = damp(root.current.rotation.y, -0.5 + pointer.x * 0.6, 3, dt);
    root.current.rotation.z = Math.sin(t * 1.1) * 0.06;
    if (eyes.current) {
      // blink
      const blink = Math.sin(t * 0.9) > 0.985 ? 0.1 : 1;
      eyes.current.scale.y = damp(eyes.current.scale.y, blink, 30, dt);
      eyes.current.position.x = damp(eyes.current.position.x, pointer.x * 0.03, 5, dt);
      eyes.current.position.y = damp(eyes.current.position.y, pointer.y * 0.02, 5, dt);
    }
  });

  return (
    <group ref={root} position={position} scale={0.85}>
      <mesh>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshPhysicalMaterial color="#eef2ff" roughness={0.15} metalness={0.2} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
      {/* visor */}
      <mesh position={[0, 0.03, 0.17]} scale={[1, 0.62, 0.6]}>
        <sphereGeometry args={[0.24, 32, 32]} />
        <meshStandardMaterial color="#070a1c" roughness={0.1} metalness={0.5} />
      </mesh>
      <group ref={eyes} position={[0, 0, 0]}>
        <mesh position={[-0.075, 0.035, 0.31]}>
          <capsuleGeometry args={[0.025, 0.035, 4, 8]} />
          <meshBasicMaterial color="#22d3ee" toneMapped={false} />
        </mesh>
        <mesh position={[0.075, 0.035, 0.31]}>
          <capsuleGeometry args={[0.025, 0.035, 4, 8]} />
          <meshBasicMaterial color="#22d3ee" toneMapped={false} />
        </mesh>
      </group>
      {/* ear discs */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.3 * s, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.08, 0.08, 0.05, 20]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.8} />
        </mesh>
      ))}
      {/* antenna */}
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.14, 8]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial color="#ec4899" toneMapped={false} />
      </mesh>
      {/* thruster glow */}
      <sprite position={[0, -0.38, 0]} scale={[0.5, 0.5, 1]}>
        <spriteMaterial map={glow} color="#22d3ee" transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <mesh position={[0, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.12, 0.012, 8, 32]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ─────────────── holographic panels, labels, symbols ─────────────── */

function HoloPanel({
  snippet,
  position,
  rotation = [0, 0, 0],
  size = [1.6, 1],
  color = "#22d3ee",
  scroll = 0,
}: {
  snippet: keyof typeof CODE_SNIPPETS;
  position: [number, number, number];
  rotation?: [number, number, number];
  size?: [number, number];
  color?: string;
  scroll?: number;
}) {
  const tex = useMemo(
    () => makeCodeTexture(CODE_SNIPPETS[snippet], { width: 640, height: 400, bg: "rgba(10,16,48,0.78)", repeat: scroll ? 2 : 1, fontSize: 21 }),
    [snippet, scroll],
  );
  useEffect(() => () => tex.dispose(), [tex]);
  useFrame((_, dt) => {
    if (scroll) tex.offset.y = (tex.offset.y + dt * scroll) % 1;
  });
  const [w, h] = size;
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.PlaneGeometry(w, h)), [w, h]);

  return (
    <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.5}>
      <group position={position} rotation={rotation}>
        <mesh>
          <planeGeometry args={[w, h]} />
          <meshBasicMaterial map={tex} transparent opacity={0.9} side={THREE.DoubleSide} toneMapped={false} depthWrite={false} />
        </mesh>
        <lineSegments geometry={edges}>
          <lineBasicMaterial color={color} transparent opacity={0.9} toneMapped={false} />
        </lineSegments>
        {/* header bar with window dots */}
        <mesh position={[0, h / 2 + 0.06, 0]}>
          <planeGeometry args={[w, 0.12]} />
          <meshBasicMaterial color={color} transparent opacity={0.18} toneMapped={false} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
        {["#ec4899", "#f59e0b", "#22c55e"].map((c, i) => (
          <mesh key={c} position={[-w / 2 + 0.09 + i * 0.08, h / 2 + 0.06, 0.001]}>
            <circleGeometry args={[0.022, 12]} />
            <meshBasicMaterial color={c} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function TechLabel({ text, color, glyph, position, speed = 1.5 }: { text: string; color: string; glyph: string; position: [number, number, number]; speed?: number }) {
  const tex = useMemo(() => makeLabelTexture(text, color, glyph), [text, color, glyph]);
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={0.9}>
      <Billboard position={position}>
        <mesh>
          <planeGeometry args={[1.05, 0.33]} />
          <meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} />
        </mesh>
      </Billboard>
    </Float>
  );
}

function CodeSymbol({ symbol, color, position, size = 0.5 }: { symbol: string; color: string; position: [number, number, number]; size?: number }) {
  const tex = useMemo(() => makeSymbolTexture(symbol, color), [symbol, color]);
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <Float speed={2} rotationIntensity={0.8} floatIntensity={1.2}>
      <Billboard position={position}>
        <mesh>
          <planeGeometry args={[size, size]} />
          <meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      </Billboard>
    </Float>
  );
}

function GlowShapes() {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  const c = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (a.current) a.current.rotation.set(a.current.rotation.x + dt * 0.3, a.current.rotation.y + dt * 0.4, 0);
    if (b.current) b.current.rotation.y += dt * 0.6;
    if (c.current) c.current.rotation.set(c.current.rotation.x + dt * 0.2, c.current.rotation.y + dt * 0.35, 0);
  });
  return (
    <>
      <Float speed={1.2} floatIntensity={1}>
        <mesh ref={a} position={[-2.35, 0.55, 0.7]}>
          <icosahedronGeometry args={[0.34, 0]} />
          <meshBasicMaterial color="#8b5cf6" wireframe toneMapped={false} />
        </mesh>
      </Float>
      <Float speed={1.6} floatIntensity={1.2}>
        <mesh ref={b} position={[2.45, 2.75, -0.9]}>
          <octahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={1.4} metalness={0.4} roughness={0.2} flatShading />
        </mesh>
      </Float>
      <Float speed={1.3} floatIntensity={0.8}>
        <mesh ref={c} position={[-1.75, 3.0, -0.3]}>
          <torusKnotGeometry args={[0.16, 0.05, 80, 12]} />
          <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={1.1} metalness={0.5} roughness={0.25} />
        </mesh>
      </Float>
    </>
  );
}

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const glow = useMemo(() => makeGlowTexture(), []);
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = ["#8b5cf6", "#22d3ee", "#ec4899", "#2563eb", "#f8fafc"].map((c) => new THREE.Color(c));
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.7 + 1.2;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 1;
      const col = palette[i % palette.length];
      colors.set([col.r, col.g, col.b], i * 3);
    }
    return { positions, colors };
  }, [count]);
  useEffect(() => () => glow.dispose(), [glow]);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.025;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.07} map={glow} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation toneMapped={false} />
    </points>
  );
}

function Platform() {
  const ring = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (ring.current) ring.current.rotation.z += dt * 0.15;
  });
  return (
    <group position={[0, -0.02, -0.4]}>
      <mesh rotation={[0, Math.PI / 6, 0]}>
        <cylinderGeometry args={[2.3, 2.45, 0.08, 6]} />
        <meshStandardMaterial color="#0e1230" metalness={0.75} roughness={0.35} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045, 0]}>
        <ringGeometry args={[1.95, 2.0, 64]} />
        <meshBasicMaterial color="#8b5cf6" toneMapped={false} />
      </mesh>
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.046, 0]}>
        <ringGeometry args={[1.6, 1.63, 64, 1, 0, Math.PI * 1.3]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ─────────────── rig: parallax, scroll camera, entrance ─────────────── */

function Rig({ children, onReady, instant }: { children: React.ReactNode; onReady?: () => void; instant?: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { camera, size } = useThree();
  const readyFired = useRef(false);
  const target = useMemo(() => new THREE.Vector3(0, 0.95, 0), []);
  // Fit the composition to narrow canvases.
  const fit = Math.min(1, size.width / size.height / 1.05);

  useFrame((_, delta) => {
    // `instant` (reduced motion): jump straight to the final pose.
    const dt = instant ? 10 : delta;
    if (!readyFired.current) {
      readyFired.current = true;
      onReady?.();
    }
    const g = group.current;
    if (!g) return;
    const progress = Math.min(1, window.scrollY / window.innerHeight);

    // entrance
    const s = damp(g.scale.x, fit, 2.5, dt);
    g.scale.setScalar(s);
    g.position.y = damp(g.position.y, -1.05, 2.5, dt);

    // mouse parallax + scroll orbit
    g.rotation.y = damp(g.rotation.y, 0.5 + pointer.x * 0.22 + progress * 0.7, 2.5, dt);
    g.rotation.x = damp(g.rotation.x, -pointer.y * 0.06, 2.5, dt);

    camera.position.x = damp(camera.position.x, pointer.x * 0.35, 2, dt);
    camera.position.y = damp(camera.position.y, 1.3 + pointer.y * 0.2 + progress * 1.6, 2, dt);
    camera.position.z = damp(camera.position.z, 8.3 + progress * 2.4, 2, dt);
    camera.lookAt(target);
  });

  return (
    <group ref={group} position={[0, -2.2, 0]} scale={0.6}>
      {children}
    </group>
  );
}

/* ─────────────── canvas ─────────────── */

export default function HeroScene({
  mobile,
  active,
  reducedMotion,
  onReady,
}: {
  mobile: boolean;
  active: boolean;
  reducedMotion: boolean;
  onReady?: () => void;
}) {
  const [dpr, setDpr] = useState<number>(mobile ? 1.25 : 1.75);
  useEffect(() => bindPointer(), []);

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 1.3, 8.3], fov: 34, near: 0.1, far: 60 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
      frameloop={active && !reducedMotion ? "always" : "demand"}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(mobile ? 1.25 : 1.75)} />

      <ambientLight intensity={0.45} />
      <hemisphereLight args={["#a5b4fc", "#0b0f2a", 0.6]} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-3.5, 2.5, -1]} intensity={18} color="#8b5cf6" distance={9} />
      <pointLight position={[3.5, 1.5, 2]} intensity={10} color="#ec4899" distance={8} />
      <pointLight position={[0, 4, 2]} intensity={6} color="#22d3ee" distance={8} />

      <Rig onReady={onReady} instant={reducedMotion}>
        <Platform />
        <Workstation />
        <Developer />
        <Robot position={[1.55, 1.95, 0.35]} />

        <HoloPanel snippet="api" position={[-1.85, 2.2, -0.9]} rotation={[0, 0.45, 0]} scroll={0.02} />
        {!mobile && (
          <>
            <HoloPanel snippet="pwa" position={[1.95, 1.0, -0.6]} rotation={[0, -0.5, 0]} size={[1.3, 0.85]} color="#a78bfa" />
            <HoloPanel snippet="react" position={[0.25, 3.05, -1.7]} size={[1.5, 0.9]} color="#ec4899" />
          </>
        )}

        <TechLabel text="React" glyph="⚛" color="#22d3ee" position={[-2.3, 1.35, 0.9]} />
        <TechLabel text="Next.js" glyph="N" color="#e2e8f0" position={[2.05, 2.15, 0.5]} speed={1.8} />
        <TechLabel text="Node.js" glyph="⬡" color="#22c55e" position={[-0.55, 3.55, 0.2]} speed={1.2} />
        <TechLabel text="MongoDB" glyph="❦" color="#4ade80" position={[1.3, 0.35, 1.35]} speed={1.6} />

        <CodeSymbol symbol="</>" color="#8b5cf6" position={[-2.9, 2.75, 0.3]} />
        <CodeSymbol symbol="{ }" color="#22d3ee" position={[2.95, 3.35, 0]} size={0.42} />
        {!mobile && (
          <>
            <CodeSymbol symbol="=>" color="#ec4899" position={[-1.2, 0.2, 1.8]} size={0.38} />
            <CodeSymbol symbol="( )" color="#f59e0b" position={[3.1, 0.9, -0.4]} size={0.36} />
          </>
        )}
        <GlowShapes />

        {!mobile && <ContactShadows position={[0, 0.03, -0.4]} opacity={0.55} scale={6} blur={2.4} far={3} resolution={512} color="#000010" frames={reducedMotion ? 1 : 150} />}
      </Rig>

      <Particles count={mobile ? 180 : 650} />
    </Canvas>
  );
}
