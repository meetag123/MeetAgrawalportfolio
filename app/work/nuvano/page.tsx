"use client";
import { motion } from "framer-motion";
import AnimatedLink from "../../../components/AnimatedLink";

export default function Nuvano() {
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
        <h1 className="mt-4 text-6xl font-extrabold">Nuvano</h1>
        <p className="mt-6 text-lg text-white/80">
          Nuvano centers on team operations and workforce coordination, where
          clean dashboards and transparent workflows matter most. The work
          focused on creating a product experience that makes operational
          activity easier to understand and act on.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3 text-sm text-white/75">
          <div className="bg-black/40 border border-white/5 rounded p-4">
            <span className="text-white/55 block mb-2">Focus</span>Operational
            UX and dashboards
          </div>
          <div className="bg-black/40 border border-white/5 rounded p-4">
            <span className="text-white/55 block mb-2">Outcome</span>Simpler
            visibility for teams and managers
          </div>
          <div className="bg-black/40 border border-white/5 rounded p-4">
            <span className="text-white/55 block mb-2">Stack</span>React,
            workflows, API-driven UI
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
