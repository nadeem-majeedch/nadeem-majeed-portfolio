# FIRST DEPLOYMENT CHECKLIST

**Phase 5, tasks D and E — GitHub Pages preparation and the Google Sites runbook**
Checked: 27 November 2026
Status: **prepared, nothing deployed**

- GitHub Pages URL the site is configured for: `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/`
- That URL answers nothing yet. It is the address the configuration targets, not a claim that the
  site is live. Do not quote it as a working link until §4 passes.

---

## 1. Pre-flight verification (task D)

Everything below was checked against the committed `docs/` package in the repository — the exact
bytes that Pages will serve.

| Check | Expected | Result |
|---|---|---|
| `BASE_URL` in `content/site.mjs` | `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/` | **pass** — trailing slash present |
| Canonical tags | one per page, absolute, same base | **pass** — e.g. `/`, `/contact.html`, `/academic/teaching.html` |
| Open Graph / JSON-LD URLs | absolute, same base | **pass** — regenerated with `BASE_URL`, not hand-edited |
| `sitemap.xml` | 15 `<loc>` entries, all prefixed | **pass** — 15 of 15 |
| `robots.txt` | allows crawling, disallows `/embed/`, points at the sitemap | **pass** |
| Asset paths | relative, all resolve | **pass** — 0 broken internal `href`/`src` across all 17 HTML files |
| Widget URLs | `…/embed/projects.html`, `…/embed/publications.html` | **pass** — both packaged, both in the guide |
| CV download path | no link, file absent | **pass** — `PUBLISH.cv = false`; no page links to `assets/Nadeem-Majeed-CV.pdf` |
| Placeholders left behind | none | **pass** — no `YOUR-DOMAIN`, `example.com`, `localhost`, `file://`, or local drive paths |
| Personal data in the package | none beyond the published contact policy | **pass** — only `nadeem.majeed@pucit.edu.pk` and `+92 42 3529 2946` |
| Package size | — | 25 files, 636,225 bytes (621.3 KB) |
| `.nojekyll` | present | **pass** |

External hosts the pages link to (all intentional, none fetch assets we depend on):
`doi.org`, `pu.edu.pk`, `pucit.edu.pk`, `scholar.google.com`, `github.com`, `www.linkedin.com`,
`fonts.googleapis.com`, `fonts.gstatic.com`, `tj.uettaxila.edu.pk`, `www.techscience.com`,
`www.sciencedirect.com`, `saiconference.com`, `prdb.pk`, `journal.50sea.com`,
`www.thenucleuspak.org.pk`.

One dependency to be aware of: typefaces come from Google Fonts. The site is fully readable without
them (the stack falls back to system faces), but if Google Fonts is blocked the typography shifts.

## 2. Deployment procedure (GitHub Pages)

Prerequisite: §3–§5 of `GITHUB_REPOSITORY_CREATION_GUIDE.md` — the repository exists, the commit is
pushed, Pages is set to `main` / `/docs`.

1. **Confirm the push landed**: repository page shows commit `9f23f6c`, 57 files, branch `main`.
2. **Confirm the folder is `/docs`**: Settings → Pages → *Deploy from a branch*, `main`, `/docs`.
   If it says `/ (root)`, the sources and reports would be served — fix it before continuing.
3. **Wait for the first build**: Actions or Pages panel shows "built" / green. A first build can
   take a minute or two.
4. **Tick Enforce HTTPS** once the certificate is offered. If the option errors, retry after an
   hour; the site is reachable over HTTPS either way.
5. **Run the sweep in §4.** A saved settings page is not a deployment.

## 3. What will be served

`docs/` only: 15 pages, 2 widgets, 5 assets, `sitemap.xml`, `robots.txt`, `.nojekyll`.
Not served: the CV, `build.mjs`, `package.mjs`, `content/`, `lib/`, and all the reports in this
repository.

## 4. Post-deployment verification sweep

Paste this after deployment; every path must answer **200** and the bodies must be the built pages,
not a 404 page. Do not report success from anything less.

```bash
BASE=https://nadeem-majeedch.github.io/nadeem-majeed-portfolio
for p in / /index.html /about.html /academic.html \
         /academic/certifications.html /academic/education.html /academic/experience.html \
         /academic/leadership.html /academic/supervision.html /academic/teaching.html \
         /research.html /projects.html /technology.html /industry.html /ai-innovation.html \
         /contact.html /embed/projects.html /embed/publications.html \
         /sitemap.xml /robots.txt \
         /assets/styles.css /assets/multipage.css /assets/site.js \
         /assets/favicon.svg /assets/monogram.svg; do
  printf '%-42s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code} %{content_type}' "$BASE$p")"
done
```

Then, in order:

| # | Check | Pass condition |
|---|---|---|
| 1 | Homepage | 200, `text/html`, name and title visible, header block styled |
| 2 | All 15 pages | 200, each page's own `<title>` (15 distinct), navigation present on each |
| 3 | Both widgets | 200; Projects renders its cards; Publications renders and filters |
| 4 | CV download | `…/assets/Nadeem-Majeed-CV.pdf` returns **404** — this is the *desired* state while the CV is withheld, and no page may link to it |
| 5 | Internal links | every nav and in-page link resolves; no 404 from a followed link |
| 6 | Canonicals | viewed page's `rel="canonical"` equals its own URL |
| 7 | `sitemap.xml` / `robots.txt` | 200, correct content types, URLs match the live base |
| 8 | Assets | CSS and JS load (200); page renders styled, no unstyled flash |
| 9 | HTTPS | padlock; `http://` redirects to `https://` |
| 10 | Mobile | one phone-width check per page family: home, one academic page, one widget; no horizontal scroll |
| 11 | Console | no failed requests or script errors on the homepage and both widgets |

