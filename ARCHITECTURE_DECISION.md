# Architecture decision

**Decision: build the site natively in Google Sites as the published destination, and embed two self-contained HTML widgets — the projects explorer and the publications explorer — for the two pages that need search and filtering.**

The complete fifteen-page static site in this folder is the canonical implementation and the reference copy. It is deployable to GitHub Pages, and it is what the widgets and the Google Sites copy are generated from.

---

## 1. What Google Sites actually is

Before comparing options, the constraint that decides everything:

**Google Sites is a site builder, not a web host.** Its pages are records in Google's own content model — layouts, text boxes, tables, buttons, image placeholders. There is no upload step, no document root, no `.html` file you can place and have served as a native page. HTML reaches a Sites page by exactly two routes:

| Route | What it does | Limits |
| --- | --- | --- |
| **Insert → Embed → Embed code** | Sandboxes your snippet in an iframe | Intended for small snippets; no build step, no external assets except by absolute URL |
| **Insert → Embed → By URL** | Frames a URL you already host | That URL must be publicly reachable; the iframe gets a fixed height |

Consequences that shape the whole plan:

1. **You cannot "upload the website to Google Sites".** Publishing the static site as native Sites pages means rebuilding each page with Sites' own blocks — that is what `GOOGLE_SITES_IMPLEMENTATION.md` is for.
2. **An iframe has a fixed height set in the editor.** The embedded document cannot resize its parent: cross-origin access to `window.parent` is blocked, and Google Sites offers no `postMessage` height protocol. Anything taller than the set height gets an inner scrollbar; anything shorter leaves dead space.
3. **Iframe content is not part of the host page's indexed text.** A Google-crawled Sites page sees an embed as an iframe, not as 41 publication records. The framed URL can be indexed separately, but not as content of *that* page.
4. **No custom CSS or JavaScript on native pages.** Theme colours and a font picker are available; the exact typography, hairline grid and spacing of the static design are approximated, not reproduced.

That last point is not a reason to abandon Sites — it is a reason to use Sites for what it is good at (structured, editable, mobile-safe pages with real navigation and real indexing) and HTML for the two places where it is not enough.

---

## 2. Option A — native Google Sites pages

**What it is:** nine top-level pages plus six academic sub-pages, built entirely from Sites layouts, text, tables, cards and buttons. Two pages additionally contain an embedded widget.

**Strengths**

| Strength | Why it matters here |
| --- | --- |
| Real Google navigation, including nested pages | Nine top-level items plus six nested academic pages is exactly the requested structure; Sites handles the mobile menu, overflow and current-page state for you |
| Content is indexed as page text | The publication and project *tables* can still be native text on a fallback, and every other page is fully crawlable |
| Responsive by construction | Layouts stack on mobile without any custom breakpoint work |
| Editable without code | Copy edits, a new committee role or a fixed date can be changed by the owner in the browser |
| Search Console integration | Sites publishes its own sitemap; the property is already Google-owned |
| No hosting, certificates or deployment | Publishing is one button; the URL is managed by Google |

**Weaknesses**

| Weakness | Mitigation |
| --- | --- |
| No publication search or project filtering | The two embedded widgets (below) |
| Typography cannot match the static design exactly | Use the theme palette and Layout blocks; treat the static site as the design reference, Sites as the publication vehicle |
| Two copies of the content exist (Sites + repo) | `GOOGLE_SITES_IMPLEMENTATION.md` is generated from the same content model, so the insertion copy is always the site copy; changes go to `content/*.mjs`, then rebuild, then re-paste the affected section |
| Tall pages require manual insertion work | 15 pages, copy generated page by page, in navigation order |
| Deep-link filtering (`?cat=`) is not native | The widget carries its own chips; the square-bracket deep links are a static-site feature |

---

## 3. Option B — fully custom multi-page site, embedded into Google Sites

**What it is:** publish the fifteen static pages on GitHub Pages, then either (a) frame the whole site in one iframe on a single Sites page, or (b) frame each page in its own iframe on fifteen Sites pages.

**Strengths:** pixel-exact design; one content model; full control of SEO and performance *at the static origin*.

**Weaknesses, in order of severity**

1. **Fixed-height iframes break the reading experience.** A 6,000 px research page in a 1,200 px iframe is a page inside a page with two scrollbars. Scrolling with a trackpad or on a phone constantly crosses the boundary between the outer page and the inner document.
2. **Mobile is worst exactly where it matters.** Google Sites renders embeds in a fixed-height block on mobile; the iframe becomes a small scrollable window. That is acceptable for a filterable list. It is not acceptable for the About page.
3. **Google Sites adds nothing.** With option B the Sites page is a frame around a website: no indexed page text, no benefit from Sites' navigation, and an extra layer between the reader and the content.
4. **Double navigation.** The static header would sit inside the frame while the Sites header sits outside it — two menus, one of them useless.
5. **Fifteen embeds to maintain.** Every height changes when content changes; a longer publication list silently clips.

