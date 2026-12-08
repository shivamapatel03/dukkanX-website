"use client";

import React from "react";

/**
 * Animated empty-state illustration matching the DukaanX NotificationsScreen
 * floating bell and tilted alert card animation, tuned for the pure black site canvas.
 */
export function NoAnnouncementsEmptyIllustration({
  className = "h-[140px] w-[140px]",
}: {
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute inset-4 rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, rgba(120, 61, 254, 0.22) 0%, rgba(163, 244, 91, 0.08) 45%, rgba(0, 0, 0, 0) 74%)",
        }}
      />

      <svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full overflow-visible"
      >
        {/* Layer 1: Breathing ground oval shadow */}
        <ellipse
          cx="120"
          cy="206"
          rx="46"
          ry="7.5"
          fill="#783DFE"
          className="dukkan-empty-shadow"
        />

        {/* Layer 2: Soft tilted Ice-Blue ghost alert card behind */}
        <g transform="rotate(-7 110 120)">
          <rect
            x="62"
            y="70"
            width="96"
            height="96"
            rx="12"
            fill="#E1EBFF"
            stroke="#5C5D64"
            strokeOpacity="0.45"
            strokeWidth="2.4"
          />
          <rect x="74" y="84" width="56" height="10" rx="5" fill="#EEF8FF" />
          <line
            x1="74"
            y1="106"
            x2="138"
            y2="106"
            stroke="#5C5D64"
            strokeOpacity="0.3"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="74"
            y1="120"
            x2="120"
            y2="120"
            stroke="#5C5D64"
            strokeOpacity="0.25"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        {/* Layer 3: Gentle floating & swaying Notification Bell */}
        <g className="dukkan-empty-bell">
          {/* Bottom Purple Clapper ball */}
          <circle
            cx="122"
            cy="166"
            r="11"
            fill="#783DFE"
            stroke="#000000"
            strokeWidth="3.6"
          />

          {/* Top Purple Hanger ring */}
          <circle
            cx="122"
            cy="54"
            r="8"
            fill="#783DFE"
            stroke="#000000"
            strokeWidth="3.6"
          />

          {/* Main Bell Silhouette Fill */}
          <path
            d="M 122 62 C 92 62 80 86 80 122 L 70 148 Q 66 160 78 160 L 166 160 Q 178 160 174 148 L 164 122 C 164 86 152 62 122 62 Z"
            fill="#FFFFFF"
          />

          {/* Ice-Blue shading accent along inner right edge */}
          <path
            d="M 139.2 78.15 A 30 34 0 0 1 151 114.8"
            stroke="#E1EBFF"
            strokeOpacity="0.85"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Bottom Purple rim band inside bell skirt */}
          <path
            d="M 74 144 L 170 144 L 174 148 Q 178 160 166 160 L 78 160 Q 66 160 70 148 Z"
            fill="#783DFE"
          />
          <line
            x1="74"
            y1="144"
            x2="170"
            y2="144"
            stroke="#000000"
            strokeWidth="3"
          />

          {/* Soft Ice-Blue glare streak on bell left shoulder */}
          <path
            d="M 90.75 95.27 A 22 26 0 0 1 104.48 77.57"
            stroke="#EEF8FF"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Outer crisp black ink stroke */}
          <path
            d="M 122 62 C 92 62 80 86 80 122 L 70 148 Q 66 160 78 160 L 166 160 Q 178 160 174 148 L 164 122 C 164 86 152 62 122 62 Z"
            stroke="#000000"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Quiet purple badge on upper-right corner of bell */}
          <circle
            cx="158"
            cy="82"
            r="13"
            fill="#783DFE"
            stroke="#000000"
            strokeWidth="3.2"
          />
          <line
            x1="153"
            y1="82"
            x2="163"
            y2="82"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>

        {/* Layer 4: Minimal floating ambient dots matching the palette */}
        <circle
          cx="188"
          cy="48"
          r="5"
          fill="#783DFE"
          className="dukkan-empty-dot-a"
        />
        <circle
          cx="48"
          cy="70"
          r="4"
          fill="#EEF8FF"
          className="dukkan-empty-dot-b"
        />
        <circle
          cx="196"
          cy="152"
          r="4.5"
          fill="#A3F45B"
          className="dukkan-empty-dot-c"
        />
      </svg>
    </div>
  );
}
