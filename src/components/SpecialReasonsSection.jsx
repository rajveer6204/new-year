import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { SPECIAL_REASONS } from "../data/content";

export default function SpecialReasonsSection() {
  return (
    <section
      id="reasons"
      className="relative z-10 mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="mb-14 text-center"
      >
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.25em] text-[#f5deb3] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Just A Few Of A Million</span>
        </span>
        <h2 className="font-serif-editorial text-gradient-gold mt-3 text-4xl font-semibold sm:text-5xl">
          Reasons Why You Are Special
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#f8d7df]/75 sm:text-base">
          There are endless reasons I adore you, Nandi, but here are the ones
          that make my heart smile every single day.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
        {SPECIAL_REASONS.map((reason, idx) => {
          // Center the last 2 cards cleanly on large screens (3 on top, 2 centered below)
          const colSpanClass =
            idx < 3
              ? "lg:col-span-2"
              : idx === 3
                ? "lg:col-span-2 lg:col-start-2"
                : "lg:col-span-2 lg:col-start-4";

          return (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.1 }}
              whileHover={{ y: -8, scale: 1.015 }}
              className={`glass-card group relative overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:border-[#f5deb3]/45 hover:shadow-[0_20px_50px_rgba(190,24,93,0.28)] ${colSpanClass}`}
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${reason.accent} opacity-45 transition-opacity duration-500 group-hover:opacity-85`}
              />

              <div className="relative z-10 flex flex-col items-start">
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                  transition={{ duration: 0.45 }}
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#f5deb3]/30 bg-[#1a0612]/70 text-2xl shadow-[0_0_20px_rgba(253,164,175,0.2)]"
                >
                  {reason.emoji}
                </motion.div>

                <h3 className="font-serif-editorial text-2xl font-semibold text-[#fff5f7] sm:text-3xl">
                  {reason.title}
                </h3>
                <p className="mt-1 text-xs font-medium tracking-[0.15em] text-[#f5deb3]/85 uppercase">
                  {reason.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#f8d7df]/85 sm:text-base">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
