# Multi-page professional portfolio — Engr. Dr. Muhammad Nadeem Majeed

A fifteen-page static website built from the existing single-page portfolio in the parent folder. The content layer is unchanged: it reads the same five JSON files, so nothing verified in the CV audit had to be re-entered or re-invented.

**Positioning:** Associate Professor · Data Science · Artificial Intelligence · Technology Innovation — written to be credible to a doctoral committee, an engineering organisation and a prospective collaborator at the same time.

---

## Quick start

```bash
cd multipage-portfolio
node build.mjs                      # regenerates every page, widget, sitemap and the Google Sites document
python -m http.server 8090 --bind 127.0.0.1
# open http://127.0.0.1:8090/
```

There are no dependencies, no bundler and no framework. `build.mjs` uses only Node built-ins (Node 18+).

---

## What is in this folder

| Path | What it is |
| --- | --- |
| `build.mjs` | Generator: page shells, widgets, `sitemap.xml`, `robots.txt`, the Google Sites document, and the validation pass |
| `lib/blocks.mjs` | The block model — one set of content blocks, rendered to HTML |
| `lib/gsites.mjs` | The same blocks rendered as Google Sites insertion instructions |
| `content/site.mjs` | Site URL, navigation, footer groups |
| `content/main.mjs` | Home, About, Technology, Projects, AI & Innovation, Industry, Contact |
| `content/academic.mjs` | Academic Profile + its six sub-pages |
| `content/research.mjs` | Research & Publications |
| `assets/styles.css` | **The original design system, unchanged** (byte copy of `../styles.css`) |
| `assets/multipage.css` | Page-level components layered on top: page heroes, cards, tables, sub-nav, filters |
| `assets/site.js` | Navigation, project filtering, publication search, back-to-top |
| `assets/` | CV PDF, monogram, favicon |
| `embed/projects.html` | Self-contained projects explorer for a Google Sites embed |
| `embed/publications.html` | Self-contained publications explorer for a Google Sites embed |
| `sitemap.xml`, `robots.txt` | Generated |
| Documentation | `SITE_MAP`, `NAVIGATION_STRUCTURE`, `ARCHITECTURE_DECISION`, `GOOGLE_SITES_IMPLEMENTATION` (generated), `GOOGLE_SITES_PUBLICATION_GUIDE`, `CONTENT_MIGRATION_REPORT`, `SEO_PLAN`, `FINAL_QA_REPORT` |

---

## The pages

| Page | File | Purpose |
| --- | --- | --- |
| Home | `index.html` | Executive summary: identity, three audiences, featured work |
| About | `about.html` | The person, the qualifications, the career arc |
| Technology & Expertise | `technology.html` | Seven domains with depth labels and evidence |
| Projects | `projects.html` | 22 filterable repositories + funded research |
| AI & Innovation | `ai-innovation.html` | Generative AI, agents, AI security |
| Academic Profile | `academic.html` | Hub for the six academic sub-pages |
| Education | `academic/education.html` | Degrees, thesis, continuing training |
| Experience | `academic/experience.html` | Six appointments, 2001–present |
| Teaching | `academic/teaching.html` | Eight course groups with repositories |
| Supervision | `academic/supervision.html` | PhD, MS and undergraduate supervision |
| Leadership | `academic/leadership.html` | 19 committee and governance roles |
| Certifications | `academic/certifications.html` | Credentials, registration, CPD |
| Research & Publications | `research.html` | 41 searchable records + funded research |
| Industry Collaboration | `industry.html` | Four collaboration areas, capability-not-clients |
| Contact | `contact.html` | Direct details and verified profiles |

---

## Editing content

Almost everything is data. Two rules:

1. **Facts live in the parent JSON files** (`PROFILE_DATA.json`, `PUBLICATIONS.json`, `PROJECTS.json`, `COURSES.json`, `EXPERIENCE.json`). They are imported at build time, not copied.
2. **Page structure and prose live in `content/*.mjs`.**

```bash
# change a publication, then
node build.mjs
```

`build.mjs` fails (exit 1) if a publication ID is duplicated, `meta.count` disagrees with the record count, a page has zero or two `<h1>` elements, two pages share a `<title>`, a meta description is too short or too long, an internal link or asset reference does not resolve, or a page is missing from `sitemap.xml`.

