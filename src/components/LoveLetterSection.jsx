import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MailOpen, Heart, Sparkles } from "lucide-react";
import { LOVE_LETTER } from "../data/content";

export default function LoveLetterSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="love-letter"
      className="relative z-10 mx-auto max-w-4xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mb-12 text-center"
      >
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.25em] text-[#f5deb3] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          <span>From My Soul To Yours</span>
        </span>
        <h2 className="font-serif-editorial text-gradient-gold mt-3 text-4xl font-semibold sm:text-5xl">
          {LOVE_LETTER.heading}
        </h2>
      </motion.div>

      <div className="relative mx-auto max-w-2xl">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="closed-envelope"
              type="button"
              onClick={() => setIsOpen(true)}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{
                opacity: 0,
                scale: 0.92,
                y: -20,
                transition: { duration: 0.35 },
              }}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="glass-card-warm group relative flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl px-6 py-16 text-center transition-all sm:px-12 sm:py-20"
            >
              {/* Decorative envelope flap lines */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-32 opacity-30"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(245,222,179,0.22) 0%, transparent 100%)",
                  clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                }}
              />

              {/* Glowing wax seal */}
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(245,222,179,0.35)",
                    "0 0 42px rgba(253,164,175,0.65)",
                    "0 0 20px rgba(245,222,179,0.35)",
                  ],
                }}
                transition={{ duration: 2.6, repeat: Infinity }}
                className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#f5deb3]/60 bg-gradient-to-br from-[#9d174d] via-[#881337] to-[#4c0519]"
              >
                <Heart className="h-8 w-8 fill-[#f5deb3] text-[#f5deb3] transition-transform duration-300 group-hover:scale-110" />
              </motion.div>

              <p className="font-handwritten text-3xl text-[#f5deb3] sm:text-4xl">
                For My Dearest Nandi
              </p>
              <p className="mt-3 text-sm tracking-wide text-[#f8d7df]/80">
                Click the wax seal to open your letter
              </p>

              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#f5deb3]/35 bg-[#881337]/40 px-5 py-2 text-xs font-medium tracking-[0.2em] text-[#f5deb3] uppercase transition group-hover:bg-[#881337]/70">
                <MailOpen className="h-3.5 w-3.5" />
                <span>Open Letter</span>
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 36, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card-warm relative overflow-hidden rounded-3xl p-7 sm:p-12"
            >
              {/* Subtle corner filigree */}
              <div className="pointer-events-none absolute top-4 right-4 text-[#f5deb3]/25">
                <Sparkles className="h-7 w-7" />
              </div>

              <motion.p
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="font-handwritten text-3xl text-[#fda4af] sm:text-4xl"
              >
                {LOVE_LETTER.salutation}
              </motion.p>

              <div className="mt-6 space-y-5 text-base leading-relaxed text-[#fdf2f4]/90 sm:text-lg sm:leading-8">
                {LOVE_LETTER.paragraphs.map((para, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.32 + idx * 0.18, duration: 0.6 }}
                    className={
                      idx === LOVE_LETTER.paragraphs.length - 1
                        ? "font-serif-editorial text-gradient-gold pt-2 text-2xl font-semibold italic sm:text-3xl"
                        : ""
                    }
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.95, duration: 0.6 }}
                className="mt-9 flex flex-wrap items-end justify-between gap-4 border-t border-[#e8b4b8]/20 pt-6"
              >
                <div>
                  <p className="text-xs tracking-[0.2em] text-[#e8b4b8]/75 uppercase">
                    {LOVE_LETTER.signature}
                  </p>
                  <p className="font-handwritten mt-1 text-3xl text-[#f5deb3]">
                    {LOVE_LETTER.signatureName}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="cursor-pointer rounded-full border border-[#e8b4b8]/25 bg-white/5 px-4 py-2 text-xs tracking-wider text-[#e8b4b8] uppercase transition hover:bg-white/10 hover:text-[#f5deb3]"
                >
                  Fold Letter
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
