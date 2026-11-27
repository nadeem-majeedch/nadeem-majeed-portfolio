# PRIVACY REVIEW

**Scope:** every file that would be published by `docs/` — 15 pages, 2 widgets, 5 assets, `sitemap.xml`, `robots.txt`.
**Date:** 27 November 2026
**Rule applied:** do not publish personal information that the portfolio does not need.

---

## 1. Summary

| Severity | Found | Status |
|---|---|---|
| High | CV PDF contains a permanent home address + mobile number | **Removed from the build** |
| Medium | Mobile number on the contact page | **Removed from the build** |
| Low | Personal Yahoo address on the contact page | **Removed from the build** |
| Low | Personal address on the CV's first page | Follows the CV decision |
| Info | Professional identifiers (PEC number) | Kept — public professional record |
| None | Secrets, credentials, API keys, tokens | None present |
| None | Local filesystem paths, localhost URLs | None in `docs/` |
| None | Development logs, temp files, build inputs | Not in the package |

---

## 2. The CV PDF — the one material risk

`assets/Nadeem-Majeed-CV.pdf` (743 KB, 19 January 2026) is **not** in the deployment package.

Text extraction of the first page shows it carries, in addition to the professional record:

- a **permanent home address** (house number, housing society and street), and
- a **mobile number**.

(Phase 5 produced a redacted public copy, `Nadeem_Majeed_Public_CV.pdf`, which removes both; see
`PUBLIC_CV_REDACTION_REPORT.md`. This review keeps no copy of the values themselves — it is
committed to the same public repository as the site.)

A PDF at a public URL is:

- **permanently indexable** — search engines cache and mirror it even after removal,
- **unrevocable in practice** — copies persist in caches and archives,
- **disproportionate** — nothing in a portfolio needs a home address.

Removing the file alone would have left seven "Download CV" links pointing at a 404. Instead every CV link is now generated conditionally, so the built site contains **zero** references to the PDF and no broken link.

**Current state:** withheld. `node build.mjs && node package.mjs` reports `CV PDF: withheld`.

### If you approve publishing the CV

Two options:

1. **Publish as-is** — set `PUBLISH.cv = true`, rebuild, and `git add -f assets/Nadeem-Majeed-CV.pdf` (it is gitignored to prevent an accident). Accepts that the home address and mobile become public.
2. **Publish a redacted CV** — produce a portfolio CV without the "Permanent Add" line and the cell number, save it as `assets/Nadeem-Majeed-CV.pdf`, then set `PUBLISH.cv = true` and rebuild. This is the recommended option. The original CV is not modified.

I did not redact the PDF: editing your CV is outside what you authorised, and only you can confirm what should be replaced.

---

## 3. Contact page — mobile and personal email

| Field | Before | Now |
|---|---|---|
| University email | published | **published** (primary contact) |
| Office telephone | published | **published** |
| Department / Institution | published | **published** |
| Department postal address | published | **published** — a workplace, not a residence |
| Mobile number | published | **withheld** |
| Alternate (personal) email | published | **withheld** |

A mobile number on an indexed public page is a durable nuisance: it attracts scraping and unsolicited contact, and it follows the page for years. The office line reaches the same person through the department. The personal address is redundant while the university address works.

Both are single flags in `content/site.mjs` if you prefer them published.

---

## 4. Data files — checked, and none are published

The build reads five JSON files from the **parent** folder (`Portfolio/`, outside this repository):

`PROFILE_DATA.json`, `PUBLICATIONS.json`, `PROJECTS.json`, `COURSES.json`, `EXPERIENCE.json`

| Check | Result |
|---|---|
| Are they copied into `docs/`? | **No.** Not in the package, not in the repository. |
| Do they contain private data? | `PROFILE_DATA.json` does: mobile, personal email, home-adjacent fields. That is exactly why they stay out. |
| Do they contain secrets? | No API keys, passwords, tokens or connection strings. |

The deployed site is self-contained HTML; it needs no runtime access to the JSON.

Also excluded from the repository/package: the original single-page site at the parent level (`index.html`, `script.js`, `styles.css`, `build.mjs`), the original CV file `Nadeem CV DS-PU 19-01-2026.pdf`, and the parent `.freebuff/` folder.

---

## 5. Sweep results for `docs/`

| Pattern searched | Hits |
|---|---|
| `YOUR-DOMAIN.example` | 0 |
| `localhost` / `127.0.0.1` | 0 |
| `file://` | 0 |
| `C:\Users` / `/Users/` | 0 |
| `api_key`, `secret`, `password`, `token`, `BEGIN … PRIVATE KEY` | 0 (the word "secrets" appears only as prose in a security-skills sentence) |
| Mobile number (`+92 333 …`) | 0 |
| Personal email (`yahoo.com`) | 0 |
| CV filename | 0 |
| Emails present | `nadeem.majeed@pucit.edu.pk` only |
| `tel:` links | 0 |
| `mailto:` links | university address only |

---

## 6. Information deliberately published

| Item | Why it is acceptable |
|---|---|
| University email | Institutional contact; already published by the university. |
| Office telephone + department address | Workplace details, already in a public faculty directory. |
| PEC registration number `COMP/21345` | A professional licence number, published to be verified. |
| LinkedIn, GitHub, Google Scholar | Public profiles the owner links to. |
| Employment history, publications, courses, supervision | The purpose of the site. |
| Third-party names in publications and collaborations | Bibliographic record; co-authors are public. |

---

## 7. Residual risks you should know about

1. **Student names.** Supervision pages describe research themes. If any live student is named, they should consent; nothing was removed because the pages describe themes rather than people, but confirm this is intended.
2. **Publication metadata.** Publisher pages linked by DOI may show author contact details — outside this site's control.
3. **Email harvesting.** A public `mailto:` on the contact page will be scraped. Acceptable for a university address; do not add the personal one back.
4. **The repository itself.** If the repository is public, the **source** is readable — `content/*.mjs` and the reports. No private data was found in those files. Keep the JSON inputs and the CV out of the repository (`.gitignore` enforces the CV).
5. **Google Sites copies.** Any text you paste into Sites is published there independently of this site; apply the same rules there.

---

## 8. Verdict

The deployment package contains **no home address, no mobile number, no personal email, and no secrets**. The CV that contains a home address is excluded by build configuration, and every reference to it is omitted rather than broken.

Publishing the package as built is privacy-safe. Publishing the CV requires your explicit decision.
