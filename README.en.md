# Qi Chen (@turbo998) — AI Systems Builder, Frontier AI Studio & Technical Assets (English Edition)

<!-- repository-portfolio-navigation -->
> [仓库地图 / Public repository map](repository-portfolio.html) · 公开仓库分类与维护边界 / Public repository ownership and maintenance boundaries.
<!-- /repository-portfolio-navigation -->

> 🌐 **Language / 语言版本切换**: **[🇬🇧 English Homepage (README.en.md)](README.en.md)** | **[🇨🇳 中文主页 (README.zh-CN.md)](README.zh-CN.md)** | **[📘 Azure Agent Infra Playbook (English)](workshops/azure-agent-infra/README.en.md)** | **[📘 Azure Agent Infra Playbook (中文)](workshops/azure-agent-infra/README.md)**

Bilingual technical command center ([https://turbo998.github.io/](https://turbo998.github.io/)), **7-Track Frontier AI Studio** ([https://turbo998.github.io/frontier-ai-studio.html](https://turbo998.github.io/frontier-ai-studio.html)), **Sealed 7-Card 4:5 Benchmark Decks**, and interactive cloud architecture simulators maintained by **Qi Chen (@turbo998)**:

![Frontier AI Studio & Command Center Architecture](assets/command-center-architecture.svg)

## 📌 Executive Summary — 7-Track Frontier AI Studio

The site follows **Architecture → Comparisons → Demos → Detailed resources**.
The top-right `EN / 中文` switch preserves query parameters and section links.
Studio navigation is ordered **AI Infra, Agentic Commerce, Voice, Benchmarks &
Harness, Animation, Gaming, AI Security**, with a second-level scene directory
and four learning-stage jumps in every track. Share a scene with
`frontier-ai-studio.html?lang=en#infra/module/i-pill-2`; share a learning stage
with `#infra/stage-4`. Breadcrumbs lead back to the command center, while the
security landing zone also links back to its parent security column.

The production [Studio directory](studio/index.html) now links to seven independent
bilingual topic pages. The home page is a curated personal introduction, not the
complete archive. The [archive](studio/archive.html) preserves every baseline resource.
Dark Aurora styles (deep navy, localized blue-violet/cyan accents, explicit light option) live in `assets/editorial/`; reading and dedicated surfaces
have separate, scoped navigation. No portal embeds a complete HTML application.
Legacy `frontier-ai-studio.html` track, stage and module URLs remain compatibility entries.

Run `node scripts\build-site.cjs` to rebuild the production portal from the approved
static templates and frozen route inventory. Serve with `python -m http.server 8797`;
with Puppeteer available, run `node tests\site-structure.cjs` and
`node tests\production-routes.cjs`. Set `SITE_ARTIFACT_DIR` outside the repository
for screenshots and JSON evidence. These portal tests do not claim demo acceptance:
real dedicated smoke and all-page link/layout checks are separate.
See [migration, language policy, validation and release instructions](docs/redesign/production-migration.md).

### Enterprise application radar — 2026-12-20

[Bilingual workbench](workshops/github-trending-radar/nightly/2026-12-20/workbench.en.html) ·
[Cinetic content-production FAQ](workshops/github-trending-radar/nightly/2026-12-20/cinetic-enterprise-content-selection-faq.en.md) ·
[7-Card](workshops/github-trending-radar/cards.en.html).
The 15 selected enterprise candidates and eight daily-badge risers have current-shift
snapshots; exact 24h baselines are missing. TCO and approval fixtures are synthetic,
not model or video capability measurements. Rebuild with
`node scripts\build-nightly-radar.cjs 2026-12-20`; validate with
`node tests\nightly-radar.cjs`. Earlier cards remain under
`workshops/github-trending-radar/archive/2026-11-08/`.

[Anarlog meeting-knowledge FAQ](workshops/github-trending-radar/nightly/2026-12-20/anarlog/anarlog-meeting-knowledge-selection-faq.en.md) ·
[7-Card](workshops/github-trending-radar/nightly/2026-12-20/anarlog/cards.en.html) separates
recording, AI processing and sharing authority. Startup figures are upstream-reported;
TCO is synthetic. [Two-snapshot new-repository observations](workshops/github-trending-radar/nightly/2026-12-20/observed-velocity.json)
retain exact time denominators, not daily-growth extrapolations.

| Track | Engineering Domain | Live Interactive Workbench | Sealed 7-Card 4:5 Benchmark Deck & Key Metrics |
| :--- | :--- | :--- | :--- |
| **Track 01** | **🏗️ Azure Agent Infra (Cycle #376 · 100K Sandboxes)** | [Playbook Atlas](https://turbo998.github.io/workshops/azure-agent-infra/index.html) · [AKSClaw×E2B Simulator](https://turbo998.github.io/workshops/azure-agent-infra/demo.html) · [100K Sizer & DR](https://turbo998.github.io/workshops/azure-agent-infra/selector.html) | [Agent Infra 7-Card Deck](https://turbo998.github.io/workshops/azure-agent-infra/cards.html) (384 Chapters · 377 IaC Blueprints · `108ms` P50 resume) |
| **Track 02** | **🛒 Agentic Commerce × Web IQ (Payment Rails & Grounding Selection FAQ)** | [Web IQ Live Grounding & Checkout Sandbox](https://turbo998.github.io/workshops/agentic-commerce/live-demo.en.html) · [Visual Summary SVG](https://turbo998.github.io/workshops/agentic-commerce/03-agentic-commerce-2026-11-08-visual-summary.svg) | [Agentic Commerce 7-Card Deck](https://turbo998.github.io/workshops/agentic-commerce/benchmark-cards.en.html) (`18/18` checkout · `12/12` injection block · 4,386 tests) |
| **Track 03** | **🎙️ Enterprise Voice Agent Lab (Stage 364 · Five Single-Topic Architect Selection FAQs)** | [Dual-Mode Voice Sandbox](https://turbo998.github.io/voice/index.html) · [Cascaded vs S2S FAQ](https://turbo998.github.io/voice/cascaded-vs-s2s-semantic-turn-faq.en.md) · [WebRTC vs WS vs SIP FAQ](https://turbo998.github.io/voice/webrtc-vs-websocket-vs-sip-ingress-selection-faq.en.md) · [Read-Only Speculative RAG FAQ](https://turbo998.github.io/voice/speculative-voice-rag-faq.en.md) · [Async Tool Epoch Fence FAQ](https://turbo998.github.io/voice/voice-tool-epoch-fence-faq.en.md) · [Echo & Crosstalk Lock FAQ](https://turbo998.github.io/voice/barge-in-echo-crosstalk-faq.en.md) · [48-Slide Deck](https://turbo998.github.io/voice/deck.html) · [Brain SVG](https://turbo998.github.io/voice/05-daily-breakthrough-2026-11-08.svg) · [Ingress SVG](https://turbo998.github.io/voice/06-webrtc-vs-websocket-vs-sip-2026-11-08.svg) · [RAG & Tool SVG](https://turbo998.github.io/voice/07-speculative-voice-rag-2026-11-08.svg) · [Acoustic Lock SVG](https://turbo998.github.io/voice/08-barge-in-echo-crosstalk-2026-11-08.svg) | [Voice Agent 7-Card Deck](https://turbo998.github.io/voice/benchmark-cards.html) (Stage 364 · P715–P722 · 367 dims · 731 guardrails · 740 probes) |
| **Track 04** | **📊 7-Card Benchmarks & AI Infra (Harness Frameworks & LLM Engine FAQ)** | [Benchmark Reports Column](https://turbo998.github.io/benchmarks.html) · [Mainstream Harness Frameworks Playground (DSH × Claude Code × HVE Core)](https://turbo998.github.io/workshops/harness-engineering-frameworks/index.html) · [LLM Engine & PD Disaggregation Sizer + FAQ](https://turbo998.github.io/workshops/benchmarks/llm-inference-engine-pd-sizer.en.html) · [Microsoft Discovery & CLIO Industry Harness Workbench](https://turbo998.github.io/workshops/scientific-and-industry-harness-engineering/index.html) | [Mainstream Harness Frameworks 7-Card (EN)](https://turbo998.github.io/workshops/harness-engineering-frameworks/cards.html) · [中文 Deck](https://turbo998.github.io/workshops/harness-engineering-frameworks/cards.zh.html) · [LLM Engine & PD Disagg 7-Card](https://turbo998.github.io/workshops/benchmarks/llm-inference-engine-pd-selection-cards.html) · [CLIO & Calibrated Deference 7-Card](https://turbo998.github.io/workshops/benchmarks/clio-industry-harness-cards.en.html) · [Supp 8 MI300X Large MoE BF16/MXFP4](https://turbo998.github.io/workshops/benchmarks/mi300x-large-moe-bf16-mxfp4-cards.en.html) · [Supp 7 AIPC Kev SFT & Q8_0 GGUF](https://turbo998.github.io/workshops/benchmarks/aipc-kev-sft-q8-gguf-cards.en.html) (`3,814` sources · `866` claims · `566` benchmarks) |
| **Track 05** | **🎨 Coding Animation (Stage 466 · 4 Live Demos)** | [Dunhuang Feitian · Astra Mars · SpaceX Launch · 🚲 Pelican Bicycle Arena](https://turbo998.github.io/animation/index.html) · [Pelican 3-Way Arena](https://turbo998.github.io/animation/demos/pelican-bicycle-arena/index.html) | Stage 466 (`522` curated works · `55/55` E2E green · Pelican Bicycle `HVE-Core 93.4` vs `AF 91.8` vs `FAF 90.5` + [7-Card Report](https://turbo998.github.io/animation/demos/pelican-bicycle-arena/test-report-cards.html)) |
| **Track 06** | **🎮 HVE Rapid Game Prototyping** | [Wanan 1999 Midnight Diner & Scrap Swarm](https://turbo998.github.io/game/index.html) | 60 FPS Spatial-Hash Roguelite + WebAudio Synthesizer Single-File Closures |
| **Track 07** | **🛡️ AI Security, Security AI Landing Zone & Multi-Agent Red Team** | [AI Security Visual Report Center](https://turbo998.github.io/ai-security.html) · [Sub-Column: Security AI Landing Zone](https://turbo998.github.io/security-ai-landing-zone.html) · [Binance $6B Kill-Chain Simulator](https://turbo998.github.io/workshops/ai-security/index.en.html) | [Landing Zone 7-Card](https://turbo998.github.io/workshops/ai-security/landing-zone-cards.html) · [DEFEND & SMB Toolkit 7-Card](https://turbo998.github.io/workshops/ai-security/defend-cards.html) · [6-Track Panorama 7-Card](https://turbo998.github.io/workshops/ai-security/cards.html) · [AI Security Lab 7-Card](https://turbo998.github.io/workshops/ai-security/benchmark-cards.en.html) |
| **Track 08** | **📡 Proactive Durable News & GitHub AI Trending Radar (Every Night 23:00 CST)** | [English Interactive Radar Desk](https://turbo998.github.io/github-radar.html) · [中文雷达面板](https://turbo998.github.io/zh-github-radar.html) · [Deep Research Report (EN/ZH)](workshops/github-trending-radar/README.en.md) · [2026-11-05 Daily Digest](workshops/github-trending-radar/daily/2026-11-05.en.md) | [GitHub AI Radar 7-Card Deck (EN)](https://turbo998.github.io/workshops/github-trending-radar/cards.en.html) · [中文 7-Card 报告](https://turbo998.github.io/workshops/github-trending-radar/cards.html) · [Visual Summary SVG](workshops/github-trending-radar/summary-2026-11-05.svg) (Pi-Durable × Jev HFS 6-Gate Pipeline · Top 15 AI Repos P0–P3 Verdicts) |

## Featured Playbooks & Repositories

- **[Coding Animation Column & Pelican Riding a Bicycle Showcase (Stage 466)](https://turbo998.github.io/animation/index.html)** · **[🚲 Pelican Riding a Bicycle 3-Way Arena](https://turbo998.github.io/animation/demos/pelican-bicycle-arena/index.html)** · **[HVE-Core Pelican 93.4](https://turbo998.github.io/animation/demos/pelican-bicycle-arena/demo-hve-pelican.html)** · **[Pelican 7-Card Report](https://turbo998.github.io/animation/demos/pelican-bicycle-arena/test-report-cards.html)** (`522` curated works, `4` live browser animations, Blender 4.5 LTS MCP normal/relief/GLB assets, `55/55` checks passing).
- **[AI Agent Infrastructure on Azure Playbook (English Edition)](workshops/azure-agent-infra/README.en.md)** · **[中文完整版](workshops/azure-agent-infra/README.md)** (`384` chapters, `377` production IaC blueprints, `376` deterministic simulators, `385/385` unit tests, 8 verified SVG diagrams, [English 7-Card Benchmark Report](workshops/azure-agent-infra/test-report.en.md), and [4-Page Bilingual H5 Suite](https://turbo998.github.io/workshops/azure-agent-infra/index.html)).
- **[Frontier Transformation Engineer (FTE) Profile, Career Timeline & Certifications (`AB-100` · `AI-103` · `GH-300`)](https://turbo998.github.io/about.html)** · **[Frontier Transformation Engineer 个人履历（微软 · AWS · 华讯 Cloud CoE · 思科）](https://turbo998.github.io/zh-about.html)**.
- **[What is Frontier Transformation Engineer (FTE) · ~86-Hour Learning Path & Registration Guide](https://turbo998.github.io/fte.html)** · **[什么是 FTE · 官方学习路径与注册挂靠指南](https://turbo998.github.io/zh-fte.html)**.
- **[Writing, Technical Reports & Benchmark Decks](https://turbo998.github.io/writing.html)** · **[分享与著作](https://turbo998.github.io/zh-writing.html)**.
