/* ==========================================================================
   lib/gsites.mjs — turns the same page/block model into a Google Sites
   insertion document. Nothing here is hand-maintained: the copy in
   GOOGLE_SITES_IMPLEMENTATION.md is exactly the copy on the static pages.
   ========================================================================== */

const q = (s) => '> ' + String(s);

function joinList(items) {
  return items.map((i) => `- ${i}`).join('\n');
}

/* ------------------------------------------------------------ page helpers */

/** Parent page in the Google Sites Pages panel. */
function parentOf(out) {
  if (out === 'index.html') return '— (homepage)';
  if (out.startsWith('academic/')) return 'Academic Profile';
  return '— (top level)';
}

/** Full published path, derived from the static output path. */
function urlPath(out) {
  if (out === 'index.html') return '/';
  return '/' + out.replace(/\.html$/, '');
}

/** The single segment typed into Page properties → Advanced → Custom path. */
function customPath(out) {
  if (out === 'index.html') return '(homepage — leave the default path)';
  return out.replace(/\.html$/, '').split('/').pop();
}

/** Human label for a top-level block, used in the per-page section sequence. */
function sectionLabel(b) {
  switch (b.k) {
    case 'homeHero': return 'Hero (headline, intro, buttons, quick facts)';
    case 'pageHero': return `Page header — ${b.title}`;
    case 'section': return b.h2 || b.eyebrow || 'Section';
    case 'stats': return 'Statistics strip';
    case 'cta': return 'Closing banner';
    case 'pubs': return 'Publication explorer (embedded widget + native fallback tables)';
    case 'projects': return b.filter ? 'Project explorer (embedded widget)' : 'Project listing';
    case 'subnav': return 'Academic sub-navigation';
    case 'pager': return 'Page footer links';
    case 'table': return b.caption ? `Table — ${b.caption}` : 'Table';
    case 'timeline': return 'Appointment timeline';
    case 'yearRows': return 'Qualification list';
    case 'cards': return 'Card grid';
    case 'identities': return 'Three-identity columns';
    case 'courses': return 'Course catalogue';
    case 'pagelinks': return 'Related-page cards';
    case 'dl': return 'Detail rows';
    case 'notice': return 'Callout';
    default: return null;
  }
}

function sectionsOf(page) {
  return page.blocks.map(sectionLabel).filter(Boolean);
}

