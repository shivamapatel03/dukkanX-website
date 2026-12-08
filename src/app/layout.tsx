import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DukaanX — Smart Billing, Inventory & Business Growth",
  description:
    "One app to manage billing, products, sales and your business growth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body className="min-h-screen overflow-x-hidden bg-[#000000] text-white antialiased selection:bg-[#A3F45B] selection:text-black">
        {children}
      </body>
    </html>
  );
}
