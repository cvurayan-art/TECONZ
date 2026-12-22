import assert from "node:assert/strict"
import { spawn } from "node:child_process"

const PORT = 3099
const BASE_URL = `http://127.0.0.1:${PORT}`
const PROD_ORIGIN = "https://www.teconz.com"

const CORE_ROUTES = ["/", "/services", "/work", "/about", "/contact"]
const TEAM_ROUTES = [
  "/team/rayan-qazalbash",
  "/team/asad-aziz",
  "/team/danish-ali",
]
const SERVICE_ROUTES = [
  "/services/web-development",
  "/services/shopify-development",
  "/services/website-performance",
  "/services/meta-ads",
  "/services/branding-and-creative",
  "/services/seo-aeo-geo",
  "/services/workflow-automation",
  "/services/ai-assistants",
  "/services/custom-software",
]
const WORK_ROUTES = [
  "/work/liftaxo",
  "/work/present-panic",
  "/work/voltabeam",
  "/work/pawspout",
  "/work/whatsapp-order-automation",
  "/work/ai-email-auto-reply-agent",
  "/work/dropshipping-automation-system",
  "/work/ai-scholar-hunt",
  "/work/emotion-learning",
  "/work/brain-tumor-detection",
  "/work/openseo",
  "/work/geo-seo",
  "/work/seo-aeo",
  "/work/social-media-creatives",
  "/work/food-restaurant-social-media",
]

const ALL_ROUTES = [
  ...CORE_ROUTES,
  ...TEAM_ROUTES,
  ...SERVICE_ROUTES,
  ...WORK_ROUTES,
]

function extractAll(html, regex) {
  return [...html.matchAll(regex)].map((m) => m[1])
}

function getMetaContent(html, attr, name) {
  const re = new RegExp(
    `<meta[^>]*${attr}=["']${name}["'][^>]*content=["']([^"']*)["'][^>]*>|<meta[^>]*content=["']([^"']*)["'][^>]*${attr}=["']${name}["'][^>]*>`,
    "gi"
  )
  const matches = [...html.matchAll(re)]
  return matches.map((m) => m[1] ?? m[2]).filter(Boolean)
}

async function waitForServer() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`${BASE_URL}/robots.txt`)
      if (res.ok) return
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error("Server did not start in time")
}

