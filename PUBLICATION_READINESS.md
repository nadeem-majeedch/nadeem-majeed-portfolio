# Publication readiness

Status of the multi-page portfolio at the end of Phase 3. It separates **what has been built and checked here** from **what only you can do** — hosting, publishing and the few content decisions that need an owner.

**Bottom line:** the static site, both widgets and all publication documents are complete and verified locally. Nothing has been published, nothing has been committed or pushed, and no Google Sites page has been created. Publication is blocked only on your decisions (host, base address, whether to publish at all) — not on unfinished work.

---

## 1. What is ready

| Area | State | Evidence |
| --- | --- | --- |
| 15 static pages | Built | `node build.mjs` exits 0; all 15 HTML files present |
| 2 embeddable widgets | Built and working | 41 publication rows, 22 project cards, filters verified in a browser |
| Publication records | Complete | 41 published in `PUBLICATIONS.json`; 41 rendered on `research.html` and in the widget |
| Project records | Complete | 22 in `PROJECTS.json`; 22 rendered on `projects.html` and in the widget |
| Course groups | Complete | 8 groups rendered on `Teaching & Courses` |
| Appointments | Complete | 6 rendered on `Professional Experience` |
| Internal navigation | Valid | 21 internal references resolved at build time; no broken local target |
| Local assets | Present | CSS, JS, favicon, monogram, CV PDF all return 200 |
| Page titles | Unique | Build asserts uniqueness; a separate duplicate check returned nothing |
| Descriptions | Within limits | Every page 80–320 characters |
| `sitemap.xml` | Generated | 15 URLs, one per indexable page |
| `robots.txt` | Generated | Allows the site, disallows `/embed/`, points at the sitemap |
| Google Sites instructions | Generated | `GOOGLE_SITES_IMPLEMENTATION.md`, 2,195 lines, 15 page sections |
| Checklist | Written | `GOOGLE_SITES_PAGE_CHECKLIST.md`, 75 page checks plus a pre-publish gate |
| Widget hosting guide | Written | `WIDGET_HOSTING_GUIDE.md` |
| GitHub Pages guide | Written | `GITHUB_PAGES_DEPLOYMENT.md` |
| Original single-page site | Untouched | `../index.html`, `../script.js`, `../styles.css`, `../build.mjs` and the JSON files were not modified |
| CV | Untouched | `assets/Nadeem-Majeed-CV.pdf` is a copy; the original is unchanged |

---

## 2. Verification performed in this phase

### 2.1 Build

```
$ cd multipage-portfolio && node build.mjs
...
Content
  publications : 41
  projects     : 22
  course groups: 8
  appointments : 6
  pages        : 15 + 2 embed widgets
  body words   : 17,905
  total bytes  : 554.6 KB
  internal refs checked: 21

OK — no structural problems detected.
BUILD_EXIT=0
```

The build is not a formality: it fails on a duplicate `<title>`, a page without exactly one `<h1>`, a meta description outside 80–320 characters, a broken internal link or asset reference, a missing sitemap entry, duplicate publication IDs, or a page without a Google Sites name. All of those checks passed.

### 2.2 HTTP and asset sweep

All 26 requested paths — 15 pages, 2 widgets, 6 assets, `sitemap.xml`, `robots.txt` — returned **200** from the local server.

### 2.3 Content counts, in both places

| Record set | Static page | Widget |
| --- | --- | --- |
| Publications | 41 (`.pub-item` on `research.html`) | 41 (`embed/publications.html`) |
| Projects | 22 (`.project-card` on `projects.html`) | 22 (`embed/projects.html`) |

Counts match the source JSON exactly. Nothing was silently dropped when rendering.

### 2.4 Widget behaviour (tested in a real browser this phase)

**Publications explorer**

| Test | Observed |
| --- | --- |
| Initial load | "41 of 41 publications shown · showing first 10"; 41 records in the DOM, 10 visible |
| Controls present | Search field, year dropdown (13 options incl. "All"), type dropdown (4 options), reset |
| Search `alzheimer` | "2 of 41 publications shown"; 2 visible |
| Reset | Back to "41 of 41"; search field cleared |
| DOI links | 30 external links rendered |

**Projects explorer**

| Test | Observed |
| --- | --- |
| Initial load | "22 projects across six domains"; 22 cards visible |
| Filter chips | All work · AI & Machine Learning · Data Science & Analytics · Software Engineering · Cybersecurity & AI Security · Educational Technology · Developer Tools & Automation |
| Select *Cybersecurity & AI Security* | "5 projects in this domain"; 5 cards; address becomes `?cat=security` |
| Return to *All work* | 22 cards; query string cleared |

**Responsive behaviour (widgets and the Research page)**

| Width | Before fix | After fix |
| --- | --- | --- |
| 390 px | Publications toolbar overflowed by **115 px** | 0 px overflow; toolbar is one column |
| 768 px | — | 0 px overflow; toolbar is two columns |

### 2.5 Defect found and fixed in this phase

**The publications toolbar did not collapse on phones.** At 390 px the year/type selects and the reset button stayed on one row, pushing the page 115 px wider than the viewport — inside a Google Sites embed that would have produced a horizontal scrollbar or clipped controls.

Cause: `body.is-widget .search-row` (specificity 0,2,1) was declared before the responsive media queries, so the plain `@media (max-width: 640px) { .search-row { grid-template-columns: 1fr } }` rule (0,1,0) lost the cascade even inside the widget.

Fix: two matching-specificity rules added to `assets/multipage.css`:

```css
@media (max-width: 900px) { body.is-widget .search-row { grid-template-columns: 1fr 1fr; } }
@media (max-width: 640px) { body.is-widget .search-row { grid-template-columns: 1fr; } }
```

