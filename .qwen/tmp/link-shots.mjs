import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const out = ".qwen/tmp/link-shots";
mkdirSync(out, { recursive: true });
const base = "http://localhost:6006";
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 700, height: 260 }, deviceScaleFactor: 2 });
const page = await context.newPage();

const shots = [
  ["small-subtle-focus", "components-link--small-subtle", true],
  ["medium-icon-focus", "components-link--has-icon", true],
  ["legal-focus", "components-link--legal", true],
  ["matrix", "components-link--matrix", false],
];

for (const [name, id, tab] of shots) {
  await page.goto(`${base}/iframe.html?id=${id}&viewMode=story`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => ["finished", "errored"].includes(window.__STORYBOOK_PREVIEW__?.currentRender?.phase), null, { timeout: 20000 });
  if (tab) {
    await page.keyboard.press("Tab");
    await page.waitForTimeout(120);
  }
  const info = await page.evaluate(() => {
    const el = document.querySelector('[data-testid="ds-link"]');
    const cs = getComputedStyle(el);
    const box = el.getBoundingClientRect();
    return {
      focused: document.activeElement === el,
      outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor} offset ${cs.outlineOffset} radius ${cs.borderRadius}`,
      font: `${cs.fontSize} ${cs.fontWeight} ${cs.textDecorationLine} ${cs.color}`,
      box: `${Math.round(box.width * 10) / 10}x${Math.round(box.height * 10) / 10}`,
    };
  });
  await page.screenshot({ path: `${out}/${name}.png` });
  console.log(name, JSON.stringify(info));
}

await browser.close();
