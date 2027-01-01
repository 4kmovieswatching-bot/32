import { access, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const say = (message) => console.log('[site-audit] ' + message);
const fail = (message) => errors.push(message);

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const found = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...await walk(full));
    else if (entry.isFile()) found.push(full);
  }
  return found;
}

async function exists(relativePath) {
  try {
    await access(path.join(root, relativePath));
    return true;
  } catch {
    return false;
  }
}

const srcFiles = await walk(path.join(root, 'src'));
const appFiles = srcFiles.filter((file) => file.includes(path.sep + 'app' + path.sep));
const textFiles = srcFiles.filter((file) => /\.(?:js|jsx|mjs|css|json)$/.test(file));
const contents = new Map();
for (const file of textFiles) contents.set(file, await readFile(file, 'utf8'));

function routesUnder(relativeRoot) {
  const base = path.join(root, relativeRoot);
  return appFiles
    .filter((file) => file.startsWith(base + path.sep) && /[\\/]page\.(?:js|jsx)$/.test(file))
    .map((file) => {
      const rel = path.relative(base, path.dirname(file)).split(path.sep).filter(Boolean);
      return rel.length ? '/' + rel.join('/') : '/';
    });
}

// 1. Every public route must have an English and Gujarati counterpart.
const enRoutes = routesUnder('src/app/(en)');
const guRoutes = routesUnder('src/app/(gu)/gu');
const enSet = new Set(enRoutes);
const guSet = new Set(guRoutes);
for (const route of enSet) if (!guSet.has(route)) fail('Missing Gujarati page for ' + route);
for (const route of guSet) if (!enSet.has(route)) fail('Gujarati page has no English counterpart: ' + route);
if (enSet.size !== enRoutes.length) fail('Duplicate English page route detected');
if (guSet.size !== guRoutes.length) fail('Duplicate Gujarati page route detected');
say('Bilingual routes: ' + enSet.size + ' English / ' + guSet.size + ' Gujarati');

