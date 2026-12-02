// Kicks and Co. patch: run from the project root (the folder with package.json):  node kicks-patch.js
const fs = require('fs');
const path = require('path');
const root = process.cwd();
const P = (...a) => path.join(root, ...a);
const read = (f) => fs.readFileSync(f, 'utf8');
const backupDir = P('_backup_before_patch');
function backup(f) {
  const rel = path.relative(root, f);
  const dest = path.join(backupDir, rel);
  if (fs.existsSync(dest)) return;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(f, dest);
}
function write(f, s) { if (fs.existsSync(f)) backup(f); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); }
function walk(d, out = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (['node_modules', '.next', 'public', '_backup_before_patch'].includes(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, out); else if (/\.tsx$/.test(e.name)) out.push(p);
  }
  return out;
}
if (!fs.existsSync(P('package.json')) || !fs.existsSync(P('app'))) { console.error('Run this from the project root (the folder with package.json).'); process.exit(1); }
const log = [];

// 1) New component: the New-Arrivals-style catalogue showing the whole shop, grouped by category.
write(P('components/campaign/shop-index.tsx'), `import CatalogView from '@/components/catalog-view';
import type { Product } from '@/lib/catalog';

const ORDER = ['Lifestyle', 'Running', 'Basketball', 'Classics', 'Outdoor', 'Skate'];

/** Shop catalogue: the exact New Arrivals catalogue format, with every pair shown in one long page grouped by category. */
export default function ShopIndex({ items }: { items: Product[] }) {
  const present = [...new Set(items.map((p) => p.category as string))];
  const categories = [...ORDER.filter((c) => present.includes(c)), ...present.filter((c) => !ORDER.includes(c))];
  const brands = [...new Set(items.map((p) => p.brand))].sort();
  return (
    <div className="of-na-all" id="shop-catalogue">
      <CatalogView heading="THE FULL SHOP / EVERY PAIR" items={items} brandOptions={brands} categoryOptions={categories} />
    </div>
  );
}
`);
log.push('created components/campaign/shop-index.tsx');

// 2) Remove the "Break the norm" poster everywhere it is used, and swap the paginated shop grid for ShopIndex.
for (const f of walk(root)) {
  if (/campaign[\\/]break-poster\.tsx$/.test(f)) continue;
  let s = read(f); const before = s;
  if (/<BreakPoster\b/.test(s)) {
    s = s.replace(/^\s*import\s+BreakPoster\s+from\s+['"][^'"]+['"];?[ \t]*\r?\n/m, '');
    s = s.replace(/[ \t]*<BreakPoster\b[^>]*\/>[ \t]*\r?\n?/g, '');
    log.push('removed BreakPoster from ' + path.relative(root, f));
  }
  if (/<ShopCatalogue\b/.test(s)) {
    s = s.replace(/^(\s*)import\s+ShopCatalogue\s+from\s+['"][^'"]+['"];?/m, "$1import ShopIndex from '@/components/campaign/shop-index';");
    s = s.replace(/<ShopCatalogue\b/g, '<ShopIndex');
    log.push('replaced ShopCatalogue with ShopIndex in ' + path.relative(root, f));
  }
  if (s !== before) write(f, s);
}

// 3) Home hero: background colour follows the active shoe.
const hh = P('components/home-hero.tsx');
if (fs.existsSync(hh)) {
  let s = read(hh);
  if (!s.includes('bgOf(')) {
    s = s.replace(/(const swatchOf = )/, "const HERO_BG: Record<string, string> = { '#ff2fa0': '#a80f5c', '#ff4d4d': '#a3141c', '#4f8bff': '#1c4fd1', '#d7ff3a': '#5d7a12', '#ff9a3d': '#b4501a', '#35d0ff': '#0b7a9e' };\nconst bgOf = (accent: string) => HERO_BG[accent.toLowerCase()] || '#15161a';\n$1");
    s = s.replace(/'--hh-acc': slide\.accent \}/, "'--hh-acc': slide.accent, '--hh-bg': bgOf(slide.accent) }");
    if (s.includes('bgOf(slide.accent)')) { write(hh, s); log.push('home-hero.tsx: background now changes with the shoe'); }
    else log.push('WARNING: could not patch home-hero.tsx style line');
  } else log.push('home-hero.tsx already patched');
}

