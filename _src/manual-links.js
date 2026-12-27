// Puts a link to the app's user manual into the footer of every home and FAQ page. A language without its
// own manual links to the English one and says so. Run after the other builders and manual-build.js.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), F = require('./faq-i18n.js');
const T = { en: 'User manual', de: 'Anleitung', fr: 'Mode d’emploi', es: 'Manual de uso', it: 'Manuale d’uso', nl: 'Handleiding', pl: 'Instrukcja obsługi', tr: 'Kullanım kılavuzu', ja: '取扱説明書', ko: '사용 설명서', id: 'Panduan pengguna', 'pt-br': 'Manual do usuário', zh: '使用说明书', fa: 'راهنمای کاربر' };
let n = 0;
for (const l of Object.keys(F)) for (const page of ['', 'faq/']) {
  const file = path.join(ROOT, l === 'en' ? '' : l, page, 'index.html');
  if (!fs.existsSync(file)) continue;
  const own = l === 'en' || fs.existsSync(path.join(ROOT, l, 'manual/index.html'));
  const a = `<a class="manual-link" href="${own ? (l === 'en' ? '/manual/' : `/${l}/manual/`) : '/manual/'}">${T[l]}${own ? '' : ' (English)'}</a>`;
  let h = fs.readFileSync(file, 'utf8').replace(/<a class="manual-link"[^>]*>[^<]*<\/a> · /g, '');
  const at = h.lastIndexOf('<footer'), i = h.indexOf('privacy.html', at), j = h.lastIndexOf('<a ', i);
  if (at < 0 || i < 0) { console.log('no footer:', file); continue; }
  fs.writeFileSync(file, h.slice(0, j) + a + ' · ' + h.slice(j)); n++;
}
console.log('manual links:', n);
