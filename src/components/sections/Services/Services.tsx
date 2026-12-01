"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Cloud, Code2, BrainCircuit, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

const ease = [0.16, 1, 0.3, 1] as const;

const BOX_BG_IMAGE =
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1800&q=80";

const servicePillars = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    desc: "End-to-end web applications and scalable backend APIs built with Spring Boot, Next.js, and React.",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    desc: "Automated CI/CD pipelines, Docker & Kubernetes deployments, and production infrastructure.",
  },
  {
    icon: BrainCircuit,
    title: "AI & ML Solutions",
    desc: "Custom machine learning models, intelligent workflows, and AI-powered application integration.",
  },
];

export function Services() {
  return (
    <section
      id="services-preview"
      className="relative scroll-mt-20 border-t border-border/40 py-20 md:py-28"
    >
      <Container className="max-w-5xl">
        {/* Centered Spotlight Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.55, ease }}
          className="relative overflow-hidden rounded-3xl border border-border/70 bg-surface/60 p-8 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.9)] sm:p-11 md:p-14"
        >
          {/* Colorful Abstract Background Image + Dark Editorial Scrim */}
          <img
            src={BOX_BG_IMAGE}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 saturate-150"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg/70 via-bg/80 to-bg/95" />
          {/* Subtle Ambient Corner Glow */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-lamp/[0.06] blur-3xl" />

          {/* Box Content */}
          <div className="relative z-10">
            {/* Header Row */}
            <div className="flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-lamp">
                  What I Build
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl md:text-4xl">
                  Engineering Services
                </h2>
              </div>

              <Link
                href="/services"
                className="group inline-flex w-fit items-center gap-2 rounded-xl bg-ink px-5 py-2.5 font-mono text-xs font-semibold text-bg transition-all duration-200 hover:bg-ink/90"
              >
                <span>View Services</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>

            {/* Minimal Service Pillar Cards */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {servicePillars.map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06, ease }}
                  >
                    <Link
                      href="/services"
                      className="group flex h-full flex-col justify-between rounded-2xl border border-border/60 bg-surface/55 p-6 backdrop-blur-md transition-colors duration-200 hover:border-ink/25 hover:bg-surface/85"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-bg/80 text-lamp/85 transition-colors duration-200 group-hover:text-lamp">
                            <Icon size={18} />
                          </div>
                          <ArrowUpRight
                            size={15}
                            className="text-muted/50 transition-colors duration-200 group-hover:text-lamp"
                          />
                        </div>

                        <h3 className="mt-5 font-display text-base font-bold text-ink/95 transition-colors duration-200 group-hover:text-ink sm:text-lg">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-muted/85 sm:text-[13px]">
                          {pillar.desc}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}