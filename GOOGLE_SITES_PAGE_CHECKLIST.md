# Google Sites page checklist

A working checklist for building the Google Sites version of the portfolio. It lists all fifteen pages in their published hierarchy, with one box per acceptance step.

- Source of truth for copy, layouts and links: **`GOOGLE_SITES_IMPLEMENTATION.md`** — section numbers below match that document.
- Every page must be checked at **desktop width and in Google Sites' mobile preview** before publishing.
- Do not tick a box you have not looked at. A ticked box is a claim that someone opened that page and checked it.

---

## How to use this checklist

1. Complete **Part 0 — Global setup** once.
2. Work down **Part 1** page by page, in the numbered order. Each page takes roughly 10–25 minutes; the two widget pages take longer because of the embed.
3. Finish **Part 2 — Widgets**, then **Part 3 — Pre-publish gate**.
4. Keep this file open beside the editor. Do not mark a page complete while any of its five boxes is empty.

**The five boxes per page mean:**

| Box | What it certifies |
| --- | --- |
| Page created | The page exists in the Pages panel, with the exact name and the correct parent |
| Content inserted | Every section from the implementation document is pasted, in order, with no section skipped |
| Layout reviewed | The named Google Sites layout is used (columns/cards/table), the dark bands are correct, nothing is centred that should be left-aligned |
| Navigation checked | The page appears in navigation where expected, its own internal links work, and its URL path is set |
| Mobile preview checked | In the mobile preview: no horizontal scrolling, no clipped embeds, headings do not overlap, buttons are tappable |

---

## Part 0 — Global setup (do once)

- [ ] Site created at `sites.google.com/nadeemajeedch` (or the address you control), named **Dr. Muhammad Nadeem Majeed**
- [ ] Site description set in Settings → Search settings
- [ ] Theme colours set: background `#FFFFFF`, text `#16202E`, accent `#0E6F6C`, secondary accent `#A8863C`, dark sections `#0B1A2F`
- [ ] Fonts set: body Roboto (or Inter), headings Lato / Google Sans (or Inter Tight)
- [ ] Logo inserted (monogram or "MNM" mark) and favicon uploaded
- [ ] Navigation set to top/horizontal, showing all nine top-level pages
- [ ] *Contact* styled as a button in the navigation
- [ ] Site search enabled
- [ ] All fifteen pages created **before** any content is pasted (names and hierarchy only)

> Creating all pages first is what makes **Insert → Link → Pages in this site** usable on the first pass. If you skip this, you will have to revisit every page to add links.

---

## Part 1 — Pages

### 1. Home — homepage

- [ ] Page created — name `Home`, homepage, path `/`
- [ ] Content inserted — implementation doc §1: hero, three identities, profile, featured projects, featured research, expertise, closing banner
- [ ] Layout reviewed — hero is 2-column (text left, portrait/monogram right), statistics strip is 4 columns, closing banner is a dark `#0B1A2F` section
- [ ] Navigation checked — *Home* is the homepage; all nine top-level links work; CV button downloads the PDF
- [ ] Mobile preview checked — hero stacks text above image, statistics become a single column, no horizontal scroll

### 2. About — top level

- [ ] Page created — name `About`, path `/about`
- [ ] Content inserted — implementation doc §2 (all sections, in order)
- [ ] Layout reviewed — page header, then alternating white/`#F4F6F8` sections; sidebar layout where the document says 2-column
- [ ] Navigation checked — breadcrumb/back links resolve; links to Technology, Academic Profile and Contact work
- [ ] Mobile preview checked — no clipped text in sidebars, lists readable, buttons full width

### 3. Technology & Expertise — top level

- [ ] Page created — name `Technology & Expertise`, path `/technology`
- [ ] Content inserted — implementation doc §3, **including all seven anchored domain sections** (AI, Data Science, Software, Security, Emerging, plus the intro and how-to-read sections)
- [ ] Layout reviewed — each domain is its own section with a heading; capability lists use cards or bullets, not free text
- [ ] Navigation checked — every `technology.html#anchor` link from Home and Projects lands on the right section
- [ ] Mobile preview checked — long capability lists wrap, no clipped cards

### 4. Projects — top level

