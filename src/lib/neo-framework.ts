import {
  Activity,
  BarChart3,
  Binary,
  BookMarked,
  Brain,
  ChartCandlestick,
  FileSearch,
  Layers3,
  Network,
  RadioTower,
  Route,
  ShieldCheck
} from "lucide-react";

export const neoCapabilities = [
  {
    label: "Market Insight",
    description: "Macro, local market and trading-floor context",
    icon: BarChart3
  },
  {
    label: "Pre-Trade",
    description: "Scenario framing, strategy development and analytics",
    icon: Route
  },
  {
    label: "Execution",
    description: "Cross-asset workflow support for trading activity",
    icon: ChartCandlestick
  },
  {
    label: "Liquidity Access",
    description: "FX, credit, equities and differentiated content",
    icon: RadioTower
  },
  {
    label: "Post-Trade",
    description: "Follow-up, reporting and activity review",
    icon: ShieldCheck
  },
  {
    label: "Analytics",
    description: "Data-backed answers and decision support",
    icon: Activity
  }
];

export const neoWorkflows = [
  {
    label: "Company Neo",
    value: "Open-platform ecosystem",
    description: "Create, discover and consume investment capabilities.",
    icon: Layers3
  },
  {
    label: "Differentiated Content",
    value: "Research, Evidence Lab, Question Bank",
    description: "Surface proprietary insights and pivotal investment questions.",
    icon: BookMarked
  },
  {
    label: "Knowledge Network",
    value: "Macro, FX, rates and credit views",
    description: "Connect trading-floor commentary with the assistant workflow.",
    icon: Network
  },
  {
    label: "AI Workspace",
    value: "Mocked response layer",
    description: "Ready for backend integration without changing the interface.",
    icon: Brain
  }
];

export const neoStatusItems = [
  { label: "Environment", value: "Client workspace" },
  { label: "Coverage", value: "Cross asset" },
  { label: "Data mode", value: "Mocked" },
  { label: "Controls", value: "No API calls" }
];

export const neoAssistantTools = [
  { label: "Research Search", icon: FileSearch },
  { label: "Question Bank", icon: Binary },
  { label: "Market Commentary", icon: RadioTower }
];
