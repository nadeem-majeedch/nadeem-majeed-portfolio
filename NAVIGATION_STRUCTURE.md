# Navigation structure

Navigation exists in five layers. Each layer has one job, so the site never depends on a single menu to be usable.

---

## 1. Primary header navigation

Nine items, in this order, on every page:

```
Home · About · Technology · Projects · AI & Innovation · Academic · Research · Industry · [Contact]
```

- **Labels are deliberately short.** The page *titles* are long and searchable ("Technology & Expertise — AI, Machine Learning…"); the *nav labels* are not. "Technology" fits in a 1024 px header where "Technology & Expertise" does not.
- **Contact is styled as the call to action** — outlined, not filled, so it reads as the primary next step without shouting.
- **The brand block also links home**, with an accessible name of "Dr. Muhammad Nadeem Majeed — home". The Home item stays in the menu because a reader should not have to infer that a logo is clickable.
- **Current page** gets `aria-current="page"` plus an `is-active` class with a gold underline. The state is set at build time, not by JavaScript, so it is correct before scripts run and correct for crawlers.

Breakpoints:

| Width | Behaviour |
| --- | --- |
| ≥ 901 px | Horizontal menu, 26 px gaps (18 px below 1080 px) |
| ≤ 900 px | Menu collapses to a two-line toggle button (44 × 44 px), panel opens below the header |

The mobile panel:

- is a real `<button>` with `aria-expanded` and `aria-controls`;
- moves focus into view and closes on `Escape`, returning focus to the toggle;
- closes when any link inside is activated;
- scrolls internally (`max-height: calc(100vh - 76px)`) so a long menu never traps the page.

---

## 2. Academic sub-navigation

The six academic sub-pages plus the hub share a sticky second-level bar:

```
Academic Profile · Education & Qualifications · Professional Experience ·
Teaching & Courses · Student Supervision · Academic Leadership ·
Certifications & Achievements
```

- Sticky at `top: 76px` (the header height), so it stays reachable while reading a long page.
- Horizontally scrollable on narrow screens with hidden scrollbars — seven labels will never fit 390 px, and wrapping them to three rows would push the content off the first screen.
- The current sub-page is marked with `aria-current="page"` and a gold underline.
- The bar is generated from `ACADEMIC_NAV` in `content/site.mjs`, so adding a sub-page updates the bar, the footer, the hub card grid, and the Google Sites document in one edit.

---

## 3. In-page section navigation

Two pages carry anchors:

| Page | Anchors | Presentation |
| --- | --- | --- |
| Technology & Expertise | 7 domain sections | Sticky bar under the header |
| Research & Publications | `#funded` (funded projects) | Section heading link only |
| Projects | `#funded` | Section heading link only |

The Technology bar is a scroller, not a dropdown: with seven sibling sections, a persistent list is faster than a menu that has to be opened.

---

## 4. Breadcrumbs

Every page except Home shows:

```
Home / Academic Profile / Education
```

- The final crumb is plain text with `aria-current="page"`; earlier crumbs are links.
- Rendered as `<nav aria-label="Breadcrumb">`, and mirrored in JSON-LD as `BreadcrumbList` — the structured data and the visible trail are generated from the same `page.breadcrumb` array, so they cannot drift apart.
- Breadcrumbs are the only navigation element that appears *above* the page title, which keeps orientation ahead of content.

---

## 5. Footer sitemap

A four-column sitemap on every page:

| Column | Contents |
| --- | --- |
| Portfolio | Home, About, Technology, Projects, AI & Innovation |
| Academic | Academic Profile, Education, Experience, Teaching, Supervision |
| More | Leadership, Certifications, Research, Industry, Contact |
| Direct | Email, LinkedIn, GitHub, Google Scholar, CV download |

This is the completeness guarantee: **every page is one click from every other page** through the footer, even if the header menu is collapsed. It is also the crawler-friendly internal link graph — every page links to all fifteen.

Sub-pages also end with a **previous / next pager** (Education → Experience → Teaching → Supervision → Leadership → Certifications → Research), which gives the academic branch a reading order.

---

## 6. Mapping to Google Sites navigation

Google Sites builds its navigation from the page tree, so the mapping is direct:

```
Home
About
Technology & Expertise
Projects
AI & Innovation
Academic Profile
  ├── Education & Qualifications
  ├── Professional Experience
  ├── Teaching & Courses
  ├── Student Supervision
  ├── Academic Leadership
  └── Certifications & Achievements
Research & Publications
Industry Collaboration
Contact
```

Rules when building it:

1. Create the nine top-level pages first, in the order above. Google Sites orders navigation by the page list, not alphabetically.
2. Create the six academic pages **inside** Academic Profile so they nest. Sites will show them on hover/tap and in the sidebar.
3. Keep the label text exactly as listed. "Technology & Expertise" in Sites is fine because Sites handles its own overflow; the shortened "Technology" label exists only for the crowded custom header.
4. Do **not** add the embedded widgets as separate pages. They live inside Projects and Research, which keeps the nav at nine items and avoids orphan pages.
5. If a top-level item gets pushed into a "More" overflow on mobile, that is a Google Sites behaviour, not a bug: check the published mobile view and, if it happens, shorten the label in the page's navigation settings.

---

## 7. Accessibility contract

| Element | Guarantee |
| --- | --- |
| Skip link | First focusable element on every page, target `#main` |
| Landmarks | One `<header>`, one `<main id="main">`, one `<footer>`, `<nav aria-label="Primary">` |
| Headings | Exactly one `h1` per page (build-enforced); sections descend to `h2`, cards to `h3` |
| Focus | 2 px focus ring at 3 px offset on every interactive element; never removed |
| Toggle | `aria-expanded`, `aria-controls`, label swaps between "Open menu" and "Close menu" |
| Filters | `aria-pressed` on chips, `aria-live="polite"` on the result count, real `<button type="button">` |
| Search | `<label for>` on all three publication controls; `<input type="search">` |
| Current location | `aria-current="page"` on nav, sub-nav and breadcrumb |
| New tabs | Every external link has `target="_blank" rel="noopener noreferrer"` plus a visually hidden "(opens in a new tab)" |
| Motion | `prefers-reduced-motion` disables transitions and smooth scrolling |

---

## 8. Adding a page later

1. Add the page object to `content/main.mjs` (or `academic.mjs` for a sub-page) with `out`, `nav`, `title`, `description`, `breadcrumb`, `blocks`.
2. If it is a new top-level section, add it to `NAV` and `FOOTER_GROUPS` in `content/site.mjs`, and to `GS_NAMES` in `build.mjs`.
3. Run `node build.mjs`. The build fails if the title is duplicated, if the `h1` count is wrong, if a link dangles, or if the page is missing from the sitemap and from the Google Sites document.
