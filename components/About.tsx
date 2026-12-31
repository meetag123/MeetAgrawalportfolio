"use client";
import { useRef } from "react";
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import Reveal from "./Reveal";

const statement =
  "I take a product from idea to launch: the interface people touch, the API behind it, and the app in their pocket. You work directly with the person writing the code.";
const words = statement.split(" ");

const facts = [
  { value: "2+ years", label: "of professional product work" },
  { value: `${projects.length} projects`, label: "across healthcare, events, finance and retail" },
  { value: "Web + mobile", label: "handled by one developer" },
];

function Word({
  word,
  index,
  progress,
}: {
  word: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index / words.length;
  const opacity = useTransform(progress, [start, start + 2 / words.length], [0.22, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

export default function About() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });

  return (
    <section id="about" className="bg-brand-panel py-20 md:py-32">
      <div className="wrap">
        <h2 className="text-lg text-brand-yellow">About me</h2>
        <p
          ref={ref}
          className="relative mt-6 max-w-[62rem] font-display text-[clamp(1.75rem,4vw,3.4rem)] font-bold leading-[1.14] tracking-[-0.03em]"
        >
          {reduceMotion
            ? statement
            : words.map((word, index) => (
                <Word
                  key={index}
                  word={word}
                  index={index}
                  progress={scrollYProgress}
                />
              ))}
        </p>

        <dl className="mt-14 grid gap-8 border-t border-white/15 pt-10 sm:grid-cols-3 md:mt-20">
          {facts.map(({ value, label }, index) => (
            <Reveal key={value} delay={index * 0.08} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 max-w-[16rem] text-white/70">{label}</dt>
              <dd className="font-display text-3xl font-bold tracking-[-0.03em] md:text-4xl">
                {value}
              </dd>
            </Reveal>
          ))}
        </dl>

        <Reveal className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-lg font-semibold">
          <a href={profile.resume} download className="link-draw">
            Download CV
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="link-draw"
          >
            View LinkedIn
          </a>
        </Reveal>
      </div>
    </section>
  );
}
