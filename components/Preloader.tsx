"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black z-50 flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ yoyo: Infinity, duration: 0.9 }}
            className="text-center"
          >
            <div className="text-4xl font-bold text-brand-yellow mb-2">
              MEET AGRAWAL
            </div>
            <div className="text-white/80">Loading 0% → 100%</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
