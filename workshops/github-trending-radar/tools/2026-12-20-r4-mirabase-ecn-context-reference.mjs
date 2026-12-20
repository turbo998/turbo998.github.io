import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";

export const digest = value => createHash("sha256").update(value, "utf8").digest("hex");

export const defaults = Object.freeze({
  changes: 300, savedMinutes: 18, hourlyRate: 75, amortizationMonths: 12, remainingQuote: null,
});
export const assumptions = Object.freeze({
  mirabase: { operationsHours: 32, infrastructure: 450, setupHours: 160 },
  nextcloud: { operationsHours: 24, infrastructure: 350, setupHours: 140 },
  sharepoint: { operationsHours: 10, infrastructure: 150, setupHours: 100 },
});

export function economics(input = {}) {
  const v = { ...defaults, ...input };
  for (const key of ["changes", "savedMinutes", "hourlyRate", "amortizationMonths"]) {
    if (!Number.isFinite(v[key]) || v[key] < 0 || (key === "amortizationMonths" && v[key] === 0))
      throw new RangeError(`invalid ${key}`);
  }
  if (v.remainingQuote !== null && (!Number.isFinite(v.remainingQuote) || v.remainingQuote < 0))
    throw new RangeError("invalid remainingQuote");
  const benefit = v.changes * v.savedMinutes / 60 * v.hourlyRate;
  const unitBenefit = v.savedMinutes / 60 * v.hourlyRate;
  const candidates = Object.fromEntries(Object.entries(assumptions).map(([key, a]) => {
    const base = a.operationsHours * v.hourlyRate + a.infrastructure
      + a.setupHours * v.hourlyRate / v.amortizationMonths;
    return [key, {
      base, preQuoteMargin: benefit - base,
      afterQuoteMargin: v.remainingQuote === null ? null : benefit - base - v.remainingQuote,
      preQuoteBreakEvenChanges: unitBenefit === 0 ? null : Math.ceil(base / unitBenefit),
    }];
  }));
  return { classification: "synthetic", benefit, candidates };
}

export function fixture() {
  const quote = "Released torque limit is 18 N·m.";
  return {
    principal: { space: "synthetic-project-p7", capabilities: ["context:read"], revoked: false },
    release: { space: "synthetic-project-p7", revision: "ECN-42-R2", versions: { "spec-7": "v2" } },
    sources: {
      "spec-7": { space: "synthetic-project-p7", latest: "v2", current: "v2", deleted: false, text: quote },
    },
    pack: {
      space: "synthetic-project-p7", revision: "ECN-42-R2",
      citations: [{ entry: "spec-7", version: "v2", quote, quoteHash: digest(quote) }],
      memories: [{
        entry: "spec-7", version: "v2", quote, stale: false,
        attribute: "part-7.torque", value: "18 N·m",
      }],
    },
  };
}

// Application policy example, not a Mirabase SDK implementation or a production authorization service.
export function verifyPack({ principal, release, sources, pack }) {
  const reject = reason => ({ accepted: false, reason });
  if (principal.revoked || !principal.capabilities.includes("context:read"))
    return reject("principal_denied");
  if (principal.space !== release.space || pack.space !== release.space)
    return reject("space_denied");
  if (pack.revision !== release.revision) return reject("release_changed");
  if (!pack.citations.length) return reject("missing_evidence");
  for (const [entry, version] of Object.entries(release.versions)) {
    const source = sources[entry];
    if (!source || source.deleted) return reject("source_deleted");
    if (source.space !== release.space) return reject("space_denied");
    if (source.latest !== version) return reject("release_version_mismatch");
    if (source.current !== source.latest) return reject("index_pending");
    if (!pack.citations.some(c => c.entry === entry && c.version === version))
      return reject("missing_release_source");
  }
  for (const citation of pack.citations) {
    const source = sources[citation.entry];
    if (!source || source.deleted) return reject("source_deleted");
    if (source.space !== release.space) return reject("space_denied");
    if (release.versions[citation.entry] !== citation.version) return reject("citation_version_mismatch");
    if (!citation.quote || !source.text.includes(citation.quote)
      || digest(citation.quote) !== citation.quoteHash) return reject("quote_mismatch");
  }
  const values = new Map();
  for (const memory of pack.memories) {
    const source = sources[memory.entry];
    if (memory.stale || !source || source.deleted
      || memory.version !== release.versions[memory.entry]) return reject("stale_memory");
    if (!memory.quote || !source.text.includes(memory.quote)
      || !pack.citations.some(c => c.entry === memory.entry && c.version === memory.version
        && c.quote === memory.quote)) return reject("unsupported_memory");
    if (values.has(memory.attribute) && values.get(memory.attribute) !== memory.value)
      return reject("conflicting_sources");
    values.set(memory.attribute, memory.value);
  }
  return { accepted: true, reason: "version_bound_evidence", revision: release.revision };
}

export const scenarioMutations = {
  ready: () => {},
  index_pending: x => { x.sources["spec-7"].current = "v1"; },
  release_changed: x => { x.release.revision = "ECN-42-R3"; },
  stale_memory: x => { x.pack.memories[0].stale = true; },
  access_revoked: x => { x.principal.revoked = true; },
  wrong_space: x => { x.principal.space = "synthetic-project-p8"; },
  wrong_version: x => { x.pack.citations[0].version = "v1"; },
  forged_quote: x => { x.pack.citations[0].quote = "Released torque limit is 99 N·m."; },
  source_deleted: x => { x.sources["spec-7"].deleted = true; },
  conflict: x => {
    const quote = "Released torque limit is 20 N·m.";
    x.sources["copy-7"] = { space: x.release.space, latest: "v2", current: "v2", deleted: false, text: quote };
    x.release.versions["copy-7"] = "v2";
    x.pack.citations.push({ entry: "copy-7", version: "v2", quote, quoteHash: digest(quote) });
    x.pack.memories.push({ entry: "copy-7", version: "v2", quote, stale: false,
      attribute: "part-7.torque", value: "20 N·m" });
  },
};

export function runScenarios() {
  return Object.entries(scenarioMutations).map(([name, mutate]) => {
    const x = fixture();
    mutate(x);
    return { name, ...verifyPack(x) };
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  console.log(JSON.stringify({
    classification: "measured_local_reference",
    limitation: "Deterministic in-memory policy demonstration; no Mirabase SDK, model, cloud, or real ECN used.",
    scenarios: runScenarios(), syntheticEconomics: economics(),
  }, null, 2));
