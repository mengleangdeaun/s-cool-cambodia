# scool-cambodia.com

The S-COOL Cambodia website: **Next.js 16** (App Router, Cache Components), **Tailwind CSS 4**, **Keystatic** for content, and **Playwright** for end-to-end tests.

- Redesign plan and audit: [`docs/PLAN.md`](docs/PLAN.md)
- Guide for the content team: [`docs/CONTENT-EDITING.md`](docs/CONTENT-EDITING.md)
- Content still to migrate from the old site: [`docs/CONTENT-MIGRATION.md`](docs/CONTENT-MIGRATION.md)

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

- Site: http://localhost:3000
- Content editor (local mode): http://localhost:3000/keystatic

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |
| `npm run test:e2e` | Build, start, and run all Playwright tests |
| `npm run test:e2e:ui` | Playwright UI mode |
| `VISUAL=1 npx playwright test visual` | Visual regression (see below) |

The first time you run the tests locally, install the browsers with `npx playwright install chromium webkit`.

## How it fits together

```
app/(site)/           Public pages (home, products, technology, projects, news, warranty, about, careers, contact)
app/keystatic/        Content editor UI        app/api/keystatic/   Editor API
components/           UI (ui/ primitives, header, footer, cards, sections)
content/              Keystatic content (JSON + .mdoc). Edited by the content team.
lib/content.ts        Read-only content access ("use cache" functions)
keystatic.config.ts   Content model: what editors can edit
e2e/                  Playwright tests
```

- **Rendering:** every page is prerendered at build time. Content changes arrive as Git commits from Keystatic, so a rebuild publishes them. No database is needed.
- **Design tokens:** these live in `app/globals.css` (`@theme`) and are documented in `docs/PLAN.md` §2.
- **Legacy URLs:** old Wix URLs are permanently redirected via `legacyRedirects` in `next.config.ts`, and `e2e/redirects.spec.ts` tests each one.

## Tests

| Suite | Covers |
|---|---|
| `smoke` | Every route and sitemap URL returns 200, has one `<h1>` and no console errors. Unknown pages return 404. |
| `content` | Every product in `content/products` renders with its title and quote link. Projects and news entries render. |
| `navigation` | Desktop products menu (mouse and keyboard), active link, skip link, mobile drawer. |
| `redirects` | Each legacy Wix URL returns a 308 to its new page. |
| `contact-form` | Validation, kept values, product pre-select, successful submit (dry run). |
| `a11y` | axe-core WCAG 2.1 AA: no serious or critical issues on key templates. |
| `seo` | Title, description, canonical and JSON-LD; `robots.txt` blocks the editor. |
| `keystatic` | The editor loads and lists collections (local mode). |
| `visual` | Full-page screenshots. Baselines depend on the OS, so generate them in CI's Linux image with `--update-snapshots`. |

Projects: `chromium`, `mobile-chrome` (Pixel 7) and `mobile-safari` (iPhone 14). To use an already-installed Chromium, set `PW_CHROMIUM_PATH=/path/to/chrome`. To test a deployed site, set `BASE_URL=https://…`.

## Deploying (your own cloud)

The app builds to a self-contained Node server (`output: "standalone"`).

```bash
docker build \
  --build-arg NEXT_PUBLIC_SITE_URL=https://www.scool-cambodia.com \
  --build-arg NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO=<owner>/<repo> \
  --build-arg NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG=<github-app-slug> \
  -t scool-web .
docker run -p 3000:3000 --env-file .env.production scool-web
```

Runtime environment variables are listed in `.env.example`: the Keystatic GitHub App secrets.

To publish content edits automatically, have your pipeline rebuild and redeploy on every push to `main`. The commented `deploy` job in `.github/workflows/ci.yml` is where that goes.
