import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "../../components/Reveal";
import VenueScene from "../../components/VenueScene";
import { projects } from "../../data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Web apps, SaaS products and storefronts built by Meet Agrawal with React, Next.js and Node.js.",
};

export default function WorkPage() {
  return (
    <main className="pb-24 pt-28 md:pt-36">
      <div className="wrap">
        <Reveal>
          <h1 className="font-display text-[clamp(3rem,8vw,6.5rem)] font-bold leading-[0.98] tracking-[-0.045em]">
            All projects
          </h1>
        </Reveal>

        <div className="mt-12 grid gap-x-6 gap-y-14 md:mt-16 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 0.08}>
              <Link
                href={`/work/${project.slug}`}
                className="group block transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl bg-brand-panel">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt=""
                      width={1440}
                      height={900}
                      priority={index < 2}
                      sizes="(min-width: 768px) 600px, 92vw"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  ) : project.slug === "client-portal" ? (
                    <div className="w-full p-6">
                      <VenueScene />
                    </div>
                  ) : (
                    <span className="flex h-full w-full items-end bg-brand-yellow p-6 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.92] tracking-[-0.05em] text-brand-black md:p-8">
                      {project.title}
                    </span>
                  )}
                </div>
                <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em]">
                  <span className="link-draw group-hover:[background-size:100%_1.5px]">
                    {project.title}
                  </span>
                </h2>
                <p className="mt-2 max-w-[34rem] text-lg leading-relaxed text-white/75">
                  {project.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
