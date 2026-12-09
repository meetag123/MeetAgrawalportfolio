"use client";
import { motion } from "framer-motion";
import AnimatedLink from "../../../components/AnimatedLink";
import VenuePlanner from "../../../components/VenuePlanner";

export default function ClientPortal() {
  return (
    <main className="min-h-screen py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="container max-w-6xl px-6"
      >
        <p className="text-sm uppercase tracking-[0.28em] text-brand-yellow">
          Independent product · 2025
        </p>
        <h1 className="mt-4 text-5xl font-extrabold tracking-tight md:text-6xl">
          Client Portal
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/70">
          A 3D venue builder built independently with React, TypeScript,
          Three.js, and Node.js. Clients create a room, place furniture, and
          receive a quote from the layout — one flow from design to estimate.
        </p>

        <div className="mt-8 grid gap-4 text-sm md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <span className="mb-2 block text-white/40">Role</span>
            Independent full-stack + 3D
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <span className="mb-2 block text-white/40">Stack</span>
            Three.js, React, TypeScript, Node.js
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <span className="mb-2 block text-white/40">Flow</span>
            Venue → furniture → quote
          </div>
        </div>

        <VenuePlanner />

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="https://client-portal.nuvano.qzz.io/events/setup/custom/venue"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-semibold text-black"
          >
            Open live product
          </a>
          <AnimatedLink
            href="/work"
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/85"
          >
            Back to work
          </AnimatedLink>
        </div>
      </motion.div>
    </main>
  );
}
