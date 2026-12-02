"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { getActiveProfiles } from "@/data/profiles";
import { ProfileIcon } from "./ProfileIcon";

const ease = [0.16, 1, 0.3, 1] as const;

const BOX_BG_IMAGE =
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80";

export function Profiles() {
  const profiles = getActiveProfiles();
  if (profiles.length === 0) return null;

  return (
    <section
      id="profiles"
      className="relative scroll-mt-20 border-t border-border/40 py-20 md:py-28"
    >
      <Container className="max-w-4xl">
        <div className="mx-auto max-w-3xl">
        {/* Centered Spotlight Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.55, ease }}
          className="relative overflow-hidden rounded-3xl border border-border/70 bg-surface/60 p-7 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] sm:p-10 md:p-12"
        >
          {/* Subtle Background Image + Dark Editorial Scrim */}
          <img
            src={BOX_BG_IMAGE}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg/75 via-bg/85 to-bg/95" />
          <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-lamp/45 to-transparent" />

          {/* Box Content */}
          <div className="relative z-10">
            {/* Centered Header */}
            <div className="text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-lamp">
                Verified Links
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                Profiles &amp; Credentials
              </h2>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {profiles.map((p, i) => (
                <motion.a
                  key={p.id}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05, ease }}
                  className="group flex items-center justify-between gap-3.5 rounded-2xl border border-border/60 bg-surface/55 px-4 py-3.5 backdrop-blur-md transition-colors duration-200 hover:border-ink/25 hover:bg-surface/85"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-bg/85">
                      <ProfileIcon iconKey={p.iconKey} size={19} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate font-display text-sm font-bold text-ink/95 transition-colors duration-200 group-hover:text-ink sm:text-base">
                          {p.platform}
                        </h3>
                        {p.stat && (
                          <span className="shrink-0 rounded-md border border-lamp/25 bg-lamp/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-lamp">
                            {p.stat.value}
                          </span>
                        )}
                      </div>
                      <p className="truncate font-mono text-xs text-muted/85">
                        {p.handle.includes(" ") ? p.handle : `@${p.handle.replace(/^@/, "")}`}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-muted/60 transition-colors duration-200 group-hover:text-ink"
                  />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
        </div>
      </Container>
    </section>
  );
}