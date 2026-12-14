/* Rundt meg – service worker (uten nett og raskere start)
   1) Appskallet: siden selv, MapLibre, skrifter og kartets oppsett lagres, så appen starter også uten nett.
   2) Nedlastede områder («Uten nett» i menyen): kartfliser og kartruter som brukeren har lastet ned, ligger i
      cachen «rm-ned». De brukes før nettet (raskere og sparer data); ruter eldre enn 7 dager hentes på nytt når det er nett.
   Wikipedia for området (tekst og bilder) lastes også ned dit. Alt annet (Entur, Overpass …) går rett til nettet som før. Ingenting lagres løpende av kartfliser og ruter:
   det er bare det brukeren selv har valgt å laste ned, som tar plass. */
const SKALL = "rm-skall-v1", NED = "rm-ned";
const UKE = 7 * 864e5;

self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("rm-skall-") && k !== SKALL) await caches.delete(k);
  await self.clients.claim();
})()));

// kartflis fra OpenFreeMap uten versjonsdelen (den endres hver uke), så nedlastede fliser treffer også etter en ny versjon
const FLIS = /^(https:\/\/tiles\.openfreemap\.org\/[^/]+)\/[^/]+\/(\d+\/\d+\/\d+\.pbf)$/;
function flisNokkel(u) { const m = FLIS.exec(u); return m ? m[1] + "/_/" + m[2] : null; }

// cache-først for ting som aldri endres (versjonert adresse) eller nesten aldri (skrifter)
const VARIG = /^https:\/\/(unpkg\.com\/maplibre|unpkg\.com\/maplibre-contour|fonts\.gstatic\.com\/|cdn\.jsdelivr\.net\/npm\/simple-icons@|tiles\.openfreemap\.org\/fonts\/)/;
// nett først, lagret kopi uten nett: kartoppsett og skriftoppsett
const OPPSETT = /^https:\/\/(fonts\.googleapis\.com\/css2|tiles\.openfreemap\.org\/[a-z_]+$)/;

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = r.url;
  if (r.mode === "navigate") { e.respondWith(side(r)); return; }
  const fk = flisNokkel(u);
  if (fk) { e.respondWith(flis(r, fk)); return; }
  const url = new URL(u);
  if (url.origin === location.origin && /\/ruter\/[^/]+\.(json|xml)\.gz$/.test(url.pathname)) { e.respondWith(rute(r)); return; }
  if (url.origin === location.origin && /\/ruter\/indeks\.json$/.test(url.pathname)) { e.respondWith(indeks(r)); return; }
  if (url.origin === location.origin && /\/assets\/[^/]+$/.test(url.pathname)) { e.respondWith(appFil(r)); return; }
  if (/^https:\/\/upload\.wikimedia\.org\//.test(u)) { e.respondWith(bilde(r)); return; }
  if (VARIG.test(u)) { e.respondWith(varig(r)); return; }
  if (OPPSETT.test(u)) { e.respondWith(nettForst(r)); return; }
});

