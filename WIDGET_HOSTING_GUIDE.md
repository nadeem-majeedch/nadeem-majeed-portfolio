# Widget hosting guide — Projects and Publications

The portfolio has two interactive components that Google Sites cannot reproduce natively: a project explorer with category filters, and a publication explorer with free-text search plus year and type filters. Both are built as **single, self-contained HTML files**:

| Widget | File | Size | Records | External dependencies |
| --- | --- | --- | --- | --- |
| Projects explorer | `embed/projects.html` | ≈84 KB | 22 project cards, 6 categories | None |
| Publications explorer | `embed/publications.html` | ≈107 KB | 41 publication records | None |

"Self-contained" means the CSS and the JavaScript are inlined in the file. There is no external stylesheet, no external script, no CDN font, no image request and no API call. A copy of the file is the whole widget. That is what makes it safe to embed in a third-party editor: nothing can break because a path or a CDN changed.

> Both files are rebuilt by `node build.mjs`. Do not hand-edit them. If the content changes, rebuild and re-upload.

---

## 1. Where to host the widget files

Google Sites' **Insert → Embed → By URL** requires a public **HTTPS** address. It cannot read a file from your computer, and it will not serve an HTML file from Google Drive.

Any static file host works. The relevant difference is how much setup each one costs.

| Option | Effort | HTTPS | Good for | Watch out for |
| --- | --- | --- | --- | --- |
| **GitHub Pages** (recommended) | Low — repository plus two files | Yes, automatic on `*.github.io` | Site already prepared for GitHub Pages; versioned, free, permanent | Repository must be public on free plans; first deploy takes a minute or two |
| Cloudflare Pages / Netlify / Vercel (drag-and-drop) | Very low — drag the folder | Yes | A one-off upload with no Git | Free-tier project may be paused or renamed; you must keep the URL alive |
| University or departmental web space | Medium — depends on IT | Usually yes | Institutional address | May block framing via `X-Frame-Options`, may need a request, may be reorganised without notice |
| Google Drive "host HTML" | — | No | — | Drive serves HTML as a download or a preview, not as a page. **Does not work for embedding.** |
| `localhost` / a local file path | — | No | Testing only | Embedding requires a public URL; never publish a local address |

If you are also publishing the static site (see `GITHUB_PAGES_DEPLOYMENT.md`), host the **whole `multipage-portfolio` folder** at the repository root. The widgets then live at `https://<user>.github.io/<repo>/embed/projects.html` and the static pages work at the same time. This is the shortest path: one upload serves both purposes, and `BASE_URL` has exactly one value.

---

## 2. Obtaining the HTTPS URLs

Once the files are uploaded, the two URLs are:

```
https://<your-host>/<path>/embed/projects.html
https://<your-host>/<path>/embed/publications.html
```

With GitHub Pages at the repository root, that becomes:

```
https://<username>.github.io/<repository>/embed/projects.html
https://<username>.github.io/<repository>/embed/publications.html
```

**No URL is recorded in this document, because none has been deployed.** Replace `<username>` and `<repository>` with your own values after you publish. Do not paste a guessed address into Google Sites: a wrong URL produces a blank frame with no error message.

### Verify each URL before embedding

Open each URL directly in a normal browser tab — not inside Google Sites — and confirm:

1. The page loads over `https://` with no certificate warning.
2. The Projects page shows **22** cards and a category filter row.
3. The Publications page shows a result count of **41** and a search box, a year dropdown and a type dropdown.
4. Typing `alzheimer` in the publication search narrows the list; pressing **Reset** restores 41.
5. The browser console shows no errors (F12 → Console).
6. Opening the URL in a private window also works — this proves the file is genuinely public rather than cached from your session.

If any of those fail, fix the hosting before touching Google Sites. Debugging an embed inside the Sites editor is far harder than debugging a URL in a tab.

---

## 3. Inserting a widget into Google Sites

1. Open the page in the Google Sites editor — **Projects** for the project explorer, **Research & Publications** for the publication explorer.
2. Place the cursor where the widget belongs: below the page header copy, full width, on a white background.
3. **Insert → Embed → By URL** (not "Embed code").
4. Paste the HTTPS URL and press Enter.
5. Google Sites inserts a framed preview. Drag the frame's bottom handle to the height below.
6. Click **Preview** (the eye icon), not just the editor view — the editor preview can render the frame at a different height than the published page.
7. Set the section background to `#FFFFFF` so the widget's own white background is seamless.

### Embed code alternative

If the URL embed renders blank, the fallback is **Insert → Embed → Embed code** with:

```html
<iframe src="https://<your-host>/<path>/embed/projects.html"
        title="Projects explorer"
        width="100%" height="1500" style="border:0"
        loading="lazy"></iframe>
```

This produces the same result but is harder to adjust later. Prefer *By URL* while the frame behaves.

---

## 4. Recommended iframe heights

Start with these, then adjust once against the real published page.

