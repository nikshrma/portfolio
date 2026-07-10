import type { DiagramNodeType, LaidOutNode } from "./types";
import { FONT_SIZE, LINE_HEIGHT } from "./layout";

interface DiagramNodeStyle {
  stroke: string;
  fill: string;
  text: string;
  strokeDasharray?: string;
}

interface Props {
  node: LaidOutNode;
  isDark: boolean;
}

function getNodeStyle(type: DiagramNodeType, isDark: boolean): DiagramNodeStyle {
  const base: DiagramNodeStyle = isDark
    ? { stroke: "rgba(255,255,255,0.27)", fill: "rgba(255,255,255,0.03)", text: "rgba(255,255,255,0.8)" }
    : { stroke: "rgba(0,0,0,0.22)", fill: "rgba(0,0,0,0.02)", text: "rgba(0,0,0,0.78)" };

  switch (type) {
    case "client":
      return { ...base, stroke: isDark ? "rgba(255,255,255,0.38)" : "rgba(0,0,0,0.32)" };
    case "database":
      return {
        ...base,
        stroke: isDark ? "rgba(99,140,255,0.58)" : "rgba(29,78,216,0.46)",
        fill: isDark ? "rgba(99,140,255,0.05)" : "rgba(29,78,216,0.028)",
      };
    case "queue":
      return {
        ...base,
        stroke: isDark ? "rgba(99,140,255,0.72)" : "rgba(29,78,216,0.6)",
        fill: isDark ? "rgba(99,140,255,0.07)" : "rgba(29,78,216,0.04)",
      };
    case "proxy":
      return { ...base, stroke: isDark ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.17)", strokeDasharray: "4 3" };
    case "service":
      return { ...base, stroke: isDark ? "rgba(255,255,255,0.31)" : "rgba(0,0,0,0.26)" };
    default:
      return base;
  }
}

export function DiagramNode({ node, isDark }: Props) {
  const style = getNodeStyle(node.type, isDark);
  const totalTextHeight = node.lines.length * LINE_HEIGHT;
  const textStartY = node.y + node.height / 2 - totalTextHeight / 2 + LINE_HEIGHT * 0.78;

  return (
    <g>
      <rect
        x={node.x}
        y={node.y}
        width={node.width}
        height={node.height}
        rx={3}
        fill={style.fill}
        stroke={style.stroke}
        strokeWidth="1"
        strokeDasharray={style.strokeDasharray}
      />
      {node.lines.map((line, index) => (
        <text
          key={`${node.id}-${index}`}
          x={node.x + node.width / 2}
          y={textStartY + index * LINE_HEIGHT}
          textAnchor="middle"
          fill={style.text}
          fontSize={FONT_SIZE}
          fontWeight="500"
          letterSpacing="0.01em"
        >
          {line}
        </text>
      ))}
    </g>
  );
}
