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
    let interval = 0;
    setVisible("");
    const startTimer = window.setTimeout(() => {
      let index = 0;
      interval = window.setInterval(() => {
        if (index >= text.length) {
          window.clearInterval(interval);
          return;
        }
        const next = text.slice(0, index + 1);
        index += 1;
        setVisible(next);
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  return <span className={className}>{visible}</span>;
}
