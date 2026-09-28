"use client";
import { Project } from "../data/projects";
import { motion } from "framer-motion";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.a
      href={project.url || "#"}
      target={project.url && project.url !== "#" ? "_blank" : undefined}
      rel={project.url && project.url !== "#" ? "noreferrer" : undefined}
      className="block group h-full"
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
    >
      <div className="relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-black/60 shadow-[0_0_30px_rgba(0,0,0,0.35)]">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.accent || "from-yellow-400/15 via-transparent to-transparent"}`}
        />
        <div className="relative p-6">
          <div className="flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.22em] text-white/55">
            <span>{project.category || "Project"}</span>
            <span>{project.year || "—"}</span>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <div className="text-2xl font-semibold leading-tight">
              {project.title}
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-brand-yellow transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              →
            </div>
          </div>

          <div className="mt-3 text-sm text-brand-yellow">{project.role}</div>
          <p className="mt-4 text-white/70 leading-relaxed">
            {project.description}
          </p>

          <div className="mt-5 space-y-2">
            {(project.highlights || []).slice(0, 3).map((item) => (
              <div key={item} className="flex gap-2 text-sm text-white/75">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-yellow" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {(project.technologies || []).map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/80"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.a>
  );
}
