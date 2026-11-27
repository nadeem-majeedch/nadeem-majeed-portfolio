# GITHUB PAGES READY

**Status:** package prepared and verified locally. **Nothing has been pushed.** Repository creation requires your approval.

---

## 1. What exists right now

| Item | State |
|---|---|
| GitHub repository `nadeem-majeedch/nadeem-majeed-portfolio` | **Does not exist** (API returns 404) |
| Local Git repository | **Initialised at `multipage-portfolio/`**, branch `main`, one commit |
| Remote | None configured |
| Deployment package | `docs/` — 25 files, 621.3 KB, verified over HTTP |
| GitHub CLI (`gh`) | **Not installed** on this machine |

The intended address after deployment:

```
https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/
```

That URL does not resolve today. It is not claimed as live anywhere in the project.

---

## 2. How publishing is arranged

```
multipage-portfolio/           ← repository root (source + build tooling)
├── docs/                      ← THE PUBLISHED SITE (Pages source)
│   ├── .nojekyll              ← stops Jekyll from touching the output
│   ├── index.html … contact.html
│   ├── academic/              ← 6 sub-pages
│   ├── embed/                 ← projects.html, publications.html widgets
│   ├── assets/                ← 2 CSS, 1 JS, 2 SVG
│   ├── sitemap.xml
│   └── robots.txt
├── content/  lib/             ← sources (not served)
├── build.mjs  package.mjs     ← build tooling (not served)
├── *.md                       ← internal documentation (not served)
└── .gitignore
```

Publishing from a subfolder keeps the source and the live site in one repository without serving build tooling. GitHub Pages setting: **Source = Deploy from a branch → `main` → `/docs`**.

The CV PDF is absent from `docs/` by design (see `PRIVACY_REVIEW.md`) and is gitignored.

---

## 3. Actions that need your approval

### 3.1 Create the remote repository

`gh` is not installed, so use the web UI:

1. Open <https://github.com/new>.
2. Owner `nadeem-majeedch`, repository name **`nadeem-majeed-portfolio`**.
3. **Public** (required for Pages on a free account).
4. **Do not** add a README, `.gitignore` or licence — the local repository already has commits.
5. Create.

Then the remote can be added and pushed:

```bash
cd multipage-portfolio
git remote add origin https://github.com/nadeem-majeedch/nadeem-majeed-portfolio.git
git push -u origin main
```

(If you prefer HTTPS with a token, Git Credential Manager will prompt. No credentials are stored in the project.)

### 3.2 Enable Pages and HTTPS

After the push:

1. Repository → **Settings → Pages**.
2. **Source:** *Deploy from a branch*.
3. **Branch:** `main`, **Folder:** `/docs`. Save.
4. Wait for the deployment notice (usually 30–90 seconds).
5. When the address appears, tick **Enforce HTTPS** (the certificate can take a few minutes to be issued).

### 3.3 Decide on the CV

The CV PDF is withheld because it contains a home address. Options are in `PRIVACY_REVIEW.md` §2. Publishing it is a separate decision and a separate commit.

---

## 4. Verification to run only after the push

Do not report success before these pass. Replace nothing: these are the real URLs.

```bash
BASE=https://nadeem-majeedch.github.io/nadeem-majeed-portfolio

# 15 pages + 2 widgets
for p in / /about.html /technology.html /projects.html /ai-innovation.html \
         /academic.html /academic/education.html /academic/experience.html \
         /academic/teaching.html /academic/supervision.html \
         /academic/leadership.html /academic/certifications.html \
         /research.html /industry.html /contact.html \
         /embed/projects.html /embed/publications.html; do
  printf '%-38s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code}' "$BASE$p")"
done

# assets, sitemap, robots
for p in /assets/styles.css /assets/multipage.css /assets/site.js \
         /assets/favicon.svg /assets/monogram.svg /sitemap.xml /robots.txt; do
  printf '%-38s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code}' "$BASE$p")"
done

# canonical URL actually in the served page
curl -s "$BASE/about.html" | grep -o '<link rel="canonical"[^>]*>'
# expected: .../nadeem-majeed-portfolio/about.html

# HTTPS is enforced and the certificate is valid
curl -sI "$BASE/" | head -5

# the CV must 404 while it is withheld
curl -s -o /dev/null -w '%{http_code}\n' "$BASE/assets/Nadeem-Majeed-CV.pdf"   # expect 404
```

Then check by eye:

- Home page renders with styles and the engraved monogram (no missing image).
- Nav works from a sub-page (`/academic/teaching.html` → Back to Home).
- `/projects.html`: six category chips filter, "All" restores 22.
- `/research.html`: search `alzheimer` narrows to 2; year/type filters work; reset restores 41.
- `/embed/projects.html` and `/embed/publications.html` load standalone (these are the iframe sources).
- One phone-sized viewport: no horizontal scroll.
- `robots.txt` and `sitemap.xml` show the project-subdirectory URLs.

---

## 5. Updating the site later

```bash
cd multipage-portfolio
node build.mjs          # regenerate pages, sitemap, robots, Sites doc
node package.mjs        # rebuild docs/
git add -A && git commit -m "Update content"
git push
```

Pages redeploys automatically. The `BASE_URL` never changes unless the repository is renamed or a custom domain is added.

### If you rename the repository or add a custom domain

1. Edit `BASE_URL` in `content/site.mjs` — for a custom domain it becomes `https://your-domain/`.
2. `node build.mjs && node package.mjs`.
3. Commit and push.

---

## 6. Known failure modes

| Symptom | Cause | Fix |
|---|---|---|
| 404 on every page | Pages source not set to `main` / `/docs` | Settings → Pages |
| Pages renders HTML as text or 404s oddly | Jekyll interfering | `docs/.nojekyll` must be committed (it is) |
| Styles missing, page unstyled | `assets/` not under `docs/` | re-run `node package.mjs` |
| Canonical URLs show `YOUR-DOMAIN.example` | `BASE_URL` not updated before build | edit `content/site.mjs`, rebuild |
| Pages build fails "no commit" | pushed before the first commit existed | push again from `main` |
| HTTPS option greyed out | certificate still issuing | wait, then enable |

---

## 7. What is still missing before this is a live site

- the remote repository (needs your approval),
- the push (needs your approval),
- Pages + HTTPS enabled in Settings,
- a successful verification run against the real URL,
- the optional CV decision.
