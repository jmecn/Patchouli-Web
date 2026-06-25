'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';

type GlbViewerProps = { src: string };
type GlbMultiViewerProps = { srcs: string[] };

/** Mount GLB viewers only while near the viewport to avoid exhausting WebGL contexts. */
function useInView(rootMargin = '200px 0px') {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

function GlbViewerLoader({ src }: GlbViewerProps) {
  const { ref, inView } = useInView();
  const [Viewer, setViewer] = useState<ComponentType<GlbViewerProps> | null>(null);

  useEffect(() => {
    if (!inView) return;

    let cancelled = false;
    void import('./glb-viewer-inner').then((mod) => {
      if (!cancelled) {
        setViewer(() => mod.GlbViewerInner);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [inView]);

  return (
    <div ref={ref} className="fg-glb-viewer-slot">
      {inView && Viewer ? (
        <Viewer src={src} />
      ) : (
        <div className="fg-glb-viewer fg-glb-viewer-placeholder" aria-hidden />
      )}
    </div>
  );
}

/** Single viewport cycling through GLBs — matches tfc:multimultiblock / viewer-utils.startModelCycle. */
function GlbMultiViewerLoader({ srcs }: GlbMultiViewerProps) {
  const { ref, inView } = useInView();
  const [Viewer, setViewer] = useState<ComponentType<GlbMultiViewerProps> | null>(null);

  useEffect(() => {
    if (!inView) return;

    let cancelled = false;
    void import('./glb-viewer-multi-inner').then((mod) => {
      if (!cancelled) {
        setViewer(() => mod.GlbViewerMultiInner);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [inView]);

  return (
    <div ref={ref} className="fg-glb-viewer-slot">
      {inView && Viewer ? (
        <Viewer srcs={srcs} />
      ) : (
        <div className="fg-glb-viewer fg-glb-viewer-placeholder" aria-hidden />
      )}
    </div>
  );
}

type Props = {
  glb?: string;
  glbs?: string[];
  variant?: 'multi';
  fallback?: { multiblockId?: string };
};

export function PatchouliMultiblock({ glb, glbs, variant, fallback }: Props) {
  if (glb) {
    return (
      <div className="fg-multiblock">
        <GlbViewerLoader src={glb} />
      </div>
    );
  }

  if (variant === 'multi' && glbs?.length) {
    return (
      <div className="fg-multiblock fg-multiblock-multi">
        <GlbMultiViewerLoader srcs={glbs} />
      </div>
    );
  }

  if (fallback?.multiblockId) {
    return (
      <div className="fg-multiblock-fallback">
        <p>
          Multiblock layout preview is not available. Structure id:{' '}
          <code>{fallback.multiblockId}</code>
        </p>
      </div>
    );
  }

  return null;
}

export function MultiblockGlbViewer({ src, srcs }: { src?: string; srcs?: string[] }) {
  if (src) {
    return <PatchouliMultiblock glb={src} />;
  }
  if (srcs?.length) {
    return <PatchouliMultiblock variant="multi" glbs={srcs} />;
  }
  return null;
}
