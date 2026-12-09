"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Galaxy from "./Galaxy";

export default function Hero() {
  const career = ["INFOLANZE", "SERVIOTS"];
  const [showSecond, setShowSecond] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowSecond(true), 1600);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 md:pt-32"
      style={{
        background:
          "radial-gradient(ellipse at 78% 48%, rgba(81, 105, 164, 0.12), transparent 38%), linear-gradient(110deg, #11110e 0%, #090909 54%, #10111a 100%)",
      }}
    >
      <Galaxy
        mouseRepulsion
        mouseInteraction
        density={1}
        glowIntensity={0.28}
        saturation={0}
        hueShift={140}
        twinkleIntensity={0.28}
        rotationSpeed={0.08}
        repulsionStrength={1.6}
        autoCenterRepulsion={0}
        starSpeed={0.4}
        speed={0.9}
      />

      <div className="container relative z-10 mx-auto px-6">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/55"
          >
            <span className="h-px w-8 bg-brand-yellow" />
            Full Stack + Mobile Engineer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="text-[clamp(3.2rem,8vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.06em]"
          >
            Meet Agrawal
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/70 md:text-xl"
          >
            I design and ship production web and mobile products — clean
            interfaces, reliable APIs, and delivery that holds up in real
            business use.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="interactive rounded-full bg-brand-yellow px-6 py-3 text-sm font-semibold text-black"
            >
              View selected work
            </a>
            <a
              href="mailto:agrawalmeet659@gmail.com"
              className="interactive rounded-full border border-white/15 px-6 py-3 text-sm text-white/85 hover:border-white/40"
            >
              Get in touch
            </a>
            <a
              href="/Meet-Agrawal-Resume.pdf"
              download
              className="interactive rounded-full border border-brand-yellow/30 px-6 py-3 text-sm text-brand-yellow hover:bg-brand-yellow/10"
            >
              Download CV
            </a>
          </motion.div>

          <div className="mt-12 flex flex-wrap items-center gap-3 text-sm text-white/55">
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5">
              {career[0]}
            </span>
            <span className="text-brand-yellow">→</span>
            <AnimatePresence>
              {showSecond && (
                <motion.span
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-full border border-brand-yellow/25 bg-brand-yellow/10 px-4 py-1.5 text-brand-yellow"
                >
                  {career[1]}
                </motion.span>
              )}
            </AnimatePresence>
            <span>Jan 2025 — Present</span>
          </div>
        </div>
      </div>
    </section>
  );
}
