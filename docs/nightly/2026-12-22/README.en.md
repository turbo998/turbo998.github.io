# Curated enterprise AI night research · 2026-12-22

[中文](README.md) · [Three-minute H5 briefing](../../../nightly-2026-12-22.en.html) · [GitHub AI workbench](../../../workshops/github-trending-radar/nightly/2026-12-22/workbench.en.html)

This collection focuses on enterprise scenarios, integration architecture and selection. It contains explicitly checked public assets with independent static-display checks, not product certification inferred from producer tests, historical acceptance or a partial demonstration.

## Reading the evidence

- The [public package ledger](integrated-packages.json) separates source revisions, output hashes, publisher acceptance and remote publication. Private-origin material is limited to sanitized exports; private repository names, commits, paths, operational manifests and source code are not distributed.
- The [official icon audit](official-icon-verification.json) records byte comparisons for eight Microsoft icons against first-party distributions. Microsoft retains the rights and usage terms.
- GitHub daily badges are upstream reports. Unknown exact24h growth stays `null`. New-repository observations use actual intervals; negative values are not changed into zero or positive growth.
- TCO, workloads and reference controls can be `synthetic`; capabilities can be `anonymized_reported`. Layout, formula and coordinate checks do not constitute model, cloud-service or production-system measurements.
- Source pushes, site pushes and actual Pages deployment are separate gates. A local SHA is not an online receipt.

## Publication and archive boundaries

Full webpage captures and process receipts remain local. Publication uses the verified factual/artifact tree rather than pushing unpublished process history. Final publication must fast-forward the authorized remote main branches, without force-pushing or overwriting occupied/dirty local worktrees.

The personal site can host approved public exports. The central research repository retains original Radar studies and a cross-domain catalog. Site-only content, including this shift's Voice package, is linked rather than copied to another destination. Domain repositories retain their own publication and licensing boundaries.

## Maintenance

```powershell
node scripts\build-enterprise-radar.cjs 2026-12-22
node scripts\build-current-research.cjs 2026-12-22
node --test tests\enterprise-radar.cjs tests\current-research.cjs tests\homepage-packet.cjs tests\security-public-export.cjs
```

Homepage edits only replace existing nightly markers; tests compare everything outside them. Unrelated historical repository checks and this collection's acceptance have different scopes. Partial success is not a full-site green result.
