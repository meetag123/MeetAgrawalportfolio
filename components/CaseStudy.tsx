import { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Project, projects } from "../data/projects";
import { profile } from "../data/profile";
import BrowserFrame from "./BrowserFrame";
import Reveal from "./Reveal";

export default function CaseStudy({
  project,
  children,
}: {
  project: Project;
  /** Shown in place of the site capture, e.g. an interactive demo */
  children?: ReactNode;
}) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const facts = [
    ["Role", project.role],
    ["Year", project.year],
    ["Focus", project.focus],
    ["Outcome", project.outcome],
    ["Built with", project.technologies?.join(", ")],
  ].filter(([, value]) => value);

  return (
    <main className="pb-20 pt-28 md:pt-36">
      <div className="wrap">
        <Reveal>
          <Link href="/work" className="link-draw text-white/75 hover:text-white">
            All projects
          </Link>
          <h1 className="mt-6 font-display text-[clamp(3rem,8vw,6.5rem)] font-bold leading-[0.98] tracking-[-0.045em]">
            {project.title}
          </h1>
          <p className="mt-6 max-w-[46rem] text-xl leading-relaxed text-white/80">
            {project.overview || project.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Open live site
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            )}
            <a href={`mailto:${profile.email}`} className="btn btn-ghost">
              Discuss a similar project
            </a>
          </div>
        </Reveal>

        {(children || project.image) && (
          <Reveal delay={0.12} className="mt-12 md:mt-16">
            {children || (
              <BrowserFrame
                src={project.image!}
                alt={`${project.title} website home page`}
                sizes="(min-width: 1240px) 1176px, 94vw"
                priority
              />
            )}
          </Reveal>
        )}

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] md:text-4xl">
              What I delivered
            </h2>
            <ul className="mt-6 border-b border-white/15">
              {project.highlights?.map((highlight, index) => (
                <li key={highlight}>
                  <Reveal delay={index * 0.06}>
                    <p className="border-t border-white/15 py-6 text-xl leading-snug">
                      {highlight}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
          <dl className="space-y-6 self-start rounded-3xl bg-brand-panel p-7 md:p-9">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-[15px] text-white/65">{label}</dt>
                <dd className="mt-1 text-lg">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Link
          href={`/work/${next.slug}`}
          className="group mt-20 flex items-center justify-between gap-6 rounded-3xl bg-brand-yellow p-7 text-brand-black transition-transform duration-300 hover:-translate-y-1 md:mt-28 md:p-12"
        >
          <span>
            <span className="block text-lg text-black/75">Next project</span>
            <span className="mt-1 block font-display text-4xl font-bold tracking-[-0.04em] md:text-6xl">
              {next.title}
            </span>
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:h-16 md:w-16"
          />
        </Link>
      </div>
    </main>
  );
}
