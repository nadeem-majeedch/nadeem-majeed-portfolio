# DEPLOYMENT PRECHECK

**Project:** `multipage-portfolio/`
**Date:** 27 November 2026
**Purpose:** Record the exact state of the project before its first public deployment.
**Outcome:** Build and package verified locally. Nothing published. Three approval gates remain (see §8).

---

## 1. Repository state

| Check | Result |
|---|---|
| Is `multipage-portfolio/` a Git repository? | **No.** `git rev-parse` returns `fatal: not a git repository`. |
| Is `Portfolio/` (the parent) a Git repository? | **No.** Same failure at every level up to the current directory. |
| Current branch | None — no repository exists. |
| Existing remotes | None. |
| Existing `.gitignore` | None existed. **Created** at `.gitignore` for this phase. |
| Risk of overwriting an existing repository | None: there is nothing to overwrite. |

Because no repository exists, nothing was cloned, reset, or force-added.

---

## 2. Remote repository state

| Check | Result |
|---|---|
| `github.com/nadeem-majeedch/nadeem-majeed-portfolio` | **Does not exist** — the GitHub API returns HTTP 404 for `repos/nadeem-majeedch/nadeem-majeed-portfolio`. |
| Intended Pages URL | `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/` |
| URL status | **Unverified and currently unresolvable.** It will only exist after the repository is created, the branch is pushed, and Pages is enabled. It is not claimed anywhere in this project as live. |

No remote repository was created. That action requires your authorization.

---

## 3. Build configuration

| Item | Value |
|---|---|
| Builder | `build.mjs` (Node, no dependencies) |
| Command | `node build.mjs` |
| Inputs | `PROFILE_DATA.json`, `PUBLICATIONS.json`, `PROJECTS.json`, `COURSES.json`, `EXPERIENCE.json` — **all in the parent folder, outside this repository** |
| Copy sources | `content/*.mjs`, `lib/blocks.mjs`, `lib/gsites.mjs` |
| Assets | `assets/styles.css`, `assets/multipage.css`, `assets/site.js`, `assets/favicon.svg`, `assets/monogram.svg` |
| Outputs | 15 pages, 2 widgets, `sitemap.xml`, `robots.txt`, `GOOGLE_SITES_IMPLEMENTATION.md` |
| Packaging | `package.mjs` → `docs/` (new in this phase) |
| Node version used | Runtime available on this machine; no dependency install was needed |

The build is pure static generation: no bundler, no framework, no `node_modules`.

---

## 4. `BASE_URL`

| Before | After |
|---|---|
| `https://YOUR-DOMAIN.example/` | `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/` |

Set in `content/site.mjs` (`BASE_URL`). It drives:

- `<link rel="canonical">` and `og:url` on all 15 pages
- the `@graph` JSON-LD `url` and `WebPage.url` values
- every `<loc>` in `sitemap.xml`
- the `Sitemap:` line in `robots.txt`
- the embed URLs printed in the Google Sites documents

**Project-subdirectory handling.** GitHub Pages serves a project repository under `/<repo>/`, so the base URL ends in `/` and every page path is appended to it: `…/nadeem-majeed-portfolio/academic/teaching.html`. Internal navigation inside the site is **relative** (`academic/teaching.html`, `../index.html`, `../assets/styles.css`), so it is independent of the hosting prefix. Absolute URLs appear only in canonical/OG/JSON-LD/sitemap/robots, which are generated from `BASE_URL` and therefore carry the `/nadeem-majeed-portfolio/` prefix automatically.

---

## 5. Build result

```
node build.mjs      → BUILD_EXIT=0
                      "OK — no structural problems detected."

Pages                15 + 2 embed widgets
Publications         41
Projects             22
Course groups         8
Appointments          6
Body words       17,811
Total bytes      556.0 KB
Internal refs checked  20
```

