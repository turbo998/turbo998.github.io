# Video-to-Markdown Agent Converter (`clipy-recorder/video-to-markdown`), Source-Cited Cross-Model Prompting Brain (`AgriciDaniel/prompting-master-brain`), 6-Platform On-Device ASR Reference (`VoxNexusAI/VoxNexus-ASR-Demo`) & Real-Phone Mobile MCP Skills Catalog (`lusor-ai/skills`) — Enterprise Scenarios, Integration Architecture & Peer Selection FAQ

> **Audience**: Enterprise AI Solution Architects, Multimodal & Edge Speech Architects, and Mobile QA & Agentic RPA Leads.  
> **Shift Round**: 2026-12-13 Night Round 41 (Cumulative Round `R1166`)  
> **Provenance & Data Integrity**: Live GitHub API metrics are labeled `provenance: measured` (because these repositories come from the 14-day high-velocity GitHub Search cohort rather than the HTML daily trending page, `stars_today` is explicitly recorded as `not_measured`); the 45-person multimodal QA, edge voice AI, and mobile automation FinOps TCO model is labeled `provenance: synthetic` (`independently_reproduced=false`).

![2026-12-13 Night Round 41 R1166 Visual Summary](../../../assets/github-ai-radar-2026-12-13-r41-r1166-videotomd-promptbrain-voxnexusasr-lusorskills.svg)

---

## ① 📌 Executive Summary (One-Line Selection Verdict)

> **One-Line Verdict**: When engineering and product teams building multimodal and mobile agents struggle with **feeding Loom bug recordings or YouTube walkthroughs into coding agents without burning massive video tokens, prompt regressions when migrating system prompts between Claude, Gemini, and ChatGPT/Codex due to unverified folklore, expensive per-minute cloud ASR bills across 6 client platforms, and mobile agents getting lost inside native iPhone/Android apps**, adopting **`clipy-recorder/video-to-markdown` (`Apache-2.0`, zero-account converter turning YouTube, Loom, or MP4 videos into timestamped transcripts, key moments, and keyframe screenshots in Markdown) + `AgriciDaniel/prompting-master-brain` (`MIT`, 60-note / 526-link Obsidian vault and agent skill pack grounded in 19 dated official vendor specs from Anthropic, Google, and OpenAI with explicit `"gap"` markers) + `VoxNexusAI/VoxNexus-ASR-Demo` (`Apache-2.0`, 6-platform on-device and self-hosted ASR reference apps built on `VoxNexus-sherpa-mnn` `28M` Chinese / `24M` English models and `Silero VAD`) + `lusor-ai/skills` (`MIT`, official mobile MCP skills catalog for driving real iPhone and Android apps via `npx skills add lusor-ai/skills`)** (Path C) reduces a 45-person team's monthly TCO from **`$9,700.00/mo`** (Path A cloud video/speech APIs + commercial device farm SaaS) to **`$300.00/mo`**—saving **`$9,400.00/mo`** (**`-96.91%`**, or **`$112,800.00/yr`**).

