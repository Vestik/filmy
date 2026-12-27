// Stáhne z TMDB data ke všem filmům:
//   filmy-tmdb.js  další filmy vybrané podle PLAN (jednou vybrané už zůstávají)
//   plakaty.js     odkazy na plakáty
//   info/*.json    popisy, hodnocení a herci, aplikace je načítá až při otevření informací
// Klíč čte jen z proměnné TMDB_KEY (tajný údaj repozitáře), nikam ho nezapisuje.
import {readFile, writeFile, mkdir} from 'node:fs/promises';

// Kolik nejznámějších filmů z kterého roku přidat; 'cs' jsou české filmy od roku 2010.
const PLAN = {cs: 60, 2026: 59};
for (let y = 2000; y <= 2025; y++) PLAN[y] = y >= 2020 ? 66 : y >= 2015 ? 48 : y >= 2010 ? 29 : 10;

const KEY = (process.env.TMDB_KEY || '').trim();
if (!KEY) {
  console.log('::warning::Chybí tajný údaj TMDB_KEY. Přidej ho v Settings → Secrets and variables → Actions a spusť workflow znovu.');
  process.exit(0);
}
const API = process.env.TMDB_API || 'https://api.themoviedb.org/3/';
const root = new URL('../', import.meta.url);
const RAW = new Function(await readFile(new URL('filmy.js', root), 'utf8') + ';return RAW')();

// stejné jako v aplikace.js, musí vyjít stejná id
const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const films = RAW.split('\n').map(l => { const [t, o, y] = l.split('|'); return {t, o, y: +y, id: slug(o || t) + '-' + y}; });

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function api(path, q) {
  const u = new URL(path, API), h = {accept: 'application/json'};
  for (const k in q) u.searchParams.set(k, q[k]);
  if (KEY.length > 60) h.Authorization = 'Bearer ' + KEY; else u.searchParams.set('api_key', KEY);
  for (let i = 0; ; i++) {
    let s = 'síť';
    try { const r = await fetch(u, {headers: h}); if (r.ok) return await r.json(); s = r.status; } catch {}
    if (s === 401) { console.log('::error::TMDB klíč nepřijalo. Zkontroluj hodnotu TMDB_KEY.'); process.exit(1); }
    if (i === 3) throw Error('TMDB odpovědělo chybou: ' + s);
    await sleep(1500 * (i + 1));
  }
}
const names = a => (a || []).map(x => ({name: x.name}));
const shape = x => ({overview: x.overview || '', runtime: x.runtime || 0, vote_average: x.vote_average || 0, vote_count: x.vote_count || 0,
  original_title: x.original_title || '', imdb: x.imdb_id || '', genres: names(x.genres), production_countries: names(x.production_countries),
  credits: {cast: (x.credits?.cast || []).slice(0, 8).map(c => ({name: c.name, character: c.character || ''}))}});
const movie = id => api('movie/' + id, {language: 'cs-CZ', append_to_response: 'credits'});
const pool = async (list, fn) => { const q = [...list]; await Promise.all(Array.from({length: 6}, async () => { while (q.length) await fn(q.shift()); })); };
async function load(f) {
  const want = [norm(f.t), norm(f.o)].filter(Boolean);
  const exact = L => L.find(m => want.includes(norm(m.title)) || want.includes(norm(m.original_title)));
  let any = null, hit = null;
  for (const [query, y] of [[f.o || f.t, f.y], [f.t, f.y], [f.o || f.t, 0]]) {
    let L = (await api('search/movie', {query, include_adult: 'false', language: 'en-US', ...(y ? {year: y} : {})})).results || [];
    L = L.filter(m => Math.abs(+(m.release_date || '').slice(0, 4) - f.y) < 2);
    hit = exact(L); any ||= L[0];
    if (hit) break;
  }
  const m = hit || any;
  if (!m) return null;
  if (!hit) console.log(`Zkontrolovat: ${f.t} (${f.y}) -> ${m.title}`);
  const x = await movie(m.id);
  return {id: m.id, p: m.poster_path || x.poster_path || '', d: shape(x)};
}

const out = {}, missing = [];
await pool(films, async f => { const r = await load(f); if (r?.p) out[f.id] = r; else missing.push(f.t); });
const n = Object.keys(out).length;
console.log(`Plakáty: ${n} z ${films.length}` + (missing.length ? '. Chybí: ' + missing.join(', ') : ''));
if (n < films.length * .8) { console.log('::error::Našlo se podezřele málo filmů, původní data nechávám.'); process.exit(1); }

