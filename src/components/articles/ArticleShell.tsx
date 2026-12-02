"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUp, BookOpen, Home } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

interface ArticleShellProps {
  children: React.ReactNode;
  mode: "list" | "reader";
  progressBarClass?: string;
  ambientGlowClass?: string;
}

export function ArticleShell({
  children,
  mode,
  progressBarClass = "bg-gradient-to-r from-lamp via-amber-300 to-yellow-200",
  ambientGlowClass = "from-lamp/15 via-amber-500/5 to-transparent",
}: ArticleShellProps) {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setShowTop(scrollTop > 420);

      if (mode !== "reader") return;

      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mode]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const firstName = siteConfig.name.split(" ")[0];
  const shellMaxWidth = mode === "list" ? "max-w-7xl" : "max-w-4xl";

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-bg text-ink selection:bg-lamp/25 selection:text-ink">
      {/* Ambient Background Layers (Non-distracting & GPU-friendly) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {/* 1. Subtle Architectural Grid with Radial Edge Fade */}
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, #000 35%, transparent 100%)",
          }}
        />

        {/* 2. Top Horizon Spotlight Glow */}
        <div
          className={`absolute -top-32 left-1/2 h-[420px] w-[min(92vw,960px)] -translate-x-1/2 rounded-full bg-gradient-to-b ${ambientGlowClass} blur-3xl`}
        />

        {/* 3. Soft Secondary Side Depth Orbs */}
        <div className="absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-lamp/[0.04] blur-[110px]" />
        <div className="absolute -right-40 top-2/3 h-96 w-96 rounded-full bg-sky-500/[0.04] blur-[120px]" />
      </div>

      {/* Minimal Sticky Editorial Top Bar */}
      <header className="sticky top-0 z-40 border-b border-border/50 bg-bg/75 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/65">
        {mode === "reader" && (
          <div className="h-[2.5px] w-full bg-surface/50">
            <div
              className={`h-full transition-[width] duration-150 ease-out ${progressBarClass}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        <Container
          className={`flex h-14 sm:h-16 ${shellMaxWidth} items-center justify-between gap-4`}
        >
          {/* Left Navigation Pill */}
          <Link
            href={mode === "list" ? "/" : "/articles"}
            className="group inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/55 px-3.5 py-1.5 font-mono text-xs text-muted shadow-sm transition-all duration-200 hover:border-lamp/50 hover:bg-surface hover:text-ink"
          >
            <ArrowLeft
              size={13}
              className="text-muted transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-lamp"
            />
            <span>{mode === "list" ? "Back to Home" : "All Articles"}</span>
          </Link>

          {/* Right Brand & Reader Progress Pill */}
          <div className="flex items-center gap-3 sm:gap-4">
            {mode === "reader" && progress > 2 && (
              <span className="hidden items-center gap-1.5 rounded-full border border-border/50 bg-surface/50 px-2.5 py-1 font-mono text-[11px] tabular-nums text-muted sm:inline-flex">
                <BookOpen size={11} className="text-lamp" />
                <span>{Math.round(progress)}%</span>
              </span>
            )}

            <Link
              href="/"
              className="group inline-flex items-center gap-0.5 font-display text-base font-extrabold tracking-tight text-ink transition hover:opacity-90 sm:text-lg"
              aria-label="Back to home"
            >
              <span className="text-lamp transition-transform duration-200 group-hover:-translate-x-0.5">
                &lt;
              </span>
              <span>{firstName}</span>
              <span className="text-lamp transition-transform duration-200 group-hover:translate-x-0.5">
                /&gt;
              </span>
            </Link>
          </div>
        </Container>

        {/* Subtle Top-Edge Light Shimmer */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-lamp/25 to-transparent"
        />
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 pb-24 pt-8 sm:pt-12">{children}</main>

      {/* Responsive Floating Back-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className={`fixed bottom-5 right-5 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-surface/85 text-muted shadow-lg shadow-black/40 backdrop-blur-md transition-all duration-300 hover:border-lamp/60 hover:bg-surface hover:text-lamp sm:bottom-7 sm:right-7 sm:h-11 sm:w-11 ${
          showTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp size={16} />
      </button>

      {/* Minimal Editorial Footer */}
      <footer className="relative z-10 border-t border-border/50 bg-surface/25 py-8 backdrop-blur-sm sm:py-10">
        <Container
          className={`flex ${shellMaxWidth} flex-col items-center justify-between gap-4 font-mono text-xs text-muted sm:flex-row`}
        >
          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 transition hover:bg-surface/70 hover:text-lamp"
            >
              <Home size={12} />
              <span>Portfolio</span>
            </Link>

            {mode === "reader" && (
              <>
                <span className="text-border/80">/</span>
                <Link
                  href="/articles"
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 transition hover:bg-surface/70 hover:text-lamp"
                >
                  <BookOpen size={12} />
                  <span>All Articles</span>
                </Link>
              </>
            )}
          </div>

          <p className="text-center text-[11px] text-muted/80 sm:text-right sm:text-xs">
            © {new Date().getFullYear()} {siteConfig.name} · Engineering Notes
          </p>
        </Container>
      </footer>
    </div>
  );
}