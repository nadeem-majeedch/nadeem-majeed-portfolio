#!/usr/bin/env node
/**
 * build.mjs — assembles the multi-page portfolio.
 *
 * Inputs   : the five JSON files in the parent folder (single source of truth),
 *            content/*.mjs (page copy), lib/blocks.mjs (renderers),
 *            assets/styles.css + assets/multipage.css + assets/site.js
 * Outputs  : every .html page, embed/*.html widgets, sitemap.xml, robots.txt,
 *            GOOGLE_SITES_IMPLEMENTATION.md
 *
 * Run:  node build.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve, relative } from 'node:path';

import { blocks as renderBlocks, makeLink, esc } from './lib/blocks.mjs';
import { gsitesDoc } from './lib/gsites.mjs';
import { SITE, NAV, ACADEMIC_NAV, FOOTER_GROUPS, PORTRAIT, LOGOS } from './content/site.mjs';
import mainPages from './content/main.mjs';
import academicPages from './content/academic.mjs';
import researchPages from './content/research.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const PARENT = resolve(ROOT, '..');
const readJSON = (f) => JSON.parse(readFileSync(join(PARENT, f), 'utf8'));

const DATA = {
  profile: readJSON('PROFILE_DATA.json'),
  publications: readJSON('PUBLICATIONS.json'),
  projects: readJSON('PROJECTS.json'),
  courses: readJSON('COURSES.json'),
  experience: readJSON('EXPERIENCE.json')
};

const main = mainPages(DATA);
const academic = academicPages(DATA);
const research = researchPages(DATA);

const ORDER = [
  main.home,
  main.about,
  main.technology,
  main.projects,
  main.aiPage,
  ...academic,
  ...research,
  main.industry,
  main.contact
];

/* ------------------------------------------------------------------ shell */
function canonical(page) {
  const path = page.out === 'index.html' ? '' : page.out;
  return SITE.baseUrl + path;
}

function navHTML(prefix, current) {
  return NAV.map((item) => {
    const classes = [item.cta ? 'nav-cta' : '', item.key === current ? 'is-active' : ''].filter(Boolean).join(' ');
    return `<a href="${prefix}${item.href}"${classes ? ` class="${classes}"` : ''}${item.key === current ? ' aria-current="page"' : ''}>${esc(item.label)}</a>`;
  }).join('\n        ');
}

function footerHTML(prefix) {
  const groups = FOOTER_GROUPS.map((g) => `<div>
          <h3>${esc(g.title)}</h3>
          <ul>
            ${g.links.map((l) => `<li><a href="${/^(https?:|mailto:)/.test(l.href) ? l.href : prefix + l.href}"${/^https?:/.test(l.href) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(l.label)}</a></li>`).join('\n            ')}
          </ul>
        </div>`).join('\n        ');

  return `<footer class="site-footer">
  <div class="shell footer-inner">
    <div class="footer-brand">
      <p class="footer-name">${esc(SITE.fullName)}</p>
      <p class="footer-role">${esc(SITE.role)} · ${esc(SITE.affiliation)}</p>
    </div>
    <div class="footer-meta">
      <p>Last content review: November 2026</p>
      <p class="footer-note">Content maintained in structured JSON; no analytics, trackers or third-party scripts.</p>
    </div>
    <div class="footer-sitemap">
        ${groups}
    </div>
    <div class="footer-affil">
      <img src="${prefix}${LOGOS.punjab.src}" alt="${esc(LOGOS.punjab.alt)}" width="${LOGOS.punjab.width}" height="${LOGOS.punjab.height}" loading="lazy">
      <span>University of the Punjab · Faculty of Computing &amp; Information Technology</span>
      <img src="${prefix}${LOGOS.pucit.src}" alt="${esc(LOGOS.pucit.alt)}" width="${LOGOS.pucit.width}" height="${LOGOS.pucit.height}" loading="lazy">
    </div>
    <div class="footer-legal">
      <p>© 2026 Muhammad Nadeem Majeed. Text and structure may be quoted with attribution.</p>
      <p>Institutional marks are the property of their respective universities and indicate affiliation only.</p>
    </div>
  </div>
</footer>`;
}

function jsonld(page) {
  const id = {
    '@type': 'Person',
    name: 'Muhammad Nadeem Majeed',
    honorificPrefix: 'Dr.',
    honorificSuffix: 'PhD, PMP',
    jobTitle: 'Associate Professor, Department of Data Science',
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'University of the Punjab',
      department: 'Department of Data Science, Faculty of Computing & Information Technology'
    },
    url: SITE.baseUrl,
    image: SITE.baseUrl + PORTRAIT.jpg,
    sameAs: [SITE.linkedin, SITE.github, SITE.scholar, SITE.credly]
  };

  const graph = [
    {
      '@type': 'WebPage',
      name: page.title,
      description: page.description,
      url: canonical(page),
      isPartOf: { '@type': 'WebSite', name: 'Dr. Muhammad Nadeem Majeed', url: SITE.baseUrl },
      about: id,
      inLanguage: 'en'
    }
  ];

  if (page.breadcrumb) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: page.breadcrumb.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.label,
        ...(c.href ? { item: SITE.baseUrl + c.href } : {})
      }))
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
}

