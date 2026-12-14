// Felles for testene: appen åpnes med testposisjonen, og alle forespørsler ut av appen får faste svar
// (kartfliser tomme, OpenStreetMap = testnabolaget, alt annet tomt), så testene ikke avhenger av nettet.
import { expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { osmXml, osmJson, ruteIndeks, ruteRot, SENTER } from "./fixtur.js";
const LOKAL = {
  "maplibre-gl.js": "node_modules/maplibre-gl/dist/maplibre-gl.js",
  "maplibre-gl.css": "node_modules/maplibre-gl/dist/maplibre-gl.css",
  "index.min.js": "node_modules/maplibre-contour/dist/index.min.js",
};
export async function apneAppen(page, context, { kartruter = false } = {}) {
  const feil = [];
  page.on("pageerror", e => feil.push(String(e)));
  await context.grantPermissions(["geolocation"]);
  await context.setGeolocation({ latitude: SENTER.lat, longitude: SENTER.lon, accuracy: 8 });
  const xml = osmXml(), json = osmJson();
  await page.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, route => {
    const u = route.request().url();
    if (u.includes("unpkg.com")) { const k = Object.keys(LOKAL).find(x => u.endsWith(x)); if (k) return route.fulfill({ body: readFileSync(LOKAL[k]), contentType: k.endsWith(".css") ? "text/css" : "application/javascript" }); }
    if (kartruter && u.includes("/api/0.6/map")) return route.fulfill({ status: 500, body: "" });   // med kartruter skal API-et ikke trengs
    if (u.includes("/api/0.6/map.json")) return route.fulfill({ status: 200, contentType: "application/json", body: json });
    if (u.includes("/api/0.6/map")) return route.fulfill({ status: 200, contentType: "text/xml", body: xml });
    if (u.includes("tiles.openfreemap.org/") && !/\.pbf$|\/fonts\//.test(u)) return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ tilejson: "2.0.0", tiles: ["https://tiles.openfreemap.org/t/{z}/{x}/{y}.pbf"], minzoom: 0, maxzoom: 14, vector_layers: [] }) });
    if (/\.(pbf|png|jpe?g|webp)(\?|$)/.test(u)) return route.fulfill({ status: 204, body: "" });
    if (/overpass|interpreter/.test(u)) return route.fulfill({ status: 200, contentType: "application/json", body: '{"elements":[]}' });
    return route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
  });
  // kartruter (som på den ekte nettsiden): oversikten og én rute med nabolaget; ellers finnes de ikke, og appen bruker API-et
  await page.route(/\/ruter\//, route => {
    const u = route.request().url();
    if (!kartruter) return route.fulfill({ status: 404, body: "" });
    if (u.includes("indeks.json")) return route.fulfill({ status: 200, contentType: "application/json", body: ruteIndeks() });
    return route.fulfill({ status: 200, contentType: "application/octet-stream", body: ruteRot() });
  });
  await page.goto("/");
  await expect(page.locator("body")).toHaveClass(/\bklar\b/, { timeout: 60000 });
  return feil;
}
export const ingenFeil = feil => expect(feil.filter(e => !/cross-origin/.test(e))).toEqual([]);

// åpner en gruppe i lista og velger kategorien i den (radene lages først da), til en rad med teksten finnes
export async function finnRad(page, tekst, kat) {
  const rad = page.locator("#liste [data-id]", { hasText: tekst }).first();
  const grupper = page.locator("#liste details.hoved > summary");
  await expect(grupper.first()).toBeVisible({ timeout: 30000 });
  for (let i = 0; i < (await grupper.count()) && !(await rad.isVisible().catch(() => false)); i++) {
    const sm = grupper.nth(i), d = sm.locator("xpath=..");
    if (!(await d.evaluate(x => x.open))) { await sm.scrollIntoViewIfNeeded(); await sm.click(); }
    const k = d.locator(`.samlere button[data-kat="${kat}"]`);
    if (await k.count()) { await k.first().click(); await page.waitForTimeout(400); }
  }
  await expect(rad).toBeVisible({ timeout: 10000 });
  return rad;
}
