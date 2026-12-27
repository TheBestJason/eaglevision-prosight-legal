// Takes the names of buttons and settings out of the PC program's own translations, so that the short manual
// calls them what the program calls them. Writes _src/pc-manual/names.json. Run it for every new version:
//   node _src/pc-manual-names.js <folder of the PC program's repository>
const fs = require('fs'), path = require('path');
const [repo] = process.argv.slice(2);
if (!repo) throw new Error('Give the folder of the PC program.');
const dir = path.join(__dirname, 'pc-manual'), out = {}, missing = [];
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.md') && f !== 'en.md')) {
  const l = f.slice(0, -3), { page } = JSON.parse(fs.readFileSync(path.join(repo, 'packages/shared/lang', `${l === 'pt-br' ? 'pt' : l}.json`), 'utf8'));
  const small = s => (l === 'de' ? s : s.toLocaleLowerCase(l));
  const bare = s => s.replace(/[\s:：(（%]*\{\w+\}.*$/, "");
  // Put together or followed by a number in the program.
  const made = {
    'Only when people or vehicles are seen': () => page['Only when {what} are seen'].replace('{what}', page['{some} or {last}'].replace('{some}', small(page.People)).replace('{last}', small(page.Vehicles))),
  };
  out[l] = {};
  for (const [, k] of fs.readFileSync(path.join(dir, f), 'utf8').matchAll(/\*\*(.+?)\*\*/g)) {
    const longer = Object.keys(page).find(x => x !== k && bare(x) === k);
    const name = made[k]?.() ?? page[k] ?? (longer && bare(page[longer]));
    if (name) out[l][k] = name; else missing.push(`${l}: ${k}`);
  }
}
if (missing.length) { console.error(missing.join('\n')); process.exit(1); }
fs.writeFileSync(path.join(dir, 'names.json'), JSON.stringify(out, null, 1) + '\n');
console.log(Object.entries(out).map(([l, n]) => `${l} ${Object.keys(n).length}`).join(', '));
