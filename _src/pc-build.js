// Builds windows/index.html and <lang>/windows/index.html (the download page of ProSight for
// Windows) from _src/pc-i18n.js and _src/pc-release.json, and puts a link to it into the menu
// of every home page. Run: node _src/pc-build.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SITE = 'https://prosight.dimitec.ca';
const P = require('./pc-i18n.js'), F = require('./faq-i18n.js'), R = require('./pc-release.json');
const LANGS = Object.keys(P);
const tag = l => ({ 'pt-br': 'pt-BR', zh: 'zh-Hans' }[l] || l);
const RTL = require('./rtl.js'), dirAttr = l => (l === 'fa' ? ' dir="rtl"' : ''), finish = (l, h) => (l === 'fa' ? RTL(h) : h);
const dir = l => (l === 'en' ? 'windows/' : `${l}/windows/`);
const url = l => `${SITE}/${dir(l)}`;
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const home = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const redirect = home.match(/<script>\(function\(\)\{try\{var d=document[\s\S]*?<\/script>/)[0];
// The link to the user manual, built by pc-manual-build.js.
const MANUAL = {
  'en': 'Read the user manual',
  'de': 'Zur Anleitung',
  'fr': 'Lire le mode d’emploi',
  'es': 'Leer el manual de uso',
  'it': 'Leggi il manuale d’uso',
  'nl': 'Lees de handleiding',
  'pl': 'Przeczytaj instrukcję obsługi',
  'tr': 'Kullanım kılavuzunu okuyun',
  'ja': '取扱説明書を読む',
  'ko': '사용 설명서 보기',
  'id': 'Baca panduan pengguna',
  'pt-br': 'Ler o manual do usuário',
  'zh': '阅读使用说明书',
  'fa': 'خواندن راهنمای کاربر',
};
// A language without its own manual links to the English one and says so.
const ENGLISH = { zh: '（英文）', fa: ' (به انگلیسی)' };
const hasManual = l => fs.existsSync(path.join(ROOT, dir(l), 'manual', 'index.html'));
const mail = '<a href="mailto:support@dimitec.ca">support@dimitec.ca</a>';
const SHOTS = [['live', 1200, 565], ['events', 1200, 545], ['rules', 618, 700], ['counting', 1200, 582]];
if (!/^[0-9a-f]{64}$/.test(R.sha256)) throw new Error('pc-release.json: sha256');
for (const l of LANGS) for (const k of Object.keys(P.en)) {
  if (typeof P[l][k] !== typeof P.en[k] || P[l][k].length === 0 || (Array.isArray(P.en[k]) && P[l][k].length !== P.en[k].length)) throw new Error(`${l}.${k} does not match English`);
}
if (LANGS.join() !== Object.keys(F).join()) throw new Error('languages differ from the FAQ');

for (const l of LANGS) {
  const p = P[l], f = F[l], up = l === 'en' ? '../' : '../../', lh = l === 'en' ? '' : `${l}/`;
  const mb = `${Math.round(R.bytes / 1e6)} MB`;
  const fill = s => esc(s).replace('{V}', R.version).replace('{SIZE}', mb).replace('{M}', mail);
  const shot = i => `<figure class="shot"><img src="${up}img/pc/${SHOTS[i][0]}.png" width="${SHOTS[i][1]}" height="${SHOTS[i][2]}"${i ? ' loading="lazy"' : ''} alt="${esc(p.cap[i])}"><figcaption>${esc(p.cap[i])}${i < 3 ? ` ${esc(p.ill)}` : ''}</figcaption></figure>`;
  const ld = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'EagleVision ProSight for Windows', url: url(l), description: p.d,
    operatingSystem: 'Windows 10, Windows 11', applicationCategory: 'SecurityApplication', softwareVersion: `${R.version} beta`, fileSize: mb, downloadUrl: R.url, inLanguage: 'en',
    screenshot: `${SITE}/img/pc/live.png`, publisher: { '@type': 'Organization', name: 'Dimitec Technologies Inc.', url: 'https://www.dimitec.ca/' } };
  const html = `<!DOCTYPE html>
<html lang="${tag(l)}"${dirAttr(l)}><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.t)}</title>
<meta name="description" content="${esc(p.d)}">
<link rel="icon" href="${up}img/icon.png">
<link rel="stylesheet" href="${up}site.css">
<link rel="canonical" href="${url(l)}">
${LANGS.map(x => `<link rel="alternate" hreflang="${tag(x)}" href="${url(x)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${url('en')}">
<meta property="og:title" content="${esc(p.t)}">
<meta property="og:description" content="${esc(p.d)}">
<meta property="og:url" content="${url(l)}">
<meta property="og:image" content="${SITE}/img/pc/live.png">
<meta name="twitter:card" content="summary_large_image">
${redirect}
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<style>.sha{font:13px/1.5 Consolas,monospace;overflow-wrap:anywhere;color:var(--muted)}.beta p{margin:.6rem 0}.free{border-inline-start:3px solid currentColor;padding-inline-start:.8rem;font-weight:600}</style>
</head><body>
<div class="top"><div class="wrap">
  <a class="brand" href="${up}${lh}"><img src="${up}img/icon.png" alt="">ProSight</a>
  <nav aria-label="Site"><a href="${up}${lh}">Android</a><a href="./" aria-current="page">Windows</a><a href="${up}${lh}faq/">${esc(f.faq)}</a><a href="https://guides.dimitec.ca/${lh}">${esc(f.guides)}</a>
    <details class="lang-menu"><summary aria-label="Language">🌐 ${f.name}</summary><ul>${LANGS.map(x => `<li><a href="${up}${dir(x)}" hreflang="${tag(x)}" lang="${tag(x)}" data-lang="${x}"${x === l ? ' aria-current="true"' : ''}>${F[x].name}</a></li>`).join('')}</ul></details>
  </nav>
</div></div>
<main>
<div class="hero"><div class="wrap">
  <div>
    <p class="eyebrow">${esc(p.eye)}</p>
    <h1>${esc(p.h1)}</h1>
    <p class="lede">${esc(p.lede)}</p>
    <div class="actions"><a class="btn" href="${R.url}">${esc(p.btn)}</a><span class="small">${fill(p.meta)}</span></div>
    <p class="free">${esc(p.free)}</p>
    <p><a href="${hasManual(l) ? '' : `${up}windows/`}manual/">${esc(MANUAL[l] + (hasManual(l) ? '' : ENGLISH[l] || ''))}</a></p>
  </div>
  ${shot(0)}
</div></div>

<section><div class="wrap narrow"><h2>${esc(p.betaH)}</h2>
<div class="notice beta">${p.beta.map(x => `<p>${fill(x)}</p>`).join('\n')}</div>
<p class="small">${esc(p.sha)}<br><span class="sha">${R.sha256}</span></p>
</div></section>

<section><div class="wrap"><h2>${esc(p.featH)}</h2>
<div class="grid">
${p.feats.map(([h, t]) => `<div class="card"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('\n')}
</div></div></section>

<section><div class="wrap"><div class="shots">
${[1, 2, 3].map(shot).join('\n')}
</div></div></section>

<section><div class="wrap narrow"><h2>${esc(p.needH)}</h2>
<ul class="ticks limits">
${p.need.map(x => `<li>${esc(x)}</li>`).join('\n')}
</ul></div></section>

<section><div class="wrap narrow"><h2>${esc(p.vidH)}</h2><p>${esc(p.vid)}</p></div></section>

<section><div class="wrap narrow"><h2>${esc(p.subH)}</h2><p>${esc(p.subP)}</p>
<ul class="ticks">
${p.sub.map(x => `<li>${esc(x)}</li>`).join('\n')}
</ul><p class="small">${esc(p.subE)}</p></div></section>

<section><div class="wrap narrow"><h2>${esc(p.readH)}</h2><p>${esc(p.read)}</p></div></section>
</main>
<footer><div class="wrap">
  <div>${f.made.replace('{D}', '<a href="https://www.dimitec.ca/">Dimitec Technologies Inc.</a>')}
  ${f.help} ${mail}</div>
  <div><a href="${up}privacy.html">${f.privacy}</a> · <a href="${up}terms.html">${f.terms}</a></div>
</div></footer>
</body></html>
`;
  fs.mkdirSync(path.join(ROOT, dir(l)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, dir(l), 'index.html'), finish(l, html));

  // The menu of the home page, once.
  const file = path.join(ROOT, lh, 'index.html');
  let page = fs.readFileSync(file, 'utf8');
  if (!/href="[^"]*windows\/"/.test(page)) {
    const nav = /<nav aria-label="[^"]*">\s*/;
    if (!nav.test(page)) throw new Error(`${file}: no menu`);
    page = page.replace(nav, m => `${m}<a href="windows/">Windows</a>\n    `);
    fs.writeFileSync(file, page);
  }
}
// The sitemap, once.
const map = path.join(ROOT, 'sitemap.xml');
let xml = fs.readFileSync(map, 'utf8').replace(/<url><loc>[^<]*\/windows\/<\/loc>[\s\S]*?<\/url>\s*/g, '');
const alts = LANGS.map(x => `<xhtml:link rel="alternate" hreflang="${tag(x)}" href="${url(x)}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${url('en')}"/>`;
xml = xml.replace('</urlset>', LANGS.map(l => `<url><loc>${url(l)}</loc><lastmod>${R.date}</lastmod>${alts}</url>\n`).join('') + '</urlset>');
fs.writeFileSync(map, xml);
console.log('built', LANGS.length, 'Windows pages for', R.version);
