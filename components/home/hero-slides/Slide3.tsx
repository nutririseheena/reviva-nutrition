"use client";

import { useSyncExternalStore } from "react";
import { ArrowRight, MonitorSmartphone, TrendingUp, Users, Star } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { motion } from "framer-motion";
import Link from "next/link";
import { heroMetrics, outcomesData, barColors } from "@/data/hero";
import { siteConfig } from "@/data/site";

/*
 * Slide3 — laptop-mockup hero slide, built with plain fixed-
 * breakpoint Tailwind sizing (no clamp(), no custom CSS classes, no
 * zoom/dvh). The laptop block uses explicit per-breakpoint widths instead
 * of a max-w cap narrower than its grid column.
 */
export default function Slide3() {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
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
        <div className="grid min-h-[560px] items-center gap-8 py-10 sm:min-h-[600px] sm:py-12 lg:min-h-[640px] lg:grid-cols-[52fr_48fr] lg:gap-10 lg:py-0 xl:min-h-[680px]">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="min-w-0"
          >
            <div
              className="mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5"
              style={{
                borderColor: "var(--reviva-gold)",
                backgroundColor: "var(--reviva-gold-light)",
              }}
            >
              <MonitorSmartphone size={13} color="var(--reviva-gold)" />
              <span
                className="text-xs font-semibold tracking-wider uppercase"
                style={{ color: "var(--reviva-green)" }}
              >
                Meet Me Online
              </span>
            </div>

            <p
              className="mt-2 text-lg font-light italic sm:text-xl md:text-2xl"
              style={{ fontFamily: "var(--font-heading)", color: "var(--reviva-warm-brown)" }}
            >
              Expert guidance —
            </p>

            <h1
              className="mt-1 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl"
              style={{ fontFamily: "var(--font-heading)", color: "var(--reviva-green)" }}
            >
              From
              <br />
              <span className="italic" style={{ color: "var(--reviva-warm-brown)" }}>
                Anywhere.
              </span>
            </h1>

            <p className="mt-5 text-lg font-semibold leading-snug text-slate-700 sm:text-xl">
              Personalized nutrition, from your home.
            </p>

            <p className="mt-3 text-base leading-relaxed text-slate-500">
              Get personalized nutrition support, progress tracking, and lifestyle guidance wherever
              you are — all online.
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
              <button
                onClick={() =>
                  window.open(siteConfig.googleReview.url, "_blank", "noopener,noreferrer")
                }
                className="flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg"
                style={{ borderColor: "#dadce0", color: "#3c4043" }}
              >
                <svg width="16" height="16" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                  />
                  <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                  />
                </svg>
                Google Reviews
                <ArrowRight size={17} />
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-4 border-t border-slate-200 pt-8 sm:gap-8">
              {[
                { value: "Video", label: "Consultations" },
                { value: "Chat", label: "WhatsApp Support" },
                { value: "Plans", label: "Sent Digitally" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="text-base font-bold" style={{ color: "var(--reviva-green)" }}>
                    {value}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Laptop + Stats mockup */}
          <motion.div
            className="flex min-w-0 justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[460px] md:max-w-[560px] lg:max-w-full">
              <div
                className="absolute -inset-6 -z-10 rounded-[50px] blur-3xl"
                style={{ backgroundColor: "rgba(47, 107, 45, 0.1)" }}
              />

              <div className="relative">
                <div
                  className="w-full rounded-t-[18px] rounded-b-[6px] p-[8px] pb-[6px] shadow-2xl sm:p-[10px] sm:pb-[8px]"
                  style={{ backgroundColor: "#1a1a1a" }}
                >
                  <div className="mb-1.5 flex items-center gap-1.5 px-1 sm:mb-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <div className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <div className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  </div>

                  <div className="rounded-[10px] bg-white p-2.5 overflow-hidden sm:p-4">
                    <div className="mb-2 flex items-center justify-between sm:mb-3">
                      <p
                        className="text-[11px] font-semibold"
                        style={{ color: "var(--reviva-green)" }}
                      >
                        Client Progress Dashboard
                      </p>
                      <div
                        className="rounded-full px-2 py-0.5 text-[9px] font-semibold text-white"
                        style={{ backgroundColor: "var(--reviva-gold)" }}
                      >
                        LIVE
                      </div>
                    </div>

                    <div className="mb-2 grid grid-cols-3 gap-2 sm:mb-3">
                      <MetricCard
                        icon={Users}
                        value={`${heroMetrics.consultations}+`}
                        label="Consultations"
                      />
                      <MetricCard
                        icon={TrendingUp}
                        value={`${heroMetrics.successStories}+`}
                        label="Success"
                      />
                      <MetricCard icon={Star} value={`${heroMetrics.rating}★`} label="Rating" />
                    </div>

                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-2">
                      <div className="mb-1 flex items-center justify-between">
                        <p className="text-[9px] font-semibold text-slate-600">
                          Health Concerns Addressed Through Nutrition Care
                        </p>
                      </div>
                      <div className="h-[130px] sm:h-[200px] md:h-[220px]">
                        {mounted ? (
                          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                            <BarChart
                              data={outcomesData}
                              layout="vertical"
                              margin={{ top: 0, right: 20, bottom: 0, left: 2 }}
                              barSize={8}
                            >
                              <XAxis
                                type="number"
                                domain={[0, 300]}
                                tick={{ fontSize: 6, fontWeight: 600, fill: "#1e293b" }}
                                axisLine={false}
                                tickLine={false}
                                label={{
                                  value: "Number of Cases Handled",
                                  position: "insideBottom",
                                  style: { fontSize: 8, fontWeight: 500, fill: "#1e293b" },
                                }}
                              />
                              <YAxis
                                type="category"
                                dataKey="condition"
                                tick={{ fontSize: 7, fontWeight: 500, fill: "#1e293b" }}
                                axisLine={false}
                                tickLine={false}
                                width={68}
                              />
                              <Tooltip
                                contentStyle={{ fontSize: 9, padding: "2px 6px" }}
                                formatter={(v) => [`${v} cases`, ""]}
                              />
                              <Bar dataKey="cases" radius={[0, 4, 4, 0]}>
                                {outcomesData.map((_, i) => (
                                  <Cell key={i} fill={barColors[i % barColors.length]} />
                                ))}
                              </Bar>
                            </BarChart>
                          </ResponsiveContainer>
                        ) : (
                          <div className="h-full" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="mx-auto h-[8px] w-[85%] rounded-b-[6px]"
                  style={{ backgroundColor: "#2a2a2a" }}
                />
                <div
                  className="mx-auto h-[4px] w-full rounded-b-[10px]"
                  style={{ backgroundColor: "#3a3a3a" }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MetricCard({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ElementType;
  value: string;
  label: string;
}) {
  return (
    <div
      className="rounded-xl border border-slate-100 p-2 text-center"
      style={{ background: "linear-gradient(135deg, #f0f7ef 0%, #ffffff 100%)" }}
    >
      <Icon size={10} color="var(--reviva-gold)" className="mx-auto mb-0.5" />
      <div className="text-xs font-bold" style={{ color: "var(--reviva-green)" }}>
        {value}
      </div>
      <div className="text-[8px] text-slate-500">{label}</div>
    </div>
  );
}
