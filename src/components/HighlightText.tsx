"use client";

import React, { useEffect, useRef, useState } from "react";

interface HighlightTextProps {
  children: React.ReactNode;
  active?: boolean;
  delayMs?: number;
  className?: string;
}

export function HighlightText({
  children,
  active,
  delayMs = 220,
  className = "",
}: HighlightTextProps) {
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const [internalActive, setInternalActive] = useState(false);

  useEffect(() => {
    if (active !== undefined) {
      if (!active) {
        setInternalActive(false);
        return;
      }
      const timer = window.setTimeout(() => setInternalActive(true), delayMs);
      return () => window.clearTimeout(timer);
    }

    const el = spanRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setInternalActive(true), delayMs);
      return () => window.clearTimeout(timer);
    }

    let timerId: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          timerId = window.setTimeout(() => setInternalActive(true), delayMs);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [active, delayMs]);

  return (
    <span
      ref={spanRef}
      data-active={internalActive ? "true" : "false"}
      className={`dukkan-scroll-highlight ${className}`}
    >
      {children}
    </span>
  );
}
