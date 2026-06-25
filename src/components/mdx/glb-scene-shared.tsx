'use client';

import { OrbitControls } from '@react-three/drei';

/** Minecraft-style lighting aligned with field-guide-gen viewer.js */
export function GlbSceneLights() {
  return (
    <>
      <color attach="background" args={['#f0f0f0']} />
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 10, 3]} intensity={1.5} />
      <directionalLight position={[0, 10, 0]} intensity={0.8} />
      <directionalLight position={[-5, 5, -5]} intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.6} />
      <directionalLight position={[0, -5, 0]} intensity={0.4} />
    </>
  );
}

export const GLB_CAMERA = { position: [5, 3, -5] as [number, number, number], fov: 75 };

type GlbOrbitControlsProps = {
  autoRotate?: boolean;
};

export function GlbOrbitControls({ autoRotate = false }: GlbOrbitControlsProps) {
  return (
    <OrbitControls
      makeDefault
      enableDamping
      dampingFactor={0.05}
      minDistance={2}
      maxDistance={50}
      autoRotate={autoRotate}
      autoRotateSpeed={autoRotate ? 0.3 : 0}
    />
  );
}

export function normalizeGlbUrl(src: string): string {
  if (src.startsWith('http')) {
    return src;
  }
  return src.startsWith('/') ? src : `/${src}`;
}
