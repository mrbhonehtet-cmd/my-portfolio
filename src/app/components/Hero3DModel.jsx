/* eslint-disable react/no-unknown-property */
'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

// Shared lightweight drag bridge so Hero's interactive zone can spin the fixed 3D sculpture
export const hero3DDrag = {
  vx: 0,
  vy: 0,
};

function ScrollKineticSculpture({ wrapperRef }) {
  const rootRef = useRef();
  const outerShellRef = useRef();
  const innerCoreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const shardsRef = useRef();

  const { size } = useThree();
  const smoothScroll = useRef(0);
  const dragAngle = useRef({ rx: 0.2, ry: 0.35 });

  // Precompute lightweight floating crystal shards once
  const shards = useMemo(() => {
    const items = [];
    const count = 16;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.05 + (i % 3) * 0.3;
      items.push({
        position: [
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.cos(phi),
          radius * Math.sin(phi) * Math.sin(theta),
        ],
        scale: 0.055 + (i % 4) * 0.018,
        accent: i % 2 === 0,
      });
    }
    return items;
  }, []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    // Normalized page scroll progress [0..1] with zero React re-renders
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const targetProgress = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      targetProgress,
      0.08
    );
    const p = smoothScroll.current;

    // Transition factor from Hero (0) -> Background sections (1)
    const bgPhase = THREE.MathUtils.smoothstep(p, 0.02, 0.22);

    // Smoothly dim container slightly as it enters background behind glass cards
    if (wrapperRef.current) {
      const targetOpacity = THREE.MathUtils.lerp(1, 0.42, bgPhase);
      wrapperRef.current.style.opacity = targetOpacity.toFixed(3);
    }

    // Apply inertial drag velocity from Hero interactive zone
    hero3DDrag.vx *= 0.93;
    hero3DDrag.vy *= 0.93;
    dragAngle.current.rx += hero3DDrag.vx;
    dragAngle.current.ry += hero3DDrag.vy + delta * 0.24;

    const isDesktop = size.width >= 1024;

    // Choreography:
    // Hero (p=0): neatly positioned in Hero's right column (desktop) or lower-center (mobile)
    // Lower sections (p>0.15): grows much larger & sweeps gracefully across the background
    const heroX = isDesktop ? 1.55 : 0;
    const heroY = isDesktop ? 0.05 : -0.85;
    const heroScale = isDesktop ? 0.96 : 0.72;

    const bgX = Math.sin(p * Math.PI * 2.2) * (isDesktop ? 0.95 : 0.35);
    const bgY = Math.cos(p * Math.PI * 1.6) * 0.28;
    const bgScale = isDesktop
      ? THREE.MathUtils.lerp(1.45, 2.05, p)
      : THREE.MathUtils.lerp(1.15, 1.65, p);

    const targetX = THREE.MathUtils.lerp(heroX, bgX, bgPhase);
    const targetY = THREE.MathUtils.lerp(heroY, bgY, bgPhase);
    const targetScale = THREE.MathUtils.lerp(heroScale, bgScale, bgPhase);

    if (rootRef.current) {
      rootRef.current.position.x = THREE.MathUtils.lerp(
        rootRef.current.position.x,
        targetX,
        0.1
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        targetY,
        0.1
      );
      rootRef.current.position.z = THREE.MathUtils.lerp(
        rootRef.current.position.z,
        THREE.MathUtils.lerp(0, -1.2, bgPhase),
        0.1
      );

      const s = THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, 0.1);
      rootRef.current.scale.setScalar(s);

      // Scroll-driven 3D rotation combined with Hero drag angle
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        dragAngle.current.rx + p * Math.PI * 1.4,
        0.1
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        dragAngle.current.ry + p * Math.PI * 3.2,
        0.1
      );
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = -t * 0.65 - p * 4.0;
      innerCoreRef.current.rotation.z = t * 0.35;
      const pulse = 1 + Math.sin(t * 2.2) * 0.045 + bgPhase * 0.08;
      innerCoreRef.current.scale.setScalar(pulse);
    }

    if (outerShellRef.current) {
      outerShellRef.current.rotation.y = t * 0.18 + p * 2.0;
      outerShellRef.current.rotation.x = Math.sin(t * 0.4) * 0.15;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.3 + p * 3.0;
      ring1Ref.current.scale.setScalar(1 + bgPhase * 0.14);
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.45 - p * 4.5;
      ring2Ref.current.scale.setScalar(1 + bgPhase * 0.22);
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = t * 0.4 + p * 2.5;
    }
    if (shardsRef.current) {
      shardsRef.current.rotation.y = -t * 0.12 + p * 2.2;
      shardsRef.current.rotation.x = Math.sin(t * 0.25) * 0.08;
      shardsRef.current.scale.setScalar(1 + bgPhase * 0.32);
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.35}>
      <group ref={rootRef}>
        {/* Inner Glowing Aqua Core */}
        <mesh ref={innerCoreRef}>
          <octahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial
            color="#4af0dc"
            emissive="#4af0dc"
            emissiveIntensity={0.85}
            roughness={0.2}
            metalness={0.35}
          />
        </mesh>

        {/* Sculpted Liquid-Glass Faceted Shell */}
        <group ref={outerShellRef}>
          <mesh>
            <icosahedronGeometry args={[1.08, 1]} />
            <meshPhysicalMaterial
              color="#0e2a32"
              roughness={0.12}
              metalness={0.15}
              clearcoat={1}
              clearcoatRoughness={0.08}
              reflectivity={1}
              transparent
              opacity={0.76}
            />
          </mesh>
          <mesh scale={1.015}>
            <icosahedronGeometry args={[1.08, 1]} />
            <meshBasicMaterial
              color="#4af0dc"
              wireframe
              transparent
              opacity={0.26}
            />
          </mesh>
        </group>

        {/* Outer Brushed Obsidian-Teal Gyro Ring */}
        <group rotation={[Math.PI / 3.2, 0.3, 0]}>
          <mesh ref={ring1Ref}>
            <torusGeometry args={[1.62, 0.042, 16, 64]} />
            <meshStandardMaterial
              color="#14323b"
              roughness={0.22}
              metalness={0.88}
            />
          </mesh>
        </group>

        {/* Middle Luminous #4af0dc Accent Orbital Ring */}
        <group rotation={[-Math.PI / 2.6, 0.55, 0.2]}>
          <mesh ref={ring2Ref}>
            <torusGeometry args={[1.84, 0.022, 12, 64]} />
            <meshStandardMaterial
              color="#4af0dc"
              emissive="#4af0dc"
              emissiveIntensity={0.7}
              roughness={0.2}
              metalness={0.5}
            />
            <mesh position={[1.84, 0, 0]}>
              <sphereGeometry args={[0.085, 14, 14]} />
              <meshStandardMaterial
                color="#9df9ee"
                emissive="#4af0dc"
                emissiveIntensity={1.4}
              />
            </mesh>
            <mesh position={[-1.84, 0, 0]}>
              <sphereGeometry args={[0.06, 12, 12]} />
              <meshStandardMaterial
                color="#4af0dc"
                emissive="#4af0dc"
                emissiveIntensity={1.1}
              />
            </mesh>
          </mesh>
        </group>

        {/* Secondary Subtle Glass Ring */}
        <group ref={ring3Ref} rotation={[0.4, 0, -Math.PI / 4]}>
          <mesh>
            <torusGeometry args={[1.38, 0.018, 12, 56]} />
            <meshStandardMaterial
              color="#8eaab0"
              roughness={0.18}
              metalness={0.85}
              transparent
              opacity={0.7}
            />
          </mesh>
        </group>

        {/* Orbiting Micro Crystal Shards */}
        <group ref={shardsRef}>
          {shards.map((shard, idx) => (
            <mesh key={idx} position={shard.position} scale={shard.scale}>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={shard.accent ? '#4af0dc' : '#eef8f7'}
                emissive={shard.accent ? '#4af0dc' : '#1eb5a4'}
                emissiveIntensity={shard.accent ? 0.65 : 0.25}
                roughness={0.25}
                metalness={0.6}
              />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  );
}

export default function Hero3DModel() {
  const wrapperRef = useRef(null);

  // Ensure initial opacity is crisp on mount
  useEffect(() => {
    if (wrapperRef.current) {
      wrapperRef.current.style.opacity = '1';
    }
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] transition-opacity duration-150"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 38 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), 0)}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 6]} intensity={2.2} color="#9df9ee" />
        <pointLight position={[-5, -4, 4]} intensity={1.6} color="#4af0dc" />

        <ScrollKineticSculpture wrapperRef={wrapperRef} />

        <Environment resolution={128}>
          <Lightformer
            intensity={2.4}
            color="#4af0dc"
            position={[4, 4, 4]}
            scale={[6, 6, 1]}
          />
          <Lightformer
            intensity={1.8}
            color="#eef8f7"
            position={[-4, 2, 4]}
            scale={[6, 4, 1]}
          />
          <Lightformer
            intensity={1.2}
            color="#1eb5a4"
            position={[0, -5, 2]}
            scale={[8, 4, 1]}
          />
        </Environment>
      </Canvas>
    </div>
  );
}
