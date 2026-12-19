// Fills the empty JS containers in the portfolio HTML with the markup the
// page's own scripts produce, so readers that do not run JavaScript see it.
// The scripts still run in the browser and overwrite it with the same markup.
// Usage (needs jsdom: npm install jsdom): node tools/prerender.js . [--check]
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const dir = process.argv[2];
const check = process.argv.includes('--check');
const pages = {
  'index.html': ['grid', 'kit', 'morelist'],
  'demos.html': ['clips', 'aclips'],
  'aipg.html': ['feats', 'clips', 'aclips'],
};

const render = (html) => {
  // Render from a copy whose containers are emptied, so the result is stable.
  const blank = html.replace(/(<div [^>]*id="(\w+)"[^>]*>)([\s\S]*?)(<\/div><!--\/\2-->)/g, '$1$4');
  const dom = new JSDOM(blank, { runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window;
  w.ResizeObserver = class { observe() {} };
  w.matchMedia = () => ({ matches: false });
  const doc = w.document;
  for (const s of [...doc.querySelectorAll('script')]) {
    if (s.type && s.type !== 'text/javascript' && s.type !== 'module') continue; // e.g. JSON-LD data
    const src = s.getAttribute('src');
    const code = src ? fs.readFileSync(path.join(dir, src.split('?')[0]), 'utf8') : s.textContent;
    w.eval(code);
  }
  return doc;
};

let changed = 0;
for (const [file, ids] of Object.entries(pages)) {
  const p = path.join(dir, file);
  let html = fs.readFileSync(p, 'utf8');
  const doc = render(html);
  for (const id of ids) {
    const el = doc.getElementById(id);
    if (!el || !el.innerHTML.trim()) throw new Error(`${file}#${id} rendered empty`);
    const inner = el.innerHTML;
    const marked = new RegExp(`(<div [^>]*id="${id}"[^>]*>)[\\s\\S]*?(<\\/div><!--\\/${id}-->)`);
    const bare = new RegExp(`(<div [^>]*id="${id}"[^>]*>)(<\\/div>)`);
    if (marked.test(html)) html = html.replace(marked, (m, a, b) => a + inner + b);
    else if (bare.test(html)) html = html.replace(bare, (m, a) => a + inner + `</div><!--/${id}-->`);
    else throw new Error(`${file}#${id}: container not found`);
    console.log(`${file}#${id}: ${el.children.length} items`);
  }
  if (html !== fs.readFileSync(p, 'utf8')) {
    changed++;
    if (!check) fs.writeFileSync(p, html);
  }
}
if (check && changed) { console.error(`${changed} page(s) out of date: run prerender.js`); process.exit(1); }
