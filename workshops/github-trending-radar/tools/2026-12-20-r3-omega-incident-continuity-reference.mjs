import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, openSync, writeSync, fsyncSync, closeSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const assumptions = Object.freeze({
  incidents: 240, savedMinutes: 8, hourly: 60, selfOps: 28, managedOps: 8,
  selfInfra: 180, managedShared: 120, selfBuild: 120, managedBuild: 60,
  months: 12, quote: null
});

export function economics(values = {}) {
  const v = { ...assumptions, ...values };
  for (const [key, value] of Object.entries(v)) {
    if (key === "quote" && value === null) continue;
    if (!Number.isFinite(value) || value < 0 || (key === "months" && value === 0))
      throw new RangeError(`Invalid nonnegative assumption: ${key}`);
  }
  const benefit = v.incidents * v.savedMinutes / 60 * v.hourly;
  const selfBase = v.selfOps * v.hourly + v.selfInfra + v.selfBuild * v.hourly / v.months;
  const managedBase = v.managedOps * v.hourly + v.managedShared + v.managedBuild * v.hourly / v.months;
  const unitBenefit = v.savedMinutes / 60 * v.hourly;
  return {
    classification: "synthetic", benefit, selfBase, managedBase,
    selfPreQuoteMargin: benefit - selfBase, managedQuoteHeadroom: benefit - managedBase,
    managedAfterQuoteMargin: v.quote === null ? null : benefit - managedBase - v.quote,
    selfBreakEvenIncidents: unitBenefit === 0 ? null : Math.ceil(selfBase / unitBenefit),
    managedPreQuoteBreakEvenIncidents: unitBenefit === 0 ? null : Math.ceil(managedBase / unitBenefit)
  };
}

export const fixture = Object.freeze({
  tenant: "synthetic-ops-a", caseId: "INC-SYN-42", revision: 1,
  evidenceHash: createHash("sha256").update("synthetic metrics + deployment timeline; no root-cause inference").digest("hex")
});
export const principal = Object.freeze({ tenant: fixture.tenant, scopes: ["incident.read", "ticket.annotate"] });

export function authorize(actor, work, scope) {
  if (!actor || actor.tenant !== work.tenant || !actor.scopes?.includes(scope))
    throw new Error("denied: trusted fixture principal, tenant and scope must match");
}
export const digest = (value) => createHash("sha256").update(JSON.stringify(value)).digest("hex");

function writeAtomic(file, value) {
  const staged = `${file}.pending`;
  const fd = openSync(staged, "w");
  try { writeSync(fd, JSON.stringify(value)); fsyncSync(fd); } finally { closeSync(fd); }
  renameSync(staged, file);
}
const read = (file, fallback) => existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : fallback;

export function annotate(root, work, actor = principal) {
  authorize(actor, work, "ticket.annotate");
  mkdirSync(root, { recursive: true });
  const file = join(root, "synthetic-ticket.json");
  const ledger = read(file, {});
  const key = `${work.tenant}/${work.caseId}/${work.revision}`;
  const payloadHash = digest(work);
  if (ledger[key] && ledger[key].payloadHash !== payloadHash) throw new Error("idempotency conflict");
  if (!ledger[key]) {
    ledger[key] = { payloadHash, receipt: `synthetic-note-${Object.keys(ledger).length + 1}` };
    writeAtomic(file, ledger);
  }
  return { key, ...ledger[key], totalNotes: Object.keys(ledger).length };
}

export function runReference(root, { work = fixture, actor = principal, reconcile = false, crashHook } = {}) {
  authorize(actor, work, "incident.read");
  authorize(actor, work, "ticket.annotate");
  mkdirSync(root, { recursive: true });
  const checkpointPath = join(root, "checkpoint.json");
  let cp = read(checkpointPath, null);
  if (cp && cp.workHash !== digest(work)) throw new Error("checkpoint identity or evidence mismatch");
  if (!cp) {
    cp = { version: 1, workHash: digest(work), collected: true, journal: "new", receipt: null };
    writeAtomic(checkpointPath, cp);
  }
  if (cp.journal === "succeeded") return { status: "replayed", receipt: cp.receipt, notes: 1 };
  if (cp.journal === "started") {
    if (!reconcile) return { status: "needs_reconciliation", receipt: null, notes: null };
    const ledger = read(join(root, "synthetic-ticket.json"), {});
    const record = ledger[`${work.tenant}/${work.caseId}/${work.revision}`];
    if (!record) return { status: "needs_human", receipt: null, notes: null };
    if (record.payloadHash !== digest(work)) throw new Error("receipt identity or evidence mismatch");
    cp = { ...cp, journal: "succeeded", receipt: record.receipt };
    writeAtomic(checkpointPath, cp);
    return { status: "reconciled", receipt: record.receipt, notes: Object.keys(ledger).length };
  }
  cp.journal = "started";
  writeAtomic(checkpointPath, cp);
  const result = annotate(root, work, actor);
  if (crashHook) { crashHook(); return { status: "interrupted_fixture" }; }
  cp = { ...cp, journal: "succeeded", receipt: result.receipt };
  writeAtomic(checkpointPath, cp);
  return { status: "succeeded", receipt: result.receipt, notes: result.totalNotes };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === "--child") {
    runReference(process.argv[3], { crashHook: () => {
      process.stdout.write("READY_CRASH\n");
      setInterval(() => {}, 1000);
    } });
  } else console.log(JSON.stringify(economics(), null, 2));
}
