"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "../data/profile";

export default function Footer() {
  const reduceMotion = useReducedMotion();
  const [highFiveLanded, setHighFiveLanded] = useState(false);

  useEffect(() => {
    const updateHighFiveState = (event: Event) => {
      setHighFiveLanded((event as CustomEvent<boolean>).detail);
    };
    window.addEventListener("portfolio:high-five", updateHighFiveState);
    return () =>
      window.removeEventListener("portfolio:high-five", updateHighFiveState);
  }, []);

  return (
    <motion.footer
      animate={{
        backgroundColor: highFiveLanded ? "#FFD400" : "#0a0a0b",
        color: highFiveLanded ? "#0a0a0b" : "#FFFFFF",
      }}
      transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
      className={`border-t py-8 ${highFiveLanded ? "border-black/10" : "border-white/5"}`}
    >
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[15px]">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex gap-6">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="link-draw"
          >
            LinkedIn
          </a>
          <a href={profile.resume} download className="link-draw">
            Download CV
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
