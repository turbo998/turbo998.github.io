# Enterprise AI application, architecture and selection research · 2026-12-22

[中文](README.md) · [H5 workbench](workbench.en.html) · [Leaderboard SVG](summary.en.svg) · [Sealed data](report.json)

This shift selects enterprise-application candidates from three GitHub daily Trending pages. Outputs include a Top 15, a separate #V1–#V8 daily-badge leaderboard, new-repository discovery and priority architect actions. The selected pool is not an exhaustive global ranking or a quality certification.

- **Daily badges are upstream reported data**, not exact rolling 24-hour growth. Deltas and rates remain `null` without aligned baselines.
- **Total stars / exact repository age** is a discovery proxy, not a recent growth slope. A separate [observed-window velocity](observed-velocity.json) ([SVG](observed-velocity.en.svg)) uses two REST totals and each row's actual interval, without 24h extrapolation. Public visibility does not establish trust.
- First-party release changes have separately read notes and provenance. Maintenance patches are not invented performance breakthroughs.
- The [initial observation window](observed-velocity-initial.json) remains immutable. Later totals can decline; negative values remain negative without inferring a cause or replacing them with zero/positive growth.
- Each independent topic has bilingual six-part FAQs, three Mermaid diagrams, a high-resolution architecture SVG, open-source/managed-service comparisons, explicitly `synthetic` TCO and seven 4:5 visual cards.
- Products and models were not executed. Local script timing is not substituted for product latency. No real cloud quote or measured ROI is supplied; `product_independently_reproduced=false`.

## Topics

[Round index](round-index.json) · [Round 1: NOCA](r1-noca.en.html) · [Markdown / Mermaid](r1-noca.faq.en.md) · [7-Card](r1-noca.cards.en.html)

## Rebuild and check

From the repository root:

```powershell
node scripts\build-enterprise-radar.cjs 2026-12-22
node --test tests\enterprise-radar.cjs tests\nightly-radar.cjs tests\gateway-study.cjs tests\skills-study.cjs tests\anarlog-study.cjs
```

`editorial.json` contains selection rationale and evidence pointers; topic JSON files contain original analysis and teaching assumptions. The generator does not install or run the studied products. Public evidence contains `.rows.json` factual snapshots, source links and original-response digests, not full third-party pages. Raw captures stay in a local research directory outside the repository; set `RADAR_PRIVATE_EVIDENCE_DIR` explicitly for future collection. Git attributes prevent newline normalization from breaking factual-snapshot hashes.

Vendor-capability claims link to first-party sources. Diagram boxes are component labels, not invented product icons. Upstream code, screenshots, logos and model benchmark datasets are not redistributed. Enterprises must separately review project, model and target-application licenses.

The closing capture re-observes the original selected cohort rather than inventing a replacement complete ranking. Its missing badges remain `null`; the initial daily-badge board is not silently mixed with later values. The observed-window board uses the final timestamped REST totals without daily extrapolation.

Sanitized private-source exports use `scripts\integrate-security-export.cjs` with an explicit authorized profile and session-only origin denylist. `--check-only` verifies declared public bytes, CSP, paths and links without staging. It neither reads private source nor clears the producer's exact-source or independent acceptance gates. Card checks distinguish 4:5 desktop exports from readable, unclipped mobile reflow.
