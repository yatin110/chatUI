"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, PanelLeftClose, PanelLeftOpen, Sparkles, Sun } from "lucide-react";
import { useEffect, useMemo } from "react";
import { ChatComposer } from "@/components/chat/chat-composer";
import { MessageList } from "@/components/chat/message-list";
import { WelcomeState } from "@/components/chat/welcome-state";
import { CommandPalette } from "@/components/layout/command-palette";
import { Button } from "@/components/ui/button";
import { getCategory } from "@/lib/categories";
import { useChatStore } from "@/store/chat-store";
import { AppSidebar } from "@/components/sidebar/app-sidebar";

export function ChatShell() {
  const activeThreadId = useChatStore((state) => state.activeThreadId);
  const activeCategoryId = useChatStore((state) => state.activeCategoryId);
  const threads = useChatStore((state) => state.threads);
  const isSidebarCollapsed = useChatStore((state) => state.isSidebarCollapsed);
  const toggleSidebar = useChatStore((state) => state.toggleSidebar);
  const setMobileSidebarOpen = useChatStore((state) => state.setMobileSidebarOpen);
  const theme = useChatStore((state) => state.theme);
  const toggleTheme = useChatStore((state) => state.toggleTheme);
  const activeThread = threads.find((thread) => thread.id === activeThreadId);
  const activeCategory = getCategory(activeCategoryId);
  const hasMessages = Boolean(activeThread?.messages.length);

  const title = useMemo(
    () => activeThread?.title ?? activeCategory.shortLabel,
    [activeCategory.shortLabel, activeThread?.title]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "b") {
        event.preventDefault();
        toggleSidebar();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleSidebar]);

  return (
    <div className="relative flex h-dvh w-full overflow-hidden">
      <AppSidebar />
      <main className="relative flex min-w-0 flex-1 flex-col">
        <header className="z-20 border-b border-border/80 bg-white/82 backdrop-blur-2xl dark:bg-background/72">
          <div className="flex min-h-16 items-center justify-between px-3 md:px-5">
            <div className="flex min-w-0 items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Open sidebar"
              >
                <Menu className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hidden md:inline-flex"
                onClick={toggleSidebar}
                aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {isSidebarCollapsed ? (
                  <PanelLeftOpen className="h-5 w-5" />
                ) : (
                  <PanelLeftClose className="h-5 w-5" />
                )}
              </Button>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold">{title}</div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Sparkles className="h-3.5 w-3.5 text-red-500" />
                  <span>{activeCategory.welcome}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <CommandPalette />
              <Button
                variant="glass"
                size="icon"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                title="Toggle theme"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </header>
        <section className="relative flex min-h-0 flex-1 flex-col">
          <AnimatePresence mode="wait">
            {hasMessages ? (
              <motion.div
                key="messages"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="min-h-0 flex-1"
              >
                <MessageList thread={activeThread} />
              </motion.div>
            ) : (
              <motion.div
                key={activeCategoryId}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="min-h-0 flex-1"
              >
                <WelcomeState />
              </motion.div>
            )}
          </AnimatePresence>
          <ChatComposer />
        </section>
      </main>
    </div>
  );
}