| Widget | Desktop height | Mobile height | Notes |
| --- | --- | --- | --- |
| Projects explorer | **1500 px** | 2000–2400 px | 22 cards in a 3-column grid on desktop, 1 column on mobile. Filtering to a category shortens the page — the frame keeps its height, so a filter leaves white space at the bottom. |
| Publications explorer | **1400 px** | 1600–1900 px | Shows 10 records at a time with a "Show more" control. The height does not grow with filtering; it is sized for the initial 10 results. |

### How to measure the correct height instead of guessing

1. Open the widget URL in a desktop browser at the width it will occupy inside Sites (about 1000–1100 px for a full-width section).
2. Open the developer console and run:

   ```js
   document.documentElement.scrollHeight
   ```

3. Add 40 px of breathing room and use that number.
4. Repeat in a narrow window (about 390 px wide) for the mobile figure.

If the measured value is much larger than the starting figure above, the widget is probably rendering at mobile width — check the window width before copying the number.

---

## 5. Mobile limitations — read before you promise anything

A Google Sites embed is an `<iframe>` with a **fixed pixel height**. That has consequences the widget cannot fix from inside:

- **Clipping.** On a narrow screen the widget becomes taller (cards stack), but the frame keeps the desktop height. The lower part is cut off, and the reader cannot scroll to it because the frame itself does not scroll on touch devices in the mobile view.
- **Double scrolling.** On some Android browsers, dragging inside the frame scrolls the widget, not the page. This is confusing on a phone.
- **Search keyboard.** Focusing the search field on iOS may zoom the page if the field is under 16 px, and the on-screen keyboard can cover the results.
- **No responsive height.** Google Sites does not resize the frame to its content; the height you set is the height every visitor gets.

Practical mitigation:

1. Set the frame height for the **mobile** measurement, not the desktop one, if most of your readers are on phones. On desktop this leaves a taller frame with white space — acceptable, and never clips.
2. Keep the **fallback content** below the embed on the Projects page (the static list of 22 projects exists in `GOOGLE_SITES_IMPLEMENTATION.md` §4) and the **native tables** on Research (§13). Then a reader on a phone who cannot use the widget still sees the full record set.
3. Do not try to solve this with two embeds (one desktop, one mobile) — Google Sites cannot show a section conditionally, and duplicate content hurts search.

**State this honestly if anyone asks:** the widgets are fully usable on desktop; on mobile they are usable but constrained by the fixed frame, and the fallback content is the accessible path.

---

## 6. Testing the embedded search and filters

Run this after the embed is on the page and the page is previewed.

### Projects explorer

| Step | Expected |
| --- | --- |
| Load the page | 22 cards; counter says 22 |
| Click a category chip (e.g. *AI & Machine Learning*) | Only that category's cards; counter updates; address gains `?cat=<slug>` |
| Click the same chip again, or *All* | All 22 cards return |
| Reload while `?cat=` is in the address | The filtered view is restored from the URL |
| Open a project's repository link | Opens GitHub in a new tab |
| Resize to phone width | Cards stack; filter row remains reachable |

### Publications explorer

| Step | Expected |
| --- | --- |
| Load the page | Counter reads 41; 10 records shown |
| Type `alzheimer` | Counter drops to the matching records (2 in the current data set) |
| Combine a search term with a year or type filter | Results narrow further; no error |
| Clear the search with **Reset** | Counter returns to 41 |
| Filter by *Conference* | Conference records only |
| Click **Show more** | Additional records appear, counter unchanged |
| Open a DOI link | Publisher page opens in a new tab |

If a filter appears to do nothing, first confirm the page is the **published** version — the editor preview can keep an older frame cached. Reload the preview before assuming the widget is broken.

---

## 7. Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Blank white frame, no error | Wrong URL, or host blocks framing | Open the URL directly; check for `X-Frame-Options: DENY` or `Content-Security-Policy: frame-ancestors` in the response headers |
| "Refused to connect" inside the frame | The host forbids embedding | Move the files to GitHub Pages or another host that does not send framing headers |
| Mixed-content warning | URL is `http://` | Use the `https://` address only |
| 404 inside the frame | Path wrong, or Pages not enabled | Check the exact path casing (`embed/projects.html`) and that Pages is published |
| Widget unstyled, plain text | CSS missing — the file was edited or partially uploaded | Re-upload the unedited file from `embed/` |
| Frame shows a scrollbar | Height too small | Increase by 200 px and re-measure |
| Large white gap under the widget | Height too large | Reduce towards the measured value |
| Filters work locally, not in Sites | An old frame is cached in the editor | Publish to a preview, reload, test the published URL |

---

## 8. What not to do

- Do not paste a made-up or "example" URL into Google Sites and call the embed done.
- Do not host the widget on Google Drive.
- Do not edit `embed/*.html` by hand — rebuild from `content/*.mjs` so the widget and the static pages cannot drift apart.
- Do not add tracking, analytics or third-party scripts to the widget files; the rest of the site deliberately has none.
- Do not remove the fallback content from Projects or Research. It is the accessible path when the frame fails or is clipped.
