"use client";

import * as React from "react";
import { Clock, Mail, Sparkles } from "lucide-react";
import { PaperPlane } from "@/components/ui/paper-plane";
import { TeconzFooter } from "@/components/teconz-footer";

const CONTACT_DETAILS = [
  {
    label: "Direct Email",
    value: "hello@teconz.com",
    href: "mailto:hello@teconz.com",
    icon: Mail,
  },
  {
    label: "Response Time",
    value: "Within 24 hours",
    icon: Clock,
  },
  {
    label: "Capabilities",
    value: "Web, Marketing & AI Systems",
    icon: Sparkles,
  },
] as const;

export function TeconzContact() {
  return (
    <div
      className="relative flex flex-1 w-full flex-col overflow-x-hidden bg-[#dce9fa] text-[#020c20] antialiased dark:bg-[#020c20]"
      style={{
        fontFamily: '"Teconz Inter", var(--font-sans), Inter, Arial, sans-serif',
      }}
    >
      {/* Ambient sky-blue radial glow extending seamlessly behind the floating header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 52% at 74% 16%, rgba(164, 202, 255, 0.52) 0%, rgba(220, 233, 250, 0.16) 52%, rgba(220, 233, 250, 0) 76%), radial-gradient(circle at 18% 28%, rgba(255, 255, 255, 0.48) 0%, rgba(220, 233, 250, 0) 58%)",
        }}
      />

      {/* Subtle architectural blueprint dot grid matching Work page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: "radial-gradient(#4a7ad4 1.1px, transparent 1.3px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Ambient refracting liquid-glass aura behind the two-column contact stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[54%] h-[540px] w-[580px] -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 42% 40%, rgba(110, 174, 255, 0.34), rgba(255, 255, 255, 0.45) 48%, rgba(7, 85, 255, 0.12) 78%, transparent 100%)",
        }}
      />

      {/* Two-Column Contact Section: Left intro + details, Right PaperPlane letter inside glass card */}
      <main className="relative z-10 mx-auto flex flex-1 w-full max-w-[1320px] items-center px-5 pb-16 pt-48 sm:px-8 md:pt-36 lg:px-12">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: TECONZ Contact Copy & Direct Details */}
          <div className="lg:col-span-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
              Start a Conversation
            </p>
            <h1 className="mt-4 text-[42px] font-bold leading-[1.02] tracking-[-0.045em] text-[#020c20] sm:text-[54px] lg:text-[62px]">
              Tell us what
              <br />
              <span className="text-[#0755ff]">we can build.</span>
            </h1>
            <p className="mt-5 max-w-[500px] text-[17px] leading-[1.52] tracking-[-0.02em] text-[#414c60] sm:text-[18px]">
              Whether you need a high-converting website, a product launch
              engine, or custom AI software, send us a quick note and we&apos;ll
              reply within one business day.
            </p>

            {/* Frosted glass contact detail tiles */}
            <div className="mt-8 grid max-w-[500px] grid-cols-1 gap-3.5 sm:grid-cols-2">
              {CONTACT_DETAILS.map((item, idx) => {
                const Icon = item.icon;
                const inner = (
                  <div
                    className="flex items-start gap-3.5 rounded-[20px] border border-white/85 px-4 py-3.5 backdrop-blur-xl backdrop-saturate-150 transition-transform duration-200 hover:-translate-y-0.5"
                    style={{
                      background:
                        "linear-gradient(145deg, rgba(255, 255, 255, 0.58) 0%, rgba(226, 238, 255, 0.42) 100%)",
                      boxShadow:
                        "inset 0 1px 1px rgba(255, 255, 255, 0.95), 0 14px 30px -18px rgba(16, 56, 142, 0.22)",
                    }}
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0755ff]/10 text-[#0755ff]">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#0049e1]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 truncate text-[14.5px] font-semibold tracking-[-0.015em] text-[#020c20]">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                return (
                  <div
                    key={item.label}
                    className={idx === 2 ? "sm:col-span-2" : undefined}
                  >
                    {"href" in item && item.href ? (
                      <a href={item.href} className="block rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0755ff]">
                        {inner}
                      </a>
                    ) : (
                      inner
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive PaperPlane Letter inside Frosted Glass Container */}
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div
              className="w-full max-w-[500px] rounded-[34px] border border-white/85 p-5 backdrop-blur-2xl backdrop-saturate-150 sm:p-7"
              style={{
                background:
                  "linear-gradient(145deg, rgba(255, 255, 255, 0.54) 0%, rgba(222, 236, 255, 0.4) 52%, rgba(255, 255, 255, 0.5) 100%)",
                boxShadow:
                  "inset 0 1.5px 2px rgba(255, 255, 255, 0.96), inset 0 -2px 10px rgba(59, 130, 246, 0.12), 0 28px 60px -24px rgba(16, 56, 142, 0.24), 0 6px 18px rgba(16, 56, 142, 0.08)",
              }}
            >
              <div className="mx-auto w-full max-w-md">
                <PaperPlane
                  to="TECONZ"
                  watermark={false}
                  onSubmit={(d) => console.log("letter", d)}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <TeconzFooter />
    </div>
  );
}
