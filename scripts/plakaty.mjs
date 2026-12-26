// Stáhne z TMDB odkazy na plakáty a informace ke všem filmům z filmy.js a uloží je do plakaty.js.
// Klíč čte jen z proměnné TMDB_KEY (tajný údaj repozitáře), nikam ho nezapisuje.
import {readFile, writeFile} from 'node:fs/promises';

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
  const x = await api('movie/' + m.id, {language: 'cs-CZ', append_to_response: 'credits'});
  return {id: m.id, p: m.poster_path || x.poster_path || '', d: {
    overview: x.overview || '', runtime: x.runtime || 0, vote_average: x.vote_average || 0, vote_count: x.vote_count || 0,
    original_title: x.original_title || '', genres: names(x.genres), production_countries: names(x.production_countries),
    credits: {cast: (x.credits?.cast || []).slice(0, 8).map(c => ({name: c.name, character: c.character || ''}))}}};
}
const out = {}, queue = [...films], missing = [];
await Promise.all(Array.from({length: 5}, async () => {
  while (queue.length) { const f = queue.shift(); const r = await load(f); if (r?.p) out[f.id] = r; else missing.push(f.t); }
}));
const n = Object.keys(out).length;
console.log(`Plakáty: ${n} z ${films.length}` + (missing.length ? '. Chybí: ' + missing.join(', ') : ''));
if (n < films.length * .8) { console.log('::error::Našlo se podezřele málo filmů, původní data nechávám.'); process.exit(1); }
const lines = films.filter(f => out[f.id]).map(f => JSON.stringify(f.id) + ':' + JSON.stringify(out[f.id]));
await writeFile(new URL('plakaty.js', root), '// Vytváří scripts/plakaty.mjs z dat TMDB, neupravuj ručně.\nconst TM={\n' + lines.join(',\n') + '\n};\n');