/** Every button declared by the page model (hero + closing banner actions). */
function buttonsOf(page) {
  const found = [];
  const walk = (list) => list.forEach((b) => {
    if (Array.isArray(b.actions)) b.actions.forEach((a) => found.push(a));
    if (Array.isArray(b.blocks)) walk(b.blocks);
  });
  walk(page.blocks);
  const seen = new Set();
  return found.filter((a) => {
    const key = a.label + '|' + a.href;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function destType(href) {
  if (/^mailto:/.test(href)) return 'Email — `mailto:` link';
  if (/^tel:/.test(href)) return 'Phone — `tel:` link';
  if (/\.pdf($|\?)/i.test(href)) return 'File — upload the PDF (Insert → Drive) or link to the file on your host';
  if (/^https?:/.test(href)) return 'External — tick **Open in new tab**';
  if (href.includes('#')) return 'Internal section — link to the page, then add the anchor';
  return 'Internal page — **Insert → Link → Pages in this site**';
}

/** Per-page banner / imagery guidance. */
function bannerAdvice(page) {
  const note = String(page.images || 'None.');
  if (page.out === 'index.html') {
    return 'One image only: the portrait in the right-hand hero column. Upload `assets/portrait.jpg` (4:5, at least 1200 px tall) if a photograph exists; otherwise insert `assets/monogram.svg` at about 120 px wide. No banner, no stock photography.';
  }
  if (page.out === 'projects.html' || page.out === 'research.html') {
    return 'No banner image. These pages begin with the embedded explorer; keep the header text-only on white. A hero photograph here would compete with the widget and break the visual rhythm of the rest of the site.';
  }
  if (page.out === 'academic.html') {
    return 'No banner image. White background with the H1 and lede, then the six academic cards. The hierarchy is communicated by the sub-navigation, not by artwork.';
  }
  if (page.out === 'contact.html') {
    return 'No banner image. The closing dark band (`#0B1A2F`) carries the call to action; everything above it should stay quiet.';
  }
  if (/^None/.test(note)) {
    return 'None — this page is typographic by design. If you want visual separation, use a full-width section background in `#F4F6F8` or `#0B1A2F`; do not add stock imagery.';
  }
  return note;
}

/* ---------------------------------------------------------------- renderer */

function blockGS(b, out, ctx) {
  switch (b.k) {
    case 'pageHero': {
      out.push(`**Page title (H1):** ${b.title}${b.postnominal ? ' ' + b.postnominal : ''}\n`);
      if (b.eyebrow) out.push(`**Eyebrow / kicker:** ${b.eyebrow}\n`);
      if (b.lede) out.push(`**Subtitle (intro paragraph):**\n\n${q(b.lede)}\n`);
      if (b.actions && b.actions.length) {
        out.push(`**Buttons:** ${b.actions.map((a) => `\`${a.label}\` → ${a.href}`).join(' · ')}\n`);
      }
      if (b.facts && b.facts.length) {
        out.push(`**Right-hand summary (use a 3-row, 2-column layout):**\n\n| Value | Label |\n| --- | --- |\n${b.facts.map((f) => `| ${f.v} | ${f.k} |`).join('\n')}\n`);
      }
      return;
    }
    case 'homeHero': {
      out.push(`**Hero headline (H1):** ${b.lines.join(' ')}${b.postnominal ? ' ' + b.postnominal : ''}\n`);
      out.push(`**Eyebrow:** ${b.eyebrow}\n`);
      out.push(`**Strapline:** ${b.title}\n`);
      out.push(`**Intro paragraph:**\n\n${q(b.intro)}\n`);
      out.push(`**Buttons:** ${b.actions.map((a) => `\`${a.label}\` → ${a.href}`).join(' · ')}\n`);
      out.push(`**Credential lines (small text under the buttons):**\n\n${joinList(b.standing)}\n`);
      out.push(`**Image:** 2-column layout, text left, portrait right. Use \`assets/portrait.jpg\` (4:5) when available; otherwise the monogram in \`assets/monogram.svg\`.\n`);
      out.push(`**Quick facts (right column, under the image):**\n\n${joinList(b.facts.map((f) => `**${f.k}:** ${f.v}`))}\n`);
      out.push(`**Statistics strip (4-column layout):**\n\n${joinList(b.stats.map((s) => `**${s.value}** — ${s.label} (${s.note})`))}\n`);
      return;
    }
    case 'section': {
      if (b.eyebrow || b.h2) {
        out.push(`### ${b.h2 || b.eyebrow}\n`);
        if (b.eyebrow && b.h2) out.push(`*Eyebrow:* ${b.eyebrow}\n`);
      }
      if (b.lede) out.push(`${q(b.lede)}\n`);
      if (b.aside) {
        out.push(`> Layout: two columns — left sidebar (\`${b.aside.title || 'sidebar'}\`), right main text.\n`);
      }
      (b.blocks || []).forEach((inner) => blockGS(inner, out, ctx));
      return;
    }
    case 'p': out.push(`${q(b.text)}\n`); return;
    case 'prose': out.push(b.items.map((t) => q(t)).join('\n\n') + '\n'); return;
    case 'ul': out.push(joinList(b.items) + '\n'); return;
    case 'quote': out.push(`> *"${b.text}"*${b.cite ? ` — ${b.cite}` : ''}\n`); return;
    case 'cards': {
      out.push(`**Layout:** ${b.cols || 3}-column card grid. Each card: heading + body${b.items.some((c) => c.list) ? ' + bullet list' : ''}.\n`);
      b.items.forEach((c, i) => {
        out.push(`${i + 1}. **${c.title}**${c.meta ? ` *(${c.meta})*` : ''}${c.body ? ` — ${c.body}` : ''}`);
        if (c.list) out.push('   ' + c.list.join(' · '));
        if (c.href) out.push(`   Link: ${c.linkLabel || 'Open'} → ${c.href}`);
      });
      out.push('');
      return;
    }
    case 'identities': {
      out.push('**Layout:** three-column layout, one column per identity, each with a link at the bottom.\n');
      b.items.forEach((i, n) => {
        out.push(`${n + 1}. **${i.title}** — ${i.body}  \n   Tags: ${i.tags.join(' · ')}  \n   Link: ${i.cta} → ${i.href}`);
      });
      out.push('');
      return;
    }
    case 'stats':
      out.push(`**Layout:** statistics strip (4 columns).\n\n| Value | Label | Note |\n| --- | --- | --- |\n${b.items.map((s) => `| ${s.value} | ${s.label} | ${s.note || ''} |`).join('\n')}\n`);
      return;
    case 'table':
      out.push(`**Insert a table (${b.head.length} columns).** ${b.caption || ''}\n`);
      out.push(`| ${b.head.join(' | ')} |\n| ${b.head.map(() => '---').join(' | ')} |\n${b.rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}\n`);
      if (b.note) out.push(`*Footnote:* ${b.note}\n`);
      return;
    case 'dl':
      out.push(`**Layout:** two-column rows.\n\n| Field | Detail |\n| --- | --- |\n${b.rows.map((r) => `| ${r.k} | ${String(r.v).replace(/\|/g, '\\|')} |`).join('\n')}\n`);
      return;
    case 'notice':
      out.push(`**Callout / text box${b.tone === 'warn' ? ' (highlight colour)' : ''}:**${b.title ? ` **${b.title}**` : ''} ${b.text}\n`);
      return;
    case 'proseList':
      out.push(b.items.map((i) => `- **${i.h}** — ${i.p}`).join('\n') + '\n');
      return;
    case 'timeline':
      out.push('**Layout:** two-column rows — left column period, right column role and bullets.\n');
      b.items.forEach((a) => {
        out.push(`- **${a.period} — ${a.role}**, ${a.org}${a.unit ? ` (${a.unit})` : ''}`);
        (a.points || []).forEach((p) => out.push(`  - ${p}`));
      });
      out.push('');
      return;
    case 'yearRows':
      out.push('**Layout:** two-column rows — left column year, right column qualification.\n');
      b.items.forEach((r) => {
        out.push(`- **${r.year} — ${r.title}**, ${r.inst}${r.note ? `. *${r.note}*` : ''}${r.fields ? `. ${r.fields}` : ''}`);
      });
      out.push('');
      return;
    case 'pagelinks':
      out.push('**Layout:** card grid, each card links to the page named.\n');
      b.items.forEach((p) => out.push(`- **${p.title}** — ${p.desc}  \n  Link: ${p.more || 'Open'} → ${p.href}`));
      out.push('');
      return;
    case 'cta':
      out.push(`**Banner (dark background) — H2:** ${b.title}\n`);
      if (b.text) out.push(q(b.text) + '\n');
      out.push(`**Buttons (right side of banner):** ${(b.actions || []).map((a) => `\`${a.label}\` → ${a.href}`).join(' · ')}\n`);
      return;
    case 'projects': {
      const PJ = ctx.data.projects;
      let items = PJ.projects.slice();
      if (b.featured) items = items.filter((p) => p.featured);
      if (b.category) items = items.filter((p) => p.category === b.category);
      if (b.ids) items = b.ids.map((id) => items.find((p) => p.id === id)).filter(Boolean);
      if (b.limit) items = items.slice(0, b.limit);
      if (b.filter) {
        out.push(`**Embed the Projects explorer** (search/filter is not possible in native Google Sites):\n\n\`\`\`\nInsert → Embed → By URL → ${ctx.site.baseUrl}embed/projects.html\n\`\`\`\n`);
        out.push(`Set the embed height to **about 1500 px** on desktop. On the mobile view Google Sites clips fixed-height embeds; see \`WIDGET_HOSTING_GUIDE.md\` for the height trade-off.\n`);
        out.push(`**Fallback content (in case the embed is unavailable)** — a static listing of the same projects:\n`);
      }
      items.forEach((p) => out.push(`- **${p.name}** (${p.type}) — ${p.summary}  \n  Status: ${p.status}${p.repo ? `  \n  Repository: ${p.repo}` : ''}`));
      out.push('');
      return;
    }
    case 'pubs': {
      out.push(`**Embed the Publications explorer** (search, year and type filtering):\n\n\`\`\`\nInsert → Embed → By URL → ${ctx.site.baseUrl}embed/publications.html\n\`\`\`\n`);
      out.push(`Suggested height: **1400 px** desktop / **1600 px** mobile. The widget holds all ${ctx.data.publications.publications.length} records and shows 10 at a time.\n`);
      out.push(`**Native alternative:** create the four sub-pages (Journal Articles, Conference Publications, Book Chapters, Other Research Contributions) and insert a table on each using the rows below. This loses search but is fully indexable by Google.\n`);
      const byType = { journal: 'Journal Articles', conference: 'Conference Publications', book_chapter: 'Book Chapters' };
      Object.keys(byType).forEach((t) => {
        const list = ctx.data.publications.publications.filter((p) => p.type === t);
        out.push(`\n<details><summary>${byType[t]} — ${list.length} records (click to expand the table rows)</summary>\n`);
        out.push(`| Year | Title | Authors | Venue | DOI / Link |\n| --- | --- | --- | --- | --- |`);
        list.forEach((p) => {
          out.push(`| ${p.year || 'n.d.'} | ${p.title.replace(/\|/g, '\\|')} | ${(p.authors || 'Not recorded in source').replace(/\|/g, '\\|')} | ${(p.venue + (p.volume ? ', ' + p.volume : '')).replace(/\|/g, '\\|')} | ${p.doi ? 'doi:' + p.doi : p.url || '—'} |`);
        });
        out.push('\n</details>\n');
      });
      return;
    }
    case 'courses':
      out.push('**Layout:** two-column card grid, one card per course group.\n');
      ctx.data.courses.groups.forEach((g) => {
        out.push(`- **${g.title}** — ${g.blurb}`);
        g.courses.forEach((c) => out.push(`  - ${c.name} (${c.level}) — ${c.topics}${c.repo ? ` — ${c.repo}` : ''}`));
      });
      out.push('');
      return;
    case 'pager':
      out.push(`**Page footer links:** ${[b.prev, b.next].filter(Boolean).map((x) => `${x.label} → ${x.href}`).join(' · ')}\n`);
      return;
    case 'subnav':
      out.push(`**Sub-navigation:** ${b.items.map((i) => i.label).join(' · ')}\n`);
      return;
    default:
      return;
  }
}

