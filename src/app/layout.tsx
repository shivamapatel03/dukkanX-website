import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const forum = localFont({
  src: "./fonts/Forum-Regular.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-forum",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DukkanX — Smart Billing, Inventory & Business Growth",
  description:
    "One app to manage billing, products, sales and your business growth.",
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    shortcut: ["/logo.png"],
    apple: [{ url: "/logo.png", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${forum.variable} dark`}>
      <body className="min-h-screen overflow-x-hidden bg-[#000000] text-white antialiased selection:bg-[#A3F45B] selection:text-black">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
