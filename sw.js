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
// kartrute: nedlastet kopi hvis den er under en uke gammel (eller uten nett), ellers nettet med kopien som reserve
async function rute(r) {
  if (r.cache === "reload") return fetch(r);   // oppdatering av et nedlastet område
  const nokkel = r.url.split("?")[0];
  const har = await caches.match(nokkel, { cacheName: NED });
  if (har && (Date.now() - (+har.headers.get("x-lagret") || 0) < UKE || self.navigator.onLine === false)) return har;
  try { const svar = await fetch(r); if (svar.ok || !har) return svar; return har; }
  catch (e) { if (har) return har; throw e; }
}
// oversikten over rutene: nettet først; uten nett den som hørte til nedlastingene
async function indeks(r) {
  const nett = fetch(r);
  try { const svar = await medFrist(nett, 6000); if (svar.ok) return svar; throw new Error(); }
  catch (e) { return (await caches.match(r.url.split("?")[0], { cacheName: NED })) || nett; }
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
