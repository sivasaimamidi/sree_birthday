import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const Cake3D: React.FC = () => {
  const cakeGroupRef = useRef<THREE.Group>(null);
  const flame1Ref = useRef<THREE.Mesh>(null);
  const flame2Ref = useRef<THREE.Mesh>(null);
  const flame3Ref = useRef<THREE.Mesh>(null);
  const light1Ref = useRef<THREE.PointLight>(null);
  const light2Ref = useRef<THREE.PointLight>(null);
  const light3Ref = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Gentle continuous cake rotation & hover float
    if (cakeGroupRef.current) {
      cakeGroupRef.current.rotation.y = t * 0.3;
      cakeGroupRef.current.position.y = Math.sin(t * 1.5) * 0.1 - 0.2;
    }

    // Flame flicker animation
    const flicker1 = Math.sin(t * 12) * 0.15 + 0.95;
    const flicker2 = Math.cos(t * 15) * 0.15 + 0.95;
    const flicker3 = Math.sin(t * 18) * 0.15 + 0.95;

    if (flame1Ref.current) flame1Ref.current.scale.set(flicker1, flicker1 * 1.2, flicker1);
    if (flame2Ref.current) flame2Ref.current.scale.set(flicker2, flicker2 * 1.2, flicker2);
    if (flame3Ref.current) flame3Ref.current.scale.set(flicker3, flicker3 * 1.2, flicker3);

    if (light1Ref.current) light1Ref.current.intensity = 1.5 * flicker1;
    if (light2Ref.current) light2Ref.current.intensity = 1.5 * flicker2;
    if (light3Ref.current) light3Ref.current.intensity = 1.5 * flicker3;
  });

  return (
    <group ref={cakeGroupRef} position={[0, -0.2, 0]}>
      {/* Cake Stand Base */}
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[2.2, 2.5, 0.15, 32]} />
        <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, -1.35, 0]}>
        <cylinderGeometry args={[0.6, 1.2, 0.3, 32]} />
        <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Cake Tier 1 (Bottom) */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[1.8, 1.8, 1.0, 32]} />
        <meshStandardMaterial color="#E8A0BF" roughness={0.3} />
      </mesh>
      {/* Bottom Frosting Ring */}
      <mesh position={[0, -1.05, 0]}>
        <torusGeometry args={[1.82, 0.08, 16, 32]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.2} />
      </mesh>

      {/* Cake Tier 2 (Top) */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.8, 32]} />
        <meshStandardMaterial color="#FFD0EC" roughness={0.3} />
      </mesh>
      {/* Middle Frosting Trim */}
      <mesh position={[0, -0.28, 0]}>
        <torusGeometry args={[1.22, 0.06, 16, 32]} />
        <meshStandardMaterial color="#FFD700" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Top Cream Layer */}
      <mesh position={[0, 0.51, 0]}>
        <cylinderGeometry args={[1.18, 1.18, 0.05, 32]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.1} />
      </mesh>

      {/* Decorative Pearl Sprinkles */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const angle = (i / 8) * Math.PI * 2;
        const x = Math.cos(angle) * 0.9;
        const z = Math.sin(angle) * 0.9;
        return (
          <mesh key={i} position={[x, 0.55, z]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
          </mesh>
        );
      })}

      {/* Candles */}
      {/* Candle 1 (Center) */}
      <group position={[0, 0.55, 0]}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.7, 16]} />
          <meshStandardMaterial color="#A0E9FF" roughness={0.2} />
        </mesh>
        {/* Wick */}
        <mesh position={[0, 0.72, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.08, 8]} />
          <meshBasicMaterial color="#333" />
        </mesh>
        {/* Flame */}
        <mesh ref={flame1Ref} position={[0, 0.8, 0]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#FF9900" />
        </mesh>
        <pointLight ref={light1Ref} position={[0, 0.85, 0]} color="#FF9900" intensity={1.5} distance={3} />
      </group>

      {/* Candle 2 (Left) */}
      <group position={[-0.5, 0.55, 0]}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.7, 16]} />
          <meshStandardMaterial color="#FF9EAA" roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.72, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.08, 8]} />
          <meshBasicMaterial color="#333" />
        </mesh>
        <mesh ref={flame2Ref} position={[0, 0.8, 0]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#FFBB00" />
        </mesh>
        <pointLight ref={light2Ref} position={[0, 0.85, 0]} color="#FFBB00" intensity={1.5} distance={3} />
      </group>

      {/* Candle 3 (Right) */}
      <group position={[0.5, 0.55, 0]}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.7, 16]} />
          <meshStandardMaterial color="#D8B4F8" roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.72, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.08, 8]} />
          <meshBasicMaterial color="#333" />
        </mesh>
        <mesh ref={flame3Ref} position={[0, 0.8, 0]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#FF9900" />
        </mesh>
        <pointLight ref={light3Ref} position={[0, 0.85, 0]} color="#FF9900" intensity={1.5} distance={3} />
      </group>
    </group>
  );
};
