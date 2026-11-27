# Visual Redesign Report

**From** a functional academic static site → **to** an editorial portfolio that reads as credible to a dean and a CTO at the same time.

Scope: 15 pages and both embed widgets. Multi-page architecture, verified content and the structured JSON sources are unchanged.

---

## 1. What was wrong with the previous design

Named plainly, because the fixes follow from it:

1. **No focal point.** The homepage opened on a monogram placeholder, three full paragraphs and a stat strip. Nothing said *this is a person*.
2. **Generic institutional feel.** One sans-serif family, a white background with grey tints, hairline boxes everywhere. It read like a departmental intranet page.
3. **Flat hierarchy.** Section headings, card titles and body copy sat within one weight range, so a reader skimmed rather than read.
4. **No proof of credibility.** Certifications existed only as a text table; the 23 Credly badges — the single most verifiable asset on the site — were not shown at all.
5. **Uniform pages.** Every page used the same banner and the same rhythm, so 15 pages blurred into one.

## 2. The redesign in one line

A dark editorial hero carrying a real photograph, a serif display face against a quiet sans, one deliberate dark section per page, and — new — authentic institutional marks, a verified credential gallery and generated project artwork.

## 3. Page-by-page

### Home

| Section | Change |
|---|---|
| Hero | Two-column, navy gradient with electric/teal glows and a masked grid. Name set in Fraunces, surname in gold italic; the positioning line *Associate Professor \| Data Science \| Artificial Intelligence \| Technology Innovation* with gold separators. **The photograph** in a gold-hairline 4:5 frame with a caption. Five calls to action. |
| Professional introduction | New. Copy plus a definition list of position, faculty, teaching, research and delivery, with a "Current focus" aside ending in the vision statement. |
| Three identities | Academic leadership / technology & innovation / industry collaboration, as a numbered three-up on navy. |
| Featured expertise | Five domains as evidence-labelled cards plus a "how to read this" card. |
| Selected projects | Three featured repositories with category artwork. |
| Selected research | Three recent publications, scholarly typography. |
| Verified credentials | **New.** Eight badges from the Credly profile, with a link to the full gallery. |
| Academic affiliation | **New.** Punjab crest and PUCIT lockup with an explicit non-endorsement note. |
| Invitation | Navy CTA band. |

Removed from the homepage: the contact definition list and the newsletter-style clutter. Contact has its own page; the footer carries the links.

### About
Opens with the photograph beside the biography, then qualifications, career timeline, research interests and professional standing — which now also carries the two institutional marks.

### Certifications & credentials — rebuilt
Was one table plus three cards. Now: **23 verified badges** in a responsive gallery (issuer artwork, issuer, issue and expiry dates, attested skills, per-badge verification link), then CV-recorded certifications, statutory registration, institutional training, and Coursera coursework labelled as learning. The three tiers are visually distinct so a course is never mistaken for a certification.

### Projects
Twenty-two cards, each with a generated category panel, category label, artefact-type pill, summary, technology chips, status and repository link. Filter chips retained and verified working.

### Research & publications
Unchanged in structure (a list is the right form for scholarship) but restyled: serif titles, year rail, italic venue, DOI in mono, and the search/year/type filters verified working.

### Academic pages (7)
One banner system, one sub-navigation, one component set. The affiliation block appears on the overview, education and experience pages where it supports a specific claim.

### Technology, AI & Innovation, Industry, Contact
Typography, banners and components updated; the AI page gained a dark banner to mark it as the forward-looking section. Copy unchanged.

### Widgets (2)
Both inherit the new tokens and typography; the publications widget keeps its own compact scale.

## 4. Deliberate restraint

- One photograph, used twice.
- Two institutional marks, used only where an affiliation is being stated.
- Three gradients, each with a job.
- No decorative animation beyond a hover lift and a scroll reveal.
- No stock imagery anywhere; the project panels are generated from the category alone, so nothing pretends to be a screenshot of software that does not exist.

## 5. One deviation from the brief, stated openly

The brief lists seven project categories, including *Generative AI & Agentic Systems* as its own category. `PROJECTS.json` defines **six**: AI & ML, Data Science & Analytics, Software Engineering, Cybersecurity & AI Security, Educational Technology, Developer Tools & Automation.

Generative-AI and agentic work exists — *Applied AI Engineering (AITopics)*, *Agent Security Labs*, *MLOps* — but the source data classifies it inside **AI & Machine Learning**. Inventing a seventh category would have meant reclassifying records by my own judgement, which the same brief forbids.

So: six category filters, matching the data, and the generative/agentic work is discoverable through the AI & ML filter and through the AI & Innovation page. If a seventh category is wanted, the correct fix is to add it to `PROJECTS.json` and reassign projects there — a content decision, not a rendering one.

## 6. Files touched

| File | Change |
|---|---|
| `assets/styles.css` | Rewritten — tokens, type, header, footer, hero, buttons, portrait, stats, utilities |
| `assets/multipage.css` | Rewritten — all page components, badge gallery, affiliation, project artwork |
| `lib/blocks.mjs` | New blocks: `badges`, `affiliation`, `aboutMedia`; premium `homeHero`; project artwork; dark page banners; readable dates |
| `content/site.mjs` | `PORTRAIT`, `LOGOS`, `PUBLISH.cv`, Credly profile |
| `content/credly.mjs` | **New** — 23 verified badges |
| `content/main.mjs` | Home rebuilt; About gets the portrait and marks |
| `content/academic.mjs` | Credentials page rebuilt; affiliation on three pages |
| `build.mjs` | Fonts, Open Graph image, `sameAs`, footer affiliation strip |
| `package.mjs` | Publishes the whole `assets/` tree recursively |
| `assets/portrait.*`, `assets/logos/*`, `assets/badges/*` | **New** authentic assets |

`PROFILE_DATA.json`, `PUBLICATIONS.json`, `PROJECTS.json`, `COURSES.json`, `EXPERIENCE.json` — **not modified**.
