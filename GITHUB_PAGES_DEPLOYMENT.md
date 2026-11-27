# GitHub Pages deployment guide

How to publish the static build of the portfolio — and, in the same step, obtain the HTTPS addresses the two Google Sites widgets need.

**Nothing in this guide has been executed.** No repository has been created, nothing has been committed, and nothing has been pushed. The commands below are for you to run, after you have decided the repository name and confirmed you are willing to publish.

---

## 1. What GitHub Pages gives you

- Static hosting for HTML, CSS, JS, SVG and PDF, free for public repositories.
- HTTPS on every `*.github.io` address, with an option to enforce it.
- A stable URL of the form `https://<username>.github.io/<repository>/`.
- No build step on GitHub's side is required: the repository already contains finished HTML. You build locally, commit the output, and GitHub serves it.

Limits that matter here: 1 GB published site size (this build is ≈555 KB), 100 GB/month soft bandwidth, no server-side code. None of these are close to being a constraint.

> GitHub Pages on a **free** plan requires the repository to be **public**. A public repository exposes the source of the site — which, for a portfolio, is exactly the content you are publishing anyway. If you want the source private, either use a paid plan or host the files elsewhere (Cloudflare Pages, Netlify, institutional space).

---

## 2. Repository structure

Use a **dedicated repository** for the site. Do not mix it with the folder that holds the CV source and the original single-page build.

### Option A — site at the repository root (recommended)

```
portfolio/                      ← repository root, one branch: main
├── index.html                  ← Home (served at /)
├── about.html
├── technology.html
├── projects.html
├── ai-innovation.html
├── academic.html
├── academic/
│   ├── education.html
│   ├── experience.html
│   ├── teaching.html
│   ├── supervision.html
│   ├── leadership.html
│   └── certifications.html
├── research.html
├── industry.html
├── contact.html
├── embed/
│   ├── projects.html           ← widget, served at /embed/projects.html
│   └── publications.html       ← widget, served at /embed/publications.html
├── assets/
│   ├── styles.css
│   ├── multipage.css
│   ├── site.js
│   ├── favicon.svg
│   ├── monogram.svg
│   └── Nadeem-Majeed-CV.pdf
├── sitemap.xml
├── robots.txt
└── .nojekyll                   ← optional, empty file
```

Everything the browser requests is inside this tree. The build inputs (`build.mjs`, `lib/`, `content/`) are **not** needed at runtime. You may either commit them (so the site is reproducible from the repository) or leave them out (a smaller published tree). Committing them is the better default: the site can then be rebuilt after any content correction.

If you commit the full `multipage-portfolio` folder, the runtime files land at the root of that folder, which is what GitHub Pages serves.

### Option B — site in `/docs`

Put the built files in a `docs/` directory and set Pages to serve from `main` / `/docs`. Useful if you want `content/` and `lib/` in the same repository without exposing them as servable paths.

### Option C — separate `gh-pages` branch

Build on `main`, copy the output to a `gh-pages` branch, publish from there. More moving parts; only worth it if you want an automated workflow.

The rest of this guide assumes **Option A**.

---

## 3. Configure the base URL before the final build

The build needs to know its public address. It writes that address into canonical tags, Open Graph URLs, `sitemap.xml`, `robots.txt` and the embed URLs printed in `GOOGLE_SITES_IMPLEMENTATION.md`.

Edit `content/site.mjs`:

```js
// Before: placeholder
export const BASE_URL = 'https://YOUR-DOMAIN.example/';

// After: your GitHub Pages address, with the trailing slash
export const BASE_URL = 'https://<username>.github.io/<repository>/';
```

Rules:

- **Trailing slash required.** The build concatenates paths directly (`SITE.baseUrl + 'about.html'`).
- Use the repository path, not the bare `github.io` host, when this is a project site.
- If you later attach a custom domain, change this to `https://your-domain.example/` and rebuild.

Then rebuild:

```bash
cd multipage-portfolio
node build.mjs
```

Confirm the address took effect:

```bash
grep -m1 'rel="canonical"' index.html
grep -m1 '<loc>' sitemap.xml
grep -m1 'Sitemap:' robots.txt
```

All three must show your real address. If they still show `YOUR-DOMAIN.example`, the edit did not save or the build ran from the wrong directory.

---

## 4. First deployment

Run these from inside `multipage-portfolio`. Replace `<username>` and `<repository>`.

```bash
# 1. Review what will be published
git status

# 2. Initialise the repository (skip if it already exists)
git init
git add .
git commit -m "Publish multi-page portfolio"

# 3. Create the empty repository on GitHub first, then connect it
git branch -M main
git remote add origin https://github.com/<username>/<repository>.git
git push -u origin main
```

Optional: create the empty `.nojekyll` file at the root before committing. It stops GitHub from running Jekyll over the tree. The current build has no underscore-prefixed paths, so it is not strictly required — but it costs nothing and prevents a class of surprises.

```bash
touch .nojekyll
```

> `git push` publishes the site publicly. Only run it when you intend to.

### Enable Pages

1. Open the repository on GitHub → **Settings** → **Pages**.
2. Under *Build and deployment* → *Source*, choose **Deploy from a branch**.
3. Branch: **main**, folder: **/(root)**. Click **Save**.
4. Wait for the banner to say the site is live. The first build typically takes 1–3 minutes.

