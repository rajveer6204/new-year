import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ChevronDown, Heart } from "lucide-react";

function getTimeUntil2027() {
  const target = new Date("2027-01-01T00:00:00").getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return {
      isNewYear: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    isNewYear: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function HeroSection({ onCelebrateBurst }) {
  const [countdown, setCountdown] = useState(getTimeUntil2027);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getTimeUntil2027());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: countdown.days },
    { label: "Hours", value: countdown.hours },
    { label: "Minutes", value: countdown.minutes },
    { label: "Seconds", value: countdown.seconds },
  ];

  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 pt-20 pb-16 text-center sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex max-w-4xl flex-col items-center"
      >
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#f5deb3]/30 bg-[#2d0819]/65 px-5 py-2 text-xs font-medium tracking-[0.22em] text-[#f5deb3] uppercase backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-[#f5deb3]" />
          <span>Midnight Celebration • 2027</span>
        </div>

        <p className="font-handwritten mb-2 text-3xl text-[#fda4af] sm:text-4xl">
          For my dearest Nandi,
        </p>

        <h1 className="font-serif-editorial text-gradient-gold text-5xl leading-[1.08] font-semibold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          Happy New Year 2027, My Love ❤️
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-[#f8d7df]/85 sm:text-lg md:text-xl"
        >
          Another year, another 365 chances to love you, care for you, and make
          beautiful memories together.
        </motion.p>

        {/* Live Countdown or Celebratory Midnight Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="glass-card-warm mt-10 w-full max-w-2xl rounded-3xl p-6 sm:p-8"
        >
          {countdown.isNewYear ? (
            <div className="flex flex-col items-center gap-3 py-2">
              <div className="flex items-center gap-2 text-[#f5deb3]">
                <Sparkles className="h-5 w-5 animate-pulse" />
                <span className="text-xs font-semibold tracking-[0.25em] uppercase">
                  It&apos;s Official
                </span>
                <Sparkles className="h-5 w-5 animate-pulse" />
              </div>
              <p className="font-serif-editorial text-gradient-rose text-3xl font-semibold sm:text-4xl">
                Welcome to 2027, Nandi — Together Forever ✨
              </p>
              <p className="text-sm text-[#e8b4b8]/90">
                May every single second of this year shine as brightly as you do.
              </p>
            </div>
          ) : (
            <div>
              <p className="mb-5 text-xs font-medium tracking-[0.25em] text-[#f5deb3]/90 uppercase">
                Counting Every Heartbeat Until 2027
              </p>
              <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
                {units.map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center justify-center rounded-2xl border border-[#e8b4b8]/20 bg-[#0d0410]/65 px-2 py-3.5 sm:py-4"
                  >
                    <span className="font-serif-editorial text-gradient-gold text-3xl font-bold tabular-nums sm:text-5xl">
                      {String(unit.value).padStart(2, "0")}
                    </span>
                    <span className="mt-1 text-[10px] font-medium tracking-[0.2em] text-[#fda4af]/80 uppercase sm:text-xs">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onCelebrateBurst}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f5deb3]/35 bg-[#881337]/50 px-5 py-2.5 text-xs font-medium tracking-wider text-[#f5deb3] uppercase transition hover:bg-[#881337]/80 hover:shadow-[0_0_25px_rgba(245,222,179,0.3)]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Launch Fireworks</span>
            </button>
            <a
              href="#love-letter"
              className="inline-flex items-center gap-2 rounded-full border border-[#fda4af]/30 bg-white/5 px-5 py-2.5 text-xs font-medium tracking-wider text-[#fdf2f4] uppercase transition hover:bg-white/10"
            >
              <Heart className="h-3.5 w-3.5 fill-[#fda4af] text-[#fda4af]" />
              <span>Read My Letter</span>
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#love-letter"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="mt-14 inline-flex flex-col items-center gap-1.5 text-xs tracking-[0.2em] text-[#e8b4b8]/70 uppercase transition hover:text-[#f5deb3]"
      >
        <span>Scroll Down</span>
        <ChevronDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}
