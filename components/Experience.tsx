"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experience } from "../data/experience";
import Reveal from "./Reveal";

const roles = [...experience].reverse();

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.6"],
  });
  const drawn = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.7fr]">
        <Reveal className="self-start lg:sticky lg:top-28">
          <h2 className="h-section">Where I have worked</h2>
        </Reveal>

        <ol ref={ref} className="relative space-y-16 pl-8 md:pl-12">
          <div aria-hidden="true" className="absolute bottom-0 left-[5px] top-3 w-0.5 bg-white/15">
            <motion.div
              style={{ scaleY: drawn }}
              className="h-full origin-top bg-brand-yellow"
            />
          </div>
          {roles.map((role) => (
            <li key={role.company} className="relative">
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -30% 0px" }}
                transition={{ type: "spring", stiffness: 260, damping: 14 }}
                className="absolute -left-8 top-3 h-3 w-3 rounded-full bg-brand-yellow ring-4 ring-brand-black md:-left-12"
              />
              <Reveal>
                <p className="text-white/70">{role.dates}</p>
                <h3 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] md:text-4xl">
                  {role.company}
                </h3>
                <p className="mt-2 text-lg">{role.role}</p>
                <p className="mt-5 max-w-[42rem] text-lg leading-relaxed text-white/75">
                  {role.summary}
                </p>
                <p className="mt-4 text-[15px] text-white/65">
                  {role.technologies?.join(", ")}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
