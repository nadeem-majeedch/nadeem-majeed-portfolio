# GOOGLE SITES FINAL CHECKLIST

**Prerequisite:** `GITHUB_PAGES_READY.md` steps 3.1 and 3.2 are done and the verification sweep passed. Google Sites embeds the widgets from the live GitHub Pages URLs, so the widgets must resolve *before* you insert them.

**Content source:** `GOOGLE_SITES_IMPLEMENTATION.md` — regenerated in this build, so its embed URLs already carry `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/`.

**Your Sites address:** the address in your Publish dialog. It is not known here and must not be guessed.

---

## 0. Prepare (5 minutes)

- [ ] Open <https://sites.google.com/new> and choose **Blank**.
- [ ] Name the site `Dr. Muhammad Nadeem Majeed` (this becomes the browser tab title on Home).
- [ ] Set the theme once: **Themes → Simple/Impression**, then **Customise → Fonts**: heading *Inter Tight*-like serif/sans as close as available; **Colours**: background `#F7F5F0`, primary `#0B1A2F`, accent `#B08D2E`. Apply to all pages.
- [ ] Keep `GOOGLE_SITES_IMPLEMENTATION.md` open in a second tab; it holds the exact text per page.

---

## 1. Main navigation pages

Create **nine** top-level pages, in this order. Use **Pages → + → New page** and choose "Put page at top level" each time.

| # | Page title | Suggest URL path |
|---|---|---|
| 1 | `Home` | *(home page — no path)* |
| 2 | `About` | `about` |
| 3 | `Technology & Expertise` | `technology` |
| 4 | `Projects` | `projects` |
| 5 | `AI & Innovation` | `ai-innovation` |
| 6 | `Academic Profile` | `academic` |
| 7 | `Research & Publications` | `research` |
| 8 | `Industry Collaboration` | `industry` |
| 9 | `Contact` | `contact` |

- [ ] After each page is created: **⋮ → Properties → Page URL → Custom path**, and enter the path above. One lowercase segment only, letters/numbers/hyphens.
- [ ] Do **not** set a path on Home.

---

## 2. Academic subpages

Six pages nested **under** `Academic Profile` (this produces `/academic/…` automatically).

- [ ] **Pages → Academic Profile → + → New page**, then drag the new page *onto* Academic Profile so it indents one level.

| # | Page title | Suggested custom path |
|---|---|---|
| 1 | `Education & Qualifications` | `education` |
| 2 | `Professional Experience` | `experience` |
| 3 | `Teaching & Courses` | `teaching` |
| 4 | `Student Supervision` | `supervision` |
| 5 | `Academic Leadership` | `leadership` |
| 6 | `Certifications & Achievements` | `certifications` |

- [ ] Verify the result: `Academic Profile` shows a disclosure arrow; each child sits indented beneath it.
- [ ] Maximum nesting is five levels — you are using two.

---

## 3. Page content

For each page, work from its section in `GOOGLE_SITES_IMPLEMENTATION.md`:

- [ ] Banner: **Insert → Images** for the banner image, or set a solid `#0B1A2F` section background. Title = the exact page title in the table above.
- [ ] Body: copy the **ready-to-copy text** section by section. Apply **Heading** to section headings and **Normal text** to paragraphs — do not paste a whole page as one block.
- [ ] Layout: use **Insert → Layouts** with the two-column block for pages whose section says "two columns" (Technology, Contact, Academic sub-pages).
- [ ] Lists: use bulleted lists for the bullet runs in the doc; do not retype them as prose.
- [ ] Tables: **Insert → Table** for the doc's table sections (publications summary, certifications, courses).
- [ ] Buttons: **Insert → Button** for each row of the doc's *Buttons on this page* table.
- [ ] Cross-links: for every internal link, use **Insert → Link → Pages in this site** — never paste an `https://…github.io/…` address for an internal page. Sites then keeps links correct if the address changes.

Page-by-page title/description/eyebrow text is in the doc; copy it verbatim so the Sites copy and the static site agree.

---

## 4. Projects widget

- [ ] Open the `Projects` page.
- [ ] **Insert → Embed → By URL**.
- [ ] Paste:
      `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/embed/projects.html`
