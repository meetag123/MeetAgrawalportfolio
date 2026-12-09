"use client";
import { motion } from "framer-motion";
import { experience } from "../data/experience";

export default function Experience() {
  const roles = [...experience].reverse();

  return (
    <section id="experience" className="relative z-10 py-24">
      <div className="container mx-auto px-6">
        <div className="mb-14 max-w-2xl">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-yellow">
            Career
          </p>
          <h3 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Experience
          </h3>
          <p className="mt-4 max-w-lg text-white/55">
            Two years delivering product work across web, APIs, and mobile —
            from first role to current full-stack ownership.
          </p>
        </div>

        <div className="relative">
          <div className="absolute bottom-4 left-4 top-4 hidden w-px bg-gradient-to-b from-brand-yellow/70 via-white/15 to-transparent md:block" />

          <div className="space-y-6">
            {roles.map((role, index) => {
              const current = role.company === "Serviots";
              return (
                <motion.article
                  key={role.company}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="relative md:pl-14"
                >
                  <span
                    className={`absolute left-[9px] top-8 hidden h-3.5 w-3.5 rounded-full border-2 md:block ${
                      current
                        ? "border-brand-yellow bg-brand-yellow shadow-[0_0_16px_rgba(255,212,0,0.55)]"
                        : "border-white/40 bg-[#090909]"
                    }`}
                  />

                  <div
                    className={`rounded-2xl border p-6 md:p-8 ${
                      current
                        ? "border-brand-yellow/25 bg-brand-yellow/[0.05]"
                        : "border-white/10 bg-white/[0.03]"
                    }`}
                  >
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h4 className="text-xl font-semibold md:text-2xl">
                            {role.role}
                          </h4>
                          {current && (
                            <span className="rounded-full border border-brand-yellow/30 bg-brand-yellow/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-yellow">
                              Current
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-white/70">{role.company}</p>
                      </div>
                      <p className="shrink-0 text-sm text-white/45 md:pt-1">
                        {role.dates}
                      </p>
                    </div>

                    <p className="mt-5 max-w-3xl leading-relaxed text-white/70">
                      {role.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {role.technologies?.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
