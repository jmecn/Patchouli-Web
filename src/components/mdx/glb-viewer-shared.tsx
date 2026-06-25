'use client';

import {
  useLayoutEffect,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF, Center } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';

/** Field-Guide-Modern GLBViewer default background. */
export const VIEWER_BG = '#f0f0f0';

/** GLBViewerUtils.startModelCycle default interval. */
export const CYCLE_INTERVAL_MS = 1000;

export const DEFAULT_CAMERA = {
  position: [5, 3, -5] as [number, number, number],
  fov: 75,
  near: 0.1,
  far: 1000,
};

export function normalizeUrl(src: string): string {
  if (src.startsWith('http')) {
    return src;
  }
  return src.startsWith('/') ? src : `/${src}`;
}

export function MinecraftLights() {
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 10, 3]} intensity={1.5} />
      <directionalLight position={[0, 10, 0]} intensity={0.8} />
      <directionalLight position={[-5, 5, -5]} intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.6} />
      <directionalLight position={[0, -5, 0]} intensity={0.4} />
    </>
  );
}

export function fitCameraToModel(
  camera: THREE.Camera,
  object: THREE.Object3D,
  controls: OrbitControlsImpl | null,
) {
  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z);
  const persp = camera as THREE.PerspectiveCamera;
  const fov = persp.fov * (Math.PI / 180);
  const distance = Math.abs(maxDim / 2 / Math.tan(fov / 2)) * 2;
  const direction = new THREE.Vector3(1, 0.6, -1).normalize();
  persp.position.copy(center).add(direction.multiplyScalar(distance));
  persp.lookAt(center);
  if (controls) {
    controls.target.copy(center);
    controls.update();
  }
}

export function GlbViewerPlayButton({
  onPlay,
  disabled,
}: {
  onPlay: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      className="fg-glb-viewer-play-button"
      onClick={onPlay}
      disabled={disabled}
      aria-label="Load 3D preview"
    >
      <span className="fg-glb-viewer-play-icon" aria-hidden />
    </button>
  );
}

export function GlbViewerLoading() {
  return (
    <div className="fg-glb-viewer-loading" aria-live="polite">
      <span className="fg-glb-viewer-loading-spinner" aria-hidden />
      <span>Loading 3D preview…</span>
    </div>
  );
}

type GlbViewerCanvasProps = {
  children: ReactNode;
  autoRotate?: boolean;
  onError?: () => void;
};

export function GlbViewerCanvas({
  children,
  autoRotate = true,
  onError,
}: GlbViewerCanvasProps) {
  return (
    <Canvas
      camera={DEFAULT_CAMERA}
      onError={onError}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <color attach="background" args={[VIEWER_BG]} />
      <MinecraftLights />
      {children}
      <OrbitControls
        makeDefault
        autoRotate={autoRotate}
        autoRotateSpeed={0.3}
        enableDamping
        dampingFactor={0.05}
        minDistance={5}
        maxDistance={50}
      />
    </Canvas>
  );
}

export function GlbModel({
  url,
  onReady,
}: {
  url: string;
  onReady?: (root: THREE.Object3D) => void;
}) {
  const { scene } = useGLTF(url);
  const clone = useMemo(() => scene.clone(), [scene]);
  const groupRef = useRef<THREE.Group>(null);

  useLayoutEffect(() => {
    if (groupRef.current) {
      onReady?.(groupRef.current);
    }
  }, [clone, onReady]);

  return (
    <Center>
      <group ref={groupRef}>
        <primitive object={clone} />
      </group>
    </Center>
  );
}

export function SingleModelScene({ url }: { url: string }) {
  const { camera, controls } = useThree();
  const cameraFitted = useRef(false);

  const onReady = useMemo(
    () => (root: THREE.Object3D) => {
      if (cameraFitted.current) {
        return;
      }
      fitCameraToModel(camera, root, controls as OrbitControlsImpl | null);
      cameraFitted.current = true;
    },
    [camera, controls],
  );

  return <GlbModel url={url} onReady={onReady} />;
}