If any check fails, stop and fix; do not proceed to Google Sites on a half-working site.

## 5. Google Sites (task E) — gated on §4

**Do not start this until §4 passes on the live URL.** The whole point of the site is that the
widgets and the "portfolio" link point at pages that actually load.

The Site's own address is created by Google when you publish and is **not** known in advance. It is
never to be guessed or written down from memory — copy it from the Publish dialog when you get
there, and write it into `GOOGLE_SITES_IMPLEMENTATION.md` where the placeholder is.

### 5.1 Sequence

1. **Create the site** — `sites.google.com/new`, blank template. Name it
   `Dr. Muhammad Nadeem Majeed — Data Science`.
2. **Create the navigation pages first**, in this order, before filling any content (Google Sites
   builds the menu from the page tree):
   `Home`, `About`, `Academic Profile`, `Research`, `Projects`, `Technology`, `Industry`,
   `AI & Innovation`, `Contact`.
3. **Create the six academic sub-pages** under `Academic Profile`:
   `Education`, `Experience`, `Teaching`, `Supervision`, `Leadership`, `Certifications`.
   Set each page's custom path to one lowercase segment (`education`, `experience`, …) so the
   nested URLs become `/academic/education` and so on. Google Sites allows one segment per page and
   nests up to five levels — this plan uses two. Check the resulting paths on the Publish dialog
   after publishing; if Google assigns a suffix, record what it actually assigned.
4. **Fill each page** from `GOOGLE_SITES_IMPLEMENTATION.md`, which holds the per-page copy, the
   layout for each block, the button labels and links, and the banner advice. Copy in the document
   order given there so the section flow matches the HTML site.
5. **Add both widgets** as *Embed → Embed code* iframes. Heights measured from the real pages:
   * Projects: `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/embed/projects.html` — **1500 px**
   * Publications: `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/embed/publications.html` — **1400 px** desktop, **1600 px** on a phone (the widget is 3,406 px tall at 390 px width; the iframe scrolls internally)
   Do not shorten these heights; the widgets are filtered client-side and clipping loses rows.
6. **Add the external portfolio link** on `Home` (and in the footer of every page if you prefer):
   a button labelled *Full portfolio* pointing at
   `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/` — the verified live URL.
7. **Check the navigation**: every page reachable in at most two clicks, sub-pages visible in the
   `Academic Profile` dropdown, no orphan page, no duplicate menu entry.
8. **Preview** each page in the Sites editor's desktop view, then the phone view. Look for: images
   not cropped, tables not overflowing, the two iframes showing their full content, the external
   link opening in a new tab.
9. **Publish** — *Publish* → choose the address → *Publish*. Copy the address Google shows.
10. **Verify the published site**: open it signed out, walk the nine pages and six sub-pages, check
    both widgets load and filter, the portfolio button works, and mobile layout holds. Record the
    address in `GOOGLE_SITES_IMPLEMENTATION.md`.

### 5.2 If the widgets do not load inside Sites

Sites iframes are subject to the same origin rules as any page. The widget files are plain static
HTML with no framing restriction, but if a browser blocks them, the fix is on the Sites side (use
*Embed code* rather than *By URL*) — and the fallback is the direct widget URL plus a link to the
main site. Report it rather than silently removing the widget.

## 6. Approval gates

| # | Action | Effect | Status |
|---|---|---|---|
| 1 | Create `nadeem-majeedch/nadeem-majeed-portfolio` (public) | The repository becomes public immediately | **waiting for you** |
| 2 | Push commit `9f23f6c` | 57 files become public, including the reports | **waiting for you** |
| 3 | Enable Pages (`main` / `/docs`) + HTTPS | The site becomes publicly reachable | **waiting for you** |
| 4 | Publish the public CV (`Nadeem_Majeed_Public_CV.pdf`) | A downloadable CV appears on the site | **waiting for you** — see `PUBLIC_CV_REDACTION_REPORT.md` |
| 5 | Publish the Google Site | A second public URL exists, linking to the first | **waiting for you**, and gated on §4 |
| 6 | Commit today's three reports | They join the repository | **waiting for you** — nothing was committed |
| 7 | Commit the `PRIVACY_REVIEW.md` correction | Removes the one line that names the street of the CV's home address, before the repository goes public | **waiting for you** — see `GITHUB_REPOSITORY_CREATION_GUIDE.md` §2a |

Steps 1–3 are one decision in practice; 4 and 5 are separate decisions and can be declined
independently.

## 7. Known limitations

* Nothing in this document has been verified against the live host: no URL has been requested
  because nothing is deployed.
* Mobile rendering, print output, screen readers, non-Chromium browsers and the iframe heights
  inside Google Sites are untested; the heights are measurements from local rendering.
* The repository's committed `PRIVACY_REVIEW.md` names the street of the CV's home address. Corrected in the working tree, **not yet committed** — a push without that commit would publish it.
* 12 content items remain open from `CONTENT_MIGRATION_REPORT.md` §5 (ORCID, some thesis titles,
  publications 34–41, PMI membership evidence, awards, portrait, contact policy). They do not block
  deployment — the pages state what is known and mark what is not.
* The site depends on Google Fonts for its intended typography; without it the fallback stack is
  used and the design shifts slightly.

## 8. If something goes wrong

* **Wrong folder served** (`/` instead of `/docs`): Settings → Pages → change to `/docs`. The next
  build corrects it within a minute or two.
* **Broken page after publishing**: the previous commit is always deployable — revert in git and
  push, or repoint Pages at the earlier commit.
* **Need the site offline quickly**: Settings → Pages → Source: *None*. The repository and its
  history are untouched.
