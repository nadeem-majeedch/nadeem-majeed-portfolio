# Google Sites publication guide

The exact procedure to publish this portfolio at the intended Google Sites address. Nothing here has been executed: no Google account was accessed and nothing was published.

Read `ARCHITECTURE_DECISION.md` first if you want the reasoning. This document is only the procedure.

---

## 1. Before you start

You need:

1. The Google account that owns the Sites destination.
2. This folder (`multipage-portfolio/`) and the ability to run `node build.mjs` once.
3. A place to host two files — `embed/projects.html` and `embed/publications.html` — so Google Sites can frame them by URL. **A GitHub account is the cheapest option**, but any static host works (GitHub Pages, Cloudflare Pages, Netlify, an institutional web directory). Section 3 covers GitHub Pages in full; §3.4 covers alternatives.
4. About 90–150 minutes for the first publication, most of it pasting page content.

### About the intended address

The destination given is:

```
https://sites.google.com/nadeemajeedch
```

Google Sites assigns the full address **at publish time**, and it is not always the bare domain root. Depending on the account type you will normally get one of:

- `https://sites.google.com/nadeemajeedch/<site-path>` (Workspace domain)
- `https://sites.google.com/view/<site-path>` (consumer account)

So treat `sites.google.com/nadeemajeedch` as the **base**, and expect the site path to be appended. The Publish dialog shows the final address before you confirm — copy it, and use it as `BASE_URL` in §2 if it differs from what you expected.

If the bare address does not resolve to a site after publishing, that is a Google naming behaviour, not a fault in this build; the published site is still reachable at the address the dialog shows.

---

## 2. Step 1 — set the real URL and rebuild

1. Open `content/site.mjs`.
2. Set `BASE_URL` to the address from the Publish dialog, including the trailing slash:

   ```js
   export const BASE_URL = 'https://sites.google.com/nadeemajeedch/';
   ```

   This value feeds canonical tags, Open Graph URLs, `sitemap.xml`, `robots.txt` and the embed URLs printed in the Google Sites document. If you are publishing the static mirror on GitHub Pages instead, use that address here — the widgets are resolved against it.
3. If you have a portrait, set `PORTRAIT = 'assets/portrait.jpg'` and add the file (4:5, about 1040 × 1300 px).
4. Rebuild and confirm it passes:

   ```bash
   cd multipage-portfolio
   node build.mjs
   # expect: "OK — no structural problems detected." and exit code 0
   ```

---

## 3. Step 2 — host the static build (for the two embeds)

The embeds need public URLs. The whole folder is static and has no build step at serve time, so any static host works.

### 3.1 GitHub Pages, from the web interface

1. Create a repository, e.g. `portfolio`. **Public** (Pages on a free account requires it).
2. Upload the **contents** of `multipage-portfolio/` — `index.html`, the other `.html` files, `academic/`, `assets/`, `embed/`, `sitemap.xml`, `robots.txt`. Do not upload the `.md` files if you prefer a clean deployment; they are documentation, not site content.
3. Repository → **Settings → Pages** → *Build and deployment* → Source: **Deploy from a branch** → Branch: `main` → Folder: `/ (root)` → **Save**.
4. Wait for the green tick (usually under a minute), then open `https://<username>.github.io/portfolio/`.
5. Verify these four URLs return content before touching Google Sites:
   - `https://<username>.github.io/portfolio/`
   - `https://<username>.github.io/portfolio/embed/projects.html`
   - `https://<username>.github.io/portfolio/embed/publications.html`
   - `https://<username>.github.io/portfolio/assets/Nadeem-Majeed-CV.pdf`

No `.nojekyll` file is needed: the build emits no underscore-prefixed directories.

### 3.2 GitHub Pages, from the command line

```bash
cd multipage-portfolio
git init
git add .
git commit -m "Multi-page portfolio"
git branch -M main
git remote add origin https://github.com/<username>/portfolio.git
git push -u origin main
```

Then Settings → Pages as in §3.1. **Do not push until you have authorised it yourself** — this repository is not committed, and the parent folder is not a git repository.

### 3.3 What the host is for, and what it is not

It exists to serve the two widget files inside Google Sites. It also happens to serve the full static site, which is useful as a fallback and as the design reference, but the published destination remains Google Sites.

### 3.4 Alternatives to GitHub Pages

| Host | How | Note |
| --- | --- | --- |
| Cloudflare Pages | Drag the folder into the dashboard, deploy | Free, HTTPS, custom domains |
| Netlify Drop | Drag the folder onto `app.netlify.com/drop` | Fastest one-off; URL is random until renamed |
| Institutional web space | Upload via SFTP to a `public_html` directory | Check that the host serves `.html` and does not inject banners into iframes |
| Google Drive | **Not suitable** | Drive does not serve HTML as a website and blocks framing |

