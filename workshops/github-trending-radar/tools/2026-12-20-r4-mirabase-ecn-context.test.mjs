import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { economics, fixture, verifyPack, scenarioMutations, runScenarios } from "./2026-12-20-r4-mirabase-ecn-context-reference.mjs";

test("synthetic cost bases, quote headroom and unknown totals", () => {
  const x = economics();
  assert.equal(x.benefit, 6750);
  assert.deepEqual(Object.values(x.candidates).map(x => x.base), [3850, 3025, 1525]);
  assert.deepEqual(Object.values(x.candidates).map(x => x.preQuoteMargin), [2900, 3725, 5225]);
  assert.deepEqual(Object.values(x.candidates).map(x => x.preQuoteBreakEvenChanges), [172, 135, 68]);
  assert.ok(Object.values(x.candidates).every(x => x.afterQuoteMargin === null));
  assert.equal(economics({ remainingQuote: 3000 }).candidates.mirabase.afterQuoteMargin, -100);
});
test("sensitivity matrix and zero benefit", () => {
  for (const changes of [100, 300, 600]) for (const savedMinutes of [6, 18, 30])
    assert.equal(economics({ changes, savedMinutes }).benefit, changes * savedMinutes * 1.25);
  assert.ok(Object.values(economics({ savedMinutes: 0 }).candidates)
    .every(x => x.preQuoteBreakEvenChanges === null));
});
test("invalid synthetic assumptions are rejected", () => {
  for (const x of [{ changes: -1 }, { hourlyRate: NaN }, { savedMinutes: Infinity },
    { amortizationMonths: 0 }, { remainingQuote: -1 }]) assert.throws(() => economics(x), RangeError);
});

