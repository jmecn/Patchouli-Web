'use client';

import { Suspense, useMemo, useState } from 'react';
import {
  GlbViewerCanvas,
  GlbViewerPlayButton,
  SingleModelScene,
  normalizeUrl,
} from './glb-viewer-shared';

export function GlbViewerInner({ src }: { src: string }) {
  const [started, setStarted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const url = useMemo(() => normalizeUrl(src), [src]);

  if (error) {
    return <div className="fg-multiblock-error">{error}</div>;
  }

  return (
    <div className={`fg-glb-viewer${started ? '' : ' fg-glb-viewer-idle'}`}>
      {!started ? (
        <GlbViewerPlayButton onPlay={() => setStarted(true)} />
      ) : (
        <GlbViewerCanvas autoRotate onError={() => setError('WebGL unavailable')}>
          <Suspense fallback={null}>
            <SingleModelScene url={url} />
          </Suspense>
        </GlbViewerCanvas>
      )}
    </div>
  );
}
