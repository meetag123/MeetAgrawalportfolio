import "../styles/globals.css";
import { ReactNode } from "react";
import TransitionProvider from "../components/TransitionProvider";
import PageTransition from "../components/PageTransition";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CustomCursor from "../components/CustomCursor";

export const metadata = {
  title: "Meet Agrawal — Full Stack Developer",
  description: "Full Stack Web Developer — React.js, Next.js, Node.js, MongoDB",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-brand-black text-white antialiased">
        <TransitionProvider>
          <CustomCursor />
          <Navbar />
          <PageTransition>
            {children}
          </PageTransition>
          <Footer />
        </TransitionProvider>
      </body>
    </html>
  );
}
