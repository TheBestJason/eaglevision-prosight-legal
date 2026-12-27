// Builds alternatives/index.html and <lang>/alternatives/index.html from _src/alt-i18n.js
// (page text) and _src/faq-i18n.js (header and footer labels). Run: node _src/alt-build.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SITE = 'https://prosight.dimitec.ca';
const A = require('./alt-i18n.js'), F = require('./faq-i18n.js');
const SEO = require('./seo.js'); // page titles and descriptions
const LANGS = Object.keys(A);
const hreflang = l => ({ 'pt-br': 'pt-BR', zh: 'zh-Hans' }[l] || l);
const RTL = require('./rtl.js'), dirAttr = l => (l === 'fa' ? ' dir="rtl"' : ''), finish = (l, h) => (l === 'fa' ? RTL(h) : h);
const dir = l => (l === 'en' ? 'alternatives/' : `${l}/alternatives/`);
const url = l => `${SITE}/${dir(l)}`;
const home = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const redirect = home.match(/<script>\(function\(\)\{try\{var d=document[\s\S]*?<\/script>/)[0];
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
for (const l of LANGS) {
  const a = A[l], f = F[l], up = l === 'en' ? '../' : '../../', lh = l === 'en' ? '' : l + '/';
  if (a.rows.length !== 4 || a.get.length !== 6 || a.know.length !== 3) throw new Error(l + ' shape');
  const guides = `https://guides.dimitec.ca/${lh}`, mail = '<a href="mailto:support@dimitec.ca">support@dimitec.ca</a>';
  const fill = s => s.replace(/\{G\}/g, `<a href="${guides}">`).replace(/\{\/G\}/g, '</a>').replace(/\{M\}/g, mail);
  const hl = l === 'en' ? '' : `hl=${hreflang(l)}&amp;`;
  const play = `https://play.google.com/store/apps/details?id=com.dimitec.prosight&amp;${hl}referrer=utm_source%3Dwebsite%26utm_medium%3Dsite%26utm_campaign%3Dalternatives_${l.replace('-', '_')}`;
  const alts = LANGS.map(x => `<link rel="alternate" hreflang="${hreflang(x)}" href="${url(x)}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${url('en')}">`;
  const menu = `<details class="lang-menu"><summary aria-label="Language">🌐 ${f.name}</summary><ul>` + LANGS.map(x =>
    `<li><a href="${up}${dir(x)}" hreflang="${hreflang(x)}" lang="${hreflang(x)}" data-lang="${x}"${x === l ? ' aria-current="true"' : ''}>${F[x].name}</a></li>`).join('') + '</ul></details>';
  const li = ([b, t]) => `<li><strong>${b}</strong>${l === 'zh' ? '' : ' '}${t}</li>`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url(l), url: url(l), name: a.h1.replace(/<[^>]+>/g, ''), description: SEO[l].alt[1], inLanguage: hreflang(l),
      about: { '@type': 'MobileApplication', name: 'ProSight', operatingSystem: 'Android 8.0+', url: `${SITE}/${lh}`, installUrl: 'https://play.google.com/store/apps/details?id=com.dimitec.prosight' },
      publisher: { '@type': 'Organization', name: 'Dimitec Technologies Inc.', url: 'https://www.dimitec.ca/' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ProSight', item: `${SITE}/${lh}` },
      { '@type': 'ListItem', position: 2, name: f.cmp || SEO[l].alt[0], item: url(l) }] }] };
  const html = `<!DOCTYPE html>
<html lang="${hreflang(l)}"${dirAttr(l)}><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(SEO[l].alt[0])}</title>
<meta name="description" content="${esc(SEO[l].alt[1])}">
<link rel="icon" href="${up}img/icon.png">
<link rel="stylesheet" href="${up}site.css">
<link rel="canonical" href="${url(l)}">
${alts}
<meta property="og:title" content="${esc(a.ogt)}">
<meta property="og:description" content="${esc(a.desc)}">
<meta property="og:url" content="${url(l)}">
<meta property="og:image" content="${SITE}/img/feature.jpg">
<meta name="twitter:card" content="summary_large_image">
${redirect}
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>table.cmp{border-collapse:collapse;width:100%;margin:1rem 0 1.5rem;font-size:.95rem}
table.cmp th,table.cmp td{border:1px solid #ddd;padding:.5rem .6rem;text-align:start;vertical-align:top}
table.cmp th{background:#f4f6f8}.wrapx{overflow-x:auto}</style>
</head><body>
<div class="top"><div class="wrap">
  <a class="brand" href="${up}${lh}"><img src="${up}img/icon.png" alt="">ProSight</a>
  <nav aria-label="Site"><a href="${up}${lh}">${f.home}</a><a href="${up}${lh}faq/">${f.faq}</a><a href="${guides}">${f.guides}</a><a href="https://www.dimitec.ca/press">${f.press}</a>
    ${menu}
  </nav>
</div></div>
<main><div class="wrap narrow">
<h1>${a.h1}</h1>
<p>${a.intro}</p>

<h2>${a.glance}</h2>
<p class="small">${a.note}</p>
<div class="wrapx"><table class="cmp">
<thead><tr><th></th><th>ProSight</th><th>tinyCam Monitor</th><th>IP Cam Viewer</th><th>Onvier</th></tr></thead>
<tbody>
${a.rows.map(r => `<tr><th>${r[0]}</th>${r.slice(1).map(c => `<td>${c}</td>`).join('')}</tr>`).join('\n')}
</tbody></table></div>

<h2>${a.getH}</h2>
<ul class="ticks">
${a.get.map(li).join('\n')}
</ul>

<h2>${a.knowH}</h2>
<ul class="ticks">
${a.know.map(li).join('\n')}
</ul>

<h2>${a.tryH}</h2>
<p>${fill(a.try)}</p>
<p><a class="btn" href="${play}">${f.btn}</a></p>
<p class="small">${a.tm}</p>
</div></main>
<footer><div class="wrap">
  <div>${f.made.replace('{D}', '<a href="https://www.dimitec.ca/">Dimitec Technologies Inc.</a>')}
  ${f.help} ${mail}</div>
  <div><a href="${up}privacy.html">${f.privacy}</a> · <a href="${up}terms.html">${f.terms}</a></div>
</div></footer>
</body></html>
`;
  fs.mkdirSync(path.join(ROOT, dir(l)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, dir(l), 'index.html'), finish(l, html));
}
console.log('built', LANGS.length, 'comparison pages');
