"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Star,
  Send,
  Plus,
  X,
  ChevronLeft,
  ChevronRight,
  Quote,
  Sparkles,
} from "lucide-react";
import { ServiceNavbar } from "@/components/layout/ServiceNavbar";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";
import { supabase } from "@/lib/supabase";
import { ServiceContact } from "@/components/sections/Services/ServiceContact";

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  created_at?: string;
}

const CARD_ACCENT_LINES: Record<string, string> = {
  "devops-cloud": "via-sky-400/60",
  "fullstack-web": "via-amber-400/70",
  "ai-software-architecture": "via-violet-400/60",
};

export default function ServicesPage() {
  const [feedbacks, setFeedbacks] = useState<TestimonialItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Modal Form State
  const [formData, setFormData] = useState({ name: "", role: "", comment: "", rating: 5 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // 1. Fetch Realtime Feedback from Supabase
  const fetchFeedbacks = useCallback(async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching testimonials:", error.message);
      } else if (data) {
        setFeedbacks(data as TestimonialItem[]);
      }
    } catch (err) {
      console.error("Supabase fetch failed:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeedbacks();
  }, [fetchFeedbacks]);

  // 2. Auto-rotate Carousel (pauses on hover or when modal is open)
  useEffect(() => {
    if (feedbacks.length <= 1 || isPaused || isFormOpen) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % feedbacks.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [feedbacks.length, isPaused, isFormOpen]);

  // 3. Close Modal on Escape Key
  useEffect(() => {
    if (!isFormOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFormOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFormOpen]);

  const handleNext = () => {
    if (feedbacks.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % feedbacks.length);
  };

  const handlePrev = () => {
    if (feedbacks.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + feedbacks.length) % feedbacks.length);
  };

  // 4. Submit Feedback
  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.comment.trim()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const payload = {
      name: formData.name.trim(),
      role: formData.role.trim() || "Peer / Visitor",
      comment: formData.comment.trim(),
      rating: formData.rating,
    };

    const { error } = await supabase.from("testimonials").insert([payload]);

    if (error) {
      console.error("Error inserting testimonial:", error.message);
      setSubmitError("Unable to submit feedback right now. Please try again.");
    } else {
      setFormData({ name: "", role: "", comment: "", rating: 5 });
      setIsFormOpen(false);
      await fetchFeedbacks();
      setCurrentIndex(0);
    }

    setIsSubmitting(false);
  };

  const currentFeedback = feedbacks[currentIndex] || feedbacks[0];

  return (
    <>
      <ServiceNavbar />
      <main className="min-h-screen bg-bg pb-20 pt-32 md:pt-36">
        <Container className="max-w-7xl px-4 sm:px-6">
          {/* Editorial Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-14 border-l-2 border-lamp/60 pl-4 sm:pl-6"
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-lamp">
              What I Do
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Services &amp; Capabilities
            </h1>
            <p className="mt-2.5 max-w-2xl font-sans text-xs leading-relaxed text-muted sm:text-sm">
              End-to-end engineering solutions spanning modern full-stack web applications,
              cloud infrastructure automation, and layered software architecture.
            </p>
          </motion.div>

          {/* Services Grid with Subtle Focus-Dimming Hover */}
          <div className="group/grid mb-24 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const accentGradient = CARD_ACCENT_LINES[service.id] || "via-lamp/55";
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/75 p-6 backdrop-blur-xl transition-all duration-300 sm:p-7 group-hover/grid:opacity-75 hover:!opacity-100 hover:border-white/[0.16] hover:bg-surface"
                >
                  {/* Top Subtle Category-Tinted Hairline on Hover */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${accentGradient} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <span className="rounded-md border border-lamp/20 bg-lamp/[0.08] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-lamp">
                        {service.category}
                      </span>
                      <span className="font-mono text-xs font-medium text-muted/45 transition-colors group-hover:text-lamp/75">
                        0{index + 1}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-bold tracking-tight text-ink transition-colors duration-200 group-hover:text-white">
                      {service.title}
                    </h2>

                    <p className="mt-2.5 font-sans text-xs leading-relaxed text-muted sm:text-sm">
                      {service.description}
                    </p>

                    {service.deliverables && service.deliverables.length > 0 && (
                      <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                        {service.deliverables.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 font-mono text-[11.5px] text-muted/85"
                          >
                            <CheckCircle2
                              size={13}
                              className="mt-0.5 flex-shrink-0 text-lamp/85"
                            />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {service.skills && service.skills.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                      {service.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-white/[0.07] bg-bg/80 px-2.5 py-1 font-mono text-[10.5px] text-muted transition-colors group-hover:border-white/[0.12] group-hover:text-ink/90"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Peer Endorsements & Testimonials Section */}
          <div className="border-t border-white/[0.07] pt-16">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-l-2 border-lamp/60 pl-4 sm:pl-6">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-lamp">
                  Peer Endorsements
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Feedback &amp; Testimonials
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSubmitError(null);
                  setIsFormOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-lamp/30 bg-lamp/10 px-4 py-2.5 font-mono text-xs font-semibold text-lamp transition-colors duration-200 hover:border-lamp/55 hover:bg-lamp/15"
              >
                <Plus size={14} />
                <span>Leave Feedback</span>
              </button>
            </div>

            {/* Testimonial Viewport */}
            {isLoading ? (
              <div className="rounded-2xl border border-white/[0.07] bg-surface/60 p-10 text-center font-mono text-xs text-muted">
                Loading testimonials...
              </div>
            ) : feedbacks.length > 0 && currentFeedback ? (
              <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/75 p-6 backdrop-blur-xl sm:p-10"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentFeedback.id || currentIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col justify-between space-y-6"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                        <div
                          className="flex items-center gap-1 text-lamp"
                          aria-label={`${currentFeedback.rating || 5} out of 5 stars`}
                        >
                          {[...Array(currentFeedback.rating || 5)].map((_, i) => (
                            <Star key={i} size={14} className="fill-lamp" />
                          ))}
                        </div>
                        <Quote size={20} className="text-white/15" />
                      </div>

                      <p className="mt-6 font-sans text-sm leading-relaxed text-ink/90 sm:text-base">
                        &ldquo;{currentFeedback.comment}&rdquo;
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <div>
                        <h3 className="font-display text-sm font-bold text-ink sm:text-base">
                          {currentFeedback.name}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs text-lamp/85">
                          {currentFeedback.role}
                        </p>
                      </div>

                      {/* Pagination & Controls */}
                      {feedbacks.length > 1 && (
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1.5">
                            {feedbacks.map((_, i) => (
                              <button
                                key={i}
                                type="button"
                                aria-label={`Go to testimonial ${i + 1}`}
                                onClick={() => setCurrentIndex(i)}
                                className={`h-1.5 rounded-full transition-all duration-300 ${
                                  i === currentIndex
                                    ? "w-5 bg-lamp"
                                    : "w-1.5 bg-white/20 hover:bg-white/40"
                                }`}
                              />
                            ))}
                          </div>

                          <div className="ml-2 flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={handlePrev}
                              aria-label="Previous testimonial"
                              className="rounded-lg border border-white/[0.08] bg-bg/90 p-2 text-muted transition-colors hover:border-white/20 hover:text-ink"
                            >
                              <ChevronLeft size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={handleNext}
                              aria-label="Next testimonial"
                              className="rounded-lg border border-white/[0.08] bg-bg/90 p-2 text-muted transition-colors hover:border-white/20 hover:text-ink"
                            >
                              <ChevronRight size={14} />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            ) : (
              <div className="rounded-2xl border border-white/[0.07] bg-surface/60 p-10 text-center font-sans text-xs text-muted sm:text-sm">
                No testimonials yet. Be the first to share your feedback!
              </div>
            )}
          </div>
        </Container>
      </main>

      {/* Feedback Submission Modal */}
      <AnimatePresence>
        {isFormOpen && (
          <div
            onClick={() => setIsFormOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-md rounded-2xl border border-white/[0.1] bg-surface p-6 shadow-2xl"
            >
              <div className="mb-5 flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                  <Sparkles size={15} className="text-lamp" />
                  <span>Share Your Feedback</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-1 text-muted transition-colors hover:bg-white/[0.06] hover:text-ink"
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleSubmitFeedback} className="space-y-4">
                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kasun Silva"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl border border-white/[0.08] bg-bg px-3.5 py-2.5 text-xs text-ink placeholder:text-muted/45 transition-colors focus:border-lamp/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted">
                    Role / Organization
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineer / Undergraduate"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full rounded-xl border border-white/[0.08] bg-bg px-3.5 py-2.5 text-xs text-ink placeholder:text-muted/45 transition-colors focus:border-lamp/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted">
                    Rating
                  </label>
                  <div className="flex items-center gap-1 text-lamp">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        aria-label={`Rate ${star} stars`}
                        onClick={() => setFormData({ ...formData, rating: star })}
                        className="rounded-md p-1 transition-transform hover:scale-110"
                      >
                        <Star
                          size={17}
                          className={star <= formData.rating ? "fill-lamp" : "text-white/20"}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted">
                    Feedback *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Share your thoughts on collaborating or working with Sadew..."
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    className="w-full rounded-xl border border-white/[0.08] bg-bg px-3.5 py-2.5 font-sans text-xs text-ink placeholder:text-muted/45 transition-colors focus:border-lamp/60 focus:outline-none"
                  />
                </div>

                {submitError && (
                  <p className="font-sans text-xs text-rose-400">{submitError}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-lamp px-4 py-2.5 font-mono text-xs font-bold text-[#1A1206] transition-all duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send size={13} />
                  <span>{isSubmitting ? "Submitting..." : "Submit Feedback"}</span>
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ServiceContact />
    </>
  );
}