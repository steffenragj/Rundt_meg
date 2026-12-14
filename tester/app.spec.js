// Røyktest av de viktigste funksjonene i Rundt meg. Kjøres av GitHub før hver publisering (se .github/workflows/testside.yml):
// feiler en test, legges ikke den nye versjonen ut.
import { test, expect } from "@playwright/test";
import { apneAppen, ingenFeil, finnRad } from "./oppsett.js";

test("starter og viser steder i lista", async ({ page, context }) => {
  const feil = await apneAppen(page, context);
  await finnRad(page, "Testkafé", "Kafé");
  await expect(page.locator("#kart canvas")).toHaveCount(1);
  ingenFeil(feil);
});

test("kartdata fra kartrutene (appens eget format)", async ({ page, context }) => {
  const feil = await apneAppen(page, context, { kartruter: true });
  await finnRad(page, "Testkafé", "Kafé");   // API-et svarer med feil i denne testen, så stedene kommer fra kartrutene
  // kartdataene leses i bakgrunnstråden (ikke på hovedtråden)
  expect(page.workers().some(w => w.url().includes("kartdata-arbeider"))).toBe(true);
  ingenFeil(feil);
});

test("kartdata uten bakgrunnstråd (reserven på hovedtråden)", async ({ page, context }) => {
  await page.route(/kartdata-arbeider/, r => r.fulfill({ status: 404, body: "" }));   // tråden kan ikke startes
  const feil = await apneAppen(page, context, { kartruter: true });
  await finnRad(page, "Testkafé", "Kafé");
  ingenFeil(feil);
});

test("bytte fane", async ({ page, context }) => {
  const feil = await apneAppen(page, context);
  const fane = () => page.evaluate(() => document.querySelector("#faner button.paa")?.dataset.fane);
  const for_ = await fane();
  await page.evaluate(() => window.nesteFane(1));
  await expect.poll(fane).not.toBe(for_);
  await page.evaluate(() => window.nesteFane(-1));
  await expect.poll(fane).toBe(for_);
  ingenFeil(feil);
});

test("lista i søket filtreres av det som skrives", async ({ page, context }) => {
  const feil = await apneAppen(page, context);
  const sok = page.locator("#sok");
  await sok.click(); await sok.click();
  await expect.poll(() => page.locator("li[data-kat], li[data-gate], li[data-fkat]").count()).toBeGreaterThan(1);
  const alle = await page.locator("li[data-kat], li[data-gate], li[data-fkat]").count();
  await page.keyboard.type("dag");
  await expect.poll(() => page.locator("li[data-kat], li[data-gate], li[data-fkat]").count()).toBeLessThan(alle);
  expect(await page.locator("#forslag > *").count()).toBe(0);
  ingenFeil(feil);
});

test("Krets: linjer i kortet og armer på kartet", async ({ page, context }) => {
  const feil = await apneAppen(page, context);
  const rad = await finnRad(page, "Testbutikk", "Dagligvare");
  await rad.click();
  await expect.poll(() => page.locator(".pxSvg .pxPkt").count(), { timeout: 15000 }).toBeGreaterThan(3);
  const knapp = page.locator(".pxKnapp");
  await expect(knapp).toHaveCount(1);
  await knapp.click();
  await expect(knapp).toHaveClass(/apen/);
  await knapp.click();
  await expect(knapp).not.toHaveClass(/apen/);
  ingenFeil(feil);
});

test("Adresser: velg vei og få rute-knapp", async ({ page, context }) => {
  const feil = await apneAppen(page, context);
  for (let i = 0; i < 8 && (await page.evaluate(() => document.querySelector("#faner button.paa")?.dataset.fane)) !== "adresser"; i++) {
    await page.evaluate(() => window.nesteFane(1)); await page.waitForTimeout(300);
  }
  const sok = page.locator("#sok");
  await sok.click(); await sok.click();
  const gate = page.locator("li[data-gate]", { hasText: "Testveien" });
  await expect(gate).toHaveCount(1, { timeout: 15000 });
  await gate.click();
  await expect(sok).toHaveValue("Testveien");
  await expect.poll(() => page.locator(".gateRuteKnapp").count(), { timeout: 15000 }).toBeGreaterThan(0);
  ingenFeil(feil);
});

test("menyen har «Følg meg»", async ({ page, context }) => {
  const feil = await apneAppen(page, context);
  const sok = page.locator("#sok");
  await sok.click();
  await expect(page.locator("[data-folg]")).toHaveCount(1);
  ingenFeil(feil);
});