for (const [name, mutate] of Object.entries(scenarioMutations)) {
  test(`version-bound context: ${name}`, () => {
    const x = fixture();
    mutate(x);
    assert.equal(verifyPack(x).accepted, name === "ready");
  });
}
test("missing approved source and unsupported memory cannot become a ready pack", () => {
  const x = fixture();
  x.pack.citations = [];
  assert.equal(verifyPack(x).reason, "missing_evidence");
  const y = fixture();
  y.pack.memories[0].quote = "unsupported";
  assert.equal(verifyPack(y).reason, "unsupported_memory");
  const z = fixture();
  z.sources["spec-7"].latest = "v3";
  assert.equal(verifyPack(z).reason, "release_version_mismatch");
});

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const slug = "2026-12-20-r4-mirabase-ecn-context";
test("sealed source bytes and official icons retain their original hashes", () => {
  const x = JSON.parse(readFileSync(resolve(root, `workshops/github-trending-radar/evidence/${slug}.json`), "utf8"));
  for (const s of [...x.sources, ...(x.source_license_snapshots || [])]) {
    assert.equal(s.status, "sealed");
    assert.match(s.commit, /^[a-f0-9]{40}$/);
    assert.equal(createHash("sha256").update(s.content, "utf8").digest("hex"), s.sha256, s.id);
  }
  for (const icon of x.official_icons)
    assert.equal(createHash("sha256").update(Buffer.from(icon.content, "base64")).digest("hex"), icon.sha256);
  assert.equal(x.unmeasured.product_latency_ms, null);
});
test("bilingual entrypoints contain six sections and all local file links resolve", () => {
  for (const lang of ["", ".en"]) {
    const docs = resolve(root, `workshops/github-trending-radar/docs/${slug}${lang}.md`);
    const md = readFileSync(docs, "utf8");
    assert.equal((md.match(/^## /gm) || []).length, 6);
    assert.equal((md.match(/^```mermaid$/gm) || []).length, 3);
    const h5 = resolve(root, `workshops/github-trending-radar/deep-dives/${slug}${lang}.html`);
    const html = readFileSync(h5, "utf8");
    assert.equal((html.match(/<section id="section-/g) || []).length, 6);
    assert.equal((html.match(/<details class="faq-item">/g) || []).length, 10);
    assert.equal((html.match(/<section id="section-\d"><h2/g) || []).length, 6);
    assert.ok(html.includes("connect-src 'none'"));
    assert.ok(!/<script[^>]+src=/.test(html));
    for (const [path, content] of [[docs, md], [h5, html]]) {
      const links = path.endsWith(".html")
        ? [...content.matchAll(/href="([^"]+)"/g)].map(m => m[1])
        : [...content.matchAll(/\]\(([^)]+)\)/g)].map(m => m[1]);
      for (const link of links) {
        if (/^(https?:|data:|#)/.test(link)) continue;
        assert.ok(existsSync(resolve(dirname(path), link.split("#")[0])), `${path}: ${link}`);
      }
    }
  }
});
test("measured local scenario transcript is deterministic", () => {
  const outcomes = runScenarios();
  assert.equal(outcomes.filter(x => x.accepted).length, 1);
  assert.equal(outcomes.filter(x => !x.accepted).length, 9);
});

test("optional local H5, Mermaid and SVG browser validation", {
  skip: process.env.R4_BROWSER_VALIDATION !== "1", timeout: 240000,
}, async () => {
  const require = createRequire(import.meta.url);
  const puppeteer = require("puppeteer");
  const scratch = resolve(root, "workshops", "github-trending-radar", "tools", `.${slug}-browser-check`);
  const profile = resolve(scratch, `profile-${process.pid}`);
  const origin = process.env.R4_PREVIEW_ORIGIN || "http://127.0.0.1:8744";
  mkdirSync(scratch, { recursive: true });
  const browser = await puppeteer.launch({
    headless: true, userDataDir: profile, timeout: 60000, protocolTimeout: 120000,
    executablePath: process.env.R4_BROWSER_EXECUTABLE || puppeteer.executablePath(),
    args: ["--no-first-run", "--disable-background-networking", "--disable-gpu"],
  });
  const errors = [], externalRequests = [], results = [];
  try {
    const page = (await browser.pages())[0] || await browser.newPage();
    page.setDefaultTimeout(60000);
    page.setDefaultNavigationTimeout(60000);
    const gotoLocal = async url => {
      try {
        await page.goto(url, { waitUntil: "domcontentloaded" });
      } catch (error) {
        if (!error.message.includes("net::ERR_ABORTED")) throw error;
        console.log("Retrying one aborted read-only local navigation");
        await page.goto(url, { waitUntil: "domcontentloaded" });
      }
    };
    page.on("pageerror", e => errors.push(e.message));
    page.on("request", r => {
      if (!r.url().startsWith(origin) && !r.url().startsWith("data:")) externalRequests.push(r.url());
    });
    await page.setViewport({ width: 1440, height: 1000 });
    for (const lang of process.env.R4_BROWSER_SCOPE === "svg" ? [] : ["", ".en"]) {
      const url = `${origin}/workshops/github-trending-radar/deep-dives/${slug}${lang}.html`;
      console.log(`Checking H5 ${lang || "zh-CN"}`);
      await gotoLocal(url + "?scoutTheme=light");
      assert.equal(await page.$eval("html", e => e.dataset.theme), "light");
      assert.equal(await page.$$eval("section", es => es.length), 6);
      assert.equal(await page.$$eval(".faq-item", es => es.length), 10);
      await page.click("#theme");
      assert.equal(await page.$eval("html", e => e.dataset.theme), "dark");
      await page.screenshot({ path: resolve(scratch, `h5${lang || ".zh"}.png`) });
      const setSelect = async (id, value) => {
        await page.select("#" + id, value);
      };
      for (const gap of ["m365", "files", "context"]) {
        await setSelect("gap", gap);
        assert.ok((await page.$eval("#recommendation", e => e.textContent)).length > 15);
      }
      await setSelect("ops", "no");
      await setSelect("boundary", "no");
      assert.match(await page.$eval("#recommendation", e => e.textContent), /暂停|Hold/);
      await setSelect("boundary", "yes");
      assert.match(await page.$eval("#recommendation", e => e.textContent), /Cloud/);
      await page.$eval("#faq-search", e => {
        e.value = "delta"; e.dispatchEvent(new Event("input", { bubbles: true }));
      });
      assert.equal(await page.$$eval(".faq-item:not([hidden])", es => es.length), 1);
      await page.$eval("#faq-search", e => {
        e.value = ""; e.dispatchEvent(new Event("input", { bubbles: true }));
      });
      for (const [id, value, match] of [
        ["indexed", "no", /索引|index/], ["memory", "no", /stale/],
        ["released", "no", /发布|release/], ["access", "no", /访问|access/],
        ["conflict", "yes", /冲突|conflict/],
      ]) {
        await setSelect(id, value);
        assert.match(await page.$eval("#gate-result", e => e.textContent), match);
        await setSelect(id, value === "yes" ? "no" : "yes");
      }
      assert.match(await page.$eval("#gate-result", e => e.textContent), /可交付|deliver/);
      const setInput = async (id, value) => page.$eval("#" + id, (e, value) => {
        e.value = value; e.dispatchEvent(new Event("input", { bubbles: true }));
      }, String(value));
      for (const changes of [100, 300, 600]) for (const savedMinutes of [6, 18, 30]) {
        await setInput("changes", changes);
        await setInput("savedMinutes", savedMinutes);
        const computed = await page.evaluate(() => economics({
          changes: Number(document.getElementById("changes").value),
          savedMinutes: Number(document.getElementById("savedMinutes").value),
        }));
        assert.deepEqual(computed, economics({ changes, savedMinutes }));
      }
      await page.click("#reset-calculator");
      assert.match(await page.$eval("#margin-mirabase", e => e.textContent), /2,900/);
      assert.match(await page.$eval("#net-mirabase", e => e.textContent), /null/);
      await setInput("remainingQuote", 3000);
      assert.match(await page.$eval("#net-mirabase", e => e.textContent), /-100/);
      await setInput("savedMinutes", 0);
      assert.match(await page.$eval("#break-mirabase", e => e.textContent), /null/);
      await setInput("amortizationMonths", 0);
      assert.ok((await page.$eval("#calc-error", e => e.textContent)).length > 10);
      await page.click("#reset-calculator");
      await page.click("#section-6 input[type=checkbox]");
      assert.match(await page.$eval("#check-count", e => e.textContent), /^1 \/ 12/);
      await page.setViewport({ width: 390, height: 844 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true);
      await page.setOfflineMode(true);
      await setInput("changes", 100);
      assert.match(await page.$eval("#benefit", e => e.textContent), /2,250/);
      await page.setOfflineMode(false);
      await page.setViewport({ width: 1440, height: 1000 });
      results.push({ language: lang || "zh-CN", sections: 6, faq: 10, sensitivityCells: 9,
        theme: "light-to-dark", selection: "five branches", gate: "five reject states plus ready",
        calculator: "null quote, 3000 quote, zero benefit, invalid months, reset",
        checklist: "1/12", mobile: "390x844 without document overflow", offline: "calculator responsive" });
      console.log(`H5 checks passed ${lang || "zh-CN"}`);
    }
    const parser = page;
    writeFileSync(resolve(scratch, "parser.html"), "<!doctype html><html><head><meta charset=\"utf-8\"><title>Local Mermaid parser</title></head><body></body></html>");
    await gotoLocal(`${origin}/workshops/github-trending-radar/tools/.${slug}-browser-check/parser.html`);
    await parser.addScriptTag({ path: resolve(dirname(require.resolve("mermaid")), "mermaid.min.js") });
    let diagrams = 0;
    for (const lang of ["", ".en"]) {
      const md = readFileSync(resolve(root, `workshops/github-trending-radar/docs/${slug}${lang}.md`), "utf8");
      for (const match of md.matchAll(/```mermaid\r?\n([\s\S]*?)```/g)) {
        await parser.evaluate(async source => {
          mermaid.initialize({ startOnLoad: false, securityLevel: "strict" });
          await mermaid.parse(source);
        }, match[1]);
        diagrams++;
      }
    }
    assert.equal(diagrams, 6);
    console.log(`Mermaid grammar passed: ${diagrams} diagrams`);
    for (const lang of ["", ".en"]) {
      await parser.setViewport({ width: 2600, height: 1850 });
      await gotoLocal(`${origin}/assets/github-ai-radar-${slug}${lang}.svg`);
      const overflow = await parser.evaluate(() => {
        const rects = [...document.querySelectorAll("rect")].map(r => ({
          x: r.x.baseVal.value, y: r.y.baseVal.value, w: r.width.baseVal.value, h: r.height.baseVal.value,
        })).filter(r => r.w > 200 && r.w < 2500);
        return [...document.querySelectorAll("text")].flatMap(t => {
          const b = t.getBBox();
          const owners = rects.filter(r => b.x >= r.x && b.x < r.x + r.w
            && b.y >= r.y && b.y < r.y + r.h);
          const owner = owners.sort((a, b) => a.w - b.w)[0];
          const right = owner ? owner.x + owner.w - 15 : 2500;
          return b.x + b.width > right || b.y + b.height > (owner ? owner.y + owner.h : 1800)
            ? [{ text: t.textContent, box: { x: b.x, y: b.y, width: b.width }, right }] : [];
        });
      });
      await parser.screenshot({ path: resolve(scratch, `svg${lang || ".zh"}.png`) });
      assert.deepEqual(overflow, [], `SVG overflow ${lang}`);
      console.log(`SVG layout passed ${lang || "zh-CN"}`);
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(externalRequests, []);
    console.log(JSON.stringify({ browser: await browser.version(), h5: results,
      mermaidDiagramsParsed: diagrams, svgTextOverflow: 0, pageErrors: errors, externalRequests }, null, 2));
  } catch (error) {
    console.error(error.stack);
    throw error;
  } finally {
    let closeTimer;
    try {
      await Promise.race([browser.close(), new Promise((_, reject) => {
        closeTimer = setTimeout(() => reject(new Error("Owned browser close timed out")), 10000);
      })]);
    } catch {
      browser.disconnect();
      browser.process()?.kill();
    } finally {
      clearTimeout(closeTimer);
      const child = browser.process();
      if (child?.exitCode === null) {
        await new Promise(resolve => {
          const done = () => { clearTimeout(exitTimer); resolve(); };
          const exitTimer = setTimeout(() => { child.removeListener("exit", done); child.kill(); resolve(); }, 5000);
          child.once("exit", done);
        });
      }
      child?.stdin?.destroy();
      child?.stdout?.destroy();
      child?.stderr?.destroy();
      child?.unref();
    }
    for (let attempt = 0; ; attempt++) {
      try { rmSync(profile, { recursive: true, force: true }); break; }
      catch (error) {
        if (attempt === 19 || !["EPERM", "EBUSY", "ENOTEMPTY"].includes(error.code)) throw error;
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }
    if (process.env.R4_KEEP_SCREENSHOTS !== "1") rmSync(scratch, { recursive: true, force: true });
  }
});
