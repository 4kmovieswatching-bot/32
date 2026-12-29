// Gujarat Travel Assistant - correct one place page with the help of another AI.
//   node place.mjs "Somnath"              -> makes fill-somnath.txt (give this whole file to the AI)
//   node place.mjs somnath.json --check   -> checks the AI's answer, changes nothing
//   node place.mjs somnath.json           -> adds it to the site (src/data/overrides.json)
import fs from 'node:fs';
import path from 'node:path';

const OK_HOSTS = ['gujarattourism.com', 'incredibleindia.gov.in', 'whc.unesco.org', 'gov.in', 'nic.in'];
const FIELDS = {
  overview: ['About the place (2-4 sentences)', false],
  attractions: ['Main things to see', true],
  todo: ['Things to do', true],
  bestTime: ['Best time to visit', false],
  road: ['How to reach by road', false],
  rail: ['Nearest railway station', false],
  air: ['Nearest airport', false],
  fee: ['Timings, weekly off and entry fee', false],
  duration: ['Time needed for the visit', false],
  food: ['Food and stay', false],
  tips: ['Safety and visitor tips', true],
};
const OVERRIDES = 'src/data/overrides.json';

const stop = (msg) => { console.error(msg); process.exit(1); };
const load = async (file) => import('data:text/javascript;charset=utf-8,' + encodeURIComponent(fs.readFileSync(file, 'utf8')));
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9\u0a80-\u0aff]+/g, '');

if (!fs.existsSync('src/data/destinations.js')) stop('Run this inside the project folder (the one that has package.json).');
const { destinations } = await load('src/data/destinations.js');
const { rich } = await load('src/data/rich.js');
const overrides = fs.existsSync(OVERRIDES) ? JSON.parse(fs.readFileSync(OVERRIDES, 'utf8')) : {};

const args = process.argv.slice(2);
const check = args.includes('--check');
const input = args.filter((a) => a !== '--check').join(' ').trim();
if (!input) stop('Write the place name. Example: node place.mjs "Somnath"');

if (/\.(json|txt)$/i.test(input)) apply(input);
else make(input);

function find(name) {
  const q = norm(name);
  const exact = destinations.filter((d) => [d.slug, d.name.en, d.name.gu].some((v) => norm(v) === q));
  if (exact.length === 1) return exact[0];
  const near = destinations.filter((d) => q && [d.slug, d.name.en, d.name.gu].some((v) => norm(v).includes(q)));
  if (near.length === 1) return near[0];
  if (near.length) stop('More than one place matches. Use one of these names:\n  ' + near.map((d) => d.name.en).join('\n  '));
  stop('No page found for "' + name + '". Pages on the site:\n  ' + destinations.map((d) => d.name.en).sort().join('\n  '));
}

function current(d, key) {
  const o = overrides[d.slug]?.fields?.[key];
  const r = rich[d.slug];
  const f = d.facts;
  const base = r
    ? { overview: r.overview, attractions: r.attractions, todo: r.todo, bestTime: r.bestTime, road: r.reach.road, rail: r.reach.rail, air: r.reach.air, fee: r.fee, duration: r.duration, food: r.food, tips: r.tips }
    : { overview: f.overview, attractions: f.attractions, bestTime: f.bestTime, road: f.howToReach, fee: f.ticketTiming, duration: f.timeNeeded, food: f.stayFood, tips: f.safety };
  const v = o || base[key];
  const parts = [v?.text?.en, v?.items?.en?.join(' | ')].filter(Boolean);
  return parts.join(' | ') || 'Verification Pending';
}

