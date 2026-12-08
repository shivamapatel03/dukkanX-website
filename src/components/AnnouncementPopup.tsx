"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRightUpIcon } from "@solar-icons/react/outline/arrow-right-up";
import { CloseIcon } from "@solar-icons/react/outline/close";
import type {
  WebsiteAnnouncementsPayload,
  WebsitePopupPayload,
} from "@/lib/announcements";

export function AnnouncementPopup({
  initialPopup,
}: {
  initialPopup: WebsitePopupPayload;
}) {
  const [popup, setPopup] = useState<WebsitePopupPayload>(initialPopup);
  const [dismissedKey, setDismissedKey] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function syncPopup() {
      try {
        const res = await fetch("/api/announcements", { cache: "no-store" });
        if (!res.ok) return;
        const json = (await res.json()) as WebsiteAnnouncementsPayload;
        if (active && json?.popup) {
          setPopup(json.popup);
        }
      } catch {
        // Retain current state gracefully when offline
      }
    }

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        syncPopup();
      }
    };

    const interval = setInterval(syncPopup, 30_000);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      active = false;
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const currentKey = `${popup.announcementId ?? "default"}|${popup.title}|${popup.message}`;

  if (!popup.enabled || dismissedKey === currentKey) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 inset-x-4 z-40 mx-auto max-w-[520px] sm:bottom-5"
    >
      <div className="rounded-2xl bg-gradient-to-r from-[#22C55E]/35 via-white/15 to-[#9333EA]/35 p-[1px] shadow-[0_16px_48px_rgba(0,0,0,0.85)]">
        <div className="flex flex-col gap-3 rounded-[15px] bg-[#0B0B0D]/95 px-4 py-3.5 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {popup.badge && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-[#A3F45B]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A3F45B]" />
                    {popup.badge}
                  </span>
                )}
                {popup.version && (
                  <span className="text-[11px] font-medium text-zinc-400">
                    {popup.version}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setDismissedKey(currentKey)}
                aria-label="Dismiss announcement"
                className="rounded-full p-1 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer sm:hidden"
              >
                <CloseIcon size={14} />
              </button>
            </div>

            <p className="mt-1 truncate text-[13.5px] font-semibold tracking-[-0.01em] text-white">
              {popup.title}
            </p>

            {popup.message && (
              <p className="mt-0.5 line-clamp-2 text-[12px] text-zinc-400 sm:line-clamp-1">
                {popup.message}
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-center justify-end gap-1.5">
            <Link
              href={popup.ctaHref || "/announcements"}
              className="inline-flex w-full items-center justify-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-medium text-black transition-colors duration-200 hover:bg-zinc-200 sm:w-auto"
            >
              <span>{popup.ctaText || "View Updates"}</span>
              <ArrowRightUpIcon size={14} />
            </Link>

            <button
              type="button"
              onClick={() => setDismissedKey(currentKey)}
              aria-label="Dismiss announcement"
              className="hidden rounded-full p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer sm:inline-flex"
            >
              <CloseIcon size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
