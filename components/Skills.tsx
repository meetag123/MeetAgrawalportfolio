"use client";
import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Responsive UI",
    ],
    accent: "from-yellow-400/20 via-yellow-500/10 to-transparent",
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express",
      "REST APIs",
      "MongoDB",
      "JWT",
      "API Integration",
    ],
    accent: "from-cyan-400/20 via-sky-500/10 to-transparent",
  },
  {
    title: "Mobile",
    skills: [
      "React Native",
      "Expo",
      "Cross-platform UI",
      "Mobile UX",
      "App workflows",
    ],
    accent: "from-fuchsia-500/20 via-violet-500/10 to-transparent",
  },
  {
    title: "Cloud & Tools",
    skills: [
      "AWS",
      "Vercel",
      "Hostinger",
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Figma",
    ],
    accent: "from-emerald-400/20 via-green-500/10 to-transparent",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-yellow">
            Core strengths
          </p>
          <h3 className="mt-4 text-4xl font-bold md:text-5xl">
            Skills & Technologies
          </h3>
        </div>

        <div className="space-y-8">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-r ${group.accent}`}
              />
              <div className="relative p-6 md:p-8">
                <div className="mb-5 text-sm uppercase tracking-[0.22em] text-white/60">
                  {group.title}
                </div>
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-sm font-medium text-white/90 shadow-[0_0_25px_rgba(255,255,255,0.04)] backdrop-blur-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
