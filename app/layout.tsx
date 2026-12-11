import * as React from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import { TeconzHeader } from "@/components/teconz-header";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "TECONZ — Your next big move",
  description:
    "Websites, marketing and AI solutions built to move your business forward.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plusJakarta.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#dce9fa] text-[#020c20] font-sans selection:bg-[#0755ff]/15 selection:text-[#020c20]">
        <React.Suspense fallback={null}>
          <TeconzHeader />
        </React.Suspense>
        {children}
      </body>
    </html>
  );
}
