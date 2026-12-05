// Usage (from frontend/, with `npm run dev` running):
//   npx playwright install chromium     (once)
//   npm run capture -- /en home
// Saves docs/captures/<name>-1440.png and <name>-390.png (full page).
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const [, , path = "/en", name = "page"] = process.argv;
const base = process.env.SITE_URL ?? "http://localhost:3000";
const out = resolve(process.cwd(), "../docs/captures");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
for (const width of [1440, 390]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.screenshot({ path: `${out}/${name}-${width}.png`, fullPage: true });
  await page.close();
}
await browser.close();
console.log(`Saved to ${out}`);
