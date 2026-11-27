# Final QA report

Date: 26 November 2026
Machine: Windows (local workspace `C:\Users\Nadeem\Documents\Portfolio`)
Runtime: Node v24.20.0
Browser used for checks: the packaged Chromium preview (one tab, 1024 px default, resized for the width sweep)

Everything below was run against `multipage-portfolio/` served over HTTP on `127.0.0.1:8090` from `python -m http.server`. Nothing was published, committed or pushed.

---

## 1. Build

```
$ node build.mjs
Pages
  index.html                          25.3 KB
  about.html                          21.3 KB
  technology.html                     30.2 KB
  projects.html                       41.7 KB
  ai-innovation.html                  21.9 KB
  academic.html                       15.2 KB
  academic/education.html             14.9 KB
  academic/experience.html            16.7 KB
  academic/teaching.html              31.2 KB
  academic/supervision.html           17.6 KB
  academic/leadership.html            16.1 KB
  academic/certifications.html        17.6 KB
  research.html                       63.2 KB
  industry.html                       16.8 KB
  contact.html                        13.9 KB
  embed/projects.html                 83.6 KB
  embed/publications.html            106.3 KB

Content
  publications : 41        projects     : 22
  course groups: 8         appointments : 6
  pages        : 15 + 2 embed widgets
  body words   : 17,905    total bytes  : 554.3 KB
  internal refs checked: 21

OK — no structural problems detected.
EXIT=0
```

Also generated: `sitemap.xml` (15 URLs), `robots.txt`, `GOOGLE_SITES_IMPLEMENTATION.md` (15 page sections, 1,587 lines).

### Build-time assertions (all passing)

| Check | Method | Result |
| --- | --- | --- |
| JSON parses, record counts non-zero | `readJSON` + explicit guards | Pass |
| No duplicate publication IDs | `Set` size comparison | Pass |
| `PUBLICATIONS.meta.count` matches records | Equality check | Pass |
| Exactly one `<h1>` per page | Regex count over emitted HTML | Pass (1 on all 15) |
| Unique `<title>` per page | Map of title → file | Pass (15 unique) |
| Meta description 80–320 chars | Length of emitted `content` | Pass (all 15 within range) |
| Every internal `href`/`src` resolves | Resolve against output dir, `existsSync` | Pass (21 unique targets, 0 broken) |
| Every page in `sitemap.xml` | String containment of canonical | Pass |
| Every page has a Google Sites name | Explicit `GS_NAMES` map | Pass |

---

## 2. Page and asset availability

Every URL requested returned `200`:

```
index.html · about.html · technology.html · projects.html · ai-innovation.html ·
academic.html · academic/education.html · academic/experience.html ·
academic/teaching.html · academic/supervision.html · academic/leadership.html ·
academic/certifications.html · research.html · industry.html · contact.html ·
embed/projects.html · embed/publications.html · sitemap.xml · robots.txt ·
assets/styles.css · assets/multipage.css · assets/site.js · assets/Nadeem-Majeed-CV.pdf
```

No 404s were observed in the network log. The hero requests **no** missing image: unlike the single-page build, the portrait is only requested when `PORTRAIT` is set, so the monogram placeholder produces no console noise.

---

## 3. Console and network

Console messages captured across Home, About, Technology, Education, Projects, Research and both widgets: **0 errors, 0 warnings, 0 log entries.**

Network on first load of Home: Google Fonts CSS (200), Inter/Inter Tight woff2 (200), `styles.css` (200), `multipage.css` (200), `site.js` (200), `monogram.svg` (200). No failed requests.

---

## 4. Functional tests

### Publications (`research.html`)

| Action | Expected | Observed |
| --- | --- | --- |
| Initial load | 41 records, 10 visible, "Show more" enabled | `41 of 41 publications shown · showing first 10`, button visible |
| Type options | All / Journal / Conference / Book chapter | `all, journal, conference, book_chapter` |
| Year options | Descending, all → 2022, 2021, 2019… | Correct order |
| Search `alzheimer` | 2 matches, both Alzheimer papers | 2 matches: "Multi-class Alzheimer's disease classification using image a…", "Multi-class Alzheimer disease classification using hybrid fe…" |
| Type = conference with the same query still active | 1 match (only the conference paper) | 1 |
| Reset | 41 records, query cleared, URL cleaned | 41 visible set, count text restored, `location.search` empty |
| Pagination | +10 per click | Button visible at 10 of 41 |

