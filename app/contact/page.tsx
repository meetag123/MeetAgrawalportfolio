import type { Metadata } from "next";
import Contact from "../../components/Contact";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main className="pt-16">
      <h1 className="sr-only">Contact Meet Agrawal</h1>
      <Contact />
    </main>
  );
}
