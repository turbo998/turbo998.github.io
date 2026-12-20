import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import {
  applyProjection, createStore, economics, encodeSse, fixtureInput, fixtureResume,
  propose, readSse, resume, startReferenceServer,
} from './2026-12-20-r2-ag-ui-procurement-reference.mjs';

const P = '2026-12-20-r2-ag-ui-procurement';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const radar = path.join(root, 'workshops', 'github-trending-radar');
const buyer = { tenant: 'tenant-a', subject: 'buyer-a', scopes: ['purchase:propose'] };
const finance = { tenant: 'tenant-a', subject: 'finance-a', scopes: ['purchase:approve', 'purchase:propose'] };
const other = { tenant: 'tenant-b', subject: 'finance-b', scopes: ['purchase:approve', 'purchase:propose'] };
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const evidence = JSON.parse(fs.readFileSync(path.join(radar, 'evidence', `${P}.json`), 'utf8'));
const files = [
  `workshops/github-trending-radar/docs/${P}.md`,
  `workshops/github-trending-radar/docs/${P}.en.md`,
  `workshops/github-trending-radar/deep-dives/${P}.html`,
  `workshops/github-trending-radar/deep-dives/${P}.en.html`,
  `workshops/github-trending-radar/evidence/${P}.json`,
  `assets/github-ai-radar-${P}.svg`, `assets/github-ai-radar-${P}.en.svg`,
  `workshops/github-trending-radar/tools/${P}-reference.mjs`,
  `workshops/github-trending-radar/tools/${P}.test.mjs`,
];
const baseEconomics = {
  cases: 1200, eligible: .6, adoption: .75, minutes: 4, labor: 50,
  integration: 120, ops: 18, infra: 250, quote: null, inference: null,
};
function opened(id = 'reference-1') {
  const store = createStore();
  propose(store, buyer, fixtureInput(id));
  return { store, input: fixtureResume(store, id), id };
}
function rejects(action, code) {
  assert.throws(action, error => error.code === code);
}

test('proposal pauses; terminal event alone causes no business write', () => {
  const store = createStore();
  const events = propose(store, buyer, fixtureInput());
  assert.equal(events.at(-1).outcome.type, 'interrupt');
  assert.equal(store.erpWrites.length, 0);
  rejects(() => propose(store, null, fixtureInput('no-auth')), 'UNAUTHENTICATED');
  rejects(() => propose(store, buyer, { ...fixtureInput('bad'), amount: NaN }), 'INVALID_PROPOSAL');
  rejects(() => propose(store, other, fixtureInput()), 'FORBIDDEN_TENANT');
});

test('trusted tenant, object and reviewer scope override forged UI role fields', () => {
  const { store, input } = opened();
  rejects(() => resume(store, other, input), 'FORBIDDEN_TENANT');
  rejects(() => resume(store, buyer, { ...input, role: 'finance', approved: true }), 'FORBIDDEN_SCOPE');
  rejects(() => resume(store, finance, { ...input, threadId: 'unknown' }), 'UNKNOWN_THREAD');
  rejects(() => resume(store, finance, { ...input, resume: [{ ...input.resume[0], interruptId: 'foreign' }] }), 'UNKNOWN_INTERRUPT');
  rejects(() => resume(store, finance, { ...input, resume: [] }), 'COVER_ALL_INTERRUPTS');
  assert.equal(store.erpWrites.length, 0);
});

test('expiry, proposal mutation and schema errors block approval', () => {
  const expired = opened('expired');
  expired.store.clock = () => expired.store.threads.get(expired.id).expiresAt;
  rejects(() => resume(expired.store, finance, expired.input), 'EXPIRED_APPROVAL');
  const changed = opened('changed');
  changed.store.threads.get(changed.id).proposal.amount += 1;
  rejects(() => resume(changed.store, finance, changed.input), 'STALE_PROPOSAL');
  const version = opened('version');
  version.store.threads.get(version.id).proposal.version += 1;
  rejects(() => resume(version.store, finance, version.input), 'STALE_PROPOSAL');
  const invalid = opened('invalid');
  invalid.input.resume[0].payload.approved = 'true';
  rejects(() => resume(invalid.store, finance, invalid.input), 'INVALID_PAYLOAD');
  assert.equal(expired.store.erpWrites.length + changed.store.erpWrites.length + version.store.erpWrites.length, 0);
});

