import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdirSync, rmSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { performance } from "node:perf_hooks";
import { economics, fixture, principal, annotate, runReference } from "./2026-12-20-r3-omega-incident-continuity-reference.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const scratch = join(here, ".2026-12-20-r3-omega-incident-continuity-check");
const reference = join(here, "2026-12-20-r3-omega-incident-continuity-reference.mjs");
let seq = 0;
function withRoot(fn) {
  const root = join(scratch, String(++seq));
  mkdirSync(root, { recursive: true });
  try { return fn(root); } finally { rmSync(root, { recursive: true, force: true }); }
}

test("synthetic defaults and unknown quote are preserved", () => {
  assert.deepEqual(economics(), {
    classification: "synthetic", benefit: 1920, selfBase: 2460, managedBase: 900,
    selfPreQuoteMargin: -540, managedQuoteHeadroom: 1020, managedAfterQuoteMargin: null,
    selfBreakEvenIncidents: 308, managedPreQuoteBreakEvenIncidents: 113
  });
  assert.equal(economics({ quote: 1100 }).managedAfterQuoteMargin, -80);
});
test("sensitivity arithmetic and zero savings do not invent a break-even", () => {
  assert.equal(economics({ incidents: 480, savedMinutes: 12 }).benefit, 5760);
  assert.equal(economics({ savedMinutes: 0 }).selfBreakEvenIncidents, null);
  for (const v of [{ months: 0 }, { incidents: -1 }, { quote: NaN }, { savedMinutes: Infinity }])
    assert.throws(() => economics(v), RangeError);
});
test("completed work replays without a second ticket annotation", () => withRoot(root => {
  assert.equal(runReference(root).status, "succeeded");
  assert.equal(runReference(root).status, "replayed");
  assert.equal(annotate(root, fixture).totalNotes, 1);
}));
test("wrong tenant and missing write scope fail before persistence", () => withRoot(root => {
  assert.throws(() => runReference(root, { actor: { ...principal, tenant: "synthetic-ops-b" } }), /denied/);
  assert.throws(() => runReference(root, { actor: { ...principal, scopes: ["incident.read"] } }), /denied/);
}));
test("changed evidence cannot reuse checkpoint or external idempotency key", () => withRoot(root => {
  runReference(root);
  const changed = { ...fixture, evidenceHash: "different" };
  assert.throws(() => runReference(root, { work: changed }), /mismatch/);
  assert.throws(() => annotate(root, changed), /idempotency conflict/);
}));
test("unknown effect stops until independently looked up", () => withRoot(root => {
  runReference(root, { crashHook: () => {} });
  assert.equal(runReference(root).status, "needs_reconciliation");
  assert.equal(runReference(root, { reconcile: true }).status, "reconciled");
  assert.equal(annotate(root, fixture).totalNotes, 1);
}));
test("missing and mismatched receipts do not authorize a redrive", () => withRoot(root => {
  runReference(root, { crashHook: () => {} });
  const ledgerPath = join(root, "synthetic-ticket.json");
  const ledger = JSON.parse(readFileSync(ledgerPath, "utf8"));
  writeFileSync(ledgerPath, "{}");
  assert.equal(runReference(root, { reconcile: true }).status, "needs_human");
  ledger[Object.keys(ledger)[0]].payloadHash = "tampered";
  writeFileSync(ledgerPath, JSON.stringify(ledger));
  assert.throws(() => runReference(root, { reconcile: true }), /mismatch/);
}));

async function killAfterEffect(root) {
  const child = spawn(process.execPath, [reference, "--child", root], { stdio: ["ignore", "pipe", "pipe"] });
  await new Promise((ok, fail) => {
    let text = "", errors = "";
    const timeout = setTimeout(() => { child.kill(); fail(new Error("child readiness timed out")); }, 10000);
    child.stderr.on("data", b => errors += b);
    child.once("error", e => { clearTimeout(timeout); fail(e); });
    child.stdout.on("data", b => {
      text += b;
      if (text.includes("READY_CRASH") && !child.killed) child.kill("SIGKILL");
    });
    child.once("exit", () => {
      clearTimeout(timeout);
      text.includes("READY_CRASH") ? ok() : fail(new Error(`child exited before readiness: ${errors}`));
    });
  });
}

