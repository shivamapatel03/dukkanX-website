import React from "react";
import { AnnouncementPopup } from "@/components/AnnouncementPopup";
import { ThemeBorderButton } from "@/components/ThemeBorderButton";
import { fetchWebsiteAnnouncementsFromAdmin } from "@/lib/announcements";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await fetchWebsiteAnnouncementsFromAdmin();

  return (
    <main className="w-full overflow-x-hidden bg-[#000000] text-white">
      {/* First Fold: Hero Copy, CTA & App Preview */}
      <section className="relative flex h-dvh min-h-[620px] w-full flex-col items-center overflow-hidden bg-[#000000] px-5 pt-8 sm:px-6 sm:pt-12 md:pt-14">
        {/* Centered Hero Copy & CTA */}
        <div className="relative z-20 mx-auto flex max-w-[340px] flex-col items-center text-center sm:max-w-[540px]">
          <h1 className="text-[22px] font-semibold leading-[1.24] tracking-[-0.025em] text-white sm:text-[28px] md:text-[31px]">
            One app to manage billing, products, sales and your business growth.
          </h1>

          <div className="mt-5 sm:mt-6">
            <ThemeBorderButton href="/announcements">Test App</ThemeBorderButton>
          </div>
        </div>

        {/* Phone Mockup Stage with Left Green & Right Purple Ambient Glow */}
        <div className="relative mt-4 flex w-full flex-1 items-start justify-center sm:mt-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[10px] z-0 sm:top-[20px]"
          >
            {/* Left Green Glow */}
            <div
              className="absolute left-1/2 top-0 h-[460px] w-[460px] -translate-x-[calc(50%+115px)] sm:h-[620px] sm:w-[620px] sm:-translate-x-[calc(50%+175px)]"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(34, 197, 94, 0.54) 0%, rgba(22, 163, 74, 0.28) 34%, rgba(22, 163, 74, 0.08) 56%, rgba(0, 0, 0, 0) 74%)",
              }}
            />
            {/* Right Purple Glow */}
            <div
              className="absolute left-1/2 top-0 h-[460px] w-[460px] -translate-x-[calc(50%-115px)] sm:h-[620px] sm:w-[620px] sm:-translate-x-[calc(50%-175px)]"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(124, 58, 237, 0.60) 0%, rgba(147, 51, 234, 0.30) 34%, rgba(147, 51, 234, 0.08) 56%, rgba(0, 0, 0, 0) 74%)",
              }}
            />
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/frame.png"
            alt="DukaanX App Preview"
            className="relative z-10 w-[min(158vw,680px)] max-w-none select-none sm:w-[700px] md:w-[740px] lg:w-[780px]"
            draggable={false}
          />
        </div>
      </section>

      {/* Final Section: Meet DukkanAI Showcase */}
      <section className="relative flex w-full flex-col items-center overflow-hidden bg-[#000000] px-5 pt-20 sm:px-6 sm:pt-28">
        <h2 className="font-forum relative z-20 text-center text-[28px] font-normal leading-[1.15] tracking-[0.01em] text-white sm:text-[34px] md:text-[38px]">
          Meet DukkanAI
        </h2>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-160px] left-1/2 z-0 h-[440px] w-[440px] -translate-x-1/2 sm:bottom-[-200px] sm:h-[560px] sm:w-[560px]"
          style={{
            background:
              "radial-gradient(circle at center, rgba(22, 163, 74, 0.56) 0%, rgba(25, 185, 7, 0.24) 36%, rgba(22, 163, 74, 0.06) 58%, rgba(0, 0, 0, 0) 74%)",
          }}
        />

        <div className="relative z-10 mt-8 flex h-[172px] w-full max-w-[340px] items-start justify-center overflow-hidden sm:mt-10 sm:h-[226px] sm:max-w-[440px] md:h-[258px] md:max-w-[500px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/aiicon.png"
            alt="DukkanAI"
            className="h-[320px] w-[320px] max-w-none select-none sm:h-[420px] sm:w-[420px] md:h-[480px] md:w-[480px]"
            draggable={false}
          />
        </div>
      </section>

      {/* Admin-Controlled Floating Bottom Announcement Popup */}
      <AnnouncementPopup initialPopup={data.popup} />
    </main>
  );
}