- [ ] Page created — name `Projects`, path `/projects`
- [ ] Content inserted — implementation doc §4 header copy, **plus the embedded Projects widget** (see Part 2) or the static fallback listing
- [ ] Layout reviewed — header text on white, embed full width, no sidebar competing with the widget
- [ ] Navigation checked — repository links open in a new tab; the widget's category filter updates the address (`?cat=`)
- [ ] Mobile preview checked — embed is usable or the fallback listing is visible; no fixed-height white gap

### 5. AI & Innovation — top level

- [ ] Page created — name `AI & Innovation`, path `/ai-innovation`
- [ ] Content inserted — implementation doc §5 (all sections)
- [ ] Layout reviewed — dark section used once, at the closing banner only; card grids are 2–3 columns
- [ ] Navigation checked — links to Technology, Projects and Industry Collaboration resolve
- [ ] Mobile preview checked — card grids stack, no orphaned headings

### 6. Academic Profile — top level (parent of six subpages)

- [ ] Page created — name `Academic Profile`, path `/academic`
- [ ] Content inserted — implementation doc §6 (overview, statistics, six academic cards)
- [ ] Layout reviewed — six cards in a 2- or 3-column grid; statistics strip above them
- [ ] Navigation checked — all six subpages appear under *Academic* in the navigation; each card links to its subpage
- [ ] Mobile preview checked — the Academic dropdown expands cleanly and all six items are reachable

### 7. Education & Qualifications — subpage of Academic Profile

- [ ] Page created — name `Education & Qualifications`, parent **Academic Profile**, path `/academic/education`
- [ ] Content inserted — implementation doc §7 (qualification list, fields, notes)
- [ ] Layout reviewed — two-column rows: year left, qualification right
- [ ] Navigation checked — appears in the Academic dropdown; sub-navigation row present at the top
- [ ] Mobile preview checked — rows stack to one column, no truncated institution names

### 8. Professional Experience — subpage of Academic Profile

- [ ] Page created — name `Professional Experience`, parent **Academic Profile**, path `/academic/experience`
- [ ] Content inserted — implementation doc §8 (**all six appointments**, most recent first)
- [ ] Layout reviewed — timeline rows: period left, role/organisation/bullets right
- [ ] Navigation checked — Academic dropdown and sub-navigation both list it; internal links resolve
- [ ] Mobile preview checked — long bullet lists indent correctly, dates stay attached to their entry

### 9. Teaching & Courses — subpage of Academic Profile

- [ ] Page created — name `Teaching & Courses`, parent **Academic Profile**, path `/academic/teaching`
- [ ] Content inserted — implementation doc §9 (**all eight course groups**, with course names, levels and topics)
- [ ] Layout reviewed — one card per course group, 2-column grid
- [ ] Navigation checked — Academic dropdown and sub-navigation; repository links open in a new tab
- [ ] Mobile preview checked — course cards stack, long topic strings wrap rather than overflow

### 10. Student Supervision — subpage of Academic Profile

- [ ] Page created — name `Student Supervision`, parent **Academic Profile**, path `/academic/supervision`
- [ ] Content inserted — implementation doc §10 (supervision areas, levels, counts as recorded)
- [ ] Layout reviewed — level-based sections (PhD / MPhil / MS / undergraduate) with lists, not paragraphs
- [ ] Navigation checked — Academic dropdown and sub-navigation; links to Research work
- [ ] Mobile preview checked — lists readable, no claim or number truncated

### 11. Academic Leadership — subpage of Academic Profile

- [ ] Page created — name `Academic Leadership`, parent **Academic Profile**, path `/academic/leadership`
- [ ] Content inserted — implementation doc §11 (committees, boards, programme coordination)
- [ ] Layout reviewed — grouped by role type, two columns where the document specifies
- [ ] Navigation checked — Academic dropdown and sub-navigation; links to Experience resolve
- [ ] Mobile preview checked — group headings stay with their lists

### 12. Certifications & Achievements — subpage of Academic Profile

