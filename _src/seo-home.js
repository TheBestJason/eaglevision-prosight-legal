// Writes the titles and descriptions from seo.js, and the section from old-device.js, into the home pages. Safe to run again.
// Run from the repo root: node _src/seo-home.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SEO = require('./seo.js'), OLD = require('./old-device.js'), RTL = require('./rtl.js');
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
for (const l of Object.keys(SEO)) {
  const file = path.join(ROOT, l === 'en' ? '' : l, 'index.html');
  let h = fs.readFileSync(file, 'utf8');
  const put = (re, text) => { if (!re.test(h)) throw new Error(l + ': not found ' + re); h = h.replace(re, () => text); };
  put(/<title>[^<]*<\/title>/, `<title>${esc(SEO[l].home[0])}</title>`);
  put(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(SEO[l].home[1])}">`);
  if (!h.includes('twitter:card')) put(/(<meta property="og:image" content="[^"]*">)/, h.match(/<meta property="og:image" content="[^"]*">/)[0] + '\n<meta name="twitter:card" content="summary_large_image">');
  // Old phone or tablet section, just above the features. Replaced if it is already there.
  const o = OLD[l];
  h = h.replace(/<section id="old-device">[\s\S]*?<\/section>\s*/, '');
  put(/<section id="features">/, `<section id="old-device"><div class="wrap narrow">\n  <h2>${o.h}</h2>\n  <p>${[o.a, o.b, o.c].join(l === 'ja' || l === 'zh' ? '' : ' ')}</p>\n</div></section>\n\n<section id="features">`);
  fs.writeFileSync(file, l === 'fa' ? RTL(h) : h);
}
console.log('updated', Object.keys(SEO).length, 'home pages');