Whichever you use, the two widget URLs must be **public and frameable**: the host must not send `X-Frame-Options: DENY` or a restrictive `Content-Security-Policy: frame-ancestors`. GitHub Pages, Cloudflare Pages and Netlify all allow framing by default.

---

## 4. Step 3 — create the Google Sites site

1. Go to `sites.new` (or Google Drive → New → Google Sites) using the account that owns the destination.
2. Name the site: **Dr. Muhammad Nadeem Majeed — Data Science, AI & Technology**.
3. Open the **Themes** panel on the right → **Custom** (or *Customise* on the active theme) and set:

   | Setting | Value |
   | --- | --- |
   | Primary / dark colour | `#0B1A2F` |
   | Accent colour | `#0E6F6C` |
   | Secondary accent (use for highlight lines, buttons) | `#A8863C` |
   | Body text | `#16202E` |
   | Background | `#FFFFFF` |
   | Section tint | `#F7F9FB` |

4. **Fonts:** if the picker offers *Inter* or *Inter Tight*, choose them. Otherwise use **Roboto** for body and **Lato** (or Google Sans) for headings — the proportions are close enough that the layout does not change.
5. Do not add a banner image. The design is typographic; the only image on the site is the portrait.

---

## 5. Step 4 — build the page tree

In the **Pages** panel (right side), create pages in this order. Order matters: Google Sites uses the page list order for navigation.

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

To nest: hover the six academic pages → **⋮** → **Move** (or drag them onto *Academic Profile*).

Then, for each page: **⋮ → Properties** and set:

- **Page name** exactly as listed above.
- **URL path** — short and descriptive: `education`, `experience`, `teaching`, `supervision`, `leadership`, `certifications`, `technology`, `projects`, `ai-innovation`, `academic`, `research`, `industry`, `contact`, and `home` for the first page.
- **Hide from navigation** — leave off for all fifteen.
- If your Sites version offers a **page description** field, paste the `Page description (SEO)` line from `GOOGLE_SITES_IMPLEMENTATION.md`. If it does not, make the first paragraph of each page self-contained, because that is what search results will show.

---

## 6. Step 5 — insert each page's content

Open `GOOGLE_SITES_IMPLEMENTATION.md`. It has one section per page, in the same order, generated from the same content model as the static site. Work through it top to bottom.

For each page:

1. **Page title.** Sites adds a title block automatically. Use the **H1** line from the document; put the eyebrow text in the *subtitle*.
2. **Sections.** Insert → **Layouts**. The document states the column count for each block ("2-column", "3-column card grid", "statistics strip"). Use the layout, not a table.
3. **Text.** Copy the quoted paragraphs verbatim. Use the **Title** style for `h2` and **Heading** for `h3` — never bold body text to fake a heading.
4. **Lists.** The document's bullet lists map to Sites' bulleted list.
5. **Tables.** Insert → **Table**, then paste the pipe-separated rows. Set the header row to bold and add a light bottom border via the table style options.
6. **Buttons.** Insert → **Button** for every `\`label\` → target` pair. Give buttons the accent colour `#0E6F6C` or the dark `#0B1A2F`; use the gold `#A8863C` for the primary contact button only.
7. **Links to other pages.** Use Insert → **Link → Pages in this site**. Never paste a `.html` URL into Sites for an internal link — it will 404 once the page is renamed.
8. **Callout boxes.** The document's "Callout / text box" blocks are Sites **text boxes** with the tint colour `#F7F9FB` and a 2 px left border if your version supports it.
9. **Images.** Only the portrait, on Home. Nothing else. Do not add stock photography, logos or decorative icons.

Order of work that causes the fewest dead links: build all fifteen pages **as empty shells with titles first** (Step 4), then fill them in. Internal links can then be created as you go.

---

## 7. Step 6 — insert the two embeds

### Projects (on the *Projects* page)

1. Place the cursor after the introductory callout and before the project listing.
2. **Insert → Embed → By URL** → paste:

   ```
   https://<your-host>/embed/projects.html
   ```

3. The embed appears. Drag its bottom handle until the full grid is visible with a small margin — on a desktop width that is **about 1,500 px**. The widget shows all 22 projects in a three-column grid at that width.
4. Leave the native static list that follows it in the implementation document in place as fallback content. It costs nothing and it is the only version Google can index.

### Publications (on the *Research & Publications* page)

1. Place the embed under the heading "All publications, filterable by year and type".
2. **Insert → Embed → By URL** → paste:

   ```
   https://<your-host>/embed/publications.html
   ```

3. Height: **about 1,400 px** on desktop. The widget shows 10 records at a time with a "Show more" button and its own scroll container, so the exact height is not critical.
4. Keep the four native publication tables from the implementation document below the embed if you want the records to be indexable. They are collapsible in the document but must be pasted as ordinary tables in Sites (or as four sub-pages, if you prefer).

### After inserting either embed