function make(name) {
  const d = find(name);
  const template = { slug: d.slug, fields: {} };
  for (const [key, [, list]] of Object.entries(FIELDS)) template.fields[key] = { en: list ? [] : '', gu: list ? [] : '', source: '', label: '' };
  const text = `TASK: Verify and complete the travel information for ONE place in Gujarat, India.
PLACE: ${d.name.en} (${d.name.gu}), ${d.district.en} district
TODAY: ${new Date().toISOString().slice(0, 10)}

RULES
1. Search the web and open every page you use. Allowed sources only: gujarattourism.com, incredibleindia.gov.in, whc.unesco.org, *.gov.in, *.nic.in.
2. No Wikipedia, blogs, travel sites, or your own memory. Never guess or estimate timings, fees, distances or phone numbers.
3. If an official page does not say it, leave that field empty.
4. A filled field REPLACES the current text, so keep any current fact that is still correct and supported by your source.
5. "en" is simple English, "gu" is the same in Gujarati script. Where en is a list, gu must have the same number of items.
6. "source" is the full https link of the page, "label" is the page name.

CURRENT TEXT ON THE SITE
${Object.entries(FIELDS).map(([k, [title]]) => `- ${k} (${title}): ${current(d, k)}`).join('\n')}

ANSWER
First, ONE json code block in exactly this shape (same keys):

\`\`\`json
${JSON.stringify(template, null, 2)}
\`\`\`

Then, outside the block, for every filled field write the exact line from the source that supports it, and list any conflict between sources.
`;
  const file = `fill-${d.slug}.txt`;
  fs.writeFileSync(file, text, 'utf8');
  console.log(`Made ${file}\n1. Give this whole file to an AI with web search on.\n2. Save only its json block as ${d.slug}.json in this folder.\n3. node place.mjs ${d.slug}.json --check`);
}

function official(url) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && OK_HOSTS.some((h) => u.hostname === h || u.hostname.endsWith('.' + h));
  } catch { return false; }
}

function apply(file) {
  if (!fs.existsSync(file)) stop('File not found: ' + path.resolve(file));
  const raw = fs.readFileSync(file, 'utf8');
  const block = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
  let data;
  try { data = JSON.parse((block ? block[1] : raw).replace(/^\uFEFF/, '').trim()); }
  catch (e) { stop('The file is not valid JSON. Save only the json block. (' + e.message + ')'); }
  const d = destinations.find((x) => x.slug === data.slug);
  if (!d || !data.fields) stop('The file needs "slug" (a page on the site) and "fields".');

  const errors = [];
  const facts = {};
  const sources = [];
  for (const [key, v] of Object.entries(data.fields)) {
    if (!Object.values(v || {}).some((x) => (Array.isArray(x) ? x.length : x))) continue;
    if (!FIELDS[key]) { errors.push(key + ': unknown field'); continue; }
    const list = FIELDS[key][1];
    const good = (x) => (list ? Array.isArray(x) && x.length && x.every((i) => typeof i === 'string' && i.trim()) : typeof x === 'string' && x.trim());
    if (!good(v.en) || !good(v.gu) || (list && v.en.length !== v.gu.length)) errors.push(key + ': en and gu must both be filled ' + (list ? '(lists of the same length)' : '(text)'));
    else if (!v.label || !v.source) errors.push(key + ': source and label are needed');
    else if (!official(v.source)) errors.push(key + ': not an official https source: ' + v.source);
    else {
      facts[key] = { status: 'checked', [list ? 'items' : 'text']: { gu: v.gu, en: v.en } };
      sources.push({ label: v.label, url: v.source });
    }
  }
  if (errors.length) stop('Nothing changed. Fix these first:\n  ' + errors.join('\n  '));
  const keys = Object.keys(facts);
  if (!keys.length) stop('No field is filled. Nothing to do.');
  console.log(d.name.en + ': ' + keys.join(', '));
  if (check) return console.log(`Check only: ${keys.length} field(s) ready. Nothing changed.`);

  const old = overrides[d.slug] || { fields: {}, sources: [] };
  overrides[d.slug] = {
    lastChecked: new Date().toISOString().slice(0, 10),
    fields: { ...old.fields, ...facts },
    sources: [...old.sources, ...sources].filter((s, i, all) => all.findIndex((t) => t.url === s.url) === i),
  };
  if (fs.existsSync(OVERRIDES)) fs.copyFileSync(OVERRIDES, OVERRIDES + '.bak');
  fs.writeFileSync(OVERRIDES, JSON.stringify(overrides, null, 2) + '\n', 'utf8');
  console.log(`Done: added to ${OVERRIDES}. Now run: npm run build`);
}
