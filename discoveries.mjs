import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = process.env.TEST_URL
  ? null
  : await preview({ preview: { host: "127.0.0.1" } });
const url = process.env.TEST_URL || server.resolvedUrls.local[0];
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const mobile of [false, true]) {
    const p = await browser.newPage({
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1200, height: 760 },
    });
    p.setDefaultTimeout(8000);
    if (mobile)
      await p.addInitScript(
        () => (HTMLCanvasElement.prototype.getContext = () => null),
      );
    p.on("pageerror", console.log);
    await p.goto(url);
    await p.waitForSelector(".guide");
    await p.waitForTimeout(600);
    if (process.env.CAPTURE)
      await p.screenshot({ path: "../welcome" + mobile + ".jpg" });
    const spot = p.locator("[data-spot=cache]");
    const pos = await spot.boundingBox();
    await p.waitForFunction(
      (start) =>
        document.querySelector('[data-spot="cache"]').getBoundingClientRect()
          .x >
        start + 12,
      pos.x,
      { timeout: 20000 },
    );
    const moved = await spot.boundingBox();
    await p.mouse.click(moved.x + 18, moved.y + 18);
    await p.waitForSelector(".spot.known", { state: "attached" });
    await p.click("#cache");
    assert.match(await p.innerText("#hints"), /1\/10/);
    await p.reload();
    await p.waitForTimeout(2400);
    assert.equal(await p.isVisible(".guide"), false);
    for (const i of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
      await p.click("#hints");
      await p.locator(".mapList button").nth(i).click();
      if (i < 3) await p.click("#logo");
      if (i === 3) await p.keyboard.press("Escape");
    }
    await p.waitForSelector(".guide");
    console.log(
      mobile,
      await p.innerText("#hints"),
      await p.innerText(".guide"),
    );
    assert.match(await p.innerText("#hints"), /10\/10/);
    await p.close();
  }
} finally {
  await browser.close();
  server?.httpServer.close();
}
