export type DiagramNodeType =
  | "client"
  | "server"
  | "service"
  | "database"
  | "queue"
  | "proxy"
  | "external";

export interface DiagramNode {
  id: string;
  label: string;
  type: DiagramNodeType;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  bidirectional?: boolean;
}

export interface DiagramData {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  description: string;
}

export interface DiagramLabelMetrics {
  lines: string[];
  width: number;
  height: number;
}

export interface LaidOutNode extends DiagramNode {
  x: number;
  y: number;
  width: number;
  height: number;
  lines: string[];
}

export interface DiagramPoint {
  x: number;
  y: number;
}

export interface LaidOutEdge extends DiagramEdge {
  id: string;
  points: DiagramPoint[];
  labelPoint?: DiagramPoint;
}

export interface LaidOutDiagram {
  width: number;
  height: number;
  nodes: LaidOutNode[];
  edges: LaidOutEdge[];
  description: string;
}