test("20 real child-process terminations preserve one synthetic annotation each", async () => {
  const times = [];
  mkdirSync(scratch, { recursive: true });
  try {
    for (let i = 0; i < 20; i++) {
      const root = join(scratch, `crash-${i}`);
      const start = performance.now();
      await killAfterEffect(root);
      assert.equal(runReference(root).status, "needs_reconciliation");
      assert.equal(runReference(root, { reconcile: true }).notes, 1);
      assert.equal(runReference(root).status, "replayed");
      times.push(performance.now() - start);
    }
    const sorted = [...times].sort((a, b) => a - b);
    const measurements = {
      classification: "measured_local_reference", product_independently_reproduced: false,
      environment: { node: process.version, platform: process.platform, arch: process.arch },
      repeats: times.length, unique_synthetic_notes: 20, unexpected_duplicates: 0,
      metric: "child boot + checkpoint/receipt writes + forced termination + reconciliation wall time",
      raw_ms: times, median_ms: (sorted[9] + sorted[10]) / 2, p95_ms: sorted[18],
      p95_method: "nearest rank ceil(0.95*N), 1-based",
      product_latency_ms: null, model_quality: null, cloud_cost_usd: null,
      limitation: "Single-host file fixture; not Omega, LangGraph, AWS, power-loss durability or an ITSM benchmark."
    };
    if (process.env.R3_MEASUREMENT_OUT)
      writeFileSync(resolve(process.env.R3_MEASUREMENT_OUT), JSON.stringify(measurements, null, 2));
    console.log(`REFERENCE_MEASUREMENT ${JSON.stringify(measurements)}`);
  } finally { rmSync(scratch, { recursive: true, force: true }); }
});

