"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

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
        backgroundColor: highFiveLanded ? "#FFD400" : "#050505",
        color: highFiveLanded ? "#050505" : "#FFFFFF",
      }}
      transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
      className={`border-t py-8 ${highFiveLanded ? "border-black/10" : "border-white/5"}`}
    >
      <div
        className={`container mx-auto text-center ${highFiveLanded ? "text-black/70" : "text-white/70"}`}
      >
        <div className="font-semibold">
          Meet Agrawal — Full Stack Web Developer
        </div>
        <div className="mt-2 text-sm">
          © {new Date().getFullYear()} Meet Agrawal. All rights reserved.
        </div>
      </div>
    </motion.footer>
  );
}
