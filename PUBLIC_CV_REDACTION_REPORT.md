# PUBLIC CV REDACTION REPORT

**Phase 5, task A — public CV preparation**
Prepared: 27 November 2026
Status: **prepared for review — not published, not committed, not linked from the site**

| | |
|---|---|
| Output file | `Nadeem_Majeed_Public_CV.pdf` |
| Location | `Portfolio/` (parent folder, **outside** the Git repository) |
| Pages | 18 (all 612 × 792 pt, portrait, unchanged) |
| Size | 880,283 bytes (859.6 KB) |
| SHA-256 | `37a19787d29c1c48318ed70e79cc96c50ed795119b35833cb343a4feffbcae50` |
| Built from | `Nadeem CV DS-PU 19-01-2026.pdf` |

The original CV was opened read-only and was never written to:

| | Original CV |
|---|---|
| Size | 743,189 bytes |
| SHA-256 before and after | `32ce71ff88fcac5ff586afc839ee990a0a7a2acea8e4ef3ef56341f5ebb857a6` (identical) |
| Modification time before and after | `2026-11-25T21:20:00` (identical) |

---

## 1. What was removed

Removal is real deletion from the PDF content stream (redaction annotations applied with
`PDF_REDACT_TEXT_REMOVE`), not a black box drawn over the text. The glyphs, their encoding and
the objects that carried them are gone from the saved file.

### Page 1 — contact block

| Removed item | Detail |
|---|---|
| Permanent residential address | the two lines beginning `Permanent Add:` — a household member's name, a house number, a named housing society, the road, city and country |
| Personal mobile number | the `Cell:` line and its Pakistani mobile number |
| Personal e-mail address | the personal Yahoo! address on the second e-mail line |
| The personal e-mail's hyperlink | its `mailto:` action |
| The two blue underline rules under the e-mail addresses | vector rectangles at y=310.1 and y=325.3 |

### Page 18 — References

| Removed item | Detail |
|---|---|
| Referee 1 (Prof. Dr. Adeel Akram) personal mobile | the `Cell No.` line closing his column |
| Referee 2 (Prof. Dr. Muhammad Kamran Malik) personal mobile | the `Cell No:` line closing his column |

> **Note on this report.** It records *what* was removed, not the values themselves. The exact
> strings exist only in the original CV, which is not in the repository, and in the original CV
> alone. A report that quoted them would publish precisely what the redaction removed.

**This last pair is a judgement call and is flagged for your approval.** The instruction was to
remove unnecessary personal information; these two numbers belong to *other people* and publishing
them on a public page is the kind of detail that cannot be taken back. Their institutional
e-mail addresses and the office telephone number were kept. If you want the referees' mobile
numbers restored, say so and I will rebuild with page 18 untouched.

## 2. What was kept

| Kept | Detail |
|---|---|
| Institutional address | Department of Data Science, Faculty of Computing and Information Technology, The University of Punjab, Samsani Road, Quaid-i-Azam Campus, Lahore, Punjab, Pakistan |
| Office telephone | `(+92) 42- 35292946/57 ext. 130` |
| Institutional e-mail | `nadeem.majeed@pucit.edu.pk`, still a live `mailto:` link |
| Professional registrations | HEC Approved Supervisor; PEC# COMP/21345 |
| Referees' professional details | names, titles, departments, institutions, institutional e-mails and office telephone |
| Qualifications, experience, publications, supervision, projects, awards, certifications | unchanged |
| Certification logos and page header | unchanged |

No other personal data of the kind usually removed (date of birth, national identity number,
marital status, nationality, religion, passport or domicile) appears anywhere in the CV, so there
was nothing more of that sort to take out. The CV contains no photograph.

## 3. How the layout was preserved

The removed block sat at the top of page 1 between the institution address and the "About Myself"
heading. Simply deleting four lines would have left holes, so:

* the institution address (3 lines) was **not touched** — it keeps Word's original glyphs;
* the two retained lines that followed (**Voice**, **E Mail**) were re-typeset in the same
  typefaces (Verdana 9.96 pt; Times New Roman Bold 12.96 / 12.0 / 9.96 pt), at the same x
  positions, moved up by 31.83 pt and 47.07 pt to close the gaps left behind;
* the e-mail underline was redrawn at the same 0.8 pt offset below the new baseline;
* every other element on the page is unchanged, so the header, the logo row and the body text
  start at exactly their original coordinates.

Page 18 needed no reflow: the two "Cell No." lines were the last line of each reference column.

## 4. Verification performed

### 4.1 Text layer

Every page was extracted with two independent engines (MuPDF via PyMuPDF, and Poppler
`pdftotext`) and compared against the original page by page.

