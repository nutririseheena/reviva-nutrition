"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { diseaseList, heroPillars } from "@/data/hero";

/*
 * SimpleSlide2 — same two-card content as Slide2, rebuilt with plain
 * fixed-breakpoint Tailwind sizing (no clamp(), no custom CSS classes).
 */
export default function SimpleSlide2() {
  return (
    <section className="relative overflow-hidden bg-[var(--reviva-cream)]">
      <div
        className="pointer-events-none absolute -top-32 -right-32 h-[620px] w-[520px] rounded-full blur-3xl"
        style={{ backgroundColor: "rgba(244, 178, 27, 0.06)" }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full blur-3xl"
        style={{ backgroundColor: "rgba(47, 107, 45, 0.05)" }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex min-h-[560px] flex-col justify-center gap-6 py-10 sm:min-h-[600px] sm:py-12 lg:min-h-[min(640px,calc(100dvh-160px))] lg:gap-7 lg:py-0 xl:min-h-[min(680px,calc(100dvh-160px))]">
          <div className="grid gap-6 sm:grid-cols-2">
            {/* Sunset card */}
            <motion.div
              className="overflow-hidden rounded-[32px] border border-[#eadfcf] bg-[#fdf8ef] shadow-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="relative h-[360px] overflow-hidden rounded-[32px] sm:h-[420px] md:h-[460px] lg:h-[min(480px,calc(100dvh-260px))] xl:h-[min(520px,calc(100dvh-260px))]">
                <Image
                  fill
                  priority
                  src="/images/hero/sunset2.png"
                  alt="Lifestyle Diseases"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-[center_30%]"
                />
                <div className="absolute inset-0 bg-black/8" />

                <div className="absolute inset-x-0 top-0 px-5 pt-5 text-center sm:px-7 sm:pt-6 lg:px-8 lg:pt-7">
                  <h2
                    className="mx-auto text-xl leading-tight sm:text-2xl md:text-3xl lg:text-[2rem]"
                    style={{ color: "#5c1f12", fontFamily: "var(--font-heading)" }}
                  >
                    Sunset of
                    <br />
                    <span className="italic" style={{ color: "var(--reviva-terracotta)" }}>
                      Health Issues
                    </span>
                  </h2>

                  <p className="mx-auto mt-2 max-w-[340px] text-[11px] leading-6 font-medium text-slate-700 sm:mt-3 sm:text-[13px] lg:mt-4">
                    When nutrition and lifestyle deviate, health issues begin.
                  </p>

                  <div className="mt-3 flex justify-center sm:mt-4 lg:mt-5">
                    <ul className="space-y-0 text-left">
                      {diseaseList.map(({ icon: Icon, label }, index) => (
                        <li
                          key={label}
                          className={
                            index === diseaseList.length - 1 ? "pt-[2px] sm:pt-[4px]" : "py-[2px] sm:py-[4px]"
                          }
                        >
                          <div className="flex items-center gap-1.5 sm:gap-3">
                            <Icon size={13} className="shrink-0 text-[#8d4a2a]" />
                            <span className="text-[11px] font-semibold text-[#6a2b18] sm:text-[13px] lg:text-[15px]">
                              {label}
                            </span>
                          </div>
                          {index !== diseaseList.length - 1 && (
                            <div className="mt-1 ml-[20px] h-px w-[60px] bg-[#8d4a2a]/10 sm:mt-2 sm:ml-[26px] sm:w-[80px] lg:w-[85px]" />
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Sunrise card */}
            <motion.div
              className="overflow-hidden rounded-[32px] border border-[#d9e5d3] bg-[#fdf8ef] shadow-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative h-[360px] overflow-hidden rounded-[32px] sm:h-[420px] md:h-[460px] lg:h-[min(480px,calc(100dvh-260px))] xl:h-[min(520px,calc(100dvh-260px))]">
                <Image
                  fill
                  src="/images/hero/sunrise2.png"
                  alt="Reviva Nutrition"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-center"
                />

                <div className="absolute inset-x-0 top-0 px-5 pt-5 text-center sm:px-7 sm:pt-6 lg:px-8 lg:pt-8">
                  <h2
                    className="mx-auto text-xl leading-tight sm:text-2xl md:text-3xl lg:text-[2rem]"
                    style={{ color: "var(--reviva-green)", fontFamily: "var(--font-heading)" }}
                  >
                    Sunrise of
                    <br />
                    <span className="italic" style={{ color: "var(--reviva-warm-brown)" }}>
                      Better Health
                    </span>
                  </h2>

                  <p className="mx-auto mt-2 max-w-[340px] text-[11px] leading-6 font-medium text-slate-700 sm:mt-3 sm:text-[13px] lg:mt-4">
                    When nutrition and lifestyle align, health begins to thrive.
                  </p>

                  <div className="mt-3 grid grid-cols-4 gap-x-2 sm:mt-4 sm:gap-x-4 lg:mt-6 lg:gap-x-6">
                    {heroPillars.map(({ icon: Icon, label }) => (
                      <div key={label} className="flex flex-col items-center gap-1 sm:gap-2">
                        <Icon size={14} className="text-[var(--reviva-green)] sm:size-[16px] lg:size-[18px]" />
                        <p className="text-[9px] leading-tight font-semibold text-[var(--reviva-green)] sm:text-[11px] lg:text-[13px]">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="flex flex-wrap justify-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <button
              onClick={() =>
                document.getElementById("consult-form")?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg"
              style={{ backgroundColor: "var(--reviva-green)" }}
            >
              Begin Your Journey
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() =>
                document.getElementById("about-preview")?.scrollIntoView({ behavior: "smooth" })
              }
              className="rounded-full border-2 px-7 py-3 text-sm font-semibold transition-all hover:bg-[#eef5eb]"
              style={{ borderColor: "var(--reviva-green)", color: "var(--reviva-green)" }}
            >
              Learn More
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