// ---- další filmy z TMDB
let extra = [];
try { extra = new Function(await readFile(new URL('filmy-tmdb.js', root), 'utf8') + ';return EXTRA')(); } catch {}
const have = new Set([...Object.values(out).map(x => x.id), ...extra.map(e => e.m)]);
const MAP = {28: 'a', 12: 'a', 878: 's', 14: 'f', 80: 'k', 53: 'k', 9648: 'k', 35: 'c', 10751: 'c', 36: 'h', 18: 'd', 10749: 'd', 10402: 'd'};
const genre = g => g.includes(16) ? 'n' : g.includes(27) ? 'o' : g.includes(10752) || g.includes(37) ? 'h' : MAP[g.find(x => MAP[x])] || 'd';
const latin = t => !/[^\u0000-\u024f\u1e00-\u1eff\u2000-\u22ff]/.test(t);
const clean = t => String(t || '').replace(/\s+/g, ' ').trim();
const today = new Date().toISOString().slice(0, 10);
const picked = [];
for (const [b, count] of Object.entries(PLAN)) {
  let need = count - extra.filter(e => e.b === b).length;
  for (let page = 1; need > 0 && page <= 15; page++) {
    const q = {language: 'en-US', include_adult: 'false', sort_by: 'vote_count.desc', without_genres: '99,10770', 'with_runtime.gte': 60, 'primary_release_date.lte': today, page,
      ...(b === 'cs' ? {with_original_language: 'cs', 'primary_release_date.gte': '2010-01-01'} : {primary_release_year: b})};
    const L = (await api('discover/movie', q)).results || [];
    if (!L.length) break;
    for (const x of L) if (need > 0 && x.poster_path && x.release_date && !have.has(x.id)) { have.add(x.id); picked.push({b, x}); need--; }
  }
  if (need > 0) console.log(`Pro ${b} chybí ${need} filmů`);
}
const fresh = new Map(picked.map(p => [p.x.id, p.x]));
extra.push(...picked.map(({b, x}) => ({b, m: x.id})));
const gone = [];
await pool(extra, async e => {
  let x; try { x = await movie(e.m); } catch { gone.push(e.m); return; }
  const en = fresh.get(e.m);
  if (en) Object.assign(e, {t: clean(latin(x.title) ? x.title : en.title), o: clean(x.original_title), y: +en.release_date.slice(0, 4), g: genre(en.genre_ids || []),
    r: (x.credits?.crew || []).filter(c => c.job === 'Director').slice(0, 3).map(c => c.name).join(', '), h: clean(x.tagline), ...(x.original_language === 'cs' ? {cz: 1} : {}), p: en.poster_path});
  if (!x.overview && en?.overview) x.overview = en.overview;
  if (e.o === e.t) e.o = '';
  out['tm-' + e.m] = {id: e.m, p: e.p, d: shape(x)};
});
extra = extra.filter(e => e.t);
console.log(`Další filmy: ${extra.length}, nově ${picked.length}` + (gone.length ? `, nenačteno ${gone.length}` : ''));
await writeFile(new URL('filmy-tmdb.js', root), '// Filmy vybrané z TMDB skriptem scripts/plakaty.mjs. Řádky se nemažou, aby seděly uložené seznamy.\nconst EXTRA=[\n' + extra.map(e => JSON.stringify(e)).join(',\n') + '\n];\n');

// ---- čísla filmů na ČSFD z Wikidat, jen kvůli odkazům; hodnocení se odtud nebere
const old = {};
for (let c = 0; ; c++) { try { Object.assign(old, JSON.parse(await readFile(new URL(`info/${c}.json`, root), 'utf8'))); } catch { break; } }
const csfd = new Map(), all = Object.values(out);
try {
  for (let i = 0; i < all.length; i += 250) {
    const query = `SELECT ?t ?c WHERE { VALUES ?t { ${all.slice(i, i + 250).map(x => `"${x.id}"`).join(' ')} } ?f wdt:P4947 ?t; wdt:P2529 ?c. }`;
    const r = await fetch(process.env.WD_API || 'https://query.wikidata.org/sparql', {method: 'POST', body: new URLSearchParams({query}),
      headers: {accept: 'application/sparql-results+json', 'user-agent': 'na-co-koukat/1.0 (https://github.com/Vestik/filmy)'}});
    if (!r.ok) throw Error(r.status);
    for (const b of (await r.json()).results.bindings) if (/^\d+$/.test(b.c.value)) csfd.set(b.t.value, b.c.value);
    await sleep(1500);
  }
} catch (e) { console.log('::warning::Wikidata neodpověděla (' + e.message + '), nechávám dřívější odkazy na ČSFD.'); }
for (const id in out) out[id].d.csfd = csfd.get(String(out[id].id)) || old[id]?.csfd || '';
console.log(`Přímé odkazy: ČSFD ${all.filter(x => x.d.csfd).length}, IMDb ${all.filter(x => x.d.imdb).length} z ${all.length}`);

// ---- plakáty zvlášť, podrobnosti po padesáti
const ids = [...films.map(f => f.id), ...extra.map(e => 'tm-' + e.m)], lines = [], SIZE = 50;
await mkdir(new URL('info/', root), {recursive: true});
for (let c = 0; c * SIZE < ids.length; c++) {
  const part = {};
  for (const id of ids.slice(c * SIZE, (c + 1) * SIZE)) {
    const o = out[id], v = o?.d.vote_count >= 50 ? Math.round(o.d.vote_average * 10) / 10 : 0, r = o?.d.runtime || 0; if (o) part[id] = o.d;
    if (id.startsWith('tm-')) lines.push(`${JSON.stringify(id)}:{c:${c},v:${v},r:${r}}`);
    else if (o) lines.push(`${JSON.stringify(id)}:${JSON.stringify({id: o.id, p: o.p, c, v, r})}`);
  }
  await writeFile(new URL(`info/${c}.json`, root), JSON.stringify(part));
}
await writeFile(new URL('plakaty.js', root), '// Vytváří scripts/plakaty.mjs z dat TMDB, neupravuj ručně.\nconst TM={\n' + lines.join(',\n') + '\n};\n');
