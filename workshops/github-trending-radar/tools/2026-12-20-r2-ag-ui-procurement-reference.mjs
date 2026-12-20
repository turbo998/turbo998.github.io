import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { performance } from 'node:perf_hooks';
import { pathToFileURL } from 'node:url';

// Deliberately scoped reference: no AG-UI SDK, model, identity provider or ERP.
const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const fixtureNow = Date.parse('2026-12-20T23:59:00+08:00');
const contexts = Object.freeze({
  buyer: { tenant: 'tenant-a', subject: 'buyer-a', scopes: ['purchase:propose'] },
  finance: { tenant: 'tenant-a', subject: 'finance-a', scopes: ['purchase:propose', 'purchase:approve'] },
  other: { tenant: 'tenant-b', subject: 'finance-b', scopes: ['purchase:propose', 'purchase:approve'] },
});

export function createStore() {
  return { threads: new Map(), receipts: new Map(), erpWrites: [], clock: () => fixtureNow };
}

function fail(code) {
  throw Object.assign(new Error(code), { code });
}

function requireContext(context, scope) {
  if (!context) fail('UNAUTHENTICATED');
  if (!context.scopes.includes(scope)) fail('FORBIDDEN_SCOPE');
}

export function proposalHash(proposal) {
  return digest([proposal.purchaseId, proposal.currency, proposal.amount, proposal.version]);
}

export function propose(store, context, input) {
  requireContext(context, 'purchase:propose');
  if (!/^[a-z0-9-]{1,64}$/.test(input.threadId ?? '') ||
      !/^[a-z0-9-]{1,64}$/.test(input.runId ?? '') ||
      !/^[a-z0-9-]{1,64}$/.test(input.purchaseId ?? '') ||
      !Number.isFinite(input.amount) || input.amount <= 0 || input.currency !== 'CNY') {
    fail('INVALID_PROPOSAL');
  }
  const existing = store.threads.get(input.threadId);
  if (existing && existing.tenant !== context.tenant) fail('FORBIDDEN_TENANT');
  if (existing) fail('THREAD_EXISTS');
  const proposal = {
    purchaseId: input.purchaseId, currency: input.currency, amount: input.amount, version: 1,
  };
  const interruptId = `approval-${input.threadId}`;
  const thread = {
    tenant: context.tenant, owner: context.subject, proposal, interruptId,
    expiresAt: store.clock() + 300000, status: 'pending',
  };
  store.threads.set(input.threadId, thread);
  return [
    { type: 'RUN_STARTED', threadId: input.threadId, runId: input.runId },
    { type: 'STATE_SNAPSHOT', snapshot: {
      purchaseId: proposal.purchaseId, amount: proposal.amount, currency: proposal.currency,
      version: proposal.version, proposalHash: proposalHash(proposal), status: 'pending',
    } },
    { type: 'TEXT_MESSAGE_START', messageId: 'explanation', role: 'assistant' },
    { type: 'TEXT_MESSAGE_CONTENT', messageId: 'explanation', delta: 'Synthetic purchase exception requires finance review.' },
    { type: 'TEXT_MESSAGE_END', messageId: 'explanation' },
    { type: 'RUN_FINISHED', threadId: input.threadId, runId: input.runId, outcome: {
      type: 'interrupt', interrupts: [{
        id: interruptId, reason: 'approval', message: 'Review the immutable proposal before committing.',
        expiresAt: new Date(thread.expiresAt).toISOString(),
        responseSchema: {
          type: 'object', required: ['approved', 'version', 'proposalHash'],
          properties: { approved: { type: 'boolean' }, version: { type: 'integer' }, proposalHash: { type: 'string' } },
          additionalProperties: false,
        },
      }],
    } },
  ];
}