async function side(r) {
  // lagret kopi straks (rask start også med dårlig dekning); ny versjon hentes i bakgrunnen og brukes ved neste oppstart
  const c = await caches.open(SKALL), nokkel = self.registration.scope;
  const nett = fetch(r.url, { cache: "no-cache" }).then(svar => { if (svar.ok) c.put(nokkel, svar.clone()).catch(() => {}); return svar; });
  const har = await c.match(nokkel);
  if (har) { nett.catch(() => {}); return har; }
  return nett;
}
// appens egne filer fra byggingen (assets/…): navnet endres når innholdet endres, så en lagret kopi er alltid riktig.
// Lagres første gang (appen starter også uten nett); høyst 40 filer, de eldste slettes.
const APP = "rm-app"; let appLagt = 0;
async function appFil(r) {
  const c = await caches.open(APP), har = await c.match(r);
  if (har) return har;
  const svar = await fetch(r);
  if (svar.ok) { c.put(r, svar.clone()).catch(() => {}); if (++appLagt % 10 === 0) c.keys().then(k => { for (const x of k.slice(0, Math.max(0, k.length - 40))) c.delete(x); }).catch(() => {}); }
  return svar;
}
async function varig(r) {
  const har = await caches.match(r);   // også skrifter lagret av en nedlasting
  if (har) return har;
  const c = await caches.open(SKALL);
  const svar = await fetch(r);
  if (svar.ok || svar.type === "opaque") c.put(r, svar.clone()).catch(() => {});
  return svar;
}
async function nettForst(r) {
  const c = await caches.open(SKALL);
  const nett = fetch(r).then(svar => { if (svar.ok) c.put(r, svar.clone()).catch(() => {}); return svar; });
  try { return await medFrist(nett, 5000); }
  catch (e) { return (await caches.match(r)) || nett; }
}
// kartflis: nedlastet kopi først, ellers nettet
async function flis(r, nokkel) {
  if (r.cache === "reload") return fetch(r);   // oppdatering av et nedlastet område
  const har = await caches.match(nokkel, { cacheName: NED });
  if (har) return har;
  return fetch(r);
}
// Sist brukte kartruter og oversikten over dem («rm-ruter»): ved ny oppstart (også når Android har lukket appen i bakgrunnen)
// brukes kopien straks, og en ny versjon hentes i bakgrunnen til neste gang – appen slipper å vente på nettet før lista kan vises.
// Høyst 300 ruter; de eldste slettes.
const SIST = "rm-ruter"; let sistLagt = 0;
async function sistForst(r, nokkel, reserve) {
  const c = await caches.open(SIST);
  const nett = fetch(r).then(svar => {
    if (svar.ok) { c.put(nokkel, svar.clone()).catch(() => {}); if (++sistLagt % 30 === 0) c.keys().then(k => { for (const x of k.slice(0, Math.max(0, k.length - 300))) c.delete(x); }).catch(() => {}); }
    return svar;
  });
  const har = await c.match(nokkel);
  if (har) { nett.catch(() => {}); return har; }
  try { const svar = await nett; if (svar.ok || !reserve) return svar; return reserve; }
  catch (e) { if (reserve) return reserve; throw e; }
}
// kartrute: nedlastet kopi hvis den er under en uke gammel (eller uten nett), ellers sist brukte kopi straks (ny hentes i bakgrunnen),
// ellers nettet med den nedlastede kopien som reserve
async function rute(r) {
  if (r.cache === "reload") return fetch(r);   // oppdatering av et nedlastet område
  const nokkel = r.url.split("?")[0];
  const har = await caches.match(nokkel, { cacheName: NED });
  if (har && (Date.now() - (+har.headers.get("x-lagret") || 0) < UKE || self.navigator.onLine === false)) return har;
  return sistForst(r, nokkel, har);
}
// oversikten over rutene: sist brukte kopi straks (ny hentes i bakgrunnen); første gang nettet, og uten nett den som hørte til nedlastingene
async function indeks(r) {
  const nokkel = r.url.split("?")[0];
  const c = await caches.open(SIST);
  if (await c.match(nokkel)) return sistForst(r, nokkel, null);
  const nett = sistForst(r, nokkel, null);
  try { const svar = await medFrist(nett, 6000); if (svar.ok) return svar; throw new Error(); }
  catch (e) { return (await caches.match(nokkel, { cacheName: NED })) || nett; }
}
function medFrist(p, ms) { return new Promise((ok, feil) => { const t = setTimeout(() => feil(new Error("frist")), ms); p.then(v => { clearTimeout(t); ok(v); }, v => { clearTimeout(t); feil(v); }); }); }
// bilder fra Wikipedia/Commons: lagret kopi først (adressen endres aldri), ellers nettet. Hentes med CORS, så kopien ikke
// blir «ugjennomsiktig» (de teller som flere MB hver i nettleserens plass). Høyst 800 bilder; de eldste slettes.
const BILDER = "rm-bilder"; let bilderLagt = 0;
async function bilde(r) {
  if (r.cache === "reload") return fetch(r);   // nedlasting av et område (lagres i «rm-ned»)
  const ned = await caches.match(r.url, { cacheName: NED });   // bilder lastet ned med et område
  if (ned) return ned;
  const c = await caches.open(BILDER), har = await c.match(r.url);
  if (har) return har;
  let svar;
  try { svar = await fetch(r.url, { mode: "cors", credentials: "omit" }); } catch (e) { return fetch(r); }
  if (svar.ok) {
    c.put(r.url, svar.clone()).catch(() => {});
    if (++bilderLagt % 40 === 0) c.keys().then(k => { for (const x of k.slice(0, Math.max(0, k.length - 800))) c.delete(x); }).catch(() => {});
  }
  return svar;
}
