import React, { useEffect, useRef } from "react";

const COLORS = [
  "#f5deb3", // Champagne gold
  "#e6c88a", // Rich gold
  "#fda4af", // Soft pink
  "#e8b4b8", // Rose gold
  "#fbcfe8", // Blush
  "#fb7185", // Romantic rose
  "#fff1f2", // Warm white
];

export default function FireworksCanvas({
  active = true,
  burstSignal = 0,
  intensity = "normal",
}) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rocketsRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const createBurst = (x, y, count = 48) => {
      const baseColor = COLORS[Math.floor(Math.random() * COLORS.length)];
      const secondaryColor = COLORS[Math.floor(Math.random() * COLORS.length)];

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
        const speed = 1.6 + Math.random() * 4.4;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012,
          radius: 1.4 + Math.random() * 2.1,
          color: i % 3 === 0 ? secondaryColor : baseColor,
          gravity: 0.042,
          drag: 0.982,
        });
      }
    };

    const launchRocket = (targetX, targetY) => {
      const startX =
        targetX ?? width * (0.15 + Math.random() * 0.7);
      const endY =
        targetY ?? height * (0.14 + Math.random() * 0.34);

      rocketsRef.current.push({
        x: startX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(6.5 + Math.random() * 3.5),
        targetY: endY,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    };

    // Expose burst helper on ref-bound function via custom event
    const handleBurstEvent = () => {
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          createBurst(
            width * (0.2 + Math.random() * 0.6),
            height * (0.18 + Math.random() * 0.35),
            64
          );
        }, i * 160);
      }
    };
    window.addEventListener("romantic-fireworks-burst", handleBurstEvent);

    let animId;
    let lastLaunch = 0;
    const launchInterval = intensity === "high" ? 950 : 1950;

    const animate = (timestamp) => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "lighter";

      if (active && timestamp - lastLaunch > launchInterval) {
        if (particlesRef.current.length < 280) {
          launchRocket();
        }
        lastLaunch = timestamp;
      }

      // Update rockets
      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.04;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.8) {
          createBurst(r.x, r.y, intensity === "high" ? 56 : 42);
          rocketsRef.current.splice(i, 1);
        }
      }

      // Update particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("romantic-fireworks-burst", handleBurstEvent);
    };
  }, [active, intensity]);

  useEffect(() => {
    if (burstSignal > 0) {
      window.dispatchEvent(new CustomEvent("romantic-fireworks-burst"));
    }
  }, [burstSignal]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
      aria-hidden="true"
    />
  );
}
