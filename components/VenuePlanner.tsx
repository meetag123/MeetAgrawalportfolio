"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Furniture = {
  id: string;
  name: string;
  price: number;
  color: string;
};

type PlacedItem = Furniture & {
  key: string;
  x: number;
  y: number;
};

const CATALOG: Furniture[] = [
  { id: "sofa", name: "Sofa", price: 24000, color: "#c4a574" },
  { id: "table", name: "Dining table", price: 18000, color: "#8b6b4a" },
  { id: "chair", name: "Chair", price: 4500, color: "#d9c4a5" },
  { id: "lamp", name: "Floor lamp", price: 3200, color: "#f2d27a" },
  { id: "plant", name: "Planter", price: 2100, color: "#6ea36b" },
  { id: "bed", name: "Bed", price: 28000, color: "#9aa7b8" },
];

const CELLS = 64;

export default function VenuePlanner() {
  const [selected, setSelected] = useState<Furniture>(CATALOG[0]);
  const [items, setItems] = useState<PlacedItem[]>([]);
  const [quoted, setQuoted] = useState(false);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price, 0),
    [items],
  );

  const place = (index: number) => {
    const x = index % 8;
    const y = Math.floor(index / 8);
    setQuoted(false);
    setItems((current) => [
      ...current,
      {
        ...selected,
        key: `${selected.id}-${Date.now()}-${index}`,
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
    <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0c]">
      <div className="grid lg:grid-cols-[220px_1fr_260px]">
        <aside className="border-b border-white/10 p-5 lg:border-b-0 lg:border-r">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">
            01 · Create venue
          </p>
          <p className="mt-3 text-sm text-white/60">
            Choose furniture, then click the floor to place it.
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
                <span className="text-xs text-white/45">
                  ₹{item.price.toLocaleString("en-IN")}
                </span>
              </button>
            ))}
          </div>
        </aside>

        <div className="p-5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">
            02 · Place furniture
          </p>
          <div
            className="relative mt-4 aspect-square overflow-hidden rounded-2xl border border-white/10"
            style={{
              background:
                "linear-gradient(180deg, #1a1714 0%, #121110 100%)",
              perspective: "900px",
            }}
          >
            <div
              className="absolute inset-[8%] grid grid-cols-8 grid-rows-8 gap-1"
              style={{ transform: "rotateX(52deg) rotateZ(-18deg)" }}
            >
              {Array.from({ length: CELLS }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => place(index)}
                  className="rounded-[4px] bg-white/[0.05] transition-colors hover:bg-brand-yellow/20"
                  aria-label={`Place ${selected.name}`}
                />
              ))}
            </div>

            <div
              className="pointer-events-none absolute inset-[8%] grid grid-cols-8 grid-rows-8 gap-1"
              style={{ transform: "rotateX(52deg) rotateZ(-18deg)" }}
            >
              {items.map((item) => (
                <motion.div
                  key={item.key}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="rounded-[4px] shadow-lg"
                  style={{
                    gridColumn: item.x + 1,
                    gridRow: item.y + 1,
                    background: item.color,
                  }}
                />
              ))}
            </div>
          </div>
          <p className="mt-3 text-xs text-white/40">
            Click a tile to drop the selected piece into the 3D venue.
          </p>
        </div>

        <aside className="border-t border-white/10 p-5 lg:border-l lg:border-t-0">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">
            03 · Get quote
          </p>
          <div className="mt-4 max-h-48 space-y-2 overflow-auto pr-1">
            {items.length === 0 && (
              <p className="text-sm text-white/40">No furniture placed yet.</p>
            )}
            {items.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => remove(item.key)}
                className="flex w-full items-center justify-between rounded-xl border border-white/10 px-3 py-2 text-left text-sm hover:border-white/25"
              >
                <span>{item.name}</span>
                <span className="text-white/45">
                  ₹{item.price.toLocaleString("en-IN")}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <div className="flex items-end justify-between">
              <span className="text-sm text-white/50">Estimated quote</span>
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
                  Quote ready. Layout saved with {items.length}{" "}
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
