// Testene kjøres mot det ferdige bygget (dist/), servert lokalt av Vite, på en telefonlignende skjerm (stående og liggende).
import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tester",
  timeout: 120000,
  retries: 1,
  workers: 2,
  reporter: "list",
  use: { baseURL: "http://localhost:4173", serviceWorkers: "block", locale: "nb-NO", hasTouch: true, isMobile: true,
    launchOptions: { args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] } },
  projects: [
    { name: "stående", use: { viewport: { width: 400, height: 850 } } },
    { name: "liggende", use: { viewport: { width: 900, height: 420 } } },
  ],
  webServer: { command: "npx vite preview --port 4173 --strictPort", url: "http://localhost:4173", reuseExistingServer: true },
});
