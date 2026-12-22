# S-COOL Cambodia: Website Audit & Redesign Plan

**Goal:** Rebuild scool-cambodia.com as a clean, flat, calm and professional site on Next.js (App Router), with Keystatic so the content team can edit the site and Playwright E2E tests.

**Scope of this audit:** the saved homepage HTML (`/`, which holds the "About Us" content). Its image folder wasn't included, so images appear as broken placeholders. I couldn't judge photo quality, and I haven't audited the other pages (products, shop, technology, events, warranty, contact, career, gallery). Phase 0 covers both gaps.

---

## 1. Audit: what the current site is

| Area | Finding | Impact |
|---|---|---|
| **Platform** | Classic Wix site (`generator: Wix.com Website Builder`). The HTML is 721 KB before any image loads, mostly the inlined Wix viewer model and runtime scripts. | Slow first load, little control over performance, SEO or markup, and the site is locked to Wix. |
| **Homepage purpose** | The homepage *is* the About page. It shows a large image, then a ~250-word justified paragraph, then Vision, Mission, DNA, Purpose and Brand Promise stacked as centred text. | No value proposition, no product overview, no call to action. A visitor can't tell what to do next. |
| **Calls to action** | The page has no "Get a quote", "Book installation", "Find us" or phone/Telegram link. **Contact Us is hidden under "More."** | The main conversion path is buried. |
| **Navigation** | There are two menus: a utility bar (Gallery, Career, Contact) and a main bar (About, Products, Shop, Technology, Events, Warranty, More). "More" duplicates the utility links. "About Us" points to `/`. | Confusing and redundant. |
| **Product taxonomy** | The Products dropdown mixes 7 items with no Automotive/Architectural grouping, even though the site title is "Automotive \| Architectural". | Visitors can't find their category quickly. |
| **URL / naming mismatch** | "Windshield Film" lives at `/stone-plex`, "Architectural Sun Control Film" at `/commercial`, and "Events" at `/event`. Slug styles are mixed (`securityfilm`, `heat-protection`). | Weaker SEO and a confusing structure. All these URLs need 301 redirects at launch. |
| **Typos & copy** | "GALLERRY" in the nav. In the body: "whom founded", "quality is never be compromised", "Our proprietary products included…", and spaces before commas. The copy also criticises competitors ("Our competitors are focusing on reducing prices…"). | Undermines the professional, premium positioning. |
| **Broken widget** | "Upgrade Required" text is shown on the live page (an expired Wix premium app). The gallery is an embedded Masonry iframe. | Looks broken and untrustworthy. |
| **Typography** | Arial/Helvetica with ALL-CAPS yellow headings. Body text is **justified**, which leaves uneven gaps between words. Body paragraphs are centred. EB Garamond and Enriqueta load but aren't used. | Feels dated and is hard to read. It also loads fonts the page never uses. |
| **Colour** | The palette is dark charcoal `#242424`, yellow `#FFCB05` and white. The footer is grey text on a grey bar, which has low contrast. The Wix theme carries ~45 unused colours. | Heavy and "loud" rather than calm. Yellow on white (~1.6:1 contrast) can't be used for text. |
| **Semantics / a11y** | There is no `<h1>`; "COMPANY OVERVIEW" is an `<h5>`. Image `alt` text is a URL (`"https://www.scool-cambodia.com/"`), including on the logo. | Poor accessibility and SEO. |
| **Footer** | It holds only the copyright line: no address, phone, map, opening hours, social links or product links. | Critical gap for a local installer business. |
| **SEO meta** | The description is thin ("Heat Protection Window Specialist S-Cool Cambodia."). It uses an obsolete `keywords` tag, has no structured data, and has no Khmer version. | Weak local search presence in Cambodia. |
| **Responsive** | The saved desktop layout is a fixed 980 px canvas. Classic Wix serves a separately hand-built mobile layout, which still needs checking on the live site. | Two layouts to maintain. Mobile is usually the weaker one. |

**What to keep:** the brand identity (black and S-COOL yellow), the history since 2007 with Singapore HQ, the client proof (airports, embassies, international schools, hospitals, government), the four brand-promise pillars (Comfort, Protection, Safety, Happiness), and the product range.

