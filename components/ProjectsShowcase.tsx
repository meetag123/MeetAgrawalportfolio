"use client";
import Link from "next/link";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectsShowcase() {
  const featured = projects.slice(0, 3);

  return (
    <section id="projects" className="relative z-10 py-24">
      <div className="container mx-auto px-6">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-yellow">
            Work
          </p>
          <h3 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Selected projects
          </h3>
          <p className="mt-4 text-white/55">
            Product work across 3D experiences, brand platforms, and operations.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            href="/work"
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white/85 transition-colors hover:border-brand-yellow/50 hover:text-brand-yellow"
          >
            Show more
          </Link>
        </div>
      </div>
    </section>
  );
}
