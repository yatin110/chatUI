import type { LucideIcon } from "lucide-react";

export type CategoryId = "general" | "pure" | "datasens" | "country-risk";

export type ChatRole = "user" | "assistant";

export type Message = {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
  categoryId: CategoryId;
};

export type ChatThread = {
  id: string;
  title: string;
  categoryId: CategoryId;
  updatedAt: string;
  messages: Message[];
};

export type ChatCategory = {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
  welcome: string;
  icon: LucideIcon;
  gradient: string;
};
