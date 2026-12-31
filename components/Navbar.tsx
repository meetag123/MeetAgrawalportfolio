"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { profile } from "../data/profile";
import { ease } from "./Reveal";

const links = [
  { id: "projects", label: "Work" },
  { id: "skills", label: "Services" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });

  // Highlight the section crossing the middle of the screen
  useEffect(() => {
    setActive("");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else
            setActive((current) =>
              current === entry.target.id ? "" : current,
            );
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    links.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) =>
      event.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 768px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-brand-black/85 text-white backdrop-blur-md">
      <nav
        aria-label="Main"
        className="wrap flex h-16 items-center justify-between gap-6"
      >
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="font-display text-lg font-bold tracking-tight"
        >
          Meet Agrawal<span className="text-brand-yellow">.</span>
        </Link>

        <div className="hidden items-center gap-7 text-[15px] text-white/75 md:flex">
          {links.map(({ id, label }) => (
            <Link
              key={id}
              href={`/#${id}`}
              aria-current={active === id ? "true" : undefined}
              className="link-draw hover:text-white aria-[current]:text-white"
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <a
            href={profile.resume}
            download
            className="link-draw hidden text-[15px] text-white/75 hover:text-white lg:block"
          >
            Download CV
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="btn btn-primary !px-4 !py-2 !text-sm"
          >
            Email me
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[7px] md:hidden"
          >
            <span
              className={`h-0.5 w-6 bg-white transition-transform duration-300 ${open ? "translate-y-[4.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-6 bg-white transition-transform duration-300 ${open ? "-translate-y-[4.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand-yellow"
      />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-auto bg-brand-black md:hidden"
          >
            <div className="wrap flex min-h-full flex-col justify-between gap-10 py-8">
              <div>
                {links.map(({ id, label }, index) => (
                  <motion.div
                    key={id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: index * 0.05, ease }}
                  >
                    <Link
                      href={`/#${id}`}
                      onClick={() => setOpen(false)}
                      className="block border-b border-white/10 py-4 font-display text-4xl font-bold tracking-tight"
                    >
                      {label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <a href={profile.resume} download className="btn btn-ghost">
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
