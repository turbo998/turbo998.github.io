import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';

export const policy = Buffer.from('Enterprise refunds are available within 30 days.\n', 'utf8');
export const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const pin = digest(policy);
const allowedCallers = new Set(['support-reviewer']);
const validUntil = Date.parse('2026-12-21T23:59:59+08:00');
const now = Date.parse('2026-12-20T23:00:00+08:00');
const start = policy.indexOf('30 days');
const end = start + Buffer.byteLength('30 days');

export function evaluateHandoff(candidate) {
  if (!allowedCallers.has(candidate.caller)) return 'DENY_CALLER';
  if (!Number.isFinite(candidate.now) || candidate.now > validUntil) return 'DENY_EXPIRED';
  if (!Buffer.isBuffer(candidate.bytes) || digest(candidate.bytes) !== pin) return 'DENY_PIN';
  if (!Number.isInteger(candidate.start) || !Number.isInteger(candidate.end)
    || candidate.start < 0 || candidate.end <= candidate.start || candidate.end > candidate.bytes.length) {
    return 'DENY_LOCATION';
  }
  if (candidate.bytes.subarray(candidate.start, candidate.end).toString('utf8') !== candidate.quote) {
    return 'DENY_QUOTE';
  }
  return 'ALLOW_REFERENCE_HANDOFF';
}

export function runChecks() {
  const original = { caller: 'support-reviewer', now, bytes: policy, start, end, quote: '30 days' };
  const cases = [
    { name: 'Intact authorized handoff', candidate: original, expected: 'ALLOW_REFERENCE_HANDOFF' },
    { name: 'Changed policy bytes', candidate: { ...original, bytes: Buffer.from(policy.toString().replace('30', '14')) }, expected: 'DENY_PIN' },
    { name: 'Substituted quotation', candidate: { ...original, quote: '14 days' }, expected: 'DENY_QUOTE' },
    { name: 'Unauthorized caller', candidate: { ...original, caller: 'unapproved-agent' }, expected: 'DENY_CALLER' },
    { name: 'Expired policy', candidate: { ...original, now: validUntil + 1 }, expected: 'DENY_EXPIRED' },
    { name: 'Missing citation location', candidate: { ...original, end: undefined }, expected: 'DENY_LOCATION' },
    { name: 'Out-of-bounds citation', candidate: { ...original, end: policy.length + 1 }, expected: 'DENY_LOCATION' },
  ];
  return cases.map(({ name, candidate, expected }) => {
    const actual = evaluateHandoff(candidate);
    assert.equal(actual, expected, name);
    const reversed = Object.fromEntries(Object.entries(candidate).reverse());
    const perturbed = evaluateHandoff(reversed);
    assert.equal(perturbed, expected, `${name}: property-order reversal`);
    return { name, expected, actual, perturbed, passed: actual === expected, order_consistent: actual === perturbed };
  });
}

function latency() {
  const candidate = { caller: 'support-reviewer', now, bytes: policy, start, end, quote: '30 days' };
  const rows = [];
  const median = values => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
  for (const items of [10, 100, 1000]) {
    const read = [];
    const verified = [];
    for (let warmup = 0; warmup < 10; warmup += 1) evaluateHandoff(candidate);
    for (let repeat = 0; repeat < 31; repeat += 1) {
      let t = performance.now();
      for (let i = 0; i < items; i += 1) assert.equal(policy.subarray(start, end).toString('utf8'), '30 days');
      read.push(performance.now() - t);
      t = performance.now();
      for (let i = 0; i < items; i += 1) assert.equal(evaluateHandoff(candidate), 'ALLOW_REFERENCE_HANDOFF');
      verified.push(performance.now() - t);
    }
    rows.push({ items, read_only_median_ms: median(read), verified_median_ms: median(verified) });
  }
  return {
    scope: 'In-memory reference-control overhead only. Neither path is Knolo, a model, cloud retrieval, or an end-to-end business workflow.',
    repetitions: 31,
    warmup_checks: 10,
    statistic: 'median',
    payload_bytes: policy.length,
    runtime: process.version,
    platform: `${process.platform}-${process.arch}`,
    rows,
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const output = process.argv[2];
  assert.ok(output, 'Pass a sealed output JSON path');
  const report = {
    provenance: 'measured reference-control outcomes and timings; synthetic input fixture',
    independently_reproduced: true,
    product_independently_reproduced: false,
    captured_at: new Date().toISOString(),
    input: { policy: policy.toString(), sha256: pin, valid_until: new Date(validUntil).toISOString(), quote: '30 days', start, end },
    scenarios: runChecks(),
    latency: latency(),
    model_calls: null,
    model_accuracy: null,
    model_confidence: null,
  };
  writeFileSync(output, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
  console.log(`Sealed ${report.scenarios.length} reference cases and ${report.latency.rows.length} load tiers.`);
}
