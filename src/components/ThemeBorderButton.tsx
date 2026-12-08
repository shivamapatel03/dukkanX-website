import React from "react";
import Link from "next/link";

interface ThemeBorderButtonProps {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
}

export function ThemeBorderButton({
  href,
  children,
  external = false,
  className = "",
}: ThemeBorderButtonProps) {
  const inner = (
    <>
      <span
        aria-hidden="true"
        className="dukkan-border-walk-beam pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px]"
      />
      <span
        className={`relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FFFFFF] px-7 py-3 text-[14px] font-medium leading-none tracking-[-0.01em] text-[#050505] transition-colors duration-200 hover:bg-zinc-100 ${className}`}
      >
        {children}
      </span>
    </>
  );

  const wrapperClass =
    "relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-[#22C55E]/55 via-[#A3F45B]/35 to-[#9333EA]/60 p-[2px]";

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={wrapperClass}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={wrapperClass}>
      {inner}
    </Link>
  );
}
