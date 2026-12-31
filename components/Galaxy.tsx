"use client";

import { useEffect, useRef } from "react";

type GalaxyProps = {
  mouseRepulsion?: boolean;
  mouseInteraction?: boolean;
  density?: number;
  glowIntensity?: number;
  saturation?: number;
  hueShift?: number;
  twinkleIntensity?: number;
  rotationSpeed?: number;
  repulsionStrength?: number;
  autoCenterRepulsion?: number;
  starSpeed?: number;
  speed?: number;
};

type Star = {
  x: number;
  y: number;
  radius: number;
  phase: number;
  twinkleSpeed: number;
  alpha: number;
};

export default function Galaxy({
  mouseRepulsion = true,
  mouseInteraction = true,
  density = 1,
  glowIntensity = 0.3,
  saturation = 0,
  hueShift = 140,
  twinkleIntensity = 0.3,
  rotationSpeed = 0.1,
  repulsionStrength = 2,
  autoCenterRepulsion = 0,
  starSpeed = 0.5,
  speed = 1,
}: GalaxyProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frame = 0;
    let previousTime = 0;
    let elapsed = 0;
    let rotation = 0;
    let stars: Star[] = [];
    let pointer = { x: -1000, y: -1000 };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.min(
        900,
        Math.max(50, Math.round((width * height * density) / 4200)),
      );
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.25 + 0.35,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 1.4 + 0.25,
        alpha: Math.random() * 0.55 + 0.25,
      }));
    };

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer = {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      };
    };

    const clearPointer = () => {
      pointer = { x: -1000, y: -1000 };
    };

    const draw = (time: number) => {
      const delta = previousTime ? Math.min(time - previousTime, 32) / 1000 : 0;
      previousTime = time;
      elapsed += delta * speed;
      rotation += delta * rotationSpeed * speed;

      context.clearRect(0, 0, width, height);

      for (const star of stars) {
        star.y += delta * starSpeed * 8;
        if (star.y > height + 2) star.y = -2;

        const x = star.x - width / 2;
        const y = star.y - height / 2;
        const rotatedX =
          x * Math.cos(rotation) - y * Math.sin(rotation) + width / 2;
        const rotatedY =
          x * Math.sin(rotation) + y * Math.cos(rotation) + height / 2;
        const dx = rotatedX - pointer.x;
        const dy = rotatedY - pointer.y;
        const distance = Math.hypot(dx, dy);
        const repulsion =
          mouseInteraction && mouseRepulsion && distance < 150
            ? (1 - distance / 150) * repulsionStrength * 10
            : 0;
        const centerDistance = Math.hypot(x, y);
        const centerPush =
          autoCenterRepulsion > 0 && centerDistance < 120
            ? (1 - centerDistance / 120) * autoCenterRepulsion * 10
            : 0;
        const drawX =
          rotatedX +
          (repulsion && distance ? (dx / distance) * repulsion : 0) +
          (centerPush && centerDistance
            ? (x / centerDistance) * centerPush
            : 0);
        const drawY =
          rotatedY +
          (repulsion && distance ? (dy / distance) * repulsion : 0) +
          (centerPush && centerDistance
            ? (y / centerDistance) * centerPush
            : 0);
        const twinkle =
          1 -
          twinkleIntensity *
            (0.5 + 0.5 * Math.sin(elapsed * star.twinkleSpeed + star.phase));
        const alpha = Math.max(0.12, Math.min(1, star.alpha * twinkle));
        const color = `hsla(${hueShift}, ${saturation}%, 88%, ${alpha})`;

        context.beginPath();
        context.arc(drawX, drawY, star.radius, 0, Math.PI * 2);
        context.fillStyle = color;
        if (glowIntensity > 0.05 && star.radius > 1.1) {
          context.shadowColor = `hsla(${hueShift}, ${saturation}%, 82%, ${alpha})`;
          context.shadowBlur = glowIntensity * 12;
        }
        context.fill();
        context.shadowBlur = 0;
      }

      frame = still ? 0 : window.requestAnimationFrame(draw);
    };

    const start = () => {
      window.cancelAnimationFrame(frame);
      previousTime = 0;
      frame = window.requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(() => {
      resize();
      if (still) start();
    });
    observer.observe(canvas);
    resize();
    // Stop drawing once the hero is scrolled away
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else window.cancelAnimationFrame(frame);
    });
    visibility.observe(canvas);
    if (mouseInteraction) {
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      window.addEventListener("pointerleave", clearPointer);
    }

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", clearPointer);
    };
  }, [
    autoCenterRepulsion,
    density,
    glowIntensity,
    hueShift,
    mouseInteraction,
    mouseRepulsion,
    repulsionStrength,
    rotationSpeed,
    saturation,
    speed,
    starSpeed,
    twinkleIntensity,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
