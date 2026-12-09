"use client";
import { Project } from "../data/projects";
import { motion } from "framer-motion";

export default function ProjectCard({ project }: { project: Project }) {
  const href = project.url || `/work/${project.slug}`;
  const external = Boolean(project.url);

  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="group block h-full"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
    >
      <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.05]">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-white/40">
          <span>{project.category || "Project"}</span>
          <span>{project.year || "—"}</span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <h4 className="text-2xl font-semibold tracking-tight">{project.title}</h4>
          <span className="mt-1 text-brand-yellow transition-transform duration-300 group-hover:translate-x-0.5">
            →
          </span>
        </div>

        <p className="mt-2 text-sm text-white/45">{project.role}</p>
        <p className="mt-4 flex-1 leading-relaxed text-white/70">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {(project.technologies || []).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/65"
            >
              {tech}
            </span>
          ))}
        </div>
      </article>
    </motion.a>
  );
}
