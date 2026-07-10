export interface LearningItem {
  name: string;
  description: string;
  category: "observability" | "infrastructure" | "systems";
}

export const currentlyLearning: LearningItem[] = [
  {
    name: "Grafana",
    description: "Visualization and dashboards for metrics and logs",
    category: "observability",
  },
  {
    name: "Prometheus",
    description: "Time-series metrics collection and alerting",
    category: "observability",
  },
  {
    name: "Loki",
    description: "Log aggregation system designed for efficiency",
    category: "observability",
  },
];