### Projects (`projects.html`)

| Action | Expected | Observed |
| --- | --- | --- |
| Initial load | 22 cards, 7 chips, "All work" pressed | 22 cards, 7 chips |
| Deep link `?cat=security` | Security chip pressed, 5 cards | 5 cards, chip "Cybersecurity & AI Security" with `aria-pressed="true"` |
| Click "Educational Technology" | 5 cards, count and URL update | 5 cards, `?cat=education` |
| Count text | Reflects the filter | "5 projects in this domain" |
| Funded research table | 10 rows | 10 rows |

### CV download

`assets/Nadeem-Majeed-CV.pdf` serves `200`, 743,189 bytes, identical to the original CV (byte copy). The link carries `download`.

### Navigation

| Check | Result |
| --- | --- |
| Active state matches the page | `Home` on index, `Research` on research, `Education & Qualifications` in the academic sub-nav on `academic/education.html` |
| Relative prefixes at depth 2 | Brand and first nav link resolve to `../index.html` on sub-pages |
| Breadcrumbs | `Home / Academic Profile / Education`, final crumb with `aria-current` |
| Sub-nav current item | Marked only on the active sub-page |
| Pager | Education → Experience → … → Certifications → Research, correct `../` paths |
| Footer sitemap | All four groups on every page; every page linked |
| Mobile toggle | `aria-expanded` flips, `is-open` applied, closes on `Escape`, focus returns to the toggle, 9 links laid out |

---

## 5. Responsive checks

Measured with `document.documentElement.scrollWidth - clientWidth` and computed grid templates.

| Viewport | Horizontal overflow | Header | Hero | Identity pillars | Card grid | Stats |
| --- | --- | --- | --- | --- | --- | --- |
| 390 px | 0 (after fix, see §8) | Hamburger | 1 column | 1 column | 1 column | 2 columns |
| 768 px | 0 | Hamburger | 1 column | 1 column | 2 columns | 2 columns |
| 1024 px | 0 | Full nav, 24 px gap to brand | 2 columns | 3 columns | 3 columns | 2 columns |
| 1440 px | 0 | Full nav, 24 px gap, 1180 px shell | 2 columns | 3 columns | 3 columns | 4 columns |

No overlap between the brand block and the navigation at 1024 px (brand ends 24 px before the nav starts) or at 1440 px.

---

## 6. Embed widgets

Both widgets are intended for a Google Sites iframe, so they were checked as standalone documents.

| Check | `embed/projects.html` | `embed/publications.html` |
| --- | --- | --- |
| External stylesheets | 0 | 0 |
| External scripts | 0 | 0 |
| Content present | 22 project cards, 7 filter chips | 41 publication records |
| Filter/search works in isolation | "Developer Tools" → 2 cards | `vanet` → 2 of 41 |
| `body.is-widget` applied | Yes | Yes |
| Header/footer absent | Yes | Yes |
| Horizontal overflow | 0 | 0 |
| Widget typography | 15.5 px body, Inter Tight headings | Same |

Both are single files with the full stylesheet and behaviour script inlined, so moving the file does not break it. They are `noindex, follow`.

---

## 7. Accessibility checks performed

| Item | Method | Result |
| --- | --- | --- |
| One `h1` per page, ordered headings | Build assertion + DOM count | Pass |
| Landmarks | DOM inspection | `header`, `main#main`, `footer`, `nav[aria-label]` on all pages |
| Skip link | DOM | First focusable element, targets `#main` |
| Form labels | DOM | `label[for]` on search, year and type controls |
| Filter semantics | DOM | `<button type="button">` + `aria-pressed`; count in `aria-live="polite"` |
| Current location | DOM | `aria-current="page"` on nav, sub-nav, breadcrumb |
| Menu button | Interaction | `aria-expanded`, `aria-controls`, label swap, `Escape` + focus return |
| External links | DOM | `rel="noopener noreferrer"` + visually hidden "(opens in a new tab)" |
| Decorative images | DOM | Monogram `alt=""` inside an `aria-hidden` fallback block |
| Reduced motion | CSS inspection | `prefers-reduced-motion` disables transitions and smooth scroll |
| Focus visibility | CSS inspection | 2 px outline, 3 px offset, never removed |

**Not measured numerically:** colour contrast (the palette is inherited unchanged from the previously reviewed design system), tab order in a screen reader, and keyboard-only traversal of every page. See §10.

---

## 8. Defects found during QA, and the fixes

