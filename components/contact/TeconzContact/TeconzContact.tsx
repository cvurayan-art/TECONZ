"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Clock, Mail, Sparkles } from "lucide-react";
import { PaperPlane, type PaperPlaneData } from "@/components/shared/PaperPlane/PaperPlane";
import { TeconzFooter } from "@/components/layout/Footer/Footer";
import {
  parseServiceSlug,
  SERVICE_LABELS,
  type ServiceSlug,
} from "@/data/services/services";

const CONTACT_EMAIL = "contact@teconz.com";

const CONTACT_DETAILS = [
  {
    label: "Direct Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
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

async function submitRelayRequest(endpoint: string, body: Record<string, string>) {
  const response = await fetch(endpoint, {
    method: "POST",
    keepalive: true,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  });

  const payload = (await response.json().catch(() => null)) as
    | { success?: boolean | string; message?: string }
    | null;

  if (!response.ok || (payload?.success !== true && payload?.success !== "true")) {
    throw new Error(
      payload?.message || `Unable to send to ${CONTACT_EMAIL}. Please try again.`,
    );
  }
}

async function sendContactInquiry(data: PaperPlaneData): Promise<void> {
  const senderName = data.name.trim() || "Website Visitor";
  const senderEmail = data.email.trim();
  const senderPhone = data.phone.trim();
  const senderMessage = data.message.trim();
  const serviceLabel =
    data.service && data.service in SERVICE_LABELS
      ? SERVICE_LABELS[data.service]
      : "";
  const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

  if (web3FormsKey) {
    await submitRelayRequest("https://api.web3forms.com/submit", {
      access_key: web3FormsKey,
      subject: serviceLabel
        ? `New ${serviceLabel} Inquiry from ${senderName} — TECONZ`
        : `New Inquiry from ${senderName} — TECONZ`,
      from_name: "TECONZ Contact Form",
      name: senderName,
      email: senderEmail,
      phone: senderPhone,
      ...(serviceLabel ? { service: serviceLabel } : {}),
      replyto: senderEmail,
      message: senderMessage,
    });
    return;
  }

  await submitRelayRequest(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
    name: senderName,
    email: senderEmail,
    phone: senderPhone,
    ...(serviceLabel ? { service: serviceLabel } : {}),
    message: senderMessage,
    _subject: serviceLabel
      ? `New ${serviceLabel} Inquiry from ${senderName} — TECONZ`
      : `New Inquiry from ${senderName} — TECONZ`,
    _replyto: senderEmail,
    _template: "table",
    _captcha: "false",
  });
}

function ContactServiceQuerySync({
  onResolved,
}: {
  onResolved: (service: ServiceSlug | "") => void;
}) {
  const searchParams = useSearchParams();
  const slug = parseServiceSlug(searchParams.get("service"));

  React.useEffect(() => {
    onResolved(slug);
  }, [slug, onResolved]);

  return null;
}

export function TeconzContact() {
  const [initialService, setInitialService] = React.useState<ServiceSlug | "">("");

  return (
    <div
      className="relative flex flex-1 w-full flex-col overflow-x-hidden bg-[#dce9fa] text-[#020c20] antialiased dark:bg-[#020c20]"
      style={{
        fontFamily: '"Teconz Inter", var(--font-sans), Inter, Arial, sans-serif',
      }}
    >
      <React.Suspense fallback={null}>
        <ContactServiceQuerySync onResolved={setInitialService} />
      </React.Suspense>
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
      <main className="relative z-10 mx-auto flex flex-1 w-full max-w-[1320px] items-center px-4 pb-14 pt-24 sm:px-8 sm:pb-16 sm:pt-28 lg:px-12 lg:pt-36">
        <div className="grid w-full grid-cols-1 items-center gap-9 sm:gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: TECONZ Contact Copy & Direct Details */}
          <div className="lg:col-span-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
              Start a Conversation
            </p>
            <h1 className="mt-3 text-[34px] font-bold leading-[1.03] tracking-[-0.045em] text-[#020c20] sm:mt-4 sm:text-[54px] lg:text-[62px]">
              Tell us what
              <br />
              <span className="text-[#0755ff]">we can build.</span>
            </h1>
            <p className="mt-4 max-w-[500px] text-[16px] leading-[1.54] tracking-[-0.02em] text-[#414c60] sm:mt-5 sm:text-[18px]">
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

          {/* Right Column: Interactive PaperPlane Letter */}
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div className="w-full max-w-md">
              <PaperPlane
                to="TECONZ"
                initialService={initialService}
                watermark={false}
                onSubmit={sendContactInquiry}
              />
            </div>
          </div>
        </div>
      </main>

      <TeconzFooter />
    </div>
  );
}
