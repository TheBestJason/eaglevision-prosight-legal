// Builds the user manuals: one page per chapter, a contents page and a one-page version for printing.
//   node _src/manual-build.js            all manuals listed in _src/manual/manuals.json, all languages found
//   node _src/manual-build.js android en one manual, one language
//
// _src/manual/manuals.json                 [{ id, path, img, app }]
// _src/manual/<id>/contents.json           { "parts": [["Part name", ["slug", ...]], ...] } (English)
// _src/manual/<id>/<lang>/_index.md        front matter + intro; "part.N: name" lines translate part names
// _src/manual/<id>/<lang>/<slug>.md        front matter (t: page title, d: description, h1:, lede:) + body
//
// Body, one block per line; blank lines are free:
//   ## id | Heading      ### Smaller heading      plain paragraph      1. step      - point
//   > a note             ![file.png] Caption      | a table | row |  (first row is the header)
//   **Button** as on the screen, `typed text`, [text](slug#id or https://...), {P} = needs the subscription
// A translation must have the same blocks, button names, links and pictures as English.
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), M = path.join(__dirname, 'manual');
const CFG = JSON.parse(fs.readFileSync(path.join(M, 'manuals.json'), 'utf8'));
const { site: SITE, brand, guides, manuals } = CFG;
const UI = JSON.parse(fs.readFileSync(path.join(M, 'ui.json'), 'utf8'));
const [onlyId, onlyLang] = process.argv.slice(2);
const LANGS = Object.keys(UI);
const tag = l => ({ 'pt-br': 'pt-BR', zh: 'zh-Hans' })[l] || l;
const pre = l => (l === 'en' ? '' : l + '/');
const siteHas = l => l === 'en' || fs.existsSync(path.join(ROOT, l, 'index.html'));
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const plain = s => s.replace(/ ?\{P\}/g, '');
const rtl = fs.existsSync(path.join(__dirname, 'rtl.js')) ? require('./rtl.js') : x => x;
// Bold names in Latin letters keep their own closing sign: "ALERT!"
const ltrNames = h => h.replace(/<strong(?: lang="en")?>((?:<\/?bdi[^>]*>|[^<\u0600-\u06ff])*)<\/strong>/g, (m, x) => (/[A-Za-z]/.test(x) ? `<strong lang="en" dir="ltr">${x}</strong>` : m));
const bad = []; const fail = m => bad.push(m);

function size(file) {
  const b = fs.readFileSync(file);
  if (b[0] === 0x89) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  for (let i = 2; i < b.length;) { const m = b[i + 1], n = b.readUInt16BE(i + 2); if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + n; }
  throw Error('size of ' + file);
}
function read(file) {
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/).map(x => x.trim()).filter(Boolean), meta = {}; let i = 0, m;
  for (; i < lines.length && (m = lines[i].match(/^([a-z0-9.]+): (.+)$/)); i++) meta[m[1]] = m[2];
  return { meta, body: lines.slice(i) };
}
const kind = x => /^## /.test(x) ? 'h2 ' + x.slice(3).split(' | ')[0] : /^### /.test(x) ? 'h3' : /^\d+\. /.test(x) ? 'ol' : /^- /.test(x) ? 'ul' : /^> /.test(x) ? 'note' : /^!\[/.test(x) ? x.match(/^!\[[^\]]+\]/)[0] : /^\|/.test(x) ? 'row' + x.split('|').length : 'p';
// own: the program itself speaks that language, so its button names differ and only their number is compared
const signs = (x, own) => JSON.stringify([own ? [...x.matchAll(/\*\*(.+?)\*\*/g)].length : [...x.matchAll(/\*\*(.+?)\*\*/g)].map(m => m[1]).sort(), [...x.matchAll(/`(.+?)`/g)].map(m => m[1]).sort(), [...x.matchAll(/\]\((.+?)\)/g)].map(m => m[1]).sort(), (x.match(/\{P\}/g) || []).length]);

