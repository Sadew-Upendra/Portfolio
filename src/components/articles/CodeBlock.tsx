"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language: string;
  filename?: string;
}

export function CodeBlock({ code, language, filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border/80 bg-surface/90 shadow-[0_12px_30px_-15px_rgba(0,0,0,0.8)]">
      <div className="flex items-center justify-between border-b border-border/60 bg-bg/80 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-muted">
          <Terminal size={13} className="text-lamp" />
          <span>{filename || language}</span>
        </div>

        <button
          onClick={handleCopy}
          aria-label="Copy code"
          className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-surface px-2.5 py-1 font-mono text-[11px] text-muted transition hover:border-lamp/50 hover:text-lamp"
        >
          {copied ? (
            <>
              <Check size={12} className="text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-ink/95">
        <code>{code}</code>
      </pre>
    </div>
  );
}