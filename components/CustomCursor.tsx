"use client";
import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const enter = () => setVisible(true);
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseenter", enter);
    window.addEventListener("mouseleave", leave);
    const over = (e: Event) => {
      const t = e.target as HTMLElement;
      if (!t) return;
      if (t.closest("a") || t.classList.contains("interactive"))
        setExpanded(true);
    };
    const out = (e: Event) => setExpanded(false);
    window.addEventListener("mouseover", over);
    window.addEventListener("mouseout", out);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseenter", enter);
      window.removeEventListener("mouseleave", leave);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mouseout", out);
    };
  }, []);

  // disable on touch devices
  const isTouch =
    typeof window !== "undefined" &&
    ("ontouchstart" in window || navigator.maxTouchPoints > 0);
  if (isTouch) return null;

  return (
    <>
      <div
        style={{
          position: "fixed",
          left: pos.x - 4,
          top: pos.y - 4,
          width: 8,
          height: 8,
          borderRadius: 999,
          background: "#FFD400",
          boxShadow: "0 0 18px rgba(255,212,0,0.9)",
          pointerEvents: "none",
          zIndex: 9999,
          transform: "translate3d(0,0,0)",
          opacity: visible ? 1 : 0,
        }}
      />
      <div
        style={{
          position: "fixed",
          left: pos.x - (expanded ? 34 : 16),
          top: pos.y - (expanded ? 34 : 16),
          width: expanded ? 68 : 32,
          height: expanded ? 68 : 32,
          borderRadius: 999,
          background: "rgba(255,212,0,0.08)",
          border: "1px solid rgba(255,212,0,0.18)",
          pointerEvents: "none",
          zIndex: 9998,
          transition:
            "width 180ms, height 180ms, left 180ms, top 180ms, opacity 180ms",
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  );
}
