import { BookOpenText, BrainCircuit, Globe2, ShieldCheck } from "lucide-react";
import type { ChatCategory } from "@/types/chat";

export const categories: ChatCategory[] = [
  {
    id: "general",
    label: "General",
    shortLabel: "General Questions",
    description: "Ask anything across markets, strategy, research, and execution.",
    welcome: "Ask me anything across the Investment Bank.",
    icon: BrainCircuit,
    gradient: "from-red-700/35 via-zinc-900/30 to-white/10"
  },
  {
    id: "pure",
    label: "Pure Documentation",
    shortLabel: "Pure Documentation",
    description: "Search internal deployment guides, platform notes, and workflows.",
    welcome: "Search and explore Pure documentation.",
    icon: BookOpenText,
    gradient: "from-zinc-700/35 via-red-700/20 to-white/10"
  },
  {
    id: "datasens",
    label: "Datasens Documentation",
    shortLabel: "Datasens Documentation",
    description: "Explore Datasens APIs, platform knowledge, and examples.",
    welcome: "Explore Datasens platform knowledge.",
    icon: ShieldCheck,
    gradient: "from-red-800/35 via-zinc-800/30 to-stone-400/10"
  },
  {
    id: "country-risk",
    label: "Country Risk",
    shortLabel: "Country Risk Analysis",
    description: "Analyze geopolitical, sovereign, market, and operational risk.",
    welcome: "Analyze geopolitical and country risk insights.",
    icon: Globe2,
    gradient: "from-red-700/35 via-black/35 to-stone-300/10"
  }
];

export function getCategory(categoryId: ChatCategory["id"]) {
  return categories.find((category) => category.id === categoryId) ?? categories[0];
}
