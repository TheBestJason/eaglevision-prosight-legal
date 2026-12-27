// Builds windows/manual/index.html and <lang>/windows/manual/index.html from _src/pc-manual/<lang>.md.
// Refuses a language whose structure or English button names differ from en.md. The page shows the names
// of the program in that language: names.json, made by pc-manual-names.js.
// The short manual. Languages that have the full one (_src/manual/windows/<lang>) are left to manual-build.js.
// Run: node _src/pc-manual-build.js [lang...], then node _src/manual-build.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SITE = 'https://prosight.dimitec.ca';
const F = require('./faq-i18n.js'), R = require('./pc-release.json');
const FULL = l => fs.existsSync(path.join(__dirname, 'manual/windows', l, '_index.md'));
const LANGS = Object.keys(F).filter(l => !FULL(l) && fs.existsSync(path.join(__dirname, 'pc-manual', `${l}.md`))), only = process.argv.slice(2);
const tag = l => (l === 'pt-br' ? 'pt-BR' : l);
const dir = l => (l === 'en' ? 'windows/manual/' : `${l}/windows/manual/`);
const url = l => `${SITE}/${dir(l)}`;
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const SHOTS = { add: [551, 724], playback: [1200, 725], rules: [618, 700], counting: [1200, 582], phone: [390, 560] };
const redirect = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').match(/<script>\(function\(\)\{try\{var d=document[\s\S]*?<\/script>/)[0];

const kind = x => /^## /.test(x) ? 'h2 ' + x.slice(3).split(' | ')[0] + (x.endsWith('{P}') ? ' P' : '') : /^### /.test(x) ? 'h3' : /^\d+\. /.test(x) ? 'ol' : /^- /.test(x) ? 'ul' : /^!\[/.test(x) ? x.match(/^!\[\w+\]/)[0] : 'p';
function read(l) {
  const lines = fs.readFileSync(path.join(__dirname, 'pc-manual', `${l}.md`), 'utf8').split(/\r?\n/).filter(Boolean);
  const meta = {}; let i = 0;
  for (; !lines[i].startsWith('## '); i++) { const [, k, v] = lines[i].match(/^(\w+): (.*)$/); meta[k] = v; }
  return { meta, body: lines.slice(i) };
}
const NAMES = require('./pc-manual/names.json');
const signs = x => [...x.matchAll(/\*\*(.+?)\*\*/g)].map(m => m[1]).sort().concat([...x.matchAll(/\]\((.+?)\)/g)].map(m => m[1]), x.includes('{P}') ? ['P'] : []).join('|');
const en = read('en');
const wrong = [];
const docs = {};
for (const l of LANGS) {
  if (only.length && !only.includes(l)) continue;
  const d = docs[l] = read(l);
  for (const k of Object.keys(en.meta)) if (!d.meta[k]) wrong.push(`${l}: no ${k}`);
  if (d.body.length !== en.body.length) wrong.push(`${l}: ${d.body.length} lines, English has ${en.body.length}`);
  en.body.forEach((x, i) => { const y = d.body[i] ?? ''; if (kind(x) !== kind(y)) wrong.push(`${l} line ${i}: ${kind(y)} instead of ${kind(x)}: ${y.slice(0, 50)}`); else if (signs(x) !== signs(y)) wrong.push(`${l} line ${i}: "${signs(y)}" instead of "${signs(x)}"`); });
}
if (wrong.length) { console.error(wrong.slice(0, 40).join('\n')); process.exit(1); }

