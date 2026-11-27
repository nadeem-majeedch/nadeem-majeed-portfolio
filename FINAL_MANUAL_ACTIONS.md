# Final manual actions

Everything that remains is yours: these steps need your accounts, your decisions and your authorization. No step below has been performed. Nothing is committed, pushed or published.

Times are realistic estimates for one person working steadily.

---

## Step 0 — Decide before you start (5 minutes)

Answer these three questions first; they determine everything after.

1. **Where does the site live?** Google Sites only, or Google Sites plus the static copy on GitHub Pages?
   - Static copy on a host: also gives you the two widget URLs. Recommended.
   - Google Sites only: the widgets still need a host — the static copy is the cheapest way to get one.
2. **What is the final address?** For GitHub Pages: `https://<username>.github.io/<repository>/`. For Google Sites: copy it from the Publish dialog, not from memory.
3. **Which contact details are public?** Email, office line and mobile are currently all published. A public site is indexed within days.

---

## Step 1 — Set the base URL and rebuild (5 minutes)

```bash
cd multipage-portfolio
```

Edit `content/site.mjs`:

```js
export const BASE_URL = 'https://<username>.github.io/<repository>/';   // trailing slash
```

Then:

```bash
node build.mjs
```

**Check:** the last line reads `OK — no structural problems detected.`, and

```bash
grep -m1 'rel="canonical"' index.html
```

shows your real address — not `YOUR-DOMAIN.example`.

---

## Step 2 — Publish the static files (15 minutes)

Follow `GITHUB_PAGES_DEPLOYMENT.md` §4–§5. In short:

```bash
git init
git add .
git commit -m "Publish multi-page portfolio"
git branch -M main
git remote add origin https://github.com/<username>/<repository>.git
git push -u origin main
```

Then GitHub → **Settings → Pages** → Source: *Deploy from a branch* → `main` / `/(root)` → **Save**.

**Check:** `https://<username>.github.io/<repository>/` loads with styles and navigation, and **Settings → Pages → Enforce HTTPS** is ticked.

> `git push` publishes publicly. Do not run it until you mean to.

---

## Step 3 — Verify the two widget URLs (5 minutes)

Open in a private window:

```
https://<username>.github.io/<repository>/embed/projects.html
https://<username>.github.io/<repository>/embed/publications.html
```

**Check:** 22 project cards and a filter row on the first; a count of **41** and a search box on the second. Typing `alzheimer` reduces it to 2; **Reset** restores 41.

If the widget URL is blank or 404, fix it now — see `WIDGET_HOSTING_GUIDE.md` §7. Do not debug it inside the Sites editor.

---

## Step 4 — Build the Google Sites pages (3–4 hours)

Open `GOOGLE_SITES_IMPLEMENTATION.md` and `GOOGLE_SITES_PAGE_CHECKLIST.md` side by side.

1. Create the site, set the theme colours and fonts from §"Global setup".
2. Create **all fifteen pages first**, with names and hierarchy only (page index table). Six of them are subpages of *Academic Profile*.
3. Set each page's custom path from the *Custom path to type* row.
4. Work pages 1 → 15 in the implementation document, pasting the copy in the stated order.
5. Tick the checklist as you go. Five boxes per page; do not tick one you have not looked at.

**Check after every 3–4 pages:** publish to a *preview* (not the public site), open it on a phone, and confirm the navigation reaches the new pages.

---

## Step 5 — Insert the two widgets (20 minutes)

On **Projects** and **Research & Publications**:

1. **Insert → Embed → By URL**, paste the HTTPS widget URL.
2. Set heights: Projects **1500 px**, Publications **1400 px** desktop / up to **1600 px** mobile. See `WIDGET_HOSTING_GUIDE.md` §4 for how to measure instead of guess.
3. Below the embed, paste the static fallback list (Projects) or the native tables (Research) — this is the accessible path on phones and for search engines.
4. Preview on a phone: confirm the widget is usable, and that the fallback is visible if the frame clips.

---

## Step 6 — Pre-publish review (45 minutes)

Go through `GOOGLE_SITES_PAGE_CHECKLIST.md` Part 3 in full. The non-negotiables:

- All 75 page checks ticked.
- No link points at `localhost`, `127.0.0.1` or `YOUR-DOMAIN.example`.
- No placeholder copy ("Lorem", "TBD", "coming soon") on any page.
- Every page opened in mobile preview, not just Home.
- Publishing permissions reviewed — who can see the site?

---

## Step 7 — Publish (10 minutes)

1. **Publish** in Google Sites. Copy the address it gives you.
2. Decide whether that address matches the one you recorded. If it differs, update `BASE_URL` in `content/site.mjs`, rebuild, and re-push the static copy so the canonical URLs are correct.
3. Open the live site in a private window and click through all nine top-level pages and the six academic subpages.
4. Check both widgets on the live site.
5. Submit the address to Google Search Console if you want indexing tracked (optional).

---

## Step 8 — Record what happened (5 minutes)

Update `PUBLICATION_READINESS.md`:

- Replace "**Published:** no" with the live address and the date.
- Note anything you deferred (portrait, contact details, missing publication metadata).
- If you changed content, rebuild and re-check the counts: 41 publications, 22 projects.

---

## Deferred content decisions

These do not block publication but do affect its accuracy. They are listed in `CONTENT_MIGRATION_REPORT.md` §5 and summarised here:

| # | Decision | Why it matters |
| --- | --- | --- |
| 1 | ORCID / ResearchGate IDs | Scholarly discoverability |
| 2 | PhD / MS thesis titles or registry links | Verification by committees |
| 3 | Funded-project mapping | Claims about grants |
| 4 | Publication records 34–41 | Volume/page gaps in the CV |
| 5 | PMI membership status | Supports the PMP claim |
| 6 | Awards | None are recorded; none were added |
| 7 | Academic title and effective date | Appears on every page |
| 8 | Portrait | Optional; monogram used until then |
| 9 | Contact channels published | Privacy |
| 10 | Mobile number public? | Privacy on an indexed site |
| 11 | Final Google Sites address | Canonical URLs, sitemap |
| 12 | Publish static copy at all? | Duplicate content risk if both are indexable |

---

## What not to do

- Do not hand-edit generated HTML, `sitemap.xml`, `robots.txt` or `GOOGLE_SITES_IMPLEMENTATION.md` — all are rebuilt from `content/*.mjs` and the parent JSON.
- Do not publish both the Google Sites version and the GitHub Pages version and expect search engines to choose one for you; pick a primary and link the other, or keep one unindexed.
- Do not paste a guessed widget URL into Sites.
- Do not add analytics, trackers or third-party scripts; the design deliberately has none.
- Do not "improve" copy while pasting. The text was audited against the CV; an edit made in a hurry is how an unsupported claim gets published.

---

## Fast path (if you want the shortest route to something live)

1. `BASE_URL` → rebuild (Step 1).
2. Push to GitHub Pages, enable HTTPS (Step 2).
3. Verify the two widget URLs (Step 3).
4. Build the Google Sites pages from the implementation document, skipping the embeds at first (Step 4).
5. Insert the two embeds (Step 5).
6. Tick the checklist, publish (Steps 6–7).

Roughly half a day, with the Sites copy work as the bulk of it.
