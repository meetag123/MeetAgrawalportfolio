"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import OrbitalBalls from "./OrbitalBalls";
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
      className="relative min-h-screen overflow-hidden flex items-center pt-28 md:pt-32"
      style={{
        background:
          "radial-gradient(ellipse at 78% 48%, rgba(81, 105, 164, 0.12), transparent 38%), linear-gradient(110deg, #11110e 0%, #090909 54%, #10111a 100%)",
      }}
    >
      <Galaxy
        mouseRepulsion
        mouseInteraction
        density={1}
        glowIntensity={0.3}
        saturation={0}
        hueShift={140}
        twinkleIntensity={0.3}
        rotationSpeed={0.1}
        repulsionStrength={2}
        autoCenterRepulsion={0}
        starSpeed={0.5}
        speed={1}
      />

      <OrbitalBalls />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-amber-200/80"
          >
            <span className="h-px w-8 bg-amber-300" />
            Full Stack + Mobile Engineer
          </motion.div>
          <div className="overflow-hidden">
            <motion.h1 className="text-[clamp(4rem,10vw,11rem)] leading-[0.82] font-extrabold tracking-[-0.08em] text-white">
              <motion.span
                initial={{ y: 70, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 1.05, ease: "easeOut" }}
                className="block"
              >
                MEET
              </motion.span>
              <motion.span
                initial={{ y: 70, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 1.42, ease: "easeOut" }}
                className="block bg-gradient-to-r from-white via-amber-100 to-amber-400 bg-clip-text text-transparent"
              >
                AGRAWAL
              </motion.span>
            </motion.h1>
          </div>

          <div className="mt-4">
            <motion.div
              initial={{ y: 32, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, delay: 1.82, ease: "easeOut" }}
              className="max-w-[580px] text-[clamp(1.5rem,2.4vw,2.5rem)] font-semibold tracking-[-0.04em] text-white/95"
            >
              Full Stack Developer + Mobile App Developer
            </motion.div>
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, delay: 2.18, ease: "easeOut" }}
              className="mt-3 max-w-[540px] text-[clamp(1rem,1.3vw,1.35rem)] leading-relaxed text-white/70"
            >
              I bring 2 years of hands-on experience building responsive web
              products, scalable backend systems, and polished mobile-first
              experiences for real business use cases.
            </motion.div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 md:gap-6">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="interactive px-6 py-3 bg-brand-yellow text-black font-semibold rounded-md shadow-md"
            >
              VIEW MY WORK
            </motion.a>
            <motion.a
              href="mailto:agrawalmeet659@gmail.com"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="interactive px-6 py-3 border border-white/10 rounded-md"
            >
              LET'S TALK
            </motion.a>
            <motion.a
              href="/Meet-Agrawal-Resume.pdf"
              download
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="interactive px-6 py-3 border border-brand-yellow/30 text-brand-yellow rounded-md"
            >
              DOWNLOAD CV
            </motion.a>
          </div>

          <div className="mt-12 text-sm text-white/60 flex flex-wrap items-center gap-4">
            <motion.div
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="career-pill bg-black/40 border border-white/5 px-4 py-2 rounded"
            >
              {career[0]}
            </motion.div>
            <div className="text-brand-yellow font-mono">→</div>
            <AnimatePresence>
              {showSecond && (
                <motion.div
                  initial={{ y: -12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  className="career-pill bg-black/40 border border-white/5 px-4 py-2 rounded"
                >
                  {career[1]}
                </motion.div>
              )}
            </AnimatePresence>
            <div className="text-white/50 ml-2">Jan 2025 — Present</div>
          </div>
        </div>
      </div>
    </section>
  );
}
