// Writes the titles and descriptions from seo.js into the home pages. Safe to run again.
// Run from the repo root: node _src/seo-home.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SEO = require('./seo.js');
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
for (const l of Object.keys(SEO)) {
  const file = path.join(ROOT, l === 'en' ? '' : l, 'index.html');
  let h = fs.readFileSync(file, 'utf8');
  const put = (re, text) => { if (!re.test(h)) throw new Error(l + ': not found ' + re); h = h.replace(re, () => text); };
  put(/<title>[^<]*<\/title>/, `<title>${esc(SEO[l].home[0])}</title>`);
  put(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(SEO[l].home[1])}">`);
  if (!h.includes('twitter:card')) put(/(<meta property="og:image" content="[^"]*">)/, h.match(/<meta property="og:image" content="[^"]*">/)[0] + '\n<meta name="twitter:card" content="summary_large_image">');
  fs.writeFileSync(file, h);
}
console.log('updated', Object.keys(SEO).length, 'home pages');