test('rejection and abandonment do not write; cancellation cannot carry approval', () => {
  const rejected = opened('reject');
  rejected.input.resume[0].payload.approved = false;
  assert.equal(resume(rejected.store, finance, rejected.input).at(-1).result.status, 'rejected');
  const cancelled = opened('cancel');
  const answer = { interruptId: cancelled.input.resume[0].interruptId, status: 'cancelled' };
  assert.equal(resume(cancelled.store, buyer, { ...cancelled.input, resume: [answer] }).at(-1).result.status, 'cancelled');
  const invalid = opened('cancel-payload');
  rejects(() => resume(invalid.store, buyer, { ...invalid.input,
    resume: [{ interruptId: invalid.input.resume[0].interruptId, status: 'cancelled', payload: { approved: true } }] }), 'INVALID_PAYLOAD');
  assert.equal(rejected.store.erpWrites.length + cancelled.store.erpWrites.length, 0);
});

test('exact replay is idempotent; conflicting decision and revoked scope remain denied', () => {
  const { store, input } = opened();
  assert.equal(resume(store, finance, input).at(-1).result.status, 'committed');
  assert.equal(resume(store, finance, input).at(-1).result.replayed, true);
  assert.equal(store.erpWrites.length, 1);
  const conflicting = structuredClone(input);
  conflicting.resume[0].payload.approved = false;
  rejects(() => resume(store, finance, conflicting), 'IDEMPOTENCY_CONFLICT');
  rejects(() => resume(store, buyer, input), 'FORBIDDEN_SCOPE');
});

test('bad patch is atomic; a new snapshot can establish a fresh projection', () => {
  const original = { amount: 12000, status: 'pending' };
  rejects(() => applyProjection(original, [
    { op: 'replace', path: '/status', value: 'committed' },
    { op: 'replace', path: '/reviewer/role', value: 'finance' },
  ]), 'PATCH_REQUIRES_SNAPSHOT');
  assert.deepEqual(original, { amount: 12000, status: 'pending' });
  const snapshot = { amount: 12001, status: 'pending' };
  assert.deepEqual(applyProjection(snapshot, [{ op: 'replace', path: '/status', value: 'rejected' }]),
    { amount: 12001, status: 'rejected' });
});

test('SSE handles byte fragments, Unicode, comments and multiline data; truncation is not success', async () => {
  const bytes = Buffer.from(': keep-alive\nid: ignored\n\ndata: {"type":"RUN_STARTED"}\n\ndata: {"type":"TEXT_MESSAGE_CONTENT",\ndata: "delta":"审批"}\n\ndata: {"type":"RUN_FINISHED"}\n\n');
  async function* chunks() { for (const byte of bytes) yield Uint8Array.of(byte); }
  const parsed = await readSse({ body: chunks() });
  assert.equal(parsed.events[1].delta, '审批');
  assert.equal(parsed.status, 'finished');
  const truncated = new Response(encodeSse([{ type: 'RUN_STARTED' }]));
  assert.equal((await readSse(truncated)).status, 'incomplete');
  const failed = new Response(encodeSse([{ type: 'RUN_STARTED' }, { type: 'RUN_ERROR', message: 'fixture' }]));
  assert.equal((await readSse(failed)).status, 'error');
});

test('actual loopback HTTP gate validates before streaming and safely replays concurrent fixture requests', async () => {
  const service = await startReferenceServer();
  const post = (input, principal, suffix = '') => fetch(service.url + suffix, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'x-reference-principal': principal },
    body: JSON.stringify(input),
  });
  try {
    assert.equal((await post(fixtureInput('auth'), 'unknown')).status, 401);
    const paused = await readSse(await post(fixtureInput('http'), 'buyer'));
    assert.equal(paused.status, 'paused');
    assert.equal((await post(fixtureResume(service.store, 'http'), 'other')).status, 403);
    const responses = await Promise.all([
      post(fixtureResume(service.store, 'http'), 'finance'),
      post(fixtureResume(service.store, 'http'), 'finance'),
    ]);
    for (const response of responses) assert.equal((await readSse(response)).events.at(-1).result.status, 'committed');
    assert.equal(service.store.erpWrites.length, 1);
    const truncatedResponse = await post(fixtureInput('truncated'), 'buyer', '?fault=truncate');
    assert.equal(truncatedResponse.status, 200);
    assert.equal((await readSse(truncatedResponse)).status, 'incomplete');
    const errorResponse = await post(fixtureInput('error'), 'buyer', '?fault=run-error');
    assert.equal(errorResponse.status, 200);
    assert.equal((await readSse(errorResponse)).status, 'error');
  } finally {
    await service.close();
  }
});