if (process.env.R3_SITE_CHECK === "1") {
  const { default: puppeteer } = await import("puppeteer");
  const { createRequire } = await import("node:module");
  const require = createRequire(import.meta.url);
  const prefix = "2026-12-20-r3-omega-incident-continuity";
  const base = dirname(here);
  const launch = (profile) => puppeteer.launch({
    headless: true, executablePath: process.env.R3_BROWSER_EXECUTABLE || undefined,
    userDataDir: profile, args: ["--no-sandbox", "--disable-gpu"], timeout: 60000
  });

  test("bilingual offline H5 interactions and responsive layouts", async () => {
    const profile = join(scratch, "h5-browser");
    const browser = await launch(profile);
    try {
      for (const suffix of ["", ".en"]) {
        const page = await browser.newPage();
        const errors = [], external = [];
        page.on("pageerror", e => errors.push(e.message));
        page.on("request", r => { if (/^https?:/.test(r.url())) external.push(r.url()); });
        await page.setViewport({ width: 1440, height: 1000 });
        await page.goto(pathToFileURL(join(base, "deep-dives", `${prefix}${suffix}.html`)).href + "?scoutTheme=light");
        const readCalc = () => page.$eval("#economics", el => JSON.parse(el.dataset.result));
        assert.equal((await readCalc()).managedAfterQuoteMargin, null);
        assert.equal((await readCalc()).managedQuoteHeadroom, 1020);
        await page.$eval("#quote", el => { el.value = "1100"; el.dispatchEvent(new Event("input")); });
        assert.equal((await readCalc()).managedAfterQuoteMargin, -80);
        await page.$eval("#incidents", el => { el.value = "480"; el.dispatchEvent(new Event("input")); });
        await page.$eval("#saved", el => { el.value = "12"; el.dispatchEvent(new Event("input")); });
        assert.equal((await readCalc()).benefit, economics({ incidents: 480, savedMinutes: 12 }).benefit);
        await page.$eval("#incidents", el => { el.value = "-1"; el.dispatchEvent(new Event("input")); });
        assert.equal(await page.$eval("#economics", el => el.dataset.result), undefined);
        await page.select("#gap", "managed");
        assert.match(await page.$eval("#recommendation", el => el.textContent), /暂缓|Defer/);
        await page.select("#boundary", "yes");
        assert.match(await page.$eval("#recommendation", el => el.textContent), /AgentCore/);
        await page.select("#gap", "compose");
        await page.select("#stack", "py");
        assert.match(await page.$eval("#recommendation", el => el.textContent), /LangGraph/);
        await page.type("#faq-search", "impossible-question-xyz");
        assert.equal(await page.$$eval(".faq-item:not([hidden])", els => els.length), 0);
        await page.$eval("#faq-search", el => { el.value = ""; el.dispatchEvent(new Event("input")); });
        assert.equal(await page.$$eval(".faq-item:not([hidden])", els => els.length), 9);
        for (const receipt of ["match", "missing", "mismatch"]) {
          await page.click("#demo-reset");
          await page.select("#receipt", receipt);
          await page.click("#demo-collect");
          await page.click("#demo-effect");
          await page.click("#demo-restart");
          assert.equal(await page.$eval("#demo-status", el => el.dataset.state), "unknown");
          await page.click("#demo-reconcile");
          assert.equal(await page.$eval("#demo-status", el => el.dataset.state), receipt === "match" ? "done" : "human");
          assert.equal(await page.$eval("#demo-status", el => el.dataset.notes), "1");
          assert.equal(await page.$eval("#demo-effect", el => el.disabled), true);
        }
        assert.equal(await page.$$eval("#section-6 input[type=checkbox]:enabled", els => els.length), 12);
        await page.click("#section-6 input[type=checkbox]");
        assert.match(await page.$eval("#review-count", el => el.textContent), /^1 \/ 12/);
        await page.click("#review-reset");
        assert.match(await page.$eval("#review-count", el => el.textContent), /^0 \/ 12/);
        await page.click("#theme");
        assert.equal(await page.$eval("html", el => el.dataset.theme), "dark");
        for (const width of [390, 1440]) {
          await page.setViewport({ width, height: 900 });
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        }
        assert.equal(await page.$$eval("img", els => els.filter(el => !el.complete || !el.naturalWidth).length), 0);
        assert.deepEqual(errors, []);
        assert.deepEqual(external, []);
        if (process.env.R3_SCREENSHOT_OUT) {
          await page.evaluate(() => scrollTo(0, 0));
          await page.setViewport({ width: 1440, height: 1000 });
          await page.$eval("html", el => el.dataset.theme = "light");
          await page.screenshot({ path: `${process.env.R3_SCREENSHOT_OUT}${suffix}-light.png` });
          await page.setViewport({ width: 390, height: 900 });
          await page.$eval("html", el => el.dataset.theme = "dark");
          await page.screenshot({ path: `${process.env.R3_SCREENSHOT_OUT}${suffix}-dark-mobile.png` });
          const svg = await browser.newPage();
          await svg.setViewport({ width: 1400, height: 1050 });
          await svg.goto(pathToFileURL(join(resolve(base, "..", ".."), "assets", `github-ai-radar-${prefix}${suffix}.svg`)).href);
          const overflows = await svg.$$eval("text", els => els.filter(el => {
            const b = el.getBBox();
            return b.x < 0 || b.y < 0 || b.x + b.width > 2800 || b.y + b.height > 2100;
          }).map(el => el.textContent));
          assert.deepEqual(overflows, [], "SVG text must remain inside its canvas");
          await svg.screenshot({ path: `${process.env.R3_SCREENSHOT_OUT}${suffix}-svg.png`, fullPage: true });
          await svg.close();
        }
        await page.close();
      }
    } finally { await browser.close(); rmSync(profile, { recursive: true, force: true }); }
  });

  test("six Mermaid source diagrams parse in the browser renderer", async () => {
    const profile = join(scratch, "mermaid-browser");
    const browser = await launch(profile);
    try {
      const page = await browser.newPage();
      const renderer = join(dirname(require.resolve("mermaid")), "mermaid.min.js");
      assert.equal(existsSync(renderer), true, "Installed Mermaid browser bundle required");
      await page.addScriptTag({ path: renderer });
      let count = 0;
      for (const suffix of ["", ".en"]) {
        const md = readFileSync(join(base, "docs", `${prefix}${suffix}.md`), "utf8");
        for (const match of md.matchAll(/```mermaid\r?\n([\s\S]*?)```/g)) {
          assert.equal(await page.evaluate(async source => Boolean(await window.mermaid.parse(source)), match[1]), true);
          count++;
        }
      }
      assert.equal(count, 6);
    } finally { await browser.close(); rmSync(profile, { recursive: true, force: true }); }
  });
}
