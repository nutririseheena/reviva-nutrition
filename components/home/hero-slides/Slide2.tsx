"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

/*
 * Slide2 — two-card hero slide, built with plain fixed-breakpoint
 * Tailwind sizing (no clamp(), no custom CSS classes, no zoom).
 */
export default function Slide2() {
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
        <div className="flex min-h-[560px] flex-col justify-center gap-6 py-10 sm:min-h-[600px] sm:py-12 lg:min-h-[640px] lg:gap-7 lg:py-0 xl:min-h-[680px]">
          <div className="grid gap-6">
            {/* Single feature image — replaces the previous two-card layout.
                Desktop uses the ultrawide image (object-cover, fixed height),
                switching in only at xl (1280px+) — not lg (1024px) — because
                tablets like iPad Pro can be ~1032-1200px wide and would
                otherwise get the ultrawide image cropped at its edges.
                Mobile/tablet use a dedicated portrait crop whose container
                is sized via aspect-[3/4] — matching slide2-image-potrait.png's
                pixel dimensions exactly — so object-cover shows the complete
                picture with zero cropping and zero empty space. */}
            <motion.div
              className="overflow-hidden rounded-[32px] border border-[#eadfcf] bg-[#fdf8ef] shadow-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[32px] xl:aspect-auto xl:h-[520px]">
                <Image
                  fill
                  priority
                  src="/images/hero/slide2-image-potrait.png"
                  alt="Reviva Nutrition"
                  sizes="(max-width: 1279px) 100vw, 0px"
                  className="object-cover object-center xl:hidden"
                />
                <Image
                  fill
                  priority
                  src="/images/hero/slide2-image-ultrawide.png"
                  alt="Reviva Nutrition"
                  sizes="(min-width: 1280px) 100vw, 0px"
                  className="hidden object-cover object-center xl:block"
                />
              </div>
            </motion.div>
          </div>

          <motion.div
            className="flex flex-wrap justify-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <Link
              href="/consult"
              className="flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg"
              style={{ backgroundColor: "var(--reviva-green)" }}
            >
              Begin Your Journey
              <ArrowRight size={16} />
            </Link>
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
