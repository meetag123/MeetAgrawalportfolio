"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

/** Re-mounts on every navigation, so each page fades in. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      {children}
    </motion.div>
  );
}