// 2. Destination data must have unique slugs, bilingual names and map queries.
const destinationsFile = path.join(root, 'src/data/destinations.js');
const destinationsText = await readFile(destinationsFile, 'utf8');
const slugs = [...destinationsText.matchAll(/"slug"\s*:\s*"([^"]+)"/g)].map((match) => match[1]);
const uniqueSlugs = new Set(slugs);
if (slugs.length < 61) fail('Expected at least 61 destination records; found ' + slugs.length);
if (uniqueSlugs.size !== slugs.length) fail('Duplicate destination slug detected');
const bilingualNames = [...destinationsText.matchAll(/"name"\s*:\s*\{\s*"gu"\s*:\s*"[^"]+"\s*,\s*"en"\s*:\s*"[^"]+"/g)].length;
const mapQueries = [...destinationsText.matchAll(/"mapsQuery"\s*:\s*"[^"]+"/g)].length;
if (bilingualNames !== slugs.length) fail('Destination bilingual names mismatch: ' + bilingualNames + '/' + slugs.length);
if (mapQueries !== slugs.length) fail('Destination Maps queries mismatch: ' + mapQueries + '/' + slugs.length);
say('Destination records: ' + slugs.length + '; bilingual names and Maps queries checked');

// 3. City Explorer cards, registry, loaders, data modules and routes must agree.
const citiesText = await readFile(path.join(root, 'src/components/cities.js'), 'utf8');
const registryText = await readFile(path.join(root, 'src/lib/cityRegistry.js'), 'utf8');
const cardsBlock = citiesText.match(/export const CITIES\s*=\s*\[([\s\S]*?)\n\];/);
const registryBlock = registryText.match(/export const CITY_SLUGS\s*=\s*\[([\s\S]*?)\];/);
const loadersBlock = registryText.match(/const LOADERS\s*=\s*\{([\s\S]*?)\n\};/);
if (!cardsBlock || !registryBlock || !loadersBlock) {
  fail('Could not parse City Explorer registry declarations');
} else {
  const cardSlugs = [...cardsBlock[1].matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
  const registrySlugs = [...registryBlock[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  const loaders = [...loadersBlock[1].matchAll(/^\s*([a-z0-9-]+):\s*\(\)\s*=>\s*import\('\.\.\/data\/([^']+)'\)/gm)]
    .map((m) => ({ slug: m[1], module: m[2] }));
  const checkSet = (label, list) => {
    if (new Set(list).size !== list.length) fail('Duplicate ' + label + ' slug');
  };
  checkSet('City card', cardSlugs);
  checkSet('City registry', registrySlugs);
  const cardSet = new Set(cardSlugs);
  const registrySet = new Set(registrySlugs);
  for (const slug of cardSet) if (!registrySet.has(slug)) fail('City card missing from registry: ' + slug);
  for (const slug of registrySet) {
    if (!cardSet.has(slug)) fail('Registry city missing from cards: ' + slug);
    if (!loaders.some((loader) => loader.slug === slug)) fail('City data loader missing: ' + slug);
    if (!await exists('src/app/(en)/' + slug + '/page.jsx')) fail('English City Explorer route missing: ' + slug);
    if (!await exists('src/app/(gu)/gu/' + slug + '/page.js')) fail('Gujarati City Explorer route missing: ' + slug);
  }
  for (const loader of loaders) if (!await exists('src/data/' + loader.module + '.js')) fail('City data module missing: ' + loader.module + '.js');
  say('City Explorer: ' + cardSlugs.length + ' cards, ' + registrySlugs.length + ' registry entries, ' + loaders.length + ' loaders');
}

// 4. Every literal local image path in source must resolve to a file in /public.
const imageRefs = new Set();
for (const content of contents.values()) {
  for (const match of content.matchAll(/(["'])(\/images\/[^"'\s)]+)\1/g)) {
    if (!match[2].includes('$')) imageRefs.add(match[2].split(/[?#]/)[0]);
  }
  for (const match of content.matchAll(/url\(\s*(['"]?)(\/images\/[^'")\s]+)\1\s*\)/g)) {
    imageRefs.add(match[2].split(/[?#]/)[0]);
  }
}
for (const imagePath of imageRefs) {
  const relative = imagePath.replace(/^\/+/, '');
  if (relative.split('/').includes('..')) fail('Unsafe local image path: ' + imagePath);
  else if (!await exists('public/' + relative)) fail('Missing local image: ' + imagePath);
}
say('Local image references: ' + imageRefs.size + '; all resolved');

// 5. Small-image variants used by thumb() must exist.
const imageMap = await readFile(path.join(root, 'src/lib/images.js'), 'utf8');
const smallBlock = imageMap.match(/const HAS_SMALL\s*=\s*new Set\(\[([\s\S]*?)\]\);/);
if (smallBlock) {
  const smallPaths = [...smallBlock[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  const explicitBlock = imageMap.match(/const SMALL_IMAGE_PATHS\s*=\s*\{([\s\S]*?)\};/);
  const explicit = new Map(explicitBlock ? [...explicitBlock[1].matchAll(/'([^']+)'\s*:\s*'([^']+)'/g)].map((m) => [m[1], m[2]]) : []);
  for (const original of smallPaths) {
    const thumb = explicit.get(original) || (original.endsWith('.webp') ? original.replace('.webp', '-sm.webp') : original);
    if (!await exists('public' + thumb)) fail('Missing thumbnail variant for ' + original + ': ' + thumb);
  }
} else {
  fail('Could not parse HAS_SMALL image list');
}

// 6. Trip Planner routes, sitemap entries and My Trip hand-off must stay connected.
const plannerData = await readFile(path.join(root, 'src/data/trip-planner-trips.js'), 'utf8');
const plannerSlugs = [...plannerData.matchAll(/slug:\s*'([^']+)'/g)].map((match) => match[1]);
const plannerSitemap = await readFile(path.join(root, 'src/app/sitemap.js'), 'utf8');
const plannerPaths = await readFile(path.join(root, 'src/lib/paths.js'), 'utf8');
const builderEn = await readFile(path.join(root, 'src/app/(en)/trip-planner/build/page.js'), 'utf8');
const builderGu = await readFile(path.join(root, 'src/app/(gu)/gu/trip-planner/build/page.js'), 'utf8');
const workbench = await readFile(path.join(root, 'src/components/trip-planner-workbench.js'), 'utf8');
if (!plannerSitemap.includes('paths.plans') || !plannerPaths.includes("plans: '/trip-planner'")) fail('Trip Planner discovery page missing from sitemap');
if (!plannerSitemap.includes("curatedTripPlans.map((p) => '/trip-planner/' + p.slug)")) fail('Ready-made Trip Planner details missing from sitemap');
if (!builderEn.includes('index: false') || !builderGu.includes('index: false')) fail('Custom Trip Builder should remain noindex');
if (!workbench.includes('toggleMyTrip') || !workbench.includes("lp('/budget-calculator')")) fail('Trip Builder hand-off links to My Trip / Budget Calculator are missing');
say('Trip Planner: ' + plannerSlugs.length + ' curated plans; sitemap and tool hand-offs checked');

// 7. AI Assistant must stay noindex and outside the sitemap.
const enAssistant = await readFile(path.join(root, 'src/app/(en)/ai-assistant/page.js'), 'utf8');
const guAssistant = await readFile(path.join(root, 'src/app/(gu)/gu/ai-assistant/page.js'), 'utf8');
const sitemap = await readFile(path.join(root, 'src/app/sitemap.js'), 'utf8');
if (!enAssistant.includes('noindex: true')) fail('English AI Assistant page must remain noindex');
if (!guAssistant.includes('guMetadata(baseMetadata')) fail('Gujarati AI Assistant must inherit the English noindex metadata');
if (sitemap.includes('/ai-assistant')) fail('AI Assistant must not be listed in the sitemap');
say('AI Assistant indexing policy: checked');

if (errors.length) {
  console.error('\nSite audit failed with ' + errors.length + ' issue(s):');
  for (const error of errors) console.error('- ' + error);
  process.exitCode = 1;
} else {
  say('PASS: no route, destination, City Explorer, or local image integrity issues found.');
}
