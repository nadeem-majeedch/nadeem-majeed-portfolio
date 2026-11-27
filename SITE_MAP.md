# Site map

Fifteen pages, three audiences, one content model. Paths are relative to the site root; with `BASE_URL` set they become `https://host/academic/education.html` and so on.

---

## 1. Complete page inventory

| # | Path | Page title (browser) | H1 | Primary audience | Purpose |
| --- | --- | --- | --- | --- | --- |
| 1 | `/index.html` | Engr. Dr. Muhammad Nadeem Majeed — Data Science, AI & Technology \| University of the Punjab | Engr. Dr. Muhammad Nadeem Majeed, PhD, PMP | All three | Executive summary and routing |
| 2 | `/about.html` | About Dr. Muhammad Nadeem Majeed — Data Science Professor and AI Researcher | A career spent making advanced computing teachable — and defensible | All three | The person behind the credentials |
| 3 | `/technology.html` | Technology & Expertise — AI, Machine Learning, Data Science, Software and AI Security | Domains, evidence and honest depth labels | Industry, researchers | Seven technical domains |
| 4 | `/projects.html` | Projects — AI, Data Science, Software Engineering and Educational Technology | Open, inspectable work — with its status stated | Industry, collaborators | 22 repositories, filterable |
| 5 | `/ai-innovation.html` | AI & Innovation — Generative AI, Agentic Systems and AI Security | Generative AI, agents, and the engineering that makes them trustworthy | Industry, researchers | Current AI work and its rationale |
| 6 | `/academic.html` | Academic Profile — Teaching, Supervision and Leadership \| Dr. Nadeem Majeed | Twenty-four years of teaching, supervision and academic service | Academics | Hub for the six academic sub-pages |
| 7 | `/academic/education.html` | Education & Qualifications — PhD Computer Engineering, UET Taxila | Education & qualifications | Academics | Degrees, thesis, training |
| 8 | `/academic/experience.html` | Professional Experience — 24 Years in Higher Education | Professional experience | Academics, recruiters | Six appointments |
| 9 | `/academic/teaching.html` | Teaching & Courses — Data Science, Artificial Intelligence and Software Engineering | Teaching & courses | Academics, students | Eight course groups |
| 10 | `/academic/supervision.html` | Student Supervision — PhD, MS and Undergraduate Research | Student supervision & mentorship | Prospective students | Themes, status, expectations |
| 11 | `/academic/leadership.html` | Academic Leadership — Committees, Boards and Programme Coordination | Academic leadership & governance | Academics, institutions | 19 governance roles |
| 12 | `/academic/certifications.html` | Certifications & Achievements — PMP, PRINCE2 Agile, PSM, CCNA and JNCIA | Certifications & professional development | Industry, institutions | Credentials and CPD |
| 13 | `/research.html` | Research & Publications — 41 Peer-Reviewed Contributions | Forty-one peer-reviewed contributions | Researchers | Searchable publication record |
| 14 | `/industry.html` | Industry Collaboration — AI Advisory, Technical Review and Professional Training | Where academic judgement is useful outside the university | Industry, collaborators | Capability, training, principles |
| 15 | `/contact.html` | Contact — Dr. Muhammad Nadeem Majeed, University of the Punjab | Let's discuss teaching, research or a technical problem | All three | Direct details and profiles |

Non-indexed support files:

| Path | Purpose | Indexing |
| --- | --- | --- |
| `/embed/projects.html` | Self-contained projects explorer for a Google Sites iframe | `noindex, follow` |
| `/embed/publications.html` | Self-contained publications explorer for a Google Sites iframe | `noindex, follow` |
| `/sitemap.xml` | All 15 indexable pages with priorities | — |
| `/robots.txt` | Allows all, disallows `/embed/`, points at the sitemap | — |

---

## 2. Depth and hierarchy

```
/                                Home
├── /about.html                  About
├── /technology.html             Technology & Expertise   (7 in-page sections)
├── /projects.html               Projects                 (?cat= deep links)
├── /ai-innovation.html          AI & Innovation
├── /academic.html               Academic Profile  ────────┐
│   ├── /academic/education.html                          │
│   ├── /academic/experience.html                          │  shared
│   ├── /academic/teaching.html                            │  sub-navigation
│   ├── /academic/supervision.html                         │  + sequential
│   ├── /academic/leadership.html                          │  pager
│   └── /academic/certifications.html ─────────────────────┘
├── /research.html               Research & Publications
├── /industry.html               Industry Collaboration
└── /contact.html                Contact
```

Maximum click depth is two. No page is reachable only from the footer.

---

## 3. Cross-links between pages

| From | To | Where |
| --- | --- | --- |
| Home | Academic, Technology, Industry | Three identity pillars |
| Home | About | "Read the full professional profile" |
| Home | Projects | Featured cards + "Browse all 22 projects" |
| Home | Research | Featured publications + "Search all 41 publications" |
| Home | Technology (7 anchors) | Core expertise cards |
| Home | Contact, Industry | Closing banner |
| About | Education, Experience, Research | Section links |
| Technology | Projects (filtered by domain) | One link per domain |
| Technology | AI & Innovation, Research | Closing banner |
| Projects | Research, AI & Innovation | Closing banner |
| AI & Innovation | Industry, Contact, Projects (filtered) | Banners and project groups |
| Academic hub | All six sub-pages | Card grid |
| Each academic sub-page | Next / previous sub-page, Academic hub | Pager + sub-navigation |
| Supervision | Contact | Prospective-student section |
| Research | Projects (funded), Supervision, Industry | Section links |
| Industry | Contact, LinkedIn | Banners |
| Contact | All verified profiles, CV | Cards |
| Every page | Every page | Footer sitemap (four groups) |

---

## 4. Deep links worth using

| URL | What it does |
| --- | --- |
| `/projects.html?cat=ai-ml` | Opens Projects with "AI & Machine Learning" preselected |
| `/projects.html?cat=security` | Cybersecurity & AI security |
| `/projects.html?cat=education` | Educational technology |
| `/projects.html?cat=tools` | Developer tools & automation |
| `/research.html?type=journal` | Opens Research filtered to journal articles |
| `/research.html?type=conference` | Conference publications |
| `/research.html?type=book_chapter` | Book chapters |
| `/technology.html#generative-ai` | Generative AI & LLMs section |
| `/technology.html#agentic-ai` | Agentic AI section |
| `/technology.html#cybersecurity` | Cybersecurity & AI security section |
| `/projects.html#funded` | Funded research table |
| `/research.html#funded` | Funded projects + international collaboration |

`?cat=` and `?type=` are read on load and written back to the address bar as the reader filters, so a filtered view can be copied and shared.

---

## 5. What sits where, and why

- **Home is short on purpose.** It carries the hero, three identity pillars, two biography paragraphs, three featured projects, three recent publications, five expertise domains and one call to action. Everything deeper is one click away.
- **Technology is a single page with seven anchored sections** rather than seven thin pages. Seven pages of three paragraphs each would compete with each other in search results and offer no additional evidence; the anchored version keeps the sub-navigation, the depth labels and the evidence in one scannable place. The requested domain names are all present as section headings and anchors.
- **Academic Profile is the only branch with sub-pages**, because its content is genuinely separable per audience interest (a dean wants leadership; a student wants supervision) and each sub-page has enough substance to justify a URL.
- **Projects and Research are the data pages.** They carry the filtering, the tables and the deep links, and they are the two pages worth embedding into Google Sites.
- **Industry Collaboration is separate from About** because the constraints are different: it must read as capability and invitation, not as a client list.
