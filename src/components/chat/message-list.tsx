"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bot, UserRound } from "lucide-react";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ChatThread, Message } from "@/types/chat";
import { cn } from "@/lib/utils";
import { useChatStore } from "@/store/chat-store";
import { TypingIndicator } from "@/components/chat/typing-indicator";

export function MessageList({ thread }: { thread?: ChatThread }) {
  const typingThreadId = useChatStore((state) => state.typingThreadId);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [animatedMessageIds] = useState(() => new Set<string>());
  const messages = thread?.messages ?? [];
  const isTyping = Boolean(thread?.id && typingThreadId === thread.id);
  const markMessageRevealed = useCallback((messageId: string) => {
    animatedMessageIds.add(messageId);
  }, [animatedMessageIds]);
  const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
    bottomRef.current?.scrollIntoView({ behavior, block: "end" });
  }, []);
  const scrollToBottomNow = useCallback(() => scrollToBottom("auto"), [scrollToBottom]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => scrollToBottom());

    return () => cancelAnimationFrame(frame);
  }, [isTyping, messages.length, scrollToBottom]);

  return (
    <div className="h-full overflow-y-auto px-4 pb-36 pt-6 md:px-8">
      <div className="mx-auto max-w-4xl space-y-5">
        <AnimatePresence initial={false}>
          {messages.map((message, index) => {
            const isLatestAssistant =
              message.role === "assistant" && index === messages.length - 1;
            const shouldReveal = isLatestAssistant && !animatedMessageIds.has(message.id);

            return (
              <MessageRow
                key={message.id}
                message={message}
                reveal={shouldReveal}
                onRevealComplete={markMessageRevealed}
                onRevealProgress={scrollToBottomNow}
              />
            );
          })}
        </AnimatePresence>
        <AnimatePresence>{isTyping ? <TypingIndicator /> : null}</AnimatePresence>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

const MessageRow = memo(function MessageRow({
  message,
  reveal,
  onRevealComplete,
  onRevealProgress
}: {
  message: Message;
  reveal: boolean;
  onRevealComplete: (messageId: string) => void;
  onRevealProgress: () => void;
}) {
  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 18, scale: 0.985, filter: "blur(5px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ type: "spring", stiffness: 360, damping: 34, mass: 0.7 }}
      className={cn("flex gap-3", message.role === "user" && "justify-end")}
    >
      {message.role === "assistant" ? (
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-red-700 to-red-500 text-white shadow-lg shadow-red-950/20">
          <Bot className="h-4.5 w-4.5" />
        </div>
      ) : null}
      <motion.div
        layout
        className={cn(
          "max-w-[86%] rounded-lg px-4 py-3 text-sm leading-6 md:max-w-[76%]",
          message.role === "user"
            ? "bg-gradient-to-r from-red-700 via-red-600 to-red-500 text-white shadow-lg shadow-red-950/25"
            : "glass-panel assistant-response text-foreground"
        )}
      >
        {message.role === "assistant" ? (
          <AssistantMarkdown
            content={message.content}
            reveal={reveal}
            onRevealComplete={() => onRevealComplete(message.id)}
            onRevealProgress={onRevealProgress}
          />
        ) : (
          <p className="whitespace-pre-wrap">{message.content}</p>
        )}
      </motion.div>
      {message.role === "user" ? (
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.08]">
          <UserRound className="h-4.5 w-4.5" />
        </div>
      ) : null}
    </motion.div>
  );
});

function AssistantMarkdown({
  content,
  reveal,
  onRevealComplete,
  onRevealProgress
}: {
  content: string;
  reveal: boolean;
  onRevealComplete: () => void;
  onRevealProgress: () => void;
}) {
  const [visibleContent, setVisibleContent] = useState(reveal ? "" : content);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!reveal || reduceMotion) {
      onRevealComplete();
      return;
    }

    let index = 0;
    const chunkSize = Math.max(2, Math.ceil(content.length / 44));
    const interval = window.setInterval(() => {
      index = Math.min(content.length, index + chunkSize);
      setVisibleContent(content.slice(0, index));
      requestAnimationFrame(onRevealProgress);

      if (index >= content.length) {
        window.clearInterval(interval);
        onRevealComplete();
      }
    }, 18);

    return () => window.clearInterval(interval);
  }, [content, onRevealComplete, onRevealProgress, reduceMotion, reveal]);

  return (
    <div className="markdown-body">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {!reveal || reduceMotion ? content : visibleContent}
      </ReactMarkdown>
    </div>
  );
}
