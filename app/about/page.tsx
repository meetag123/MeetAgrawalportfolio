import type { Metadata } from "next";
import About from "../../components/About";
import Experience from "../../components/Experience";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="pt-16">
      <h1 className="sr-only">About Meet Agrawal</h1>
      <About />
      <Experience />
    </main>
  );
}
