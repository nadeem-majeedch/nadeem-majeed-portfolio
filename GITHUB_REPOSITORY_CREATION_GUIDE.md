# GITHUB REPOSITORY CREATION GUIDE

**Phase 5, task B — the remote repository**
Checked: 27 November 2026
Status: **superseded the same day** — the repository now exists (created 27 Nov 2026, 18:24 UTC): public, default branch `main`, completely empty, Pages not enabled. The creation steps below are already done; for the first push, enabling Pages and the live verification list use `GITHUB_PAGES_DEPLOYMENT_READINESS.md` instead of §3–§5 here.

---

## 1. Re-check result

| Check | Method | Result |
|---|---|---|
| Repository exists? | `GET https://api.github.com/repos/nadeem-majeedch/nadeem-majeed-portfolio` | **404 Not Found** |
| Account exists? | `GET https://api.github.com/users/nadeem-majeedch` | **200 OK**, login `nadeem-majeedch`, id `98729698` |

The account resolves, so the 404 is not a typo in the owner name: the repository genuinely does
not exist. Nothing can be overwritten, and no existing repository is at risk.

`gh` (the GitHub CLI) is not installed on this machine, so creation happens in the browser and the
push uses ordinary `git` over HTTPS.

## 2. What is ready to push

| | |
|---|---|
| Folder | `C:\Users\Nadeem\Documents\Portfolio\multipage-portfolio` |
| Branch | `main` (only branch, no upstream) |
| Commits | 1 — `9f23f6c Prepare the portfolio for its first public deployment`, 27 Nov 2026 22:50 +05:00 |
| Author | `Dr. Muhammad Nadeem Majeed <98729698+nadeem-majeedch@users.noreply.github.com>` |
| Tracked files | 57 (25 of them the published site in `docs/`) |
| Remote | none |
| Working tree | one modified file (`PRIVACY_REVIEW.md`, a privacy correction — see §2a) and three untracked Phase 5 reports |
| PDFs tracked | none |

Tracked content, by kind:

* `docs/` — the published site: 15 pages, 2 embed widgets, 5 assets, `sitemap.xml`, `robots.txt`, `.nojekyll`
* `assets/` — the site's source stylesheets, script and SVG marks (no CV)
* `content/`, `lib/`, `build.mjs`, `package.mjs` — the generators
* the planning and audit reports, including `DEPLOYMENT_PRECHECK.md`, `PRIVACY_REVIEW.md`, `GITHUB_PAGES_READY.md`, `GOOGLE_SITES_FINAL_CHECKLIST.md`

Deliberately **not** tracked: the original CV (`assets/Nadeem-Majeed-CV.pdf`), the build inputs that
live in the parent folder, and the root-level HTML that the build regenerates (all covered by
`.gitignore`).

### 2a. One privacy correction is pending a commit

`PRIVACY_REVIEW.md` described the CV's home address down to the street it stands on. Committed to
a public repository, that names the road of the address the CV redaction took out. It has been
corrected in the working tree to read *"house number, housing society and street"*, with a pointer
to `PUBLIC_CV_REDACTION_REPORT.md`.

The change is **not committed**. Push the current `main` as it stands and the repository will
still contain the old wording. Either commit it before pushing, or push and accept that a public
copy names the road (the content is still in the repository's history only if you commit it that
way — the existing commit `9f23f6c` already contains the old wording, so amending would need a
dedicated commit):

```bash
git add PRIVACY_REVIEW.md
git commit -m "Keep the CV's home address out of the privacy review"
```

Whether to commit is your call; I have not committed anything. The same applies to the three
Phase 5 reports, which describe what was removed without reproducing any of it.

## 3. Create the repository (browser, ~1 minute)

1. Go to **https://github.com/new** (signed in as `nadeem-majeedch`).
2. **Owner**: `nadeem-majeedch`. **Repository name**: `nadeem-majeed-portfolio` — exactly this;
   the case matters in the URL and the Pages address is built from it.
3. **Description** (optional): `Academic portfolio — Department of Data Science, University of the Punjab`
4. **Visibility**: **Public**. GitHub Pages on a free account serves public repositories only.
5. Leave **all** the initialisation options **off**:
   * Add a README file — **off**
   * Add .gitignore — **off**
   * Choose a license — **off**
6. **Create repository**.

An empty repository is what you want. If any initialisation option is ticked, GitHub creates a
first commit that this local history does not contain, and the push in step 4 is rejected as
non-fast-forward. If that happens, do not force anything: delete the repository and start again,
or tell me and I will reconcile the histories.

## 4. Add the remote and push

```bash
cd /c/Users/Nadeem/Documents/Portfolio/multipage-portfolio
git status          # expect: PRIVACY_REVIEW.md modified, three reports untracked
git remote add origin https://github.com/nadeem-majeedch/nadeem-majeed-portfolio.git
git remote -v
git push -u origin main
```

Expected: `* [new branch] main -> main` and `branch 'main' set up to track 'origin/main'`.

The push prompts for credentials. Git Credential Manager on Windows opens a browser sign-in;
if it asks for a token instead, a personal access token with the `repo` scope is required
(classic) — the password alone will not work.

57 files, about 1.1 MB of text and no binaries beyond the SVGs; the push should take seconds.

Afterwards:

```bash
git status          # "Your branch is up to date with 'origin/main'."
git ls-remote --heads origin   # one line: refs/heads/main
```

## 5. Enable GitHub Pages (browser)

1. Repository → **Settings** → **Pages** (left sidebar).
2. **Source**: *Deploy from a branch*.
3. **Branch**: `main`, **Folder**: `/docs` → **Save**.
4. GitHub starts a build; the Pages panel shows the URL once it completes (usually under a minute).
   The address will be `https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/`.
5. When the certificate is issued and the panel offers it, tick **Enforce HTTPS**. Propagation can
   take from minutes to a few hours; the site works over HTTPS before then, but enforcement may
   error if clicked too early — simply retry later.

`docs/.nojekyll` is already committed, so Jekyll does not process the folder and every file is
served exactly as built.

Why `/docs` and not the repository root: the source generators, the reports and the CV live at the
root. Serving `/docs` publishes the 25 finished files and nothing else, while keeping sources and
the CV in the repository without ever exposing them over HTTP.

## 6. After the push

Run the verification sweep in `FIRST_DEPLOYMENT_CHECKLIST.md` §4. Until those URLs answer, the site
is not deployed, whatever the settings page says.

## 7. Reversing this

* **Take the site offline without losing anything**: Settings → Pages → Source: *None*. The
  repository, the commit and `docs/` stay; the URL stops serving.
* **Remove everything**: Settings → *Delete this repository*. That is irreversible and takes the
  published site with it.

Neither has been done, and neither will be done without your instruction.

## 8. Approval required

| # | Action | Who |
|---|---|---|
| 1 | Create `nadeem-majeedch/nadeem-majeed-portfolio` (public, no initialisation) | you, in the browser |
| 2 | Approve the push (`git remote add` + `git push -u origin main`) | you — I will run it on your word |
| 3 | Enable Pages (`main` / `/docs`) and HTTPS | you, in Settings, or I can guide it step by step |
| 4 | Run the post-deployment verification sweep | me, immediately after step 3 |

Nothing in steps 1–3 can be undone invisibly: a public repository and a public URL are visible the
moment they exist, including to search engines and archives.