- [ ] Page created — name `Certifications & Achievements`, parent **Academic Profile**, path `/academic/certifications`
- [ ] Content inserted — implementation doc §12 (**PMP, PRINCE2 Agile, PSM, Six Sigma, ITIL, CCNA, JNCIA** plus PEC registration and HEC supervisor status, exactly as recorded)
- [ ] Layout reviewed — one card or row per credential, with the issuing body and year where recorded
- [ ] Navigation checked — Academic dropdown and sub-navigation; no credential links to an unverified URL
- [ ] Mobile preview checked — credential names and numbers do not wrap mid-identifier

### 13. Research & Publications — top level

- [ ] Page created — name `Research & Publications`, path `/research`
- [ ] Content inserted — implementation doc §13 header and statistics, **plus the embedded Publications widget** (see Part 2) or the native tables
- [ ] Layout reviewed — header copy on white, embed full width; if using native tables, one table per publication type
- [ ] Navigation checked — the widget's type/year filters update the address (`?type=`, `?year=`); DOI links open publisher pages
- [ ] Mobile preview checked — the widget's search field and dropdowns are usable; result count visible

### 14. Industry Collaboration — top level

- [ ] Page created — name `Industry Collaboration`, path `/industry`
- [ ] Content inserted — implementation doc §14 (collaboration areas, engagement model, closing banner)
- [ ] Layout reviewed — 2- or 3-column areas of collaboration, dark closing banner
- [ ] Navigation checked — links to Contact, About and Technology resolve
- [ ] Mobile preview checked — banner buttons stack and remain tappable

### 15. Contact — top level

- [ ] Page created — name `Contact`, path `/contact`
- [ ] Content inserted — implementation doc §15 (email, office, mobile, affiliation, direct links)
- [ ] Layout reviewed — contact details in a clean two-column block; no contact form unless one is deliberately added
- [ ] Navigation checked — `mailto:` and `tel:` links work; LinkedIn, GitHub and Google Scholar open in a new tab; CV download works
- [ ] Mobile preview checked — tap targets for email/phone are large enough; no truncated address

---

## Part 2 — Widgets

Both widgets are pre-built single files. Hosting and URL retrieval are covered in **`WIDGET_HOSTING_GUIDE.md`**.

### Projects explorer (`embed/projects.html`)

- [ ] Widget file uploaded to the host and reachable over **HTTPS**
- [ ] URL opened in a browser and the 22 project cards are visible
- [ ] Embedded in Google Sites via Insert → Embed → By URL
- [ ] Height set (start at 1500 px) and no scrollbar appears inside the frame
- [ ] Category filter tested: selecting a category narrows the cards and updates `?cat=`
- [ ] Reset/All tested: all 22 cards return
- [ ] Mobile preview checked: filter bar usable, cards not clipped

### Publications explorer (`embed/publications.html`)

- [ ] Widget file uploaded and reachable over **HTTPS**
- [ ] URL opened in a browser and the record count reads **41**
- [ ] Embedded in Google Sites via Insert → Embed → By URL
- [ ] Height set (start at 1400 px desktop / 1600 px mobile)
- [ ] Search tested with a term that should match (e.g. `alzheimer`) and one that should not
- [ ] Type filter tested (journal / conference / book chapter) and year filter tested
- [ ] Reset tested: count returns to 41
- [ ] Mobile preview checked: search field full width, dropdowns not overlapping

---

## Part 3 — Pre-publish gate

Do not press **Publish** until every line here is true.

- [ ] All fifteen pages created, in the correct hierarchy, with paths set
- [ ] All five boxes ticked for all fifteen pages (75 checks)
- [ ] Both widgets embedded, or the native fallback content inserted and the embed deliberately dropped
- [ ] Navigation: every one of the nine top-level items and six academic subpages reachable in two clicks from Home
- [ ] No link points to `localhost`, `127.0.0.1` or `YOUR-DOMAIN.example`
- [ ] No page shows placeholder text such as "Lorem", "TBD" or "coming soon"
- [ ] Home page title, site name and favicon correct in the browser tab
- [ ] Mobile preview checked page by page — not only on Home
- [ ] Publishing permissions reviewed (who can view the published site)
- [ ] The published address recorded, then `BASE_URL` updated in `content/site.mjs` and the static build rebuilt if you are also publishing that copy
- [ ] `sitemap.xml` and `robots.txt` updated with the final address (static build only — Google Sites generates its own sitemap)
- [ ] A dated copy of `PUBLICATION_READINESS.md` updated to say the site is live
