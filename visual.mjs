import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(require.resolve("playwright-core", {paths: [".", "../design"]}));
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--allow-file-access-from-files"],
});
try {
  const page = await browser.newPage({
    viewport: {
      width: process.argv[6] ? 884 : 1144,
      height: process.argv[6] ? 561 : 695,
    },
  });
  const errors = [];
  page.on("requestfailed", request => {
    if (request.url().includes("/assets/linear/")) errors.push(request.url());
  });
  page.on("pageerror", (e) => {
    errors.push(e);
    console.log(e.message);
  });
  await page.route(/^https?:/, (r) => r.abort());
  await page.addInitScript(
    ({ theme, count, lang }) => {
      const settings = {
        language: lang,
        theme,
        serviceRunning: true,
        autoSwitchEnabled: true,
        activeProfileId: "0",
        pollingIntervalMinutes: 5,
        syncIntervalMinutes: 10,
        lowQuotaThresholdPercent: 15,
        autoRefreshQuota: false,
        hideEmails: false,
      };
      const pool = (remaining, h) => ({
            remaining,
            limit: 100,
            resetAt: new Date(Date.now() + h * 3600000).toISOString(),
          });
      const profiles = [
        "Studio",
        "Personal",
        "Research",
        "Development",
        "Work",
        "Sandbox",
        "Testing",
        "Design",
        "Archive",
      ]
        .slice(0, count)
        .map((name, i) => {
          return {
            name,
            id: String(i),
            email: name.toLowerCase() + "@example.com",
            isActive: i === 0,
            lastUsedAt: new Date(Date.now() - i * 5700000).toISOString(),
            usage: {
              status: "available",
              checkedAt: new Date().toISOString(),
              planType: ["Pro", "Plus", "Team"][i % 3],
              fiveHour: pool(
                [86, 98, 75, 64, 52, 15, 0, 37, 0][i],
                (i + 2) * 0.43,
              ),
              weekly: pool([64, 80, 44, 60, 18, 27, 21, 6, 0][i], (i + 1) * 15),
            },
          };
        });
      if (count === 4) {
        profiles[0].usage.planType = "Plus";
        profiles[0].usage.fiveHour = pool(100,5);
        profiles[0].usage.weekly = pool(15,67);
        profiles[1].usage = {status:"available",planType:"Free",monthly:pool(100,719)};
        profiles[2].usage.planType = "Plus";
        profiles[2].usage.fiveHour = pool(10,4);
        profiles[2].usage.weekly = pool(21,26);
        profiles[3].usage.planType = "Plus";
        profiles[3].usage.fiveHour = pool(100,4);
        profiles[3].usage.weekly = pool(100,158);
      }
      if (count == 7) {
        profiles[2].usage = { status: "unavailable", message: "Token expired" };
        profiles[0].name = profiles[0].email =
          "this.is.a.very.long.email.address@example.com";
        profiles[1].usage = { status: "unavailable" };
        profiles[3].name = "A very long profile name for a test account";
        delete profiles[4].usage.fiveHour;
      }
      const state = {
        appInfo: {
          version: "1.0.0",
          platform: "win32",
          storageEncrypted: true,
        },
        profiles,
        settings,
        defaultExecutablePath: "Codex.exe",
        version: "1.0.0",
        appVersion: "1.0.0",
      };
      window.calls = [];
      const mock = {
        startLoginCapture: async () => ({
          captureId: "fake",
          authorizationUrl: "https://example.com/authorize",
        }),
        cancelLoginCapture: async () => {},
        previewImport: async () => ({profiles: [
          {name:"Studio", email:"studio@example.com"},
          {name:"Research", email:"research@example.com"},
        ]}),
        openLoginCapture: async () => {},
        waitLoginCapture: () => new Promise(resolve => {
          window.finishTestLogin = () => resolve({captureId:"fake", suggestedName:"Studio", accountEmail:"studio@example.com"});
        }),
        createProfile: async () => structuredClone(state),
        switchProfile: async ({ profileId }) => {
          window.calls.push(["switch", profileId]);
          for (const p of profiles) p.isActive = p.id === profileId;
          settings.activeProfileId = profileId;
          return state;
        },
        deleteProfile: async ({ profileId }) => {
          window.calls.push(["delete", profileId]);
          state.profiles = state.profiles.filter((p) => p.id !== profileId);
          return state;
        },
        renameProfile: async ({profileId,name}) => {
          profiles.find(p => p.id === profileId).name = name;
          return structuredClone(state);
        },
        refreshUsage: async ({profileId}) => {
          profiles.find(p=>p.id===profileId).usage.fiveHour.remaining=16;
          return structuredClone(state);
        },
        getState: async () => structuredClone(state),
        needsPassphrase: async () => false,
        focusProfile: () => () => {},
        stateChanged: () => () => {},
        setTheme: () => {},
        updateSettings: async (input) => {
          Object.assign(settings, input);
          return structuredClone(state);
        },
      };
      window.__TAURI__ = {core:{invoke:async (command,input) => {
        if(command==="view")return {};
        if(command==="shiftfold")return mock[input.method](input.input);
      }}};
    },
    {
      theme: process.argv[3] || "dark",
      count: Number(process.argv[4] || 9),
      lang: process.argv[5] || "en",
    },
  );
  await page.goto(pathToFileURL(resolve("frontend/index.html")).href);
  await page.locator(".accounts-panel").waitFor({ timeout: 3000 });
  const info=await page.evaluate(async()=>{
    await document.fonts.ready;
    const css=sel=>getComputedStyle(document.querySelector(sel));
    return {bg:css(".main-panel").getPropertyValue("--bg").trim(),side:css(".sidebar").backgroundColor, body:css("body").fontFamily,wordmark:document.querySelector(".brand-wordmark").alt,fonts:Array.from(document.fonts,f=>[f.family,f.status])};
  });
  console.log(info);
  assert.equal(info.wordmark, "Shiftfold");
  await page.locator(".brand-wordmark").evaluate(async img => {
    await img.decode();
    if (img.getBoundingClientRect().width < 100 || img.closest(".sidebar").getBoundingClientRect().right < img.getBoundingClientRect().right) throw Error("Wordmark clipped");
  });
  assert.equal(info.bg,process.argv[3]==='light'?'#f7f7f9':'#000000');
  assert.equal(info.side, process.argv[3] === "light" ? "rgb(255, 255, 255)" : "rgb(8, 8, 8)");
  if (process.argv[3] === "light") {
    await page.locator(".sidebar").evaluate(el => Promise.allSettled(
      el.getAnimations({subtree:true}).filter(a => a.transitionProperty === "background-color").map(a => a.finished)
    ));
    assert.ok(await page.locator(".sidebar button").evaluateAll(buttons =>
      buttons.every(el => getComputedStyle(el).backgroundColor === "rgb(0, 0, 0)")));
  }
  if (Number(process.argv[4]) !== 0) assert.ok(info.fonts.every(f=>f[1]==='loaded'));
  const snap = (n) =>
    page.screenshot({ path: n + ".png", animations: "disabled" });
  await page.evaluate(() => Promise.all(Array.from(document.querySelectorAll(".avatar img"),img=>img.decode())));
  await snap(process.argv[2] || "after");
  const loc = (selector) => page.locator(selector);
  assert.ok(await loc(".sidebar").evaluate(el => el.scrollHeight <= el.clientHeight));
  const settleRail = () => loc(".workspace").evaluate(async el => {
    void el.offsetWidth;
    const moving = el.getAnimations({subtree:true}).filter(a =>
      ["grid-template-columns","filter","left","visibility","opacity"].includes(a.transitionProperty));
    await Promise.all(moving.map(a => a.finished));
    return moving.map(a => a.transitionProperty);
  });
  const checkRail = async collapsed => {
    const properties = await settleRail();
    assert.ok(properties.includes("grid-template-columns") && properties.includes("filter"));
    assert.equal(await loc(".summary").isVisible(), !collapsed);
    const rail = await loc(".sidebar").boundingBox();
    const toggle = await loc(".sidebar-toggle").boundingBox();
    assert.equal(rail.width, toggle.x + toggle.width / 2);
  };
  await loc(".sidebar-toggle").click();
  await checkRail(true);
  await snap((process.argv[2] || "after") + "-collapsed");
  await loc(".sidebar-toggle").click();
  await checkRail(false);
  await page.emulateMedia({reducedMotion:"reduce"});
  for (const expanded of [false,true]) {
    await loc(".sidebar-toggle").click();
    assert.deepEqual(await settleRail(), []);
    assert.equal(await loc(".service-card").isVisible(), expanded);
  }
  await page.emulateMedia({reducedMotion:"no-preference"});
  const checkAlignment = () => loc(".account-controls").evaluate(row => {
    const search = row.querySelector("input").getBoundingClientRect();
    return [...row.querySelectorAll("select, .toolbar-right-actions, button")].every(el => {
      const rect = el.getBoundingClientRect();
      return Math.abs(rect.top + rect.height / 2 - search.top - search.height / 2) < 1;
    }) && row.scrollWidth <= row.clientWidth;
  });
  assert.ok(await checkAlignment());
  if (await loc(".select-all-btn").count()) {
    await loc(".select-all-btn").click();
    const selected = loc(".account-card.bulk-selected");
    assert.equal(await selected.count(), await loc(".account-card").count());
    assert.ok(await selected.evaluateAll(cards => cards.every(card =>
      getComputedStyle(card).outlineColor === "rgb(255, 255, 255)" &&
      getComputedStyle(card.querySelector(".card-selection input:checked")).accentColor === "rgb(255, 255, 255)"
    )));
    await snap((process.argv[2] || "after") + "-selected");
    await loc(".select-all-btn").click();
    assert.equal(await selected.count(), 0);
  }
  const actions = loc(".toolbar-left-actions button:not(.primary-action-btn)");
  assert.equal(await actions.count(), 4);
  for (const action of await actions.all()) {
    if (await action.isDisabled()) continue;
    const radii = () => actions.evaluateAll(buttons => buttons.map(el => getComputedStyle(el).borderRadius));
    const initial = await radii();
    await action.hover();
    assert.deepEqual(await radii(), initial);
    await page.mouse.down();
    assert.deepEqual(await radii(), initial);
    await page.mouse.move(0, 0);
    await page.mouse.up();
    assert.deepEqual(await radii(), initial);
    await action.hover();
    assert.ok(await action.evaluate(el => {
      const css = getComputedStyle(el);
      return css.backgroundColor !== "rgba(0, 0, 0, 0)" &&
        css.borderColor === "rgba(0, 0, 0, 0)" && parseFloat(css.borderRadius) >= el.offsetHeight / 2;
    }));
  }
  await snap((process.argv[2] || "after") + "-hover");
  await page.mouse.move(0, 0);
  const checkDropdown = async (dropdown, name) => {
    const initial = await dropdown.inputValue();
    await dropdown.click();
    assert.ok(await dropdown.evaluate(el =>
      el.matches(":open") && getComputedStyle(el).appearance === "base-select"));
    const surface = el => {
      const style = getComputedStyle(el);
      return [style.backgroundColor, style.borderColor, style.borderRadius, style.boxShadow];
    };
    assert.equal(await dropdown.evaluate(el => getComputedStyle(el).outlineStyle), "none");
    if (name !== "language") {
      assert.deepEqual(await dropdown.evaluate(surface), await loc(".search input").evaluate(surface));
    } else {
      assert.equal(await dropdown.evaluate(el => getComputedStyle(el).boxShadow), "none");
    }
    await snap((process.argv[2] || "after") + "-" + name);
    const options = dropdown.locator("option");
    const next = options.nth(1);
    await options.first().hover();
    await next.hover();
    assert.ok(await next.evaluate(el => el.matches("[data-glide]")));
    const sliding = await options.first().evaluate(async el => {
      const transitions = el.getAnimations({subtree:true}).filter(a => a.transitionProperty === "transform");
      await Promise.all(transitions.map(a => a.finished));
      return transitions.length;
    });
    assert.ok(sliding, name);
    await snap((process.argv[2] || "after") + "-" + name + "-glide");
    await page.keyboard.press("ArrowDown");
    assert.ok(await dropdown.evaluate(el => el.querySelector("option:focus")?.matches("[data-glide]")));
    await page.keyboard.press("Escape");
    assert.equal(await dropdown.inputValue(), initial);
    await dropdown.hover();
    await page.mouse.down();
    await next.hover();
    await page.mouse.up();
    assert.equal(await dropdown.inputValue(), await next.getAttribute("value"));
    assert.equal(await dropdown.evaluate(el => el.matches(":open")), false);
    await dropdown.selectOption(initial);
  };
  for (const dropdown of await loc(".sort-select").all()) {
    const plan = await dropdown.evaluate(el => el.classList.contains("plan-select"));
    await checkDropdown(dropdown, plan ? "plans" : "sort");
  }
  const checkIcons = async (selector, names) => {
    const actual = await loc(selector + " .shiftfold-icon").evaluateAll(icons =>
      icons.map(icon => {
        const style = getComputedStyle(icon);
        // Measure layout before the menu's opening scale transform.
        if (!icon.offsetWidth || icon.offsetWidth !== icon.offsetHeight || style.backgroundColor !== style.color ||
            icon.getAttribute("aria-hidden") !== "true") throw Error(icon.outerHTML);
        return style.maskImage.match(/\/linear\/([\w-]+)\.svg/)?.[1];
      })
    );
    assert.deepEqual(actual, names);
  };
  await checkIcons(".sidebar-nav", ["profile-2user", "setting-2"]);
  await checkIcons(".sidebar-add", ["add"]);
  await checkIcons(".toolbar-left-actions", [ "repeat", "export-2", "import-1", "refresh-2"]);
  await checkIcons(".search", ["search-normal-1"]);
  assert.ok(await page.evaluate(() => {
    if (document.querySelector(".pane-choices")) return false;
    return [...document.querySelectorAll(".toolbar-left-actions button")].every(button =>
      button.getBoundingClientRect().left > document.querySelector(".page-title-row h2").getBoundingClientRect().right &&
      button.getAttribute("aria-label") && button.title);
  }), "Toolbar buttons must be labeled and clear of the page title");
  page.setDefaultTimeout(3000);
  const overflow = () =>
    page.evaluate(() =>
      Array.from(
        document.querySelectorAll(
          ".panel,.main-panel,.account-card,.workspace,.card-header,.limit,.toolbar-left-actions,.card-footer-row",
        ),
      )
        .filter((el) => el.scrollWidth > el.clientWidth + 1)
        .map((el) => el.className),
    );
  assert.deepEqual(await overflow(), []);
  if (Number(process.argv[4]) === 4) {
    const selected = loc(".is-active-account");
    const getFill = sel => loc(sel+" .track i").first().evaluate(el=>getComputedStyle(el).backgroundColor);
    const pane = card => card.evaluate(el=>getComputedStyle(el).backgroundPositionY.split(",").at(-1).trim());
    assert.equal(await loc(".current-pill").count(),1);
    assert.equal(await loc(".limit.full").count(),4);
    assert.equal(await loc(".limit.low").count(),2);
    assert.equal(await getFill(".limit.full"),"rgb(70, 223, 145)");
    assert.equal(await getFill(".limit.low"),"rgb(255, 69, 69)");
    assert.equal(await getFill(".limit:not(.full,.low)"),"rgb(201, 208, 218)");
    assert.equal(await pane(selected),"0%");
    assert.equal(await pane(loc('[data-plan="Free"]')),"50%");
    assert.ok((await selected.locator(".last-used").innerText()).includes("Synced"));
    assert.ok(await selected.evaluate(el=>getComputedStyle(el).backgroundImage.includes("glass-panes.png")));
    assert.equal(await loc(".limit strong b").count(),7);
    const shade=await pane(selected);
    await page.reload();
    await selected.waitFor();
    assert.equal(await pane(selected),shade);
    const free=loc('[data-plan="Free"]');
    await free.locator(".card-use-button").click();
    await loc('.is-active-account[data-plan="Free"]').waitFor();
    assert.equal(await pane(free),shade);
    await free.locator(".avatar").click();
    await loc(".icon-grid button").first().waitFor();
    await page.keyboard.press("Escape");
    await loc(".icon-picker").waitFor({state:"detached"});
    await free.locator(".card-selection").hover();
    await free.locator("input[type=checkbox]").check();
    await loc(".bulk-selected").waitFor();
    await free.locator("input[type=checkbox]").uncheck();
    const research=loc(".account-card").filter({hasText:"Research"});
    await research.locator(".card-actions-menu button").click();
    await checkIcons(".card-menu", ["user", "refresh-2", "edit-2", "archive", "folder-open", "trash"]);
    await loc(".card-menu button").filter({hasText:"Refresh"}).click();
    await research.locator(".limit").filter({hasText:"16%"}).waitFor();
    assert.equal(await research.locator(".limit.low").count(),0);
    await research.locator(".card-actions-menu button").click();
    await loc(".card-menu button").filter({hasText:"Rename"}).click();
    await loc(".card-rename-field input").fill("Updated");
    await checkIcons(".card-rename-field", ["tick-circle", "close-circle"]);
    await page.keyboard.press("Enter");
    await loc(".profile-display-name").filter({hasText:"Updated"}).waitFor();
    assert.deepEqual(await overflow(), []);
  }
  if (Number(process.argv[4]) === 7) {
    assert.equal(await loc(".card-alert").filter({hasText:"Token expired"}).count(),1);
    assert.equal(await loc(".card-use-button").filter({hasText:"Sign in"}).count(),1);
  }
  if (Number(process.argv[4]) === 9) {
    const first=loc(".avatar img").first();
    const sources=await loc(".avatar img").evaluateAll(els=>els.map(e=>e.src));
    assert.equal(new Set(sources).size,9);
    const pick=async()=>{
      await loc(".card-actions-menu button").first().click();
      await loc(".card-menu button").first().click();
      await loc(".icon-grid button").first().waitFor();
      await page.evaluate(()=>Promise.all(Array.from(document.querySelectorAll(".icon-grid img"),img=>img.decode())));
    };
    await pick();
    assert.equal(await loc(".icon-grid button").count(),34);
    await snap(process.argv[2]+"-picker");
    await page.keyboard.press("Escape");
    await loc(".icon-picker").waitFor({state:"detached"});
    assert.equal(await first.getAttribute("src"),sources[0]);
    await pick();
    const unused=await loc(".icon-grid img").evaluateAll((els,urls)=>els.findIndex(el=>!urls.includes(el.src)),sources);
    const candidate=loc(".icon-grid button").nth(unused);
    const chosen=await candidate.locator("img").getAttribute("src");
    await candidate.click();
    await loc(".icon-picker").waitFor({state:"detached"});
    assert.equal(await first.getAttribute("src"),chosen);
    await page.reload();
    await loc(".avatar img").first().waitFor();
    assert.equal(await first.getAttribute("src"),chosen);
    assert.deepEqual(await loc(".avatar img").evaluateAll(els=>els.slice(1).map(e=>e.src)),sources.slice(1));
  }
  if (Number(process.argv[4]) === 9 && process.argv[3] === "dark" && process.argv[5] === "en") {
    const search = loc(".search input"),
      cards = loc(".account-card");
    assert.equal(await cards.count(), 9);
    assert.equal(
      await loc(".profile-display-name").first().textContent(),
      "Studio",
    );
    await loc(".sort-select:not(.plan-select)").selectOption("remaining");
    assert.equal(
      await loc(".profile-display-name").first().textContent(),
      "Personal",
    );
    await loc(".plan-select").selectOption("pro");
    assert.equal(await cards.count(), 3);
    await search.fill("missing");
    await loc(".empty-state-cta").click();
    assert.equal(await cards.count(), 9);
    await loc(".card-actions-menu button").first().click();
    await loc(".card-menu").waitFor();
    await snap(process.argv[2]+"-menu");
    await page.keyboard.press("Escape");
    await loc(".card-menu").waitFor({ state: "hidden" });
    await loc(".card-use-button").first().click();
    await page.waitForFunction(
      () =>
        document.querySelector(".is-active-account .profile-display-name")
          ?.textContent === "Personal",
    );
    await loc(".toolbar-right-actions button").first().click();
    await page.waitForFunction(() =>
      document.querySelector(".profile-email").textContent.includes("\u2022"),
    );
    assert(!(await loc("body").innerText()).includes("studio@example.com"));
    await search.fill("Research");
    await loc(".select-all-btn").click();
    assert.ok(await checkAlignment());
    assert.equal(await loc(".bulk-selected").count(), 1);

    await loc(".bulk-delete-button").click();
    await loc(".removal-dialog").waitFor();
    await snap(process.argv[2]+"-remove");
    await page.keyboard.press("Escape");
    await loc(".removal-dialog").waitFor({state:"detached"});
    assert.equal(await loc(".bulk-selected").count(), 1);
    await loc(".bulk-delete-button").click();
    await loc(".remove-confirm").click();
    await loc(".removal-dialog").waitFor({state:"detached"});
    await loc(".empty-state").waitFor();
    assert.deepEqual(await page.evaluate(() => window.calls), [
      ["switch", "1"],
      ["delete", "2"],
    ]);
    await search.fill("");
    assert.equal(await cards.count(), 8);
    await loc(".sidebar-add").click();
    await loc(".modal-card").waitFor();
    await snap("modal");
    await loc(".modal-actions button").filter({ hasText: "Cancel" }).click();
    await loc(".modal-card").waitFor({state:"detached"});
  }
  if (process.argv[5] === "en") {
    for (const [index, label] of ["sync","export","import"].entries()) {
      await loc(".toolbar-left-actions button").nth(index).click();
      await loc(".modal-card").waitFor();
      await snap(process.argv[2] + "-" + label);
      await loc(".modal-actions .danger").click();
      await loc(".modal-overlay").waitFor({state:"detached"});
    }
    const captureLogin = async name => {
      const card = loc(".account-login");
      await card.waitFor();
      await card.evaluate(async el => {
        await Promise.all(el.getAnimations().map(animation => animation.finished));
      });
      assert.ok(await card.evaluate(el => el.scrollWidth <= el.clientWidth));
      await snap(process.argv[2] + "-login-" + name);
    };
    await loc(".sidebar-add").click();
    await captureLogin("start");
    await loc(".open-browser").click();
    await loc(".modal-status.waiting").waitFor();
    await captureLogin("waiting");
    await page.evaluate(() => window.finishTestLogin());
    await loc(".modal-field input").waitFor();
    await captureLogin("name");
    await loc(".account-login .modal-actions button:not(.danger)").click();
    await loc(".login-saved-icon").waitFor();
    await captureLogin("saved");
    await loc(".login-saved-actions button").last().click();
    await loc(".account-login").waitFor({state:"detached"});
  }
  const switchPage = async (button, target) => {
    await button.click();
    await loc(target).waitFor();
    assert.equal(await page.title(), target === ".accounts-panel" ? "Accounts" : "Settings");
    const count = await page.evaluate(async () => {
      const animations = document.getAnimations().filter(a => a.animationName === "page-soften");
      await Promise.all(animations.map(a => a.finished));
      return animations.length;
    });
    assert.equal(count, 2);
  };
  await switchPage(loc(".sidebar-nav button").last(), ".settings-panel-wrap");
  await switchPage(loc(".sidebar-nav button").first(), ".accounts-panel");
  await switchPage(loc(".sidebar-nav button").last(), ".settings-panel-wrap");
  await page.emulateMedia({reducedMotion:"reduce"});
  for (const button of await loc(".sidebar-nav button").all()) {
    await button.click();
    assert.equal(await page.evaluate(() => document.getAnimations().some(a => a.animationName === "page-soften")), false);
  }
  await page.emulateMedia({reducedMotion:"no-preference"});
  assert.ok(await loc(".settings-panel, .settings-panel h3, .settings-panel select").evaluateAll(
    nodes => nodes.every(el => getComputedStyle(el).borderBottomWidth === "0px")));
  const switches = await loc(".toggle input").evaluateAll(inputs => inputs.map(input => {
    const thumb = getComputedStyle(input, "::before");
    return [input.offsetWidth, input.offsetHeight, thumb.width, thumb.height,
      new DOMMatrix(thumb.transform === "none" ? undefined : thumb.transform).m41, input.checked];
  }));
  assert.ok(switches.some(s => s[5]) && switches.some(s => !s[5]));
  for (const [w,h,tw,th,x,on] of switches)
    assert.deepEqual([w,h,tw,th,x], [36,22,"16px","16px",on ? 14 : 0]);
  const settingsShot = (process.argv[2] || "after") + "-settings";
  await snap(settingsShot);
  await checkDropdown(loc(".path-field select"), "language");
  const checkPill = async button => {
    assert.ok(await button.evaluate(async el => {
      const tabs = el.parentElement;
      const style = getComputedStyle(tabs, "::before");
      void style.transform;
      await Promise.all(tabs.getAnimations({subtree:true}).map(a => a.finished));
      return new DOMMatrix(style.transform).m41 === el.offsetLeft &&
        parseFloat(style.width) === el.offsetWidth;
    }));
  };
  await loc(".settings-tabs button").last().hover();
  await checkPill(loc(".settings-tabs button").last());
  await page.mouse.move(0, 0);
  await checkPill(loc(".settings-tabs .active"));
  for (const button of await loc(".settings-tabs button").all()) {
    await button.click();
    await checkPill(button);
    assert.equal(await button.getAttribute("aria-pressed"), "true");
    assert.ok(await loc(".settings-panel-wrap").evaluate(el => el.scrollWidth <= el.clientWidth));
    await snap(settingsShot + "-" + await button.innerText());
    assert.deepEqual(await overflow(), []);
  }
  console.log("Passed", process.argv.slice(2));
  assert.equal(errors.length, 0);
} finally {
  await browser.close();
}