export function resume(store, context, input) {
  if (!context) fail('UNAUTHENTICATED');
  const thread = store.threads.get(input.threadId);
  if (!thread) fail('UNKNOWN_THREAD');
  if (thread.tenant !== context.tenant) fail('FORBIDDEN_TENANT');
  if (!/^[a-z0-9-]{1,64}$/.test(input.runId ?? '')) fail('INVALID_RUN');
  if (!Array.isArray(input.resume) || input.resume.length !== 1) fail('COVER_ALL_INTERRUPTS');
  const answer = input.resume[0];
  if (answer.interruptId !== thread.interruptId) fail('UNKNOWN_INTERRUPT');
  if (!['resolved', 'cancelled'].includes(answer.status)) fail('INVALID_RESUME_STATUS');
  if (answer.status === 'cancelled') {
    if (answer.payload !== undefined) fail('INVALID_PAYLOAD');
    if (context.subject !== thread.owner && !context.scopes.includes('purchase:approve')) fail('FORBIDDEN_SCOPE');
  } else {
    requireContext(context, 'purchase:approve');
    const p = answer.payload;
    if (!p || typeof p.approved !== 'boolean' || !Number.isInteger(p.version) ||
        typeof p.proposalHash !== 'string' ||
        Object.keys(p).sort().join(',') !== 'approved,proposalHash,version') fail('INVALID_PAYLOAD');
  }
  const key = `${context.tenant}:${input.threadId}:${thread.interruptId}`;
  const fingerprint = digest([answer.status, answer.status === 'resolved'
    ? [answer.payload.approved, answer.payload.version, answer.payload.proposalHash] : null]);
  const cached = store.receipts.get(key);
  if (cached) {
    if (cached.fingerprint !== fingerprint) fail('IDEMPOTENCY_CONFLICT');
    return resultEvents(input, cached.result, true);
  }
  if (!Number.isFinite(store.clock()) || store.clock() >= thread.expiresAt) fail('EXPIRED_APPROVAL');
  if (answer.status === 'resolved' &&
      (answer.payload.version !== thread.proposal.version ||
       answer.payload.proposalHash !== proposalHash(thread.proposal))) fail('STALE_PROPOSAL');
  const status = answer.status === 'cancelled' ? 'cancelled'
    : answer.payload.approved ? 'committed' : 'rejected';
  const result = { status, receiptId: status === 'committed' ? `receipt-${input.threadId}` : null };
  // Synchronous in-memory transition only; production needs a durable transaction/outbox.
  if (status === 'committed') store.erpWrites.push({
    tenant: context.tenant, idempotencyKey: key, ...thread.proposal, approvedBy: context.subject,
  });
  thread.status = status;
  store.receipts.set(key, { fingerprint, result });
  return resultEvents(input, result, false);
}

function resultEvents(input, result, replayed) {
  return [
    { type: 'RUN_STARTED', threadId: input.threadId, runId: input.runId },
    { type: 'STATE_DELTA', delta: [{ op: 'replace', path: '/status', value: result.status }] },
    { type: 'RUN_FINISHED', threadId: input.threadId, runId: input.runId,
      outcome: { type: 'success' }, result: { ...result, replayed } },
  ];
}

export function applyProjection(state, patches) {
  const candidate = structuredClone(state);
  for (const patch of patches) {
    if (patch.op !== 'replace' || !['/amount', '/status'].includes(patch.path)) fail('PATCH_REQUIRES_SNAPSHOT');
    if (patch.path === '/amount' && (!Number.isFinite(patch.value) || patch.value <= 0)) fail('PATCH_REQUIRES_SNAPSHOT');
    if (patch.path === '/status' && !['pending', 'committed', 'rejected', 'cancelled'].includes(patch.value)) {
      fail('PATCH_REQUIRES_SNAPSHOT');
    }
    if (!Object.hasOwn(candidate, patch.path.slice(1))) fail('PATCH_REQUIRES_SNAPSHOT');
    candidate[patch.path.slice(1)] = patch.value;
  }
  return candidate;
}

export function encodeSse(events) {
  return ': reference keep-alive\n\n' + events.map(event => `data: ${JSON.stringify(event)}\n\n`).join('');
}

export async function readSse(response) {
  const decoder = new TextDecoder();
  const events = [];
  let buffer = '';
  function consume() {
    let end;
    while ((end = buffer.indexOf('\n\n')) >= 0) {
      const frame = buffer.slice(0, end);
      buffer = buffer.slice(end + 2);
      const data = frame.split('\n').filter(line => line.startsWith('data:'))
        .map(line => line.slice(5).replace(/^ /, '')).join('\n');
      if (data) events.push(JSON.parse(data));
    }
    if (buffer.length > 65536) fail('FRAME_TOO_LARGE');
  }
  for await (const chunk of response.body) {
    buffer += decoder.decode(chunk, { stream: true });
    consume();
  }
  buffer += decoder.decode();
  consume();
  const terminal = events.at(-1);
  const status = terminal?.type === 'RUN_ERROR' ? 'error'
    : terminal?.type === 'RUN_FINISHED' ? terminal.outcome?.type === 'interrupt' ? 'paused' : 'finished'
      : 'incomplete';
  return { events, status };
}

export function economics(input) {
  const nonnegative = ['cases', 'minutes', 'labor', 'integration', 'ops', 'infra'];
  for (const key of nonnegative) {
    if (!Number.isFinite(input[key]) || input[key] < 0) fail('INVALID_ECONOMICS');
  }
  for (const key of ['eligible', 'adoption']) {
    if (!Number.isFinite(input[key]) || input[key] < 0 || input[key] > 1) fail('INVALID_ECONOMICS');
  }
  for (const key of ['quote', 'inference']) {
    if (input[key] !== null && (!Number.isFinite(input[key]) || input[key] < 0)) fail('INVALID_ECONOMICS');
  }
  const hours = input.cases * input.eligible * input.adoption * input.minutes / 60;
  const gross = hours * input.labor;
  const prequote = gross - input.ops * input.labor - input.infra;
  const net = input.quote === null || input.inference === null ? null : prequote - input.quote - input.inference;
  return { hours, gross, prequote, net, setup: input.integration * input.labor,
    simplePaybackMonths: net !== null && net > 0 ? input.integration * input.labor / net : null };
}

