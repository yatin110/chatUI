"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Command, MessageSquarePlus, Search } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { categories, getCategory } from "@/lib/categories";
import { cn } from "@/lib/utils";
import { useChatStore } from "@/store/chat-store";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const startNewChat = useChatStore((state) => state.startNewChat);
  const setCategory = useChatStore((state) => state.setCategory);
  const setActiveThread = useChatStore((state) => state.setActiveThread);
  const threads = useChatStore((state) => state.threads);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredThreads = useMemo(() => {
    if (!query.trim()) return threads.slice(0, 5);
    return threads.filter((thread) => thread.title.toLowerCase().includes(query.toLowerCase()));
  }, [query, threads]);

  function closeAfter(action: () => void) {
    action();
    setOpen(false);
    setQuery("");
  }

  return (
    <>
      <Button
        variant="glass"
        size="icon"
        onClick={() => setOpen(true)}
        className="hidden sm:inline-flex"
        aria-label="Open command palette"
        title="Open command palette"
      >
        <Command className="h-4 w-4" />
      </Button>
      <Button
        variant="glass"
        size="icon"
        onClick={() => setOpen(true)}
        className="sm:hidden"
        aria-label="Open command palette"
      >
        <Search className="h-4 w-4" />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="overflow-hidden">
          <DialogTitle className="sr-only">Command palette</DialogTitle>
          <DialogDescription className="sr-only">
            Search recent chats, start a new chat, or switch Company Investment Bank workspaces.
          </DialogDescription>
          <div className="border-b border-border p-4">
            <div className="flex items-center gap-3 rounded-lg border border-border bg-white/5 px-3 py-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search actions, categories, and chats..."
                className="h-9 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
          </div>
          <div className="max-h-[58vh] overflow-y-auto p-3">
            <CommandGroup title="Actions">
              <CommandRow
                icon={<MessageSquarePlus className="h-4 w-4" />}
                title="Start new chat"
                subtitle="Open a fresh assistant thread"
                onSelect={() => closeAfter(() => startNewChat())}
              />
            </CommandGroup>
            <CommandGroup title="Switch Category">
              {categories.map((category) => {
                const Icon = category.icon;

                return (
                  <CommandRow
                    key={category.id}
                    icon={<Icon className="h-4 w-4" />}
                    title={category.label}
                    subtitle={category.welcome}
                    onSelect={() => closeAfter(() => setCategory(category.id))}
                  />
                );
              })}
            </CommandGroup>
            <CommandGroup title="Chat History">
              <AnimatePresence initial={false}>
                {filteredThreads.map((thread) => {
                  const category = getCategory(thread.categoryId);
                  const Icon = category.icon;

                  return (
                    <motion.div
                      key={thread.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                    >
                      <CommandRow
                        icon={<Icon className="h-4 w-4" />}
                        title={thread.title}
                        subtitle={category.label}
                        onSelect={() => closeAfter(() => setActiveThread(thread.id))}
                      />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </CommandGroup>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function CommandGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-4 last:mb-0">
      <div className="mb-1 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        {title}
      </div>
      <div className="space-y-1">{children}</div>
    </section>
  );
}

function CommandRow({
  icon,
  title,
  subtitle,
  onSelect
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
        "hover:bg-white/[0.08] focus:bg-white/[0.08] focus:outline-none"
      )}
    >
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-white/10 bg-white/5">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium">{title}</span>
        <span className="block truncate text-xs text-muted-foreground">{subtitle}</span>
      </span>
    </button>
  );
}
