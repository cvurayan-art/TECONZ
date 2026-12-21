import * as React from "react";
import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import { TeconzHeader } from "@/components/layout/Header/Header";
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
  metadataBase: new URL("https://www.teconz.com"),
  title: "TECONZ",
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
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PNRS6KH3"
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <React.Suspense
          fallback={
            <div
              aria-hidden="true"
              className="pointer-events-none sticky top-0 z-40 h-[74px] w-full sm:h-[90px] min-[761px]:hidden"
            />
          }
        >
          <TeconzHeader />
        </React.Suspense>
        {children}
      </body>
    </html>
  );
}