- Use **Preview** (eye icon) → toggle the **mobile** view. Confirm the widget is usable and that its inner scrollbar is not fighting the page.
- If the embed is blank, the host is not reachable, is not public, or is sending `X-Frame-Options`. Open the URL directly in a browser first.

---

## 8. Step 7 — navigation, footer, and the finishing details

1. **Navigation:** Sites derives it from the page tree. Check the published mobile view: with nine top-level items, one may be pushed into a "More" overflow. If that happens, shorten the label in that page's properties (e.g. "Technology & Expertise" → "Technology").
2. **Footer:** Sites has no free-form footer. Add a final section on each page — or, more practically, on Home and Contact only — containing the four footer groups from the static site. A simpler alternative that works well: enable Sites' own footer and put the contact line and LinkedIn/GitHub/Scholar links there.
3. **Search setting:** Publish dialog → tick **Request public search engines not to display my site** *only* if you want it private. For a professional portfolio you want this **off**, so the pages can be indexed.
4. **Permissions:** Publish dialog → *Who can view*: **Anyone** for a public portfolio, or your Workspace domain for an internal one.
5. **CV download:** link the button to the hosted PDF (`https://<your-host>/assets/Nadeem-Majeed-CV.pdf`), opening in a new tab. Sites cannot host the PDF as a page asset by URL alone; the hosted copy is the reliable route.

---

## 9. Step 8 — publish

1. **Preview** → check Home, Research (run a search), Projects (click a filter), and one academic sub-page. Check the mobile preview too.
2. **Publish** → confirm the address, permissions and search setting.
3. Copy the final address. If it differs from `BASE_URL`, update `content/site.mjs`, rebuild, and re-upload the static build so the widgets' internal links and canonical URLs point at the right place.
4. Open the published address in a fresh browser window (not signed in, or in a private window) and repeat the four checks from step 1.

### Post-publication checklist

- [ ] All nine top-level pages appear in the navigation; the six academic pages nest under Academic Profile.
- [ ] Every internal link resolves — click each one once.
- [ ] The Projects embed loads, filters, and is not clipped at desktop or mobile width.
- [ ] The Publications embed loads; a search for `Alzheimer` returns 2 records; Reset restores 41.
- [ ] The CV PDF downloads.
- [ ] External links (GitHub, LinkedIn, Scholar, PUCIT, PU directory) open in a new tab.
- [ ] The portrait renders, or the monogram placeholder does, and nothing is broken.
- [ ] The published address opens for a signed-out visitor.
- [ ] If you want indexing: add the site to Google Search Console and submit `https://<your-host>/sitemap.xml` for the static mirror (Google Sites publishes its own sitemap for the Sites pages; you cannot submit one for it manually).

---

## 10. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| Embed area is blank | URL not public, wrong path, or `X-Frame-Options` | Open the URL directly; check repository visibility; use a host that allows framing |
| Embed is cut off at the bottom | Fixed iframe height too small | Drag the embed's bottom handle taller; the widget cannot resize its parent |
| Double scrollbars inside the embed | Page-level scrolling inside a fixed iframe | Increase the embed height; the publications widget already paginates to keep its height stable |
| Filter click does nothing | The inline script was stripped | Re-upload `embed/*.html` unchanged — the script is inline by design |
| Internal link 404s | A `.html` URL was pasted instead of using Pages | Recreate the link with Insert → Link → Pages in this site |
| Text looks like the wrong typeface | Sites font picker lacks Inter | Use Roboto/Lato; do not fight it with bold styling |
| Navigation pushes an item into "More" on mobile | Nine top-level items is at the limit | Shorten the label |
| Published address differs from the intended one | Sites assigns the path at publish time | Use the address the Publish dialog shows; update `BASE_URL` and rebuild |
| Portrait missing | No `assets/portrait.jpg` | Add a 4:5 photograph, set `PORTRAIT`, rebuild, re-upload |

---

## 11. What has been verified, and what has not

**Verified locally, on this machine (see `FINAL_QA_REPORT.md` for the numbers):**

- All 15 pages and 2 widgets build, serve over HTTP with status 200, and have no console errors.
- Publication search, year/type filtering, pagination and reset work.
- Project filtering works, including `?cat=` deep links.
- Layouts hold at 390, 768, 1024 and 1440 px with no horizontal overflow.
- Both widgets are fully self-contained (zero external stylesheet or script requests).
- Every internal link and asset reference resolves (build-time check).
- Every page has exactly one `h1` and a unique title and description.

**Not verified, and requiring your manual check:**

- Anything inside Google Sites: the editor, themes, layouts, page tree, embeds, preview and publishing.
- How the two iframes behave at real mobile widths inside a published Sites page.
- The final published URL and its behaviour for signed-out visitors.
- GitHub Pages (or any host) actually serving the files.
- External links resolving — they were not fetched during the build.
- Screen-reader behaviour with NVDA/JAWS/VoiceOver.
- Cross-browser rendering beyond Chromium.