function shell(page, ctx) {
  const prefix = '../'.repeat(page.out.split('/').length - 1);
  const link = makeLink(prefix);
  const inner = { ...ctx, prefix, link };

  let pageBlocks = page.blocks;
  if (page.subnav) {
    const key = page.out === 'academic.html' ? 'academic' : page.out.replace('academic/', '').replace('.html', '');
    pageBlocks = [
      pageBlocks[0],
      {
        k: 'subnav',
        label: 'Academic profile',
        items: ACADEMIC_NAV.map((n) => ({ href: n.href, label: n.label, current: n.key === key }))
      },
      ...pageBlocks.slice(1)
    ];
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="keywords" content="${esc((page.keywords ? page.keywords + ', ' : '') + SITE.keywords)}">
<meta name="author" content="Muhammad Nadeem Majeed">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="${SITE.themeColor}">
<link rel="canonical" href="${canonical(page)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Dr. Muhammad Nadeem Majeed">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical(page)}">
<meta property="og:locale" content="en_GB">
<meta property="og:image" content="${SITE.baseUrl}${PORTRAIT.jpg}">
<meta property="og:image:alt" content="${esc(PORTRAIT.alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE.baseUrl}${PORTRAIT.jpg}">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<link rel="icon" href="${prefix}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${prefix}assets/styles.css">
<link rel="stylesheet" href="${prefix}assets/multipage.css">
<script type="application/ld+json">
${jsonld(page)}
</script>
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>

<header class="site-header">
  <div class="shell header-inner">
    <a class="brand" href="${prefix}index.html" aria-label="Dr. Muhammad Nadeem Majeed — home">
      <span class="brand-mark" aria-hidden="true">MNM</span>
      <span class="brand-text">
        <strong>Dr. Muhammad Nadeem Majeed</strong>
        <span>Data Science · AI · University of the Punjab</span>
      </span>
    </a>
    <nav class="site-nav" id="siteNav" aria-label="Primary">
        ${navHTML(prefix, page.nav)}
    </nav>
    <button class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="siteNav" aria-label="Open menu">
      <span></span><span></span>
    </button>
  </div>
</header>

<main id="main">
${renderBlocks(pageBlocks, inner)}
</main>

${footerHTML(prefix)}

<button class="to-top" id="toTop" aria-label="Back to top" hidden>↑</button>
<script src="${prefix}assets/site.js" defer></script>
</body>
</html>
`;
}

/* ----------------------------------------------------------------- output */
function write(rel, content) {
  const full = join(ROOT, rel);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content, 'utf8');
  return Buffer.byteLength(content);
}

const written = new Map();
ORDER.forEach((page) => {
  written.set(page.out, write(page.out, shell(page, { data: DATA, site: SITE, portrait: PORTRAIT })));
});

/* ----------------------------------------------------------------- widgets */
const css = readFileSync(join(ROOT, 'assets/styles.css'), 'utf8') + '\n' + readFileSync(join(ROOT, 'assets/multipage.css'), 'utf8');
const js = readFileSync(join(ROOT, 'assets/site.js'), 'utf8');

function widget(out, title, bodyBlocks, heading) {
  const ctx = { data: DATA, site: SITE, portrait: null, prefix: '', link: makeLink('') };
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="${SITE.themeColor}">
<link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
<style>
${css}
</style>
</head>
<body class="is-widget">
<main>
  <h1 class="visually-hidden">${esc(heading)}</h1>
  <div class="shell widget-shell">
${renderBlocks(bodyBlocks, ctx)}
  </div>
</main>
<script>
${js}
</script>
</body>
</html>
`;
  written.set(out, write(out, html));
}

widget(
  'embed/projects.html',
  'Projects — Dr. Muhammad Nadeem Majeed',
  [{ k: 'projects', filter: true, detail: false }],
  'Technology projects, filterable by domain'
);
widget(
  'embed/publications.html',
  'Publications — Dr. Muhammad Nadeem Majeed',
  [{ k: 'pubs' }],
  'Research publications, searchable and filterable'
);

/* ------------------------------------------------------- sitemap & robots */
const today = '2026-11-26';
const priority = (page) => (page.out === 'index.html' ? '1.0' : page.nav === 'contact' ? '0.7' : page.out.startsWith('academic/') ? '0.7' : '0.8');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ORDER.map((p) => `  <url>
    <loc>${canonical(p)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.out === 'research.html' || p.out === 'projects.html' ? 'monthly' : 'yearly'}</changefreq>
    <priority>${priority(p)}</priority>
  </url>`).join('\n')}
</urlset>
`;
write('sitemap.xml', sitemap);

write(
  'robots.txt',
  `# Dr. Muhammad Nadeem Majeed — professional portfolio
User-agent: *
Allow: /
Disallow: /embed/

