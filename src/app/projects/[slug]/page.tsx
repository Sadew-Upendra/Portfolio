import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Layers,
  AlertCircle,
  Lightbulb,
  Cpu,
  CheckCircle2,
} from "lucide-react";
import { projects } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { FaGithub as Github } from "react-icons/fa";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  const url = `${siteConfig.siteUrl}/projects/${project.slug}`;

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      title: project.title,
      description: project.summary,
      url,
      images: project.image
        ? [{ url: project.image, width: 1200, height: 630 }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: project.image ? [project.image] : undefined,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const displayTech =
    (project.details as { fullTech?: string[] } | undefined)?.fullTech ??
    project.tech;

  const repoButtonClass =
    "group inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/50 px-4 py-2.5 font-mono text-xs font-medium text-ink/90 shadow-[inset_1px_1px_1px_rgba(255,255,255,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-border hover:bg-surface/80 hover:text-ink hover:shadow-[-3px_-3px_10px_rgba(255,255,255,0.03),3px_3px_12px_rgba(0,0,0,0.75),inset_1px_1px_1px_rgba(255,255,255,0.07)] active:translate-y-0 active:shadow-[inset_2px_2px_6px_rgba(0,0,0,0.7)]";

  return (
    <main className="relative min-h-screen overflow-hidden bg-bg py-16 text-ink md:py-24">
      {/* Subtle Top Ambient Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[360px] w-[600px] -translate-x-1/2 rounded-full bg-lamp/5 blur-[120px]" />

      <Container className="max-w-3xl">
        {/* Minimal Text Back Link */}
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 font-mono text-xs text-muted/80 transition-colors duration-200 hover:text-ink"
        >
          <ArrowLeft
            size={14}
            className="text-muted transition-all duration-200 group-hover:-translate-x-0.5 group-hover:text-lamp"
          />
          <span>Back to Projects</span>
        </Link>

        {/* Minimal Editorial Header */}
        <header className="mt-10">
          {project.subtitle && (
            <p className="font-mono text-xs uppercase tracking-widest text-lamp">
              {project.subtitle}
            </p>
          )}

          <h1 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl md:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-muted/90 md:text-lg">
            {project.summary}
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.live && (
              <a
                href={project.live.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 font-mono text-xs font-bold text-bg shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink/90"
              >
                Live Demo <ArrowUpRight size={14} />
              </a>
            )}

            {project.repo?.type === "single" && (
              <a
                href={project.repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className={repoButtonClass}
              >
                <Github
                  size={14}
                  className="text-muted transition-colors duration-200 group-hover:text-ink"
                />
                <span>Source Code</span>
              </a>
            )}

            {project.repo?.type === "split" && (
              <>
                <a
                  href={project.repo.frontend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={repoButtonClass}
                >
                  <Github
                    size={14}
                    className="text-muted transition-colors duration-200 group-hover:text-ink"
                  />
                  <span>Frontend</span>
                </a>
                <a
                  href={project.repo.backend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={repoButtonClass}
                >
                  <Github
                    size={14}
                    className="text-muted transition-colors duration-200 group-hover:text-ink"
                  />
                  <span>Backend</span>
                </a>
              </>
            )}
          </div>

          {/* Clean Tech Stack Pills */}
          <div className="mt-7 flex flex-wrap gap-2">
            {displayTech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-border/60 bg-surface/40 px-3 py-1 font-mono text-xs text-ink/85"
              >
                {t}
              </span>
            ))}
          </div>
        </header>

        {/* Project Preview Banner */}
        {project.image && (
          <div className="mt-10 overflow-hidden rounded-2xl border border-border/50 bg-surface/20 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
            <img
              src={project.image}
              alt={project.title}
              className="max-h-[440px] w-full object-cover"
            />
          </div>
        )}

        {/* Hybrid Minimal Editorial Case Study */}
        {project.details ? (
          <div className="mt-14 divide-y divide-border/40 border-t border-border/40">
            {/* Overview */}
            <section className="py-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
                <Layers size={15} className="text-lamp/85" />
                <h2>Overview</h2>
              </div>
              <p className="mt-3.5 text-[15px] leading-[1.8] text-ink/90 md:text-base">
                {project.details.overview}
              </p>
            </section>

            {/* Problem & Approach 2-Column Split */}
            <section className="grid gap-8 py-8 md:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
                  <AlertCircle size={15} className="text-lamp/85" />
                  <h2>The Problem</h2>
                </div>
                <p className="mt-3.5 text-[15px] leading-[1.75] text-ink/85">
                  {project.details.problem}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
                  <Lightbulb size={15} className="text-lamp/85" />
                  <h2>Approach</h2>
                </div>
                <p className="mt-3.5 text-[15px] leading-[1.75] text-ink/85">
                  {project.details.approach}
                </p>
              </div>
            </section>

            {/* Highlighted Architecture Section */}
            {project.details.architecture && (
              <section className="py-8">
                <div className="rounded-2xl border border-lamp/25 bg-gradient-to-br from-surface/50 to-bg p-6 md:p-7">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-lamp">
                    <Cpu size={15} />
                    <h2>System Architecture</h2>
                  </div>
                  <p className="mt-3.5 text-[15px] leading-[1.8] text-ink/90 md:text-base">
                    {project.details.architecture}
                  </p>
                </div>
              </section>
            )}

            {/* Engineering Challenges */}
            <section className="py-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
                <CheckCircle2 size={15} className="text-lamp/85" />
                <h2>Key Engineering Challenges</h2>
              </div>
              <ul className="mt-5 space-y-3.5">
                {project.details.challenges.map((challenge, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3.5 rounded-xl border border-border/40 bg-surface/25 p-4 text-[15px] leading-relaxed text-ink/85"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lamp/15 font-mono text-xs font-bold text-lamp">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        ) : (
          <p className="mt-12 border-t border-border/40 pt-8 font-mono text-xs text-muted">
            Full case study coming soon.
          </p>
        )}
      </Container>
    </main>
  );
}