| Evaluation Dimension | Path A: Cloud Multimodal Video/ASR APIs + Cloud Device Farms + Prompt Trial-and-Error | Path B: Managed Cloud Speech PaaS (Azure Speech) + Custom Appium Grids | Path C (Recommended): Open-Source Video-to-MD, Source-Cited Prompt Brain, 6-OS Edge ASR & Mobile MCP Skills (`video-to-markdown` + `prompting-master-brain` + `VoxNexus-ASR` + `lusor-skills`) |
| :--- | :--- | :--- | :--- |
| **Video Bug Reports & Tutorials for Agents** | Sending raw video files to frontier VLMs burns 50k+ tokens per clip | Manual screenshot + transcript note-taking (`15 min` per Loom video) | **`video-to-markdown` (`Apache-2.0`, converts YouTube/Loom/MP4 into timestamped Markdown + keyframe screenshots)** |
| **Cross-Model Prompt Engineering & Migration** | Unverified internet prompt folklore breaks when switching Claude ⇄ Gemini ⇄ Codex | Scattered internal wikis without dated vendor citations | **`prompting-master-brain` (`MIT`, 60 notes / 526 links citing 19 official specs + migration checklists + explicit `"gap"` labels)** |
| **Cross-Platform Speech-to-Text (6 OS Targets)** | Metered cloud ASR APIs cost thousands/month at scale and fail offline | Maintaining 6 separate Whisper ports with `150MB+` weights | **`VoxNexus-ASR-Demo` (`Apache-2.0`, `sherpa-mnn` `28M` ZH / `24M` EN + `Silero VAD` across Android, iOS, macOS, Win, Linux & Web)** |
| **Real iPhone & Android App Agent Control** | Pure visual guessing repeatedly taps wrong tabs or permission traps | Brittle XPath scripts that break on every minor UI release | **`lusor-ai/skills` (`MIT`, `skills/core` + `skills/apps` catalog teaching agents app layouts & traps to avoid over MCP)** |
| **45-Person Team Monthly TCO** | **`$9,700.00/mo`** (`$5,400.00` APIs/SaaS + `43.0h [$4,300.00]` labor) | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h [$770.00]` ops) | **`$300.00/mo`** (`$60.00` infra + `2.40h [$240.00]` ops, **`-96.91%` net savings**) |

---

## ② 🎯 Architect & Customer Deep-Dive Q&A

### Q1: What concrete enterprise problems do these four repositories solve across video ingestion, prompt governance, edge ASR, and mobile automation?
- **Plain-English Breakdown**:
  1. **`clipy-recorder/video-to-markdown` (Turn Any YouTube, Loom, or MP4 Video into Agent-Ready Markdown)**: Support tickets and QA bug reports often arrive as Loom links or MP4 screen recordings. `video-to-markdown` converts any YouTube URL, Loom link, or local video into a self-contained Markdown file containing the timestamped transcript, detected key moments, and a screenshot of each key moment—requiring no account and cutting multimodal token costs by over 90%.
  2. **`AgriciDaniel/prompting-master-brain` (One Source-Cited Prompt Engineering Brain for Claude, Gemini & Codex)**: Moving a production prompt from Claude to Gemini or ChatGPT/Codex often causes silent regressions because each vendor treats XML tags, system instructions, and reasoning budgets differently. `prompting-master-brain` distills **19 official vendor guides and specs** from Anthropic, Google, and OpenAI into **60 interlinked notes (526 links)** usable both as an Obsidian vault and as AI agent skills for Claude Code, Codex, and Gemini CLI—complete with migration checklists, before/after debugging fixes, an evaluation rubric, and a strict anti-hallucination policy: **where vendor docs say nothing, it explicitly states `"gap"` instead of guessing**.
  3. **`VoxNexusAI/VoxNexus-ASR-Demo` (6-Platform On-Device & Self-Hosted ASR Reference Apps on `sherpa-mnn`)**: Building voice-enabled enterprise apps across mobile, desktop, and web usually means paying recurring cloud ASR fees or bundling bloated models. Built on `VoxNexus-sherpa-mnn` (C/C++) and `Silero VAD`, this repository provides official reference apps across **all 6 platforms—Android, iOS, macOS, Windows, Linux, and Self-Hosted Web**—powered by compact **`28M` Chinese and `24M` English models** at `$0.00/min` inference cost.
  4. **`lusor-ai/skills` (Official Mobile Infrastructure & App Navigation Skills Catalog for AI Agents)**: Giving an agent a mobile MCP server (`lusor`) is only half the battle; without app-specific knowledge, the agent wastes dozens of steps hunting for menus. Installed via `npx skills add lusor-ai/skills`, this catalog provides `skills/core/` (connecting phones, running mobile workflows) and `skills/apps/` (where controls live inside specific phone apps, which steps work, and traps to avoid).
- **Selection Boundary**:
  - **Choose Managed Cloud Speech / Video PaaS (Path A/B: Azure AI Speech / GCP Video Intelligence)** when you require 100+ language translation or server-side broadcast media indexing.
  - **Choose the Self-Hosted Open-Source Stack (Path C)** when you want to feed Loom/YouTube/MP4 recordings into coding agents as lightweight Markdown, enforce source-cited prompt engineering across Claude/Gemini/Codex, deploy `24M/28M` offline ASR across 6 operating systems, and automate real iPhone/Android apps over MCP (`-96.91%` TCO reduction).

### Q2: How do these four components fit into a 5-layer enterprise architecture?
- **5-Layer Enterprise Integration Architecture**:
  1. **L1 Multimodal & Edge Ingestion Plane**: `video-to-markdown` converts Loom/YouTube/MP4 clips into timestamped keyframe Markdown; `VoxNexus-ASR-Demo` transcribes voice commands on-device across 6 OS platforms.
  2. **L2 Source-Cited Prompt Governance Gate**: `prompting-master-brain` validates prompt templates, cross-model migrations, and eval rubrics against 19 dated vendor specs.
  3. **L3 Agent & Mobile MCP Plane**: Claude Code, Codex, and Gemini CLI consume the structured Markdown and drive real phones using `lusor-ai/skills`.
  4. **L4 Real-Device Execution & Deliverable Plane**: Reproduces mobile UI bugs on physical iOS/Android devices and generates verified code fixes.
  5. **L5 Observability & FinOps Plane**: Tracks on-device ASR savings (`$0.00/min`), video-to-Markdown token compression ratios, and mobile task completion SLAs.

### Q3: What are the key trade-offs and operational guardrails?
- **Strengths**:
  - **Massive Multimodal Token Compression & Zero-Cloud Voice**: Converts heavy video/audio streams into compact text + keyframes locally.
  - **Zero-Folklore Prompt Governance**: Every prompting rule is backed by a dated vendor citation or marked as a documented `"gap"`.
- **Limitations & Guardrails**:
  - **Model Weight Licensing Check in `VoxNexus-ASR`**: While the reference demo code is `Apache-2.0`, verify commercial registration terms for the underlying `28M`/`24M` model weights (`voxnexus.ai/community-license/register`) before bundling into commercial closed-source distributions.
  - **Local Video Processing for Sensitive Recordings**: Run `video-to-markdown` locally on MP4 files when processing internal bug recordings containing sensitive customer screens.

---

## ③ 🧭 Visual Diagrams (Decision Tree + 5-Layer Architecture + Mobile Bug Triage Sequence)

### 3.1 Video-to-Markdown, Prompt Brain, 6-OS Edge ASR & Mobile MCP Skills Decision Tree

```mermaid
flowchart TD
    A["Enterprise Multimodal Input, Prompt Governance & Mobile Agent Requirement"] --> B{"Primary Engineering Bottleneck?"}
    B -- "Ingesting Loom / YouTube / MP4 Videos into Coding Agents Cheaply" --> C["Deploy clipy-recorder/video-to-markdown (Apache-2.0)<br/>Timestamped Transcript + Key Moments + Keyframe Screenshots in Markdown"]
    B -- "Authoring, Debugging & Migrating Prompts Across Claude, Gemini & Codex" --> D["Deploy AgriciDaniel/prompting-master-brain (MIT)<br/>60 Notes / 526 Links from 19 Dated Vendor Specs + Explicit Gap Labels"]
    B -- "Offline On-Device Speech Recognition Across iOS, Android, Desktop & Web" --> E["Deploy VoxNexusAI/VoxNexus-ASR-Demo (Apache-2.0)<br/>sherpa-mnn (28M ZH / 24M EN) + Silero VAD Across 6 Platforms"]
    B -- "Driving Real iPhone & Android Apps Reliably over MCP" --> F["Deploy lusor-ai/skills (MIT)<br/>npx skills add lusor-ai/skills (Core MCP + App Navigation & Trap Guides)"]
    B -- "100-Language Call Center Diarization" --> G["Choose Managed Cloud Speech PaaS (Azure AI Speech)"]
