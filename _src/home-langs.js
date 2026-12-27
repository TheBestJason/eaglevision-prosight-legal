// Puts the list of languages into every home page: hreflang links, the language redirect script and
// the language menu. Makes the home page of a language that has none yet. Also keeps the home, FAQ and
// comparison entries of sitemap.xml in step. The pieces come from the Whatababy repository next to
// this one (site/<name>/_build, written by `node tools/site/build-i18n.js <name>`). Safe to run again.
// Order: home-langs.js, seo-home.js, then faq-build.js, alt-build.js and the other builders.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), HOST = fs.readFileSync(path.join(ROOT, 'CNAME'), 'utf8').trim();
const NAME = HOST.split('.')[0], SITE = `https://${HOST}`;
const BUILD = path.join(ROOT, '..', 'Whatababy', 'site', NAME, '_build');
const F = require('./faq-i18n.js'), SEO = require('./seo.js'), RTL = require('./rtl.js');
const LANGS = Object.keys(F), tag = l => ({ 'pt-br': 'pt-BR', zh: 'zh-Hans' }[l] || l), pre = l => (l === 'en' ? '' : `${l}/`);
const PARTS = [/<link rel="canonical"[\s\S]*?hreflang="x-default" href="[^"]*">/, /<script>\(function\(\)\{try\{var d=document[\s\S]*?<\/script>/, /<details class="lang-menu">[\s\S]*?<\/details>/];
for (const l of LANGS) {
  const from = fs.readFileSync(path.join(BUILD, pre(l), 'index.html'), 'utf8'), file = path.join(ROOT, pre(l), 'index.html');
  let h = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : from;
  for (const re of PARTS) {
    if (!re.test(from) || !re.test(h)) throw new Error(`${l}: not found ${re}`);
    h = h.replace(re, () => from.match(re)[0]);
  }
  // Links to the FAQ (and the comparison, where the menu text has a name for it) in the footer.
  if (!h.includes('href="faq/"')) {
    const press = / · <a href="https:\/\/www\.dimitec\.ca\/press">(?![\s\S]*<a href="https:\/\/www\.dimitec\.ca\/press">)/;
    if (!press.test(h)) throw new Error(`${l}: no footer`);
    h = h.replace(press, m => ` · <a href="faq/">${F[l].faq}</a>${F[l].cmp ? ` · <a href="alternatives/">${F[l].cmp}</a>` : ''}${m}`);
  }
  // Structured data about the app, as on the English page.
  if (!h.includes('"MobileApplication"')) {
    const ld = JSON.parse(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').match(/<script type="application\/ld\+json">(\{[^\n]*"MobileApplication"[^\n]*\})<\/script>/)[1]);
    Object.assign(ld, { inLanguage: tag(l), description: SEO[l].home[1], url: `${SITE}/${pre(l)}` });
    h = h.replace('</head>', () => `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n</head>`);
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, l === 'fa' ? RTL(h) : h);
}
// The sitemap: a page keeps its date; a page that is new gets today's.
const map = path.join(ROOT, 'sitemap.xml'), today = new Date().toISOString().slice(0, 10);
let xml = fs.readFileSync(map, 'utf8');
for (const p of ['', 'faq/', 'alternatives/']) {
  const url = l => `${SITE}/${pre(l)}${p}`, find = l => new RegExp(`<url><loc>${url(l).replace(/\./g, '\\.')}</loc>[\\s\\S]*?</url>\\n?`);
  const alts = LANGS.map(x => `<xhtml:link rel="alternate" hreflang="${tag(x)}" href="${url(x)}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${url('en')}"/>`;
  const all = LANGS.map(l => { const old = xml.match(find(l)), date = old && old[0].match(/<lastmod>([^<]*)/); return `<url><loc>${url(l)}</loc><lastmod>${date ? date[1] : today}</lastmod>${alts}</url>\n`; }).join('');
  for (const l of LANGS) if (l !== 'en') xml = xml.replace(find(l), '');
  xml = xml.replace(find('en'), () => all);
}
fs.writeFileSync(map, xml);
console.log(`${NAME}: ${LANGS.length} home pages and sitemap`);
