import type { ChatThread } from "@/types/chat";

export const mockThreads: ChatThread[] = [
  {
    id: "thread-country-risk",
    title: "How does sovereign risk scoring work?",
    categoryId: "country-risk",
    updatedAt: new Date(Date.now() - 1000 * 60 * 26).toISOString(),
    messages: []
  },
  {
    id: "thread-pure-guide",
    title: "Pure deployment guide for IB users",
    categoryId: "pure",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    messages: []
  },
  {
    id: "thread-datasens-api",
    title: "Datasens market data API overview",
    categoryId: "datasens",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    messages: []
  }
];
