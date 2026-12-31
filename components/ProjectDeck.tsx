"use client";
import { PointerEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Pause, Play } from "lucide-react";
import { projects } from "../data/projects";
import BrowserFrame from "./BrowserFrame";

const deck = projects.filter((project) => project.image);
const INTERVAL = 3800;

/** Real project screens that shuffle like a deck and lean toward the pointer. */
export default function ProjectDeck() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const running = !paused && !hovered && !reduceMotion && inView;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(
      () => setActive((current) => (current + 1) % deck.length),
      INTERVAL,
    );
    return () => window.clearTimeout(timer);
  }, [running, active]);

  const lean = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    const box = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 9);
    rotateX.set(((event.clientY - box.top) / box.height - 0.5) * -7);
  };
  const settle = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div ref={ref}>
      <div
        className="pt-[12%] [perspective:1200px]"
        onPointerEnter={(event) =>
          event.pointerType === "mouse" && setHovered(true)
        }
        onPointerMove={lean}
        onPointerLeave={settle}
      >
        <motion.div style={{ rotateX, rotateY }} className="grid">
          {deck.map((project, index) => {
            const depth = (index - active + deck.length) % deck.length;
            return (
              <motion.div
                key={project.slug}
                initial={false}
                animate={{
                  y: `${depth * -6.5}%`,
                  scale: 1 - depth * 0.07,
                  opacity: depth > 2 ? 0 : 1,
                }}
                transition={{ type: "spring", stiffness: 110, damping: 19 }}
                style={{
                  zIndex: deck.length - depth,
                  transformOrigin: "50% 0%",
                }}
                className="[grid-area:1/1]"
                aria-hidden={depth !== 0}
              >
                <Link
                  href={`/work/${project.slug}`}
                  tabIndex={depth === 0 ? 0 : -1}
                  aria-label={`${project.title} case study`}
                  className="relative block"
                >
                  <BrowserFrame
                    src={project.image!}
                    alt=""
                    sizes="(min-width: 1024px) 580px, 92vw"
                    priority={index < 3}
                  />
                  <motion.span
                    initial={false}
                    animate={{ opacity: Math.min(depth * 0.35, 0.7) }}
                    className="pointer-events-none absolute inset-0 rounded-xl bg-brand-black"
                  />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <p className="mt-5 text-[15px] sm:hidden">{deck[active].title}</p>
      <div className="flex items-center gap-1 sm:mt-5">
        {deck.map((project, index) => (
          <button
            key={project.slug}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show ${project.title}`}
            aria-pressed={index === active}
            className="group/tab min-w-0 flex-1 py-3 sm:py-2 text-left"
          >
            <span className="block h-0.5 overflow-hidden bg-white/20">
              {index === active && (
                <motion.span
                  key={`${active}-${running}`}
                  initial={{ scaleX: running ? 0 : 1 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: running ? INTERVAL / 1000 : 0,
                    ease: "linear",
                  }}
                  className="block h-full origin-left bg-brand-yellow"
                />
              )}
            </span>
            <span
              className={`mt-2 hidden truncate text-sm sm:block transition-colors group-hover/tab:text-white ${index === active ? "text-white" : "text-white/60"}`}
            >
              {project.title}
            </span>
          </button>
        ))}
        {!reduceMotion && (
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        )}
      </div>
    </div>
  );
}
