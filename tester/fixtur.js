// Testdata: et lite, fast nabolag rundt testposisjonen (OpenStreetMap-format), så testene alltid ser det samme.
// Butikker, kafeer, holdeplasser, to gater med hus og adresser, og en sti.
export const SENTER = { lat: 60.392, lon: 5.325 };
const off = (dn, de) => [SENTER.lat + dn / 111320, SENTER.lon + de / (111320 * Math.cos(SENTER.lat * Math.PI / 180))];
// Nabolaget som OpenStreetMap-API-et ville sendt det: JSON (som appen ber om) eller XML (eldre format, som appen også tåler)
export function osmJson() { return JSON.stringify({ version: "0.6", elements: lagNabolag() }); }
export function osmXml() {
  const t = o => Object.entries(o || {}).map(([k, v]) => `<tag k="${k}" v="${v}"/>`).join("");
  return '<?xml version="1.0"?><osm version="0.6">' + lagNabolag().map(e => e.type === "node" ? `<node id="${e.id}" lat="${e.lat}" lon="${e.lon}">${t(e.tags)}</node>`
    : `<way id="${e.id}">` + e.nodes.map(x => `<nd ref="${x}"/>`).join("") + t(e.tags) + "</way>").join("") + "</osm>";
}
function lagNabolag() {
  let id = 1;
  const noder = [], veier = [];
  const node = ([la, lo], tags) => { const i = id++; noder.push({ type: "node", id: i, lat: +la.toFixed(7), lon: +lo.toFixed(7), ...(tags ? { tags } : {}) }); return i; };
  // butikker av samme type (Krets trenger minst to andre)
  const butikker = [[60, 40], [-80, 120], [150, -60], [-170, -140], [220, 200], [-260, 260], [300, -280], [-330, -20], [90, -350], [380, 110]];
  butikker.forEach(([dn, de], i) => node(off(dn, de), { shop: "supermarket", name: "Testbutikk " + (i + 1) }));
  [[30, -30], [-50, 70], [110, 160], [-140, -90], [200, -150], [-210, 190]].forEach(([dn, de], i) => node(off(dn, de), { amenity: "cafe", name: "Testkafé " + (i + 1) }));
  [[40, 80], [-120, -40], [170, 30]].forEach(([dn, de], i) => node(off(dn, de), { highway: "bus_stop", name: "Teststopp " + (i + 1) }));
  // to gater med hus og adresser
  for (const [gate, n, dn0, de0, sn, se] of [["Testveien", 20, -100, -200, 0, 18], ["Prøvegata", 12, 120, -150, 14, 0]]) {
    for (let h = 1; h <= n; h++) {
      const [la, lo] = off(dn0 + sn * h, de0 + se * h), d = 0.00006;
      const ids = [node([la - d, lo - d * 2]), node([la - d, lo + d * 2]), node([la + d, lo + d * 2]), node([la + d, lo - d * 2])];
      veier.push({ type: "way", id: 100000 + veier.length, nodes: ids.concat(ids[0]), tags: { building: "house", "addr:street": gate, "addr:housenumber": String(h) } });
    }
  }
  // en sti
  const sti = []; for (let k = 0; k <= 12; k++) sti.push(node(off(150 + 8 * k, 100 + 10 * k)));
  veier.push({ type: "way", id: 200000 + veier.length, nodes: sti, tags: { highway: "path", name: "Teststien" } });
  return noder.concat(veier);
}

// Samme nabolag som kartruter (appens eget kompakte format): én rute som dekker alt, og oversikten over rutene
export function ruteIndeks() { return JSON.stringify({ format: "json", rot: [59, 4, 62, 7], maksNiva: 0, blader: [""] }); }
export function ruteRot() {
  const el = lagNabolag(), pos = new Map(el.filter(e => e.type === "node").map(e => [e.id, e]));
  const n = [], w = [];
  for (const e of el) {
    if (e.type === "node" && e.tags) n.push([e.id, Math.round(e.lat * 1e6), Math.round(e.lon * 1e6), e.tags]);
    if (e.type === "way") { const c = []; let y = 0, x = 0; for (const id of e.nodes) { const p = pos.get(id), Y = Math.round(p.lat * 1e6), X = Math.round(p.lon * 1e6); c.push(Y - y, X - x); y = Y; x = X; } w.push([e.id, e.tags, null, c]); }
  }
  return JSON.stringify({ n, w, r: [] });
}
