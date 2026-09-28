"use client";
import { motion } from "framer-motion";
import AnimatedLink from "../../../components/AnimatedLink";

export default function MahaRoyal() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container px-6 max-w-4xl"
      >
        <p className="text-sm uppercase tracking-[0.35em] text-brand-yellow">
          Case Study
        </p>
        <h1 className="mt-4 text-6xl font-extrabold">Maha Royal</h1>
        <p className="mt-6 text-lg text-white/80">
          Maha Royal is an agritech and sustainability-driven brand experience
          focused on agriculture, export readiness, and a premium visual
          identity. The work centered on creating a polished, trustworthy
          digital presence that communicates business value and market
          credibility.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3 text-sm text-white/75">
          <div className="bg-black/40 border border-white/5 rounded p-4">
            <span className="text-white/55 block mb-2">Focus</span>Brand-led
            frontend experience
          </div>
          <div className="bg-black/40 border border-white/5 rounded p-4">
            <span className="text-white/55 block mb-2">Outcome</span>Clearer
            storytelling and conversion path
          </div>
          <div className="bg-black/40 border border-white/5 rounded p-4">
            <span className="text-white/55 block mb-2">Stack</span>React,
            Next.js, responsive UI
          </div>
        </div>
        <div className="mt-8">
          <AnimatedLink
            href="/work"
            className="px-4 py-2 bg-brand-yellow text-black rounded"
          >
            Back to Work
          </AnimatedLink>
        </div>
      </motion.div>
    </main>
  );
}
