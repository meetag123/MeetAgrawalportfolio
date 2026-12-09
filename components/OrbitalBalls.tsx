"use client";

import { useEffect, useRef } from "react";
import Matter from "matter-js";

const COLORS = [
  "#ffcf56",
  "#f47c48",
  "#e95f76",
  "#6fc6b2",
  "#76a8f7",
  "#d58af0",
];

export default function OrbitalBalls() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const field = fieldRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !field || !context) return;

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 0.72, scale: 0.001 },
    });
    const { Bodies, Body, Composite } = Matter;
    const ballColors = new Map<number, string>();
    let bounds: Matter.Body[] = [];
    let balls: Matter.Body[] = [];
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frame = 0;
    let previousTime = 0;
    let draggedBall: Matter.Body | null = null;
    let previousPointer = { x: 0, y: 0 };
    let throwVelocity = { x: 0, y: 0 };
    let dragDistance = 0;
    let currentFloor = 0;

    const addBall = (
      x: number,
      y: number,
      radius = 16 + Math.random() * 14,
    ) => {
      const ball = Bodies.circle(x, y, radius, {
        restitution: 0.82,
        friction: 0.015,
        frictionAir: 0.002,
        density: 0.001,
      });
      ballColors.set(
        ball.id,
        COLORS[Math.floor(Math.random() * COLORS.length)],
      );
      balls.push(ball);
      Composite.add(engine.world, ball);
      Body.set(ball, { sleepThreshold: Infinity });
      if (balls.length > 60) {
        const oldest = balls.shift();
        if (oldest) {
          Composite.remove(engine.world, oldest);
          ballColors.delete(oldest.id);
        }
      }
      return ball;
    };

    const targetFloor = () => {
      const viewBottom = window.innerHeight - field.getBoundingClientRect().top;
      return Math.min(height - 8, Math.max(window.innerHeight * 0.82, viewBottom - 18));
    };

    const placeFloor = (immediate = false) => {
      const target = targetFloor();
      if (!currentFloor) currentFloor = target;
      currentFloor += (target - currentFloor) * (immediate ? 1 : 0.08);
      const y = currentFloor;
      if (bounds.length === 3) {
        Body.setPosition(bounds[0], { x: width / 2, y: y + 35 });
        return;
      }
      bounds = [
        Bodies.rectangle(width / 2, y + 35, width + 100, 70, { isStatic: true }),
        Bodies.rectangle(-35, height / 2, 70, height + 100, { isStatic: true }),
        Bodies.rectangle(width + 35, height / 2, 70, height + 100, {
          isStatic: true,
        }),
      ];
      Composite.add(engine.world, bounds);
    };

    const resize = () => {
      const rect = field.getBoundingClientRect();
      width = rect.width;
      height = Math.max(rect.height, window.innerHeight);
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      if (bounds.length) Composite.remove(engine.world, bounds);
      bounds = [];
      currentFloor = 0;
      placeFloor(true);

      if (balls.length === 0) {
        const count = Math.min(42, Math.max(22, Math.floor(width / 38)));
        const start = Math.min(window.innerHeight, height);
        for (let index = 0; index < count; index += 1) {
          const radius = 14 + Math.random() * 14;
          const ball = addBall(
            width * (0.04 + Math.random() * 0.92),
            start * (0.18 + Math.random() * 0.55),
            radius,
          );
          Body.setVelocity(ball, {
            x: (Math.random() - 0.5) * 2,
            y: Math.random() * 2,
          });
        }
      }
    };

    const pointFromEvent = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    const ballAtPoint = (point: { x: number; y: number }) =>
      balls.find((ball) => {
        const radius = (ball.circleRadius ?? 16) + 12;
        const dx = point.x - ball.position.x;
        const dy = point.y - ball.position.y;
        return dx * dx + dy * dy <= radius * radius;
      });

    const growBall = (ball: Matter.Body) => {
      const radius = ball.circleRadius ?? 16;
      const maxRadius = 52;
      if (radius >= maxRadius) return;
      const next = Math.min(maxRadius, radius * 1.28);
      Body.scale(ball, next / radius, next / radius);
      Body.setVelocity(ball, {
        x: (Math.random() - 0.5) * 3,
        y: -3 - Math.random() * 2,
      });
    };

    const handlePointerDown = (event: PointerEvent) => {
      if ((event.target as Element).closest("a, button, input, textarea")) return;
      const point = pointFromEvent(event);
      if (point.x < 0 || point.y < 0 || point.x > width || point.y > height) return;
      const hit = ballAtPoint(point);
      if (hit) {
        event.preventDefault();
        draggedBall = hit;
        dragDistance = 0;
        previousPointer = point;
        throwVelocity = { x: 0, y: 0 };
        return;
      }

      const hero = document.getElementById("hero");
      const heroRect = hero?.getBoundingClientRect();
      const inHero =
        !!heroRect &&
        event.clientY >= heroRect.top &&
        event.clientY <= heroRect.bottom;
      if (!inHero) return;

      const ball = addBall(point.x, point.y, 18 + Math.random() * 12);
      Body.setVelocity(ball, {
        x: (Math.random() - 0.5) * 4,
        y: -1 - Math.random() * 3,
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      const point = pointFromEvent(event);
      if (!draggedBall) return;
      const dx = point.x - previousPointer.x;
      const dy = point.y - previousPointer.y;
      dragDistance += Math.hypot(dx, dy);
      Body.setPosition(draggedBall, point);
      Body.setVelocity(draggedBall, { x: 0, y: 0 });
      throwVelocity = {
        x: Math.max(-12, Math.min(12, dx * 0.6)),
        y: Math.max(-12, Math.min(12, dy * 0.6)),
      };
      previousPointer = point;
    };

    const handlePointerUp = () => {
      if (draggedBall) {
        if (dragDistance < 6) growBall(draggedBall);
        else Body.setVelocity(draggedBall, throwVelocity);
      }
      draggedBall = null;
      dragDistance = 0;
    };

    const draw = (time: number) => {
      placeFloor();
      if (previousTime)
        Matter.Engine.update(engine, Math.min(time - previousTime, 16.667));
      previousTime = time;

      balls.forEach((ball) => {
        if (ball === draggedBall) return;
        if (ball.velocity.y > 8) {
          Body.setVelocity(ball, { x: ball.velocity.x, y: 8 });
        }
      });

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);

      balls.forEach((ball) => {
        const radius = ball.circleRadius ?? 16;
        const color = ballColors.get(ball.id) ?? COLORS[0];
        const gradient = context.createRadialGradient(
          ball.position.x - radius * 0.34,
          ball.position.y - radius * 0.4,
          radius * 0.05,
          ball.position.x,
          ball.position.y,
          radius * 1.15,
        );
        gradient.addColorStop(0, "#fff9e8");
        gradient.addColorStop(0.18, color);
        gradient.addColorStop(1, "#292322");

        context.beginPath();
        context.arc(ball.position.x, ball.position.y, radius, 0, Math.PI * 2);
        context.fillStyle = gradient;
        context.shadowColor = color;
        context.shadowBlur = 15;
        context.fill();
        context.shadowBlur = 0;
        context.beginPath();
        context.arc(
          ball.position.x - radius * 0.3,
          ball.position.y - radius * 0.35,
          radius * 0.12,
          0,
          Math.PI * 2,
        );
        context.fillStyle = "rgba(255,255,255,0.75)";
        context.fill();
      });

      frame = window.requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(field);
    resize();
    const onScroll = () => placeFloor();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    frame = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      Matter.Engine.clear(engine);
    };
  }, []);

  return (
    <div
      ref={fieldRef}
      aria-label="Interactive field of bouncing balls"
      className="pointer-events-none absolute inset-0 z-[1]"
    >
      <canvas ref={canvasRef} className="block" />
    </div>
  );
}
