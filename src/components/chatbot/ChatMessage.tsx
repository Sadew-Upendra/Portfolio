"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function ChatMessage({
  role,
  text,
  animate = false,
}: {
  role: "bot" | "user";
  text: string;
  animate?: boolean;
}) {
  const [visibleText, setVisibleText] = useState(animate ? "" : text);

  useEffect(() => {
    if (!animate) {
      setVisibleText(text);
      return;
    }

    setVisibleText("");
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setVisibleText(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, 14);
    return () => clearInterval(interval);
  }, [animate, text]);

  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "flex items-end gap-2",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      {/* Mini Assistant Badge for Bot Messages */}
      {!isUser && (
        <div
          aria-hidden="true"
          className="mb-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg border border-amber-400/25 bg-gradient-to-br from-amber-400/15 to-orange-500/10 text-amber-300"
        >
          <Sparkles size={12} strokeWidth={2.2} />
        </div>
      )}

      <div
        className={cn(
          "max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed",
          isUser
            ? "rounded-br-sm bg-lamp font-medium text-[#1A1206]"
            : "rounded-bl-sm border border-border bg-bg text-muted"
        )}
      >
        <span className="whitespace-pre-line">{visibleText}</span>
      </div>
    </motion.div>
  );
}