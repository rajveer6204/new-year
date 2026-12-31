import React from "react";
import { motion } from "framer-motion";
import { Heart, Camera } from "lucide-react";
import { MEMORIES } from "../data/content";

export default function MemoriesSection() {
  return (
    <section
      id="memories"
      className="relative z-10 mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Shared SVG heart clipPath (normalized 0..1 coordinates) */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="romantic-heart-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.5,0.88 C 0.5,0.88 0.06,0.61 0.06,0.32 C 0.06,0.16 0.19,0.06 0.32,0.06 C 0.41,0.06 0.47,0.11 0.5,0.18 C 0.53,0.11 0.59,0.06 0.68,0.06 C 0.81,0.06 0.94,0.16 0.94,0.32 C 0.94,0.61 0.5,0.88 0.5,0.88 Z" />
          </clipPath>
        </defs>
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="mb-14 text-center"
      >
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.25em] text-[#f5deb3] uppercase">
          <Camera className="h-3.5 w-3.5" />
          <span>Captured Moments</span>
        </span>
        <h2 className="font-serif-editorial text-gradient-gold mt-3 text-4xl font-semibold sm:text-5xl">
          Our Beautiful Memories
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#f8d7df]/75 sm:text-base">
          Every laugh, every glance, and every quiet moment with you is a
          treasure I hold close to my heart.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {MEMORIES.map((memory, index) => (
          <motion.article
            key={memory.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: index * 0.08 }}
            whileHover={{ y: -6 }}
            className="glass-card group flex flex-col items-center rounded-3xl p-6 text-center transition-all duration-300 hover:border-[#f5deb3]/40 hover:shadow-[0_20px_50px_rgba(136,19,55,0.35)]"
          >
            {/* Heart-shaped frame wrapper */}
            <div className="relative flex h-60 w-60 items-center justify-center sm:h-64 sm:w-64">
              {/* Soft glowing heart aura behind frame */}
              <div className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[#be185d]/30 via-[#fda4af]/20 to-[#f5deb3]/25 opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

              {/* Decorative outer heart stroke */}
              <svg
                viewBox="0 0 100 100"
                className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_0_12px_rgba(245,222,179,0.35)]"
                aria-hidden="true"
              >
                <path
                  d="M 50,88 C 50,88 6,61 6,32 C 6,16 19,6 32,6 C 41,6 47,11 50,18 C 53,11 59,6 68,6 C 81,6 94,16 94,32 C 94,61 50,88 50,88 Z"
                  fill="none"
                  stroke="url(#heartStrokeGrad)"
                  strokeWidth="1.4"
                  opacity="0.85"
                />
                <defs>
                  <linearGradient id="heartStrokeGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f5deb3" />
                    <stop offset="50%" stopColor="#fda4af" />
                    <stop offset="100%" stopColor="#e8b4b8" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Clipped Image */}
              <div
                className="h-full w-full overflow-hidden"
                style={{ clipPath: "url(#romantic-heart-clip)" }}
              >
                <img
                  src={memory.image}
                  alt={memory.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
            </div>

            {/* Tag & Date */}
            <div className="mt-3 flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#f5deb3]/90 uppercase">
              <Heart className="h-3 w-3 fill-[#fda4af] text-[#fda4af]" />
              <span>{memory.date}</span>
            </div>

            {/* Romantic Caption */}
            <p className="font-serif-editorial mt-2.5 text-lg leading-snug text-[#fdf2f4]/95 italic sm:text-xl">
              &ldquo;{memory.caption}&rdquo;
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
