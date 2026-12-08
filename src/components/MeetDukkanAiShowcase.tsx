"use client";

import React, { useEffect, useRef, useState } from "react";

export function MeetDukkanAiShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasEntered) return;

    if (typeof IntersectionObserver === "undefined") {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEntered]);

  return (
    <section
      ref={sectionRef}
      className="relative flex w-full flex-col items-center overflow-hidden bg-[#000000] px-5 pt-16 sm:px-6 sm:pt-24"
    >
      <h2 className="font-forum relative z-20 text-center text-[26px] font-normal leading-[1.15] tracking-[0.01em] text-white sm:text-[32px] md:text-[36px]">
        Meet DukkanAI
      </h2>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-140px] left-1/2 z-0 h-[380px] w-[380px] -translate-x-1/2 sm:bottom-[-170px] sm:h-[480px] sm:w-[480px]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(22, 163, 74, 0.56) 0%, rgba(25, 185, 7, 0.24) 36%, rgba(22, 163, 74, 0.06) 58%, rgba(0, 0, 0, 0) 74%)",
        }}
      />

      <div className="relative z-10 mt-7 flex h-[146px] w-full max-w-[290px] items-start justify-center overflow-hidden sm:mt-9 sm:h-[189px] sm:max-w-[370px] md:h-[216px] md:max-w-[420px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/aiicon.png"
          alt="DukkanAI"
          className={`h-[270px] w-[270px] max-w-none select-none sm:h-[350px] sm:w-[350px] md:h-[400px] md:w-[400px] ${
            hasEntered ? "dukkan-ai-spin-once" : ""
          }`}
          draggable={false}
        />
      </div>
    </section>
  );
}
