# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences, weighted equally, each with its own path:
- **Automotive:** private car owners in Cambodia (mainly Phnom Penh) comparing heat-protection tint, windshield film or paint protection film before booking an installation.
- **Architectural:** homeowners, facility managers, contractors and architects choosing sun-control, safety/security, decorative or smart film for homes and buildings. These are longer decisions that often need specs.

Both arrive to answer "which film is right for me, and what will it cost?" and end by asking for a quote.

## Product Purpose
The site is the official Cambodian presence of S-COOL, a window-film company headquartered in Singapore (since 2007). It is a **catalogue, not a shop**: it explains the product range and turns visits into quote requests (contact form, phone calls, branch visits). Success = qualified quote enquiries and calls.

## Positioning
- Proprietary ceramic technology from S-COOL's own Singapore R&D (Super Ceramic ATO, antimony tin oxide; Super Xtreme 55 and UV400 series).
- Institutional track record: international airports, foreign embassies, international schools, hospitals, government projects (named by category only; see Evidence).
- Manufacturer's warranty plus S-COOL's own installation branches in Phnom Penh.
- Strong heat rejection for the price compared with premium imported brands.

## Operating Context
- Editors use Keystatic (GitHub mode in production) to change content. Every page must hold up with partly empty content (missing images, specs or features).
- Most automotive visitors browse on phones. Architectural specifiers also use desktop and compare datasheet numbers.
- Customers contact by phone (012 836 896, 016 836 896), email (cambodia@scoolfilm.com), the quote form, or by visiting a branch (Tep Phon / St 182 and Hanoi / St 1019, Phnom Penh, 8:00 AM to 5:00 PM). Social: Facebook, TikTok.

## Capabilities and Constraints
- Next.js App Router, Tailwind v4, Keystatic, Playwright + axe E2E. Self-hosted Docker container.
- English only (no Khmer, no locale routing).
- Catalogue only: each product has "Request a quote", which pre-fills the contact form. No cart or payments.
- 7 product lines: Automotive Heat Protection, Windshield Protection, Paint Protection (automotive); Architectural Sun Control, Safety & Security, Decorative, Smart Film (architectural).
- Warranty is an information page; the terms are **not yet published**.
- No Telegram contact exists. Do not add Telegram links.

## Brand Commitments
- Name "S-COOL" (Cambodia: "S-COOL Cambodia"). Slogan: "Staying Cool, Staying Safe!" Brand colours: black and S-COOL yellow `#FFCB05`. Vector logo at `public/brand/logo.svg`.
- Voice: clean, calm, professional. Sentence-case headings. No negative comparisons with competitors. Let numbers and project photos do the persuading (see `docs/CONTENT-EDITING.md`).
- Four brand-promise pillars: Comfort, Protection, Safety, Happiness.

## Evidence on Hand
- **Coming:** official spec datasheets (TSER / VLT / UV / IRR) per product, and real installation/project photos. Product `specs`, `features` and `image` fields are currently empty.
- Technology claims in `content/technology.mdoc` (99% IR, 99% UV, up to 60% VLT for Super Xtreme 55; 100% UV for UV400).
- **Not available, do not fabricate:** client names or logos (no permission), testimonials, warranty durations, prices, install counts.

## Product Principles
1. Every page leads to a quote. The next step is always visible, especially on phones.
2. Prove, don't claim: spec numbers and real installations instead of superlatives.
3. Serve both audiences without mixing them: automotive and architectural each get a clear path.
4. Pages must degrade gracefully when editors leave fields empty.

## Accessibility & Inclusion
WCAG 2.1 AA. Axe checks run in the Playwright E2E suite.
