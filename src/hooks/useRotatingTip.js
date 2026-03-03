import { useState, useEffect } from "react";
import { TIPS_LIST } from "../data/tips";

export function useRotatingTip(intervalMs = 4000) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TIPS_LIST.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);

  return TIPS_LIST[index];
}