* Non-empty lines removed, and nothing else: **exactly the 6 lines listed in §1**.
* Non-empty lines added: **none** (the two re-typeset lines reproduce their original text).
* Sensitive tokens searched in the whole document, case-insensitively: the housing-society
  name, the road name, the household member's name, the mobile number's digits, the personal
  e-mail's local part and domain, and both referees' mobile digits → **none present**. (The exact
  strings are deliberately not reproduced in this report; it is committed to the same public
  repository as the site.)
* Retained tokens still present: `nadeem.majeed@pucit.edu.pk`, `35292946`, `Samsani Road`,
  `PEC# COMP/21345`, `HEC Approved Supervisor`, `adeel.akram@uettaxila.edu.pk`,
  `chairman.dds@pucit.edu.pk`, `99212240` → **all present**.
* No doubled or overlapping text layer: the document title appears once in the extraction.
  (An earlier draft that used `show_pdf_page` to re-stamp the moved lines was rejected precisely
  because it left a clipped, still-extractable copy of the removed address in the file. That
  approach is not in the delivered PDF.)

### 4.2 Underlying data

* Saved with `garbage=4`, which drops every object the redaction orphaned, including the
  pre-redaction content stream.
* No embedded files (`/EmbeddedFiles` empty), no document JavaScript, no optional content groups.
* No annotations other than 35 link annotations (original: 37 — the Yahoo `mailto` is gone).
* Invisible or white text that could hide data: none added; the redaction pass removed text, it
  did not hide it.

### 4.3 Metadata

| Field | Before | After |
|---|---|---|
| Title | *(empty)* | `Curriculum Vitae - Engr. Dr. Muhammad Nadeem Majeed (public version)` |
| Author | Muhammad Nadeem Majeed | Muhammad Nadeem Majeed |
| Subject | *(empty)* | Curriculum Vitae: academic appointments, qualifications, publications and supervision |
| Keywords | *(empty)* | Data Science, Computer Engineering, University of the Punjab, publications, PhD supervision |
| Creator | Microsoft® Word 2019 | *(empty)* |
| Producer | Microsoft® Word 2019 | PyMuPDF |
| Creation date | 2026-01-19 16:19:34 +05:00 | unchanged |
| XMP packet | present (producer + creator) | **deleted** |

The metadata contains no address, phone number or personal e-mail — verified by dumping the
document information dictionary and confirming the XMP packet is empty.

### 4.4 Rendering

Every page was rendered from both files at 144 dpi and compared pixel by pixel:

| Page | Differing pixels | Where |
|---|---|---|
| 2 – 17 | **0 (identical)** | — |
| 1 | 13,829 | only in the contact block, (72,238)–(501,326) — the removed lines and the two lines that moved |
| 18 | 1,720 | only in the two "Cell No." rows, (78,337)–(437,345) |

Page 1 was then inspected visually at 3× and at page scale: the contact block reads
`Present Address` / `Voice` / `E Mail` with no duplicate lines, no leftover underlines, no
overlap with the Cisco badge or the certification logos, and no visible gaps.

## 5. Known cosmetic details

* The two re-typeset lines are drawn by a different producer than Word's originals. Their
  position, typeface, size and colour match the measurements taken from the original; at 144 dpi
  their anti-aliasing differs slightly from the untouched lines above them. At normal viewing and
  in print this is not visible.
* In `pdftotext -layout` output the "E Mail" label and the address it labels are separated onto
  two lines (Poppler's column detection). MuPDF reads them in the correct order and copy-paste of
  the address itself is clean.
* The characters of the two re-typeset lines first extracted as non-breaking spaces and a soft
  hyphen because of how the typefaces map those glyphs; the PDF's ToUnicode tables were corrected
  so the text copies out as ordinary ASCII.

## 6. What was not verified

* Rendering in Adobe Acrobat, macOS Preview, iOS/Android viewers, and print output — only MuPDF
  and Poppler were available here.
* Accessibility reading order and tagged-PDF structure: the original is an untagged Word export
  and the public copy was not retagged.
* Screen-reader behaviour.

## 7. Publication gate

The file is **not** in the repository, **not** in `docs/`, and **not** linked from any page.
The site's CV links stay switched off (`PUBLISH.cv = false` in `content/site.mjs`), so no page
points at a file that does not exist.

If you approve this CV for publication, the steps are:

```bash
cd multipage-portfolio
cp ../Nadeem_Majeed_Public_CV.pdf assets/Nadeem-Majeed-CV.pdf   # the path the site links to
# set PUBLISH.cv = true in content/site.mjs
node build.mjs && node package.mjs
git add -f assets/Nadeem-Majeed-CV.pdf && git add docs content/site.mjs
git commit -m "Publish the public CV and link it from the site"
```

`assets/Nadeem-Majeed-CV.pdf` is git-ignored on purpose, hence `git add -f`. Until that decision
is taken, nothing about the CV changes in the repository.

If you would rather change the wording that remains on page 1 (for example to label the
institution address simply "Address", now that there is no second address), say so and I will
rebuild.
