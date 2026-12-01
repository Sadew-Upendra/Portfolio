"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";
import {
  formatDuration,
  formatRange,
  getCompanyRange,
  isCurrentRole,
  monthsBetween,
  sortCompanies,
  sortRoles,
} from "@/lib/experience";
import { cn } from "@/lib/utils";
import { WorkExperience, WorkRole } from "@/types";

const DEFAULT_COUNT = 3;
const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

// "Present" durations depend on today's date, so they're filled in after the
// page loads. That keeps the server HTML and the first browser render identical.
function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
  }, []);
  return now;
}

function durationLabel(start: string, end: string | undefined, now: Date | null) {
  const until = end ?? now;
  return until ? formatDuration(monthsBetween(start, until)) : "";
}

function CompanyMark({ company }: { company: WorkExperience }) {
  if (company.logo) {
    return (
      <img
        src={company.logo}
        alt=""
        className="h-11 w-11 rounded-xl border border-border object-cover"
      />
    );
  }
  return (
    <div
      aria-hidden
      className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface font-display text-base font-bold text-lamp"
    >
      {company.company.charAt(0).toUpperCase()}
    </div>
  );
}

function PresentDot() {
  return (
    <span className="relative mr-1.5 inline-flex h-1.5 w-1.5 align-middle">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lamp opacity-60 motion-reduce:animate-none" />
      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lamp" />
    </span>
  );
}

function RoleItem({
  role,
  showTimeline,
  now,
}: {
  role: WorkRole;
  showTimeline: boolean;
  now: Date | null;
}) {
  const current = isCurrentRole(role);
  const duration = durationLabel(role.start, role.end, now);

  return (
    <div className="relative">
      {/* Timeline dot: filled for the current role, hollow for earlier ones */}
      {showTimeline && (
        <span
          aria-hidden
          className={cn(
            "absolute -left-[29px] top-[7px] h-[9px] w-[9px] rounded-full border",
            current ? "border-lamp bg-lamp" : "border-muted/60 bg-bg"
          )}
        />
      )}

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
        <h4 className="font-display text-base font-bold text-ink">{role.role}</h4>
        <p className={cn("font-mono text-xs", current ? "text-lamp" : "text-muted/80")}>
          {current && <PresentDot />}
          {formatRange(role.start, role.end)}
        </p>
      </div>
      <p className="mt-0.5 text-sm text-muted">
        {role.type}
        {duration && <span className="text-muted/60"> · {duration}</span>}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-muted/90">{role.description}</p>

      {role.highlights && role.highlights.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {role.highlights.map((highlight, i) => (
            <li
              key={`${i}-${highlight}`}
              className="relative pl-4 text-sm leading-relaxed text-muted/90 before:absolute before:left-0 before:top-[0.65em] before:h-1 before:w-1 before:rounded-full before:bg-lamp/70"
            >
              {highlight}
            </li>
          ))}
        </ul>
      )}

      {role.skills && role.skills.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {role.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-muted"
            >
              {skill}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CompanyEntry({
  company,
  index,
  now,
}: {
  company: WorkExperience;
  index: number;
  now: Date | null;
}) {
  const range = getCompanyRange(company);
  const duration = durationLabel(range.start, range.end, now);
  const hasPromotionPath = company.roles.length > 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.2), ease }}
      className="grid gap-5 py-9 first:pt-0 md:grid-cols-[240px_1fr] md:gap-10"
    >
      <header>
        <CompanyMark company={company} />
        <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink">
          {company.website ? (
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 transition-colors hover:text-lamp"
            >
              {company.company}
              <ArrowUpRight
                size={15}
                className="text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lamp"
              />
            </a>
          ) : (
            company.company
          )}
        </h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted">
          <MapPin size={13} className="flex-shrink-0" />
          {company.location}
        </p>
        <p className="mt-1 font-mono text-xs text-muted/80">
          {formatRange(range.start, range.end)}
          {duration && <span className="text-muted/60"> · {duration}</span>}
        </p>
      </header>

      <div className={cn("space-y-8", hasPromotionPath && "border-l border-border pl-6")}>
        {sortRoles(company.roles).map((role) => (
          <RoleItem
            key={`${company.id}-${role.id}`}
            role={role}
            showTimeline={hasPromotionPath}
            now={now}
          />
        ))}
      </div>
    </motion.article>
  );
}

export function Experience() {
  const now = useNow();
  const [showAll, setShowAll] = useState(false);

  // No entries yet → the section simply doesn't exist on the page.
  const companies = sortCompanies(experience.filter((c) => c.roles.length > 0));
  if (companies.length === 0) return null;

  const visible = showAll ? companies : companies.slice(0, DEFAULT_COUNT);
  const hiddenCount = companies.length - DEFAULT_COUNT;

  return (
    <section id="experience" className="scroll-mt-20 py-20">
      <Container className="max-w-5xl">
        <SectionHeading eyebrow="CAREER PATH" title="Work Experience" />

        <div className="divide-y divide-border/60">
          {visible.map((company, i) => (
            <CompanyEntry key={company.id} company={company} index={i} now={now} />
          ))}
        </div>

        {hiddenCount > 0 && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-semibold text-ink transition hover:border-lamp hover:text-lamp"
            >
              {showAll ? (
                <>
                  Show Less <ChevronUp size={16} />
                </>
              ) : (
                <>
                  Show More <ChevronDown size={16} />
                </>
              )}
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
