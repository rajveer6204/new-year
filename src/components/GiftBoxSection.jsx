import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Sparkles, Heart } from "lucide-react";

export default function GiftBoxSection({ onOpenGift }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (!opened) {
      setOpened(true);
      onOpenGift?.();
    }
  };

  return (
    <section
      id="surprise"
      className="relative z-10 mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mb-12"
      >
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.25em] text-[#f5deb3] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Midnight Surprise</span>
        </span>
        <h2 className="font-serif-editorial text-gradient-gold mt-3 text-4xl font-semibold sm:text-5xl">
          A Special Surprise For You
        </h2>
      </motion.div>

      <div className="mx-auto max-w-2xl">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="mystery-box"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{
                opacity: 0,
                scale: 1.15,
                transition: { duration: 0.45 },
              }}
              className="glass-card-warm relative flex flex-col items-center justify-center overflow-hidden rounded-3xl px-6 py-16 sm:py-20"
            >
              {/* Pulsing aura behind gift */}
              <motion.div
                animate={{
                  scale: [1, 1.25, 1],
                  opacity: [0.3, 0.65, 0.3],
                }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute h-56 w-56 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(245,222,179,0.45) 0%, rgba(253,164,175,0.25) 60%, transparent 100%)",
                }}
              />

              <motion.button
                type="button"
                onClick={handleOpen}
                aria-label="Open your special gift box"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, -2, 2, 0],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative z-10 flex h-36 w-36 cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-[#f5deb3]/55 bg-gradient-to-br from-[#9d174d] via-[#6b0f2b] to-[#2e0618] shadow-[0_0_50px_rgba(245,222,179,0.35)] sm:h-40 sm:w-40"
              >
                {/* Ribbon cross */}
                <div className="pointer-events-none absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-gradient-to-b from-[#f5deb3]/75 to-[#d4af37]/60" />
                <div className="pointer-events-none absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 bg-gradient-to-r from-[#f5deb3]/75 to-[#d4af37]/60" />

                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#f5deb3]/70 bg-[#2b0716]/90 shadow-lg">
                  <Gift className="h-8 w-8 text-[#f5deb3]" />
                </div>
              </motion.button>

              <p className="font-handwritten relative z-10 mt-8 text-3xl text-[#fda4af] sm:text-4xl">
                Tap the gift to unwrap it
              </p>
              <p className="relative z-10 mt-2 text-sm text-[#f8d7df]/75">
                A little wish waiting just beneath the ribbon for you, Nandi ✨
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="gift-revealed"
              initial={{ opacity: 0, scale: 0.85, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card-warm relative overflow-hidden rounded-3xl px-7 py-14 sm:px-12 sm:py-16"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 220 }}
                className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#f5deb3]/50 bg-[#881337]/70 shadow-[0_0_30px_rgba(245,222,179,0.4)]"
              >
                <Heart className="h-8 w-8 fill-[#fda4af] text-[#fda4af]" />
              </motion.div>

              <p className="font-serif-editorial text-gradient-gold text-2xl leading-snug font-semibold sm:text-4xl sm:leading-tight">
                &ldquo;One More Year, One More Chapter, And Hopefully A Million
                More Beautiful Memories With You. ❤️&rdquo;
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenGift?.()}
                  className="glow-button cursor-pointer rounded-full px-6 py-2.5 text-xs font-medium tracking-[0.2em] text-[#fff5f7] uppercase"
                >
                  More Fireworks ✨
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
