"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  ArrowRight,
  Loader2,
  CheckCircle2,
  XCircle,
  Mail,
  Phone,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";
import { contactDetails } from "@/data/site";

type Status = "idle" | "sending" | "success" | "error";

interface ServiceContactProps {
  preselectedService?: string;
}

const ACCENT_STYLES: Record<string, string> = {
  "devops-cloud":
    "border-sky-400/50 bg-sky-400/10 text-sky-300 shadow-[0_0_20px_-6px_rgba(56,189,248,0.35)]",
  "fullstack-web":
    "border-amber-400/55 bg-amber-400/12 text-amber-300 shadow-[0_0_20px_-6px_rgba(251,191,36,0.35)]",
  "ai-software-architecture":
    "border-violet-400/50 bg-violet-400/10 text-violet-300 shadow-[0_0_20px_-6px_rgba(167,139,250,0.35)]",
  custom:
    "border-emerald-400/50 bg-emerald-400/10 text-emerald-300 shadow-[0_0_20px_-6px_rgba(52,211,153,0.35)]",
};

const CONTACT_PILL_CLASS =
  "group inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-bg/75 px-3.5 py-2 font-mono text-[11px] text-muted transition-all duration-200 hover:border-lamp/40 hover:bg-white/[0.03] hover:text-ink";

