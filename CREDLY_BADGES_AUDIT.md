# Credly Badges — Audit and Data Provenance

Retrieved **27 November 2026** from the public profile
`https://www.credly.com/users/nadeemajeedch/badges/credly`.

---

## 1. How the data was obtained

The profile page is a JavaScript application, so its visible HTML contains no badge records. Credly exposes the same public data as JSON for that profile:

| | |
|---|---|
| Endpoint | `https://www.credly.com/users/nadeemajeedch/badges.json` |
| Response | `200`, `application/json`, 168,293 bytes |
| Records | **23 badges**, `total_count: 23`, single page |
| Auth | None — public data only; no account was accessed |

Each record supplied: badge title, issuer organisation, issue date, expiry date (often `null`), attestation description, skill list, badge artwork URL and the badge UUID.

**Individual verification links.** The profile JSON does not carry a per-badge public URL, but each badge has a UUID and Credly resolves `https://www.credly.com/badges/{uuid}/public`. One was fetched to confirm the pattern returns `200`; all 23 use the same construction. No link was guessed from a title.

## 2. The 23 badges

`Verified` means: public on the Credly profile, artwork from the issuer's own badge record, dates and skills read from that record.

| # | Badge | Issuer | Issued | Expires | Group |
|---|---|---|---|---|---|
| 1 | Project Management Professional (PMP)® | Project Management Institute | 17 Jul 2021 | 17 Jul 2030 | Professional certification |
| 2 | PRINCE2 Agile® Practitioner | PeopleCert | 20 Aug 2021 | 13 Mar 2026 | Professional certification |
| 3 | Professional Scrum Master™ I (PSM I) | Scrum.org | 11 Jul 2021 | — | Professional certification |
| 4 | ITIL 4® Foundation | PeopleCert | 24 Aug 2021 | 13 Mar 2026 | Professional certification |
| 5 | Google Advanced Data Analytics Professional Certificate (v.2) | Coursera | 11 Nov 2026 | — | Data & AI |
| 6 | Unsupervised Machine Learning | Coursera | 20 Aug 2026 | — | Data & AI |
| 7 | Practical Application of Gen AI for Project Managers | Project Management Institute | 27 Mar 2025 | — | Data & AI |
| 8 | Ethical Hacking with Kali Linux | Coursera | 20 Aug 2026 | — | Cybersecurity |
| 9 | Exploitation and Penetration Testing with Metasploit | Coursera | 20 Aug 2026 | — | Cybersecurity |
| 10 | Incident Response and Defense with OpenVAS | Coursera | 20 Aug 2026 | — | Cybersecurity |
| 11 | Python for Data Science and AI | Coursera | 10 Mar 2023 | — | Data & AI |
| 12 | Data Visualization with Python | Coursera | 16 Jun 2023 | — | Data & AI |
| 13 | Data Engineering Essentials | Coursera | 2 Feb 2023 | — | Data engineering |
| 14 | Python Project for Data Engineering | Coursera | 30 Mar 2023 | — | Data engineering |
| 15 | Databases and SQL for Data Science | Coursera | 13 Jul 2023 | — | Data engineering |
| 16 | Relational Databases (RDBMS) Essentials | Coursera | 9 Jul 2023 | — | Data engineering |
| 17 | Relational Database Administration Essentials | Coursera | 24 Jul 2023 | — | Data engineering |
| 18 | NoSQL Databases Essentials | Coursera | 27 Jul 2023 | — | Data engineering |
| 19 | Data Warehousing and BI Analytics Essentials | Coursera | 27 Jul 2023 | — | Data engineering |
| 20 | Big Data with Spark and Hadoop Essentials | Coursera | 2 Aug 2023 | — | Data engineering |
| 21 | Data Engineering and Machine Learning using Spark | Coursera | 7 Aug 2023 | — | Data engineering |
| 22 | ETL and Data Pipelines with Shell, Airflow and Kafka | Coursera | 25 Jul 2023 | — | Data engineering |
| 23 | Linux Commands & Shell Scripting Essentials V2 | Coursera | 17 Jul 2023 | — | Data engineering |

**75 distinct skills** are attested across the set, after excluding Coursera's internal `PWID-…` course codes, which are identifiers rather than skills.

## 3. Two badges are past their expiry date

`PRINCE2 Agile Practitioner` and `ITIL 4 Foundation` both record `expires 13 Mar 2026`, which is before the retrieval date. They remain public on the profile, so they are published — with the expiry date shown in amber rather than suppressed. Nothing was deleted, back-dated, or silently marked current. If the owner considers an expired credential inappropriate to display, removing those two entries from `content/credly.mjs` removes the cards and the counts update automatically.

## 4. Artwork handling

| | |
|---|---|
| Source host | `images.credly.com` — URLs taken verbatim from each badge record |
| Source format | PNG (a few JPEG), mostly square, up to ~400 px |
| Processing | Resized to 200 px on the long edge and re-encoded as WebP at quality 88 |
| Output | `assets/badges/<slug>.webp`, 23 files |
| Total weight | **261 KB** (largest single file 13 KB) |
| Substitution | None. No generic certification logo stands in for any badge. |

Re-encoding was the only change: the artwork itself — issuer marks, level ribbons, wording — is the issuer's, unaltered. Files are lazy-loaded, so the gallery costs nothing until it is scrolled into view.

## 5. Three kinds of credential are kept separate

The credentials page distinguishes them explicitly, because conflating them would overstate the record:

| Tier | Presentation | Count |
|---|---|---|
| **Verified digital badges** | Badge gallery, issuer artwork, per-badge verification link | 23 |
| **Professional certifications recorded in the CV** | Table with issuing body and year | 7 |
| **Institutional training and continuous development** | Tables and course lists, described as learning | 7 programmes + 4 course groups |

Certifications in the CV with **no** Credly badge — Lean Six Sigma Green Belt (CSSC), CCNA (2004), JNCIA (2008) — are shown in the CV table only, never presented as verified digital credentials. Coursera coursework is labelled *"listed as learning, not as certification"*, the wording the CV audit uses.

## 6. What still requires manual confirmation

1. **Sign-out check.** All 23 verification links follow a pattern confirmed on one badge. The owner should open two or three while signed out of Credly to confirm the public pages resolve from a clean session.
2. **Expired credentials.** Decide whether badges 2 and 4 should stay visible now that their validity has lapsed.
3. **Issuer labels.** Credly attributes *Practical Application of Gen AI for Project Managers* to the Project Management Institute; the site reproduces that attribution as recorded, not as a judgement about who delivered the training.
4. **New badges.** The profile is live and will change. Re-running the retrieval and regenerating `content/credly.mjs` is the update path; nothing else on the site needs editing.
