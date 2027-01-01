import React, { useRef } from 'react';
import { useFrame, RootState } from '@react-three/fiber';
import * as THREE from 'three';
import confetti from 'canvas-confetti';
import { sound } from '../utils/sound';

interface MiniGiftProps {
  position: [number, number, number];
  color: string;
  ribbonColor: string;
  speed: number;
}

const MiniGift: React.FC<MiniGiftProps> = ({ position, color, ribbonColor, speed }) => {
  const ref = useRef<THREE.Group>(null);
  const initialY = position[1];

  useFrame((state: RootState) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime() * speed;
    ref.current.rotation.y = t;
    ref.current.rotation.x = Math.sin(t * 0.7) * 0.2;
    ref.current.position.y = initialY + Math.sin(t * 1.5) * 0.25;
  });

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    sound.playSparkleSound();
    confetti({
      particleCount: 25,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#FF9EAA', '#FFD700', '#D8B4F8', '#A0E9FF'],
    });
  };

  return (
    <group ref={ref} position={position} onClick={handleClick}>
      {/* Mini Box */}
      <mesh>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.2} />
      </mesh>
      {/* Ribbon */}
      <mesh>
        <boxGeometry args={[0.62, 0.61, 0.12]} />
        <meshStandardMaterial color={ribbonColor} metalness={0.7} roughness={0.2} />
      </mesh>
      <mesh>
        <boxGeometry args={[0.12, 0.61, 0.62]} />
        <meshStandardMaterial color={ribbonColor} metalness={0.7} roughness={0.2} />
      </mesh>
    </group>
  );
};

export const MiniGifts3D: React.FC = () => {
  return (
    <group>
      <MiniGift position={[-3.2, 1.2, -1]} color="#D8B4F8" ribbonColor="#FFD700" speed={0.8} />
      <MiniGift position={[3.2, 0.8, -1.5]} color="#A0E9FF" ribbonColor="#FF9EAA" speed={1.1} />
      <MiniGift position={[-2.8, -1.5, 0.5]} color="#FFD0EC" ribbonColor="#A0E9FF" speed={0.9} />
      <MiniGift position={[2.6, -1.2, 0.8]} color="#FF9EAA" ribbonColor="#FFD700" speed={1.2} />
    </group>
  );
};
