import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require(require.resolve("playwright-core", {
  paths: [fileURLToPath(new URL("..", import.meta.url)), fileURLToPath(new URL("../../design/", import.meta.url))],
}));
const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  ignoreDefaultArgs: ["--hide-scrollbars"],
  args: ["--allow-file-access-from-files", "--disable-features=OverlayScrollbar"],
});
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(4000);
  await page.route(/^https?:/, route => route.abort());
  await page.addInitScript(() => {
    window.__TAURI__ = { core: { invoke: async (name, args) => {
      if (name === "view") return {tab:"settings"};
      if (name === "shiftfold" && args.method === "getState") return {
        appInfo: {version:"test", platform:"Windows", storageEncrypted:true},
        settings: {language:"en",theme:"system",pollingIntervalMinutes:20,syncIntervalMinutes:5,
          lowQuotaThresholdPercent:15},
        profiles: [], defaultExecutablePath: "Codex.exe"
      };
      if (name === "shiftfold" && args.method === "needsPassphrase") return false;
    }}};
  });
  const url = new URL("../frontend/index.html", import.meta.url).href;
  for (const colorScheme of ["dark", "light"]) {
    await page.emulateMedia({colorScheme});
    await page.goto(url);
    const tabs = page.locator(".settings-tabs button");
    await tabs.first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    for (const [width,height] of [[1144,695],[884,561]]) {
      await page.setViewportSize({width,height});
      const samples = [];
      for (const i of [0,1,2,0]) {
        await tabs.nth(i).click();
        await page.locator(".settings-tabs button").nth(i).evaluate(el => {
          if (!el.classList.contains("active")) throw Error("Tab did not activate");
        });
        samples.push(await page.evaluate(() => {
          const main = document.querySelector(".main-panel");
          const bounds = [".sidebar",".page-header",".settings-tabs",".settings-tabs button",".settings-grid"].map(selector => {
            const r = document.querySelector(selector).getBoundingClientRect();
            return [r.x,r.width];
          });
          // General has two columns in wide windows. Compare the whole row,
          // and verify both outer edges of its cards independently.
          const cards = [...document.querySelectorAll(".settings-panel")].map(el => el.getBoundingClientRect());
          const grid = document.querySelector(".settings-grid").getBoundingClientRect();
          if (Math.min(...cards.map(c => c.left)) !== grid.left || Math.max(...cards.map(c => c.right)) !== grid.right)
            throw Error("Settings cards do not fill the grid");
          return {bounds,scrollable: main.scrollHeight > main.clientHeight,
            gutter: main.offsetWidth - main.clientWidth,overflow:main.scrollWidth > main.clientWidth};
        }));
      }
      console.log(colorScheme,width,"header x",samples.map(s=>s.bounds[1][0]),"grid width",samples.map(s=>s.bounds[4][1]),"gutter",samples.map(s=>s.gutter));
      assert.equal(samples[0].scrollable,true);
      assert.equal(samples[2].scrollable,false);
      for (const sample of samples) {
        assert.equal(sample.overflow,false);
        assert.deepEqual(sample.bounds,samples[0].bounds);
      }
    }
  }
} finally { await browser.close(); }