const urls = [];
for (const man of manuals) {
  if (onlyId && onlyId !== man.id) continue;
  const parts = JSON.parse(fs.readFileSync(path.join(M, man.id, 'contents.json'), 'utf8')).parts;
  const slugs = parts.flatMap(p => p[1]), all = ['_index', ...slugs];
  const langs = LANGS.filter(l => all.every(s => fs.existsSync(path.join(M, man.id, l, s + '.md'))));
  const docs = Object.fromEntries(langs.map(l => [l, Object.fromEntries(all.map(s => [s, read(path.join(M, man.id, l, s + '.md'))]))]));
  for (const f of fs.readdirSync(path.join(M, man.id, 'en'))) if (!all.includes(f.replace('.md', ''))) fail(`${man.id}: ${f} is not in contents.json`);
  const ids = s => new Set(docs.en[s].body.filter(x => /^## /.test(x)).map(x => x.slice(3).split(' | ')[0]));
  for (const l of langs) for (const s of all) {
    const e = docs.en[s], d = docs[l][s], at = `${man.id}/${l}/${s}`;
    for (const k of ['t', 'd', 'h1', 'lede']) if (!d.meta[k]) fail(`${at}: no ${k}`);
    if (l !== 'en') { if (d.body.length !== e.body.length) fail(`${at}: ${d.body.length} blocks, English has ${e.body.length}`);
      e.body.forEach((x, i) => { const y = d.body[i] || ''; if (kind(x) !== kind(y)) fail(`${at} block ${i}: ${kind(y)}, not ${kind(x)}: ${y.slice(0, 50)}`); else if (signs(x, (man.own || []).includes(l)) !== signs(y, (man.own || []).includes(l))) fail(`${at} block ${i}: names or links differ: ${y.slice(0, 60)}`); }); }
    for (const x of d.body) { const im = x.match(/^!\[([^\]]+)\]/); if (im && !fs.existsSync(path.join(ROOT, man.img, im[1]))) fail(`${at}: no picture ${im[1]}`);
      for (const m of x.matchAll(/\]\((.+?)\)/g)) { if (/^(https?:|mailto:|\.\.?\/)/.test(m[1])) continue; const [p, a] = m[1].split('#'), t = p || s; if (!all.includes(t)) fail(`${at}: no page ${m[1]}`); else if (a && !ids(t).has(a)) fail(`${at}: no heading ${m[1]}`); } }
  }
  if (bad.length) continue;

  for (const l of langs) {
    if (onlyLang && onlyLang !== l) continue;
    const u = UI[l], D = docs[l], base = pre(l) + man.path, home = siteHas(l) ? pre(l) : '';
    const partName = i => D._index.meta['part.' + (i + 1)] || parts[i][0];
    const href = (s, a) => `/${base}${s === '_index' ? '' : s + '/'}${a ? '#' + a : ''}`;
    const badge = `<span class="plus">${esc(u.plus)}</span>`;
    const inline = (s, self, print) => esc(s).replace(/`(.+?)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, (man.own || []).includes(l) || l === 'en' ? '<strong>$1</strong>' : '<strong lang="en">$1</strong>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, h) => { if (/^(https?:|mailto:|\.\.?\/)/.test(h)) return `<a href="${h === guides ? h + pre(l) : h}">${t}</a>`; const [p, a] = h.split('#'), to = p || self; return `<a href="${print ? '#' + to + (a ? '--' + a : '') : href(to, a)}">${t}</a>`; })
      .replace(/ ?\{P\}/g, ` ${badge}`);
    const body = (s, print) => {
      let out = '', open = null, table = false; const inl = x => inline(x, s, print);
      const list = t => { if (open !== t) { if (open) out += `</${open}>\n`; if (t) out += `<${t}>\n`; open = t; } };
      for (const x of D[s].body) {
        const k = kind(x), row = k.startsWith('row');
        if (table && !row) { out += '</tbody></table></div>\n'; table = false; }
        list(k === 'ol' || k === 'ul' ? k : null);
        if (k.startsWith('h2')) { const [id, h] = x.slice(3).split(' | '); out += print ? `<h3 id="${s}--${id}">${inl(h)}</h3>\n` : `<h2 id="${id}">${inl(h)}</h2>\n`; }
        else if (k === 'h3') out += print ? `<h4>${inl(x.slice(4))}</h4>\n` : `<h3>${inl(x.slice(4))}</h3>\n`;
        else if (k === 'ol') out += `<li>${inl(x.replace(/^\d+\. /, ''))}</li>\n`;
        else if (k === 'ul') out += `<li>${inl(x.slice(2))}</li>\n`;
        else if (k === 'note') out += `<p class="notice">${inl(x.slice(2))}</p>\n`;
        else if (row) { const c = x.replace(/^\||\|$/g, '').split('|').map(y => inl(y.trim())); if (!table) { out += `<div class="tw"><table><thead><tr>${c.map(y => `<th scope="col">${y}</th>`).join('')}</tr></thead><tbody>\n`; table = true; } else out += `<tr>${c.map(y => `<td>${y}</td>`).join('')}</tr>\n`; }
        else if (k.startsWith('![')) { const f = k.slice(2, -1), cap = x.replace(/^!\[[^\]]+\]\s*/, ''), [w, h] = size(path.join(ROOT, man.img, f)); out += `<figure class="shot"><a href="/${man.img}${f}"><img src="/${man.img}${f}" width="${w}" height="${h}" style="max-width:min(100%,${h > w ? Math.min(w, 360) : w}px)" loading="lazy" alt="${esc(cap.replace(/\*\*|`/g, ''))}"></a><figcaption>${inl(cap)}</figcaption></figure>\n`; }
        else out += `<p>${inl(x)}</p>\n`;
      }
      if (table) out += '</tbody></table></div>\n';
      list(null); return out;
    };
    const tree = cur => parts.map((p, i) => `<p class="pt">${esc(partName(i))}</p><ul>${p[1].map(s => `<li><a href="${href(s)}"${s === cur ? ' aria-current="page"' : ''}>${esc(plain(D[s].meta.h1))}</a></li>`).join('')}</ul>`).join('\n');
    const page = (s, main, o = {}) => {
      const m = D[s].meta, url = SITE + href(s), title = o.title || m.t, crumbs = [{ n: brand, u: `${SITE}/${home}` }, { n: D._index.meta.h1, u: SITE + href('_index') }, ...(s === '_index' ? [] : [{ n: plain(m.h1), u: url }])];
      const ld = [{ '@context': 'https://schema.org', '@type': 'TechArticle', headline: plain(m.h1), description: m.d, url, inLanguage: tag(l), dateModified: man.date, about: { '@type': 'SoftwareApplication', name: man.app, operatingSystem: man.os }, publisher: { '@type': 'Organization', name: 'Dimitec Technologies Inc.', url: 'https://www.dimitec.ca/' } },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.n, item: c.u })) }];
      return `<!DOCTYPE html>
<html lang="${tag(l)}"${l === 'fa' ? ' dir="rtl"' : ''}><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${o.print ? '<meta name="robots" content="noindex">' : `<meta name="description" content="${esc(m.d)}">
<link rel="canonical" href="${url}">
${langs.map(x => `<link rel="alternate" hreflang="${tag(x)}" href="${SITE}/${pre(x)}${man.path}${s === '_index' ? '' : s + '/'}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${SITE}/${man.path}${s === '_index' ? '' : s + '/'}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(m.d)}"><meta property="og:url" content="${url}">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`}
<link rel="icon" href="/img/icon.png">
<link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/manual.css">
</head><body>
<div class="top"><div class="wrap">
  <a class="brand" href="/${home}"><img src="/img/icon.png" alt="">${esc(brand)}</a>
  <nav aria-label="Site"><a href="${href('_index')}">${esc(u.manual)}</a><a href="${guides}${pre(l)}">${esc(u.guides)}</a>
    ${langs.length > 1 ? `<details class="lang-menu"><summary aria-label="Language">🌐 ${UI[l].name}</summary><ul>${langs.map(x => `<li><a href="/${pre(x)}${man.path}${s === '_index' ? '' : s + '/'}" hreflang="${tag(x)}" lang="${tag(x)}" data-lang="${x}"${x === l ? ' aria-current="true"' : ''}>${UI[x].name}</a></li>`).join('')}</ul></details>` : ''}
  </nav>
</div></div>
${main}
<footer><div class="wrap">
  <div>© 2026 <a href="https://www.dimitec.ca/">Dimitec Technologies Inc.</a> · <a href="mailto:support@dimitec.ca">support@dimitec.ca</a></div>
  <div><a href="/privacy.html">${esc(u.privacy)}</a> · <a href="/terms.html">${esc(u.terms)}</a></div>
</div></footer>
</body></html>
`; };
    const write = (rel, html) => { const f = path.join(ROOT, rel, 'index.html'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, rel.startsWith('fa/') ? ltrNames(rtl(html)) : html); };
    slugs.forEach((s, i) => {
      const m = D[s].meta, h2 = D[s].body.filter(x => /^## /.test(x)).map(x => x.slice(3).split(' | '));
      const toc = h2.length > 2 ? `<nav class="here" aria-label="${esc(u.here)}"><p>${esc(u.here)}</p><ul>${h2.map(([id, h]) => `<li><a href="#${id}">${esc(h.replace(/ ?\{P\}/g, '').replace(/\*\*/g, ''))}</a></li>`).join('')}</ul></nav>` : '';
      const go = (t, c, w) => t ? `<a class="${c}" href="${href(t)}"><span>${esc(w)}</span>${esc(plain(D[t].meta.h1))}</a>` : '<span></span>';
      write(base + s, page(s, `<div class="book wrap">
<aside><details open><summary>${esc(u.contents)}</summary>${tree(s)}</details></aside>
<main class="manual"><p class="crumb"><a href="${href('_index')}">${esc(plain(D._index.meta.h1))}</a></p>
<h1>${inline(m.h1, s)}</h1>
<p class="lede">${inline(m.lede, s)}</p>
${toc}
${body(s)}
<nav class="pn">${go(slugs[i - 1], 'prev', u.prev)}${go(slugs[i + 1], 'next', u.next)}</nav></main></div>
<script>if(matchMedia("(max-width:900px)").matches)document.querySelector("aside details").open=false</script>`));
      urls.push([man, s, langs]);
    });
    write(base, page('_index', `<main class="manual"><section><div class="wrap">
<h1>${esc(plain(D._index.meta.h1))}</h1><p class="lede">${inline(D._index.meta.lede, '_index')}</p>
${body('_index')}
<div class="chapters">${parts.map((p, i) => `<section><h2>${esc(partName(i))}</h2><ul>${p[1].map(s => `<li><a href="${href(s)}">${esc(plain(D[s].meta.h1))}</a><span>${esc(D[s].meta.lede.replace(/\*\*|`|\{P\}/g, ''))}</span></li>`).join('')}</ul></section>`).join('\n')}</div>
<p><a href="/${base}print/">${esc(u.print)}</a></p></div></section></main>${man.old ? `<script>(function(){var o=${JSON.stringify(man.old)},t=o[location.hash.slice(1)];if(t)location.replace("${href('_index')}"+t)})()</script>` : ''}`));
    write(base + 'print', page('_index', `<main class="manual book-print"><div class="wrap narrow"><h1>${esc(plain(D._index.meta.h1))}</h1><p class="lede">${inline(D._index.meta.lede, '_index', true)}</p>${body('_index', true)}
<ol class="ptoc">${slugs.map(s => `<li><a href="#${s}">${esc(plain(D[s].meta.h1))}</a></li>`).join('')}</ol>
${parts.map((p, i) => p[1].map(s => `<section id="${s}" class="ch"><p class="crumb">${esc(partName(i))}</p><h2>${inline(D[s].meta.h1, s, true)}</h2><p class="lede">${inline(D[s].meta.lede, s, true)}</p>${body(s, true)}</section>`).join('\n')).join('\n')}</div></main>`, { print: true, title: D._index.meta.h1 }));
  }
  urls.push([man, '_index', langs]);
  console.log(`${man.id}: ${slugs.length} chapters, ${langs.join(' ')}, ${slugs.reduce((n, s) => n + docs.en[s].body.join(' ').split(/\s+/).length, 0)} English words, ${new Set(slugs.flatMap(s => docs.en[s].body.map(x => (x.match(/^!\[([^\]]+)\]/) || [])[1]).filter(Boolean))).size} pictures`);
}
if (bad.length) { console.error(bad.slice(0, 60).join('\n')); process.exit(1); }

if (!onlyId) { // sitemap
  const f = path.join(ROOT, 'sitemap.xml'); let xml = fs.readFileSync(f, 'utf8');
  const seen = new Set();
  let add = '';
  for (const [man, s, langs] of urls) { if (seen.has(man.id + s)) continue; seen.add(man.id + s);
    const at = l => `${SITE}/${pre(l)}${man.path}${s === '_index' ? '' : s + '/'}`, alts = langs.map(x => `<xhtml:link rel="alternate" hreflang="${tag(x)}" href="${at(x)}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${at('en')}"/>`;
    for (const l of langs) { xml = xml.replace(new RegExp(`<url><loc>${at(l).replace(/[.]/g, '\\.')}</loc>[\\s\\S]*?</url>\\s*`), ''); add += `<url><loc>${at(l)}</loc><lastmod>${man.date}</lastmod>${alts}</url>\n`; } }
  fs.writeFileSync(f, xml.replace('</urlset>', add + '</urlset>'));
}
