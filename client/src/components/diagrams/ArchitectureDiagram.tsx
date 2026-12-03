import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { DiagramEdge } from "./architecture/Edge";
import { layoutDiagram } from "./architecture/layout";
import { DiagramNode } from "./architecture/Node";
import type { DiagramData, LaidOutDiagram } from "./architecture/types";
import { useIsMobile } from "@/hooks/useMobile";

interface Props {
  diagram: DiagramData;
  className?: string;
  fitViewport?: boolean;
}

export default function ArchitectureDiagram({
  diagram,
  className = "",
  fitViewport = false,
}: Props) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const isMobile = useIsMobile();
  const [laidOut, setLaidOut] = useState<LaidOutDiagram | null>(null);

  const viewport = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [zoom, setZoom] = useState<number | null>(null);
  const [fit, setFit] = useState(false);
  const markerId = useId();

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      setSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [laidOut]);

  const signature = useMemo(() => JSON.stringify(diagram), [diagram]);

  useEffect(() => {
    let cancelled = false;
    setLaidOut(null);
    setZoom(null);
    setFit(false);

    void layoutDiagram(diagram, isMobile ? "DOWN" : "RIGHT").then((result) => {
      if (!cancelled) setLaidOut(result);
    });

    return () => {
      cancelled = true;
    };
  }, [diagram, signature, isMobile]);

  if (!laidOut) {
    return (
      <div className={`w-full min-h-[280px] ${className}`} aria-hidden="true" />
    );
  }

  const viewBox = `0 0 ${laidOut.width} ${laidOut.height}`;

  const edgeColor = isDark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.4)";
  const edgeLabelColor = isDark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.65)";
  const arrowFill = isDark ? "rgba(255,255,255,0.36)" : "rgba(0,0,0,0.28)";
  const markerSuffix = markerId;
  const endMarkerId = `diagram-arrow-end-${markerSuffix}`;
  const startMarkerId = `diagram-arrow-start-${markerSuffix}`;

  const fitScale =
    size.width && size.height
      ? Math.min(
          (size.width - 32) / laidOut.width,
          (size.height - 32) / laidOut.height,
          1,
        )
      : 1;
  // On phones, fit the width and let the vertical flow scroll naturally.
  const widthScale = size.width ? Math.min(size.width / laidOut.width, 1) : 1;
  const scale = zoom ?? (fit || !isMobile ? fitScale : widthScale);
  const changeZoom = (amount: number) =>
    setZoom(Math.min(2, Math.max(0.25, scale + amount)));

  return (
    <div
      className={`${fitViewport ? "architecture-viewer" : "w-full"} ${className}`}
    >
      {fitViewport && (
        <div className="architecture-toolbar" aria-label="Diagram controls">
          <span>
            {isMobile ? "Scroll down to explore" : "Scroll to explore"}
          </span>
          <div>
            <button
              onClick={() => {
                setFit(true);
                setZoom(null);
              }}
            >
              Fit
            </button>
            <button onClick={() => setZoom(1)}>100%</button>
            <button
              aria-label="Zoom out"
              disabled={scale <= 0.25}
              onClick={() => changeZoom(-0.25)}
            >
              −
            </button>
            <output aria-live="polite">{Math.round(scale * 100)}%</output>
            <button
              aria-label="Zoom in"
              disabled={scale >= 2}
              onClick={() => changeZoom(0.25)}
            >
              +
            </button>
          </div>
        </div>
      )}
      <div
        ref={viewport}
        className={
          fitViewport ? "architecture-canvas" : "w-full overflow-x-auto"
        }
        tabIndex={fitViewport ? 0 : undefined}
        role={fitViewport ? "region" : undefined}
        aria-label={
          fitViewport
            ? "System diagram. Scroll to explore, or use the zoom controls."
            : undefined
        }
      >
        <svg
          viewBox={viewBox}
          className="w-full"
          style={{
            width: fitViewport ? laidOut.width * scale : "100%",
            height: fitViewport ? laidOut.height * scale : undefined,
            minWidth: fitViewport ? undefined : Math.min(laidOut.width, 420),
            maxWidth: "none",
            maxHeight: fitViewport ? undefined : 440,
            fontFamily: "'JetBrains Mono', monospace",
          }}
          role="img"
          aria-label={laidOut.description}
        >
          <defs>
            <marker
              id={endMarkerId}
              markerWidth="8"
              markerHeight="6"
              refX="7"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 7 2.5, 0 5" fill={arrowFill} />
            </marker>
            <marker
              id={startMarkerId}
              markerWidth="8"
              markerHeight="6"
              refX="1"
              refY="3"
              orient="auto-start-reverse"
            >
              <polygon points="0 0, 7 2.5, 0 5" fill={arrowFill} />
            </marker>
          </defs>

          {laidOut.edges.map((edge) => (
            <DiagramEdge
              key={edge.id}
              edge={edge}
              edgeColor={edgeColor}
              edgeLabelColor={edgeLabelColor}
              markerEndId={endMarkerId}
              markerStartId={startMarkerId}
            />
          ))}

          {laidOut.nodes.map((node) => (
            <DiagramNode key={node.id} node={node} isDark={isDark} />
          ))}
        </svg>
      </div>
    </div>
  );
}
