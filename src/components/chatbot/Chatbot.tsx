"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Send, RotateCcw } from "lucide-react";
import { ChatMessage } from "./ChatMessage";
import { CHATBOT_QA } from "@/data/chatbotQA";

interface Message {
  role: "bot" | "user";
  text: string;
  animate?: boolean;
}

interface ConversationMessage {
  role: "user" | "assistant";
  text: string;
}

const INITIAL_MESSAGE: Message = {
  role: "bot",
  text: "Hi! I'm Sadew's portfolio assistant. Ask me anything about his projects, skills, or experience.",
};

function AssistantMascot({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mascotBg" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="55%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id="visorDark" x1="18" y1="24" x2="46" y2="41" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F1117" />
          <stop offset="100%" stopColor="#1B1E28" />
        </linearGradient>
      </defs>

      <rect x="4" y="4" width="56" height="56" rx="18" fill="url(#mascotBg)" />
      <path d="M32 11.5V16.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="32" cy="10.5" r="2.6" fill="#FEF08A" />
      <rect x="14.5" y="16.5" width="35" height="31" rx="13" fill="#FFFFFF" />
      <rect x="19" y="23" width="26" height="17" rx="8" fill="url(#visorDark)" />
      <circle cx="26.5" cy="31" r="2.6" fill="#FBBF24" />
      <circle cx="37.5" cy="31" r="2.6" fill="#FBBF24" />
      <circle cx="25.7" cy="30.2" r="0.85" fill="#FFFFFF" />
      <circle cx="36.7" cy="30.2" r="0.85" fill="#FFFFFF" />
      <path
        d="M29 35.5C30.5 36.8 33.5 36.8 35 35.5"
        stroke="#FBBF24"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const handleReset = () => {
    if (isLoading) return;
    setMessages([INITIAL_MESSAGE]);
    setInput("");
  };

  const handleSend = async (question = input) => {
    const trimmed = question.trim();
    if (!trimmed || isLoading) return;

    const conversation: ConversationMessage[] = [
      ...messages.slice(1).slice(-10).map((message) => ({
        role: message.role === "bot" ? ("assistant" as const) : ("user" as const),
        text: message.text,
      })),
      { role: "user", text: trimmed },
    ];

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation }),
      });
      const data: { reply?: string; error?: string } = await response.json();

      if (!response.ok || !data.reply) {
        throw new Error(data.error ?? "The assistant couldn't respond. Please try again.");
      }

      const reply = data.reply;
      setMessages((prev) => [...prev, { role: "bot", text: reply, animate: true }]);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setMessages((prev) => [...prev, { role: "bot", text: message, animate: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div ref={containerRef} className="fixed bottom-6 left-6 z-40">
      {/* Launcher Button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.12] bg-surface/95 shadow-[0_14px_32px_-8px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-colors duration-200 hover:border-lamp/50"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="text-ink"
            >
              <X size={21} />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              <AssistantMascot className="h-9 w-9" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 14 }}
            transition={{ type: "spring", stiffness: 280, damping: 25 }}
            className="absolute bottom-[4.5rem] left-0 flex h-[29.5rem] max-h-[75vh] w-[22.5rem] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border bg-gradient-to-r from-amber-500/[0.1] via-orange-500/[0.06] to-transparent px-4 py-3">
              <div className="flex items-center gap-2.5">
                <AssistantMascot className="h-8 w-8 flex-shrink-0" />
                <div>
                  <p className="font-display text-sm font-bold text-ink">
                    Sadew&apos;s Assistant
                  </p>
                  <p className="text-[11px] text-muted">
                    Portfolio Assistant
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 1 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={isLoading}
                    title="Reset conversation"
                    aria-label="Reset conversation"
                    className="rounded-lg p-1.5 text-muted transition-colors duration-200 hover:bg-white/[0.06] hover:text-ink disabled:opacity-40"
                  >
                    <RotateCcw size={14} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="rounded-lg p-1.5 text-muted transition-colors duration-200 hover:bg-white/[0.06] hover:text-ink"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {messages.map((m, i) => (
                <ChatMessage key={i} role={m.role} text={m.text} animate={m.animate} />
              ))}
              {isLoading && (
                <div
                  role="status"
                  className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-border bg-bg px-3.5 py-2.5"
                >
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-amber-400 [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-orange-400 [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-pink-400" />
                </div>
              )}
            </div>

            {/* Single-Line Suggestion Strip */}
            <div className="border-t border-border/80 bg-bg/30 px-3.5 py-2.5">
              <div className="flex items-center gap-2 overflow-x-auto py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {CHATBOT_QA.map((qa) => (
                  <button
                    key={qa.question}
                    onClick={() => handleSend(qa.question)}
                    disabled={isLoading}
                    className="shrink-0 whitespace-nowrap rounded-full border border-border bg-surface/80 px-3.5 py-1.5 text-[11px] text-muted transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.04] hover:text-ink disabled:pointer-events-none disabled:opacity-40"
                  >
                    {qa.question}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 border-t border-border p-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                placeholder="Ask about projects or skills..."
                className="flex-1 rounded-full border border-border bg-bg px-4 py-2 text-xs text-ink outline-none transition-colors duration-200 focus:border-lamp"
              />
              <button
                onClick={() => handleSend()}
                disabled={isLoading || !input.trim()}
                aria-label="Send"
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-orange-400 text-[#1A1206] transition-all duration-200 hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send size={15} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}