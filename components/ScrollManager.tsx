"use client";
// ScrollManager intentionally minimal — GSAP and Lenis removed per user request.
export default function ScrollManager() {
  // We purposely avoid scroll hijacking. Use per-component Framer Motion scroll
  // hooks (useScroll/useTransform) for scroll-linked animations.
  return null;
}
