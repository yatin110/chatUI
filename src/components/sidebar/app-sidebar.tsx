"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { categories, getCategory } from "@/lib/categories";
import { cn } from "@/lib/utils";
import { useChatStore } from "@/store/chat-store";
import { Button } from "@/components/ui/button";

export function AppSidebar() {
  const collapsed = useChatStore((state) => state.isSidebarCollapsed);
  const mobileOpen = useChatStore((state) => state.isMobileSidebarOpen);
  const setMobileSidebarOpen = useChatStore((state) => state.setMobileSidebarOpen);

  return (
    <>
      <motion.aside
        animate={{ width: collapsed ? 88 : 320 }}
        transition={{ type: "spring", stiffness: 280, damping: 32 }}
        className="hidden h-dvh shrink-0 border-r border-border/80 bg-white/78 p-3 backdrop-blur-2xl dark:bg-background/70 md:block"
      >
        <SidebarContent collapsed={collapsed} />
      </motion.aside>
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="fixed inset-0 z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              aria-label="Close sidebar"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -340 }}
              animate={{ x: 0 }}
              exit={{ x: -340 }}
              transition={{ type: "spring", stiffness: 290, damping: 31 }}
              className="relative h-full w-[min(88vw,340px)] border-r border-border bg-white/95 p-3 shadow-2xl backdrop-blur-2xl dark:bg-background/95"
            >
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-3 top-3"
                onClick={() => setMobileSidebarOpen(false)}
                aria-label="Close sidebar"
              >
                <X className="h-5 w-5" />
              </Button>
              <SidebarContent collapsed={false} />
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function SidebarContent({ collapsed }: { collapsed: boolean }) {
  const activeCategoryId = useChatStore((state) => state.activeCategoryId);
  const threads = useChatStore((state) => state.threads);
  const activeThreadId = useChatStore((state) => state.activeThreadId);
  const setCategory = useChatStore((state) => state.setCategory);
  const setActiveThread = useChatStore((state) => state.setActiveThread);

  return (
    <div className="flex h-full flex-col gap-4">
      <div className={cn("flex items-center gap-3 px-2 pt-1", collapsed && "justify-center px-0")}>
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-sm border border-black/10 bg-white text-black shadow-sm dark:border-white/10">
          <span className="text-lg font-black text-red-600">Co</span>
        </div>
        {!collapsed ? (
          <div className="min-w-0">
            <div className="text-sm font-bold tracking-wide text-red-500">Company</div>
          </div>
        ) : null}
      </div>
      <div className="space-y-2">
        {!collapsed ? (
          <div className="px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Categories
          </div>
        ) : null}
        <div className="space-y-1.5">
          {categories.map((category) => {
            const Icon = category.icon;
            const active = activeCategoryId === category.id;

            return (
              <motion.button
                key={category.id}
                whileHover={{ x: collapsed ? 0 : 3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCategory(category.id)}
                className={cn(
                  "group flex w-full items-center gap-3 rounded-md border px-3 py-3 text-left transition-all",
                  active
                    ? "border-red-500/40 bg-red-600/10 shadow-sm"
                    : "border-transparent hover:border-border hover:bg-white/5",
                  collapsed && "justify-center px-0"
                )}
                title={category.label}
              >
                <span
                  className={cn(
                    "grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-gradient-to-br text-white",
                    category.gradient
                  )}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
                {!collapsed ? (
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{category.label}</span>
                    <span className="line-clamp-2 text-xs text-muted-foreground">
                      {category.description}
                    </span>
                  </span>
                ) : null}
              </motion.button>
            );
          })}
        </div>
      </div>
      <div className="min-h-0 flex-1 space-y-2">
        {!collapsed ? (
          <div className="flex items-center justify-between px-2">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Recent Chats
            </div>
            <Search className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
        ) : null}
        <div className="min-h-0 space-y-1 overflow-y-auto pr-1">
          {threads.map((thread) => {
            const category = getCategory(thread.categoryId);
            const Icon = category.icon;

            return (
              <button
                key={thread.id}
                onClick={() => setActiveThread(thread.id)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors hover:bg-white/5",
                  activeThreadId === thread.id && "bg-white/10",
                  collapsed && "justify-center px-0"
                )}
                title={thread.title}
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                {!collapsed ? (
                  <span className="min-w-0">
                    <span className="block truncate">{thread.title}</span>
                    <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                      {category.label}
                    </span>
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
