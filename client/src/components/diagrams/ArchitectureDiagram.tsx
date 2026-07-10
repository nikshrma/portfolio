import { useEffect, useMemo, useState } from "react";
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

  if (!diagram.nodes.length) return null;

  const signature = useMemo(() => JSON.stringify(diagram), [diagram]);

  useEffect(() => {
    let cancelled = false;

    void layoutDiagram(diagram).then((result) => {
      if (!cancelled) setLaidOut(result);
    });

    return () => {
      cancelled = true;
    };
  }, [diagram, signature]);

  if (!laidOut) {
    return (
      <div className={`w-full min-h-[280px] ${className}`} aria-hidden="true" />
    );
  }

  const viewBox = `0 0 ${laidOut.width} ${laidOut.height}`;

  const edgeColor = isDark ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.18)";
  const edgeLabelColor = isDark ? "rgba(255,255,255,0.42)" : "rgba(0,0,0,0.42)";
  const arrowFill = isDark ? "rgba(255,255,255,0.36)" : "rgba(0,0,0,0.28)";
  const markerSuffix = isDark ? "dark" : "light";
  const endMarkerId = `diagram-arrow-end-${markerSuffix}`;
  const startMarkerId = `diagram-arrow-start-${markerSuffix}`;

  return (
    <div className={`w-full overflow-x-auto ${className}`}>
      <svg
        viewBox={viewBox}
        className="w-full"
        style={{
          minWidth: isMobile ? undefined : Math.min(laidOut.width, 420),
          maxHeight: fitViewport ? "calc(85vh - 96px)" : 440,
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
  );
}
