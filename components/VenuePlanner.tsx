"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Box, face, point } from "./VenueScene";

type Furniture = {
  id: string;
  name: string;
  price: number;
  color: string;
  /** Footprint and height, in floor tiles */
  size: number;
  height: number;
};

type PlacedItem = Furniture & {
  key: string;
  x: number;
  y: number;
};

const CATALOG: Furniture[] = [
  { id: "sofa", name: "Sofa", price: 24000, color: "#c4a574", size: 0.9, height: 0.5 },
  { id: "table", name: "Dining table", price: 18000, color: "#8b6b4a", size: 0.8, height: 0.6 },
  { id: "chair", name: "Chair", price: 4500, color: "#d9c4a5", size: 0.5, height: 0.55 },
  { id: "lamp", name: "Floor lamp", price: 3200, color: "#f2d27a", size: 0.25, height: 1.6 },
  { id: "plant", name: "Planter", price: 2100, color: "#6ea36b", size: 0.5, height: 1.1 },
  { id: "bed", name: "Bed", price: 28000, color: "#9aa7b8", size: 0.95, height: 0.35 },
];

const GRID = 8;

const STARTER: PlacedItem[] = [
  ["plant", 0, 0],
  ["sofa", 3, 1],
  ["lamp", 5, 1],
  ["table", 3, 4],
  ["chair", 3, 5],
  ["chair", 4, 4],
].map(([id, x, y]) => ({
  ...CATALOG.find((item) => item.id === id)!,
  key: `starter-${x}-${y}`,
  x: x as number,
  y: y as number,
}));

const shade = (color: string, amount: number) =>
  `color-mix(in srgb, ${color} ${amount}%, black)`;

export default function VenuePlanner() {
  const [selected, setSelected] = useState<Furniture>(CATALOG[0]);
  const [items, setItems] = useState<PlacedItem[]>(STARTER);
  const [quoted, setQuoted] = useState(false);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price, 0),
    [items],
  );

  // Paint far pieces first so nearer ones overlap them
  const painted = [...items].sort((a, b) => a.x + a.y - (b.x + b.y));

  const place = (x: number, y: number) => {
    setQuoted(false);
    setItems((current) => [
      ...current.filter((item) => item.x !== x || item.y !== y),
      {
        ...selected,
        key: `${selected.id}-${Date.now()}`,
        x,
        y,
      },
    ]);
  };

  const remove = (key: string) => {
    setQuoted(false);
    setItems((current) => current.filter((item) => item.key !== key));
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-brand-panel">
      <div className="grid lg:grid-cols-[220px_1fr_260px]">
        <aside className="border-b border-white/10 p-5 lg:border-b-0 lg:border-r">
          <p className="text-base font-semibold">
            1. Choose furniture
          </p>
          <p className="mt-3 text-sm text-white/60">
            Pick a piece, then click the floor.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            {CATALOG.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className={`rounded-2xl border px-3 py-3 text-left transition-colors ${
                  selected.id === item.id
                    ? "border-brand-yellow/50 bg-brand-yellow/10"
                    : "border-white/10 hover:border-white/25"
                }`}
              >
                <span
                  className="mb-2 block h-8 w-8 rounded-md"
                  style={{ background: item.color }}
                />
                <span className="block text-sm font-medium">{item.name}</span>
                <span className="text-sm text-white/65">
                  ₹{item.price.toLocaleString("en-IN")}
                </span>
              </button>
            ))}
          </div>
        </aside>

        <div className="p-5">
          <p className="text-base font-semibold">
            2. Place it
          </p>
          <svg
            viewBox="10 30 580 350"
            className="mt-4 h-auto w-full"
            role="group"
            aria-label="Venue floor"
          >
            {Array.from({ length: GRID * GRID }, (_, index) => {
              const x = index % GRID;
              const y = Math.floor(index / GRID);
              return (
                <polygon
                  key={index}
                  points={face(
                    point(x, y),
                    point(x + 1, y),
                    point(x + 1, y + 1),
                    point(x, y + 1),
                  )}
                  role="button"
                  tabIndex={0}
                  aria-label={`Place ${selected.name} at row ${y + 1}, column ${x + 1}`}
                  onClick={() => place(x, y)}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" && event.key !== " ") return;
                    event.preventDefault();
                    place(x, y);
                  }}
                  stroke="#4a4a50"
                  className={`cursor-pointer transition-colors hover:fill-brand-yellow focus-visible:fill-brand-yellow focus-visible:outline-none ${(x + y) % 2 ? "fill-[#2f2f34]" : "fill-[#27272b]"}`}
                />
              );
            })}
            <AnimatePresence initial={false}>
              {painted.map((item) => (
                <motion.g
                  key={item.key}
                  initial={{ opacity: 0, y: -60 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="pointer-events-none"
                >
                  <Box
                    x={item.x + (1 - item.size) / 2}
                    y={item.y + (1 - item.size) / 2}
                    w={item.size}
                    d={item.size}
                    h={item.height}
                    top={item.color}
                    left={shade(item.color, 78)}
                    right={shade(item.color, 60)}
                  />
                </motion.g>
              ))}
            </AnimatePresence>
          </svg>
          <p className="mt-3 text-sm text-white/65">
            Click a tile to add the selected piece. Click a line in the quote to remove it.
          </p>
        </div>

        <aside className="border-t border-white/10 p-5 lg:border-l lg:border-t-0">
          <p className="text-base font-semibold">
            3. Get the quote
          </p>
          <div className="mt-4 max-h-48 space-y-2 overflow-auto pr-1">
            {items.length === 0 && (
              <p className="text-sm text-white/65">No furniture placed yet.</p>
            )}
            {items.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => remove(item.key)}
                className="flex w-full items-center justify-between rounded-xl border border-white/10 px-3 py-2 text-left text-sm hover:border-white/25"
              >
                <span>{item.name}</span>
                <span className="text-white/65">
                  ₹{item.price.toLocaleString("en-IN")}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <div className="flex items-end justify-between">
              <span className="text-sm text-white/70">Estimated quote</span>
              <span className="text-2xl font-semibold">
                ₹{total.toLocaleString("en-IN")}
              </span>
            </div>
            <button
              type="button"
              disabled={!items.length}
              onClick={() => setQuoted(true)}
              className="mt-4 w-full rounded-full bg-brand-yellow py-2.5 text-sm font-semibold text-black disabled:cursor-not-allowed disabled:opacity-40"
            >
              Generate quote
            </button>
            <AnimatePresence>
              {quoted && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 text-sm text-brand-yellow"
                >
                  Quote ready. It covers {items.length}{" "}
                  {items.length === 1 ? "piece" : "pieces"}.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </div>
  );
}