test('synthetic sensitivity preserves unknown costs and matches every sealed row', () => {
  assert.equal(economics(baseEconomics).prequote, 650);
  assert.equal(economics(baseEconomics).net, null);
  assert.equal(economics(baseEconomics).simplePaybackMonths, null);
  const explicitZeroScenario = economics({ ...baseEconomics, quote: 0, inference: 0 });
  assert.equal(explicitZeroScenario.simplePaybackMonths, 6000 / 650);
  assert.equal(economics({ ...baseEconomics, quote: 650, inference: 0 }).simplePaybackMonths, null);
  rejects(() => economics({ ...baseEconomics, adoption: 1.1 }), 'INVALID_ECONOMICS');
  rejects(() => economics({ ...baseEconomics, ops: -1 }), 'INVALID_ECONOMICS');
  for (const row of evidence.synthetic_sensitivity) {
    const actual = economics({ ...baseEconomics, adoption: row.adoption_share, ops: row.operations_hours_per_month });
    assert.equal(actual.prequote, row.prequote_headroom_usd);
    assert.equal(actual.net, row.complete_net_usd);
  }
});

function canonical(value) {
  if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
  if (value && typeof value === 'object') return '{' + Object.keys(value).sort()
    .map(key => JSON.stringify(key) + ':' + canonical(value[key])).join(',') + '}';
  return JSON.stringify(value);
}

