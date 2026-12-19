"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import SimpleSlide1 from "./hero-slides-simple/SimpleSlide1";
import SimpleSlide2 from "./hero-slides-simple/SimpleSlide2";
import SimpleSlide3 from "./hero-slides-simple/SimpleSlide3";

const slides = [SimpleSlide1, SimpleSlide2, SimpleSlide3];
const slideDurations = [12000, 5500, 5500];

/*
 * HeroShowcase — a second, parallel slider placed between the navbar and
 * the existing HeroSlider, carrying identical content (via the same
 * `@/data/hero` source) but built with a deliberately different
 * responsiveness strategy: plain, fixed-breakpoint Tailwind classes only.
 *
 * No clamp()/vw/dvh units, no custom globals.css classes, and critically
 * no CSS `zoom` — none of the viewport-dependent mechanisms the original
 * hero-slide-section/hero-s3-section classes use. This exists purely as an
 * isolated comparison: if the original slider's left/right gap is caused by
 * its viewport-height zoom system, this section (same content, no zoom)
 * should never show it.
 *
 * The prev/next arrows are intentionally placed INSIDE the same max-w-7xl
 * container as the slide content (not pinned to the section/viewport edge),
 * so they always track the content box by construction.
 */
export default function HeroShowcase() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const CurrentSlide = slides[current];

  useEffect(() => {
    if (paused) return;
    timerRef.current = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, slideDurations[current]);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [current, paused]);

  const goTo = (index: number) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setCurrent(index);
  };

  const nextSlide = () => goTo((current + 1) % slides.length);
  const prevSlide = () => goTo((current - 1 + slides.length) % slides.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) >= 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
  };

  return (
    <section
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <CurrentSlide />
          </motion.div>
        </AnimatePresence>

        {/* Invisible frame matching each slide's own max-w-7xl content box.
            The arrows are anchored to THIS frame's edges, not the section/
            viewport edge, so they always hug the actual content by
            construction — the exact decoupling that causes the original
            slider's gap can't happen here. */}
        <div className="pointer-events-none absolute inset-0 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="pointer-events-auto hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 bg-white/90 backdrop-blur-sm shadow-lg rounded-full p-3 hover:scale-110 transition items-center justify-center"
          >
            <ChevronLeft className="h-5 w-5 text-[var(--reviva-green)]" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="pointer-events-auto hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-20 bg-white/90 backdrop-blur-sm shadow-lg rounded-full p-3 hover:scale-110 transition items-center justify-center"
          >
            <ChevronRight className="h-5 w-5 text-[var(--reviva-green)]" />
          </button>
        </div>
      </div>

      <div
        className="flex justify-center gap-2.5 py-4"
        style={{ backgroundColor: "var(--reviva-cream)" }}
      >
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              current === index
                ? "w-8 bg-[var(--reviva-gold)]"
                : "w-2.5 bg-slate-300 hover:bg-slate-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
