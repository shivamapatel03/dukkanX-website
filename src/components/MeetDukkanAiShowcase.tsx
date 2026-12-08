"use client";

import React, { useEffect, useRef, useState } from "react";
import { HighlightText } from "@/components/HighlightText";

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
        Meet{" "}
        <HighlightText active={hasEntered} delayMs={150}>
          DukkanAI
        </HighlightText>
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
        <svg
          viewBox="0 0 240 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="DukkanAI"
          className="h-[270px] w-[270px] shrink-0 select-none sm:h-[350px] sm:w-[350px] md:h-[400px] md:w-[400px]"
        >
          {/* Bottom 4 cardinal petals: slow anti-clockwise one-time rotation */}
          <g className={hasEntered ? "dukkan-ai-petals-bottom" : undefined}>
            <path
              d="M120 132C97 115 83 84 92 53C100 27 111 12 120 12C129 12 140 27 148 53C157 84 143 115 120 132Z"
              fill="url(#aiicon-paint0)"
              strokeWidth="1.2"
              stroke="url(#aiicon-paint1)"
            />
            <path
              d="M108 120C125 97 156 83 187 92C213 100 228 111 228 120C228 129 213 140 187 148C156 157 125 143 108 120Z"
              fill="url(#aiicon-paint2)"
              strokeWidth="1.2"
              stroke="url(#aiicon-paint3)"
            />
            <path
              d="M120 108C143 125 157 156 148 187C140 213 129 228 120 228C111 228 100 213 92 187C83 156 97 125 120 108Z"
              fill="url(#aiicon-paint4)"
              strokeWidth="1.2"
              stroke="url(#aiicon-paint5)"
            />
            <path
              d="M132 120C115 143 84 157 53 148C27 140 12 129 12 120C12 111 27 100 53 92C84 83 115 97 132 120Z"
              fill="url(#aiicon-paint6)"
              strokeWidth="1.2"
              stroke="url(#aiicon-paint7)"
            />
          </g>

          {/* Upper 4 diagonal petals: slow clockwise one-time rotation */}
          <g className={hasEntered ? "dukkan-ai-petals-upper" : undefined}>
            <path
              d="M114.343 125.657C106.565 102.322 117.879 69.7954 146.163 52.8248C169.497 39.3898 189.296 36.5614 196.368 43.6324C203.439 50.7035 200.61 70.5025 187.175 93.837C170.205 122.121 137.678 133.435 114.343 125.657Z"
              fill="url(#aiicon-paint8)"
              strokeWidth="1.2"
              stroke="url(#aiicon-paint9)"
            />
            <path
              d="M114.343 114.343C137.678 106.565 170.205 117.879 187.175 146.163C200.61 169.497 203.439 189.296 196.368 196.368C189.297 203.439 169.498 200.61 146.163 187.175C117.879 170.205 106.565 137.678 114.343 114.343Z"
              fill="url(#aiicon-paint10)"
              strokeWidth="1.2"
              stroke="url(#aiicon-paint11)"
            />
            <path
              d="M125.657 114.343C133.435 137.678 122.121 170.205 93.837 187.175C70.5025 200.61 50.7035 203.439 43.6325 196.368C36.5614 189.297 39.3898 169.498 52.8248 146.163C69.7954 117.879 102.322 106.565 125.657 114.343Z"
              fill="url(#aiicon-paint12)"
              strokeWidth="1.2"
              stroke="url(#aiicon-paint13)"
            />
            <path
              d="M125.657 125.657C102.322 133.435 69.7954 122.121 52.8248 93.837C39.3898 70.5025 36.5614 50.7035 43.6324 43.6325C50.7035 36.5614 70.5025 39.3898 93.837 52.8248C122.121 69.7954 133.435 102.322 125.657 125.657Z"
              fill="url(#aiicon-paint14)"
              strokeWidth="1.2"
              stroke="url(#aiicon-paint15)"
            />
          </g>

          {/* Center green sphere */}
          <path
            d="M120 142.5C132.426 142.5 142.5 132.426 142.5 120C142.5 107.574 132.426 97.5 120 97.5C107.574 97.5 97.5 107.574 97.5 120C97.5 132.426 107.574 142.5 120 142.5Z"
            fill="url(#aiicon-paint16)"
            strokeWidth="0.8"
            stroke="#19B907"
          />

          <defs>
            <linearGradient
              id="aiicon-paint0"
              x1="96"
              y1="18"
              x2="133"
              y2="132"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#B999DC" />
              <stop offset="0.28" stopColor="#9266C7" />
              <stop offset="0.6" stopColor="#733CD1" />
              <stop offset="1" stopColor="#462175" />
            </linearGradient>
            <linearGradient
              id="aiicon-paint1"
              x1="93"
              y1="24"
              x2="148"
              y2="126"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#D7BDF0" stopOpacity="0.8" />
              <stop offset="0.5" stopColor="#BA8EEA" stopOpacity="0.5" />
              <stop offset="1" stopColor="#D3A7FF" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient
              id="aiicon-paint2"
              x1="222"
              y1="96"
              x2="108"
              y2="133"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#B999DC" />
              <stop offset="0.28" stopColor="#9266C7" />
              <stop offset="0.6" stopColor="#733CD1" />
              <stop offset="1" stopColor="#462175" />
            </linearGradient>
            <linearGradient
              id="aiicon-paint3"
              x1="216"
              y1="93"
              x2="114"
              y2="148"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#D7BDF0" stopOpacity="0.8" />
              <stop offset="0.5" stopColor="#BA8EEA" stopOpacity="0.5" />
              <stop offset="1" stopColor="#D3A7FF" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient
              id="aiicon-paint4"
              x1="144"
              y1="222"
              x2="107"
              y2="108"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#B999DC" />
              <stop offset="0.28" stopColor="#9266C7" />
              <stop offset="0.6" stopColor="#733CD1" />
              <stop offset="1" stopColor="#462175" />
            </linearGradient>
            <linearGradient
              id="aiicon-paint5"
              x1="147"
              y1="216"
              x2="92"
              y2="114"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#D7BDF0" stopOpacity="0.8" />
              <stop offset="0.5" stopColor="#BA8EEA" stopOpacity="0.5" />
              <stop offset="1" stopColor="#D3A7FF" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient
              id="aiicon-paint6"
              x1="18"
              y1="144"
              x2="132"
              y2="107"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#B999DC" />
              <stop offset="0.28" stopColor="#9266C7" />
              <stop offset="0.6" stopColor="#733CD1" />
              <stop offset="1" stopColor="#462175" />
            </linearGradient>
            <linearGradient
              id="aiicon-paint7"
              x1="24"
              y1="147"
              x2="126"
              y2="92"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#D7BDF0" stopOpacity="0.8" />
              <stop offset="0.5" stopColor="#BA8EEA" stopOpacity="0.5" />
              <stop offset="1" stopColor="#D3A7FF" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient
              id="aiicon-paint8"
              x1="173.033"
              y1="31.6116"
              x2="126.364"
              y2="143.334"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#C9ACEA" />
              <stop offset="0.24" stopColor="#A67BDB" />
              <stop offset="0.58" stopColor="#994FF3" />
              <stop offset="0.82" stopColor="#8843DE" />
              <stop offset="1" stopColor="#66309C" />
            </linearGradient>
            <linearGradient
              id="aiicon-paint9"
              x1="168.79"
              y1="33.0258"
              x2="135.556"
              y2="144.042"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#D7BDF0" stopOpacity="0.8" />
              <stop offset="0.5" stopColor="#BA8EEA" stopOpacity="0.5" />
              <stop offset="1" stopColor="#D3A7FF" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient
              id="aiicon-paint10"
              x1="208.388"
              y1="173.033"
              x2="96.6655"
              y2="126.364"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#C9ACEA" />
              <stop offset="0.24" stopColor="#A67BDB" />
              <stop offset="0.58" stopColor="#994FF3" />
              <stop offset="0.82" stopColor="#8843DE" />
              <stop offset="1" stopColor="#66309C" />
            </linearGradient>
            <linearGradient
              id="aiicon-paint11"
              x1="206.974"
              y1="168.79"
              x2="95.9584"
              y2="135.556"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#D7BDF0" stopOpacity="0.8" />
              <stop offset="0.5" stopColor="#BA8EEA" stopOpacity="0.5" />
              <stop offset="1" stopColor="#D3A7FF" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient
              id="aiicon-paint12"
              x1="66.967"
              y1="208.388"
              x2="113.636"
              y2="96.6655"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#C9ACEA" />
              <stop offset="0.24" stopColor="#A67BDB" />
              <stop offset="0.58" stopColor="#994FF3" />
              <stop offset="0.82" stopColor="#8843DE" />
              <stop offset="1" stopColor="#66309C" />
            </linearGradient>
            <linearGradient
              id="aiicon-paint13"
              x1="71.2096"
              y1="206.974"
              x2="104.444"
              y2="95.9584"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#D7BDF0" stopOpacity="0.8" />
              <stop offset="0.5" stopColor="#BA8EEA" stopOpacity="0.5" />
              <stop offset="1" stopColor="#D3A7FF" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient
              id="aiicon-paint14"
              x1="31.6116"
              y1="66.967"
              x2="143.334"
              y2="113.636"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#C9ACEA" />
              <stop offset="0.24" stopColor="#A67BDB" />
              <stop offset="0.58" stopColor="#994FF3" />
              <stop offset="0.82" stopColor="#8843DE" />
              <stop offset="1" stopColor="#66309C" />
            </linearGradient>
            <linearGradient
              id="aiicon-paint15"
              x1="33.0258"
              y1="71.2096"
              x2="144.042"
              y2="104.444"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#D7BDF0" stopOpacity="0.8" />
              <stop offset="0.5" stopColor="#BA8EEA" stopOpacity="0.5" />
              <stop offset="1" stopColor="#D3A7FF" stopOpacity="0.65" />
            </linearGradient>
            <radialGradient
              id="aiicon-paint16"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(113.7 110.1) scale(38.25)"
            >
              <stop stopColor="#19B907" />
              <stop offset="1" stopColor="#F1DFFA" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
