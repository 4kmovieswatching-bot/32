// Merges corrections added by place.mjs (src/data/overrides.json) over a destination page.
export function applyOverride(r, o) {
  if (!o) return r;
  const f = o.fields || {};
  const out = { ...r, lastChecked: o.lastChecked || r.lastChecked };
  // Pages marked "clean" draw bestTime and todo as cards, so they need a list.
  const asList = (v) => (v.items ? v : { status: v.status, items: { gu: [v.text.gu], en: [v.text.en] } });
  if (f.overview) out.overview = f.overview;
  if (f.attractions) out.attractions = f.attractions;
  if (f.todo) out.todo = f.todo;
  if (f.bestTime) out.bestTime = r.clean ? asList(f.bestTime) : f.bestTime;
  if (f.road || f.rail || f.air) out.reach = { road: f.road || r.reach.road, rail: f.rail || r.reach.rail, air: f.air || r.reach.air };
  if (f.fee) out.fee = f.fee;
  if (f.duration) out.duration = f.duration;
  if (f.food) out.food = f.food;
  if (f.tips) out.tips = f.tips;
  const have = new Set(r.sources.map((s) => s.url));
  out.sources = [...r.sources, ...(o.sources || []).filter((s) => !have.has(s.url)).map((s) => ({ ...s, official: false }))];
  return out;
}