---

## 2. Design direction: clean, flat, calm, professional

### Principles
1. **Calm by default.** Use mostly light, warm-neutral surfaces with generous whitespace and one idea per section. Keep dark (`ink`) sections for one or two moments of emphasis, such as the hero and the closing call to action.
2. **Flat.** No gradients, glows or heavy shadows. Show structure with 1 px hairline borders and spacing. Corner radius is small (4–8 px).
3. **Yellow as a signal, not a wallpaper.** Use S-COOL yellow only for primary buttons, active states and small accents, and always with dark text on it. Never use yellow text on light backgrounds.
4. **Evidence over adjectives.** Replace "world leading" claims with spec numbers (TSER, IRR, UV, VLT), years of warranty, project photos and client logos.
5. **Left-aligned, readable text.** Body text is 16–18 px, at most ~68 characters per line, never justified, and centred only for short headings.

### Design tokens (starting point)
| Token | Value | Use |
|---|---|---|
| `ink` | `#111111` | Text, dark sections |
| `ink-2` | `#3D3D3D` | Secondary text |
| `muted` | `#6B6B6B` | Captions (passes AA on `paper`) |
| `line` | `#E6E4DF` | Hairline borders |
| `paper` | `#FAFAF7` | Page background |
| `surface` | `#F2F1EC` | Cards and alternating sections |
| `brand` | `#FFCB05` | Primary button fill, accents (with `ink` text) |
| `brand-ink` | `#8A6A00` | When a yellow-family *text* colour is unavoidable on light backgrounds |
| `focus` | `#1F5FFF` | Focus rings |

- **Type:** Inter (Latin) paired with **Kantumruy Pro** (Khmer), both loaded with `next/font`. Scale: 14 / 16 / 18 / 22 / 28 / 36 / 48. Headings use sentence case, not ALL-CAPS.
- **Spacing:** an 8 px grid. Sections use 96 px vertical padding on desktop and 64 px on mobile. Content width is 1200 px, text column 680 px.
- **Imagery:** real installation and project photography with consistent framing, in 16:9 or 4:3 crops. Prefer real photos over AI-upscaled ones (the current hero file is named `Whisk_…gigapixel`).
- **Icons:** one line icon set (e.g. Lucide) at 1.5 px stroke.

### Components (build in this order)
Header (logo, grouped mega-menu, language switch, "Get a quote" button) · Footer (4 columns: Automotive, Architectural, Company, Contact with address, phone, Telegram/Facebook and hours) · Button · Section heading · Solution card · Product card · Spec table · Stat strip · Logo wall · Project card · Call-to-action band · FAQ accordion · Contact/quote form · Breadcrumbs · Language switch.

---

## 3. New information architecture

```
/                         Home
/automotive               Automotive solutions overview
  /automotive/[slug]        heat-protection-film · paint-protection-film · windshield-protection-film
/architectural            Architectural solutions overview
  /architectural/[slug]     sun-control-film · safety-security-film · decorative-film · smart-film
/technology               How the films work (sputtering, ceramic, ATO) with spec explainer
/projects  /projects/[slug]   Gallery, rebuilt as case studies (replaces the Masonry iframe)
/news      /news/[slug]       Events and news
/warranty                 Coverage, terms, warranty registration/lookup form
/about                    Story, vision, mission, DNA, brand promise
/careers   /careers/[slug]
/contact                  Quote form, map, showroom, hours, Telegram/Facebook
/shop                     Decision needed (see open questions)
```

**Homepage sections:**
1. **Hero:** one sentence on the benefit ("Cooler, safer cars and buildings in Cambodia's heat"), one supporting line, a "Get a quote" button and an Automotive/Architectural choice.
2. **Proof strip:** "Since 2007", the Singapore HQ, the warranty length and client types.
3. **Two solution cards:** Automotive and Architectural.
4. **Featured products:** 3–4 cards with a key spec each.
5. **Why S-COOL:** the four brand-promise pillars as an icon grid.
6. **Selected projects.**
7. **Warranty highlight.**
8. **Closing call to action:** quote form or contact channels.
9. **Footer.**

