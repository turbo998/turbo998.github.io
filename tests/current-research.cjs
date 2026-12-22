const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {test} = require('node:test');
const {acceptedPackages} = require('../scripts/build-current-research.cjs');

const root = path.resolve(__dirname, '..');
const shift = '2026-12-22';
const baseline = process.env.NIGHTLY_BASELINE_SHA || '3897a54591471fac123f67f9dd12d324fce68e7f';
const strip = html => html.replace(/<!-- nightly-homepage:start -->[\s\S]*?<!-- nightly-homepage:end -->/g, '')
  .replace(/<!-- nightly-homepage-cta:start -->[\s\S]*?<!-- nightly-homepage-cta:end -->/g, '').replace(/\r\n/g, '\n');

test('homepage integration preserves all content outside its owned nightly markers', () => {
  const tracks = ['benchmarks', 'infra', 'data-infra', 'security', 'commerce', 'voice'];
  const files = ['index.html', 'zh.html', 'studio/index.html', 'studio/zh-index.html',
    ...tracks.flatMap(track => [`studio/${track}.html`, `studio/zh-${track}.html`])];
  for (const file of files) {
    const before = execFileSync('git', ['-C', root, 'show', `${baseline}:${file}`], {encoding:'utf8', maxBuffer:4*1024*1024});
    const after = fs.readFileSync(path.join(root, file), 'utf8');
    assert.equal(strip(after), strip(before), `${file}: unrelated portal content changed`);
    assert.equal((after.match(/id="nightly-research"/g) || []).length, 1);
    assert.ok(after.includes(`nightly-${shift}`));
  }
});

test('current collection lists only explicitly accepted public packages with closed local links', () => {
  const packages = acceptedPackages(shift);
  assert.ok(packages.length > 0);
  assert.ok(packages.every(item => item.publisher_acceptance.status === 'accepted'));
  for (const suffix of ['', '.en']) {
    const file = path.join(root, `nightly-${shift}${suffix}.html`);
    const html = fs.readFileSync(file, 'utf8');
    assert.equal((html.match(/<h1>/g) || []).length, 1);
    assert.match(html, /default-src 'none'/);
    assert.doesNotMatch(html, /<iframe\b|<form\b|<link\b|<script[^>]+src=/i);
    for (const item of packages) {
      assert.ok(html.includes(`data-domain="${item.domain}"`));
      if (item.source_commit) assert.ok(html.includes(item.source_commit), `${item.domain}: collection refers to a stale source revision`);
    }
    for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
      if (/^(?:https?:|#)/.test(href)) continue;
      assert.ok(fs.existsSync(path.resolve(root, href.split(/[?#]/)[0])), `Unresolved collection link: ${href}`);
    }
  }
});