| # | Defect | Where | Fix | Verified |
| --- | --- | --- | --- | --- |
| 1 | Depth label printed raw as `research` instead of "Research & applied" | `technology.html` — `PROFILE_DATA.level_labels` had no key for the `research` level used by Deep Learning | Fallback label map in the skills renderer | Label now renders "Research & applied" (6 instances) |
| 2 | "Certified" chip used the applied-teal styling | `technology.html`, software domain | `key()` now maps `certified` to its own variant; added a restrained gold chip style | `data-level="certified">Certified` present |
| 3 | 13 px horizontal overflow at 390 px | Home, caused by a project card's min-content width forcing a 1fr grid track wider than the shell | `min-width: 0` on grid children + `overflow-wrap` on card content | Overflow 0 at 390 px |
| 4 | Two sections had a navy background containing a navy CTA banner (no separation) | `technology.html`, `ai-innovation.html` | Removed the redundant navy section tone; the CTA supplies the dark band | Rebuilt, 0 navy section wrappers remain |
| 5 | Link checker reported `projects.html?cat=ai-ml` as broken | `build.mjs` | Strip the query string before resolving the path | Build passes with 0 false positives |
| 6 | Generated Google Sites document used the long browser title as the page heading | `GOOGLE_SITES_IMPLEMENTATION.md` | Explicit Google Sites page-name map + build assertion that every page has one | Headings now "1. Home" … "15. Contact" |

One apparent defect was investigated and dismissed: with the mobile menu open, the computed `opacity` stayed at `0`. The cause was `document.hidden === true` in the background preview tab, which freezes CSS transitions; with transitions disabled the computed opacity is `1`. Not a styling bug.

---

## 9. Known limitations of this report

- **Google Sites was not exercised at all.** No Google account was accessed. The editor steps, theme colours, page tree, embed insertion, mobile preview and publishing are documented but untested — see `GOOGLE_SITES_PUBLICATION_GUIDE.md` §11.
- **Iframe behaviour inside a published Sites page is unverified**, including fixed-height clipping at real mobile widths. This is the single highest-risk item in the plan, and it is confined to two pages by design.
- **External links were not fetched.** GitHub, LinkedIn, Scholar, PUCIT, PU directory and every DOI link are referenced from the verified data but were not re-requested during the build (no network access in the build). They were all confirmed during the earlier verification pass recorded in `../FINAL_QA_REPORT.md`.
- **No Lighthouse, axe or WAVE run.** Contrast values were not re-measured this round; the palette and type scale are the ones from the approved design system. The build does enforce structural accessibility basics (§7).
- **One browser only.** Chromium. No Firefox, Safari or Edge check.
- **No real device.** Widths were emulated, not tested on hardware.
- **No screen-reader session.** ARIA was verified by DOM inspection, not by listening to NVDA/JAWS/VoiceOver.
- **Meta descriptions:** the build warns below 80 characters and above 320. Several academic sub-page descriptions are dense; all are within range, but three are close to the upper bound and would benefit from tightening if the site is ever audited for SERP truncation.
- **Google Sites has no meta-description field in every version.** Where it exists, paste the generated description; where it does not, the first paragraph serves as the snippet.

---

## 10. Manual verification required before publication

- [ ] Open all **fifteen new pages** at `http://127.0.0.1:8090/` and read them once for tone and factual accuracy. Automated checks cannot catch a sentence that is accurate but reads badly.
- [ ] Confirm the twelve open content items in `CONTENT_MIGRATION_REPORT.md` §5, especially the mobile number, the office hours/availability wording, and the PMI membership caveat.
- [ ] Confirm the intended Google Sites address and set `BASE_URL`, then rebuild.
- [ ] Add a portrait (or accept the monogram) and decide on an `og:image`.
- [ ] Host the build, then verify the two widget URLs load and are frameable.
- [ ] Build the Sites pages from `GOOGLE_SITES_IMPLEMENTATION.md`; check the mobile preview after each embed.
- [ ] Publish, then repeat the checks in `GOOGLE_SITES_PUBLICATION_GUIDE.md` §9 from a signed-out window.

---

## 11. Reproducing these results

```bash
cd multipage-portfolio
node build.mjs                          # expect exit 0 and "OK — no structural problems detected."
python -m http.server 8090 --bind 127.0.0.1
# open http://127.0.0.1:8090/
```

The build is deterministic: same JSON + same content modules → byte-identical HTML. There is no network access, no hidden state and no dependency to install.
