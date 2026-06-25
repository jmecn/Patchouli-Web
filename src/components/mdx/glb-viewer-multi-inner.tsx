'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useThree } from '@react-three/fiber';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { GLTFLoader } from 'three-stdlib';
import type * as THREE from 'three';
import {
  CYCLE_INTERVAL_MS,
  GlbModel,
  GlbViewerCanvas,
  GlbViewerLoading,
  GlbViewerPlayButton,
  fitCameraToModel,
  normalizeUrl,
} from './glb-viewer-shared';

function ModelCycleScene({ urls }: { urls: string[] }) {
  const [index, setIndex] = useState(0);
  const { camera, controls } = useThree();
  const cameraFitted = useRef(false);

  useEffect(() => {
    if (urls.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % urls.length);
    }, CYCLE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [urls.length]);

  const handleReady = useMemo(
    () => (root: THREE.Object3D) => {
      if (cameraFitted.current) {
        return;
      }
      fitCameraToModel(camera, root, controls as OrbitControlsImpl | null);
      cameraFitted.current = true;
    },
    [camera, controls],
  );

  const currentUrl = urls[index] ?? urls[0];

  return (
    <GlbModel
      key={currentUrl}
      url={currentUrl!}
      onReady={index === 0 ? handleReady : undefined}
    />
  );
}

async function preloadGlbUrls(urls: string[]): Promise<void> {
  if (urls.length <= 1) {
    return;
  }
  const loader = new GLTFLoader();
  for (const url of urls) {
    try {
      await loader.loadAsync(url);
    } catch {
      // Skip failed models; cycle continues with the rest.
    }
  }
}

export function GlbViewerMultiInner({ srcs }: { srcs: string[] }) {
  const urls = useMemo(() => srcs.map(normalizeUrl), [srcs]);
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(urls.length <= 1);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!started || urls.length <= 1) {
      return;
    }
    let cancelled = false;
    setReady(false);
    void preloadGlbUrls(urls).then(() => {
      if (!cancelled) {
        setReady(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [started, urls]);

  if (!urls.length) {
    return null;
  }

  if (error) {
    return <div className="fg-multiblock-error">{error}</div>;
  }

  return (
    <div className={`fg-glb-viewer${started ? '' : ' fg-glb-viewer-idle'}`}>
      {!started ? (
        <GlbViewerPlayButton onPlay={() => setStarted(true)} />
      ) : (
        <>
          {!ready ? <GlbViewerLoading /> : null}
          {ready ? (
            <GlbViewerCanvas autoRotate onError={() => setError('WebGL unavailable')}>
              <Suspense fallback={null}>
                <ModelCycleScene urls={urls} />
              </Suspense>
            </GlbViewerCanvas>
          ) : null}
        </>
      )}
    </div>
  );
}