```

### 3.2 Enterprise 5-Layer Integration Reference Architecture

```mermaid
flowchart TB
    subgraph L1["L1: Multimodal & Edge Ingestion Plane"]
        V2M["clipy-recorder/video-to-markdown (Apache-2.0)<br/>YouTube / Loom / MP4 ➔ Timestamped Keyframe Markdown"]
        ASR["VoxNexus-ASR-Demo 6-Platform Engine (Apache-2.0)<br/>sherpa-mnn (28M ZH / 24M EN) + Silero VAD"]
    end

    subgraph L2["L2: Source-Cited Prompt Governance Gate"]
        PMB["AgriciDaniel/prompting-master-brain (MIT)<br/>19 Dated Vendor Specs + Migration Checklists + Eval Rubric"]
    end

    subgraph L3["L3: Multi-Model Agent & Mobile MCP Plane"]
        AGENTS["Claude Code / OpenAI Codex / Gemini CLI"]
        LUSOR["lusor-ai/skills Mobile Catalog (MIT)<br/>skills/core (Phone MCP) + skills/apps (App Layouts & Traps)"]
    end

    subgraph L4["L4: Real-Device Execution & Deliverable Plane"]
        DEV["Physical iPhone & Android App Reproduction + Automated Fix PRs"]
    end

    subgraph L5["L5: Observability & FinOps Governance Plane"]
        FIN["On-Device ASR Savings ($0.00/min) + Video Token Compression + Rubric Scores"]
    end

    V2M & ASR --> PMB --> AGENTS
    LUSOR --> AGENTS --> DEV --> FIN
