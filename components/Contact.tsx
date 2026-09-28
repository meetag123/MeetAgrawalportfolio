"use client";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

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
        backgroundColor: highFiveLanded ? "#FFD400" : "#050505",
        color: highFiveLanded ? "#050505" : "#FFFFFF",
      }}
      transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
      className="overflow-hidden bg-[#050505] py-16 text-white md:py-24"
    >
      <div className="container mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45 }}
          className={`mb-5 inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${highFiveLanded ? "border-black/70" : "border-white/70"}`}
        >
          Start a project with us
        </motion.p>
        <motion.h3
          initial={{ y: 18, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl"
        >
          LET'S BUILD SOMETHING GREAT.
        </motion.h3>
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          animate={{
            color: highFiveLanded
              ? "rgba(0,0,0,0.7)"
              : "rgba(255,255,255,0.72)",
          }}
          className="mt-4 text-base md:text-lg"
        >
          Reach out to start a project or discuss opportunities.
        </motion.p>
        <div
          ref={highFiveRef}
          className="relative left-1/2 mt-4 h-[190px] w-screen -translate-x-1/2 sm:h-[245px] md:mt-0 md:h-[320px]"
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
            href="mailto:agrawalmeet659@gmail.com"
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
              backgroundColor: "#050505",
              color: "#FFD400",
            }}
            whileTap={{ scale: 0.94 }}
            className="absolute left-1/2 top-1/2 z-20 flex h-[76px] w-[76px] cursor-pointer items-center justify-center rounded-full bg-white text-xs font-extrabold text-black shadow-xl transition-colors hover:bg-black hover:text-brand-yellow focus-visible:bg-black focus-visible:text-brand-yellow sm:h-[92px] sm:w-[92px] sm:text-sm"
          >
            LET'S GO!
          </motion.a>
        </div>
      </div>
    </motion.section>
  );
}
