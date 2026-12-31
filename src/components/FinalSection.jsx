import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

export default function FinalSection({ onHugBurst }) {
  const [hugCount, setHugCount] = useState(0);
  const [floatingHugs, setFloatingHugs] = useState([]);

  const handleSendHugs = () => {
    setHugCount((prev) => prev + 1);
    onHugBurst?.();

    const batch = Array.from({ length: 12 }, (_, idx) => ({
      id: `${Date.now()}-${idx}`,
      x: (Math.random() - 0.5) * 260,
      y: -(120 + Math.random() * 180),
      rotate: (Math.random() - 0.5) * 40,
      symbol: idx % 3 === 0 ? "❤️" : idx % 3 === 1 ? "🤗" : "✨",
    }));

    setFloatingHugs((prev) => [...prev.slice(-24), ...batch]);
  };

  return (
    <footer
      id="finale"
      className="relative z-10 mx-auto max-w-4xl px-5 pt-20 pb-28 text-center sm:px-8 sm:pt-28 sm:pb-36"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85 }}
        className="glass-card-warm relative overflow-hidden rounded-[2rem] px-6 py-14 sm:px-12 sm:py-20"
      >
        <div className="mb-5 inline-flex items-center gap-2 text-xs font-medium tracking-[0.25em] text-[#f5deb3] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          <span>2027 &amp; Always</span>
          <Sparkles className="h-3.5 w-3.5" />
        </div>

        <h2 className="font-serif-editorial text-gradient-gold text-3xl leading-snug font-semibold sm:text-5xl sm:leading-tight">
          Here&apos;s To Us, To Happiness, To Love, And To Beautiful Beginnings.
          ❤️
        </h2>

        <p className="font-handwritten mt-6 text-4xl text-[#fda4af] sm:text-5xl">
          Happy New Year 2027, Nandi!
        </p>

        {/* Interactive Hug Button + Floating Hug Particles */}
        <div className="relative mt-10 inline-flex flex-col items-center">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <AnimatePresence>
              {floatingHugs.map((item) => (
                <motion.span
                  key={item.id}
                  initial={{ opacity: 1, x: 0, y: 0, scale: 0.6 }}
                  animate={{
                    opacity: 0,
                    x: item.x,
                    y: item.y,
                    scale: 1.35,
                    rotate: item.rotate,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.35, ease: "easeOut" }}
                  className="absolute text-2xl select-none"
                >
                  {item.symbol}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>

          <motion.button
            type="button"
            onClick={handleSendHugs}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glow-button shimmer-sweep relative cursor-pointer overflow-hidden rounded-full px-8 py-4 text-base font-medium tracking-wide text-[#fff5f7] sm:px-10 sm:text-lg"
          >
            <span className="relative z-10">Send You A Million Hugs 🤗</span>
          </motion.button>

          <AnimatePresence>
            {hugCount > 0 && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-center gap-1.5 text-sm text-[#f5deb3]"
              >
                <Heart className="h-4 w-4 fill-[#fda4af] text-[#fda4af]" />
                <span>
                  {hugCount === 1
                    ? "1 million hugs delivered straight to your heart!"
                    : `${hugCount} million hugs delivered with endless love!`}
                </span>
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <p className="mt-10 text-xs tracking-[0.2em] text-[#e8b4b8]/55 uppercase">
        Made with endless love for Nandi • New Year 2027 ❤️
      </p>
    </footer>
  );
}
