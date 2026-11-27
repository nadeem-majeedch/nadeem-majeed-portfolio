# SEO plan

The goal is discoverability for a person, not for a topic: someone searching **"Muhammad Nadeem Majeed"**, **"data science professor Pakistan"**, **"AI professor Lahore"**, or **"generative AI course Pakistan university"** should find a page that answers the question.

---

## 1. The constraint that shapes everything

Google Sites pages are indexed as pages. **Content inside an iframe is not.** So:

| Page type | Indexable text | Consequence |
| --- | --- | --- |
| 13 native Sites pages | Yes — the full page text | All primary keyword work happens here |
| Projects (embed + native list) | The native list is indexable; the interactive grid is not | Keep the static project list on the page |
| Research (embed + native tables) | The native tables are indexable; the searchable widget is not | Keep the four publication tables on the page |

Everything below assumes this split. On the static mirror (GitHub Pages) every page is fully indexable, including both data pages.

---

## 2. Page-by-page metadata

Every page has a unique title, a unique meta description of 80–320 characters (build-enforced), and a canonical URL derived from `BASE_URL`. The canonical and Open Graph values are generated, so they cannot be forgotten.

| Page | Title | Primary intent | Target phrases |
| --- | --- | --- | --- |
| Home | Engr. Dr. Muhammad Nadeem Majeed — Data Science, AI & Technology \| University of the Punjab | Name search | Muhammad Nadeem Majeed, data science professor, University of the Punjab |
| About | About Dr. Muhammad Nadeem Majeed — Data Science Professor and AI Researcher | Due diligence | Nadeem Majeed biography, data science professor Pakistan |
| Technology & Expertise | Technology & Expertise — AI, Machine Learning, Data Science, Software and AI Security | Capability search | AI expertise, machine learning, data science, software engineering, AI security |
| Projects | Projects — AI, Data Science, Software Engineering and Educational Technology | Work search | AI projects GitHub, data science course repository, MLOps course |
| AI & Innovation | AI & Innovation — Generative AI, Agentic Systems and AI Security | Topical search | generative AI, agentic AI, AI security, RAG |
| Academic Profile | Academic Profile — Teaching, Supervision and Leadership \| Dr. Nadeem Majeed | Institutional search | HEC approved supervisor, PhD supervision Pakistan |
| Education | Education & Qualifications — PhD Computer Engineering, UET Taxila | Credential verification | PhD computer engineering UET Taxila, VANET handoff |
| Experience | Professional Experience — 24 Years in Higher Education | Credential verification | associate professor data science, PUCIT |
| Teaching | Teaching & Courses — Data Science, Artificial Intelligence and Software Engineering | Student search | data science courses Lahore, AI course Pakistan |
| Supervision | Student Supervision — PhD, MS and Undergraduate Research | Student search | MS thesis topics data science, PhD supervisor Lahore |
| Leadership | Academic Leadership — Committees, Boards and Programme Coordination | Institutional search | board of studies, programme coordinator data science |
| Certifications | Certifications & Achievements — PMP, PRINCE2 Agile, PSM, CCNA and JNCIA | Verification | PMP Pakistan academic, CCNA, PEC registered engineer |
| Research | Research & Publications — 41 Peer-Reviewed Contributions | Publication search | Nadeem Majeed publications, Alzheimer detection machine learning |
| Industry | Industry Collaboration — AI Advisory, Technical Review and Professional Training | Commercial intent | AI advisory Pakistan, corporate AI training, AI security assessment |
| Contact | Contact — Dr. Muhammad Nadeem Majeed, University of the Punjab | Navigational | Nadeem Majeed contact, PUCIT data science department |

Keyword sets are attached in the `<meta name="keywords">` tag (harmless, ignored by Google) and, more importantly, appear in the actual `h1`/`h2` text and first paragraphs.

---

## 3. URL strategy

| Rule | Applied |
| --- | --- |
| Descriptive, lowercase, hyphenated | `academic/certifications.html`, `ai-innovation.html` |
| Two levels maximum | `/academic/education.html` |
| No dates, no IDs | — |
| Stable deep links for filtered views | `?cat=ai-ml`, `?type=journal` |
| Anchors for long pages | `#generative-ai`, `#agentic-ai`, `#funded` |

On Google Sites the slugs are set in **Page properties → URL path**: `home`, `about`, `technology`, `projects`, `ai-innovation`, `academic`, `education`, `experience`, `teaching`, `supervision`, `leadership`, `certifications`, `research`, `industry`, `contact`.

---

## 4. Internal linking

- **Every page links to every other page** through the four-column footer sitemap. That is the crawl graph.
- Contextual links are specific and few: Technology → Projects filtered by domain; AI & Innovation → Industry; Research → Supervision.
- Academic sub-pages form a chain (Education → Experience → Teaching → Supervision → Leadership → Certifications → Research) with a previous/next pager, which gives Google a reading order and gives the reader one.
- Anchor text is the destination's subject, never "click here".
- External links are the verified profiles only (GitHub, LinkedIn, Google Scholar, PUCIT, PU directory) plus publisher DOIs. No link farms, no reciprocal links.

