import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import { Cake3D } from './Cake3D';
import { GiftBox3D } from './GiftBox3D';
import { MiniGifts3D } from './MiniGifts3D';

interface ThreeCanvasProps {
  mode: 'cake' | 'gift';
  isGiftOpen: boolean;
  onGiftClick: () => void;
}

export const ThreeCanvas: React.FC<ThreeCanvasProps> = ({ mode, isGiftOpen, onGiftClick }) => {
  return (
    <div className="w-full h-[380px] md:h-[450px] relative cursor-grab active:cursor-grabbing select-none">
      <Canvas
        camera={{ position: [0, 1.5, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 8, 5]} intensity={1.4} color="#FFF5EA" castShadow />
        <directionalLight position={[-5, -2, -5]} intensity={0.6} color="#D8B4F8" />
        <pointLight position={[0, 4, 3]} intensity={1.0} color="#FFD700" />

        <Suspense fallback={null}>
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
            {mode === 'cake' ? (
              <>
                <Cake3D />
                <MiniGifts3D />
              </>
            ) : (
              <GiftBox3D isOpen={isGiftOpen} onClick={onGiftClick} />
            )}
          </Float>
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2 + 0.1}
          minPolarAngle={Math.PI / 4}
          rotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
};