for (const l of Object.keys(docs)) {
  const { meta: m, body } = docs[l], f = F[l], up = l === 'en' ? '../../' : '../../../', lh = l === 'en' ? '' : `${l}/`;
  const badge = `<span class="plus">${esc(m.plus)}</span>`;
  const name = k => { const n = l === 'en' ? k : NAMES[l]?.[k]; if (!n) throw new Error(`${l}: ${k} is not in names.json. Run pc-manual-names.js.`); return esc(n); };
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, (_, k) => `<strong>${name(k.replace(/&quot;/g, '"').replace(/&amp;/g, '&'))}</strong>`).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, h) => `<a href="${h === 'https://guides.dimitec.ca/' ? h + lh : h}">${t}</a>`).replace(/ ?\{P\}/g, ` ${badge}`);
  let out = '', open = null; const toc = [];
  const list = t => { if (open !== t) { if (open) out += `</${open}>\n`; if (t) out += `<${t}>\n`; open = t; } };
  for (const x of body) {
    const k = kind(x);
    list(k === 'ol' || k === 'ul' ? k : null);
    if (k.startsWith('h2')) { const [id, h] = x.slice(3).split(' | '); toc.push([id, h]); out += `<h2 id="${id}">${inline(h)}</h2>\n`; }
    else if (k === 'h3') out += `<h3>${inline(x.slice(4))}</h3>\n`;
    else if (k === 'ol') out += `<li>${inline(x.replace(/^\d+\. /, ''))}</li>\n`;
    else if (k === 'ul') out += `<li>${inline(x.slice(2))}</li>\n`;
    else if (k.startsWith('![')) { const s = k.slice(2, -1), c = x.replace(/^!\[\w+\] /, ''); out += `<figure class="shot ${s}"><img src="${up}img/pc/${s}.png" width="${SHOTS[s][0]}" height="${SHOTS[s][1]}" loading="lazy" alt="${esc(c)}"><figcaption>${inline(c)}</figcaption></figure>\n`; }
    else out += `<p>${inline(x)}</p>\n`;
  }
  list(null);
  const ld = { '@context': 'https://schema.org', '@type': 'TechArticle', headline: m.t, description: m.d, url: url(l), inLanguage: tag(l), dateModified: R.date, about: { '@type': 'SoftwareApplication', name: 'EagleVision ProSight for Windows', operatingSystem: 'Windows 10, Windows 11', applicationCategory: 'SecurityApplication' }, publisher: { '@type': 'Organization', name: 'Dimitec Technologies Inc.', url: 'https://www.dimitec.ca/' } };
  const html = `<!DOCTYPE html>
<html lang="${tag(l)}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(m.t)}</title>
<meta name="description" content="${esc(m.d)}">
<link rel="icon" href="${up}img/icon.png">
<link rel="stylesheet" href="${up}site.css">
<link rel="canonical" href="${url(l)}">
${LANGS.map(x => `<link rel="alternate" hreflang="${tag(x)}" href="${url(x)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${url('en')}">
<meta property="og:title" content="${esc(m.t)}">
<meta property="og:description" content="${esc(m.d)}">
<meta property="og:url" content="${url(l)}">
<meta property="og:image" content="${SITE}/img/pc/live.png">
${redirect}
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<style>.manual h2{margin-top:2.75rem;scroll-margin-top:1rem}.manual h3{margin:1.5rem 0 .25rem}.manual li{margin:.4rem 0}.manual ol,.manual ul{padding-left:1.4rem}.manual .shot{margin:1.25rem 0}.manual .shot img{max-width:100%;height:auto}.plus{font-size:.72rem;font-weight:600;border:1px solid var(--line);border-radius:1rem;padding:.05rem .5rem;color:var(--muted);white-space:nowrap;vertical-align:middle}.toc{columns:2 16rem;list-style:none;padding:0!important}@media print{.top,footer{display:none}}</style>
</head><body>
<div class="top"><div class="wrap">
  <a class="brand" href="${up}${lh}"><img src="${up}img/icon.png" alt="">ProSight</a>
  <nav aria-label="Site"><a href="${up}${lh}">Android</a><a href="../">Windows</a><a href="${up}${lh}faq/">${esc(f.faq)}</a><a href="https://guides.dimitec.ca/${lh}">${esc(f.guides)}</a>
    <details class="lang-menu"><summary aria-label="Language">🌐 ${f.name}</summary><ul>${LANGS.map(x => `<li><a href="${up}${dir(x)}" hreflang="${tag(x)}" lang="${tag(x)}" data-lang="${x}"${x === l ? ' aria-current="true"' : ''}>${F[x].name}</a></li>`).join('')}</ul></details>
  </nav>
</div></div>
<main><section><div class="wrap narrow manual">
<h1>${esc(m.h1)}</h1>
<p class="lede">${esc(m.lede)}</p>
<p class="notice">${inline(m.intro)}</p>
<p><strong>${esc(m.toc)}</strong></p>
<ul class="toc">${toc.map(([id, h]) => `<li><a href="#${id}">${esc(h.replace(' {P}', ''))}</a></li>`).join('')}</ul>
${out}
<p><a href="../">${esc(m.back)}</a></p>
</div></section></main>
<footer><div class="wrap">
  <div>${f.made.replace('{D}', '<a href="https://www.dimitec.ca/">Dimitec Technologies Inc.</a>')}
  ${f.help} <a href="mailto:support@dimitec.ca">support@dimitec.ca</a></div>
  <div><a href="${up}privacy.html">${f.privacy}</a> · <a href="${up}terms.html">${f.terms}</a></div>
</div></footer>
</body></html>
`;
  fs.mkdirSync(path.join(ROOT, dir(l)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, dir(l), 'index.html'), html);
}
if (!only.length) {
  const map = path.join(ROOT, 'sitemap.xml');
  let xml = fs.readFileSync(map, 'utf8').replace(/<url><loc>[^<]*\/windows\/manual\/<\/loc>[\s\S]*?<\/url>\s*/g, '');
  const alts = LANGS.map(x => `<xhtml:link rel="alternate" hreflang="${tag(x)}" href="${url(x)}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${url('en')}"/>`;
  fs.writeFileSync(map, xml.replace('</urlset>', LANGS.map(l => `<url><loc>${url(l)}</loc><lastmod>${R.date}</lastmod>${alts}</url>\n`).join('') + '</urlset>'));
}
console.log('built', Object.keys(docs).join(' '));
