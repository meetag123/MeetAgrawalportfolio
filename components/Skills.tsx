"use client";
import { motion } from "framer-motion";
import { Cloud, Code2, Server, Smartphone, type LucideIcon } from "lucide-react";

type SkillGroup = {
  title: string;
  index: string;
  skills: string[];
  icon: LucideIcon;
  accent: string;
  glow: string;
  span: string;
};

const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    index: "01",
    icon: Code2,
    span: "lg:col-span-7",
    accent: "#FFD400",
    glow: "rgba(255, 212, 0, 0.22)",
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
  },
  {
    title: "Backend",
    index: "02",
    icon: Server,
    span: "lg:col-span-5",
    accent: "#67E8F9",
    glow: "rgba(103, 232, 249, 0.2)",
    skills: ["Node.js", "Express", "REST APIs", "MongoDB", "JWT", "API Integration"],
  },
  {
    title: "Mobile",
    index: "03",
    icon: Smartphone,
    span: "lg:col-span-5",
    accent: "#E879F9",
    glow: "rgba(232, 121, 249, 0.2)",
    skills: ["React Native", "Expo", "Cross-platform UI", "Mobile UX", "App workflows"],
  },
  {
    title: "Cloud & Tools",
    index: "04",
    icon: Cloud,
    span: "lg:col-span-7",
    accent: "#6EE7B7",
    glow: "rgba(110, 231, 183, 0.18)",
    skills: ["AWS", "Vercel", "Hostinger", "Git", "GitHub", "Postman", "VS Code", "Figma"],
  },
];

const totalSkills = skillGroups.reduce((count, group) => count + group.skills.length, 0);

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 py-24">
      <div className="container mx-auto px-6">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.28em] text-brand-yellow">
              Core strengths
            </p>
            <h3 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Skills & Technologies
            </h3>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-white/55 md:text-right">
            {totalSkills} tools across interface, API, mobile, and delivery —
            the stack behind the work.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
                style={{ ["--skill" as string]: group.accent }}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c0d] p-6 transition-colors duration-300 hover:border-white/20 md:p-7 ${group.span}`}
              >
                <div
                  className="pointer-events-none absolute -right-10 -top-16 h-44 w-44 rounded-full opacity-80 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: group.glow }}
                />
                <span className="pointer-events-none absolute -bottom-4 right-3 select-none text-[6.5rem] font-black leading-none tracking-tighter text-white/[0.045]">
                  {group.index}
                </span>
                <div
                  className="absolute inset-y-8 left-0 w-px"
                  style={{
                    background: `linear-gradient(180deg, transparent, ${group.accent}, transparent)`,
                  }}
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p
                      className="text-[11px] font-semibold uppercase tracking-[0.28em]"
                      style={{ color: group.accent }}
                    >
                      {group.index}
                    </p>
                    <h4 className="mt-2 text-2xl font-semibold tracking-tight">
                      {group.title}
                    </h4>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/40">
                      {group.skills.length} in this stack
                    </p>
                  </div>
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border"
                    style={{
                      color: group.accent,
                      borderColor: `${group.accent}40`,
                      backgroundColor: `${group.accent}14`,
                      boxShadow: `0 0 24px ${group.glow}`,
                    }}
                  >
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  </div>
                </div>

                <div className="relative mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-black/45 px-3.5 py-1.5 text-sm font-medium text-white/85 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[color:var(--skill)] hover:bg-white/[0.06] hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
