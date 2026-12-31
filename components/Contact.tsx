"use client";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile";
import Reveal from "./Reveal";

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const highFiveRef = useRef<HTMLDivElement>(null);
  const highFiveVisible = useInView(highFiveRef, { amount: 0.2 });
  const [highFiveLanded, setHighFiveLanded] = useState(false);

  useEffect(() => {
    if (!highFiveVisible) {
      setHighFiveLanded(false);
      return;
    }
    const timer = window.setTimeout(
      () => setHighFiveLanded(true),
      reduceMotion ? 0 : 1000,
    );
    return () => window.clearTimeout(timer);
  }, [highFiveVisible, reduceMotion]);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("portfolio:high-five", { detail: highFiveLanded }),
    );
  }, [highFiveLanded]);

  return (
    <motion.section
      id="contact"
      animate={{
        backgroundColor: highFiveLanded ? "#FFD400" : "#0a0a0b",
        color: highFiveLanded ? "#0a0a0b" : "#FFFFFF",
      }}
      transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
      className="overflow-hidden bg-[#0a0a0b] pb-10 pt-20 text-white md:pt-32"
    >
      <div className="wrap text-center">
        <Reveal>
          <h2 className="mx-auto max-w-4xl font-display text-[clamp(2.75rem,7.5vw,6rem)] font-bold leading-[0.98] tracking-[-0.045em]">
            Let&apos;s build something great.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed">
            Tell me what you need and when you need it. We can start
            with an email or a short call.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-lg font-semibold">
            <a href={`mailto:${profile.email}`} className="link-draw">
              {profile.email}
            </a>
            <a href={profile.phoneHref} className="link-draw">
              {profile.phone}
            </a>
          </div>
        </Reveal>
        <div
          ref={highFiveRef}
          className="relative left-1/2 mt-4 h-[190px] w-screen -translate-x-1/2 sm:h-[245px] md:mt-12 md:h-[320px]"
        >
          <motion.img
            src="/left-hand-bear.webp"
            alt=""
            aria-hidden="true"
            draggable={false}
            initial={
              reduceMotion ? false : { x: "-100%", y: "-50%", opacity: 0 }
            }
            animate={
              reduceMotion || highFiveVisible
                ? { x: 0, y: "-50%", opacity: 1 }
                : { x: "-100%", y: "-50%", opacity: 0 }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: 1,
                    delay: highFiveVisible ? 0.12 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className="absolute left-0 top-1/2 z-10 h-auto w-1/2"
          />
          <motion.img
            src="/right%20-hand-hooman.webp"
            alt=""
            aria-hidden="true"
            draggable={false}
            initial={
              reduceMotion ? false : { x: "100%", y: "-68%", opacity: 0 }
            }
            animate={
              reduceMotion || highFiveVisible
                ? { x: 0, y: "-68%", opacity: 1 }
                : { x: "100%", y: "-68%", opacity: 0 }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: 1,
                    delay: highFiveVisible ? 0.22 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className="absolute right-0 top-1/2 z-10 h-auto w-1/2"
          />
          <motion.a
            href={`mailto:${profile.email}`}
            initial={
              reduceMotion
                ? false
                : { x: "-50%", y: "-50%", scale: 0.7, opacity: 0 }
            }
            animate={
              reduceMotion || highFiveVisible
                ? { x: "-50%", y: "-50%", scale: 1, opacity: 1 }
                : { x: "-50%", y: "-50%", scale: 0.7, opacity: 0 }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    type: "spring",
                    stiffness: 180,
                    damping: 15,
                    delay: highFiveVisible ? 0.82 : 0,
                  }
            }
            whileHover={{
              scale: 1.08,
              backgroundColor: "#0a0a0b",
              color: "#FFD400",
            }}
            whileTap={{ scale: 0.94 }}
            className="absolute left-1/2 top-1/2 z-20 flex h-[76px] w-[76px] cursor-pointer items-center justify-center rounded-full bg-white text-xs font-extrabold text-black shadow-xl transition-colors hover:bg-black hover:text-brand-yellow focus-visible:bg-black focus-visible:text-brand-yellow sm:h-[92px] sm:w-[92px] sm:text-sm"
          >
            Let&apos;s go!
          </motion.a>
        </div>
      </div>
    </motion.section>
  );
}
