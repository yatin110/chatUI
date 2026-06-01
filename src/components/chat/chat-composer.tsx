"use client";

import { useMutation } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { CornerDownLeft, Sparkles } from "lucide-react";
import { useRef, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useAutoResizeTextarea } from "@/hooks/use-auto-resize-textarea";
import { getCategory } from "@/lib/categories";
import { cn } from "@/lib/utils";
import { sendChatMessage } from "@/services/chatService";
import { useChatStore } from "@/store/chat-store";
import type { CategoryId, Message } from "@/types/chat";

const MAX_CHARS = 4000;

export function ChatComposer() {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const activeCategoryId = useChatStore((state) => state.activeCategoryId);
  const activeThreadId = useChatStore((state) => state.activeThreadId);
  const ensureThread = useChatStore((state) => state.ensureThread);
  const addMessage = useChatStore((state) => state.addMessage);
  const setTypingThread = useChatStore((state) => state.setTypingThread);
  const category = getCategory(activeCategoryId);
  const remaining = MAX_CHARS - value.length;

  useAutoResizeTextarea(textareaRef, value);

  const mutation = useMutation({
    mutationFn: async ({
      message,
      categoryId,
      targetThreadId
    }: {
      message: string;
      categoryId: CategoryId;
      targetThreadId: string;
    }) => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const threads = useChatStore.getState().threads;

      return sendChatMessage({
        message,
        categoryId,
        history: threads.find((thread) => thread.id === targetThreadId)?.messages ?? []
      });
    },
    onSuccess: (response, variables) => {
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response,
        createdAt: new Date().toISOString(),
        categoryId: variables.categoryId
      };

      addMessage(assistantMessage, variables.targetThreadId);
      setTypingThread(null);
    },
    onError: (_error, variables) => {
      addMessage(
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "I could not generate a mock response. Please try again.",
          createdAt: new Date().toISOString(),
          categoryId: variables.categoryId
        },
        variables.targetThreadId
      );
      setTypingThread(null);
    }
  });

  const canSend = value.trim().length > 0 && value.length <= MAX_CHARS && !mutation.isPending;

  function sendMessage() {
    const content = value.trim();
    if (!content || !canSend) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      createdAt: new Date().toISOString(),
      categoryId: activeCategoryId
    };
    const targetThreadId = activeThreadId ?? ensureThread(activeCategoryId);

    addMessage(userMessage, targetThreadId);
    setValue("");
    setTypingThread(targetThreadId);
    mutation.mutate({
      message: content,
      categoryId: activeCategoryId,
      targetThreadId
    });
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-3 pb-3 md:px-8 md:pb-5">
      <motion.div
        layout
        className="pointer-events-auto mx-auto max-w-4xl rounded-lg border border-border bg-background/72 p-2 shadow-2xl shadow-black/20 backdrop-blur-2xl"
      >
        <div className="mb-2 flex items-center justify-between gap-2 px-2 pt-1">
          <div className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-red-500" />
            <span className="truncate">{category.label}</span>
          </div>
          <div
            className={cn(
              "text-xs tabular-nums text-muted-foreground",
              remaining < 200 && "text-amber-300",
              remaining < 0 && "text-destructive"
            )}
          >
            {value.length}/{MAX_CHARS}
          </div>
        </div>
        <div className="flex items-end gap-2">
          <Textarea
            ref={textareaRef}
            value={value}
            maxLength={MAX_CHARS + 1}
            placeholder="Ask anything..."
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                sendMessage();
              }
            }}
            className="max-h-44 min-h-12 border-0 bg-transparent text-base shadow-none focus-visible:ring-0"
          />
          <Button
            variant="gradient"
            size="icon"
            onClick={sendMessage}
            disabled={!canSend}
            aria-label="Send message"
            title="Send message"
            className="mb-1 shrink-0"
          >
            <CornerDownLeft className="h-4.5 w-4.5" />
          </Button>
        </div>
        <AnimatePresence>
          {mutation.isPending ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden px-2"
            >
              <div className="pt-2 text-xs text-muted-foreground">Assistant is drafting...</div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
