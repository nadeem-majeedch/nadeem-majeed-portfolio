# GitHub Pages Deployment Readiness

Status of the publishing package after the redesign. Nothing here has been committed, pushed or published.

---

## 1. Repository state — changed since the last phase

The repository **now exists**. In the previous phase `GET /repos/nadeem-majeedch/nadeem-majeed-portfolio` returned `404`; it now returns `200`:

| | |
|---|---|
| Full name | `nadeem-majeedch/nadeem-majeed-portfolio` |
| Visibility | **public** |
| Default branch | `main` |
| Created | 2026-11-27 18:24 UTC |
| Commits | **none** — the API reports *"Git Repository is empty"* |
| Branches | none |
| Size | 0 KB |
| `has_pages` | **false** — Pages is not enabled (`/pages` returns 404) |
| Live URL | `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/` returns **404** |
| Description / homepage / licence | not set |

So the *creation* step from `GITHUB_REPOSITORY_CREATION_GUIDE.md` is complete and that part of the guide is superseded. What remains is the first push and enabling Pages. The repository is empty, which means the push below will create `main` with a single commit and no merge is needed.

## 2. Package verification

Every value below was read back from the generated files in `docs/`, not from the source that produced them.

| Item | Expected | Verified |
|---|---|---|
| `BASE_URL` | `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/` | ✔ in `content/site.mjs`, with trailing slash |
| Canonical URLs | one per indexable page, absolute, matching `BASE_URL` | ✔ 15/15 exact |
| `sitemap.xml` | every indexable page, absolute URLs | ✔ 15 `<loc>` entries, all URLs on `BASE_URL` |
| `robots.txt` | allow all, disallow `/embed/`, absolute sitemap | ✔ `Sitemap: …/nadeem-majeed-portfolio/sitemap.xml` |
| `.nojekyll` | present so Jekyll does not touch the output | ✔ |
| CSS / JS paths | relative, resolve at every depth | ✔ 0 broken references across 17 HTML files |
| Image paths | portrait, two logos, 23 badge files | ✔ all resolve |
| Widget URLs | `…/embed/projects.html`, `…/embed/publications.html` | ✔ generated, `noindex`, absolute base for Google Sites docs |
| CV download | `assets/Nadeem-Majeed-CV.pdf` | ✔ present, **redacted build only** |
| Total package | – | **53 files, 2.0 MB** (859 KB of that is the CV; pages + assets 1.16 MB) |
| Self-hosted absolute URLs | must all start with `BASE_URL` | ✔ none point elsewhere |

**CV identity check.** `docs/assets/Nadeem-Majeed-CV.pdf` is 880,283 bytes with SHA-256 `37a19787d29c1c48…` — byte-identical to the redacted `Nadeem_Majeed_Public_CV.pdf`. The original CV (743,189 bytes) is not in the repository and is not reachable from the package.

## 3. Branch `/docs` or GitHub Actions?

**Use branch-based publishing from `main` → `/docs`. Do not add a workflow.**

Reasons, in order of weight:

1. **The build cannot run in CI.** `build.mjs` reads five JSON files from the *parent* folder of the repository (`PROFILE_DATA.json`, `PUBLICATIONS.json`, `PROJECTS.json`, `COURSES.json`, `EXPERIENCE.json`) and the original CV. Those files are deliberately outside the repo and will stay outside it — they contain the private data the redaction removed from the published artefacts. An Actions build would fail on the first `readFileSync`.
2. **There is nothing to build.** `docs/` is the finished artefact: static HTML, CSS, JS, images and a PDF. Pages serves it directly.
3. **One method only.** Two deployment paths can diverge silently — the classic failure where the live site is not the package anyone checked. A single `/docs` folder on `main` means the deployed bytes are the reviewed bytes.
4. **No credentials.** Branch publishing needs no secrets, no `GITHUB_TOKEN` scopes, no third-party action pins.

The trade-off is that `docs/` must be regenerated locally (`node build.mjs && node package.mjs`) and committed with every content change. That is the intended workflow and is stated in the repository's own notes.

## 4. First deployment — exact steps

Run from `multipage-portfolio/`. **The owner performs these; the agent has not run them.**

```bash
# 1. Confirm what will be published
git status
git add -A
git status --short          # expect docs/, assets/, content/, lib/, *.md, build/package

# 2. Commit
git commit -m "Redesign the portfolio: portrait, institutional marks, verified credentials"

# 3. Attach the existing empty repository and push
git remote add origin https://github.com/nadeem-majeedch/nadeem-majeed-portfolio.git
git push -u origin main
```

Then, in the repository settings:

1. **Settings → Pages**
2. *Source*: **Deploy from a branch**
3. *Branch*: **`main`**, folder **`/docs`** → **Save**
4. Wait for the first build (usually 30–90 seconds), then tick **Enforce HTTPS** once the certificate is issued.

Do not create a `gh-pages` branch and do not add a workflow — either would be a second, competing deployment path.

## 5. What to check on the live URL

Do this before treating the site as published. Each check maps to something this phase changed.

| # | Check | Why it matters now |
|---|---|---|
| 1 | `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/` returns the homepage | base URL + `/docs` wiring |
| 2 | The hero **photograph** renders, is not stretched, and is not the monogram | `picture`/WebP path, crop |
| 3 | Both **institutional marks** render — crest crisp, PUCIT wordmark legible on its navy plate | new logo files and the `is-dark` plate |
| 4 | The homepage credential row shows **8 badges**; the credentials page shows **23** | WebP badge paths + `content/credly.mjs` |
| 5 | Clicking a badge opens **that badge's** Credly page | per-badge verification URLs |
| 6 | `/academic/certifications.html` reads **23**, not a placeholder | counts derive from the module |
| 7 | The **CV download** returns a PDF, and the PDF has **no home address, no mobile, no Yahoo address** | redacted build is the one packaged |
| 8 | Fonts load from Google Fonts (Fraunces + Inter) | external stylesheet allowed |
| 9 | Canonical, OG image and sitemap URLs all resolve on the live host (view source) | `BASE_URL` correctness |
| 10 | `…/sitemap.xml` and `…/robots.txt` load | static files copied |
| 11 | `…/embed/publications.html` and `…/embed/projects.html` load, filtering works | widget paths, and the Google Sites iframes |
| 12 | A deep page (`/academic/teaching.html`) loads its CSS and JS | relative paths at depth |
| 13 | No mixed-content or 404 requests in the browser console | asset paths |
| 14 | Mobile menu opens and closes at narrow width | header rewrite |
| 15 | The affiliation caption still states that the marks indicate affiliation only | honest institutional use |

The earlier 25-URL sweep in `FIRST_DEPLOYMENT_CHECKLIST.md` §4 remains valid for page-by-page coverage; checks 1–15 above are the additions this phase requires.

## 6. Known gaps before publishing

1. **The CV is enabled.** `PUBLISH.cv = true`, so the download button appears and the redacted PDF ships. This was enabled because the brief asked for a *Download CV* action and the redacted build is the only publishable copy. To withdraw it: set `PUBLISH.cv = false`, rebuild, repackage — the button, footer link and contact-page row all disappear together.
2. **Two credential cards are past expiry** (PRINCE2 Agile, ITIL 4 Foundation, both 13 Mar 2026) and are shown with an amber expiry date. A content decision, not a bug.
3. **Repository metadata is unset** — no description, homepage or topics. Worth adding for credibility; not required for Pages.
4. **Custom domain** is not configured. If one is added later, `BASE_URL` and every canonical must change together, then rebuild.
