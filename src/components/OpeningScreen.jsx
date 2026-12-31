import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";

export default function OpeningScreen({ onOpen }) {
  return (
    <motion.div
      key="opening-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.08,
        filter: "blur(12px)",
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
      style={{
        background:
          "radial-gradient(circle at 50% 40%, #3d0618 0%, #190512 45%, #07040a 100%)",
      }}
    >
      {/* Decorative pulsing halo */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.28, 0.5, 0.28],
        }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute h-[340px] w-[340px] rounded-full blur-[90px] sm:h-[460px] sm:w-[460px]"
        style={{
          background:
            "radial-gradient(circle, rgba(253,164,175,0.45) 0%, rgba(245,222,179,0.22) 50%, transparent 75%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex max-w-2xl flex-col items-center"
      >
        {/* Top crest */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#f5deb3]/30 bg-[#2a0918]/60 px-4 py-1.5 text-xs font-medium tracking-[0.22em] text-[#f5deb3] uppercase backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#f5deb3]" />
          <span>For Nandi • New Year 2027</span>
          <Sparkles className="h-3.5 w-3.5 text-[#f5deb3]" />
        </motion.div>

        {/* Floating glowing heart emblem */}
        <motion.div
          animate={{ scale: [1, 1.09, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-[#fda4af]/35 bg-gradient-to-br from-[#881337]/70 to-[#240615]/80 shadow-[0_0_45px_rgba(253,164,175,0.35)]"
        >
          <Heart className="h-9 w-9 fill-[#fda4af] text-[#fda4af]" />
        </motion.div>

        {/* Main opening headline */}
        <h1 className="font-serif-editorial text-gradient-gold text-4xl leading-tight font-semibold tracking-wide sm:text-5xl md:text-6xl">
          Something Special Is Waiting For You...
        </h1>

        <p className="mt-5 max-w-md text-sm leading-relaxed text-[#f8d7df]/80 sm:text-base">
          A little piece of my heart, wrapped in stardust and midnight wishes,
          made just for you, <span className="font-semibold text-[#f5deb3]">Nandi</span>.
        </p>

        {/* Glowing CTA Button */}
        <motion.button
          type="button"
          onClick={onOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="glow-button shimmer-sweep relative mt-10 cursor-pointer overflow-hidden rounded-full px-8 py-4 text-base font-medium tracking-wide text-[#fff5f7] sm:px-10 sm:py-4.5 sm:text-lg"
        >
          <span className="relative z-10 flex items-center gap-2.5">
            <span>Open Your Surprise ❤️</span>
          </span>
        </motion.button>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.65 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-6 text-xs tracking-[0.2em] text-[#e8b4b8] uppercase"
        >
          Tap to begin our 2027 story
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
