# Content migration report

How the existing single-page portfolio became fifteen pages, what was reused unchanged, what was rewritten, and what was deliberately left out.

**Rule applied throughout: nothing was invented.** Every factual statement is traceable to the CV dated 19 January 2026 or to a verified public profile. Where the source is silent or inconsistent, the page says so.

---

## 1. Sources

| Source | Role | Used for |
| --- | --- | --- |
| `Nadeem CV DS-PU 19-01-2026.pdf` (parent folder, untouched) | Primary source of truth | Every appointment, degree, publication, course, committee role, certification, contact detail |
| `PROFILE_DATA.json` | Existing structured content | Identity, contact, links, statistics, pathways, biography, expertise, AI focus, collaboration, certifications, memberships, SEO strings |
| `PUBLICATIONS.json` | Existing structured content | 41 publication records |
| `PROJECTS.json` | Existing structured content | 22 projects, 10 funded projects, 2 international collaborations |
| `COURSES.json` | Existing structured content | 8 course groups (34 courses), teaching philosophy, institutions |
| `EXPERIENCE.json` | Existing structured content | 6 appointments, 19 leadership roles, 3 degrees, supervision record, research interests, awards note |
| PUCIT department page, PU faculty directory, GitHub `nadeem-majeedch`, Google Scholar `dNuFtb4AAAAJ` | Verification | Profile URLs, repository links, publication record |
| `CV_CONTENT_AUDIT.md`, `PROFESSIONAL_BRANDING.md`, `DESIGN_GUIDELINES.md`, `TECHNOLOGY_EXPERTISE.md`, `INDUSTRY_COLLABORATION.md`, `PROJECT_CATALOG.md` | Existing analysis | Tone, positioning rules, capability framing, design constraints |

**Not modified:** the CV, the parent JSON files, the parent single-page site (`index.html`, `script.js`, `styles.css`, `build.mjs`) and all ten existing documents. The new build reads the JSON; it does not overwrite it.

---

## 2. Where each single-page section went

| Original single-page section | New location | What changed |
| --- | --- | --- |
| Hero (`#home`) | Home | Kept as the hero; three CTAs retargeted to Technology, Projects and the CV |
| Pathways / three identities (`pathwayGrid`) | Home | Rewritten as three identity pillars with links to Academic, Technology and Industry |
| About (`#about`) | `about.html` + Home summary | Two of four paragraphs on Home; all four plus focus areas and vision on About |
| Education mini-block | `about.html` + `academic/education.html` | Three-row summary on About; full page with thesis and training |
| Expertise (`#expertise`) | `technology.html` (7 sections) + Home cards | Five JSON domains expanded into the seven requested domains; every capability item retained |
| AI / agentic (`#ai`) | `ai-innovation.html` | Six pillars, industry relevance, plus AI-security and applied-AI project groups |
| Projects (`#projects`) | `projects.html` | 22 cards retained; filtering moved to the page; featured subset on Home |
| Funded research table | `projects.html` + `research.html#funded` | Full table with amounts on Projects; project/role/period/funder on Research |
| International collaboration | `projects.html` + `research.html` | Same two records, presented as cards |
| Research (`#research`) | `research.html` | All 41 records, same search engine, plus type filtering, statistics and research direction |
| Collaboration (`#collaboration`) | `industry.html` + Home banner | Four areas, disclaimer promoted to a visible callout, plus training and engagement principles |
| Academic experience (`#academic`) | `academic/experience.html` + `academic/leadership.html` | Timeline on Experience; 19 committee roles on Leadership |
| Teaching (`#teaching`) | `academic/teaching.html` | 8 course groups and all 34 courses retained; philosophy and institutions added |
| Supervision (`#supervision`) | `academic/supervision.html` | PhD table, 29 MS themes, current supervision, undergraduate record, data-quality note |
| Credentials (`#credentials`) | `academic/certifications.html` | Professional, registration, training, Coursera and memberships; explicit awards note |
| Contact (`#contact`) | `contact.html` + footer | Full details, six profile cards, availability; footer carries the direct links |
| Anchor bar (embed mode) | Retired | Not needed: navigation is now real pages. `styles.css` is unchanged, so the class remains unused |

No original section was dropped. Nothing that existed on the single page fails to appear somewhere in the new structure.

---

## 3. What was reused unchanged

- **All five JSON files**, imported at build time — the number of records on the new pages equals the JSON counts exactly: 41 publications, 22 projects, 10 funded projects, 2 collaborations, 8 course groups, 6 appointments, 19 leadership roles, 3 degrees, 7 professional certifications, 2 registrations, 7 training programmes, 4 Coursera groups.
- **The design system**, byte-for-byte: `assets/styles.css` is a copy of `../styles.css`. Colours, type scale, spacing, buttons, cards, tables and breakpoints are the ones already approved.
- **Publication search engine** — same filter semantics (title, authors, venue, topic), same 10-per-page pagination, same "reset" behaviour.
- **Project filter chips**, categories and type labels.
- **Content-integrity language**, e.g. the collaboration disclaimer, the supervision data-quality note, the "no awards in the CV" note, the ORCID/ResearchGate explanation, the publications verification notes.