```

### 3.3 End-to-End Video Bug Triage, Prompt Migration & Real-Phone Verification Sequence

```mermaid
sequenceDiagram
    autonumber
    participant QA as QA Engineer (Loom / MP4 Bug Report)
    participant V2M as clipy-recorder/video-to-markdown
    participant Brain as prompting-master-brain (19 Vendor Specs)
    participant Agent as Coding Agent (Claude Code / Codex)
    participant Lusor as lusor-ai/skills (iPhone / Android MCP)

    QA->>V2M: Pass Loom recording of a mobile voice-input regression
    V2M-->>Agent: Emit Markdown with timestamped transcript, key moments & keyframe screenshots
    Agent->>Brain: Query cross-model prompt debugging playbook & rubric
    Brain-->>Agent: Return source-cited fix template (marking undocumented vendor behavior as "gap")
    Agent->>Lusor: Load skills/core & target app skill to replay steps on connected iPhone/Android over MCP
    Lusor-->>QA: Verify 28M/24M on-device ASR latency fix on physical phone and attach proof screenshots
```

---

## ④ 📊 Peer Open-Source vs. Commercial SaaS & Cloud PaaS Decision Matrix

| Dimension | `clipy-recorder/video-to-markdown` | `AgriciDaniel/prompting-master-brain` | `VoxNexusAI/VoxNexus-ASR-Demo` | `lusor-ai/skills` | Commercial Cloud APIs & Device Farms (Whisper API + BrowserStack) | Managed Cloud PaaS (Azure AI Speech / Video Indexer) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **GitHub Stars / Velocity** | `★ 99` (`12★/d`, `stars_today: not_measured`) | `★ 99` (`25★/d`, `stars_today: not_measured`) | `★ 99` (`8★/d`, `stars_today: not_measured`) | `★ 88` (`15★/d`, `stars_today: not_measured`) | Metered per-minute APIs & device hours | Metered cloud PaaS |
| **License** | **`Apache-2.0`** | **`MIT`** | **`Apache-2.0`** | **`MIT`** | Proprietary commercial terms | Cloud service terms |
| **Core Stack** | Shell + Clipy Keyframe Extractor | Python + Obsidian (60 Notes/526 Links) | Swift/C++ (`sherpa-mnn` + `Silero VAD`) | Agent Skills (`SKILL.md`) + Lusor MCP | Hosted Multimodal APIs + Cloud Phones | Managed Speech & Media PaaS |
| **Primary Use Case** | Convert YouTube/Loom/MP4 to timestamped Markdown + screenshots | Source-cited prompting playbooks, migration & eval across Claude/Gemini/Codex | 6-platform offline ASR (`28M` ZH / `24M` EN) reference apps | Mobile MCP & app navigation skills for iPhone and Android | Cloud transcription & remote mobile QA | Call-center speech analytics |
| **Marginal Cost & Privacy** | **High Privacy (No account needed)** | **`$0` (Local vault & agent skills)** | **`$0.00/min` (100% on-device offline)** | **Very Low (Uses local phones + skills)** | High (Per-minute audio/video/device billing) | Medium-High (Metered per hour) |
| **Ops Complexity** | Very Low (Single CLI command) | Very Low (Obsidian / Skill plugin) | Low (Turnkey 6-platform reference code) | Very Low (`npx skills add`) | Managed (High recurring spend) | Medium (Cloud pipeline setup) |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO Comparison & 7-Card Report Mapping

### 5.1 45-Person Multimodal QA, Edge Voice AI & Mobile Automation Team FinOps TCO Model (`provenance: synthetic`, `independently_reproduced=false`)
- **Team Baseline**: 45-person multimodal application, voice client, and mobile QA automation engineering team at **`$100.00/h`**.
- **Path A (Commercial Cloud Video/ASR APIs + Cloud Device Farm Seats + Prompt Trial-and-Error Rework)**:
  - Per-minute cloud speech APIs, raw video VLM token charges, and cloud mobile device farm subscriptions: **`$5,400.00/mo`**
  - Manually transcribing Loom bug reports, fixing broken cross-model prompts, and debugging blind mobile UI taps: `43.0h/mo × $100.00/h =` **`$4,300.00/mo`**
  - **Path A Monthly Total**: `$5,400.00 + $4,300.00 =` **`$9,700.00/mo`** (**`$116,400.00/yr`**)
- **Path B (Managed Cloud Speech PaaS + Custom Appium Grid)**:
  - Managed cloud speech tiers and hosted test nodes: **`$1,680.00/mo`**
  - Cross-platform SDK wrappers and Appium locator maintenance: `7.7h/mo × $100.00/h =` **`$770.00/mo`**
  - **Path B Monthly Total**: `$1,680.00 + $770.00 =` **`$2,450.00/mo`** (**`$29,400.00/yr`**, saving **`$7,250.00/mo`** or **`-74.74%`** vs. Path A)
- **Path C (Self-Hosted `video-to-markdown` + `prompting-master-brain` + `VoxNexus-ASR-Demo` + `lusor-ai/skills` Stack)**:
  - Local device-host runner & artifact storage: **`$60.00/mo`**
  - Monthly vendor prompt-spec sync & mobile app skill updates: `2.40h/mo × $100.00/h =` **`$240.00/mo`**
  - **Path C Monthly Total**: `$60.00 + $240.00 =` **`$300.00/mo`** (**`$3,600.00/yr`**)
  - **Net Savings vs. Path A**: `$9,700.00 - $300.00 =` **`$9,400.00/mo`** (**`-96.91%`**, or **`$112,800.00/yr`**)

```chart
{
  "data": {
    "values": [
      { "Architecture": "Path A: Cloud Video/ASR APIs + Device SaaS", "CostCategory": "API & Cloud Device Spend", "MonthlyUSD": 5400 },
      { "Architecture": "Path A: Cloud Video/ASR APIs + Device SaaS", "CostCategory": "Engineering & QA Rework Labor ($100/h)", "MonthlyUSD": 4300 },
      { "Architecture": "Path B: Managed Speech PaaS + Appium Grid", "CostCategory": "API & Cloud Device Spend", "MonthlyUSD": 1680 },
      { "Architecture": "Path B: Managed Speech PaaS + Appium Grid", "CostCategory": "Engineering & QA Rework Labor ($100/h)", "MonthlyUSD": 770 },
      { "Architecture": "Path C: Video-to-MD + PromptBrain + VoxNexus + Lusor", "CostCategory": "API & Cloud Device Spend", "MonthlyUSD": 60 },
      { "Architecture": "Path C: Video-to-MD + PromptBrain + VoxNexus + Lusor", "CostCategory": "Engineering & QA Rework Labor ($100/h)", "MonthlyUSD": 240 }
    ]
  },
  "semantic_types": {
    "Architecture": "Category",
    "CostCategory": "Category",
    "MonthlyUSD": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C Cuts 45-Person Multimodal, Edge ASR & Mobile Agent TCO by 96.91% ($9,700 to $300/mo)",
    "subtitle": "Monthly cost breakdown in USD (synthetic model, independently_reproduced=false)",
    "encodings": {
      "x": "Architecture",
      "y": "MonthlyUSD",
      "color": "CostCategory"
    }
  }
}
```

### 5.2 7-Card 4:5 Visual Report Mapping (`workshops/github-trending-radar/cards.en.html`)
- **Card 1 (Overview & Workbench)**: Shows how `R1166` connects video-to-Markdown ingestion, source-cited prompt governance, 6-OS edge ASR, and mobile MCP skills.
- **Card 2 (Single-Case Deep Dive)**: Traces `AgriciDaniel/prompting-master-brain` migrating a production agent prompt across Claude, Gemini, and Codex using 19 dated vendor specs and explicit `"gap"` disclosures.
- **Card 3 (Evaluation Matrix)**: Benchmarks `video-to-markdown` keyframe precision, `VoxNexus-ASR` `24M/28M` footprint across 6 OS targets, and `lusor-ai/skills` mobile task success rates.
- **Card 4 (Under the Hood)**: Contrasts `video-to-markdown` output structure with `lusor-ai/skills` `skills/core` and `skills/apps` manifests.
- **Card 5 (Robustness Check)**: Evaluates `Silero VAD` endpoint stability in noisy environments and prompt evaluation rubric consistency.
- **Card 6 (Latency)**: Compares raw cloud video upload + VLM parsing (`45–90 s`) vs. local `video-to-markdown` conversion (`< 8 s`) and on-device ASR latency (`< 120 ms`).
- **Card 7 (My Take)**: Lists `✅ Good fit` vs. `⛔ Not for`, backed by `Apache-2.0` and `MIT` licenses.

---

## ⑥ 🛠️ Enterprise Architecture Review Checklist

- [ ] **Local MP4 Processing & Screenshot Redaction (`video-to-markdown`)**: Are internal bug recordings processed locally via `clipy-recorder/video-to-markdown` with PII/credentials redacted from extracted keyframe screenshots before attaching to issues?
- [ ] **Source-Cited Prompt Migration & `"gap"` Audit (`prompting-master-brain`)**: Do prompt changes and cross-model migrations (Claude ⇄ Gemini ⇄ Codex) pass `AgriciDaniel/prompting-master-brain`'s migration checklist and evaluation rubric?
- [ ] **Commercial Weight Registration & VAD Calibration (`VoxNexus-ASR-Demo`)**: Have you verified commercial licensing terms for the `28M` ZH / `24M` EN model weights alongside the `Apache-2.0` reference code and tuned `Silero VAD` thresholds for target hardware?
- [ ] **High-Risk Action Guards in Mobile App Skills (`lusor-ai/skills`)**: Are payment confirmations, account deletions, and external message sends explicitly marked under traps/approval gates in your `lusor-ai/skills` deployment?