**Legacy redirects (301):** `/heat-protection`, `/ppf`, `/stone-plex`, `/commercial`, `/securityfilm`, `/decorativefilm`, `/smartfilm`, `/technology`, `/event`, `/warranty`, `/gallery`, `/career` and `/contact` each map to their new URLs. All of them live in `next.config.ts` and are covered by an E2E test.

---

## 4. Technical architecture

| Concern | Choice |
|---|---|
| Framework | Latest stable **Next.js** (App Router, React Server Components, TypeScript strict). Pin the exact version at kickoff. |
| Styling | **Tailwind CSS v4** with the tokens above as CSS variables in `@theme`. No other UI kit needed; use Radix primitives only for menu, dialog and accordion accessibility. |
| CMS | **Keystatic** (`@keystatic/core`, `@keystatic/next`). Content lives as files in the Git repo. Admin UI at `/keystatic`. |
| CMS storage | `local` mode in development. In production, **GitHub mode**, or **Keystatic Cloud** if the content team shouldn't need GitHub accounts. A save commits to the repo, which triggers a redeploy. |
| Data fetching | Keystatic Reader API (`createReader`) in server components. Pages are fully static (`generateStaticParams`); no runtime database. |
| i18n | `/[locale]` segment with `en` and `km`. Keystatic has no built-in localisation, so collections are generated per locale by a small factory (`content/en/products/*` and `content/km/products/*`). UI strings live in a JSON dictionary. |
| Images | Stored in `public/images/...` through Keystatic image fields, served via `next/image` (AVIF/WebP, sized, lazy). |
| Forms | Quote/contact form as a Server Action with zod validation, honeypot plus Cloudflare Turnstile, and email delivery (e.g. Resend). Optionally send a Telegram notification to the sales team. |
| SEO | Metadata API per page, `sitemap.ts`, `robots.ts`, `hreflang` alternates, JSON-LD (`LocalBusiness`, `Product`, `BreadcrumbList`), OG images. |
| Hosting | Vercel, or any Node host. Preview deployments for each pull request so the content team can review changes. |
| Quality | ESLint, Prettier, `tsc --noEmit`, Playwright, Lighthouse CI budgets (LCP < 2.5 s, CLS < 0.1, a11y ≥ 95). |

### Keystatic content model
**Singletons** (one of each):
- `siteSettings`: company name, address, phones, emails, Telegram, Facebook, TikTok, map link, opening hours, default SEO.
- `navigation`
- `homepage`: hero text, CTA labels, proof stats, featured products and projects.
- `aboutPage`: story, vision, mission, DNA, purpose, brand-promise items.
- `technologyPage`
- `warrantyPage`

**Collections:**
- `products`: title, slug, category (automotive or architectural), subcategory, summary, hero image, gallery, **specs** (VLT %, TSER %, IRR %, UV %, thickness, warranty years) as structured fields, benefits list, body (rich text), FAQs, SEO group, featured flag, order.
- `projects`: title, client type, location, products used (relationship to `products`), images, body, date.
- `news`: title, date, cover, body, tags.
- `careers`: title, type, location, body, open/closed toggle.
- `testimonials` / `clientLogos`.

Every entry carries an **SEO group** (meta title, description, OG image) with validation (required fields, max lengths) so editors can't publish empty metadata.

### Repository structure
```
app/
  [locale]/(site)/layout.tsx, page.tsx, automotive/…, architectural/…, …
  keystatic/[[...params]]/page.tsx   api/keystatic/[...params]/route.ts
  sitemap.ts  robots.ts
components/ (ui/, sections/)
content/ en/… km/…          # Keystatic-managed files
lib/ reader.ts i18n.ts seo.ts
keystatic.config.ts
e2e/  playwright.config.ts
```

---

## 5. Playwright E2E strategy

**Projects:** Desktop Chromium, Mobile (Pixel 7) and Mobile Safari (iPhone 14, WebKit). The tests run against a production build (`next build && next start`) via the `webServer` config.

