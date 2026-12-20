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
  for (const fallback of [true, false]) {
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
    if (process.env.CAPTURE)
      await page.screenshot({ path: "../desk" + fallback + ".jpg" });
    assert.equal(await page.isVisible("#rain"), fallback);
    await page.click("#terminal");
    await page.fill(".shell input", "whoami");
    await page.keyboard.press("Enter");
    assert.match(await page.innerText(".shell"), /Kshitij Kumar/);
    await page.keyboard.press("ArrowUp");
    assert.equal(await page.inputValue(".shell input"), "whoami");
    await page.keyboard.press("Escape");
    await page.click("#cache");
    assert.match(await page.innerText("#cache"), /purrs/);
    await page.click('[aria-label="Toggle weather"]');
    assert.ok(!(await page.isVisible("#rain")));
    await page.click('[aria-label="Toggle weather"]');
    await page.click("#music");
    assert.equal(await page.getAttribute("#music", "aria-pressed"), "true");
    await page.click("#music");
    await page.click(".desk a");
    await page.click(".choices button:last-child");
    assert.match(await page.innerText("#outside"), /Travel the world/);
    if (process.env.CAPTURE)
      await page.screenshot({ path: "../beach" + fallback + ".jpg" });
    await page.click("#logo");
    for (const id of ["about", "contact"]) {
      await page.click("#" + id);
      assert.ok(await page.isVisible("dialog"));
      assert.doesNotMatch(
        await page.innerText("dialog"),
        /real design question/,
      );
      await page.click("#close");
    }
    assert.equal(await page.locator("#motion").count(), 0);
    assert.equal(
      await page.innerText(".intro"),
      "I was supposed to build a portfolio.\nThings got a little out of hand.",
    );
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForSelector(".still #rain", { state: "attached" });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.waitForSelector(".still", { state: "detached" });
    await page.click("#work");
    await page.waitForSelector("#list");
    assert.deepEqual(
      await page.locator(".brands img").evaluateAll(async (imgs) =>
        Promise.all(
          imgs.map(async (img) => {
            await img.decode();
            return img.naturalWidth;
          }),
        ),
      ),
      [200, 211],
    );
    assert.equal(await page.locator("#list a[href*=explore]").count(), 3);
    assert.match(
      await page.innerText("#list"),
      /Procedure Technology · Client: BiteSpeed/,
    );
    await page.click("#logo");
    await page.click("#go");
    await page.waitForSelector("#story");
    await page.click(".caseLink");
    assert.equal(await page.locator("#experience details").count(), 8);
    await page
      .getByText("AWS Lambda timeouts", { exact: false })
      .first()
      .click();
    await page.waitForSelector("#experience details:nth-of-type(2)[open]");
    await page.click(".caseTop a:first-child");
    await page.waitForSelector("#story");
    // Sample the scene outside the text card after each camera move.
    let previous;
    for (const [step, button] of [
      "",
      "#next",
      "#next",

      "#prev",
      "#prev",
    ].entries()) {
      if (button) await page.click(button);
      await page.waitForTimeout(step === 0 ? 2300 : 1550);
      const { width, height } = page.viewportSize();
      const frame = await page.screenshot({
        clip: {
          x: Math.floor(width * 0.55),
          y: Math.floor(height * 0.15),
          width: Math.floor(width * 0.42),
          height: Math.floor(height * 0.17),
        },
      });
      if (previous) assert.ok(!previous.equals(frame), "Scene stayed fixed");
      previous = frame;
      if (process.env.CAPTURE && step < 2)
        await page.screenshot({ path: "../" + fallback + step + ".jpg" });
    }
    await page.click("#next");
    await page.waitForURL("**/#/explore/aegis");
    await page.goBack();
    await page.waitForURL("**/#/explore/events");
    await page.goto(new URL("#/explore/aegis", url).href);
    await page.reload();
    await page.getByRole("heading", { name: "Aegis" }).waitFor();
    if (!fallback) await page.waitForSelector("canvas");
    assert.equal(await page.isVisible("canvas"), !fallback);
    assert.deepEqual(errors, []);
    console.log(fallback ? "Mobile fallback passed" : "Desktop WebGL passed");
    await page.close();
  }
} finally {
  await browser.close();
  server?.httpServer.close();
}
