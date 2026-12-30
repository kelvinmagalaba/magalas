// Browser and link checks. Only malformed input is sent to the contact API.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = process.env.BASE_URL || "http://127.0.0.1:3000";

async function check() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: ["--disable-dev-shm-usage"],
  });
  const errors = [];
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
      permissions: ["clipboard-write", "clipboard-read"],
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.setDefaultTimeout(12500);
    const get = async (path) => {
      await page.goto(base + path, { waitUntil: "domcontentloaded" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(350);
    };
    const loc = (s) => page.locator(s);
    const click = (s) => loc(s).first().click();
    const key = (k) => page.keyboard.press(k);
    const btn = (name) =>
      page.getByRole("button", { name, exact: true }).first().click();
    const allLinks = new Set([
      "/contact?type=project",
      "/about",
      "/start",
      "/services/digital-products-platforms",
      "/work/joyvite",
    ]);
    const findLinks = async () => {
      for (const u of await page
        .locator('a[href^="/"]')
        .evaluateAll((els) => els.map((a) => a.pathname)))
        allLinks.add(u);
    };
    async function layouts() {
      for (const [width, height] of [
        [320, 568],
        [375, 667],
        [390, 844],
        [430, 932],
        [600, 820],
        [768, 1024],
        [900, 675],
        [950, 780],
        [1024, 768],
        [1280, 720],
        [1440, 900],
        [1920, 1080],
      ]) {
        await page.setViewportSize({ width, height });
        await page.waitForTimeout(90);
        const info = await page.evaluate(() => {
          const masks = [...document.querySelectorAll(".mx-mask")].map(
            (el) => el.scrollWidth - el.clientWidth,
          );
          const x = document.querySelector(".mx-pair").getBoundingClientRect();
          return [
            document.documentElement.scrollWidth - innerWidth,
            Math.max(...masks),
            Math.round(x.height),
          ];
        });
        console.log(width, info);
        assert.equal(info[0], 0);
        assert.ok(info[1] < 3, "clipped text " + width);
      }
    }
    await get("/");
    await findLinks();
    await layouts();
    assert.equal(await loc(".mx-service").count(), 6);
    assert.equal(await loc("#process li").count(), 6);
    assert.equal(await loc(".mx-case").count(), 4);
    await btn("Next scene");
    assert.match(await loc(".mx-caption").innerText(), /JoyVite/);
    await btn("Previous scene");
    await btn("Websites menu");
    await loc("#mega-0").waitFor();
    await key("Escape");
    await btn("Tools menu");
    await loc("#mega-1").waitFor();
    await key("Escape");
    await btn("Search");
    await loc(".mx-search input").fill("JoyVite");
    await loc(".mx-search a[href='/work/joyvite']").waitFor();
    await key("Escape");
    console.log("Passed navigation, display sizes and search");
    await click(".mx-copyblock .mx-line");
    await page.waitForURL("**/#explore");
    await click(".mx-categories button:nth-child(3)");
    await btn("Copy Prompt");
    await page.getByText("Copied ✓").first().waitFor();
    assert.match(
      await page.evaluate(() => navigator.clipboard.readText()),
      /Tally/,
    );
    await btn("Customize");
    await loc(".mx-edit input").first().fill("A local test");
    await btn("Apply");
    const frame = page.frameLocator(".mx-viewport iframe");
    await frame.getByText("A local test", { exact: true }).waitFor();
    await frame.getByRole("button", { name: "Next scene" }).click();
    await frame.getByRole("heading", { name: "Sales" }).waitFor();
    await btn("Phone");
    assert.ok((await loc(".mx-viewport iframe").boundingBox()).width <= 390);
    await key("Escape");
    await loc(".mx-preview").waitFor({ state: "detached" });
    console.log("Passed customization, clipboard and preview");
    await loc(".mx-knobs input").fill("Magalas");
    await loc(".mx-knobs select").selectOption("2");
    for (let n = 1; n < 8; n++) await loc(".mx-lablist button").nth(n).click();
    await click(".mx-service:nth-child(3) button");
    await loc("#cap-2").waitFor();
    await page.setViewportSize({ width: 390, height: 844 });
    await btn("Menu");
    await click(".mx-menu .lang-toggle button:last-child");
    await key("Escape");
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: /Tunabuni/ }).waitFor();
    await layouts();
    await page.setViewportSize({ width: 390, height: 844 });
    await btn("Menu");
    await click(".mx-menu a[href='/about']");
    await page.waitForURL("**/about");
    await click(".ed-beliefs button:last-child");
    await loc(".ed-beliefs h3").nth(5).waitFor();
    await btn("Menu");
    await click(".mx-menu .lang-toggle button:first-child");
    await key("Escape");
    console.log("Passed motion tools, Swahili and mobile menu");
    await get("/websites?site=axis");
    await page.getByRole("heading", { name: "Axis" }).waitFor();
    await findLinks();
    await get("/tools?tool=depth");
    await loc(".mx-depth").waitFor();
    await get("/inspiration#heroes");
    await loc(".cpanel__media").waitFor();
    await click(".mx-inspire .filters button:last-child");
    await findLinks();
    for (const path of ["/services", "/work", "/contact", "/about"]) {
      await get(path);
      await findLinks();
      if (path === "/services")
        assert.equal(await loc("[data-chapter]").count(), 6);
    }
    console.log("Checking " + allLinks.size + " route targets");
    for (const url of allLinks) {
      const response = await page.request.get(base + url);
      assert.equal(response.status(), 200, url);
      if (url.endsWith(".pdf"))
        assert.equal((await response.body()).subarray(0, 4).toString(), "%PDF");
    }
    const invalid = await page.request.post(base + "/api/contact", {
      data: {},
    });
    assert.equal(invalid.status(), 400);
    assert.deepEqual(errors, []);
    console.log(
      "Passed route targets, profile, contact validation and browser errors",
    );
  } finally {
    await browser.close();
  }
}
check().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