Rebuilt, reloaded, re-measured: 0 px overflow at 390 px and 768 px on both the widget and `research.html`. No colour, type or layout of the desktop design changed.

### 2.6 Placeholder audit

The string `YOUR-DOMAIN.example` appears 95 times in the generated HTML — **only** inside metadata: `<link rel="canonical">`, `og:url` and the JSON-LD `url` fields. It never appears in visible `<main>` copy.

**Resolved in Phase 4:** `BASE_URL` is now `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/` and the built package contains zero occurrences. See `DEPLOYMENT_PRECHECK.md` §4.

---

## 3. Ready, but conditional on your decisions

| Item | State | What is needed |
| --- | --- | --- |
| Static site hosting | Not provisioned | Choose a host; GitHub Pages is documented end to end in `GITHUB_PAGES_DEPLOYMENT.md` |
| `BASE_URL` | Placeholder | Set the real address in `content/site.mjs`, rebuild |
| Widget HTTPS URLs | Do not exist yet | Host `embed/*.html`, then use the resulting addresses |
| Google Sites pages | Not created | Follow `GOOGLE_SITES_IMPLEMENTATION.md` with the checklist |
| Site address | Ambiguous | `sites.google.com/nadeemajeedch` may be a domain root, not a site path. Google Sites appends the path at publish time — copy the address from the Publish dialog |
| Portrait | Deliberately absent | Optional. The design uses the monogram and does not request a missing image |

---

## 4. The three publication gates

Nothing should be published until each gate is passed.

### Gate 1 — host and address

1. Decide where the static files live (GitHub Pages, institutional space, another static host).
2. Obtain the exact HTTPS address, with its subpath if it is a project site.
3. Put it in `content/site.mjs` as `BASE_URL`, with a trailing slash.
4. Run `node build.mjs` and confirm the canonical tag, `sitemap.xml` and `robots.txt` show the new address.

If this gate is skipped, every canonical URL, Open Graph URL and sitemap entry points at `YOUR-DOMAIN.example`, and Google will index the wrong address.

### Gate 2 — content decisions

These are still open, and they are yours to decide, not mine to invent (they are catalogued in `CONTENT_MIGRATION_REPORT.md` §5):

1. ORCID and ResearchGate identifiers, if they exist.
2. PhD and MS thesis titles or registry links, if you want them public.
3. Mapping of funded projects to their grant records.
4. Publication records 34–41 — confirm volume/page details where the CV records none.
5. PMI membership number or status, if you want it shown.
6. Awards — the CV records none; nothing has been added.
7. Preferred academic title (Associate Professor vs Professor) and its effective date.
8. Whether a portrait is published, and which photograph.
9. Contact policy — which channels appear publicly (currently email, office line, mobile).
10. Whether the mobile number stays public on an indexed site.
11. Final Google Sites address.
12. Whether to publish the static copy at all, or use Google Sites only.

None of these block the *build*; several block *publishing responsibly*. Items 9 and 10 especially: a public site is indexable within days.

### Gate 3 — publish

- Static host: push, enable Pages, enforce HTTPS, then run the checks in `GITHUB_PAGES_DEPLOYMENT.md` §5.
- Google Sites: complete `GOOGLE_SITES_PAGE_CHECKLIST.md` (75 page checks plus the pre-publish gate), then publish.
- Record the live address and update `BASE_URL` again if it differs from the hosted static address.

---

## 5. Risks and how they are contained

| Risk | Impact | Mitigation already in place |
| --- | --- | --- |
| Google Sites cannot search or filter | A 41-record list becomes unreadable | Publication widget, plus native table fallbacks in the implementation doc |
| Fixed-height iframes clip on mobile | Content unreachable on phones | Recommended mobile heights; static fallback listing on Projects; native tables on Research |
| Sites embeds are not indexed as page text | The publications disappear from Google's index | Native table alternative documented for every publication type |
| Widget host blocks framing | Blank embed | Host comparison in `WIDGET_HOSTING_GUIDE.md`, framing-header check in the verification commands |
| Placeholder base URL shipped | Wrong canonical/sitemap | Explicit Gate 1; build output checked for the placeholder |
| Content drift between static site and widget | Two versions of the record set | Both are generated from the same JSON in one build; never edit the HTML |
| A claim in the copy that the CV does not support | Credibility risk | Copy was generated from the CV and audited; open items listed, not invented |

---

## 6. What was not verified

Stated plainly, so nothing here is mistaken for a tested claim:

- **Google Sites itself** — no page was created, no theme applied, no embed inserted. All Sites instructions are untested against the live editor.
- **Real iframe heights** inside Sites on desktop and mobile — the recommended values are estimates from measured widget heights, not from a published embed.
- **Any deployed URL** — no host has been provisioned, so no HTTPS address exists.
- **External link status** — DOI, GitHub, LinkedIn and Google Scholar links were not fetched; HTTP status of third-party pages is unknown.
- **GitHub Pages behaviour** — the deployment guide is written from documented behaviour, not from a deployment performed here.
- **Screen readers, keyboard-only navigation** — not tested with assistive technology. Keyboard focus styles and skip links exist in the CSS but were not audited.
- **Browsers other than Chromium** — the browser checks used the Chromium preview only.
- **Lighthouse, axe, contrast measurement** — no automated accessibility or performance audit was run.
- **Print stylesheet** on the new pages.

---

## 7. Verdict

- **Ready to host:** yes. The build is complete, deterministic and self-checking.
- **Ready to hand to Google Sites:** yes, as content. `GOOGLE_SITES_IMPLEMENTATION.md` plus the checklist is a complete build script.
- **Published:** no. Nothing is public, and nothing was committed or pushed.
- **Next action belongs to you:** choose the host, set `BASE_URL`, run the build, then follow `FINAL_MANUAL_ACTIONS.md`.