Per-page sizes: `index` 25.1 KB · `about` 21.4 · `technology` 30.3 · `projects` 41.8 · `ai-innovation` 22.0 · `academic` 15.3 · six academic sub-pages 15.1–31.4 · `research` 63.2 · `industry` 16.9 · `contact` 13.4 · widgets 84.5 and 107.2 KB.

Built-in validations that passed: exactly one `<h1>` per page; no duplicate `<title>`; meta description length 80–320 characters; every local `href`/`src` resolves to a generated file; every page appears in `sitemap.xml`; publication IDs unique and matching `meta.count`.

---

## 6. Generated URLs and paths

| Item | Verified value |
|---|---|
| Canonical, home | `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/` |
| Canonical, sub-page | `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/academic/teaching.html` |
| Sitemap entries | 15, all with the correct prefix |
| `robots.txt` | `Allow: /`, `Disallow: /embed/`, `Sitemap: …/sitemap.xml` |
| `YOUR-DOMAIN.example` occurrences in `docs/` | **0** |
| Internal links | Relative; verified by the build and by the HTTP sweep |
| Static assets | 5 files under `assets/`, all referenced with the right relative depth from both root and `academic/` |
| Widget paths | `/embed/projects.html`, `/embed/publications.html` |
| CV download path | `assets/Nadeem-Majeed-CV.pdf` — **deliberately not in the package; see §7** |

---

## 7. Privacy gates applied

Three items were withheld from the public build. They are controlled by one object in `content/site.mjs`:

```js
export const PUBLISH = {
  cv: false,
  mobile: false,
  alternateEmail: false
};
```

| Item | Why withheld |
|---|---|
| CV PDF | Contains the owner's **permanent home address** and a mobile number. Publishing it makes a home address permanently public and indexable. |
| Mobile number | Not needed for a public academic presence; the office line and department address are enough. |
| Personal Yahoo address | Redundant with the university address; reduces address harvesting. |

What remains public: university email, office telephone, department postal address, Department/Institution, PEC registration number, LinkedIn/GitHub/Google Scholar, and the full professional record.

**Reversible:** set any flag to `true`, run `node build.mjs && node package.mjs`, and the corresponding links and details reappear everywhere they belong.

---

## 8. Local verification performed

**Package:** `docs/` — 25 files, 621.3 KB.

**HTTP sweep** against `python -m http.server` on `127.0.0.1:8091` — 25 paths, **all HTTP 200**: `/`, `index.html`, the 8 other root pages, all 6 `academic/` pages, both widgets, `sitemap.xml`, `robots.txt`, 2 stylesheets, `site.js`, both SVGs.

**Content counts in the served package:** 41 publication records on `/research.html` and 41 in the publications widget; 22 project cards on `/projects.html` and 22 in the projects widget; 9 unique `<title>` values across the 9 root pages.

**Leak sweep of `docs/`:** no `YOUR-DOMAIN.example`, no `localhost`/`127.0.0.1`, no `file://`, no `C:\Users` paths, no CV reference, no mobile number, no personal address, no API keys or credentials.

---

## 9. Not verified — stated plainly

- **Any public URL.** Nothing is deployed, so no `https://nadeem-majeedch.github.io/…` address has ever returned content.
- **GitHub Pages behaviour**, including HTTPS provisioning, Jekyll bypass and 404 handling.
- **Mobile rendering of the deployed site** — responsive layout was measured locally in earlier phases, not on a live host.
- **Iframe heights inside Google Sites** — the widget heights are measured locally, not in the Sites editor.
- **Third-party link status** (publisher DOIs, LinkedIn, Scholar) — not fetched.
- **Screen readers, non-Chromium browsers, Lighthouse/axe** — not run.

---

## 10. Approval gates

1. **Create the remote repository** `nadeem-majeedch/nadeem-majeed-portfolio` and push.
2. **Publish the CV PDF** (home address) and/or the mobile number — off by default.
3. **Enable Pages + HTTPS** and then publish the Google Sites pages.

Nothing in this phase crossed any of these gates.
