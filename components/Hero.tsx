"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/profile";
import Galaxy from "./Galaxy";
import ProjectDeck from "./ProjectDeck";
import { ease } from "./Reveal";

const headline = ["I build web and", "mobile apps for", "growing", "businesses."];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-14 pt-24"
    >
      <Galaxy
        glowIntensity={0.28}
        hueShift={50}
        rotationSpeed={0.02}
        repulsionStrength={1.6}
        starSpeed={0.4}
        speed={0.9}
      />

      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.08fr_1fr] lg:gap-12">
        <div>
          <motion.p {...rise(0.05)} className="text-lg text-white/75">
            Meet Agrawal, full stack and mobile developer
          </motion.p>

          <h1
            aria-label={headline.join(" ")}
            className="mt-5 font-display text-[clamp(2.4rem,5.1vw,4.6rem)] font-bold leading-[1.02] tracking-[-0.04em]"
          >
            {headline.map((line, index) => (
              <span
                key={line}
                aria-hidden="true"
                className="-mb-[0.14em] block overflow-hidden pb-[0.14em]"
              >
                <motion.span
                  initial={{ y: "115%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.12 + index * 0.1, ease }}
                  className={`block ${index >= 2 ? "text-brand-yellow" : ""}`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            {...rise(0.5)}
            className="mt-6 max-w-[34rem] text-lg leading-relaxed text-white/75"
          >
            From the first screen to the API behind it. I have shipped pharmacy
            software, workforce tools and a 3D venue planner, and I run my own
            digital invitation business.
          </motion.p>

          <motion.div {...rise(0.62)} className="mt-9 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              Discuss your project
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a href="#projects" className="btn btn-ghost">
              See my work
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease }}
          className="min-w-0"
        >
          <ProjectDeck />
        </motion.div>
      </div>
    </section>
  );
}
