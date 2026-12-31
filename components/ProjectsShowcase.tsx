"use client";
import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Project, projects } from "../data/projects";
import BrowserFrame from "./BrowserFrame";
import Reveal from "./Reveal";
import VenueScene from "./VenueScene";

const featured = projects.slice(0, 3);

const themes = [
  { card: "bg-brand-yellow text-brand-black", body: "text-black/75", dark: false },
  { card: "bg-[#e6effa] text-brand-black", body: "text-black/70", dark: false },
  { card: "bg-[#1b1b1e] text-white", body: "text-white/75", dark: true },
];

function StackCard({
  project,
  index,
  progress,
}: {
  project: Project;
  index: number;
  progress: MotionValue<number>;
}) {
  const reduceMotion = useReducedMotion();
  const theme = themes[index % themes.length];
  // Earlier cards shrink back slightly as later ones slide over them (desktop)
  const target = reduceMotion ? 1 : 1 - (featured.length - 1 - index) * 0.045;
  const scale = useTransform(progress, [index / featured.length, 1], [1, target]);

  return (
    <div
      className="lg:sticky"
      style={{ top: `calc(5.5rem + ${index * 1.1}rem)` }}
    >
      <motion.article
        style={{ ["--stack" as string]: scale }}
        className={`grid origin-top overflow-hidden rounded-3xl lg:h-[min(36rem,calc(100vh-9.5rem))] lg:grid-cols-[1fr_1.25fr] lg:[transform:scale(var(--stack))] ${theme.card}`}
      >
        <div className="flex flex-col justify-between gap-8 p-6 md:p-10">
          <div>
            <p className={`text-[15px] ${theme.body}`}>{project.category}</p>
            <h3 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] md:text-5xl">
              {project.title}
            </h3>
            <p className={`mt-5 max-w-md text-lg leading-relaxed ${theme.body}`}>
              {project.description}
            </p>
            <p className={`mt-5 text-[15px] ${theme.body}`}>
              {project.technologies?.join(", ") || project.role}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href={`/work/${project.slug}`}
              className={`btn ${theme.dark ? "btn-primary" : "btn-dark"}`}
            >
              {project.image ? "Read case study" : "Try the demo"}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="link-draw font-semibold"
              >
                Open live site
              </a>
            )}
          </div>
        </div>

        <Link
          href={`/work/${project.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="group flex min-w-0 items-center px-6 pb-6 md:px-10 md:pb-10 lg:py-10 lg:pl-0"
        >
          {project.image ? (
            <BrowserFrame
              src={project.image}
              alt=""
              sizes="(min-width: 1024px) 640px, 90vw"
              className="w-full"
            />
          ) : (
            <div className="flex w-full items-center self-stretch rounded-xl bg-brand-black p-4 md:p-8">
              <VenueScene />
            </div>
          )}
        </Link>
      </motion.article>
    </div>
  );
}

export default function ProjectsShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="h-section">Products I have built</h2>
          <Link href="/work" className="link-draw text-lg font-semibold">
            See all {projects.length} projects
          </Link>
        </Reveal>

        <div ref={ref} className="relative mt-10 space-y-6 md:mt-14 lg:space-y-16">
          {featured.map((project, index) => (
            <StackCard
              key={project.slug}
              project={project}
              index={index}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