Sitemap: ${SITE.baseUrl}sitemap.xml
`
);

/* ------------------------------------------- Google Sites implementation doc */
const problems = [];

const GS_NAMES = {
  'index.html': 'Home',
  'about.html': 'About',
  'technology.html': 'Technology & Expertise',
  'projects.html': 'Projects',
  'ai-innovation.html': 'AI & Innovation',
  'academic.html': 'Academic Profile',
  'academic/education.html': 'Education & Qualifications',
  'academic/experience.html': 'Professional Experience',
  'academic/teaching.html': 'Teaching & Courses',
  'academic/supervision.html': 'Student Supervision',
  'academic/leadership.html': 'Academic Leadership',
  'academic/certifications.html': 'Certifications & Achievements',
  'research.html': 'Research & Publications',
  'industry.html': 'Industry Collaboration',
  'contact.html': 'Contact'
};
ORDER.forEach((p) => {
  if (!GS_NAMES[p.out]) problems.push(`no Google Sites page name for ${p.out}`);
  p.gsitesName = p.gsitesName || GS_NAMES[p.out];
});
write('GOOGLE_SITES_IMPLEMENTATION.md', gsitesDoc(ORDER, SITE, DATA));

/* ------------------------------------------------------------- validation */
// (Declared before the Google Sites document, which validates page names.)

// Content checks mirrored from the single-page build.
const pubIds = DATA.publications.publications.map((p) => p.id);
if (new Set(pubIds).size !== pubIds.length) problems.push('PUBLICATIONS.json: duplicate ids');
if (DATA.publications.meta.count !== pubIds.length) problems.push('PUBLICATIONS.json: meta.count mismatch');
if (!DATA.projects.projects.length) problems.push('PROJECTS.json: no projects');
if (!DATA.courses.groups.length) problems.push('COURSES.json: no groups');
if (!DATA.experience.appointments.length) problems.push('EXPERIENCE.json: no appointments');

// Every page must have exactly one h1 and a unique title.
const titles = new Map();
ORDER.forEach((page) => {
  const html = readFileSync(join(ROOT, page.out), 'utf8');
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) problems.push(`${page.out}: expected exactly one <h1>, found ${h1s}`);
  if (titles.has(page.title)) problems.push(`${page.out}: duplicate <title> with ${titles.get(page.title)}`);
  titles.set(page.title, page.out);
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  if (desc.length < 80) problems.push(`${page.out}: meta description too short (${desc.length})`);
  if (desc.length > 320) problems.push(`${page.out}: meta description too long (${desc.length})`);
});

// Internal links and asset references must resolve to a generated file or an
// existing asset. External links are not fetched (no network in the build).
const checked = new Set();
ORDER.forEach((page) => {
  const html = readFileSync(join(ROOT, page.out), 'utf8');
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  refs.forEach((ref) => {
    if (/^(https?:|mailto:|tel:|#|data:)/.test(ref)) return;
    const pathPart = ref.split('#')[0].split('?')[0];
    if (!pathPart) return;
    const target = resolve(ROOT, dirname(page.out), pathPart);
    const rel = relative(ROOT, target).split('\\').join('/');
    if (!existsSync(target)) problems.push(`${page.out}: broken reference "${ref}"`);
    checked.add(rel);
  });
});

// Sitemap must list every indexable page.
const sitemapText = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8');
ORDER.forEach((p) => {
  if (!sitemapText.includes(canonical(p))) problems.push(`sitemap.xml: missing ${p.out}`);
});

/* ------------------------------------------------------------------ report */
const kb = (n) => (n / 1024).toFixed(1) + ' KB';
const total = [...written.values()].reduce((a, b) => a + b, 0);
const words = ORDER.reduce((n, p) => {
  const html = readFileSync(join(ROOT, p.out), 'utf8');
  const text = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ');
  return n + text.split(/\s+/).filter(Boolean).length;
}, 0);

console.log('Pages');
ORDER.forEach((p) => console.log(`  ${p.out.padEnd(34)} ${kb(written.get(p.out)).padStart(8)}`));
console.log(`  ${'embed/projects.html'.padEnd(34)} ${kb(written.get('embed/projects.html')).padStart(8)}`);
console.log(`  ${'embed/publications.html'.padEnd(34)} ${kb(written.get('embed/publications.html')).padStart(8)}`);
console.log('');
console.log('Content');
console.log('  publications :', pubIds.length);
console.log('  projects     :', DATA.projects.projects.length);
console.log('  course groups:', DATA.courses.groups.length);
console.log('  appointments :', DATA.experience.appointments.length);
console.log('  pages        :', ORDER.length, '+ 2 embed widgets');
console.log('  body words   :', words.toLocaleString('en-US'));
console.log('  total bytes  :', kb(total));
console.log('  internal refs checked:', checked.size);
console.log('');

if (problems.length) {
  console.error('Problems found:');
  [...new Set(problems)].forEach((p) => console.error('  - ' + p));
  process.exitCode = 1;
} else {
  console.log('OK — no structural problems detected.');
}
