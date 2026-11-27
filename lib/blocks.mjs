/* ==========================================================================
   lib/render.mjs — one block model, two renderers.
   "html"   -> the static multi-page site
   "gsites" -> the page-by-page Google Sites insertion document
   ========================================================================== */

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (v) => (v === null || v === undefined ? '' : String(v).replace(/[&<>"']/g, (c) => ESC[c]));

/** Absolute-or-relative link resolution for pages at any depth. */
export function makeLink(prefix) {
  return (href) => {
    if (!href) return '';
    if (/^(https?:|mailto:|tel:|#)/.test(href)) return href;
    return prefix + href.replace(/^\//, '');
  };
}

/* ------------------------------------------------------------------ atoms */
function btn(a, link) {
  const cls = { primary: 'btn-primary', gold: 'btn-gold', ghost: 'btn-ghost', light: 'btn-outline-light', quiet: 'btn-quiet' }[a.style || 'ghost'];
  const dl = a.download ? ' download' : '';
  const ext = /^https?:/.test(a.href) ? ' target="_blank" rel="noopener noreferrer"' : '';
  return `<a class="btn ${cls}" href="${esc(link(a.href))}"${dl}${ext}>${esc(a.label)}</a>`;
}
function buttons(actions, link) {
  if (!actions || !actions.length) return '';
  return `<div class="hero-actions">${actions.map((a) => btn(a, link)).join('')}</div>`;
}

/* --------------------------------------------------------------- blocks */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** ISO date (YYYY-MM-DD) to a readable form; anything else is passed through. */
function fmtDate(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || '';
  const [y, m, d] = iso.split('-');
  return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`;
}

function block(b, ctx) {
  const { link } = ctx;
  switch (b.k) {
    /* ---------- page header ---------- */
    case 'pageHero': {
      const crumbs = b.breadcrumb
        ? `<nav class="breadcrumb" aria-label="Breadcrumb">${b.breadcrumb
            .map((c, i) => (i === b.breadcrumb.length - 1
              ? `<span aria-current="page">${esc(c.label)}</span>`
              : `<a href="${esc(link(c.href))}">${esc(c.label)}</a><span aria-hidden="true">/</span>`))
            .join('')}</nav>`
        : '';
      const facts = b.facts && b.facts.length
        ? `<div class="page-hero-aside">${b.facts.map((f) => `<div class="hero-chip"><strong>${esc(f.v)}</strong>${esc(f.k)}</div>`).join('')}</div>`
        : '';
      return `<section class="page-hero${b.dark ? ' is-dark' : ''}">
  <div class="shell">
    ${crumbs}
    <div class="page-hero-inner">
      <div>
        ${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}
        <h1>${esc(b.title)}${b.postnominal ? ` <span class="postnominal">${esc(b.postnominal)}</span>` : ''}</h1>
        ${b.lede ? `<p class="lede">${esc(b.lede)}</p>` : ''}
        ${buttons(b.actions, link)}
      </div>
      ${facts}
    </div>
  </div>
</section>`;
    }

    /* ---------- home hero ---------- */
    case 'homeHero': {
      const p = ctx.portrait;
      const portrait = p
        ? `<picture>
          <source srcset="${esc(link(p.webp))}" type="image/webp">
          <img src="${esc(link(p.jpg))}" alt="${esc(p.alt)}" width="${p.width}" height="${p.height}" fetchpriority="high" decoding="async">
        </picture>`
        : `<div class="portrait-fallback"><img src="${esc(link('assets/monogram.svg'))}" alt="" width="220" height="220"><p>Portrait placeholder</p><span>Add <code>assets/portrait.jpg</code> to replace</span></div>`;
      const roleLine = (b.role || '').split('|').map((s) => s.trim()).filter(Boolean);
      return `<section class="hero" id="home">
  <div class="shell hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">${esc(b.eyebrow)}</p>
      <h1>${b.lines.map((l, i) => `<span${i === b.lines.length - 1 ? ' class="h1-accent"' : ''}>${esc(l)}</span>`).join('')}</h1>
      ${b.postnominal ? `<p class="postnominal">${esc(b.postnominal)}</p>` : ''}
      ${roleLine.length ? `<p class="hero-title">${roleLine.map((s) => esc(s)).join('<span class="sep" aria-hidden="true">|</span>')}</p>` : ''}
      <p class="hero-intro">${esc(b.intro)}</p>
      ${buttons(b.actions, link)}
      <ul class="hero-standing">${(b.standing || []).map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
    </div>
    <div class="hero-aside">
      <figure class="portrait${p ? '' : ' is-fallback'}"${p ? '' : ' aria-hidden="true"'}>${portrait}</figure>
      ${p && b.caption ? `<p class="portrait-caption"><strong>${esc(b.caption.name)}</strong><span>${esc(b.caption.role)}</span></p>` : ''}
      <div class="hero-facts">${(b.facts || []).map((f) => `<div><span class="fact-k">${esc(f.k)}</span><span class="fact-v">${esc(f.v)}</span></div>`).join('')}</div>
    </div>
  </div>
  <div class="shell"><dl class="stat-strip">${(b.stats || []).map((s) => `<div><dd class="stat-value${String(s.value).length > 4 ? ' is-text' : ''}">${esc(s.value)}</dd><dt class="stat-label">${esc(s.label)}</dt><span class="stat-note">${esc(s.note)}</span></div>`).join('')}</dl></div>
</section>`;
    }

    /* ---------- about: photograph + copy ---------- */
    case 'aboutMedia': {
      const p = ctx.portrait;
      return `<div class="about-media">
      <figure class="about-portrait">
        <div class="about-portrait-frame">
        ${p ? `<picture>
          <source srcset="${esc(link(p.webp))}" type="image/webp">
          <img src="${esc(link(p.jpg))}" alt="${esc(p.alt)}" width="${p.width}" height="${p.height}" loading="lazy" decoding="async">
        </picture>` : `<img src="${esc(link('assets/monogram.svg'))}" alt="" width="220" height="220">`}
        </div>
        <figcaption>${esc(b.caption || '')}</figcaption>
      </figure>
      <div class="about-media-body">
        ${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}
        ${b.h2 ? `<h2>${esc(b.h2)}</h2>` : ''}
        ${blocks(b.blocks, ctx)}
      </div>
    </div>`;
    }

    /* ---------- institutional affiliation ---------- */
    case 'affiliation': {
      return `<div class="affiliation">${(b.items || []).map((i) => `<div class="affil-card">
        <span class="affil-logo${i.plate === 'dark' ? ' is-dark' : ''}"><img src="${esc(link(i.logo))}" alt="${esc(i.alt)}" width="${i.width || 78}" height="${i.height || 78}" loading="lazy" decoding="async"></span>
        <div>
          <p class="affil-role">${esc(i.role)}</p>
          <h3>${esc(i.name)}</h3>
          <p>${esc(i.body)}</p>
        </div>
      </div>`).join('')}</div>${b.note ? `<p class="affil-note">${esc(b.note)}</p>` : ''}`;
    }

    /* ---------- Credly badge gallery ---------- */
    case 'badges': {
      const list = b.items || [];
      const shown = b.limit ? list.slice(0, b.limit) : list;
      const cards = shown.map((x) => {
        const expiry = x.expires ? ` · Expires ${fmtDate(x.expires)}` : '';
        const expired = x.expires && x.expires < '2026-11-27';
        return `<a class="badge-card" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">
        <div class="badge-art">
          <img src="${esc(link(x.img))}" alt="${esc(x.title)} badge issued by ${esc(x.issuer)}" width="200" height="200" loading="lazy" decoding="async">
          <span class="badge-verified">Verified</span>
        </div>
        <h3 class="badge-title">${esc(x.title)}</h3>
        <p class="badge-issuer">${esc(x.issuer)}</p>
        <p class="badge-date"${expired ? ' data-state="expired"' : ''}>Issued ${esc(fmtDate(x.issued))}${esc(expiry)}</p>
        ${x.skills && x.skills.length ? `<ul class="badge-skills">${x.skills.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}
        <span class="badge-cta">Verify on Credly</span>
      </a>`;
      }).join('');
      return `<div class="badge-intro">
        <p>${b.introHtml ? b.introHtml : esc(b.intro)}</p>
        <a class="btn btn-primary" href="${esc(b.profileUrl)}" target="_blank" rel="noopener noreferrer">View All Verified Credentials on Credly</a>
      </div>
      <div class="badge-grid">${cards}</div>
      ${b.more ? `<div class="credly-band"><div><h3>${esc(b.more.title)}</h3><p>${esc(b.more.text)}</p></div><a class="btn btn-ghost" href="${esc(link(b.more.href))}">${esc(b.more.label)}</a></div>` : ''}`;
    }

    /* ---------- sub navigation ---------- */
    case 'subnav':
      return `<nav class="subnav" aria-label="${esc(b.label || 'Section')}">
  <div class="shell subnav-inner">
    ${b.items.map((i) => `<a href="${esc(link(i.href))}"${i.current ? ' aria-current="page"' : ''}>${esc(i.label)}</a>`).join('')}
  </div>
</nav>`;

    /* ---------- skills table ---------- */
    case 'skills': {
      const labels = Object.assign(
        { research: 'Research & applied', 'research': 'Research & applied' },
        ctx.data.profile.level_labels || {}
      );
      const key = (level) =>
        !level ? 'applied'
          : level === 'certified' ? 'certified'
            : level.indexOf('research') > -1 ? 'research'
              : level.indexOf('teach') > -1 ? 'teaching'
                : 'applied';
      return `<div class="card" style="padding:0;border:1px solid var(--line)">
      <ul class="skill-list" style="padding:4px 26px 10px">
        ${b.items.map((it) => `<li>
          <span class="skill-name">${esc(it.name)}</span>
          <span class="skill-level" data-level="${key(it.level)}">${esc(labels[it.level] || it.level)}</span>
          ${it.detail ? `<span class="skill-detail">${esc(it.detail)}</span>` : ''}
        </li>`).join('')}
      </ul>
    </div>${b.legend ? `<p class="level-legend">Label key — <span>Applied &amp; taught:</span> delivered in a course and used in practice · <span>Research &amp; applied:</span> supported by published results · <span>Certified:</span> held credential.</p>` : ''}`;
    }

    /* ---------- featured publications ---------- */
    case 'pubCards': {
      const all = ctx.data.publications.publications.slice();
      let list = b.ids ? b.ids.map((id) => all.find((p) => p.id === id)).filter(Boolean) : all
        .filter((p) => p.authors && p.venue && p.year)
        .sort((x, y) => y.year - x.year || String(x.id).localeCompare(String(y.id)))
        .slice(0, b.limit || 3);
      const hrefFor = (p) => (p.doi ? (/^https?:\/\//.test(p.doi) ? p.doi : 'https://doi.org/' + p.doi) : p.url || null);
      return `<div class="card-grid cols-${b.cols || 3}">${list.map((p) => `<article class="card">
        <p class="card-meta">${esc(p.year || 'n.d.')} · ${esc(p.type === 'book_chapter' ? 'Book chapter' : p.type)}</p>
        <h3>${esc(p.title)}</h3>
        <p class="card-body">${esc(p.venue)}${p.volume ? ', ' + esc(p.volume) : ''}</p>
        <p class="card-body" style="font-size:0.78rem;color:var(--muted-light)">${esc(p.authors || 'Author list not recorded in source')}</p>
        ${hrefFor(p) ? `<a class="card-link" href="${esc(hrefFor(p))}" target="_blank" rel="noopener noreferrer">Publisher record</a>` : ''}
      </article>`).join('')}</div>`;
    }

    /* ---------- inline more link ---------- */
    case 'moreLink':
      return `<p><a class="project-link" href="${esc(link(b.href))}">${esc(b.label)}</a></p>`;

    /* ---------- section wrapper ---------- */
    case 'section': {
      const tone = b.tone === 'tint' ? ' section-tint' : b.tone === 'navy' ? ' section-navy' : '';
      const id = b.id ? ` id="${esc(b.id)}"` : '';
      const head = (b.eyebrow || b.h2 || b.lede)
        ? `<div class="section-head${b.tone === 'navy' ? ' section-head-inverse' : ''}">
        ${b.eyebrow ? `<p class="eyebrow${b.tone === 'navy' ? ' eyebrow-gold' : ''}">${esc(b.eyebrow)}</p>` : ''}
        ${b.h2 ? `<h2>${esc(b.h2)}</h2>` : ''}
        ${b.lede ? `<p class="section-lede">${esc(b.lede)}</p>` : ''}
      </div>`
        : '';
      const inner = blocks(b.blocks, ctx);
      if (b.aside) {
        const asideHTML = `<div class="aside-sticky"><div class="aside-card">
        ${b.aside.title ? `<h2>${esc(b.aside.title)}</h2>` : ''}
        ${blocks(b.aside.blocks, ctx)}
      </div></div>`;
        return `<section class="section${tone}"${id}>
  <div class="shell">
    ${head}
    <div class="layout-aside">
      ${asideHTML}
      <div>${inner}</div>
    </div>
  </div>
</section>`;
      }
      return `<section class="section${tone}"${id}>
  <div class="shell">
    ${head}
    ${inner}
  </div>
</section>`;
    }

    /* ---------- text ---------- */
    case 'p': return `<div class="prose-block"><p>${esc(b.text)}</p></div>`;
    case 'prose':
      return `<div class="prose-block">${(b.items || []).map((t) => `<p>${esc(t)}</p>`).join('')}</div>`;
    case 'ul': {
      const cls = b.style === 'plain' ? 'card-list' : 'tick-list';
      return `<ul class="${cls}">${(b.items || []).map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
    }
    case 'quote':
      return `<blockquote class="pull-quote">${esc(b.text)}${b.cite ? `<cite>${esc(b.cite)}</cite>` : ''}</blockquote>`;

    /* ---------- cards ---------- */
    case 'cards': {
      const cols = b.cols || 3;
      const gap = b.gapless ? ' gapless' : '';
      return `<div class="card-grid cols-${cols}${gap}">
      ${(b.items || []).map((c) => `<article class="card${c.quiet ? ' is-quiet' : ''}">
        ${c.meta ? `<p class="card-meta">${esc(c.meta)}</p>` : ''}
        <h3>${esc(c.title)}</h3>
        ${c.body ? `<p class="card-body">${esc(c.body)}</p>` : ''}
        ${c.list && c.list.length ? `<ul class="card-list">${c.list.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
        ${c.tag ? `<ul class="project-tech" style="list-style:none;display:flex;flex-wrap:wrap;gap:5px;margin-top:auto">${c.tag.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        ${c.href ? `<a class="card-link" href="${esc(link(c.href))}">${esc(c.linkLabel || 'Read more')}</a>` : ''}
      </article>`).join('')}
    </div>`;
    }

    /* ---------- identity pillars (home) ---------- */
    case 'identities':
      return `<div class="identity-grid">
      ${b.items.map((i, n) => `<article class="identity">
        <p class="identity-num">0${n + 1}</p>
        <h3>${esc(i.title)}</h3>
        <p>${esc(i.body)}</p>
        <ul>${i.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <a href="${esc(link(i.href))}">${esc(i.cta)}</a>
      </article>`).join('')}
    </div>`;

    /* ---------- stats ---------- */
    case 'stats':
      return `<dl class="stat-strip">${b.items.map((s) => `<div><dd class="stat-value${String(s.value).length > 4 ? ' is-text' : ''}">${esc(s.value)}</dd><dt class="stat-label">${esc(s.label)}</dt>${s.note ? `<span class="stat-note">${esc(s.note)}</span>` : ''}</div>`).join('')}</dl>`;

    /* ---------- table ---------- */
    case 'table':
      return `<div class="ds-table-wrap"><table class="ds-table">
      ${b.caption ? `<caption>${esc(b.caption)}</caption>` : ''}
      <thead><tr>${b.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${b.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<td>${esc(c)}</td>` : `<td>${esc(c)}</td>`)).join('')}</tr>`).join('')}</tbody>
    </table></div>${b.note ? `<p class="notice" style="margin-top:18px">${esc(b.note)}</p>` : ''}`;

    /* ---------- definition rows ---------- */
    case 'dl':
      return `<dl class="dl-rows">${b.rows.map((r) => `<div class="dl-row"><dt>${esc(r.k)}</dt><dd>${r.html ? r.v : esc(r.v)}</dd></div>`).join('')}</dl>`;

    /* ---------- notice ---------- */
    case 'notice':
      return `<div class="notice${b.tone === 'warn' ? ' is-warn' : ''}">${b.title ? `<p><strong>${esc(b.title)}</strong></p>` : ''}<p>${esc(b.text)}</p></div>`;

    /* ---------- prose list ---------- */
    case 'proseList':
      return `<div class="prose-list">${b.items.map((i) => `<div><h3>${esc(i.h)}</h3><p>${esc(i.p)}</p></div>`).join('')}</div>`;

    /* ---------- timeline (appointments) ---------- */
    case 'timeline':
      return `<ol class="timeline">${b.items.map((a) => `<li class="tl-item" data-current="${a.current ? 'true' : 'false'}">
      <p class="tl-period">${esc(a.period)}</p>
      <h3 class="tl-role">${esc(a.role)}</h3>
      <p class="tl-org">${esc(a.org)}</p>
      ${a.unit ? `<p class="tl-unit">${esc(a.unit)}</p>` : ''}
      <ul class="tl-resp">${(a.points || []).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
    </li>`).join('')}</ol>`;

    /* ---------- year rows (education) ---------- */
    case 'yearRows':
      return `<div class="year-rows">${b.items.map((r) => `<div class="year-row">
      <p class="yr">${esc(r.year)}</p>
      <div>
        <h3>${esc(r.title)}</h3>
        <p class="inst">${esc(r.inst)}</p>
        ${r.note ? `<p class="thesis">${esc(r.note)}</p>` : ''}
        ${r.fields ? `<p class="fields">${esc(r.fields)}</p>` : ''}
      </div>
    </div>`).join('')}</div>`;

    /* ---------- page link cards ---------- */
    case 'pagelinks':
      return `<div class="pagelink-grid">${b.items.map((p) => `<a class="pagelink" href="${esc(link(p.href))}">
      <span class="pl-eyebrow">${esc(p.eyebrow)}</span>
      <strong>${esc(p.title)}</strong>
      <span>${esc(p.desc)}</span>
      <span class="pl-more">${esc(p.more || 'Open')}</span>
    </a>`).join('')}</div>`;

    /* ---------- CTA band ---------- */
    case 'cta':
      return `<div class="page-cta">
      <div>
        <h2>${esc(b.title)}</h2>
        ${b.text ? `<p>${esc(b.text)}</p>` : ''}
      </div>
      <div class="page-cta-actions">${(b.actions || []).map((a) => btn(a, link)).join('')}</div>
    </div>`;

    /* ---------- projects (data-driven) ---------- */
    case 'projects': {
      const PJ = ctx.data.projects;
      const cats = PJ.meta.categories;
      const typeLabels = PJ.meta.type_labels;
      let list = PJ.projects.slice();
      if (b.featured) list = list.filter((p) => p.featured);
      if (b.category) list = list.filter((p) => p.category === b.category);
      if (b.ids) list = b.ids.map((id) => list.find((p) => p.id === id)).filter(Boolean);
      if (b.limit) list = list.slice(0, b.limit);
      const cards = list.map((p) => {
        const catLabel = cats.find((c) => c.id === p.category)?.label || p.category;
        return `<article class="project-card" data-cat="${esc(p.category)}">
      <div class="project-art" data-cat="${esc(p.category)}" aria-hidden="true"><span>${esc(catLabel.split(/[&,]/)[0].trim())}</span></div>
      <div class="project-body">
      <div class="project-top">
        <span class="project-cat">${esc(catLabel)}</span>
        <span class="project-type">${esc(typeLabels[p.type] || p.type)}</span>
      </div>
      <h3>${esc(p.name)}</h3>
      <p class="project-summary">${esc(p.summary)}</p>
      ${b.detail ? `<p class="project-problem"><strong>Problem addressed</strong>${esc(p.problem)}</p>` : ''}
      <ul class="project-tech">${(p.technologies || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <p class="project-status"><strong>Status:</strong> ${esc(p.status)}</p>
      <div class="project-foot"><div class="project-extra">
        ${p.repo ? `<a class="project-link" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">Repository<span class="visually-hidden"> — ${esc(p.name)} on GitHub (opens in a new tab)</span></a>` : ''}
      </div></div></div>
    </article>`;
      }).join('');

      const filter = b.filter
        ? `<div class="toolbar">
        <div class="chips" id="projectFilters" role="group" aria-label="Filter projects by domain">
          ${cats.map((c, i) => `<button class="chip" type="button" data-filter="${esc(c.id)}" aria-pressed="${i === 0}">${esc(c.label)}</button>`).join('')}
        </div>
        <p class="count" id="projectCount" aria-live="polite">${list.length} projects</p>
      </div>`
        : '';
      const idAttr = b.filter ? ' id="projectGrid"' : '';
      return `${filter}<div class="project-grid"${idAttr}>${cards}</div>`;
    }

    /* ---------- publications (data-driven) ---------- */
    case 'pubs': {
      const PB = ctx.data.publications;
      const types = PB.meta.filters.types;
      const items = PB.publications.slice().sort((a, b2) => (b2.year || 0) - (a.year || 0) || String(a.id).localeCompare(String(b2.id)));
      const rows = items.map((p) => {
        const doi = p.doi
          ? `<span class="pub-doi"><a href="${esc(/^https?:\/\//.test(p.doi) ? p.doi : 'https://doi.org/' + p.doi)}" target="_blank" rel="noopener noreferrer">${esc(/^https?:\/\//.test(p.doi) ? 'Publisher record' : 'doi:' + p.doi)}<span class="visually-hidden"> (opens in a new tab)</span></a></span>`
          : p.url
            ? `<span class="pub-doi"><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">View record<span class="visually-hidden"> (opens in a new tab)</span></a></span>`
            : '';
        const tags = [p.type ? `<span class="pub-tag">${esc(p.type.replace('_', ' '))}</span>` : '', p.indexing ? `<span class="pub-tag">${esc(p.indexing)}</span>` : '', p.topic ? `<span class="pub-tag">${esc(p.topic)}</span>` : ''].join('');
        return `<li class="pub-item" data-year="${esc(p.year || 'nd')}" data-type="${esc(p.type)}" data-search="${esc([p.title, p.authors, p.venue, p.topic].join(' ').toLowerCase())}">
        <div class="pub-year">${esc(p.year || '—')}<small>${esc(p.type === 'book_chapter' ? 'chapter' : p.type)}</small></div>
        <div>
          <h3 class="pub-title">${esc(p.title)}</h3>
          <p class="pub-authors">${esc(p.authors || 'Author list not recorded in source')}</p>
          <p class="pub-venue">${esc(p.venue)}${p.volume ? ', ' + esc(p.volume) : ''}</p>
          <div class="pub-tags">${tags}${doi}</div>
          ${p.incomplete ? `<p class="pub-flag">Bibliographic detail pending verification: ${esc(p.incomplete)}</p>` : ''}
        </div>
      </li>`;
      }).join('');
      const years = [...new Set(items.map((p) => p.year).filter(Boolean))].sort((a, b2) => b2 - a);
      return `<div class="search-row">
        <div class="pub-field"><label for="pubSearch">Search titles, authors, venues</label><input type="search" id="pubSearch" placeholder="e.g. Alzheimer, VANET, recommender" autocomplete="off"></div>
        <div class="pub-field"><label for="pubYear">Year</label><select id="pubYear"><option value="all">All years</option>${years.map((y) => `<option value="${y}">${y}</option>`).join('')}</select></div>
        <div class="pub-field"><label for="pubType">Type</label><select id="pubType">${types.map((t) => `<option value="${t.id}">${esc(t.label)}</option>`).join('')}</select></div>
        <button class="btn btn-quiet btn-small" id="pubReset" type="button">Reset</button>
      </div>
      <div class="pub-meta"><p id="pubCount" aria-live="polite"></p></div>
      <ol class="pub-list" id="pubList">${rows}</ol>
      <p class="empty-state" id="pubEmpty" hidden>No publications match that selection. Try a broader term, or reset the filters.</p>
      <div class="load-more-wrap"><button class="btn btn-ghost" id="pubMore" type="button" hidden>Show more publications</button></div>`;
    }

    /* ---------- courses ---------- */
    case 'courses':
      return `<div class="course-groups">${ctx.data.courses.groups.map((g) => `<section class="course-group" aria-labelledby="cg-${esc(g.id)}">
      <h3 id="cg-${esc(g.id)}">${esc(g.title)}</h3>
      <p class="group-blurb">${esc(g.blurb)}</p>
      <ul class="course-list">${g.courses.map((c) => `<li>
        <span class="course-name">${esc(c.name)}<span class="course-level">${esc(c.level)}</span></span>
        <span class="course-topics">${esc(c.topics)}</span>
        ${c.repo ? `<a class="course-repo" href="${esc(c.repo)}" target="_blank" rel="noopener noreferrer">Course material<span class="visually-hidden"> for ${esc(c.name)} (opens in a new tab)</span> ↗</a>` : ''}
      </li>`).join('')}</ul>
    </section>`).join('')}</div>`;

    /* ---------- pager ---------- */
    case 'skills':
      out.push('**Layout:** single card containing a two-column definition grid; each row is the capability name, a level tag, and a one-line description.\n');
      b.items.forEach((it) => out.push(`- **${it.name}** *(${it.level})* — ${it.detail || ''}`));
      out.push('');
      return;
    case 'pubCards':
      out.push('**Layout:** three-column card grid. Each card: title, venue, authors, and a link to the publisher record.\n');
      return;
    case 'moreLink':
      out.push(`**Link:** ${b.label} → ${b.href}\n`);
      return;
    case 'pager':
      return `<nav class="pager" aria-label="Page navigation">
      ${b.prev ? `<a href="${esc(link(b.prev.href))}"><span class="pager-k">Previous</span><span class="pager-t">${esc(b.prev.label)}</span></a>` : '<span></span>'}
      ${b.next ? `<a href="${esc(link(b.next.href))}"><span class="pager-k">Next</span><span class="pager-t">${esc(b.next.label)}</span></a>` : ''}
    </nav>`;

    default:
      throw new Error('Unknown block kind: ' + b.k);
  }
}

export function blocks(list, ctx) {
  return (list || []).map((b) => block(b, ctx)).join('\n');
}
