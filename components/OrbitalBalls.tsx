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
    let hoveredBall: Matter.Body | null = null;
    let previousPointer = { x: 0, y: 0 };
    let throwVelocity = { x: 0, y: 0 };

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
      if (balls.length > 60) {
        const oldest = balls.shift();
        if (oldest) {
          Composite.remove(engine.world, oldest);
          ballColors.delete(oldest.id);
        }
      }
      return ball;
    };

    const resize = () => {
      const rect = field.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      Composite.remove(engine.world, bounds);
      bounds = [
        Bodies.rectangle(width / 2, height + 35, width + 100, 70, {
          isStatic: true,
        }),
        Bodies.rectangle(-35, height / 2, 70, height + 100, { isStatic: true }),
        Bodies.rectangle(width + 35, height / 2, 70, height + 100, {
          isStatic: true,
        }),
      ];
      Composite.add(engine.world, bounds);

      if (balls.length === 0) {
        const count = Math.min(48, Math.max(26, Math.floor(width / 34)));
        for (let index = 0; index < count; index += 1) {
          const radius = 14 + Math.random() * 14;
          const ball = addBall(
            width * (0.04 + Math.random() * 0.92),
            height * (0.04 + Math.random() * 0.88),
            radius,
          );
          Body.setVelocity(ball, {
            x: (Math.random() - 0.5) * 2,
            y: Math.random() * 2,
          });
        }
      } else {
        balls.forEach((ball) => {
          Body.setPosition(ball, {
            x: Math.max(
              ball.circleRadius ?? 16,
              Math.min(width - (ball.circleRadius ?? 16), ball.position.x),
            ),
            y: Math.min(height - (ball.circleRadius ?? 16), ball.position.y),
          });
        });
      }
    };

    const pointFromEvent = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    const ballAtPoint = (point: { x: number; y: number }) =>
      balls.find((ball) => {
        const radius = (ball.circleRadius ?? 16) + 14;
        const dx = point.x - ball.position.x;
        const dy = point.y - ball.position.y;
        return dx * dx + dy * dy <= radius * radius;
      });

    const handlePointerDown = (event: PointerEvent) => {
      if ((event.target as Element).closest("a, button")) return;
      const point = pointFromEvent(event);
      const hit = ballAtPoint(point);
      if (hit) {
        event.preventDefault();
        draggedBall = hit;
        previousPointer = point;
        throwVelocity = { x: 0, y: 0 };
        field.parentElement?.setPointerCapture(event.pointerId);
        field.style.cursor = "grabbing";
      } else if (event.target === canvas) {
        addBall(point.x, point.y, 18 + Math.random() * 12);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const point = pointFromEvent(event);
      if (!draggedBall) {
        if ((event.target as Element).closest("a, button")) {
          hoveredBall = null;
          field.style.cursor = "";
          return;
        }

        const hit = hoveredBall ?? ballAtPoint(point);
        hoveredBall = hit ?? null;
        if (hit) {
          Body.setPosition(hit, point);
          Body.setVelocity(hit, { x: 0, y: 0 });
        }
        field.style.cursor = hit ? "grab" : "";
        return;
      }
      Body.setPosition(draggedBall, point);
      Body.setVelocity(draggedBall, { x: 0, y: 0 });
      throwVelocity = {
        x: Math.max(-18, Math.min(18, (point.x - previousPointer.x) * 0.8)),
        y: Math.max(-18, Math.min(18, (point.y - previousPointer.y) * 0.8)),
      };
      previousPointer = point;
    };

    const handlePointerUp = () => {
      if (draggedBall) Body.setVelocity(draggedBall, throwVelocity);
      draggedBall = null;
      hoveredBall = null;
      field.style.cursor = "";
    };

    const handlePointerLeave = () => {
      hoveredBall = null;
      field.style.cursor = "";
    };

    const draw = (time: number) => {
      if (previousTime)
        Matter.Engine.update(engine, Math.min(time - previousTime, 32));
      previousTime = time;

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
    const hero = field.parentElement;
    observer.observe(field);
    resize();
    hero?.addEventListener("pointerdown", handlePointerDown);
    hero?.addEventListener("pointermove", handlePointerMove);
    hero?.addEventListener("pointerup", handlePointerUp);
    hero?.addEventListener("pointercancel", handlePointerUp);
    hero?.addEventListener("pointerleave", handlePointerLeave);
    frame = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      hero?.removeEventListener("pointerdown", handlePointerDown);
      hero?.removeEventListener("pointermove", handlePointerMove);
      hero?.removeEventListener("pointerup", handlePointerUp);
      hero?.removeEventListener("pointercancel", handlePointerUp);
      hero?.removeEventListener("pointerleave", handlePointerLeave);
      Matter.Engine.clear(engine);
    };
  }, []);

  return (
    <div
      ref={fieldRef}
      aria-label="Interactive field of bouncing balls"
      className="pointer-events-auto absolute inset-0 z-[1]"
    >
      <canvas ref={canvasRef} className="block touch-none" />
    </div>
  );
}
