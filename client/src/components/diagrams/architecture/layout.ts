import ELK from "elkjs/lib/elk.bundled.js";
import type {
  DiagramData,
  DiagramLabelMetrics,
  DiagramPoint,
  LaidOutDiagram,
  LaidOutEdge,
  LaidOutNode,
} from "./types";

const elk = new ELK();

const FONT_SIZE = 11.5;
const LINE_HEIGHT = 15;
const NODE_HEIGHT = 58;
const HORIZONTAL_PADDING = 24;
const MIN_NODE_WIDTH = 136;
const MAX_NODE_WIDTH = 260;
const DIAGRAM_PADDING_X = 26;
const DIAGRAM_PADDING_Y = 26;

interface ElkLayoutNode {
  id: string;
  x?: number;
  y?: number;
}

interface ElkLayoutLabel {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

interface ElkLayoutSection {
  startPoint?: { x?: number; y?: number };
  bendPoints?: Array<{ x?: number; y?: number }>;
  endPoint?: { x?: number; y?: number };
}

interface ElkLayoutEdge {
  id: string;
  sections?: ElkLayoutSection[];
  labels?: ElkLayoutLabel[];
}

interface ElkLayoutGraph {
  width?: number;
  height?: number;
  children?: ElkLayoutNode[];
  edges?: ElkLayoutEdge[];
}

function splitLabel(label: string): string[] {
  const explicitLines = label
    .split(/\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (explicitLines.length > 1) return explicitLines.slice(0, 3);

  const words = label.split(/\s+/).filter(Boolean);
  if (words.length <= 2 && label.length <= 16) return [label];

  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= 16 || !current) {
      current = next;
      continue;
    }

    lines.push(current);
    current = word;
  }

  if (current) lines.push(current);
  return lines.slice(0, 3);
}

function measureLabel(label: string): DiagramLabelMetrics {
  const lines = splitLabel(label);
  const longest = Math.max(...lines.map((line) => line.length), 0);
  const estimatedWidth = longest * (FONT_SIZE * 0.68) + HORIZONTAL_PADDING * 2;

  return {
    lines,
    width: Math.max(
      MIN_NODE_WIDTH,
      Math.min(MAX_NODE_WIDTH, Math.ceil(estimatedWidth)),
    ),
    height: NODE_HEIGHT,
  };
}

function toPoint(
  point: { x?: number; y?: number } | undefined,
): DiagramPoint | null {
  if (typeof point?.x !== "number" || typeof point?.y !== "number") return null;
  return { x: point.x + DIAGRAM_PADDING_X, y: point.y + DIAGRAM_PADDING_Y };
}

function midpoint(points: DiagramPoint[]): DiagramPoint | undefined {
  if (!points.length) return undefined;
  if (points.length === 1) return points[0];

  let totalLength = 0;
  for (let i = 1; i < points.length; i += 1) {
    totalLength += Math.hypot(
      points[i].x - points[i - 1].x,
      points[i].y - points[i - 1].y,
    );
  }

  const half = totalLength / 2;
  let traversed = 0;

  for (let i = 1; i < points.length; i += 1) {
    const start = points[i - 1];
    const end = points[i];
    const segment = Math.hypot(end.x - start.x, end.y - start.y);

    if (traversed + segment >= half) {
      const ratio = segment === 0 ? 0 : (half - traversed) / segment;
      return {
        x: start.x + (end.x - start.x) * ratio,
        y: start.y + (end.y - start.y) * ratio,
      };
    }

    traversed += segment;
  }

  return points[Math.floor(points.length / 2)];
}

export async function layoutDiagram(
  diagram: DiagramData,
  direction: "RIGHT" | "DOWN" = "RIGHT",
): Promise<LaidOutDiagram | null> {
  if (!diagram.nodes.length) return null;

  const sizedNodes = diagram.nodes.map((node) => {
    const metrics = measureLabel(node.label);
    return { node, metrics };
  });

  const elkGraph = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": direction,
      "elk.edgeRouting": "ORTHOGONAL",
      "elk.layered.spacing.nodeNodeBetweenLayers":
        direction === "DOWN" ? "56" : "96",
      "elk.spacing.nodeNode": direction === "DOWN" ? "28" : "60",
      "elk.padding": `[top=${DIAGRAM_PADDING_Y},left=${DIAGRAM_PADDING_X},bottom=${DIAGRAM_PADDING_Y},right=${DIAGRAM_PADDING_X}]`,
      "elk.layered.nodePlacement.strategy": "BRANDES_KOEPF",
      "elk.layered.crossingMinimization.strategy": "LAYER_SWEEP",
    },
    children: sizedNodes.map(({ node, metrics }) => ({
      id: node.id,
      width: metrics.width,
      height: metrics.height,
    })),
    edges: diagram.edges.map((edge, index) => ({
      id: `edge-${index}`,
      sources: [edge.from],
      targets: [edge.to],
      labels: edge.label
        ? [
            {
              id: `label-${index}`,
              text: edge.label,
              width: edge.label.length * 6.5 + 8,
              height: 12,
            },
          ]
        : [],
    })),
  };

  const laidOut = (await elk.layout(elkGraph as never)) as ElkLayoutGraph;

  const nodes: LaidOutNode[] = sizedNodes.map(({ node, metrics }) => {
    const laidOutNode = laidOut.children?.find(
      (child: ElkLayoutNode) => child.id === node.id,
    );
    return {
      ...node,
      x: (laidOutNode?.x ?? 0) + DIAGRAM_PADDING_X,
      y: (laidOutNode?.y ?? 0) + DIAGRAM_PADDING_Y,
      width: metrics.width,
      height: metrics.height,
      lines: metrics.lines,
    };
  });

  const edges: LaidOutEdge[] = diagram.edges.map((edge, index) => {
    const laidOutEdge = laidOut.edges?.find(
      (candidate: ElkLayoutEdge) => candidate.id === `edge-${index}`,
    );
    const section = laidOutEdge?.sections?.[0];
    const points = [
      toPoint(section?.startPoint),
      ...(section?.bendPoints?.map(toPoint) ?? []),
      toPoint(section?.endPoint),
    ].filter((point): point is DiagramPoint => point !== null);

    const label = laidOutEdge?.labels?.[0];
    const labelPoint =
      typeof label?.x === "number" && typeof label?.y === "number"
        ? {
            x: label.x + DIAGRAM_PADDING_X + (label.width ?? 0) / 2,
            y: label.y + DIAGRAM_PADDING_Y + (label.height ?? 0) / 2 - 2,
          }
        : midpoint(points);

    return {
      ...edge,
      id: `edge-${index}`,
      points,
      labelPoint,
    };
  });

  return {
    width: (laidOut.width ?? 0) + DIAGRAM_PADDING_X * 2,
    height: (laidOut.height ?? 0) + DIAGRAM_PADDING_Y * 2,
    nodes,
    edges,
    description: diagram.description,
  };
}

export { FONT_SIZE, LINE_HEIGHT, NODE_HEIGHT };