/* -------------------------------------------------------------------- doc */

export function gsitesDoc(pages, site, data) {
  const out = [];

  out.push(`# Google Sites implementation — page by page\n`);
  out.push(`This document is **generated** by \`build.mjs\` from the same block model that renders the static site (\`lib/blocks.mjs\`), so the copy below is exactly the copy that appears at the static build. Do not edit this file by hand: change \`content/*.mjs\` and rebuild.\n`);
  out.push(`It is the working script for building the site in the Google Sites editor: one section per page, in navigation order, with the page name, URL path, layout, section sequence, banners, copy and links for each.\n`);

  out.push(`## How to use this document\n`);
  out.push(`1. **Do the global setup once** (next section): theme colours, fonts, header, footer, page properties.
2. **Create every page first** using the *Page index* below — names and hierarchy only, no content yet. Creating pages first means every "Pages in this site" link can be made on the first pass.
3. **Then work page by page** (sections 1–15). For each page: paste the copy, set the layout named in the section, wire the links, and set the page description in *Page properties*.
4. **Add the two embeds last** (Projects and Research). They need an HTTPS address for the widget files — see \`WIDGET_HOSTING_GUIDE.md\`.
5. **Publish only when** \`GOOGLE_SITES_PAGE_CHECKLIST.md\` is fully ticked and the mobile preview of every page has been checked.
`);

  out.push(`**Conventions used below**\n`);
  out.push(`- Anything in a blockquote (\`>\`) or a bullet list is **final copy** — paste it verbatim, do not rewrite or summarise it.
- Anything in \`backticks\` after a button label is a **destination**, not text to display.
- A target ending in \`.html\` or containing \`#\` is a page in this site — create it with **Insert → Link → Pages in this site**.
- A target starting with \`http\` is external; tick **Open in new tab**.
- "2-column", "3-column card grid" and "statistics strip" mean Google Sites *Layouts* (Insert → Layouts). They stack on mobile by themselves — never fake them with a table.
- Dark bands are a section background in \`#0B1A2F\` with white text. Light bands are \`#F4F6F8\`.
`);

  /* ------------------------------------------------------ global settings */
  out.push(`\n---\n\n## Global setup (do this once, before any page)\n`);
  out.push(`| Setting | Value | Where |\n| --- | --- | --- |\n| Site name | ${site.name} | Settings → Site name |\n| Site description | Associate Professor of Data Science at the University of the Punjab. AI, machine learning and AI security research, teaching and supervision. | Settings → Search settings |\n| Background | \`#FFFFFF\` | Theme → Custom → Background |\n| Primary text | \`#16202E\` | Theme → Custom → Text |\n| Accent / links | \`#0E6F6C\` | Theme → Custom → Accent 1 |\n| Secondary accent | \`#A8863C\` | Theme → Custom → Accent 2 |\n| Dark sections | \`#0B1A2F\` | Section background |\n| Body font | Roboto (or Inter if offered) | Theme → Fonts |\n| Heading font | Lato or Google Sans (or Inter Tight if offered) | Theme → Fonts |\n| Navigation | Top (horizontal), all pages shown | Settings → Navigation |\n| Logo | \`assets/monogram.svg\`, or the text "MNM" in a navy square | Header → Logo |\n| Favicon | \`assets/favicon.svg\` | Settings → Brand images → Favicon |\n| Search | On | Settings → Search settings |\n`);
  out.push(`**Header:** the site name on the left, the nine top-level pages on the right, *Contact* styled as a button (nav link → *Button*). Google Sites renders the navigation itself — do not rebuild it as text links.\n`);
  out.push(`**Footer:** Google Sites cannot repeat one footer across all pages. Use *Settings → Footer* if your edition offers it; otherwise add the same short footer section to the five most-visited pages (Home, About, Academic Profile, Research, Contact) and rely on the navigation elsewhere. The full four-column footer copy is in the static site and in \`GOOGLE_SITES_PUBLICATION_GUIDE.md\`.\n`);
  out.push(`**Page descriptions:** every page below shows a *Page description (SEO)* line. Paste it into *Pages → ⋮ → Properties → Description*. Google uses it for the search snippet.\n`);

  /* ----------------------------------------------------------- page index */
  out.push(`\n---\n\n## Page index\n`);
  out.push(`Create these fifteen pages in this order. Indentation is the hierarchy: drag a page onto its parent in the **Pages** panel, or use **⋮ → Add subpage**.\n`);
  out.push(`| # | Google Sites page name | Level | Suggested URL path | Sections |\n| --- | --- | --- | --- | --- |`);
  pages.forEach((page, i) => {
    const gsName = page.gsitesName || page.navLabel || page.title.replace(/\s+—.*$/, '');
    const level = page.out === 'index.html' ? 'Homepage' : page.out.startsWith('academic/') ? '↳ under Academic Profile' : 'Top level';
    out.push(`| ${i + 1} | ${gsName} | ${level} | \`${urlPath(page.out)}\` | ${sectionsOf(page).length} |`);
  });
  out.push('');
  out.push(`> \`academic/education\` and its five siblings are **not** separate top-level pages: create them as subpages of *Academic Profile* so they appear in the Academic dropdown and inherit the \`/academic/\` URL prefix.\n`);
  out.push(`> Set each page's path in *⋮ → Properties → Advanced → Custom path*. Google Sites accepts a single lowercase segment there (letters, digits, hyphens) and builds the full path from the hierarchy. The *Suggested URL path* column is what the published address should end with — confirm it in the address bar after publishing.\n`);

  /* ------------------------------------------------------- per-page docs */
  pages.forEach((page, i) => {
    const gsName = page.gsitesName || page.navLabel || page.title.replace(/\s+—.*$/, '');
    const url = site.baseUrl + page.out;
    const sections = sectionsOf(page);
    const buttons = buttonsOf(page);

    out.push(`\n---\n\n## ${i + 1}. ${gsName}\n`);

    out.push(`| Field | Value |\n| --- | --- |\n| Google Sites page name | **${gsName}** |\n| Navigation label | ${page.navLabel || gsName} |\n| Hierarchy | ${parentOf(page.out)} |\n| Suggested URL path | \`${urlPath(page.out)}\` |\n| Custom path to type | \`${customPath(page.out)}\` |\n| Static reference | ${url} |\n| Layout | ${page.layout || 'Page header, then stacked sections'} |\n| Sections on this page | ${sections.length} |\n`);
    out.push(`**Page description (SEO) — paste into Page properties:**\n\n${q(page.description)}\n`);

    out.push(`### Section sequence\n`);
    out.push(sections.map((s, n) => `${n + 1}. ${s}`).join('\n') + '\n');
    out.push(`> Paste in this order, top to bottom. Each section below follows the same order.\n`);

    if (buttons.length) {
      out.push(`### Buttons on this page\n`);
      out.push(`| Button label | Destination | Link type |\n| --- | --- | --- |`);
      buttons.forEach((b) => out.push(`| ${b.label} | \`${b.href}\` | ${destType(b.href)} |`));
      out.push('');
    }

    out.push(`### Banner and imagery\n`);
    out.push(`${bannerAdvice(page)}\n`);

    out.push(`### Copy\n`);
    const body = [];
    page.blocks.forEach((b) => blockGS(b, body, { site, data }));
    out.push(body.join('\n'));
    out.push(`\n**Images on this page:** ${page.images || 'none — this page is typographic. Do not add stock photography.'}`);
    out.push(`\n**Links on this page:**\n`);
    (page.links || []).forEach((l) => out.push(`- [${l.label}](${l.href})`));
  });

  return out.join('\n') + '\n';
}
