import { ArticleCategory } from "@/types";

export interface CategoryTheme {
  badge: string;
  hoverBorder: string;
  glow: string;
  accentText: string;
  progressBar: string;
  calloutBorder: string;
}

export const categoryThemes: Record<ArticleCategory, CategoryTheme> = {
  "Software Engineering": {
    badge: "border-lamp/40 bg-lamp/10 text-lamp",
    hoverBorder: "hover:border-lamp/65 hover:shadow-[0_12px_36px_-12px_rgba(245,158,11,0.28)]",
    glow: "from-lamp/20 via-amber-500/5 to-transparent",
    accentText: "text-lamp",
    progressBar: "bg-gradient-to-r from-lamp via-amber-300 to-yellow-200",
    calloutBorder: "border-lamp/30 bg-lamp/5",
  },
  "DevOps & Cloud": {
    badge: "border-sky-400/35 bg-sky-400/10 text-sky-300",
    hoverBorder: "hover:border-sky-400/60 hover:shadow-[0_12px_36px_-12px_rgba(56,189,248,0.28)]",
    glow: "from-sky-500/20 via-cyan-500/5 to-transparent",
    accentText: "text-sky-300",
    progressBar: "bg-gradient-to-r from-lamp via-sky-400 to-cyan-300",
    calloutBorder: "border-sky-400/30 bg-sky-400/5",
  },
  "Backend & Architecture": {
    badge: "border-amber-400/35 bg-amber-400/10 text-amber-300",
    hoverBorder: "hover:border-amber-400/60 hover:shadow-[0_12px_36px_-12px_rgba(251,191,36,0.28)]",
    glow: "from-amber-500/20 via-orange-500/5 to-transparent",
    accentText: "text-amber-300",
    progressBar: "bg-gradient-to-r from-lamp via-amber-400 to-orange-300",
    calloutBorder: "border-amber-400/30 bg-amber-400/5",
  },
  "AI & Machine Learning": {
    badge: "border-violet-400/35 bg-violet-400/10 text-violet-300",
    hoverBorder: "hover:border-violet-400/60 hover:shadow-[0_12px_36px_-12px_rgba(167,139,250,0.28)]",
    glow: "from-violet-500/20 via-fuchsia-500/5 to-transparent",
    accentText: "text-violet-300",
    progressBar: "bg-gradient-to-r from-lamp via-violet-400 to-fuchsia-400",
    calloutBorder: "border-violet-400/30 bg-violet-400/5",
  },
  "Security & Systems": {
    badge: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
    hoverBorder: "hover:border-emerald-400/60 hover:shadow-[0_12px_36px_-12px_rgba(52,211,153,0.28)]",
    glow: "from-emerald-500/20 via-teal-500/5 to-transparent",
    accentText: "text-emerald-300",
    progressBar: "bg-gradient-to-r from-lamp via-emerald-400 to-teal-300",
    calloutBorder: "border-emerald-400/30 bg-emerald-400/5",
  },
  "Tech & Perspectives": {
    badge: "border-rose-400/35 bg-rose-400/10 text-rose-300",
    hoverBorder: "hover:border-rose-400/60 hover:shadow-[0_12px_36px_-12px_rgba(251,113,133,0.28)]",
    glow: "from-rose-500/20 via-amber-500/5 to-transparent",
    accentText: "text-rose-300",
    progressBar: "bg-gradient-to-r from-lamp via-rose-400 to-amber-300",
    calloutBorder: "border-rose-400/30 bg-rose-400/5",
  },
};