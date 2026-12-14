// Testdata: et lite, fast nabolag rundt testposisjonen (OpenStreetMap-format), så testene alltid ser det samme.
// Butikker, kafeer, holdeplasser, to gater med hus og adresser, og en sti.
export const SENTER = { lat: 60.392, lon: 5.325 };
const off = (dn, de) => [SENTER.lat + dn / 111320, SENTER.lon + de / (111320 * Math.cos(SENTER.lat * Math.PI / 180))];
export function osmXml() {
  let id = 1;
  const noder = [], veier = [];
  const node = ([la, lo], tags = {}) => { const i = id++; noder.push(`<node id="${i}" lat="${la.toFixed(7)}" lon="${lo.toFixed(7)}">` + Object.entries(tags).map(([k, v]) => `<tag k="${k}" v="${v}"/>`).join("") + "</node>"); return i; };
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
      veier.push(`<way id="${100000 + veier.length}">` + ids.concat(ids[0]).map(x => `<nd ref="${x}"/>`).join("") + `<tag k="building" v="house"/><tag k="addr:street" v="${gate}"/><tag k="addr:housenumber" v="${h}"/></way>`);
    }
  }
  // en sti
  const sti = []; for (let k = 0; k <= 12; k++) sti.push(node(off(150 + 8 * k, 100 + 10 * k)));
  veier.push(`<way id="${200000 + veier.length}">` + sti.map(x => `<nd ref="${x}"/>`).join("") + '<tag k="highway" v="path"/><tag k="name" v="Teststien"/></way>');
  return '<?xml version="1.0"?><osm version="0.6">' + noder.join("") + veier.join("") + "</osm>";
}
