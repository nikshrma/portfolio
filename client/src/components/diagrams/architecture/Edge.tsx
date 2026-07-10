import type { DiagramPoint, LaidOutEdge } from "./types";

interface Props {
  edge: LaidOutEdge;
  edgeColor: string;
  edgeLabelColor: string;
  markerEndId: string;
  markerStartId: string;
}

function roundedOrthogonalPath(points: DiagramPoint[], radius = 10): string {
  if (points.length < 2) return "";

  let d = `M ${points[0].x} ${points[0].y}`;

  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1];
    const current = points[i];
    const next = points[i + 1];

    if (!next) {
      d += ` L ${current.x} ${current.y}`;
      continue;
    }

    const inDx = current.x - prev.x;
    const inDy = current.y - prev.y;
    const outDx = next.x - current.x;
    const outDy = next.y - current.y;

    const inLength = Math.hypot(inDx, inDy);
    const outLength = Math.hypot(outDx, outDy);
    const cornerRadius = Math.min(radius, inLength / 2, outLength / 2);

    const startX = current.x - (inDx / inLength) * cornerRadius;
    const startY = current.y - (inDy / inLength) * cornerRadius;
    const endX = current.x + (outDx / outLength) * cornerRadius;
    const endY = current.y + (outDy / outLength) * cornerRadius;

    d += ` L ${startX} ${startY} Q ${current.x} ${current.y} ${endX} ${endY}`;
  }

  return d;
}

export function DiagramEdge({
  edge,
  edgeColor,
  edgeLabelColor,
  markerEndId,
  markerStartId,
}: Props) {
  if (edge.points.length < 2) return null;

  const path = roundedOrthogonalPath(edge.points);

  return (
    <g>
      <path
        d={path}
        fill="none"
        stroke={edgeColor}
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
        markerEnd={`url(#${markerEndId})`}
        markerStart={edge.bidirectional ? `url(#${markerStartId})` : undefined}
      />
      {edge.label && edge.labelPoint && (
        <text
          x={edge.labelPoint.x}
          y={edge.labelPoint.y}
          textAnchor="middle"
          fill={edgeLabelColor}
          fontSize="8.4"
          letterSpacing="0.015em"
        >
          {edge.label}
        </text>
      )}
    </g>
  );
}
