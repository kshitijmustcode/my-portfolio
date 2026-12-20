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
  for (const fallback of [false, true]) {
    const page = await browser.newPage({
      viewport: fallback
        ? { width: 390, height: 844 }
        : { width: 1200, height: 800 },
    });
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    if (fallback)
      await page.addInitScript(() => {
        HTMLCanvasElement.prototype.getContext = () => null;
      });
    await page.goto(url);
    await page.waitForSelector("#go");
    if (!fallback) await page.waitForSelector("canvas");
    for (const id of ["about", "contact"]) {
      await page.click("#" + id);
      assert.ok(await page.isVisible("dialog"));
      assert.doesNotMatch(
        await page.innerText("dialog"),
        /real design question/,
      );
      await page.click("#close");
    }
    await page.click("#motion");
    assert.equal(
      await page
        .locator("#rain i")
        .first()
        .evaluate((e) => getComputedStyle(e).animationPlayState),
      "paused",
    );
    await page.click("#motion");
    await page.click("#work");
    await page.waitForSelector("#list");
    await page.click("#logo");
    await page.click("#go");
    await page.waitForSelector("#story");
    await page.click("#next");
    await page.waitForURL("**/#/explore/lambda");
    await page.goBack();
    await page.waitForURL("**/#/explore");
    await page.goto(new URL("#/explore/aegis", url).href);
    await page.reload();
    await page.getByRole("heading", { name: "Aegis" }).waitFor();
    if(!fallback) await page.waitForSelector("canvas");
    assert.equal(await page.isVisible("canvas"), !fallback);
    assert.deepEqual(errors, []);
    console.log(fallback ? "Mobile fallback passed" : "Desktop WebGL passed");
    await page.close();
  }
} finally {
  await browser.close();
  server?.httpServer.close();
}