export function ServiceContact({ preselectedService }: ServiceContactProps) {
  const options = [
    ...services.map((s) => ({ id: s.id, label: s.category, title: s.title })),
    { id: "custom", label: "Custom Scope", title: "Custom / Collaboration" },
  ];

  const [selectedId, setSelectedId] = useState<string>(options[0].id);
  const [status, setStatus] = useState<Status>("idle");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    if (!preselectedService) return;
    const match = options.find(
      (o) => o.title === preselectedService || o.id === preselectedService
    );
    if (match) setSelectedId(match.id);
  }, [preselectedService]);

  const activeOption = options.find((o) => o.id === selectedId) ?? options[0];

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error("Missing EmailJS environment variables — check .env.local");
      setStatus("error");
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          from_email: form.email,
          reply_to: form.email,
          message: `[Service Inquiry — ${activeOption.title}]\n\n${form.message}`,
        },
        publicKey
      );

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS Error:", err);
      setStatus("error");
    }
  };

  const phoneHref = `tel:${contactDetails.phone.replace(/\s+/g, "")}`;

  return (
    <section id="service-contact" className="scroll-mt-20 border-t border-white/[0.07] py-20">
      <Container className="max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-surface/80 p-6 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:p-10"
        >
          {/* Top Multi-Tone Gradient Hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-sky-400/70 via-amber-400 to-violet-400/70"
          />

          {/* Subtle Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-500/[0.08] via-orange-500/[0.06] to-violet-500/[0.08] blur-3xl"
          />

          {/* Compact Header Row */}
          <div className="relative flex flex-col items-start justify-between gap-4 border-b border-white/[0.07] pb-6 sm:flex-row">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-lamp">
                <Sparkles size={12} />
                <span>Project Inquiry</span>
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Start a Technical Conversation
              </h2>
              <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-muted sm:text-sm">
                Pick a focus area and share a quick overview of what you need built.
              </p>
            </div>

            {/* Direct Contact Pills: Email + Phone with Identical Minimal Hover */}
            <div className="flex flex-col items-start gap-2 sm:items-end">
              {/* Email Pill */}
              <button
                type="button"
                onClick={() => handleCopy(contactDetails.email, "email")}
                title="Copy direct email"
                className={CONTACT_PILL_CLASS}
              >
                <Mail
                  size={13}
                  className="text-lamp transition-transform duration-200 group-hover:scale-110"
                />
                <span>{contactDetails.email}</span>
                {copiedField === "email" ? (
                  <Check size={12} className="text-emerald-400" />
                ) : (
                  <Copy
                    size={12}
                    className="opacity-50 transition-opacity duration-200 group-hover:opacity-100"
                  />
                )}
              </button>

              {/* Phone Pill */}
              <div className={CONTACT_PILL_CLASS}>
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-lamp"
                >
                  <Phone
                    size={12}
                    className="text-lamp transition-transform duration-200 group-hover:scale-110"
                  />
                  <span>{contactDetails.phone}</span>
                </a>
                <span className="text-white/15">|</span>
                <button
                  type="button"
                  onClick={() => handleCopy(contactDetails.phone, "phone")}
                  title="Copy phone number"
                  className="inline-flex items-center transition-colors hover:text-lamp"
                >
                  {copiedField === "phone" ? (
                    <Check size={12} className="text-emerald-400" />
                  ) : (
                    <Copy
                      size={12}
                      className="opacity-50 transition-opacity duration-200 group-hover:opacity-100"
                    />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <form onSubmit={handleSubmit} className="relative mt-7 space-y-5">
            {/* Colour-Coded Service Selector */}
            <div>
              <span className="mb-2.5 block font-mono text-[11px] uppercase tracking-wider text-muted">
                Capability Focus
              </span>
              <div className="flex flex-wrap gap-2">
                {options.map((opt) => {
                  const active = selectedId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedId(opt.id)}
                      className={`rounded-xl border px-3.5 py-2 font-mono text-xs transition-all duration-200 ${
                        active
                          ? ACCENT_STYLES[opt.id]
                          : "border-white/[0.08] bg-bg/70 text-muted hover:border-white/20 hover:text-ink"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name & Email */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="srv-name" className="mb-1.5 block text-xs font-medium text-muted">
                  Name
                </label>
                <input
                  id="srv-name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/[0.08] bg-bg/90 px-4 py-3 text-sm text-ink placeholder:text-muted/45 outline-none transition-colors focus:border-lamp/60"
                />
              </div>

              <div>
                <label htmlFor="srv-email" className="mb-1.5 block text-xs font-medium text-muted">
                  Email
                </label>
                <input
                  id="srv-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/[0.08] bg-bg/90 px-4 py-3 text-sm text-ink placeholder:text-muted/45 outline-none transition-colors focus:border-lamp/60"
                />
              </div>
            </div>

            {/* Brief / Scope */}
            <div>
              <label htmlFor="srv-message" className="mb-1.5 block text-xs font-medium text-muted">
                Project Brief
              </label>
              <textarea
                id="srv-message"
                name="message"
                required
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder={`Tell me about your ${activeOption.label.toLowerCase()} requirements, stack, or timeline...`}
                className="w-full resize-none rounded-xl border border-white/[0.08] bg-bg/90 px-4 py-3 text-sm text-ink placeholder:text-muted/45 outline-none transition-colors focus:border-lamp/60"
              />
            </div>

            {/* Status Feedback */}
            {status === "success" && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                <CheckCircle2 size={15} /> Sent — I&apos;ll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-rose-400">
                <XCircle size={15} /> Failed to send. Please try again or reach out directly.
              </p>
            )}

            {/* Action Row: Desktop Minimal Decorative Accent Left + Send Button Right | Mobile Full-Width Send Button */}
            <div className="flex items-center justify-between gap-6 pt-2">
              {/* Desktop-Only Textless Architectural Accent Line */}
              <div
                aria-hidden="true"
                className="hidden flex-1 items-center gap-2.5 sm:flex"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-lamp/75 shadow-[0_0_10px_rgba(251,191,36,0.75)]" />
                <span className="h-1 w-1 rounded-full bg-white/25" />
                <span className="h-px flex-1 max-w-[180px] bg-gradient-to-r from-lamp/40 via-white/10 to-transparent" />
              </div>

              {/* Send Button */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full border border-amber-200/45 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 px-7 py-3.5 text-xs font-bold tracking-wide text-[#1A1206] shadow-[0_1px_0_rgba(255,255,255,0.55)_inset,0_12px_30px_-8px_rgba(251,191,36,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_1px_0_rgba(255,255,255,0.65)_inset,0_16px_36px_-6px_rgba(251,191,36,0.7)] active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 sm:w-auto sm:py-3"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />

                {status === "sending" ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <>
                    <span>Send Inquiry</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </Container>
    </section>
  );
}