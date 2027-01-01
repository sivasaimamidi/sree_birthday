import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface GiftBox3DProps {
  isOpen: boolean;
  onClick: () => void;
}

export const GiftBox3D: React.FC<GiftBox3DProps> = ({ isOpen, onClick }) => {
  const giftGroupRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const ribbonRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  // Smooth animation interpolation for opening box
  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (giftGroupRef.current) {
      if (!isOpen) {
        // Floating rotation & bounce when closed
        giftGroupRef.current.rotation.y = Math.sin(t * 0.8) * 0.3;
        giftGroupRef.current.position.y = Math.sin(t * 2) * 0.15;
      } else {
        // Slow rotation when opened
        giftGroupRef.current.rotation.y += delta * 0.4;
      }
    }

    // Lid opening animation
    if (lidRef.current) {
      const targetLidY = isOpen ? 1.8 : 0.82;
      const targetLidRotX = isOpen ? -Math.PI * 0.45 : 0;

      lidRef.current.position.y = THREE.MathUtils.lerp(lidRef.current.position.y, targetLidY, delta * 3);
      lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, targetLidRotX, delta * 3);
    }

    // Ribbon dissolving/opening
    if (ribbonRef.current) {
      const targetScale = isOpen ? 0 : 1;
      ribbonRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 4);
    }

    // Interior golden light burst
    if (lightRef.current) {
      const targetIntensity = isOpen ? 12 : 1;
      lightRef.current.intensity = THREE.MathUtils.lerp(lightRef.current.intensity, targetIntensity, delta * 4);
    }
  });

  return (
    <group
      ref={giftGroupRef}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {/* Box Base */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
        <meshStandardMaterial color="#FF9EAA" roughness={0.2} metalness={0.3} />
      </mesh>

      {/* Base Ribbon Cross */}
      <group ref={ribbonRef}>
        {/* Ribbon Horizontal */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.64, 1.62, 0.3]} />
          <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Ribbon Vertical */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.3, 1.62, 1.64]} />
          <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Interior Glowing Light Source */}
      <pointLight ref={lightRef} position={[0, 0.5, 0]} color="#FFD700" intensity={1} distance={8} />

      {/* Box Lid Group */}
      <group ref={lidRef} position={[0, 0.82, 0]}>
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[1.72, 0.25, 1.72]} />
          <meshStandardMaterial color="#E8A0BF" roughness={0.2} metalness={0.4} />
        </mesh>

        {/* Lid Ribbon Cross */}
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[1.76, 0.26, 0.32]} />
          <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[0.32, 0.26, 1.76]} />
          <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Golden Ribbon Bow */}
        <group position={[0, 0.35, 0]}>
          {/* Loop 1 */}
          <mesh position={[-0.25, 0.1, 0]} rotation={[0, 0, Math.PI / 4]}>
            <torusGeometry args={[0.2, 0.08, 16, 32]} />
            <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Loop 2 */}
          <mesh position={[0.25, 0.1, 0]} rotation={[0, 0, -Math.PI / 4]}>
            <torusGeometry args={[0.2, 0.08, 16, 32]} />
            <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Loop 3 */}
          <mesh position={[0, 0.1, -0.25]} rotation={[Math.PI / 4, 0, 0]}>
            <torusGeometry args={[0.2, 0.08, 16, 32]} />
            <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Loop 4 */}
          <mesh position={[0, 0.1, 0.25]} rotation={[-Math.PI / 4, 0, 0]}>
            <torusGeometry args={[0.2, 0.08, 16, 32]} />
            <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Bow Center Knot */}
          <mesh position={[0, 0.1, 0]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
          </mesh>
        </group>
      </group>
    </group>
  );
};
