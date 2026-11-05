"use client";
import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { experience } from "../data/experience";
import Typewriter from "./Typewriter";

export default function About() {
  const infolanze = experience.find((e) => e.company === "Infolanze");
  const serviots = experience.find((e) => e.company === "Serviots");
  return (
    <section id="about" className="relative z-10 py-24">
      <div className="container relative mx-auto px-6">
        <div className="md:flex md:items-center md:gap-12">
          <div className="flex-1">
            <motion.h3
              initial={{ y: -40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-5xl font-extrabold leading-tight"
            >
              Full Stack
              <br />
              Web Developer
            </motion.h3>
            <motion.p
              initial={{ y: -20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-6 text-lg text-white/80 max-w-2xl"
            >
              I am a full-stack developer with 2 years of professional
              experience, building modern web and mobile interfaces, APIs, and
              scalable product features for business-critical applications. My
              work combines clean architecture, responsive UI, and practical
              delivery across client work.
            </motion.p>

            <motion.div
              initial={{ y: -16, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 flex flex-wrap items-center gap-4"
            >
              <div className="bg-black/50 border border-white/5 px-4 py-2 rounded">
                <div className="text-sm text-white/70">Experience</div>
                <div className="font-bold text-xl">2 Years</div>
              </div>
              <div className="bg-black/50 border border-white/5 px-4 py-2 rounded">
                <div className="text-sm text-white/70">Focus</div>
                <div className="font-bold text-xl">Full Stack + Mobile</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: -8, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-8"
            >
              <p className="text-white/70 max-w-2xl">
                I worked as a Full Stack Developer at{" "}
                <strong>
                  <Typewriter text="Infolanze" startDelay={0} />
                </strong>{" "}
                from <strong>{infolanze?.dates ?? "Mar 2024 — Jan 2025"}</strong>, and I am currently
                working as a{" "}
                <strong>Full Stack Developer + Mobile App Developer</strong> at{" "}
                <strong>
                  <Typewriter text="Serviots" startDelay={1400} />
                </strong>{" "}
                since <strong>Jan 2025</strong>.
              </p>
            </motion.div>
          </div>
          <div className="mt-10 md:mt-0 md:w-1/3">
            <div className="bg-gradient-to-br from-white/3 to-black p-6 rounded-lg border border-white/5">
              <div className="text-sm text-white/70">Contact</div>
              <div className="font-semibold mt-2">agrawalmeet659@gmail.com</div>
              <div className="text-white/70 mt-2">+91 9016578395</div>
              <div className="mt-4 flex flex-col gap-3">
                <a
                  href="/Meet-Agrawal-Resume.pdf"
                  download
                  className="inline-block px-4 py-2 bg-brand-yellow text-black rounded-sm text-center font-medium"
                >
                  Download CV
                </a>
                <a
                  href="mailto:agrawalmeet659@gmail.com"
                  className="inline-block px-4 py-2 border border-white/10 rounded-sm text-center"
                >
                  Get in touch
                </a>
                <a
                  href="https://www.linkedin.com/in/meet-agrawal-b82669258/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 border border-white/10 rounded-sm text-center hover:border-brand-yellow/60 hover:text-brand-yellow transition-colors"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  LinkedIn profile
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