If the folder choice is wrong, GitHub serves a 404 at the root and the site appears broken while reporting a successful deployment.

---

## 5. Verify HTTPS and the pages

HTTPS is issued automatically for `*.github.io`. Then:

1. **Settings → Pages** → tick **Enforce HTTPS** once the certificate is available (this can take up to ~24 hours on a new custom domain; `github.io` is usually immediate). If the checkbox is greyed out, wait and reload.
2. Open `https://<username>.github.io/<repository>/` — the Home page must render with styles, the header and the footer.
3. Check the padlock: no mixed-content warning. The only external request the pages make is Google Fonts over HTTPS.
4. Check that the address bar shows `https://` after typing `http://` — that proves the redirect.

### Command-line checks

```bash
BASE="https://<username>.github.io/<repository>"

# Every page returns 200
for p in / about.html technology.html projects.html ai-innovation.html academic.html \
         academic/education.html academic/experience.html academic/teaching.html \
         academic/supervision.html academic/leadership.html academic/certifications.html \
         research.html industry.html contact.html; do
  printf '%-42s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code}' "$BASE$p")"
done

# Assets
for a in assets/styles.css assets/multipage.css assets/site.js assets/favicon.svg \
         assets/monogram.svg assets/Nadeem-Majeed-CV.pdf embed/projects.html embed/publications.html; do
  printf '%-42s %s\n' "$a" "$(curl -s -o /dev/null -w '%{http_code}' "$BASE/$a")"
done

# Widgets must be embeddable (no framing headers)
curl -sI "$BASE/embed/projects.html" | grep -i -E 'x-frame-options|content-security-policy' || echo "no framing restrictions — safe to embed"

# HTTPS redirect
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' "http://<username>.github.io/<repository>/"
```

Expected: `200` for every page and asset, no framing headers on the widget files, and a `301` redirect to the `https://` address.

Then open both widget URLs in a private window and run the checks in `WIDGET_HOSTING_GUIDE.md` §2.

---

## 6. Update procedure

Content lives in the parent folder's JSON files plus `content/*.mjs`. Never edit the generated HTML.

```bash
cd multipage-portfolio

# 1. Edit content/*.mjs (copy) or the parent JSON files (publications, projects, courses, experience)

# 2. Rebuild
node build.mjs

# 3. Confirm the build is clean
grep -c "OK — no structural problems detected" /dev/null || true   # eyeball the build output

# 4. Review the diff before publishing
git diff --stat

# 5. Commit and push
git add -A
git commit -m "Update publications and project status"
git push
```

GitHub Pages rebuilds automatically on push. Allow 1–2 minutes, then hard-reload the page (Ctrl/Cmd + Shift + R) — Pages serves with a short cache lifetime, but your browser may hold the old CSS.

If you changed the publication or project data, also re-upload the affected widget file to any **other** host, and re-check the Google Sites embed. The widget inside Sites is a copy of `embed/*.html`; it does not follow the repository.

---

## 7. Custom domain (optional)

1. Add a `CNAME` file at the repository root containing only the domain, e.g. `www.example.com`.
2. At your DNS provider, add a `CNAME` record for `www` pointing to `<username>.github.io`.
3. In **Settings → Pages → Custom domain**, enter the domain and save.
4. Wait for the DNS check, then tick **Enforce HTTPS**.
5. Update `BASE_URL` in `content/site.mjs` to the custom domain, rebuild, commit, push.

Do not attempt this until the `github.io` address is working. A custom domain adds a second variable to every failure.

---

## 8. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| 404 at the repository root | Pages not enabled, or the wrong folder selected | Settings → Pages → branch `main`, folder `/(root)` |
| 404 on `academic/education.html` | File missing from the commit, or case mismatch | `git ls-files academic/` — paths are case-sensitive on Pages even if Windows is not |
| Page loads unstyled | CSS not committed, or `assets/` path wrong | Check `git ls-files assets/`; confirm the page's `<link href>` resolves |
| Canonical/sitemap show `YOUR-DOMAIN.example` | `BASE_URL` not updated, or rebuild skipped | Fix `content/site.mjs`, run `node build.mjs`, commit the regenerated files |
| Site works but widget embed is blank in Sites | Framing headers or wrong URL | See `WIDGET_HOSTING_GUIDE.md` §7 |
| Deployment says success but content is stale | Browser or CDN cache | Hard reload; check the commit SHA on the Pages settings screen |
| "Enforce HTTPS" greyed out | Certificate still being issued | Wait, reload; for `github.io` this is usually minutes |
| Pages build fails | A `.nojekyll` issue or an unsupported file | Read the Actions/Pages log; the site is plain static files and needs no build |

---

## 9. What this guide does not cover

- Registering a domain, or DNS beyond a `CNAME` record.
- Any provider other than GitHub Pages. If you prefer Netlify or Cloudflare Pages, the file layout is identical; only the enable-publishing steps differ, and `BASE_URL` becomes that provider's address.
- Publishing the Google Sites version. That is `GOOGLE_SITES_PUBLICATION_GUIDE.md`, and it is a separate publication with its own address.
