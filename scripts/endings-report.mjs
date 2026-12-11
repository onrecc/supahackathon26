// Enumerates every possible life (3^10 paths) and reports which endings are reachable.
// Usage: node scripts/endings-report.mjs [lane]   (lane = only list problems for that lane)
import { registerHooks } from 'node:module';
// resolve extensionless TS imports (Node strips the types itself)
registerHooks({
  resolve(spec, ctx, next) {
    try { return next(spec, ctx); } catch (e) { if (spec.startsWith('.')) return next(spec + '.ts', ctx); throw e; }
  },
});
const jiti = { import: (p) => import(new URL(p, import.meta.url).href) };
const { sceneAt, stateAt, MAX_DEPTH } = await jiti.import('../src/content/engine.ts');
const { ENDINGS, LANE_ENDINGS } = await jiti.import('../src/content/core.ts');
const { LANES } = await jiti.import('../src/content/types.ts');
const { BIRTH } = await jiti.import('../src/content/core.ts');
const SCENES = {};
for (const l of LANES) SCENES[l] = (await jiti.import(`../src/content/lanes/${l}.ts`))[l];

const only = process.argv[2];
const problems = [];
const warn = (lane, msg) => (!only || lane === only || lane === '*') && problems.push(`[${lane}] ${msg}`);

// --- static checks on content ---
const len = (lane, what, s, max) => s.length > max && warn(lane, `${what} is ${s.length} chars (max ${max}): ${s}`);
const exitUse = {};
for (const l of LANES) {
  const stages = SCENES[l];
  if (stages.length !== 9) warn(l, `has ${stages.length} stages, want 9`);
  stages.forEach((variants, si) => {
    if (variants.length !== 4) warn(l, `stage ${si + 1} has ${variants.length} variants, want 4`);
    for (const sc of variants) {
      len(l, 'prompt', sc.prompt, 140);
      if (sc.options.length !== 3) warn(l, `scene has ${sc.options.length} options: ${sc.prompt}`);
      for (const o of sc.options) {
        len(l, 'option', o.text, 60);
        for (const k of ['money', 'clout', 'chaos']) if (o[k] !== undefined && (o[k] < -2 || o[k] > 3)) warn(l, `${k} ${o[k]} out of -2..3: ${o.text}`);
        if (o.end) {
          if (!LANE_ENDINGS[l].exits[o.end] && !o.end.startsWith('secret-')) warn(l, `end '${o.end}' is not an exit of this lane: ${o.text}`);
          exitUse[o.end] = (exitUse[o.end] ?? 0) + 1;
        }
        if (o.lane === l) warn(l, `option switches to its own lane: ${o.text}`);
      }
    }
  });
  const ex = Object.keys(LANE_ENDINGS[l].exits);
  if (ex.length !== 4) warn(l, `has ${ex.length} exits, want 4`);
  for (const e of ex) if (!exitUse[e]) warn(l, `exit '${e}' is never used by an option`);
}
for (const e of ENDINGS) {
  len(e.lane ?? '*', `title of ${e.id}`, e.title, 50);
  len(e.lane ?? '*', `epitaph of ${e.id}`, e.epitaph, 140);
  if (e.stub) warn(e.lane ?? '*', `placeholder ending ${e.id}`);
}
const titles = new Map();
for (const e of ENDINGS) if (!e.stub) titles.set(e.title, [...(titles.get(e.title) ?? []), e.id]);
for (const [t, ids] of titles) if (ids.length > 1) warn('*', `duplicate title "${t}": ${ids.join(', ')}`);

// --- enumerate every life ---
const hits = new Map(); // ending id -> probability under random play
let lives = 0, early = 0, pEarly = 0;
const byKind = { full: 0, early: 0, secret: 0 };
function walk(path, p) {
  const st = stateAt(path);
  if (st.endingId) {
    lives++;
    hits.set(st.endingId, (hits.get(st.endingId) ?? 0) + p);
    if (path.length < MAX_DEPTH) { early++; pEarly += p; }
    return;
  }
  const sc = sceneAt(path, st);
  if (!sc) { problems.push(`dead end with no ending at path ${path.join('.')}`); return; }
  for (let c = 0; c < 3; c++) walk([...path, c], p / 3);
}
walk([], 1);
for (const e of ENDINGS) if (hits.has(e.id)) byKind[e.kind]++;

const total = ENDINGS.length;
const reach = ENDINGS.filter((e) => hits.has(e.id));
console.log(`endings defined: ${total} (full ${ENDINGS.filter((e) => e.kind === 'full').length}, early ${ENDINGS.filter((e) => e.kind === 'early').length}, secret ${ENDINGS.filter((e) => e.kind === 'secret').length})`);
console.log(`reachable: ${reach.length}/${total} (full ${byKind.full}, early ${byKind.early}, secret ${byKind.secret})`);
console.log(`distinct lives: ${lives}; ended early: ${early} paths, ${(pEarly * 100).toFixed(1)}% of random play`);
const byLane = {};
for (const e of ENDINGS) if (e.lane) {
  byLane[e.lane] ??= { def: 0, reach: 0, p: 0 };
  byLane[e.lane].def++;
  if (hits.has(e.id)) { byLane[e.lane].reach++; byLane[e.lane].p += hits.get(e.id); }
}
for (const [l, v] of Object.entries(byLane)) console.log(`  ${l.padEnd(9)} ${v.reach}/${v.def} reachable, ${(v.p * 100).toFixed(1)}% of random lives end here`);
const tiers = { hi: 0, lo: 0 };
for (const [id, p] of hits) { const t = id.match(/\.(hi|lo)$/); if (t) tiers[t[1]] += p; }
console.log(`  tier split of full lives: hi ${(tiers.hi * 100).toFixed(1)}%, lo ${(tiers.lo * 100).toFixed(1)}%`);
for (const s of ENDINGS.filter((e) => e.kind === 'secret')) console.log(`  ${s.id}: ${hits.has(s.id) ? (hits.get(s.id) * 100).toFixed(3) + '%' : 'UNREACHABLE'}`);

const unreachable = ENDINGS.filter((e) => !hits.has(e.id) && (!only || e.lane === only));
if (unreachable.length) {
  console.log(`\nunreachable (${unreachable.length}):`);
  for (const e of unreachable.slice(0, 400)) console.log(`  ${e.id}`);
}
if (problems.length) {
  console.log(`\nproblems (${problems.length}):`);
  for (const p of problems.slice(0, 200)) console.log(`  ${p}`);
}