async function main() {
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)],
    { stdio: "pipe" }
  )

  try {
    await waitForServer()

    // 1. Verify robots.txt
    const robotsRes = await fetch(`${BASE_URL}/robots.txt`)
    assert.equal(robotsRes.status, 200)
    const robotsTxt = await robotsRes.text()
    assert.match(robotsTxt, /Sitemap:\s*https:\/\/www\.teconz\.com\/sitemap\.xml/)

    // 2. Verify sitemap.xml
    const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`)
    assert.equal(sitemapRes.status, 200)
    const sitemapXml = await sitemapRes.text()
    const locs = extractAll(sitemapXml, /<loc>([^<]+)<\/loc>/g)
    assert.equal(locs.length, ALL_ROUTES.length, `Expected ${ALL_ROUTES.length} sitemap entries, got ${locs.length}`)
    for (const route of ALL_ROUTES) {
      const expected = route === "/" ? `${PROD_ORIGIN}/` : `${PROD_ORIGIN}${route}`
      assert.ok(locs.includes(expected), `Missing sitemap entry: ${expected}`)
    }

    // 2b. Verify image sitemap entries for Brand Systems galleries on /work
    const WORK_GALLERY_IMAGES = [
      "/portfolio/brand-systems/present-panic/02-about-brand.webp",
      "/portfolio/brand-systems/present-panic/05-campaign-celebration.webp",
      "/portfolio/brand-systems/present-panic/06-campaign-discovery.webp",
      "/portfolio/brand-systems/present-panic/07-campaign-lifestyle.webp",
      "/portfolio/brand-systems/social-media-creatives/01-fitness-hero.webp",
      "/portfolio/brand-systems/social-media-creatives/03-minimal-product-posts-1.webp",
      "/portfolio/brand-systems/social-media-creatives/04-minimal-product-posts-2.webp",
      "/portfolio/brand-systems/social-media-creatives/06-campaign-outdoor-creatives.webp",
    ]
    assert.match(sitemapXml, /xmlns:image="http:\/\/www\.google\.com\/schemas\/sitemap-image\/1\.1"/)
    const imageLocs = extractAll(sitemapXml, /<image:loc>([^<]+)<\/image:loc>/g)
    assert.equal(imageLocs.length, WORK_GALLERY_IMAGES.length, `Expected ${WORK_GALLERY_IMAGES.length} image:loc entries, got ${imageLocs.length}`)
    for (const imgPath of WORK_GALLERY_IMAGES) {
      const absImg = `${PROD_ORIGIN}${imgPath}`
      assert.ok(imageLocs.includes(absImg), `Missing image:loc in sitemap: ${absImg}`)
      const imgRes = await fetch(`${BASE_URL}${imgPath}`)
      assert.equal(imgRes.status, 200, `Expected 200 for ${imgPath}`)
      assert.match(imgRes.headers.get("content-type") || "", /^image\/webp/)
      const cc = imgRes.headers.get("cache-control") || ""
      assert.match(cc, /max-age=86400/)
      assert.ok(!/immutable/i.test(cc), `Unversioned asset must not be immutable: ${imgPath}`)
    }

    // 3. Verify OG image endpoint
    const ogRes = await fetch(`${BASE_URL}/api/og?title=TECONZ`)
    assert.equal(ogRes.status, 200)
    assert.match(ogRes.headers.get("content-type") || "", /^image\/png/)
    const ogBuf = Buffer.from(await ogRes.arrayBuffer())
    assert.equal(ogBuf.readUInt32BE(16), 1200, "OG image width must be 1200")
    assert.equal(ogBuf.readUInt32BE(20), 630, "OG image height must be 630")

    // 4. Verify 404s for invalid slugs
    for (const invalid of [
      "/team/unknown-person",
      "/services/unknown-service",
      "/work/unknown-project",
    ]) {
      const res = await fetch(`${BASE_URL}${invalid}`)
      assert.equal(res.status, 404, `Expected 404 for ${invalid}, got ${res.status}`)
    }

    // 5. Verify all 32 canonical routes
    const seenTitles = new Set()
    const results = []
    const inboundLinks = new Map(ALL_ROUTES.map((r) => [r, new Set()]))

    for (const route of ALL_ROUTES) {
      const res = await fetch(`${BASE_URL}${route}`)
      assert.equal(res.status, 200, `Expected 200 for ${route}, got ${res.status}`)
      const html = await res.text()

      // Collect internal links for orphan-page check
      const hrefs = extractAll(html, /<a[^>]*href=["'](\/[^"'#?]*)[^"']*["']/g)
      for (const target of hrefs) {
        if (target !== route && inboundLinks.has(target)) {
          inboundLinks.get(target).add(route)
        }
      }

      const titles = extractAll(html, /<title>([^<]+)<\/title>/g)
      assert.equal(titles.length, 1, `Expected 1 title on ${route}, got ${titles.length}`)
      const title = titles[0]
      assert.ok(!title.includes("| TECONZ | TECONZ"), `Duplicate suffix in title on ${route}: ${title}`)
      assert.ok(!seenTitles.has(title), `Duplicate title across routes: ${title}`)
      seenTitles.add(title)

      const descs = getMetaContent(html, "name", "description")
      assert.equal(descs.length, 1, `Expected 1 description on ${route}, got ${descs.length}`)

      const canonicals = extractAll(html, /<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/g)
      assert.equal(canonicals.length, 1, `Expected 1 canonical on ${route}, got ${canonicals.length}`)
      const expectedCanonical = route === "/" ? PROD_ORIGIN : `${PROD_ORIGIN}${route}`
      if (route === "/") {
        assert.ok(
          canonicals[0] === PROD_ORIGIN || canonicals[0] === `${PROD_ORIGIN}/`,
          `Canonical mismatch on /: ${canonicals[0]}`
        )
      } else {
        assert.equal(canonicals[0], expectedCanonical, `Canonical mismatch on ${route}`)
      }

      // OG & Twitter
      for (const ogProp of [
        "og:title",
        "og:description",
        "og:type",
        "og:url",
        "og:site_name",
        "og:image",
        "og:image:width",
        "og:image:height",
        "og:image:alt",
      ]) {
        const vals = getMetaContent(html, "property", ogProp)
        assert.ok(vals.length >= 1, `Missing ${ogProp} on ${route}`)
      }
      if (route === "/") {
        const ogUrl = getMetaContent(html, "property", "og:url")[0]
        assert.ok(ogUrl === PROD_ORIGIN || ogUrl === `${PROD_ORIGIN}/`, `og:url mismatch on /: ${ogUrl}`)
      } else {
        assert.equal(getMetaContent(html, "property", "og:url")[0], expectedCanonical)
      }
      assert.equal(getMetaContent(html, "property", "og:site_name")[0], "TECONZ")

      assert.equal(getMetaContent(html, "name", "twitter:card")[0], "summary_large_image")
      assert.ok(getMetaContent(html, "name", "twitter:title").length >= 1)
      assert.ok(getMetaContent(html, "name", "twitter:description").length >= 1)
      assert.ok(getMetaContent(html, "name", "twitter:image").length >= 1)
      assert.ok(getMetaContent(html, "name", "twitter:image:alt").length >= 1)
      assert.equal(getMetaContent(html, "name", "twitter:site").length, 0, `Unexpected twitter:site on ${route}`)
      assert.equal(getMetaContent(html, "name", "twitter:creator").length, 0, `Unexpected twitter:creator on ${route}`)

      // No personal social links anywhere
      assert.ok(!/linkedin\.com\/in\//i.test(html), `Personal LinkedIn /in/ found on ${route}`)

      // H1 check
      const h1s = extractAll(html, /<h1[^>]*>([\s\S]*?)<\/h1>/g)
      assert.equal(h1s.length, 1, `Expected 1 H1 on ${route}, got ${h1s.length}`)

      // JSON-LD check
      const ldScripts = extractAll(
        html,
        /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/g
      )
      assert.equal(ldScripts.length, 1, `Expected 1 JSON-LD script on ${route}`)
      const graphDoc = JSON.parse(ldScripts[0])
      assert.equal(graphDoc["@context"], "https://schema.org")
      assert.ok(Array.isArray(graphDoc["@graph"]), `Missing @graph on ${route}`)

      for (const node of graphDoc["@graph"]) {
        if (node["@type"] === "Person" || node["@type"] === "ProfilePage") {
          assert.equal(node.sameAs, undefined, `sameAs forbidden on ${node["@type"]} on ${route}`)
        }
        if (node["@type"] === "Organization") {
          assert.equal(node.sameAs, undefined, `Unverified sameAs on Organization on ${route}`)
        }
      }

      if (route === "/" || route === "/about") {
        const org = graphDoc["@graph"].find((n) => n["@type"] === "Organization")
        assert.ok(org, `Missing Organization node on ${route}`)
        const founderIds = (org.founder || []).map((f) => f["@id"])
        assert.deepEqual(founderIds, [
          `${PROD_ORIGIN}/team/rayan-qazalbash#person`,
          `${PROD_ORIGIN}/team/asad-aziz#person`,
        ])
        const danish = graphDoc["@graph"].find(
          (n) => n["@id"] === `${PROD_ORIGIN}/team/danish-ali#person`
        )
        assert.equal(danish.jobTitle, "Chief Executive Officer")
      }

      if (route.startsWith("/team/")) {
        const profile = graphDoc["@graph"].find((n) => n["@type"] === "ProfilePage")
        assert.ok(profile, `Missing ProfilePage on ${route}`)
        assert.equal(profile.mainEntity.url, expectedCanonical)
        assert.equal(profile.mainEntity.sameAs, undefined)
      }

      results.push({ route, status: res.status, title, canonical: canonicals[0] })
    }

    // 6. Verify UTM & query parameter canonical stripping + /contact SSR service preselection
    for (const [queryRoute, expectedCanonical] of [
      ["/contact?service=web-commerce&utm_source=linkedin", `${PROD_ORIGIN}/contact`],
      ["/work?utm_source=linkedin", `${PROD_ORIGIN}/work`],
    ]) {
      const res = await fetch(`${BASE_URL}${queryRoute}`)
      assert.equal(res.status, 200)
      const html = await res.text()
      const canonicals = extractAll(html, /<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/g)
      assert.equal(canonicals[0], expectedCanonical)
    }

    const contactCases = [
      ["/contact?service=web-commerce", "web-commerce", "Web &amp; Commerce", true],
      ["/contact?service=marketing-creative", "marketing-creative", "Marketing &amp; Creative", true],
      ["/contact?service=software-ai", "software-ai", "Software &amp; AI", true],
      ["/contact", "", "Service (optional)", false],
      ["/contact?service=", "", "Service (optional)", false],
      ["/contact?service=unknown", "", "Service (optional)", false],
      ["/contact?service=web-commerce&service=software-ai", "", "Service (optional)", false],
      ["/contact?utm_source=linkedin&service=marketing-creative", "marketing-creative", "Marketing &amp; Creative", true],
      ["/contact?service=web-commerce", "web-commerce", "Web &amp; Commerce", true],
      ["/contact", "", "Service (optional)", false],
    ]
    for (const [url, expectedVal, expectedLabel, expectFilled] of contactCases) {
      const res = await fetch(`${BASE_URL}${url}`)
      assert.equal(res.status, 200, `Expected 200 for ${url}`)
      const html = await res.text()
      const selectMatch = html.match(/<select[^>]*aria-label="Service focus"[^>]*>([\s\S]*?)<\/select>/)
      assert.ok(selectMatch, `Missing Service focus <select> on ${url}`)
      const selectTag = selectMatch[0]
      if (expectFilled) {
        assert.ok(!/data-empty="true"/.test(selectTag), `Unexpected data-empty="true" on ${url}`)
      } else {
        assert.ok(/data-empty="true"/.test(selectTag), `Expected data-empty="true" on ${url}`)
      }
      const selectedOpts = [...selectMatch[1].matchAll(/<option[^>]*selected(?:="")?[^>]*value="([^"]*)"[^>]*>([^<]*)<\/option>|<option[^>]*value="([^"]*)"[^>]*selected(?:="")?[^>]*>([^<]*)<\/option>/g)]
      assert.equal(selectedOpts.length, 1, `Expected exactly 1 selected <option> on ${url}, got ${selectedOpts.length}`)
      const actualVal = selectedOpts[0][1] ?? selectedOpts[0][3]
      const actualLabel = selectedOpts[0][2] ?? selectedOpts[0][4]
      assert.equal(actualVal, expectedVal, `Selected value mismatch on ${url}`)
      assert.equal(actualLabel, expectedLabel, `Selected label mismatch on ${url}`)
    }

    // 7. Verify Homepage & About visible leadership text + counters + noscript cube fallback
    const homeHtml = await (await fetch(`${BASE_URL}/`)).text()
    assert.ok(homeHtml.includes("Rayan Qazalbash"))
    assert.ok(homeHtml.includes("Asad Aziz"))
    assert.ok(homeHtml.includes("Danish Ali"))
    assert.ok(homeHtml.includes("3×"), "Homepage raw HTML must contain 3×")
    assert.ok(homeHtml.includes("120+"), "Homepage raw HTML must contain 120+")
    assert.ok(!homeHtml.includes(">0×<"), "Homepage raw HTML must not contain 0×")
    assert.ok(!homeHtml.includes(">0+<"), "Homepage raw HTML must not contain 0+")
    assert.ok(homeHtml.includes("tc-cube-fallback"), "Homepage raw HTML must include noscript cube fallback")

    // 7c. Verify closed Services lightbox does not render an eager <img> in initial HTML
    const servicesHtml = await (await fetch(`${BASE_URL}/services`)).text()
    const lightboxMatch = servicesHtml.match(/<dialog[^>]*class="tcm-lightbox"[^>]*>([\s\S]*?)<\/dialog>/)
    assert.ok(lightboxMatch, "Missing dialog.tcm-lightbox on /services")
    assert.ok(!/<img\b/i.test(lightboxMatch[1]), "Closed dialog.tcm-lightbox must not render <img> on initial load")
    const workHtml = await (await fetch(`${BASE_URL}/work`)).text()
    const thumbUrls = Array.from(
      new Set(extractAll(workHtml, /(\/portfolio\/_thumbs\/[^\s,"']+\.webp)/g))
    )
    assert.ok(thumbUrls.length >= 18, `Expected >= 18 responsive thumb URLs in /work HTML, got ${thumbUrls.length}`)
    for (const thumbUrl of thumbUrls) {
      const tr = await fetch(`${BASE_URL}${thumbUrl}`)
      assert.equal(tr.status, 200, `Expected 200 for ${thumbUrl}`)
      assert.match(tr.headers.get("content-type") || "", /^image\/webp/)
    }

    const aboutHtml = await (await fetch(`${BASE_URL}/about`)).text()
    assert.ok(aboutHtml.includes('id="leadership"'))
    assert.ok(aboutHtml.includes("Who founded TECONZ?"))
    assert.ok(aboutHtml.includes("Who is the CEO of TECONZ?"))

    // 8. Verify zero orphan pages across all 32 sitemap routes
    for (const [route, sources] of inboundLinks.entries()) {
      assert.ok(sources.size > 0, `Orphan page detected (0 incoming internal links): ${route}`)
    }

    console.log(`ALL SEO, INTERNAL LINKING & LEADERSHIP CHECKS PASSED (${results.length} canonical routes, 0 orphan pages, 3 404s, 2 UTM routes, OG PNG 1200x630).`)
  } finally {
    server.kill()
  }
}

main().catch((err) => {
  console.error("SEO VERIFICATION FAILED:", err)
  process.exit(1)
})
