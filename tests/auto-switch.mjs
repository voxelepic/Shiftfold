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
  const errors = [];
  page.on("pageerror", err => errors.push(err.message));
  await page.addInitScript(() => {
    const state = {
      appInfo: {version:"test", platform:"Windows", storageEncrypted:true},
      settings: {language:"en",theme:"system",serviceRunning:false,autoSwitchEnabled:false,
        activeProfileId:"a",syncIntervalMinutes:5,lowQuotaThresholdPercent:15},
      profiles: ["a","b"].map((id,i) => ({
        id, name: i ? "Personal" : "Studio", email: id+"@example.invalid", isActive: !i,
        usage: {status:"available", planType:i ? "Free" : "Plus", weekly:{limit:100,remaining:i ? 85 : 0}},
      })),
    };
    window.switches = [];
    window.warn = freeProfileId => {
      state.quotaWarning = {freeProfileId};
      window.shiftfoldEvent("change");
    };
    window.__TAURI__ = { core: { invoke: async (name, args) => {
      if (name === "view") return {};
      if (name !== "shiftfold") return;
      if (args.method === "needsPassphrase") return false;
      if (args.method === "updateSettings") {
        Object.assign(state.settings,args.input);
        state.quotaWarning = null;
      }
      if (args.method === "switchProfile") {
        window.switches.push(args.input.profileId);
        state.settings.activeProfileId = args.input.profileId;
        for (const p of state.profiles) p.isActive = p.id === args.input.profileId;
        state.quotaWarning = null;
      }
      return structuredClone(state);
    }}};
  });
  for (const [colorScheme,width,height] of [["dark",1144,695],["light",884,561]]) {
    await page.setViewportSize({width,height});
    await page.emulateMedia({colorScheme,reducedMotion:"reduce"});
    await page.goto(new URL("../frontend/index.html",import.meta.url).href);
    const rail = page.locator(".service-card");
    const toggle = rail.getByRole("checkbox");
    await toggle.waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await toggle.isChecked(),false);
    assert.doesNotMatch(await rail.innerText(), /monitor|interval|plus|start|stop/i);
    await toggle.check();
    await page.locator(".service-toggle input:checked").waitFor();
    assert.ok(await rail.evaluate(el => el.scrollWidth <= el.clientWidth));
    await page.locator(".sidebar-nav button").last().click();
    await page.locator(".settings-tabs button").nth(1).click();
    const preference = page.locator(".settings-grid input[type=checkbox]");
    assert.ok(await preference.isChecked());
    assert.equal(await page.locator(".settings-grid input[type=range]").count(),0);
    await preference.uncheck();
    await page.locator(".service-toggle input:not(:checked)").waitFor();
    await page.locator(".sidebar-nav button").first().click();
    await toggle.check();
    await page.evaluate(() => window.warn(null));
    const warning = page.locator(".quota-warning");
    await warning.waitFor();
    assert.equal(await warning.locator("button").count(),0);
    await page.evaluate(() => window.warn("b"));
    const action = warning.getByRole("button",{name:"Switch to free"});
    await action.waitFor();
    assert.doesNotMatch(await warning.innerText(),/plus/i);
    assert.ok(await warning.evaluate(el => el.scrollWidth <= el.clientWidth));
    assert.deepEqual(await page.evaluate(() => window.switches),[]);
    if (process.argv[2]) await page.screenshot({path:process.argv[2]+"-"+colorScheme+".png",animations:"disabled"});
    await action.click();
    await warning.waitFor({state:"detached"});
    assert.deepEqual(await page.evaluate(() => window.switches),["b"]);
    console.log(colorScheme, "toggle, warning and manual switch passed");
  }
  assert.deepEqual(errors,[]);
} finally { await browser.close(); }
