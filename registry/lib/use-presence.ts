"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "./use-reduced-motion";

export function usePresence(open: boolean, exitMs = 140) {
  const reduced = useReducedMotion();
  const [present, setPresent] = useState(open);
  const [leaving, setLeaving] = useState(false);

  if (open && (!present || leaving)) {
    setPresent(true);
    setLeaving(false);
  } else if (!open && present && !leaving) {
    setLeaving(true);
  }

  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => {
      setPresent(false);
      setLeaving(false);
    }, reduced ? 1 : exitMs);
    return () => window.clearTimeout(timer);
  }, [leaving, reduced, exitMs]);

  return { present, leaving };
}
