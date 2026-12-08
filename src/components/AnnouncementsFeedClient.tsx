"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AltArrowLeftIcon } from "@solar-icons/react/outline/alt-arrow-left";
import { ArrowRightUpIcon } from "@solar-icons/react/outline/arrow-right-up";
import { NoAnnouncementsEmptyIllustration } from "@/components/NoAnnouncementsEmptyIllustration";
import { ThemeBorderButton } from "@/components/ThemeBorderButton";
import type { WebsiteAnnouncementsPayload } from "@/lib/announcements";

function formatPublishedDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function AnnouncementsFeedClient({
  initialData,
}: {
  initialData: WebsiteAnnouncementsPayload;
}) {
  const [data, setData] = useState<WebsiteAnnouncementsPayload>(initialData);

  useEffect(() => {
    let active = true;

    async function refresh() {
      try {
        const res = await fetch("/api/announcements", { cache: "no-store" });
        if (!res.ok) return;
        const json = (await res.json()) as WebsiteAnnouncementsPayload;
        if (active && json?.settings) {
          setData(json);
        }
      } catch {
        // Keep current payload when offline
      }
    }

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        refresh();
      }
    };

    const interval = setInterval(refresh, 30_000);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      active = false;
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const { settings, announcements } = data;

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#000000] text-white">
      {/* Subtle Ambient Theme Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-[-120px] flex justify-center"
      >
        <div className="h-[260px] w-[260px] -translate-x-24 rounded-full bg-[#16A34A]/20 blur-[120px]" />
        <div className="h-[260px] w-[260px] translate-x-24 rounded-full bg-[#7C3AED]/25 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-16">
        {/* Top Minimal Back Icon */}
        <header>
          <Link
            href="/"
            aria-label="Back to Home"
            className="inline-flex items-center justify-center text-zinc-400 transition-colors hover:text-white"
          >
            <AltArrowLeftIcon size={22} />
          </Link>
        </header>

        {/* Admin-Controlled Page Header */}
        <section className="mt-8 sm:mt-10">
          <h1 className="text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-white sm:text-[32px]">
            {settings.pageTitle}
          </h1>

          {settings.pageSubtitle && (
            <p className="mt-3 max-w-2xl text-[14px] leading-7 text-zinc-400 sm:text-[15px]">
              {settings.pageSubtitle}
            </p>
          )}

          {settings.testAppUrl && (
            <div className="mt-6">
              <ThemeBorderButton href={settings.testAppUrl} external>
                <span>{settings.testAppCtaLabel || "Download Test Build"}</span>
                <ArrowRightUpIcon size={16} />
              </ThemeBorderButton>
            </div>
          )}
        </section>

        {/* Admin-Controlled Updates Feed (Text-Only Layout) */}
        <section className="mt-10 space-y-8 sm:mt-12">
          {announcements.length === 0 ? (
            <div className="flex flex-col items-center px-4 py-10 text-center sm:py-14">
              <NoAnnouncementsEmptyIllustration />
              <h2 className="mt-4 text-lg font-semibold tracking-[-0.015em] text-white">
                No announcements published yet
              </h2>
              <p className="mt-1.5 max-w-sm text-sm leading-6 text-zinc-400">
                App updates and announcements posted from the DukaanX Admin Panel will appear here automatically.
              </p>
            </div>
          ) : (
            announcements.map((item) => (
              <article key={item.id}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-medium text-zinc-400">
                      {item.badge}
                    </span>

                    {item.version && (
                      <span className="font-medium text-[#A3F45B]">
                        {item.version}
                      </span>
                    )}

                    {item.isPinned && (
                      <span className="font-medium text-purple-300">
                        Pinned
                      </span>
                    )}
                  </div>

                  {item.publishedAt && (
                    <span className="text-zinc-500">
                      {formatPublishedDate(item.publishedAt)}
                    </span>
                  )}
                </div>

                <h2 className="mt-1.5 text-lg font-semibold leading-snug tracking-[-0.02em] text-white sm:text-xl">
                  {item.title}
                </h2>

                <p className="mt-2 whitespace-pre-line text-sm leading-7 text-zinc-300 sm:text-[15px]">
                  {item.summary}
                </p>

                {item.actionUrl && (
                  <div className="mt-3">
                    <a
                      href={item.actionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#A3F45B] transition-colors hover:text-white"
                    >
                      <span>{item.actionLabel || "Open Update Link"}</span>
                      <ArrowRightUpIcon size={14} />
                    </a>
                  </div>
                )}
              </article>
            ))
          )}
        </section>
      </div>
    </main>
  );
}
