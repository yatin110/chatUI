"use client";

import { create } from "zustand";
import type { CategoryId, ChatThread, Message } from "@/types/chat";
import { mockThreads } from "@/lib/mock-data";

type ThemeMode = "dark" | "light";

type ChatState = {
  activeCategoryId: CategoryId;
  activeThreadId: string | null;
  threads: ChatThread[];
  isSidebarCollapsed: boolean;
  isMobileSidebarOpen: boolean;
  typingThreadId: string | null;
  theme: ThemeMode;
  setCategory: (categoryId: CategoryId) => void;
  setActiveThread: (threadId: string) => void;
  startNewChat: (categoryId?: CategoryId) => void;
  ensureThread: (categoryId?: CategoryId) => string;
  addMessage: (message: Message, threadId?: string) => void;
  renameActiveThread: (title: string) => void;
  setTypingThread: (threadId: string | null) => void;
  toggleSidebar: () => void;
  setMobileSidebarOpen: (isOpen: boolean) => void;
  toggleTheme: () => void;
};

function createEmptyThread(categoryId: CategoryId): ChatThread {
  return {
    id: crypto.randomUUID(),
    title: "New intelligence thread",
    categoryId,
    updatedAt: new Date().toISOString(),
    messages: []
  };
}

export const useChatStore = create<ChatState>((set, get) => ({
  activeCategoryId: "general",
  activeThreadId: null,
  threads: mockThreads,
  isSidebarCollapsed: false,
  isMobileSidebarOpen: false,
  typingThreadId: null,
  theme: "dark",
  setCategory: (categoryId) =>
    set({
      activeCategoryId: categoryId,
      activeThreadId: null
    }),
  setActiveThread: (threadId) => {
    const thread = get().threads.find((item) => item.id === threadId);

    if (!thread) return;

    set({
      activeThreadId: threadId,
      activeCategoryId: thread.categoryId,
      isMobileSidebarOpen: false
    });
  },
  startNewChat: (categoryId) => {
    const nextCategoryId = categoryId ?? get().activeCategoryId;
    const thread = createEmptyThread(nextCategoryId);

    set((state) => ({
      activeCategoryId: nextCategoryId,
      activeThreadId: thread.id,
      threads: [thread, ...state.threads],
      isMobileSidebarOpen: false
    }));
  },
  ensureThread: (categoryId) => {
    const state = get();

    if (state.activeThreadId) return state.activeThreadId;

    const thread = createEmptyThread(categoryId ?? state.activeCategoryId);
    set((currentState) => ({
      activeCategoryId: thread.categoryId,
      activeThreadId: thread.id,
      threads: [thread, ...currentState.threads],
      isMobileSidebarOpen: false
    }));

    return thread.id;
  },
  addMessage: (message, threadId) =>
    set((state) => {
      let targetThreadId = threadId ?? state.activeThreadId;
      let threads = state.threads;

      if (!targetThreadId) {
        const thread = createEmptyThread(state.activeCategoryId);
        targetThreadId = thread.id;
        threads = [thread, ...threads];
      }

      return {
        activeThreadId: state.activeThreadId ?? targetThreadId,
        threads: threads.map((thread) => {
          if (thread.id !== targetThreadId) return thread;

          return {
            ...thread,
            title:
              thread.messages.length === 0 && message.role === "user"
                ? message.content.slice(0, 54)
                : thread.title,
            categoryId: message.categoryId,
            updatedAt: new Date().toISOString(),
            messages: [...thread.messages, message]
          };
        })
      };
    }),
  renameActiveThread: (title) =>
    set((state) => ({
      threads: state.threads.map((thread) =>
        thread.id === state.activeThreadId ? { ...thread, title } : thread
      )
    })),
  setTypingThread: (typingThreadId) => set({ typingThreadId }),
  toggleSidebar: () =>
    set((state) => ({
      isSidebarCollapsed: !state.isSidebarCollapsed
    })),
  setMobileSidebarOpen: (isMobileSidebarOpen) => set({ isMobileSidebarOpen }),
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "dark" ? "light" : "dark"
    }))
}));
