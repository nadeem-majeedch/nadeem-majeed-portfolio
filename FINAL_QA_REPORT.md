# Final QA Report — Redesign

Date: 27 November 2026. Environment: Windows, Chromium (headless + interactive preview), local static server on `127.0.0.1:8811`. Nothing deployed.

---

## 1. Build integrity

| Check | Result |
|---|---|
| `node build.mjs` | **OK — no structural problems detected** |
| Pages generated | 15 + 2 embed widgets |
| Body words | 19,473 |
| HTML weight | 633.9 KB across 21 files |
| Internal references resolved | 46 unique targets, 0 broken |
| One `<h1>` per page | 15/15 |
| Unique `<title>` per page | 15/15 |
| Meta description length in range | 15/15 (the certifications description was 326 characters and was shortened) |
| Sitemap lists every page | 15/15 |
| `node package.mjs` | 53 files, **2,015.8 KB** (859 KB of which is the CV; pages and assets 1.16 MB) |

## 2. Package verification

| Check | Result |
|---|---|
| Canonical URL per page | 15/15 exact, all on `BASE_URL` |
| Absolute self-URLs off-base | none |
| `sitemap.xml` | 15 `<loc>` entries, absolute |
| `robots.txt` | allows all, disallows `/embed/`, absolute sitemap |
| `.nojekyll` | present |
| Relative asset references | 0 broken across all HTML |
| Images in package | 29 files, 460,829 B total |
| CV served | 880,283 B, SHA-256 `37a19787…` — **the redacted build** |
| Private tokens (mobile, Yahoo address, street, referee numbers) | **none** in any HTML |
| Contact data published | `nadeem.majeed@pucit.edu.pk` and `+92 42 3529 2946` only |

## 3. Responsive layout — measured, not eyeballed

Horizontal overflow measured as `documentElement.scrollWidth` versus `clientWidth`, plus a scan for any element whose right edge exceeds the viewport.

| Width | Client width | Scroll width | Overflowing elements |
|---|---|---|---|
| 390 px | 374 | 374 | none |
| 768 px | 751 | 751 | none |
| 1024 px | 1007 | 1007 | none |
| 1440 px | 1423 | 1423 | none |

Three real defects were found and fixed during QA:

1. **Hero name wrapped into four lines at 1440** — the copy column was constrained by a `ch`-based `max-width` measured in body type. Column widened, display size reduced.
2. **The header overflowed at 1024** — nine navigation items plus the brand exceeded the shell between 901 and 1120 px. The menu-button breakpoint was moved to 1120 px; the CTA now ends at 1256 px inside a 1423 px viewport.
3. **The mobile hero overflowed horizontally at 390** — an uppercase eyebrow with wide tracking refused to shrink inside the grid column and widened it. `min-width: 0` added to grid children; eyebrow allowed to wrap.

## 4. Interaction

| Test | Method | Result |
|---|---|---|
| Publication search | Typed "alzheimer" into `#pubSearch` | 41 → **2** matches, count text updated |
| Publication year filter | Set year to 2021 with the query active | 0 matches (correct — the two hits are not 2021) |
| Publication reset | Clicked `#pubReset` | back to **10 of 41 shown** |
| Project filter | Clicked *Cybersecurity & AI Security* | 22 → **5** cards, label "5 projects in this domain", URL `?cat=security`, `aria-pressed` moved |
| Project filter reset | Clicked *All work* | 22 cards, label "22 projects across six domains" |
| Mobile navigation | Toggle `display: block` at 390/768/1024 | visible; menu CSS present |
| Back-to-top | Renders only after 700 px scroll | present |

## 5. Assets and console

| Check | Result |
|---|---|
| Console messages on the homepage | **none** (no errors, no warnings) |
| Network requests | all `200` / `304`; portrait, both logos, CSS, JS and fonts resolved |
| Fonts | Fraunces and Inter loaded from Google Fonts |
| Badge artwork | 23 files, 261 KB total, lazy-loaded, largest 13 KB |
| Portrait | WebP 49.6 KB preferred, JPEG 89.6 KB fallback |
| Institutional marks | Punjab crest 10 KB, PUCIT lockup 42.9 KB |

## 6. Accessibility

Implemented and checked by inspection:

- Skip link, single `h1`, `aria-current` on active navigation, `aria-label` on nav landmarks and the menu button.
- Descriptive alt text on every content image; decorative CSS artwork `aria-hidden`.
- Visible focus ring (`2px --electric`, 3 px offset) on all interactive elements.
- External links announce that they open in a new tab (`visually-hidden` suffix).
- **Contrast correction:** champagne gold measured ~2.3:1 on white, failing WCAG AA for small text. Every small gold label (year, timeline period, affiliation role, card eyebrow) now uses `--gold-ink` (`#85661F`, ~4.9:1); gold remains on navy (~7.4:1) and on rules and large numerals where contrast requirements differ.
- `prefers-reduced-motion` disables smooth scrolling, the hover lift and the scroll reveal.

**Not done:** no automated accessibility audit (axe/Lighthouse) was run, and no screen-reader pass was performed. See §8.

## 7. Visual review

Full-page renders were captured at 1440 px and inspected section by section for the homepage, About, Projects, Experience and the credentials page, plus the homepage at 390 px and 768 px.

Defects found visually and fixed:

| Defect | Fix |
|---|---|
| Homepage badge row rendered **empty** | `items` was not passed to the badge block on the home page |
| Credly band heading was white on ivory (invisible) | dark-section heading colours were leaking onto a light component |
| Certification intro printed `<strong>…</strong>` literally | the intro string was escaped; switched to an explicit `introHtml` field |
| Bad dates read as `2021-07-17` | formatted to `17 Jul 2021` |
| Category label wrapped to three lines beside the type pill | project header stacked instead of opposing |
| PUCIT mark was the Punjab crest at another size | replaced with PUCIT's real Faculty of Computing lockup, set on a navy plate because the artwork is white |
| Affiliate crest upscaled and soft | displayed at 66 px, near its native 67 px |
| About portrait sat in a void; its caption overlapped the image | column top-aligned, caption moved into normal flow above a real frame |

## 8. Not verified — stated plainly

1. **No Lighthouse / PageSpeed run.** Lighthouse is not installed in this environment and installing a Node audit toolchain into the project was out of scope for a no-dependency static build. The measured proxies above (total weight, per-asset sizes, lazy loading, zero render-blocking beyond one font stylesheet) are evidence, not an audit score.
2. **No automated accessibility audit.** No axe, pa11y or equivalent.
3. **No screen-reader test.** No NVDA/JAWS/VoiceOver pass.
4. **One engine only.** Chromium. Firefox and Safari were not exercised; `aspect-ratio`, `backdrop-filter`, `text-wrap: balance` and CSS `mask-image` all have good current support but were not confirmed there.
5. **No physical device.** 390 px was emulated by viewport width, not tested on a phone.
6. **Google Sites iframes not tested live** — the site has not been embedded in Sites, so iframe height and scrolling behaviour inside Sites remain unconfirmed.
7. **The PDF viewer** was not opened in Acrobat/Preview; the CV was verified at the byte and text-extraction level instead.
8. **Nothing is deployed.** Every URL check refers to the local server; the GitHub Pages URL still returns 404 because Pages is not enabled.