export async function startReferenceServer(store = createStore()) {
  const server = createServer(async (request, response) => {
    try {
      const url = new URL(request.url, 'http://127.0.0.1');
      if (request.method !== 'POST' || url.pathname !== '/agent') {
        response.writeHead(404).end(); return;
      }
      let body = '';
      let bodyBytes = 0;
      const decoder = new TextDecoder();
      for await (const chunk of request) {
        bodyBytes += chunk.length;
        if (bodyBytes > 16384) fail('REQUEST_TOO_LARGE');
        body += decoder.decode(chunk, { stream: true });
      }
      body += decoder.decode();
      // Header values select synthetic trusted-context fixtures, NOT real authentication.
      const context = contexts[request.headers['x-reference-principal']];
      if (!context) fail('UNAUTHENTICATED');
      const input = JSON.parse(body);
      const events = input.resume !== undefined ? resume(store, context, input) : propose(store, context, input);
      response.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' });
      if (url.searchParams.get('fault') === 'truncate') {
        response.end(encodeSse(events.slice(0, -1)));
      } else if (url.searchParams.get('fault') === 'run-error') {
        response.end(encodeSse([events[0], { type: 'RUN_ERROR', message: 'Synthetic transport failure', code: 'REFERENCE_ERROR' }]));
      } else {
        response.end(encodeSse(events));
      }
    } catch (error) {
      response.writeHead(error.code === 'UNAUTHENTICATED' ? 401
        : error.code?.startsWith('FORBIDDEN') ? 403 : 400,
      { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ code: error.code ?? 'INVALID_JSON' }));
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return { store, url: `http://127.0.0.1:${server.address().port}/agent`,
    close: () => new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve())) };
}

export const fixtureInput = (threadId = 'reference-1') => ({
  threadId, runId: `run-${threadId}`, purchaseId: `po-${threadId}`, amount: 12000, currency: 'CNY',
});

export function fixtureResume(store, threadId, approved = true) {
  const thread = store.threads.get(threadId);
  return { threadId, runId: `resume-${threadId}`, resume: [{
    interruptId: thread.interruptId, status: 'resolved', payload: {
      approved, version: thread.proposal.version, proposalHash: proposalHash(thread.proposal),
    },
  }] };
}

export async function measureReference(repeats = 20, warmups = 5) {
  if (!Number.isInteger(repeats) || repeats <= 0 || !Number.isInteger(warmups) || warmups < 0) {
    fail('INVALID_MEASUREMENT_COUNTS');
  }
  const service = await startReferenceServer();
  const samples = [];
  try {
    for (let i = 0; i < repeats + warmups; i++) {
      const threadId = `measure-${i}`;
      const begin = performance.now();
      const first = await fetch(service.url, { method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-reference-principal': 'buyer' },
        body: JSON.stringify(fixtureInput(threadId)) });
      const paused = await readSse(first);
      if (paused.status !== 'paused') fail('MEASUREMENT_NOT_PAUSED');
      const second = await fetch(service.url, { method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-reference-principal': 'finance' },
        body: JSON.stringify(fixtureResume(service.store, threadId)) });
      const finished = await readSse(second);
      if (finished.status !== 'finished' || finished.events.at(-1).result.status !== 'committed') {
        fail('MEASUREMENT_NOT_COMMITTED');
      }
      if (i >= warmups) samples.push(performance.now() - begin);
    }
    const sorted = [...samples].sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);
    return {
      classification: 'measured_local_reference', repeats, warmups,
      method: 'Sequential proposal + approval pair over HTTP loopback; parse both SSE bodies; one process, ephemeral port, no artificial delay.',
      median_definition: 'Arithmetic mean of the two central samples for even N.',
      p95_definition: 'Nearest-rank: sorted[ceil(0.95*N)-1].',
      samples_pair_ms: samples,       median_pair_ms: sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2,
      p95_pair_ms: sorted[Math.ceil(0.95 * samples.length) - 1],
      writes_including_warmups: service.store.erpWrites.length,
      node_version: process.version, platform: process.platform, architecture: process.arch,
      model_calls: 0, external_business_calls: 0,
      product_latency_ms: null, product_accuracy: null, production_identity_verified: false,
    };
  } finally {
    await service.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(await measureReference(), null, 2));
}