- [ ] Insert, then drag the embed's bottom handle so the **whole** widget is visible: start at **1500 px** on desktop. The full grid is 22 cards across six domains.
- [ ] Resize the browser window narrower and confirm the grid reflows to two, then one column, and that the filter chips wrap instead of clipping.
- [ ] Do not set a fixed height that hides the footer of the widget — the iframe scrolls internally, and a clipped iframe looks broken.

## 5. Publications widget

- [ ] Open the `Research & Publications` page, below the intro text.
- [ ] **Insert → Embed → By URL** with:
      `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/embed/publications.html`
- [ ] Height: **1400 px desktop**; on a phone-width preview raise to **1600 px** (measured: the list is 3,406 px tall at 390 px wide, so expect internal scrolling on small screens — that is intended and works, the iframe just needs enough room for the toolbar plus a few records).
- [ ] Confirm the search box, the year select, the type select and the reset control are all reachable.

**If either iframe shows an empty frame or "refused to connect":** the widget URL is not live yet (Pages not published), the path is wrong, or the embed was pasted with a trailing space. Test the URL directly in a browser tab first.

---

## 6. External full-portfolio link

- [ ] On `Home`, add a button or text link: **"Open the full portfolio site"** → the GitHub Pages address, opening in a new tab.
- [ ] On `Academic Profile` and `Research & Publications`, add a quieter text link for readers who want the complete record.
- [ ] Use **Insert → Link → External link** for these — they leave Sites, so they must be absolute URLs.
- [ ] If you enable a custom domain later, update these links by hand; Sites does not rewrite external URLs.

---

## 7. Navigation configuration

- [ ] **Settings (⚙) → Navigation → Display: Top navigation** (or Side for a more academic feel — pick one and keep it).
- [ ] Untick anything you do not want in the top bar. Recommended top bar: `Home · About · Technology & Expertise · Projects · AI & Innovation · Academic Profile · Research & Publications · Contact`. Move `Industry Collaboration` into the footer.
- [ ] Academic subpages stay nested (§2); do **not** also add them to the top bar.
- [ ] Footer: **Insert → Footer** with three lines — name + role, university email, and the external portfolio link. Keep `Industry Collaboration` and `Certifications & Achievements` here.
- [ ] Check that no page is orphaned: every page must appear in nav, a footer, or a link from another page.

---

## 8. Preview desktop and mobile

- [ ] **Preview (eye icon) → Desktop**: every page loads, no section is empty, no heading is orphaned at the bottom of a page.
- [ ] **Preview → Mobile**: check the three highest-risk pages — `Research & Publications` (wide toolbar), `Projects` (chip row + 22 cards), `Contact` (long detail list). Confirm no horizontal scrolling and that buttons stay tappable.
- [ ] Check both iframes in the mobile preview: the widgets should scroll inside their frame, not push the page sideways.
- [ ] Proofread the Home page once against the doc: title, role line, and the three pathway headings.

---

## 9. Publish and verify the address

- [ ] **Publish** → choose the web address. If the dialog offers `sites.google.com/view/…`, you may set a cleaner one; if it offers a path under your domain, accept it.
- [ ] **Copy the published address from the Publish dialog.** Do not construct it — Sites appends the path itself, and a guessed address may belong to someone else.
- [ ] Open the published address in a private window (signed out) and confirm it loads publicly.
- [ ] Click through all nine top-level pages and all six academic subpages.
- [ ] Confirm both widgets render on the published address (not just in preview).
- [ ] Confirm the external portfolio link opens the GitHub Pages site.
- [ ] Record the final address in `CONTENT_MIGRATION_REPORT.md` §5 so it stops being an open item, and add it to the LinkedIn and Google Scholar profiles if you want the two sites to reinforce each other.

---

## 10. Final gate

Publish only when all of these are true:

- [ ] the GitHub Pages site is live and its Verification sweep passed,
- [ ] both widget URLs return 200 in a browser tab,
- [ ] no page in Sites carries a home address, mobile number or personal email (same rule as `PRIVACY_REVIEW.md`),
- [ ] the published address has been copied, not guessed,
- [ ] you have checked the site signed out.