| Suite | What it checks |
|---|---|
| `smoke.spec.ts` | Every route in the sitemap returns 200, has one `<h1>` and logs no console errors. |
| `content.spec.ts` | Reads `content/` and asserts that every product, project and news entry renders its title and spec table. This catches content-team mistakes before deploy. |
| `navigation.spec.ts` | The mega-menu works by keyboard and mouse, the mobile drawer opens and closes, and the language switch keeps the current page. |
| `redirects.spec.ts` | Every legacy Wix URL returns a 301 to the right new page. |
| `contact-form.spec.ts` | Validation errors appear, the honeypot works, and submission succeeds (the email provider is mocked in the test environment). |
| `a11y.spec.ts` | `@axe-core/playwright` on key templates, with zero serious or critical issues. |
| `seo.spec.ts` | Title, description, canonical, `hreflang` and JSON-LD are present and valid on each template. |
| `visual.spec.ts` | `toHaveScreenshot()` baselines for Home, a product page and Contact at desktop and mobile sizes, with dynamic areas masked. |
| `keystatic.spec.ts` (dev only) | `/keystatic` loads and lists the collections. |

**CI (GitHub Actions):** install → lint → typecheck → build → Playwright, sharded and with traces kept on first retry → upload the HTML report. The checks are required on pull requests, including content-team commits.

---

## 6. Delivery phases

| Phase | Output | Est. |
|---|---|---|
| **0. Discovery** | Crawl all live pages and export text, images and product specs. Gather analytics, Search Console data and brand assets (vector logo). Answer the open questions below. | 1 wk |
| **1. Design** | Moodboard, tokens, component library and wireframes, then hi-fi mock-ups for Home, a category page, a product page, Contact and About (desktop and mobile). Client sign-off. | 2 wks |
| **2. Foundation** | Next.js scaffold, Tailwind tokens, fonts, layout and header/footer, Keystatic config with all schemas, i18n routing, CI, Playwright harness and smoke tests. | 1 wk |
| **3. Templates** | All page templates and sections, the form with its Server Action, SEO plumbing and redirects. The E2E suites are written alongside. | 2–3 wks |
| **4. Content** | Migrate and **copy-edit** the content (fixing the grammar and competitor wording), write the Khmer translation, select and optimise photos, fill in spec data. | 1–2 wks (parallel) |
| **5. QA & launch** | Accessibility and performance pass, cross-device QA, visual baselines, DNS cut-over, 301s, Search Console resubmission, uptime monitoring. | 1 wk |
| **6. Handover** | Content-team training on Keystatic (1 session), a short editor guide, and the preview-and-publish workflow. | 2 days |

**Total:** about 8–10 weeks.

---

## 7. Decisions (answered)
| # | Question | Decision | Effect on the build |
|---|---|---|---|
| 1 | Languages | **English only** | No `/[locale]` routing, no Khmer font, no `hreflang`. Content lives at `content/<collection>/*`. |
| 2 | Shop | **Catalogue only** | `/shop` redirects to `/products`. Each product has a "Request a quote" button that pre-fills the contact form. No cart or payments. |
| 3 | Content team access | **Editors have GitHub accounts** | Keystatic runs in **GitHub mode** in production. Saving in `/keystatic` commits to the repo, which triggers a CI build and deploy. Local mode is used in development. |
| 4 | Warranty | **Information page** | Single `warranty` page editable in Keystatic. No lookup or registration backend. |
| 5 | Product specs | **Follow the live site** | Product copy and specs are migrated from the current product pages. Spec rows are free-form label/value pairs, so they hold exactly what the live site shows. |
| 6 | Locations | **Follow the live site** | Contact details (address, phones, map, hours, social) come from the live contact page into the `settings` singleton. No store locator. |
| 7 | Hosting | **Your own cloud** | `output: "standalone"` with a Dockerfile: a Node 22 container on port 3000. Any container host works. |
| 8 | Vector logo | **Available** | Place it at `public/brand/logo.svg`. Until then, the header uses a text wordmark. |

### Updated sitemap (English only, catalogue)
```
/  /products  /automotive  /architectural  /products/[slug]
/technology  /projects  /projects/[slug]  /news  /news/[slug]
/warranty  /about  /careers  /contact
/keystatic (editors only, GitHub login)
```
Legacy Wix URLs, including `/shop`, `/gallery` and `/event`, get permanent (308) redirects defined in `next.config.ts`.
