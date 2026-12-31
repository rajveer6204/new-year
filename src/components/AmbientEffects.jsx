import React, { useMemo } from "react";
import { motion } from "framer-motion";

export default function AmbientEffects({ dense = false }) {
  const stars = useMemo(() => {
    const count = dense ? 55 : 38;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 37 + 13) % 100}%`,
      top: `${(i * 53 + 7) % 100}%`,
      size: (i % 3) + 1.5,
      delay: (i % 7) * 0.6,
      duration: 2.8 + (i % 4) * 0.9,
      isGold: i % 3 === 0,
    }));
  }, [dense]);

  const floatingHearts = useMemo(() => {
    const count = dense ? 16 : 11;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 29 + 6) % 94 + 3}%`,
      size: 12 + (i % 4) * 5,
      delay: i * 1.15,
      duration: 11 + (i % 5) * 2.5,
      drift: (i % 2 === 0 ? 1 : -1) * (18 + (i % 3) * 12),
      opacity: 0.14 + (i % 3) * 0.08,
    }));
  }, [dense]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Ambient romantic radial glows */}
      <div
        className="absolute -top-40 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(136,19,55,0.65) 0%, rgba(76,5,25,0.3) 50%, transparent 75%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full opacity-20 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(245,222,179,0.45) 0%, rgba(232,180,184,0.2) 50%, transparent 75%)",
        }}
      />
      <div
        className="absolute top-1/2 -left-24 h-[380px] w-[380px] rounded-full opacity-20 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(253,164,175,0.35) 0%, transparent 70%)",
        }}
      />

      {/* Twinkling stars */}
      {stars.map((star) => (
        <motion.span
          key={`star-${star.id}`}
          className="absolute rounded-full"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.isGold ? "#f5deb3" : "#fbcfe8",
            boxShadow: star.isGold
              ? "0 0 10px rgba(245,222,179,0.85)"
              : "0 0 8px rgba(253,164,175,0.75)",
          }}
          animate={{
            opacity: [0.15, 0.95, 0.2],
            scale: [0.8, 1.35, 0.8],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Floating translucent hearts */}
      {floatingHearts.map((heart) => (
        <motion.div
          key={`heart-${heart.id}`}
          className="absolute -bottom-10 select-none"
          style={{
            left: heart.left,
            fontSize: `${heart.size}px`,
            color: heart.id % 2 === 0 ? "#fda4af" : "#f5deb3",
            filter: "drop-shadow(0 0 8px rgba(253,164,175,0.4))",
          }}
          initial={{ y: 0, x: 0, opacity: 0, scale: 0.7 }}
          animate={{
            y: "-115vh",
            x: [0, heart.drift, -heart.drift * 0.6, heart.drift * 0.4],
            opacity: [0, heart.opacity, heart.opacity, 0],
            scale: [0.7, 1, 0.95, 0.8],
            rotate: [0, 10, -10, 6],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
          }}
        >
          ♥
        </motion.div>
      ))}
    </div>
  );
}
