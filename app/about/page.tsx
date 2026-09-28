"use client";
import { motion } from "framer-motion";
import AnimatedLink from "../../components/AnimatedLink";

export default function AboutPage() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container px-6"
      >
        <h1 className="text-6xl font-extrabold">About — Meet Agrawal</h1>
        <p className="mt-6 max-w-2xl text-white/80">
          I am a full-stack web developer focused on building responsive,
          user-friendly digital products across frontend, backend, and
          deployment workflows. My experience spans React and Next.js
          interfaces, Node.js APIs, database-driven product work, and
          cloud-hosted delivery.
        </p>
        <div className="mt-8">
          <AnimatedLink
            href="/"
            className="px-4 py-2 bg-brand-yellow text-black rounded"
          >
            Back Home
          </AnimatedLink>
        </div>
      </motion.div>
    </main>
  );
}
