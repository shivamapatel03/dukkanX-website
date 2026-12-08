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
        {/* Top Minimal Navigation Bar */}
        <header className="flex items-center justify-between gap-4 border-b border-white/10 pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <AltArrowLeftIcon size={16} />
            <span>Back to Home</span>
          </Link>

          {settings.testBuildVersion && (
            <span className="text-xs font-medium text-zinc-300">
              {settings.testBuildVersion}
            </span>
          )}
        </header>

        {/* Admin-Controlled Page Header */}
        <section className="mt-10 sm:mt-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A3F45B]" />
            <span>Announcements & App Updates</span>
          </div>

          <h1 className="mt-5 text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-white sm:text-[32px]">
            {settings.pageTitle}
          </h1>

          {settings.pageSubtitle && (
            <p className="mt-3.5 max-w-2xl text-[14px] leading-7 text-zinc-400 sm:text-[15px]">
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

        {/* Admin-Controlled Updates Feed */}
        <section className="mt-10 space-y-4 sm:mt-12">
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
            announcements.map((item) => {
              const cardContent = (
                <article className="rounded-[15px] bg-[#08080A] p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-white">
                        {item.badge}
                      </span>

                      {item.version && (
                        <span className="text-[11px] font-medium text-[#A3F45B]">
                          {item.version}
                        </span>
                      )}

                      {item.isPinned && (
                        <span className="rounded-full border border-[#9333EA]/30 bg-[#9333EA]/15 px-2.5 py-0.5 text-[11px] font-medium text-purple-200">
                          Pinned
                        </span>
                      )}
                    </div>

                    {item.publishedAt && (
                      <span className="text-xs text-zinc-500">
                        {formatPublishedDate(item.publishedAt)}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 text-lg font-semibold leading-snug tracking-[-0.02em] text-white sm:text-xl">
                    {item.title}
                  </h2>

                  <p className="mt-2.5 whitespace-pre-line text-sm leading-7 text-zinc-300 sm:text-[15px]">
                    {item.summary}
                  </p>

                  {item.actionUrl && (
                    <div className="mt-5 pt-1">
                      <a
                        href={item.actionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.1]"
                      >
                        <span>{item.actionLabel || "Open Update Link"}</span>
                        <ArrowRightUpIcon size={14} />
                      </a>
                    </div>
                  )}
                </article>
              );

              if (item.isPinned || item.showInPopup) {
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-gradient-to-r from-[#22C55E]/40 via-white/15 to-[#9333EA]/40 p-[1px]"
                  >
                    {cardContent}
                  </div>
                );
              }

              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-white/10"
                >
                  {cardContent}
                </div>
              );
            })
          )}
        </section>
      </div>
    </main>
  );
}