test('sealed public-source inputs, raw timing, null product metrics and official icon bytes remain consistent', () => {
  const payload = Object.fromEntries(evidence.seal.scope.map(key => [key, evidence[key]]));
  assert.equal(createHash('sha256').update(canonical(payload)).digest('hex'), evidence.seal.sha256);
  assert.equal(evidence.sources.length, 15);
  for (const source of evidence.sources) {
    assert.match(source.sha256, /^[a-f0-9]{64}$/);
    if (source.classification === 'pinned_primary_source') assert.ok(source.url.includes(source.revision));
  }
  const measured = evidence.reference_measurement;
  const sorted = [...measured.samples_pair_ms].sort((a, b) => a - b);
  assert.equal(sorted.length, 20);
  assert.equal(measured.median_pair_ms, (sorted[9] + sorted[10]) / 2);
  assert.equal(measured.p95_pair_ms, sorted[18]);
  assert.equal(measured.product_latency_ms, null);
  assert.equal(measured.product_accuracy, null);
  assert.equal(createHash('sha256').update(fs.readFileSync(path.join(root, measured.source_path))).digest('hex'),
    measured.source_sha256);
  assert.equal(evidence.quantitative_inputs.managed_quote_usd_per_month, null);
  const iconSource = evidence.sources.find(source => source.id === 'MS-ICONS');
  for (const language of ['', '.en']) {
    const svg = read(`assets/github-ai-radar-${P}${language}.svg`);
    assert.match(svg, /width="2400" height="1800"/);
    assert.ok(!/(?:href|src)="https?:/.test(svg));
    for (const match of svg.matchAll(/href="data:image\/svg\+xml;base64,([^"]+)" data-icon="([^"]+)"/g)) {
      assert.equal(createHash('sha256').update(Buffer.from(match[1], 'base64')).digest('hex'),
        iconSource.icons[match[2]].sha256);
    }
    const xml = spawnSync('python', ['-c', 'import sys,xml.etree.ElementTree as E;E.parse(sys.argv[1])',
      path.join(root, 'assets', `github-ai-radar-${P}${language}.svg`)], { encoding: 'utf8' });
    assert.equal(xml.status, 0, xml.stderr);
  }
});

test('all owned local links resolve, both FAQs have six sections, and H5 has no network dependencies', () => {
  for (const file of files.filter(f => /\.(md|html)$/.test(f))) {
    const content = read(file);
    if (file.endsWith('.md')) assert.equal((content.match(/^## /gm) || []).length, 6);
    if (file.endsWith('.html')) {
      assert.equal((content.match(/<section id="section-/g) || []).length, 6);
      assert.ok(content.includes("connect-src 'none'"));
      assert.ok(!/<(?:script|link)\b[^>]*(?:src|href)=/i.test(content));
    }
    const links = file.endsWith('.md')
      ? [...content.matchAll(/\]\(([^)]+)\)/g)].map(m => m[1])
      : [...content.matchAll(/(?:href|src)="([^"]+)"/g)].map(m => m[1]);
    for (const link of links) {
      if (/^(https?:|data:)/.test(link)) continue;
      if (link.startsWith('#')) {
        assert.ok(content.includes(`id="${link.slice(1)}"`), `${file}: missing anchor ${link}`);
        continue;
      }
      assert.ok(fs.existsSync(path.resolve(root, path.dirname(file), link.split(/[?#]/)[0])),
        `${file}: missing ${link}`);
    }
  }
});

test('bilingual H5 actually runs selection, unknown-aware arithmetic, replay, rejection, cancellation, search and review checks', { timeout: 180000 }, async () => {
  const require = createRequire(import.meta.url);
  const puppeteer = require('puppeteer');
  const browser = await puppeteer.launch({ headless: true, pipe: true,
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe' });
  try {
    for (const language of ['', '.en']) {
      console.log(`H5 checking ${language || 'zh'}: opening`);
      const page = await browser.newPage();
      page.setDefaultTimeout(15000);
      page.setDefaultNavigationTimeout(15000);
      const errors = [], network = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('request', request => { if (/^https?:/.test(request.url())) network.push(request.url()); });
      await page.setViewport({ width: 1440, height: 1000 });
      await page.goto(pathToFileURL(path.join(radar, 'deep-dives', `${P}${language}.html`)).href + '?scoutTheme=light');
      console.log(`H5 checking ${language || 'zh'}: selection and arithmetic`);
      assert.equal(await page.$eval('html', node => node.dataset.theme), 'light');
      assert.equal(await page.$eval('#recommendation', node => node.dataset.path), 'agui');
      await page.select('#heterogeneous', 'no');
      assert.equal(await page.$eval('#recommendation', node => node.dataset.path), 'sdk');
      await page.select('#managed', 'yes');
      assert.equal(await page.$eval('#recommendation', node => node.dataset.path), 'foundry');
      await page.select('#custom', 'no');
      assert.equal(await page.$eval('#recommendation', node => node.dataset.path), 'studio');
      assert.equal(await page.$eval('#tco-output', node => node.dataset.prequote), '650');
      assert.equal(await page.$eval('#tco-output', node => node.dataset.net), 'null');
      await page.$eval('#quote', node => { node.value = '300'; node.dispatchEvent(new Event('input')); });
      await page.$eval('#inference', node => { node.value = '100'; node.dispatchEvent(new Event('input')); });
      assert.equal(await page.$eval('#tco-output', node => node.dataset.net), '250');
      await page.$eval('#ops', node => { node.value = '-1'; node.dispatchEvent(new Event('input')); });
      assert.equal(await page.$eval('#tco-output', node => node.dataset.prequote), 'invalid');
      await page.$eval('#ops', node => { node.value = '18'; node.dispatchEvent(new Event('input')); });
      console.log(`H5 checking ${language || 'zh'}: event gates`);
      for (let i = 0; i < 6; i++) await page.click('#next-event');
      await page.select('#demo-role', 'buyer');
      await page.click('#approve-event');
      assert.match(await page.$eval('#gate-status', node => node.textContent), /FORBIDDEN_SCOPE/);
      assert.equal(await page.$eval('#gate-status', node => node.dataset.writes), '0');
      await page.select('#demo-role', 'finance');
      await page.click('#approve-event');
      await page.click('#replay-approval');
      assert.equal(await page.$eval('#gate-status', node => node.dataset.writes), '1');
      await page.click('#reset-events');
      for (let i = 0; i < 6; i++) await page.click('#next-event');
      await page.click('#reject-event');
      assert.equal(await page.$eval('#gate-status', node => node.dataset.writes), '0');
      await page.click('#reset-events');
      await page.click('#cancel-event');
      assert.equal(await page.$eval('#gate-status', node => node.dataset.writes), '0');
      await page.type('#faq-search', 'JSON Patch');
      assert.equal(await page.$$eval('.faq-item', items => items.filter(item => !item.hidden).length), 1);
      await page.click('.faq-item:not([hidden]) summary');
      assert.equal(await page.$eval('.faq-item:not([hidden])', node => node.open), true);
      await page.click('.review-check');
      assert.match(await page.$eval('#review-progress', node => node.textContent), /^1\/10/);
      const boxes = await page.$$eval('.diagram svg text', nodes => nodes.map(node => {
        const box = node.getBBox();
        return { text: node.textContent, x: box.x, y: box.y, width: box.width, height: box.height };
      }));
      for (const box of boxes) assert.ok(box.x >= 0 && box.y >= 0 &&
        box.x + box.width <= 2400 && box.y + box.height <= 1800, `SVG text outside canvas: ${box.text}`);
      for (let i = 0; i < boxes.length; i++) {
        for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i], b = boxes[j];
          const overlap = Math.min(a.x + a.width, b.x + b.width) > Math.max(a.x, b.x) + 1 &&
            Math.min(a.y + a.height, b.y + b.height) > Math.max(a.y, b.y) + 1;
          assert.ok(!overlap, `SVG labels overlap: ${a.text} / ${b.text}`);
        }
      }
      console.log(`H5 checking ${language || 'zh'}: screenshots and mobile`);
      await (await page.$('.diagram')).screenshot({ path: path.join(root, `.r2-agui-summary${language}.png`) });
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: path.join(root, `.r2-agui${language || '.zh'}-light.png`) });
      await page.click('#theme');
      assert.equal(await page.$eval('html', node => node.dataset.theme), 'dark');
      await page.setViewport({ width: 390, height: 844 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await page.screenshot({ path: path.join(root, `.r2-agui${language || '.zh'}-dark-mobile.png`) });
      assert.deepEqual(errors, []);
      assert.deepEqual(network, []);
      await page.close();
      console.log(`H5 checked ${language || 'zh'}`);
    }
  } finally {
    console.log('H5 closing owned browser');
    await browser.close();
  }
});

test('all six Mermaid diagrams parse with the locally available Mermaid parser', { timeout: 180000 }, async () => {
  const require = createRequire(import.meta.url);
  const puppeteer = require('puppeteer');
  const bundle = path.join(path.dirname(require.resolve('mermaid')), 'mermaid.min.js');
  const server = createServer((request, response) => {
    if (request.url === '/mermaid.js') {
      response.writeHead(200, { 'Content-Type': 'application/javascript' });
      fs.createReadStream(bundle).pipe(response);
    } else {
      response.writeHead(200, { 'Content-Type': 'text/html' });
      response.end('<!doctype html><html><head><script src="/mermaid.js"></script></head><body></body></html>');
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await puppeteer.launch({ headless: true, pipe: true,
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe' });
  try {
    const page = await browser.newPage();
    page.setDefaultNavigationTimeout(20000);
    await page.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: 'load' });
    await page.evaluate(() => mermaid.initialize({ startOnLoad: false, securityLevel: 'strict' }));
    console.log('Mermaid local parser loaded');
    for (const language of ['', '.en']) {
      const markdown = fs.readFileSync(path.join(radar, 'docs', `${P}${language}.md`), 'utf8');
      const diagrams = [...markdown.matchAll(/```mermaid\r?\n([\s\S]*?)\r?\n```/g)].map(match => match[1]);
      assert.equal(diagrams.length, 3);
      for (const diagram of diagrams) {
        assert.equal(await page.evaluate(async source => { await mermaid.parse(source); return true; }, diagram), true);
        console.log(`Mermaid parsed ${language || 'zh'}: ${diagram.split('\n')[0]}`);
      }
    }
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});
