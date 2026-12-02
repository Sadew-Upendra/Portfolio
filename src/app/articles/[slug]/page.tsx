import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bookmark,
  Calendar,
  Clock,
  ExternalLink,
  Lightbulb,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CodeBlock } from "@/components/articles/CodeBlock";
import { ArticleShell } from "@/components/articles/ArticleShell";
import { articles, getArticleBySlug } from "@/data/articles";
import { categoryThemes } from "@/lib/articleTheme";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: `${article.title} | Sadew Upendra`,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const theme = categoryThemes[article.category];
  const currentIndex = articles.findIndex((a) => a.slug === slug);
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const nextArticle =
    currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;

  return (
    <ArticleShell 
      mode="reader" 
      progressBarClass={theme.progressBar} 
      ambientGlowClass={theme.glow}
    >

      {/* Category-Tinted Ambient Top Glow */}
      {/* 
      <div
        className={`pointer-events-none fixed inset-x-0 top-14 -z-10 mx-auto h-80 max-w-4xl bg-gradient-to-b ${theme.glow} blur-3xl`}
      /> 
      */}

      <Container className="max-w-3xl">
        {/* Article Header */}
        <header className="border-b border-border/60 pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 ${theme.badge}`}
            >
              <BookOpen size={12} />
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar size={12} />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock size={12} className={theme.accentText} />
              {article.readingTime}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            {article.subtitle}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-border/60 bg-surface/70 px-2.5 py-1 font-mono text-[11px] text-muted"
              >
                #{tag}
              </span>
            ))}
          </div>
        </header>

        {/* 16:9 Cover Image (when added) */}
        {article.coverImage && (
          <div className="mt-8 aspect-video w-full overflow-hidden rounded-2xl border border-border/70 bg-surface">
            <img
              src={article.coverImage}
              alt={article.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        {/* Editorial Content Blocks */}
        <article className="mt-10 space-y-5 text-[15.5px] leading-7 text-ink/90">
          {article.blocks.map((block, index) => {
            switch (block.type) {
              case "heading":
                return block.level === 2 ? (
                  <h2
                    key={index}
                    className="pt-6 font-display text-2xl font-bold tracking-tight text-ink"
                  >
                    {block.text}
                  </h2>
                ) : (
                  <h3
                    key={index}
                    className="pt-3 font-display text-lg font-bold text-ink"
                  >
                    {block.text}
                  </h3>
                );

              case "paragraph":
                return (
                  <p key={index} className="leading-relaxed text-muted/95">
                    {block.text}
                  </p>
                );

              case "list":
                return block.ordered ? (
                  <ol
                    key={index}
                    className="my-4 list-decimal space-y-2 pl-6 text-muted/95 marker:font-mono marker:text-lamp"
                  >
                    {block.items.map((item, i) => (
                      <li key={i} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul key={index} className="my-4 space-y-2.5 pl-1">
                    {block.items.map((item, i) => (
                      <li
                        key={i}
                        className="relative pl-5 leading-relaxed text-muted/95 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-lamp"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                );

              case "code":
                return (
                  <CodeBlock
                    key={index}
                    code={block.code}
                    language={block.language}
                    filename={block.filename}
                  />
                );

              case "callout":
                return (
                  <div
                    key={index}
                    className={`my-6 rounded-2xl border p-5 ${theme.calloutBorder}`}
                  >
                    {block.title && (
                      <p
                        className={`mb-1.5 flex items-center gap-2 font-display text-sm font-bold ${theme.accentText}`}
                      >
                        <Lightbulb size={15} />
                        <span>{block.title}</span>
                      </p>
                    )}
                    <p className="text-sm leading-relaxed text-ink/90">{block.text}</p>
                  </div>
                );

              case "table":
                return (
                  <div
                    key={index}
                    className="my-6 overflow-x-auto rounded-2xl border border-border/70 bg-surface/50"
                  >
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-border/70 bg-bg/70 font-mono text-xs text-lamp">
                          {block.headers.map((header, hIdx) => (
                            <th key={hIdx} className="px-4 py-3 font-semibold">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/50 text-muted/95">
                        {block.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="transition-colors hover:bg-surface/80"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 leading-relaxed ${
                                  cIdx === 0 ? "font-medium text-ink" : ""
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );

              case "image":
                return (
                  <figure
                    key={index}
                    className="my-7 overflow-hidden rounded-2xl border border-border/70 bg-surface/60"
                  >
                    <img src={block.src} alt={block.alt} className="w-full object-cover" />
                    {block.caption && (
                      <figcaption className="border-t border-border/50 px-4 py-2.5 text-center font-mono text-xs text-muted">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
            }
          })}
        </article>

        {/* References & Official Resources */}
        {article.references && article.references.length > 0 && (
          <section className="mt-14 border-t border-border/60 pt-8">
            <h2 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-lamp">
              <Bookmark size={14} />
              <span>References &amp; Official Resources</span>
            </h2>

            <ul className="space-y-2.5">
              {article.references.map((ref, idx) => (
                <li key={idx}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-border/60 bg-surface/45 px-4 py-3 transition hover:border-lamp/50 hover:bg-surface/80"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-ink transition-colors group-hover:text-lamp">
                        {ref.title}
                      </p>
                      {ref.source && (
                        <p className="mt-0.5 font-mono text-[11px] text-muted">
                          {ref.source}
                        </p>
                      )}
                    </div>
                    <ExternalLink
                      size={14}
                      className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lamp"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Previous / Next Navigation */}
        {(prevArticle || nextArticle) && (
          <nav className="mt-16 grid gap-4 border-t border-border/60 pt-8 sm:grid-cols-2">
            {prevArticle ? (
              <Link
                href={`/articles/${prevArticle.slug}`}
                className="group rounded-2xl border border-border/70 bg-surface/50 p-4 transition hover:border-lamp/50"
              >
                <p className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
                  <ArrowLeft size={12} /> Previous
                </p>
                <p className="mt-1 line-clamp-1 font-display text-sm font-bold text-ink group-hover:text-lamp">
                  {prevArticle.title}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextArticle && (
              <Link
                href={`/articles/${nextArticle.slug}`}
                className="group rounded-2xl border border-border/70 bg-surface/50 p-4 text-right transition hover:border-lamp/50"
              >
                <p className="flex items-center justify-end gap-1.5 font-mono text-[11px] text-muted">
                  Next <ArrowRight size={12} />
                </p>
                <p className="mt-1 line-clamp-1 font-display text-sm font-bold text-ink group-hover:text-lamp">
                  {nextArticle.title}
                </p>
              </Link>
            )}
          </nav>
        )}
      </Container>
    </ArticleShell>
  );
}