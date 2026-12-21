
import { ImageResponse } from "next/og"
import type { NextRequest } from "next/server"

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const rawTitle =
    searchParams.get("title") ||
    "Web Development, Digital Marketing & AI Automation"
  const subtitle =
    searchParams.get("subtitle") ||
    "Websites · Shopify Stores · Meta Ads · SEO/AEO/GEO · AI Workflows"

  const title = rawTitle.length > 88 ? `${rawTitle.slice(0, 85)}...` : rawTitle

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #dce9fa 0%, #c6dfff 45%, #eef5ff 100%)",
          color: "#020c20",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: "linear-gradient(135deg, #0755ff 0%, #4d94ff 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                fontSize: "24px",
                fontWeight: 800,
              }}
            >
              T
            </div>
            <span
              style={{
                fontSize: "30px",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: "#020c20",
              }}
            >
              TECONZ
            </span>
          </div>
          <span
            style={{
              fontSize: "18px",
              fontWeight: 600,
              color: "#0755ff",
              background: "rgba(255,255,255,0.85)",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.95)",
            }}
          >
            www.teconz.com
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            background: "rgba(255,255,255,0.78)",
            border: "2px solid rgba(255,255,255,0.95)",
            borderRadius: "32px",
            padding: "44px 48px",
          }}
        >
          <div
            style={{
              fontSize: title.length > 52 ? "44px" : "52px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#020c20",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "24px",
              fontWeight: 500,
              color: "#35445c",
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "18px",
            fontWeight: 600,
            color: "#414c60",
          }}
        >
          <span>Web &amp; Commerce · Marketing &amp; Creative · Software &amp; AI</span>
          <span>TECONZ Studio</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
