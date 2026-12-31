"use client";
import { Cloud, Code2, Server, Smartphone, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

type Service = {
  title: string;
  description: string;
  skills: string[];
  icon: LucideIcon;
};

const services: Service[] = [
  {
    title: "Web apps and dashboards",
    description:
      "Websites, admin panels and SaaS products that load fast and work on every screen size.",
    skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"],
    icon: Code2,
  },
  {
    title: "Mobile apps",
    description:
      "One codebase for iOS and Android, connected to the same backend as your web product.",
    skills: ["React Native", "Expo"],
    icon: Smartphone,
  },
  {
    title: "APIs and databases",
    description:
      "Secure logins, business logic, payments and third-party integrations behind the interface.",
    skills: ["Node.js", "Express", "REST APIs", "MongoDB", "JWT"],
    icon: Server,
  },
  {
    title: "Launch and hosting",
    description:
      "Deployment, version control and API testing, so releases stay predictable after launch.",
    skills: ["AWS", "Vercel", "Hostinger", "GitHub", "Postman", "Figma"],
    icon: Cloud,
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="wrap">
        <Reveal>
          <h2 className="h-section">What I can build for you</h2>
        </Reveal>

        <ul className="mt-10 border-b border-white/15 md:mt-14">
          {services.map(({ title, description, skills, icon: Icon }, index) => (
            <li key={title}>
              <Reveal delay={index * 0.06}>
                <div className="group relative overflow-hidden border-t border-white/15">
                  {/* Yellow sweep on hover */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 origin-left scale-x-0 bg-brand-yellow transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                  <div className="relative grid gap-4 py-8 transition-[color,padding] duration-500 group-hover:text-brand-black md:py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:group-hover:px-8">
                    <div className="flex items-start gap-5">
                      <Icon
                        size={30}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-brand-yellow transition-colors duration-500 group-hover:text-brand-black"
                      />
                      <h3 className="font-display text-[1.75rem] font-bold leading-tight tracking-[-0.03em] md:text-4xl">
                        {title}
                      </h3>
                    </div>
                    <div>
                      <p className="text-lg leading-relaxed">{description}</p>
                      <p className="mt-3 text-[15px] text-white/65 transition-colors duration-500 group-hover:text-black/75">
                        {skills.join(", ")}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
