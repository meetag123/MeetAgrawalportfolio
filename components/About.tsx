"use client";
import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { experience } from "../data/experience";

export default function About() {
  const infolanze = experience.find((e) => e.company === "Infolanze");
  const serviots = experience.find((e) => e.company === "Serviots");

  return (
    <section id="about" className="relative z-10 py-24">
      <div className="container mx-auto px-6">
        <div className="grid items-start gap-12 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-brand-yellow">
              About
            </p>
            <motion.h3
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="mt-4 text-4xl font-bold tracking-tight md:text-5xl"
            >
              Full stack developer
              <br />
              for product teams
            </motion.h3>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
              I build modern web and mobile products with a focus on clean
              architecture, responsive UI, and practical delivery. Two years of
              professional work across client platforms, APIs, and
              production-ready features.
            </p>

            <div className="mt-8 grid max-w-lg grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4">
                <div className="text-xs uppercase tracking-[0.18em] text-white/40">
                  Experience
                </div>
                <div className="mt-2 text-xl font-semibold">2 years</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4">
                <div className="text-xs uppercase tracking-[0.18em] text-white/40">
                  Focus
                </div>
                <div className="mt-2 text-xl font-semibold">Web + Mobile</div>
              </div>
            </div>

            <p className="mt-8 max-w-2xl text-white/55">
              Previously at {infolanze?.company} ({infolanze?.dates}). Currently
              at {serviots?.company} as Full Stack + Mobile App Developer since
              Jan 2025.
            </p>
          </div>

          <aside className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="text-xs uppercase tracking-[0.2em] text-white/40">
              Contact
            </div>
            <div className="mt-4 font-medium">agrawalmeet659@gmail.com</div>
            <div className="mt-2 text-white/60">+91 9016578395</div>
            <div className="mt-6 flex flex-col gap-2">
              <a
                href="/Meet-Agrawal-Resume.pdf"
                download
                className="rounded-full bg-brand-yellow px-4 py-2.5 text-center text-sm font-semibold text-black"
              >
                Download CV
              </a>
              <a
                href="mailto:agrawalmeet659@gmail.com"
                className="rounded-full border border-white/10 px-4 py-2.5 text-center text-sm hover:border-white/30"
              >
                Get in touch
              </a>
              <a
                href="https://www.linkedin.com/in/meet-agrawal-b82669258/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm hover:border-brand-yellow/50 hover:text-brand-yellow"
              >
                <Linkedin size={16} aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
