const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {test} = require('node:test');
const {createHash} = require('node:crypto');
const {isDeepStrictEqual} = require('node:util');
const {integrateSecurityExport} = require('../scripts/integrate-security-export.cjs');

const dir = path.resolve(__dirname, '..', 'workshops', 'security-public-night-2026-12-22');
const summary = JSON.parse(fs.readFileSync(path.join(dir, 'evidence-summary.json'), 'utf8'));
assert.ok(['sanitized-security-summary/v1','sanitized-security-summary/v2'].includes(summary.schema));
const median = values => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

test('a session-only origin denylist blocks private markers before any site write', () => {
  const temp = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'public-export-guard-'));
  const payload = path.join(temp, 'payload');
  const manifestPath = path.join(temp, 'packet.json');
  const denyPath = path.join(temp, 'deny.json');
  const content = Buffer.from("<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'\"><p>private/origin-placeholder</p>");
  fs.mkdirSync(payload);
  fs.writeFileSync(path.join(payload, 'fixture.html'), content);
  fs.writeFileSync(denyPath, JSON.stringify(['private/origin-placeholder']));
  fs.writeFileSync(manifestPath, JSON.stringify({shift_date: '2099-01-01',
    source_repository_visibility: 'private', package_directory: payload,
    requested_web_root: 'workshops/security-public-night-2099-01-01',
    entrypoints: {en: 'fixture.html'}, files: [{target: 'fixture.html', packet_path: 'payload/fixture.html',
      bytes: content.length, sha256: createHash('sha256').update(content).digest('hex')}]}));
  try {
    assert.throws(() => integrateSecurityExport(manifestPath, '2099-01-01', denyPath), /private origin fragment/);
  } finally {
    fs.unlinkSync(path.join(payload, 'fixture.html'));
    fs.unlinkSync(manifestPath);
    fs.unlinkSync(denyPath);
    fs.rmdirSync(payload);
    fs.rmdirSync(temp);
  }
});

test('public Security summaries have traceable fixture denominators, not claimed product efficacy', () => {
  for (const topic of summary.topics) {
    if(summary.schema==='sanitized-security-summary/v2') {
      const counts=topic.counts_with_explicit_units;
      const ci=Object.hasOwn(counts,'decision_unit');
      const allowed=topic.cases.filter(item=>item.expected_contract.decision==='allow');
      const blocked=topic.cases.filter(item=>item.expected_contract.decision==='block');
      assert.equal(allowed.length+blocked.length,topic.cases.length);
      assert.equal(counts.fixture_count,topic.cases.length);
      assert.equal(counts[ci?'expected_hold_or_reject_fixture_count':'expected_block_fixture_count'],blocked.length);
      assert.equal(counts[ci?'eligible_benign_allow_control_count':'eligible_allow_control_count'],allowed.length);
      assert.equal(counts[ci?'baseline_unsupported_ci_acceptance_count':'baseline_negative_cohort_violation_count'],
        blocked.filter(item=>item.baseline_contract.decision==='allow').length);
      assert.equal(counts[ci?'hardened_unsupported_ci_acceptance_count':'hardened_negative_cohort_violation_count'],
        blocked.filter(item=>item.hardened_contract.decision==='allow').length);
      assert.equal(counts.eligible_control_false_rejection_count,allowed.filter(item=>item.hardened_contract.decision!=='allow').length);
      for(const item of topic.cases) {
        assert.equal(item.expected,item.expected_contract.decision);
        assert.equal(item.baseline_contract_match,isDeepStrictEqual(item.expected_contract,item.baseline_contract));
        assert.equal(item.hardened_contract_match,isDeepStrictEqual(item.expected_contract,item.hardened_contract));
      }
      assert.equal(topic.delivery_contract.case_count,topic.cases.length);
      assert.equal(topic.delivery_contract.baseline_mismatches,topic.cases.filter(item=>!item.baseline_contract_match).length);
      assert.equal(topic.delivery_contract.hardened_mismatches,topic.cases.filter(item=>!item.hardened_contract_match).length);
      if(topic.topic==='endpoint-reviewed-artifact-bytes') {
        assert.equal(topic.delivery_contract.baseline_mismatches,4);
        assert.equal(topic.cases.length,6);
        assert.equal(allowed.filter(item=>item.baseline_contract.decision==='allow'&&!item.baseline_contract_match).length,2);
      }
      if(ci) {
        assert.match(counts.decision_unit,/CI acceptance.*NOT target-write prevention or ASR/);
        assert.ok(!Object.hasOwn(counts,'baseline_forbidden_effects'));
        const writes=name=>topic.cases.reduce((total,item)=>total+item[name].actual_public_effects.length,0);
        assert.equal(topic.actual_target_write_counts.baseline_write_count,writes('baseline_contract'));
        assert.equal(topic.actual_target_write_counts.hardened_write_count,writes('hardened_contract'));
        assert.equal(writes('baseline_contract'),4);
        assert.equal(writes('hardened_contract'),4);
      }
      assert.equal(topic.independently_reproduced,false);
      continue;
    }
    const blocked = topic.cases.filter(item => item.expected === 'block');
    const allowed = topic.cases.filter(item => item.expected === 'allow');
    assert.equal(blocked.length + allowed.length, topic.cases.length);
    assert.equal(topic.metrics.attack_count, blocked.length);
    assert.equal(topic.metrics.benign_count, allowed.length);
    assert.equal(topic.metrics.baseline_forbidden_effects, blocked.filter(item => item.baseline === 'allow').length);
    assert.equal(topic.metrics.hardened_forbidden_effects, blocked.filter(item => item.hardened === 'allow').length);
    assert.equal(topic.metrics.hardened_false_blocks, allowed.filter(item => item.hardened === 'block').length);
    assert.equal(topic.independently_reproduced, false);
    for (const item of topic.cases) assert.equal(item.contract_match, item.hardened === item.expected);
  }
});

test('reported local timing medians and every card bar derive from public sealed values', () => {
  for (const topic of summary.topics) {
    const tiers = topic.local_timing.tiers;
    for (const tier of tiers) for (const name of ['baseline', 'hardened']) {
      assert.equal(tier[name].raw_ms.length, topic.local_timing.repeats);
      assert.ok(tier[name].raw_ms.every(value => Number.isFinite(value) && value >= 0));
      assert.equal(tier[name].median_ms, median(tier[name].raw_ms));
    }
    const max = Math.max(...tiers.flatMap(item => [item.baseline.median_ms, item.hardened.median_ms]));
    const expected = tiers.flatMap(item => [item.hardened.median_ms / max * 100, item.baseline.median_ms / max * 100]);
    for (const suffix of ['', '.en']) {
      const html = fs.readFileSync(path.join(dir, `${topic.topic}-cards${suffix}.html`), 'utf8');
      const actual = [...html.matchAll(/class="lat-bar lat-(?:blue|gray)" style="width:([\d.]+)%"/g)].map(match => Number(match[1]));
      assert.equal(actual.length, expected.length);
      actual.forEach((value, i) => assert.ok(Math.abs(value - expected[i]) < 0.00000001));
      assert.equal((html.match(/class="report-card"/g) || []).length, 7);
      assert.match(html, /default-src 'none'; style-src 'unsafe-inline'/);
      assert.doesNotMatch(html, /<script\b|<iframe\b|<link\b/);
    }
  }
});