// 4) CSS: hero background colour + one heading style everywhere.
const css = P('app/outform-campaign.css');
const MARK = '/* ===== KC PATCH: heading + hero colour ===== */';
let c = read(css);
if (!c.includes(MARK)) {
  c += `
${MARK}
.of-hh{background-color:var(--hh-bg,#15161a)!important;background-image:radial-gradient(90% 90% at 55% 35%,rgba(255,255,255,.18) 0%,rgba(255,255,255,0) 58%),radial-gradient(120% 120% at 50% 125%,rgba(0,0,0,.6) 0%,rgba(0,0,0,0) 62%)!important;transition:background-color .8s ease}
.of-hh-eyebrow{color:rgba(255,255,255,.88)!important}
.of-hh-buy,.of-hh-sizes button.is-on{background:#fff!important;border-color:#fff!important;color:var(--hh-bg,#15161a)!important}
.of-hh-swatches button.is-on{box-shadow:0 0 0 3px rgba(255,255,255,.85)!important}
.of-hh-ring li.is-active button{border-color:#fff!important;box-shadow:0 0 0 4px rgba(255,255,255,.35)!important}
.of-hh-stroke{opacity:.55}
/* Hero headings: same face, weight, tracking and size as the category page hero */
.of-cat-title,.of-shophero-h,.of-bh-title,.of-na-title,.of-brands-h,.of-cart-title,.of-wl-title,.of-hh-title,.of-acct-h,.of-grab-title,.page-intro h1,.inner-main .page-intro h1,.auth-panel h1,.inner-main .article-page h1,.not-found h1,main h1{font-family:var(--of-sans)!important;font-weight:700!important;letter-spacing:-.02em!important;word-spacing:normal!important;line-height:1.04!important;font-style:normal!important;text-wrap:balance}
.of-cat-title,.of-shophero-h,.of-bh-title,.of-na-title,.of-brands-h,.of-cart-title,.of-wl-title,.of-grab-title,.page-intro h1,.inner-main .page-intro h1,.auth-panel h1,.inner-main .article-page h1{font-size:clamp(34.56px,4.51vw,63.36px)!important}
.of-hh-title{font-size:clamp(30px,3vw,44px)!important}
.of-cat-title em,.of-shophero-h em,.of-bh-title em,.of-na-title em,.of-brands-h em,.of-cart-title em,.of-wl-title em,.of-grab-title em,.page-intro h1 em,.inner-main .page-intro h1 em,.auth-panel h1 em{font-family:var(--of-sans)!important;font-weight:700!important;font-style:normal!important;font-size:inherit!important;letter-spacing:inherit!important}
/* Section headings: same face and weight (sizes untouched) */
.of-sb-h,.kc-h,.of-std-h,.of-split-h,.of-spiral-title,.of-rows-h,.of-r90-h,.of-pui-title,.of-pp2-h,.of-plinth-h,.of-marine-title,.of-mag-h,.of-flash-h,.of-diag-h,.of-cyan-title,.of-cream-h,.of-cb-h,.of-car-h,.of-bk-h,.of-band-title,.of-wreath-title,.of-shop-title,.catalog-results-head h2,.catalog-group-heading h3,.catalog-empty h3{font-family:var(--of-sans)!important;font-weight:700!important;letter-spacing:-.02em!important;font-style:normal!important}
.of-sb-h em,.kc-h em,.of-std-h em,.of-split-h em,.of-spiral-title em,.of-rows-h em,.of-r90-h em,.of-pui-title em,.of-pp2-h em,.of-plinth-h em,.of-marine-title em,.of-mag-h em,.of-flash-h em,.of-diag-h em,.of-cyan-title em,.of-cream-h em,.of-cb-h em,.of-car-h em,.of-bk-h em,.of-band-title em,.of-wreath-title em{font-family:var(--of-sans)!important;font-weight:700!important;font-style:normal!important}
`;
  write(css, c);
  log.push('app/outform-campaign.css: appended heading + hero colour rules');
} else log.push('CSS already patched');

console.log('\n' + log.map((l) => ' - ' + l).join('\n'));
console.log('\nDone. Backups of changed files are in _backup_before_patch. Now run: npm.cmd run typecheck');