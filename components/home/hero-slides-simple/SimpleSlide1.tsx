"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Leaf } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { heroRoles } from "@/data/hero";

// Same cycling-word effect as the original hero, kept as-is — it's JS state,
// not a viewport/CSS responsiveness mechanism.
function SimpleTypewriter() {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">("typing");

  useEffect(() => {
    const current = heroRoles[wordIndex];

    if (phase === "typing") {
      if (displayed === current) {
        const t = setTimeout(() => setPhase("pausing"), 1800);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 130);
      return () => clearTimeout(t);
    }

    if (phase === "pausing") {
      const t = setTimeout(() => setPhase("deleting"), 350);
      return () => clearTimeout(t);
    }

    if (phase === "deleting") {
      if (displayed === "") {
        const t = setTimeout(() => {
          setWordIndex((prev) => (prev + 1) % heroRoles.length);
          setPhase("typing");
        }, 0);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 75);
      return () => clearTimeout(t);
    }
  }, [displayed, phase, wordIndex]);

  return (
    <span>
      <span style={{ color: "var(--reviva-gold)" }}>{displayed}</span>
      <span
        className="ml-0.5 inline-block h-[0.82em] w-[3px] translate-y-[0.1em] rounded-sm align-middle animate-cursor-blink"
        style={{ backgroundColor: "var(--reviva-gold)" }}
      />
    </span>
  );
}

/*
 * SimpleSlide1 — same copy/content as Slide1, deliberately built with a
 * plain, fixed-breakpoint Tailwind layout instead of the fluid clamp()/dvh/
 * zoom system in app/globals.css. No custom CSS classes, no vw/dvh units,
 * no "zoom". Container + font sizes just step at sm/md/lg/xl like a normal
 * marketing page, so it can never be affected by the viewport-height zoom
 * bug that shrinks the content box in the original hero on short screens.
 */
export default function SimpleSlide1() {
  return (
    <section className="relative overflow-hidden bg-[var(--reviva-cream)]">
      <div
        className="pointer-events-none absolute -top-32 -right-32 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{ backgroundColor: "rgba(47, 107, 45, 0.05)" }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full blur-3xl"
        style={{ backgroundColor: "rgba(244, 178, 27, 0.06)" }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid min-h-[560px] items-center gap-8 py-10 sm:min-h-[600px] sm:py-12 lg:min-h-[min(640px,calc(100dvh-160px))] lg:grid-cols-[55fr_45fr] lg:gap-10 lg:py-0 xl:min-h-[min(680px,calc(100dvh-160px))]">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="order-2 min-w-0 lg:order-1"
          >
            <div
              className="mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5"
              style={{
                borderColor: "var(--reviva-gold)",
                backgroundColor: "var(--reviva-gold-light)",
              }}
            >
              <Leaf size={13} color="var(--reviva-gold)" />
              <span
                className="text-xs font-semibold tracking-wider uppercase"
                style={{ color: "var(--reviva-green)" }}
              >
                Root-Cause Nutrition
              </span>
            </div>

            <p
              className="mt-2 text-2xl italic font-bold sm:text-3xl md:text-4xl"
              style={{ fontFamily: "var(--font-heading)", color: "var(--reviva-warm-brown)" }}
            >
              Hi, Myself Heena —
            </p>

            <h1
              className="mt-3 text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl"
              style={{ fontFamily: "var(--font-heading)", color: "var(--reviva-green)" }}
            >
              Your <SimpleTypewriter />
            </h1>

            <p className="mt-5 text-base leading-snug text-slate-700 sm:text-lg">
              At Reviva Nutrition, Believe in the Power of Nutrition 🌱 Transform Your Health.
            </p>

            <p className="mt-3 text-base leading-relaxed text-slate-500">
              Personalized Nutrition &bull; Sustainable Lifestyle Changes &bull; Long-Term Wellness
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg"
                style={{ backgroundColor: "var(--reviva-green)" }}
              >
                Book Online Consultation
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/about"
                className="rounded-full border-2 px-7 py-3.5 text-sm font-semibold transition-all hover:bg-[#eef5eb]"
                style={{ borderColor: "var(--reviva-green)", color: "var(--reviva-green)" }}
              >
                Meet Heena
              </Link>
            </div>

            <div className="mt-10 flex flex-nowrap gap-4 border-t border-slate-200 pt-8 sm:gap-8">
              {[
                { value: "5K+", label: "Clients Guided" },
                { value: "5+", label: "Years Experience" },
                { value: "98%", label: "Success Rate" },
              ].map(({ value, label }) => (
                <div key={label} className="min-w-0 flex-1">
                  <p
                    className="text-3xl font-light sm:text-5xl"
                    style={{ color: "var(--reviva-warm-brown)", fontFamily: "var(--font-heading)" }}
                  >
                    {value}
                  </p>
                  <div
                    className="mt-2 h-px w-8 sm:w-12"
                    style={{ backgroundColor: "rgba(124,66,51,0.25)" }}
                  />
                  <p className="mt-2 text-[9px] uppercase tracking-[0.12em] text-slate-400 sm:text-[11px] sm:tracking-[0.15em]">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Portrait */}
          <motion.div
            className="order-1 flex min-w-0 justify-center lg:order-2 lg:justify-end"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[340px] md:max-w-[400px] lg:max-w-full">
              <div
                className="absolute -inset-6 -z-10 rounded-[50px] blur-3xl"
                style={{ backgroundColor: "rgba(47, 107, 45, 0.1)" }}
              />
              <div
                className="relative aspect-[3/4] w-full overflow-hidden rounded-[36px] shadow-2xl sm:h-[440px] sm:aspect-auto md:h-[500px] lg:h-[min(560px,calc(100dvh-260px))] xl:h-[min(600px,calc(100dvh-260px))]"
                style={{
                  background:
                    "linear-gradient(165deg, #d6ebd2 0%, #9dbf98 40%, var(--reviva-green) 75%, var(--reviva-green-dark) 100%)",
                }}
              >
                <div className="absolute top-6 right-6 h-20 w-20 rounded-full bg-white/10" />
                <div className="absolute top-1/3 -left-4 h-14 w-14 rounded-full bg-white/10" />
                <div className="absolute bottom-1/4 right-4 h-10 w-10 rounded-full bg-white/10" />

                <div className="absolute inset-0 flex flex-col items-center justify-end pb-10">
                  <div
                    className="mb-5 flex h-28 w-28 items-center justify-center rounded-full border-4 border-white/30"
                    style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
                  >
                    <span
                      className="text-5xl font-bold text-white"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      H
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
                    Heena
                  </p>
                  <p className="mt-1 text-sm text-white/70 tracking-wide">Reviva Nutrition</p>
                  <p className="mt-3 text-xs text-white/40 italic">Portrait photo coming soon</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
