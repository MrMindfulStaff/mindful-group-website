"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Trail } from "@react-three/drei";
import {
  Bloom,
  DepthOfField,
  EffectComposer,
  Vignette,
} from "@react-three/postprocessing";
import { useRef, useMemo, Suspense } from "react";
import * as THREE from "three";

function HumanSilhouette({
  position,
  scale,
  color,
  delay,
}: {
  position: [number, number, number];
  scale: number;
  color: string;
  delay: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime + delay;
    groupRef.current.position.y = position[1] + Math.sin(t * 0.5) * 0.15;
    groupRef.current.rotation.z = Math.sin(t * 0.3) * 0.05;
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Head */}
      <Sphere args={[0.3, 32, 32]} position={[0, 1.7, 0]}>
        <MeshDistortMaterial
          color={color}
          distort={0.15}
          speed={1.5}
          roughness={0.3}
          metalness={0.1}
          transparent
          opacity={0.85}
        />
      </Sphere>
      {/* Body - elongated sphere */}
      <mesh position={[0, 0.7, 0]}>
        <capsuleGeometry args={[0.35, 1.2, 16, 32]} />
        <MeshDistortMaterial
          color={color}
          distort={0.1}
          speed={1}
          roughness={0.4}
          metalness={0.05}
          transparent
          opacity={0.8}
        />
      </mesh>
      {/* Arms suggestion */}
      <mesh position={[-0.5, 1.0, 0]} rotation={[0, 0, 0.8]}>
        <capsuleGeometry args={[0.1, 0.7, 8, 16]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.6}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[0.5, 1.0, 0]} rotation={[0, 0, -0.8]}>
        <capsuleGeometry args={[0.1, 0.7, 8, 16]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.6}
          roughness={0.5}
        />
      </mesh>
    </group>
  );
}

function OrganicVines() {
  const ref = useRef<THREE.Points>(null);
  const count = 600;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = t * Math.PI * 8;
      const radius = 0.3 + t * 3;
      pos[i * 3] = Math.cos(angle) * radius + (Math.random() - 0.5) * 0.5;
      pos[i * 3 + 1] = (Math.random() - 0.3) * 4;
      pos[i * 3 + 2] = Math.sin(angle) * radius + (Math.random() - 0.5) * 0.5;
    }
    return pos;
  }, []);

  const colors = useMemo(() => {
    const col = new Float32Array(count * 3);
    const green = new THREE.Color("#3a6a1e");
    const indigo = new THREE.Color("#57579a");
    for (let i = 0; i < count; i++) {
      const mixed = green.clone().lerp(indigo, Math.random());
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }
    return col;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    const posArray = ref.current.geometry.attributes.position
      .array as Float32Array;
    for (let i = 0; i < count; i++) {
      const t = state.clock.elapsedTime * 0.3 + i * 0.01;
      posArray[i * 3 + 1] += Math.sin(t) * 0.001;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function ConnectionParticles() {
  const ref = useRef<THREE.Points>(null);
  const count = 200;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    const posArray = ref.current.geometry.attributes.position
      .array as Float32Array;
    for (let i = 0; i < count; i++) {
      const t = state.clock.elapsedTime * 0.2 + i * 0.05;
      posArray[i * 3 + 1] += Math.sin(t) * 0.003;
      posArray[i * 3] += Math.cos(t * 0.7) * 0.001;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#c2c1ff"
        transparent
        opacity={0.5}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function GrowingLeaf({
  position,
  rotation,
  scale,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.z = rotation[2] + Math.sin(t * 0.5) * 0.1;
    ref.current.scale.setScalar(scale + Math.sin(t * 0.3) * 0.05);
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={ref} position={position} rotation={rotation}>
        <sphereGeometry args={[0.2, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color="#4a8a2e"
          transparent
          opacity={0.6}
          roughness={0.8}
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  );
}

function CameraRig() {
  const { camera } = useThree();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    camera.position.x = Math.sin(t * 0.1) * 0.3;
    camera.position.y = Math.cos(t * 0.15) * 0.2;
    camera.lookAt(0, 0.5, 0);
  });

  return null;
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#e2dfff" />
      <directionalLight
        position={[-3, 3, -2]}
        intensity={0.4}
        color="#3a6a1e"
      />
      <pointLight position={[0, 3, 0]} intensity={1} color="#c2c1ff" />

      {/* Human silhouettes */}
      <HumanSilhouette
        position={[-2, -0.5, 0]}
        scale={0.8}
        color="#171557"
        delay={0}
      />
      <HumanSilhouette
        position={[-0.7, -0.3, 0.5]}
        scale={0.9}
        color="#292868"
        delay={1}
      />
      <HumanSilhouette
        position={[0.7, -0.4, 0.3]}
        scale={0.85}
        color="#1e1e5a"
        delay={2}
      />
      <HumanSilhouette
        position={[2, -0.5, -0.2]}
        scale={0.75}
        color="#131053"
        delay={3}
      />
      <HumanSilhouette
        position={[0, -0.2, -0.5]}
        scale={0.95}
        color="#02002f"
        delay={0.5}
      />

      {/* Nature elements */}
      <OrganicVines />
      <ConnectionParticles />

      {/* Floating leaves */}
      <GrowingLeaf position={[-3, 1.5, 1]} rotation={[0.3, 0, 0.5]} scale={0.6} />
      <GrowingLeaf position={[3, 2, -1]} rotation={[-0.2, 1, -0.3]} scale={0.5} />
      <GrowingLeaf position={[1, 2.5, 0.5]} rotation={[0.5, 0.5, 0.2]} scale={0.4} />
      <GrowingLeaf position={[-1.5, 2.8, -0.5]} rotation={[0, 0.8, -0.5]} scale={0.35} />
      <GrowingLeaf position={[2.5, 0.5, 1]} rotation={[0.2, -0.3, 0.7]} scale={0.45} />

      <CameraRig />

      <EffectComposer>
        <Bloom
          luminanceThreshold={0.6}
          luminanceSmoothing={0.9}
          intensity={0.4}
        />
        <DepthOfField
          focusDistance={0}
          focalLength={0.05}
          bokehScale={2}
        />
        <Vignette eskil={false} offset={0.1} darkness={0.4} />
      </EffectComposer>
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 1, 6], fov: 50 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: "transparent" }}
        >
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  );
}