Option B is a reasonable choice for a site that *already* lives elsewhere and wants a Google-hosted front door. It is a poor choice for a site whose actual pages are being authored now.

---

## 4. Option C (considered, rejected as the primary): static site first, Sites later

Host on GitHub Pages, buy/point a domain, and treat Google Sites as an optional mirror. This gives the best technical result — exact design, one source of truth, clean SEO, real deep links — but it does not publish at the address the owner has chosen, and it introduces hosting and domain decisions that were not requested. It is therefore documented as the **fallback and the mirror**, not the plan.

---

## 5. Comparison

| Criterion | A: native Sites | B: all-iframe | Chosen hybrid |
| --- | --- | --- | --- |
| Published at the Sites address | Yes | Yes | Yes |
| Exact design fidelity | Approximate | Exact | Exact on 2 pages, close on 13 |
| Indexed page text | Yes | No | Yes for 13 pages |
| Mobile reading experience | Good | Poor | Good |
| Publication search / project filtering | No | Yes | Yes |
| Editing without a developer | Yes | No | Yes for 13 pages |
| Number of iframes to manage | 0 | 1 or 15 | 2 |
| Deep-linkable filtered views | No | Yes | Yes (inside the widget) |

---

## 6. The chosen architecture

```
                       Google Sites  (published destination)
                       ─────────────────────────────────────
 Home ─ About ─ Technology & Expertise ─ Projects ─ AI & Innovation
                                            │
 Academic Profile ─┬─ Education            │  Embed → By URL
                   ├─ Experience           ▼
                   ├─ Teaching        /embed/projects.html      ──┐
                   ├─ Supervision     /embed/publications.html  ──┤
                   ├─ Leadership                                  │
                   └─ Certifications                              │
 Research & Publications ─────────────────────────────────────────┘
 Industry Collaboration
 Contact

                       GitHub Pages (or any static host)
                       ─────────────────────────────────
 The 15 generated pages + assets + the 2 self-contained widgets
 = the canonical copy, the design reference, and the embed target
```

**Why the widgets are separate files, not the full pages.** `embed/projects.html` and `embed/publications.html` are generated with the stylesheet and the behaviour script inlined: no external CSS, no external script, no font dependency. Each is a single file of 84 KB and 106 KB respectively — small enough to load instantly inside an iframe, large enough that the *Embed code* box is the wrong tool for them (that box is for snippets). They are hosted, and inserted with **Embed → By URL**.

**Why only two pages get an embed.** Search and filtering are the only two capabilities Google Sites genuinely cannot express. Everything else — biography, domains, courses, supervision, leadership, credentials, collaboration, contact — is static text that Sites renders better, indexably, and responsively.

**Why the static site is still built in full.** It is the only place where the design exists exactly; it is the fallback if an embed fails; it is the source of the widget files; and it is the artefact that makes future migration to a custom domain trivial. It is not a duplicate that costs maintenance, because both outputs come from one content model.

---

## 7. Known limitations, accepted

| Limitation | Impact | What is done about it |
| --- | --- | --- |
| Embed height is fixed | A very short or very tall viewport shows a scrollbar inside the iframe | Generous heights documented per widget (1,500 px projects / 1,400 px publications); the widgets use compact typography |
| Two copies of content after publication | An edit to the JSON does not update the Sites page | The insertion document is generated; the build validates content; publishing is a deliberate act |
| Sites cannot reproduce the design system exactly | Slight typographic difference between the static site and Sites | Theme palette mapped explicitly (`#0B1A2F`, `#16202E`, `#0E6F6C`, `#A8863C`); layouts mirror the static grid |
| Embedded content is not indexed with the page | The 41 records are not page text | The native table rows for all 41 publications are included in the implementation document as a fallback; the Scholar profile and CV PDF cover the long tail |
| Google Sites address is assigned at publish time | The exact published URL may differ from the intended one | `GOOGLE_SITES_PUBLICATION_GUIDE.md` §2 explains how to read the address Google assigns and how to set the path |
| No custom CSS on Sites | The design cannot be tuned in-place | The static site remains the design of record; Sites uses the closest theme settings |

---

## 8. Recommendation, stated plainly

**Build the fifteen pages natively in Google Sites. Embed the two generated widgets on Projects and Research. Host the static build on GitHub Pages so the widgets have a URL — and keep it as the canonical copy.**

If the owner later wants one exact, fully controlled site instead of two artefacts, the static build is already complete: point a domain at it and the Sites pages become redundant, not lost.