---

## 5. Structured data

Generated per page as JSON-LD:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "name": "...", "description": "...", "url": "...",
      "isPartOf": { "@type": "WebSite", "name": "...", "url": "..." },
      "about": { "@type": "Person", "name": "Muhammad Nadeem Majeed",
                 "jobTitle": "Associate Professor, Department of Data Science",
                 "affiliation": { "@type": "CollegeOrUniversity", "name": "University of the Punjab" },
                 "sameAs": ["LinkedIn", "GitHub", "Google Scholar"] },
      "inLanguage": "en" },
    { "@type": "BreadcrumbList", "itemListElement": [ ... ] }
  ]
}
```

The `Person` block is the entity signal that ties the fifteen pages, the LinkedIn profile, the GitHub account and the Scholar profile to one person. The `BreadcrumbList` is generated from the same array as the visible breadcrumb, so the two cannot disagree.

Google Sites has no JSON-LD field; the structured data applies to the static mirror. On Sites, the equivalent signals are the consistent page titles, the About page's first paragraph, and the LinkedIn/GitHub/Scholar links in the footer.

---

## 6. Crawl and indexing files

| File | Contents | Notes |
| --- | --- | --- |
| `sitemap.xml` | All 15 pages, `lastmod`, `changefreq`, `priority` 0.7–1.0 | Submit for the static mirror |
| `robots.txt` | `Allow: /`, `Disallow: /embed/`, sitemap reference | The widgets are `noindex` at page level too |
| Canonical tags | `BASE_URL` + path on every page | Set `BASE_URL` before publishing |
| `meta robots` | `index, follow` on pages, `noindex, follow` on widgets | Prevents duplicate-content dilution from the embeds |

Google Sites publishes its own sitemap for the Sites pages; you cannot submit a custom one there. What you *can* control on Sites is the page URL path, the page title, and the search-visibility checkbox in the Publish dialog (leave "request public search engines not to display my site" **off**).

---

## 7. Content strategy behind the keywords

The site does not chase generic head terms ("artificial intelligence"), which are unwinnable and irrelevant. It targets:

1. **Name queries.** Fifteen pages all containing the full name, the post-nominals and the institution, cross-linked, with `sameAs` to LinkedIn/GitHub/Scholar. This is the highest-value traffic and the easiest to win.
2. **Role + place queries.** "data science professor Lahore", "AI professor University of the Punjab" — answered by the Home, About and Academic pages.
3. **Specific research queries.** Thesis titles, the Alzheimer's work, VANET handoff, ML security course content. Long-tail, high-intent, and already present in the publication and supervision records.
4. **Teaching-resource queries.** The open course repositories rank on GitHub; the Teaching page explains them and links out, which reinforces the entity.
5. **Commercial-intent queries.** "AI advisory Pakistan", "corporate AI training" — answered by the Industry Collaboration page, written as capability rather than a client list.

**Content gaps deliberately left open** (they need facts the owner must supply): a named award, a current funded project update, a supervision completion table with verified dates, and any published client reference with permission. Writing around a gap is better than filling it with plausible text.

---

## 8. Performance and technical hygiene

- 13 HTML pages of 14–63 KB, two widgets at 84 KB and 106 KB, one 24 KB stylesheet, one 6 KB script. No framework, no polyfill, no icon font.
- No render-blocking JavaScript: both scripts are `defer` (or inline at the end of the body in the widgets).
- Images: one SVG monogram (under 1 KB), one favicon, and the CV PDF (743 KB) which is a download, not a render asset.
- Fonts: two Google Fonts families with `preconnect` and `display=swap`. Remove the two `<link>` tags for a zero-external-request build; the fallback stack is Segoe UI/system.
- Embeds are single files with inlined CSS and JS: no additional round trips inside the iframe.

---

## 9. Measuring it

1. **Google Search Console** — verify the static mirror (HTML file upload or DNS), submit `sitemap.xml`. For the Sites build, add the Sites address as a property; Sites reports its own indexing.
2. **Track four queries first:** the full name, `"Nadeem Majeed" PUCIT`, `"data science" professor Lahore`, and one research-phrase query such as `Alzheimer classification Nadeem Majeed`.
3. **Watch for the embed problem:** if the Research page is indexed but its publication titles are not, that confirms the iframe limitation and is the signal to keep the native tables on the page.
4. **Do not** add analytics without deciding on a privacy position; the site currently makes zero third-party requests beyond fonts, which is a feature worth keeping.

---

## 10. What not to do

- Do not repeat the keyword list in body text. The name appears naturally; density is not a lever.
- Do not create thin pages for every technology ("Agentic AI" as a 120-word page). Sections on one substantial page rank better and read better.
- Do not publish the same content at both the Sites address and the GitHub Pages address *without* a canonical. Either use the static mirror as the canonical technical copy (canonical pointing at itself, Sites as the destination) or accept that Sites is the destination and the mirror is a support artefact. `BASE_URL` decides which one the canonicals point at — set it deliberately.
- Do not claim citation counts, h-index or client counts without a verified source.