---

## 4. What was written new, and why

New prose exists only where a multi-page site needs connective tissue that a single scroll did not:

| New copy | Reason |
| --- | --- |
| Seven technology domain intros and evidence lines | The requested domain list is finer than the five JSON domains; each section needs a framing sentence and an evidence pointer |
| Academic hub narrative | A hub page needs a reason to exist beyond a list of links |
| Doctoral-work explanation on Education | The thesis title alone is not readable; the explanation paraphrases what the JSON already records |
| Teaching and supervision "how it works" sections | Answers the questions prospective students actually ask; no new facts, no new claims |
| Industry engagement principles | Keeps the page honest: defines how an engagement would be discussed without inventing any |
| Contact page availability framing | Reuses `contact.availability` from the JSON |

Every new sentence is either a restatement of a JSON fact, a description of an artefact that exists in the JSON (a repository, a course, a thesis theme), or an explicit statement about what is *not* claimed.

---

## 5. Open items carried forward (owner confirmation needed)

These are unchanged from `../CV_CONTENT_AUDIT.md` §6. The site is published-ready without them; each has a safe default in place.

| # | Item | Current behaviour | If confirmed |
| --- | --- | --- | --- |
| 1 | ORCID iD | `null`; not displayed anywhere | Add to `PROFILE_DATA.json → links.orcid`; appears on Contact automatically |
| 2 | ResearchGate profile | `null`; not displayed | Add `links.researchgate` |
| 3 | PhD / MS register wording | Transcribed from the CV; Education page notes the register takes precedence | Correct any wording in `EXPERIENCE.json` |
| 4 | Funded-project role and amount mapping | Two 2016 rows flagged in `PROJECTS.json → research_projects.note`, shown on Projects | Correct the rows; remove the flag |
| 5 | Publications 34–41 (missing authors/years) | Rendered with a visible "pending verification" note; sorted last | Complete the records in `PUBLICATIONS.json` |
| 6 | PMI membership status | Listed as "PMP credential holder" with the JSON's own caveat on the certifications page | Update `memberships[1]` |
| 7 | Awards | No awards section; the page explains why | Add to `EXPERIENCE.json → awards` |
| 8 | Title (CV "Associate Professor" vs GitHub "Professor") | CV wording used site-wide | Change `identity.title` |
| 9 | Portrait | Monogram placeholder, no broken image, no stock substitute | Add `assets/portrait.jpg`, set `PORTRAIT` |
| 10 | Contact policy (which channels to publish) | Email, office phone, mobile, address — as the single-page site already did | Remove any field from the page blocks in `content/main.mjs` |
| 11 | Mobile number publication | Published on Contact | Remove the `Mobile` row |
| 12 | Google Sites destination address | `BASE_URL` placeholder | Set it after the Publish dialog shows the real address |

---

## 6. Deliberate omissions

| Omitted | Why |
| --- | --- |
| Student names | Privacy. Themes only, as the original site already did. |
| A portrait photograph | None supplied. A stock or generated likeness of a real person is not an acceptable placeholder. |
| Awards | None recorded in the CV. An empty awards section implies a gap; an explanatory note is honest. |
| Client names, logos, engagement metrics | None exist in the source, and the brief forbids implying prior commercial engagements. |
| Publication citation counts, h-index | Not verified from Scholar during this build; adding them would be an unverified metric. |
| `og:image` | No real image to point at. A missing `og:image` is better than a 404. |
| Testimonials, "trusted by" walls | Fabrication. |
| A contact form | No backend exists; a form that silently fails is worse than an email link. |

---

## 7. Keeping the two artefacts in sync

The static site and the Google Sites pages share one source: `content/*.mjs` plus the parent JSON. The flow is:

```
parent JSON ──┐
content/*.mjs ┴─→ node build.mjs ─→ 15 HTML pages + 2 widgets
                                 └─→ GOOGLE_SITES_IMPLEMENTATION.md  ← paste from this into Sites
```

So the rule for future edits is: **change the JSON or the content module, rebuild, then re-paste the affected page section into Google Sites.** Never edit a generated `.html` file, and never edit `GOOGLE_SITES_IMPLEMENTATION.md` — both are overwritten.

What the build enforces so the two copies cannot silently diverge in structure: unique titles, one `h1` per page, meta description length, resolving internal links, complete sitemap coverage, complete Google Sites page naming.
