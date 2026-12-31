"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/* Isometric floor plan that furnishes itself. Units are floor tiles. */
const W = 34;
const H = 17;
const Z = 30;
const OX = 300;
const OY = 92;
const COLS = 8;
const ROWS = 7;

export const point = (x: number, y: number, z = 0) =>
  `${OX + (x - y) * W},${OY + (x + y) * H - z * Z}`;
export const face = (...points: string[]) => points.join(" ");

export type Block = {
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  top: string;
  left: string;
  right: string;
};

/** One isometric piece: left, right and top faces. */
export function Box({ x, y, w, d, h, top, left, right }: Block) {
  return (
    <>
      <polygon
        fill={left}
        points={face(
          point(x, y + d, h),
          point(x + w, y + d, h),
          point(x + w, y + d),
          point(x, y + d),
        )}
      />
      <polygon
        fill={right}
        points={face(
          point(x + w, y, h),
          point(x + w, y + d, h),
          point(x + w, y + d),
          point(x + w, y),
        )}
      />
      <polygon
        fill={top}
        points={face(
          point(x, y, h),
          point(x + w, y, h),
          point(x + w, y + d, h),
          point(x, y + d, h),
        )}
      />
    </>
  );
}

const wood = { top: "#d9b382", left: "#a67f51", right: "#8a673f" };
const chair = { top: "#f5f5f3", left: "#c9c9c4", right: "#adada7" };
const stage = { top: "#ffd400", left: "#d1ad00", right: "#ab8e00" };
const plant = { top: "#7cc08a", left: "#4f8f5e", right: "#3d734a" };

const table = (x: number, y: number): Block[] => [
  { x: x + 0.35, y: y - 0.6, w: 0.5, d: 0.4, h: 0.5, ...chair },
  { x: x - 0.6, y: y + 0.35, w: 0.4, d: 0.5, h: 0.5, ...chair },
  { x, y, w: 1.2, d: 1.2, h: 0.55, ...wood },
  { x: x + 1.4, y: y + 0.35, w: 0.4, d: 0.5, h: 0.5, ...chair },
  { x: x + 0.35, y: y + 1.4, w: 0.5, d: 0.4, h: 0.5, ...chair },
];

// Back to front, so nearer pieces paint over farther ones
const blocks: Block[] = [
  { x: 0.2, y: 0.2, w: 0.6, d: 0.6, h: 1.1, ...plant },
  { x: 1.6, y: 0.2, w: 4.6, d: 1.3, h: 0.35, ...stage },
  { x: 7.1, y: 0.2, w: 0.6, d: 0.6, h: 1.1, ...plant },
  ...table(1.4, 3.4),
  ...table(5, 3.4),
  { x: 0.2, y: 6.1, w: 0.6, d: 0.6, h: 1.1, ...plant },
];

export default function VenueScene() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { amount: 0.4 });

  return (
    <svg
      ref={ref}
      viewBox="20 40 590 340"
      role="img"
      aria-label="Isometric venue layout with a stage, two tables, chairs and plants"
      className="h-auto w-full"
    >
      <polygon
        points={face(
          point(0, 0),
          point(COLS, 0),
          point(COLS, 0, -0.35),
          point(COLS, ROWS, -0.35),
          point(0, ROWS, -0.35),
          point(0, ROWS),
        )}
        fill="#000"
      />
      {Array.from({ length: COLS * ROWS }, (_, index) => {
        const x = index % COLS;
        const y = Math.floor(index / COLS);
        return (
          <motion.polygon
            key={index}
            points={face(
              point(x, y),
              point(x + 1, y),
              point(x + 1, y + 1),
              point(x, y + 1),
            )}
            fill={(x + y) % 2 ? "#2b2b2f" : "#242428"}
            stroke="#3b3b40"
            strokeWidth="0.75"
            initial={{ opacity: 0 }}
            animate={{ opacity: inView ? 1 : 0 }}
            transition={{ duration: 0.35, delay: inView ? (x + y) * 0.04 : 0 }}
          />
        );
      })}
      {blocks.map((block, index) => (
        <motion.g
          key={index}
          initial={{ opacity: 0, y: -70 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -70 }}
          transition={
            inView
              ? {
                  type: "spring",
                  stiffness: 210,
                  damping: 17,
                  delay: 0.6 + index * 0.09,
                }
              : { duration: 0 }
          }
        >
          <Box {...block} />
        </motion.g>
      ))}
    </svg>
  );
}
