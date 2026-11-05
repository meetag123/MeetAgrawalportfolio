"use client";
import { motion } from "framer-motion";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 py-24">
      <div className="container mx-auto px-6">
        <motion.h3
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-8"
        >
          Experience
        </motion.h3>
        <div className="space-y-6">
          {experience.map((e, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 22, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: "easeOut" }}
              className={`exp-item relative overflow-hidden rounded-lg border p-6 transition-colors duration-300 ${
                e.company === "Serviots"
                  ? "border-brand-yellow/35 bg-brand-yellow/[0.06] shadow-[0_12px_40px_rgba(255,212,0,0.06)]"
                  : "border-white/10 bg-black/35 hover:border-white/20"
              }`}
            >
              {e.company === "Serviots" && (
                <div className="absolute inset-y-0 left-0 w-1 bg-brand-yellow/80" />
              )}
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="text-xl font-semibold">{e.role}</div>
                    {e.company === "Serviots" && (
                      <span className="inline-flex items-center gap-1.5 rounded-sm border border-brand-yellow/25 bg-brand-yellow/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-yellow">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
                        Current
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-white/70">
                    {e.company} —{" "}
                    <span className="text-white/60">{e.dates}</span>
                  </div>
                </div>
                <div className="text-sm leading-relaxed text-white/55 md:max-w-[48%] md:text-right">
                  {e.technologies?.join(" · ")}
                </div>
              </div>
              <p className="mt-4 max-w-4xl leading-relaxed text-white/75">
                {e.summary}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
