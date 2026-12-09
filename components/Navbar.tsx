"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav
      className={`fixed w-full z-40 top-4 left-0 flex justify-center transition px-4`}
    >
      <div
        className={`w-full max-w-6xl bg-black/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/5 flex items-center justify-between gap-4 ${scrolled ? "shadow-lg" : ""}`}
      >
        <Link
          href="/"
          className="text-brand-yellow font-bold hover:text-brand-yellow/90 transition-colors"
        >
          MEET AGRAWAL
        </Link>
        <div className="hidden md:flex gap-4 text-sm text-white/80">
          <Link href="/#about">About</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#skills">Skills</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#contact">Contact</Link>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden ml-2 p-2">
          <div className="w-6 h-0.5 bg-white/90 mb-1" />
          <div className="w-6 h-0.5 bg-white/90 mb-1" />
          <div className="w-6 h-0.5 bg-white/90" />
        </button>
        <div className="ml-4 flex items-center gap-2">
          <a
            href="/Meet-Agrawal-Resume.pdf"
            download
            className="border border-white/10 px-3 py-1 rounded-sm text-sm text-white/90 hover:border-brand-yellow/60 hover:text-brand-yellow transition-colors"
          >
            CV
          </a>
          <a
            href="mailto:agrawalmeet659@gmail.com"
            className="bg-brand-yellow text-black px-3 py-1 rounded-sm text-sm font-medium"
          >
            Let's Talk
          </a>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl mb-6">
              <Link href="/#about" onClick={() => setOpen(false)}>
                About
              </Link>
            </div>
            <div className="text-3xl mb-6">
              <Link href="/#experience" onClick={() => setOpen(false)}>
                Experience
              </Link>
            </div>
            <div className="text-3xl mb-6">
              <Link href="/#skills" onClick={() => setOpen(false)}>
                Skills
              </Link>
            </div>
            <div className="text-3xl mb-6">
              <Link href="/#projects" onClick={() => setOpen(false)}>
                Projects
              </Link>
            </div>
            <div className="text-3xl mb-6">
              <Link href="/#contact" onClick={() => setOpen(false)}>
                Contact
              </Link>
              </div>
            <div className="mt-6">
              <a
                href="mailto:agrawalmeet659@gmail.com"
                className="px-6 py-3 bg-brand-yellow text-black rounded"
              >
                Let's Talk
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
