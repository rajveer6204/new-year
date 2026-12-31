import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import AmbientEffects from "./components/AmbientEffects";
import FireworksCanvas from "./components/FireworksCanvas";
import OpeningScreen from "./components/OpeningScreen";
import HeroSection from "./components/HeroSection";
import LoveLetterSection from "./components/LoveLetterSection";
import MemoriesSection from "./components/MemoriesSection";
import SpecialReasonsSection from "./components/SpecialReasonsSection";
import GiftBoxSection from "./components/GiftBoxSection";
import FinalSection from "./components/FinalSection";

const NAV_ITEMS = [
  { label: "Top", href: "#hero" },
  { label: "Letter", href: "#love-letter" },
  { label: "Memories", href: "#memories" },
  { label: "Special", href: "#reasons" },
  { label: "Surprise", href: "#surprise" },
];

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [burstSignal, setBurstSignal] = useState(0);

  const triggerFireworksBurst = () => {
    setBurstSignal((prev) => prev + 1);
  };

  const handleOpenSurprise = () => {
    setHasEntered(true);
    setTimeout(() => {
      triggerFireworksBurst();
    }, 350);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#07040a] text-[#fdf2f4]">
      <AmbientEffects dense={!hasEntered} />
      <FireworksCanvas
        active={hasEntered}
        burstSignal={burstSignal}
        intensity="normal"
      />

      <AnimatePresence mode="wait">
        {!hasEntered && (
          <OpeningScreen key="opening" onOpen={handleOpenSurprise} />
        )}
      </AnimatePresence>

      {hasEntered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative z-10"
        >
          {/* Floating Glassmorphic Navigation Pill */}
          <header className="fixed top-4 left-1/2 z-40 -translate-x-1/2">
            <nav
              aria-label="Section navigation"
              className="glass-card flex items-center gap-1 rounded-full px-3 py-1.5 sm:gap-2 sm:px-5 sm:py-2"
            >
              <Heart className="mr-1 hidden h-3.5 w-3.5 fill-[#fda4af] text-[#fda4af] sm:inline-block" />
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wider text-[#f8d7df]/85 uppercase transition hover:bg-white/10 hover:text-[#f5deb3] sm:px-3 sm:text-xs"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </header>

          <main>
            <HeroSection onCelebrateBurst={triggerFireworksBurst} />
            <LoveLetterSection />
            <MemoriesSection />
            <SpecialReasonsSection />
            <GiftBoxSection onOpenGift={triggerFireworksBurst} />
          </main>

          <FinalSection onHugBurst={triggerFireworksBurst} />
        </motion.div>
      )}
    </div>
  );
}
