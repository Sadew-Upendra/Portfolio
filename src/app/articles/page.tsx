"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ArticleShell } from "@/components/articles/ArticleShell";
import { articles, getAllCategories } from "@/data/articles";
import { categoryThemes } from "@/lib/articleTheme";

export default function ArticlesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const categories = ["All", ...getAllCategories()];

  const filtered =
    selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <ArticleShell mode="list">
      {/* Subtle Ambient Background Glow */}
      <div className="pointer-events-none fixed inset-x-0 top-14 -z-10 mx-auto h-72 max-w-5xl bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.12),rgba(56,189,248,0.06)_45%,transparent_75%)] blur-2xl" />

      <Container className="max-w-7xl">
        {/* Header */}
        <div className="mb-8 border-b border-border/50 pb-6">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.25em] text-lamp">
            WRITING &amp; TECHNICAL NOTES
          </p>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Articles
          </h1>
          <p className="mt-3 max-w-2xl text-xs leading-relaxed text-muted sm:text-sm">
            Deep dives into backend architecture, DevOps workflows, cloud-native systems, AI
            engineering, and reflections on building software.
          </p>
        </div>

        {/* Category Filter Pills */}
        {categories.length > 2 && (
          <div className="mb-7 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition ${
                    active
                      ? "border-lamp bg-lamp/15 text-lamp shadow-[0_0_20px_-6px_rgba(245,158,11,0.5)]"
                      : "border-border/70 bg-surface/50 text-muted hover:border-ink/30 hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* 4-Column Colorful Compact Grid */}
        {filtered.length === 0 ? (
          <p className="text-muted">No articles published yet — check back soon.</p>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((article, idx) => {
              const theme = categoryThemes[article.category];

              return (
                <motion.article
                  key={article.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="h-full"
                >
                  <Link
                    href={`/articles/${article.slug}`}
                    className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-surface/65 transition-all duration-300 hover:-translate-y-1 hover:bg-surface/95 ${theme.hoverBorder}`}
                  >
                    {/* Subtle Top Gradient Accent Line */}
                    <div
                      className={`h-[2px] w-full bg-gradient-to-r ${theme.glow} opacity-80 transition-opacity group-hover:opacity-100`}
                    />

                    {/* Compact 16:9 Thumbnail */}
                    <div className="relative aspect-video w-full overflow-hidden border-b border-border/50 bg-bg">
                      {article.coverImage ? (
                        <img
                          src={article.coverImage}
                          alt={article.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div
                          className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${theme.glow}`}
                        >
                          <BookOpen size={24} className={theme.accentText} />
                        </div>
                      )}

                      {/* Category Pill Overlay */}
                      <span
                        className={`absolute left-2.5 top-2.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium backdrop-blur-md ${theme.badge}`}
                      >
                        {article.category}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col p-4">
                      {/* Meta row */}
                      <div className="flex items-center justify-between font-mono text-[11px] text-muted">
                        <span>{article.date}</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={11} className={theme.accentText} />
                          {article.readingTime}
                        </span>
                      </div>

                      {/* Title */}
                      <div className="mt-2.5 flex items-start justify-between gap-2">
                        <h2 className="line-clamp-2 font-display text-base font-bold leading-snug text-ink transition-colors group-hover:text-lamp">
                          {article.title}
                        </h2>
                        <ArrowUpRight
                          size={15}
                          className="mt-0.5 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lamp"
                        />
                      </div>

                      {/* Compact Excerpt */}
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted/90">
                        {article.excerpt}
                      </p>

                      {/* Footer Tags */}
                      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                        {article.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-border/60 bg-bg/80 px-2 py-0.5 font-mono text-[10px] text-muted transition-colors group-hover:border-border group-hover:text-ink/80"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </div>
        )}
      </Container>
    </ArticleShell>
  );
}