### The published URL

`content/site.mjs` → `BASE_URL` is set to `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/`. It feeds canonical tags, Open Graph URLs, `sitemap.xml` and the embed URLs printed in the Google Sites documents. Change it only if the repository is renamed or a custom domain is added, then rebuild.

### Building the deployment package

```bash
node build.mjs && node package.mjs   # writes docs/, the published site
```

`package.mjs` copies only what a visitor needs into `docs/`, which is what GitHub Pages serves. Personal information is gated in `content/site.mjs` → `PUBLISH`; see `PRIVACY_REVIEW.md`.

### Adding a portrait

`content/site.mjs` → `PORTRAIT = 'assets/portrait.jpg'`, put a 4:5 photograph (about 1040 × 1300 px, sRGB, under 400 KB) in `assets/`, rebuild. Until then the hero shows the engraved monogram — deliberately, because a stock or generated likeness of a real person is not an acceptable placeholder.

### Adding an Open Graph image

There is no `og:image` yet, because there is no real image to point at. Add a 1200 × 630 `assets/social-card.jpg` and one `<meta property="og:image">` line in the `shell()` function of `build.mjs`. Do not point it at a missing file.

---

## Content integrity

This build invents nothing. Specifically:

- The CV dated **19 January 2026** remains the primary source; every fact is traceable to it or to a verified public profile (PUCIT department page, University of the Punjab faculty directory, GitHub `nadeem-majeedch`, Google Scholar `dNuFtb4AAAAJ`).
- ORCID and ResearchGate were not located, so they are `null` in the JSON and absent from every page rather than guessed.
- Publications 34–41 lack a complete author list or year in the CV. They render with a visible "pending verification" note; they are not completed by inference.
- No awards are claimed, because the CV records none. The certifications page says so explicitly instead of leaving a suspicious gap.
- Collaboration areas are described as capability. The disclaimer appears on both the home page and the industry page.
- Student names are omitted everywhere; only research themes appear.
- No repository is described as a product or a commercial deployment.
- The title is "Associate Professor" — matching the CV. The GitHub profile's "Professor" wording was noted in the audit and not adopted.

Open items that only the owner can settle are listed in `../CV_CONTENT_AUDIT.md` §6 and repeated in `CONTENT_MIGRATION_REPORT.md` §5.

---

## Publishing

`ARCHITECTURE_DECISION.md` explains why the recommendation is **native Google Sites pages for the main navigation, with two embedded widgets for the data-heavy pages**, and why a fully custom site embedded into Google Sites is the weaker option.

`GOOGLE_SITES_PUBLICATION_GUIDE.md` is the step-by-step build-and-publish procedure. `GOOGLE_SITES_IMPLEMENTATION.md` is the page-by-page copy, generated from the same content model as the static pages.

Publication package (Phase 3):

- `PUBLICATION_READINESS.md` — what is verified, what is blocked, and the three publication gates.
- `GOOGLE_SITES_PAGE_CHECKLIST.md` — all 15 pages in hierarchy, five acceptance checks each.
- `WIDGET_HOSTING_GUIDE.md` — hosting the two widget files, obtaining HTTPS URLs, embedding, heights, mobile limits, testing.
- `GITHUB_PAGES_DEPLOYMENT.md` — repository layout, base URL, deployment, HTTPS verification, updates.
- `FINAL_MANUAL_ACTIONS.md` — the ordered list of steps that only the owner can perform.

Nothing in this folder has been published or committed. No Google account was accessed.

---

## Accessibility and privacy

- Semantic landmarks, exactly one `h1` per page (build-enforced), ordered headings, skip link, visible focus rings.
- Every control is a real `<button>`, `<input>` or `<select>` with a label; filter chips use `aria-pressed`, result counts use `aria-live`, the current page uses `aria-current`.
- Navigation collapses to a keyboard-operable menu below 900 px, closes on `Escape`, and returns focus to the toggle.
- `prefers-reduced-motion` is respected; a print stylesheet is inherited from the design system.
- No analytics, no cookies, no third-party scripts. The only external request is Google Fonts, inherited from the original design; remove the two `<link>` tags in `shell()` for a fully self-hosted build.
- The embed widgets are fully self-contained — no external stylesheet or script at all.
