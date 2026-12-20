import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { createHash, randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { dirname, resolve, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "node:http";
import { spawnSync } from "node:child_process";
import {
  economics, fixture, BookingBoundary, scenarios, demonstrate, renderArtifacts,
} from "./2026-12-20-r5-livekit-service-handoff-reference.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const base = "workshops/github-trending-radar";
const slug = "2026-12-20-r5-livekit-service-handoff";
const evidencePath = resolve(root, `${base}/evidence/${slug}.json`);
const hash = x => createHash("sha256").update(x).digest("hex");
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, `${a} != ${b}`);

test("synthetic cost bases do not treat quote headroom as net savings", () => {
  const x = economics();
  assert.equal(x.minutes, 60000);
  assert.equal(x.benefit, 8000);
  const bases = [7800, 4560, 7563.333333333333, 2933.3333333333335];
  Object.values(x.candidates).forEach((c, i) => {
    near(c.subtotal, bases[i]);
    near(c.quoteHeadroom, 8000 - bases[i]);
    assert.equal(c.total, null);
    assert.equal(c.net, null);
  });
  near(economics({ quote: 3000 }).candidates.livekitSelf.net, -2800);
  near(economics({ quote: 3000 }).candidates.livekitCloud.net, 440);
});
test("business sensitivity, zero denominators, and invalid inputs", () => {
  for (const calls of [0, 1000, 10000]) for (const share of [0, 0.1, 0.3, 0.5, 1])
    near(economics({ calls, completedShare: share }).benefit, calls * share * 4 / 60 * 40);
  assert.equal(economics({ calls: 0 }).candidates.connect.remainingQuoteEnvelopePerMinute, null);
  assert.equal(economics({ savedMinutes: 0 }).candidates.connect.breakEvenCompletedShare, null);
  near(economics({ completedShare: 0.1 }).benefit, 2666.6666666666665);
  near(economics({ completedShare: 0.5 }).benefit, 13333.333333333334);
  assert.equal(economics({ savedMinutes: 2 }).benefit, 4000);
  for (const x of [
    { calls: -1 }, { quote: -1 }, { completedShare: 1.1 },
    { humanHourly: NaN }, { callMinutes: Infinity }, { amortizationMonths: 0 },
  ]) assert.throws(() => economics(x), RangeError);
});
for (const [name, run] of Object.entries(scenarios))
  test(`reference invariant: ${name}`, () => run(fixture()));
test("receipt idempotency also prevents duplicate capacity consumption", () => {
  const { b, actor, hash: intent } = fixture();
  const first = b.commit("s1", actor, intent, 1);
  const restored = new BookingBoundary(b.snapshot());
  assert.deepEqual(restored.commit("s1", actor, intent, 1), first);
  assert.equal(restored.state.slots["site-a:morning"].capacity, 1);
  assert.equal(restored.state.slots["site-a:morning"].revision, 8);
  assert.equal(Object.keys(restored.state.receipts).length, 1);
  assert.throws(() => restored.status("s1", { ...actor, cases: [] }), /unauthorized/);
});
test("interrupted speech cannot change authority or erase a committed receipt", () => {
  const { b, actor, hash: intent } = fixture();
  b.commit("s1", actor, intent, 1);
  b.interruptSpeech("s1");
  assert.equal(b.session("s1").epoch, 1);
  assert.equal(b.session("s1").speechEpoch, 2);
  assert.equal(b.status("s1", actor)[0].bookingId, "B-1");
});
test("operator role and transfer attempt are checked before granting ownership", () => {
  const { b, actor, operator } = fixture();
  b.beginHandoff("s1", actor, "T1");
  assert.throws(() => b.humanAccepted("s1", actor, "T1"), /invalid_handoff_ack/);
  assert.throws(() => b.humanAccepted("s1", { ...operator, tenant: "other" }, "T1"), /unauthorized/);
  assert.equal(b.session("s1").authority, "frozen");
});
test("sealed source/graphic bytes and null product evidence remain honest", () => {
  const e = JSON.parse(readFileSync(evidencePath, "utf8"));
  assert.equal(e.round, 5);
  assert.equal(e.repository, "livekit/agents");
  for (const s of e.sources) {
    assert.equal(s.status, "sealed", s.id);
    assert.equal(hash(s.content), s.sha256, s.id);
    if (s.kind === "repository") assert.match(s.commit, /^[a-f0-9]{40}$/);
    else assert.equal(s.commit, null);
  }
  for (const i of e.official_icons)
    assert.equal(hash(Buffer.from(i.content_base64, "base64")), i.sha256, i.name);
  assert.ok(Object.values(e.unmeasured).every(x => x === null));
  assert.equal(e.provenance.cloud_deployed, false);
  assert.equal(e.provenance.paid_inference, false);
  assert.deepEqual(e.synthetic_economics, economics());
  assert.deepEqual(e.local_reference.results, demonstrate().results);
  assert.equal(e.local_reference.fixture_count, 12);
  assert.ok(e.local_reference.total_fixture_wall_ms >= 0);
  for (const lang of ["zh", "en"]) {
    assert.equal(e.rendered_diagrams[lang].length, 3);
    for (const d of e.rendered_diagrams[lang]) for (const mode of ["light", "dark"])
      assert.equal(hash(d[`svg_${mode}`]), d[`sha256_${mode}`]);
  }
});
test("bilingual standalone FAQ/H5 links, six sections and three Mermaid views", () => {
  for (const lang of ["", ".en"]) {
    const mdPath = resolve(root, `${base}/docs/${slug}${lang}.md`);
    const htmlPath = resolve(root, `${base}/deep-dives/${slug}${lang}.html`);
    const md = readFileSync(mdPath, "utf8"), html = readFileSync(htmlPath, "utf8");
    assert.equal((md.match(/^## /gm) || []).length, 6);
    assert.equal((md.match(/^### Q\d+:/gm) || md.match(/^### Q\d+：/gm) || []).length, 10);
    assert.equal((md.match(/^```mermaid$/gm) || []).length, 3);
    assert.equal((html.match(/<section id="section-/g) || []).length, 6);
    assert.equal((html.match(/<details class="faq-item">/g) || []).length, 10);
    assert.ok(html.includes("connect-src 'none'"));
    assert.equal((html.match(/class="diagram mermaid-view"/g) || []).length, 3);
    assert.ok(!/\[(?:L|P|S|A)-[A-Z-]+\]/.test(html));
    assert.ok(!/<(?:script|link)[^>]+(?:src|href)=/.test(html));
    assert.ok(!/<(?:iframe|form)\b/.test(html));
    for (const [path, content] of [[mdPath, md], [htmlPath, html]]) {
      const links = path.endsWith(".md")
        ? [...content.matchAll(/\]\(([^)]+)\)/g)].map(m => m[1])
        : [...content.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
      for (const link of links) {
        if (/^(https?:|data:|#)/.test(link)) continue;
        assert.ok(existsSync(resolve(dirname(path), link.split("#")[0])), `${path}: ${link}`);
      }
    }
  }
});
test("self-contained summary SVG dimensions and graphics", () => {
  for (const lang of ["", ".en"]) {
    const s = readFileSync(resolve(root, `assets/github-ai-radar-${slug}${lang}.svg`), "utf8");
    assert.ok(s.includes('width="3200" height="2300"'));
    assert.equal((s.match(/<image /g) || []).length, 5);
    assert.ok(!/<script|<foreignObject|href="https?:/.test(s));
    assert.ok(s.includes("USD 8,000") || s.includes("USD 8,000/month"));
  }
});

test("local browser: render six Mermaid views, validate H5 interactions and SVG geometry", {
  skip: process.env.R5_BROWSER_VALIDATION !== "1", timeout: 180000,
}, async () => {
  const require = createRequire(import.meta.url), puppeteer = require("puppeteer");
  const scratch = resolve(root, `${base}/tools/.${slug}-browser-check`);
  const profile = resolve(scratch, `profile-${randomUUID()}`);
  mkdirSync(scratch, { recursive: true });
  const server = createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    const path = resolve(root, "." + decodeURIComponent(url.pathname));
    if (!path.startsWith(root + sep) || !existsSync(path)) {
      res.writeHead(404); res.end(); return;
    }
    const mime = { ".html": "text/html; charset=utf-8", ".svg": "image/svg+xml", ".md": "text/plain; charset=utf-8", ".json": "application/json" }[extname(path)] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": mime });
    res.end(readFileSync(path));
  });
  await new Promise((ok, fail) => server.listen(0, "127.0.0.1", ok).once("error", fail));
  const origin = `http://127.0.0.1:${server.address().port}`;
  let browser;
  const errors = [], external = [], checked = [];
  try {
    browser = await puppeteer.launch({
      headless: process.env.R5_BROWSER_EXECUTABLE ? "shell" : true,
      executablePath: process.env.R5_BROWSER_EXECUTABLE || puppeteer.executablePath(),
      userDataDir: profile, timeout: 30000, protocolTimeout: 30000,
      args: ["--no-first-run", "--disable-background-networking", "--disable-gpu"],
    });
    console.log("R5 owned browser started", browser.process().pid);
    let page = await browser.newPage();
    page.setDefaultTimeout(30000);
    page.on("pageerror", e => errors.push(e.message));
    page.on("request", r => {
      if (!r.url().startsWith(origin) && !/^(data:|about:)/.test(r.url())) external.push(r.url());
    });
    if (process.env.R5_SEAL_DIAGRAMS === "1") {
      console.log("R5 preparing local Mermaid");
      await page.setContent("<!doctype html><html><body></body></html>");
      const mermaidJs = resolve(dirname(require.resolve("mermaid")), "mermaid.min.js");
      await page.addScriptTag({ content: readFileSync(mermaidJs, "utf8") });
      const evidence = JSON.parse(readFileSync(evidencePath, "utf8"));
      evidence.rendered_diagrams = {};
      for (const [key, lang] of [["zh", ""], ["en", ".en"]]) {
        const md = readFileSync(resolve(root, `${base}/docs/${slug}${lang}.md`), "utf8").replaceAll("\r\n", "\n");
        const codes = [...md.matchAll(/```mermaid\n([\s\S]*?)```/g)].map(m => m[1]);
        assert.equal(codes.length, 3);
        evidence.rendered_diagrams[key] = [];
        for (let i = 0; i < codes.length; i++) {
          const variants = {};
          for (const mode of ["light", "dark"]) {
            console.log(`R5 rendering ${key} diagram ${i} ${mode}`);
            const svg = await page.evaluate(async ({ code, id, mode }) => {
              window.mermaid.initialize({
                startOnLoad: false, securityLevel: "strict", theme: mode === "dark" ? "dark" : "neutral",
                fontFamily: "Segoe UI, Aptos, Calibri, sans-serif",
              });
              return (await window.mermaid.render(id, code)).svg;
            }, { code: codes[i], id: `r5${key}${i}${mode}`, mode });
            variants[`svg_${mode}`] = svg;
            variants[`sha256_${mode}`] = hash(svg);
          }
          evidence.rendered_diagrams[key].push({ source_sha256: hash(codes[i]), ...variants });
        }
      }
      evidence.diagram_validation = { renderer: "locally installed Mermaid via Puppeteer", count: 6, theme_variants: 12, external_requests: 0 };
      writeFileSync(evidencePath, JSON.stringify(evidence, null, 2) + "\n");
      renderArtifacts();
      console.log("R5 six Mermaid views sealed and H5 generated");
      page = await browser.newPage();
      page.setDefaultTimeout(30000);
      page.on("pageerror", e => errors.push(e.message));
      page.on("request", r => {
        if (!r.url().startsWith(origin) && !/^(data:|about:)/.test(r.url())) external.push(r.url());
      });
    }
    for (const [key, lang] of [["zh", ""], ["en", ".en"]]) {
      console.log("R5 checking H5", key);
      await page.setViewport({ width: 1440, height: 1000 });
      await page.goto(`${origin}/${base}/deep-dives/${slug}${lang}.html?scoutTheme=light`, { waitUntil: "load" });
      console.log("R5 H5 loaded", key);
      assert.equal(await page.$eval("html", e => e.dataset.theme), "light");
      assert.equal(await page.$$eval("section", es => es.length), 6);
      assert.equal(await page.$$eval(".faq-item", es => es.length), 10);
      assert.equal(await page.$eval("#benefit", e => Number(e.dataset.value)), 8000);
      assert.equal(await page.$eval("#recommendation", e => e.dataset.path), "self");
      console.log("R5 initial DOM checks passed", key);
      await page.select("#ops", "no");
      assert.equal(await page.$eval("#recommendation", e => e.dataset.path), "pause");
      await page.select("#boundary", "yes");
      assert.equal(await page.$eval("#recommendation", e => e.dataset.path), "cloud");
      await page.select("#gap", "queue");
      assert.equal(await page.$eval("#recommendation", e => e.dataset.path), "connect");
      await page.select("#gap", "pipeline");
      assert.equal(await page.$eval("#recommendation", e => e.dataset.path), "pipecat");
      console.log("R5 selection checks passed", key);
      await page.$eval("#quote", e => { e.value = "3000"; e.dispatchEvent(new Event("input")); });
      const rows = await page.$$eval("#cost-rows tr", es => es.map(e => e.textContent));
      assert.ok(rows[0].includes("-2,800.00"));
      assert.ok(rows[1].includes("440.00"));
      console.log("R5 Q arithmetic passed", key);
      await page.$eval("#share", e => { e.value = "10"; e.dispatchEvent(new Event("input")); });
      near(await page.$eval("#benefit", e => Number(e.dataset.value)), economics({ completedShare: 0.1 }).benefit);
      await page.$eval("#amort", e => { e.value = "0"; e.dispatchEvent(new Event("input")); });
      assert.ok(await page.$eval("#calc-error", e => e.textContent.length > 0));
      assert.equal(await page.$$eval("#cost-rows tr", es => es.length), 0);
      await page.$eval("#amort", e => { e.value = "12"; e.dispatchEvent(new Event("input")); });
      await page.$eval("#calls", e => { e.value = ""; e.dispatchEvent(new Event("input")); });
      assert.ok(await page.$eval("#calc-error", e => e.textContent.length > 0));
      await page.$eval("#calls", e => { e.value = "10000"; e.dispatchEvent(new Event("input")); });
      await page.$eval("#share", e => { e.value = "30"; e.dispatchEvent(new Event("input")); });
      await page.$eval("#quote", e => { e.value = ""; e.dispatchEvent(new Event("input")); });
      assert.ok(await page.$eval("#cost-rows", e => e.textContent.includes("null")));
      console.log("R5 calculator checks passed", key);
      await page.type("#faq-search", "MODEL_LICENSE");
      const visible = await page.$$eval(".faq-item", es => es.filter(e => !e.hidden).length);
      assert.ok(visible >= 1 && visible < 10);
      await page.$eval("#faq-search", e => { e.value = "no-such-topic-829"; e.dispatchEvent(new Event("input")); });
      assert.equal(await page.$$eval(".faq-item", es => es.filter(e => !e.hidden).length), 0);
      await page.$eval("#faq-search", e => { e.value = ""; e.dispatchEvent(new Event("input")); });
      await page.$eval(".faq-item", e => { e.open = true; });
      assert.equal(await page.$eval(".faq-item", e => e.open), true);
      await page.select("#scenario", "uncertain-transfer-stays-frozen");
      assert.ok(await page.$eval("#scenario-result", e => e.textContent.includes("uncertain-transfer-stays-frozen")));
      console.log("R5 FAQ and fixture checks passed", key);
      assert.equal(await page.$$eval(".mermaid-view", es => es.length), 3);
      const brokenImages = await page.$$eval("img", es => es.filter(e => !e.complete || e.naturalWidth === 0).length);
      assert.equal(brokenImages, 0);
      console.log("R5 diagram/images passed", key);
      await page.screenshot({ path: resolve(scratch, `${key}-desktop-light.png`), fullPage: false });
      await page.click("#theme");
      assert.equal(await page.$eval("html", e => e.dataset.theme), "dark");
      await page.screenshot({ path: resolve(scratch, `${key}-desktop-dark.png`), fullPage: false });
      await page.setViewport({ width: 390, height: 844 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      assert.equal(overflow, false);
      await page.screenshot({ path: resolve(scratch, `${key}-mobile-dark.png`), fullPage: false });
      checked.push({ language: key, h5: "passed", desktop: "1440x1000", mobile: "390x844", themes: ["light", "dark"] });
      console.log("R5 layout screenshots passed", key);
      await page.goto(`${origin}/assets/github-ai-radar-${slug}${lang}.svg`, { waitUntil: "load" });
      const geometry = await page.evaluate(() => {
        const svg = document.documentElement;
        const texts = [...document.querySelectorAll("text")].map(e => {
          const b = e.getBBox();
          return { text: e.textContent, x: b.x, y: b.y, right: b.x + b.width, bottom: b.y + b.height };
        });
        return {
          parserError: !!document.querySelector("parsererror"),
          overflow: texts.filter(b => b.x < 0 || b.y < 0 || b.right > 3200 || b.bottom > 2300),
          count: texts.length, width: svg.getAttribute("width"), height: svg.getAttribute("height"),
        };
      });
      assert.equal(geometry.parserError, false);
      assert.equal(geometry.width, "3200");
      assert.equal(geometry.height, "2300");
      assert.deepEqual(geometry.overflow, []);
      assert.ok(geometry.count > 60);
      console.log("R5 SVG geometry passed", key);
      await page.setViewport({ width: 1600, height: 1150 });
      await page.evaluate(() => {
        document.documentElement.style.width = "100vw";
        document.documentElement.style.height = "auto";
      });
      await page.screenshot({ path: resolve(scratch, `${key}-summary.png`), fullPage: false });
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(external, []);
    const evidence = JSON.parse(readFileSync(evidencePath, "utf8"));
    evidence.actual_validation = {
      checked_at: new Date().toISOString(), browser: await browser.version(),
      checks: checked, javascript_errors: errors, h5_external_requests: external,
      svg_geometry: "both XML-parsed in Chromium; 3200x2300; text inside viewBox",
      calculator: "default, Q=3000, 10% completion, blank required input and zero amortization",
      selection: "self-host, pause, cloud, Connect and Pipecat rules",
      faq: "filter match/no-match/reset; details open; sealed fixture selection",
      scope: "local reference and artifacts only; no product deployment",
    };
    writeFileSync(evidencePath, JSON.stringify(evidence, null, 2) + "\n");
    console.log("R5 local H5/Mermaid/SVG checks passed; screenshots:", scratch);
  } catch (error) {
    console.error(error.stack);
    throw error;
  } finally {
    if (browser) {
      const child = browser.process();
      browser.disconnect();
      if (process.platform === "win32" && child?.pid) {
        spawnSync("pwsh.exe", ["-NoProfile", "-Command",
          `$ids=@(${child.pid}); $processes=Get-CimInstance Win32_Process; ` +
          `for($i=0;$i -lt $ids.Count;$i++){ $ids+=@($processes | Where-Object { $_.ParentProcessId -eq $ids[$i] } | ForEach-Object ProcessId) }; ` +
          `$ids | Sort-Object -Descending | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }`],
        { timeout: 15000 });
      }
      if (child?.exitCode === null) {
        await new Promise(ok => {
          const done = () => { clearTimeout(timer); ok(); };
          const timer = setTimeout(() => { child.removeListener("exit", done); ok(); }, 5000);
          child.once("exit", done);
          child.kill();
        });
      }
      child?.stdin?.destroy();
      child?.stdout?.destroy();
      child?.stderr?.destroy();
      child?.unref();
    }
    await new Promise(ok => server.close(ok));
    let profileRemoved = false;
    for (let attempt = 0; ; attempt++) {
      try { rmSync(profile, { recursive: true, force: true }); profileRemoved = true; break; }
      catch (error) {
        if (process.platform === "win32" && attempt === 0) {
          const result = spawnSync("pwsh.exe", ["-NoProfile", "-Command",
            `Remove-Item -LiteralPath '${profile.replaceAll("'", "''")}' -Recurse -Force -ErrorAction Stop`],
          { timeout: 15000, encoding: "utf8" });
          if (result.status === 0) { profileRemoved = true; break; }
        }
        if (attempt === 19 || !["EPERM", "EBUSY", "ENOTEMPTY"].includes(error.code)) {
          console.warn("Owned browser profile cleanup deferred:", profile, error.code);
          break;
        }
        await new Promise(ok => setTimeout(ok, 500));
      }
    }
    if (process.env.KEEP_R5_SCREENSHOTS !== "1" && profileRemoved)
      rmSync(scratch, { recursive: true, force: true });
  }
});
