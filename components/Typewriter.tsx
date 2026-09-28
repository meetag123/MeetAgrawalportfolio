"use client";
import React, { useEffect, useState } from "react";

type Props = {
  text: string;
  speed?: number; // ms per char
  startDelay?: number; // ms before starting
  className?: string;
};

export default function Typewriter({ text, speed = 60, startDelay = 0, className }: Props) {
  const [visible, setVisible] = useState("");

  useEffect(() => {
    let mounted = true;
    const startTimer = setTimeout(() => {
      let i = 0;
      const t = setInterval(() => {
        if (!mounted) return;
        setVisible((s) => s + text[i]);
        i += 1;
        if (i >= text.length) {
          clearInterval(t);
        }
      }, speed);
    }, startDelay);

    return () => {
      mounted = false;
      clearTimeout(startTimer);
    };
  }, [text, speed, startDelay]);

  return <span className={className}>{visible}</span>;
}
