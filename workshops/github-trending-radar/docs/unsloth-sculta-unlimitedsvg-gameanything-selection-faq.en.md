# Local LLM Training & Sandboxed Desktop Studio (`unslothai/unsloth`), `1.7MB` Pure-Rust Headless 3D B-Rep MCP (`wrong-nebula/sculta`), Baidu `0.5B` Active-MoE Long-Context Image-to-SVG Model (`baidu/Unlimited-SVG`) & HKU Interactive Gamified Learning Engine (`HKUDS/Game-Anything`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 2 / Cumulative Round `R1066`)
> **Covered Repositories**: [`unslothai/unsloth`](https://github.com/unslothai/unsloth) (Daily Trending **`#8`**, **`+483 ★ today`**, **`★ 81,978`**, `7,809 forks`, `Apache-2.0`, Python: cross-platform desktop app, CLI, and Docker runtime across Windows, macOS, Linux, and WSL supporting NVIDIA, AMD, Intel, Apple Silicon, and Vulkan to run and fine-tune LLMs, GGUF, MLX, NVFP4, FP8, diffusion, decision, embedding, and audio models [`Qwen4`, `Qwen3.8`, `GLM-5.3-Flash`, `Kimi K3`, `Qwen-Image-2.1`, `MiniMax-H3`, `DeepSeek-V4`, `Gemma 4`] with built-in Claude Code / Codex / MCP integration, Browser/Computer Use, and file-access Sandboxing) · [`wrong-nebula/sculta`](https://github.com/wrong-nebula/sculta) (Track B **`#1`**, **`2,530 ★/d`**, **`★ 12,358`**, `990 forks`, `GPL-3.0`, Rust: `~1.7 MB` native / `~0.8 MB` WASM pure-Rust headless 3D polyhedral & manifold CSG boolean modeling engine built for AI agents with the declarative `Sculta-Pipe` language [`box | bevel | shell | cut`], zero-GPU studio renderer, and a 4-tool MCP server consuming only `900 o200k` tokens; upstream benchmarks report **`15.3 ms`** cold-start eval + GLB export vs **`1,306.8 ms`** for stock headless Blender 5.3 [`~77×–89× faster`], **`3.49×` fewer** completion tokens [`84,551` vs `294,661`], **`95.5%–100%`** pass rate across 12 models vs `79.1%` for `bpy`, and **`6.1–13.5 MB`** peak RSS vs `223 MB`) · [`baidu/Unlimited-SVG`](https://github.com/baidu/Unlimited-SVG) (Track B **`299 ★/d`**, **`★ 3,737`**, `282 forks`, `MIT`, Python: Baidu's multimodal image-to-SVG model built on DeepSeek-OCR whose `DeepEncoder` compresses a `2048 × 2048` image into **`1,024`** vision tokens while its sparse MoE decoder activates only **`~0.5B`** parameters per token to sustain **`10,000+` token** editable SVG generation on a single local BF16 GPU) · [`HKUDS/Game-Anything`](https://github.com/HKUDS/Game-Anything) (Track B **`#2`**, **`1,328 ★/d`**, **`★ 1,918`**, `184 forks`, `MIT`, JavaScript: HKU's open-source interactive game-based learning generator [`AGX`] that turns technical, engineering, legal, or business concepts into playable browser games via a `Learn -> Build -> Play` loop)
> **Core Enterprise Scenarios**: Enterprise AI product, design, and technical enablement teams face four costly bottlenecks: **(1) fragmented local model fine-tuning and inference toolchains that lack file-access sandboxing when connected to coding/desktop agents; (2) brittle, token-heavy Blender `bpy` Python scripts that require a 953MB runtime, take `1.3s` per cold start, and fail `>20%` of the time; (3) prohibitive cloud token costs and latency when converting complex `2048 × 2048` diagrams or CAD sketches into `10,000+` token editable SVGs; and (4) passive slide-and-quiz employee training that fails to build real operational decision-making skills**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To fine-tune and serve private LLMs, diffusion, and audio models across NVIDIA, AMD, Intel, and Apple Silicon with built-in file sandboxing and native Claude Code / Codex / MCP integration** ➔ Select **[`unslothai/unsloth`](https://github.com/unslothai/unsloth) (`+483 ★ today`, `★ 81,978`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `Unsloth` provides a unified native Desktop App, CLI, and Docker image (`unsloth/unsloth`) supporting GGUF, MLX, NVFP4, and FP8 across `Qwen4`, `DeepSeek-V4`, `MiniMax-H3`, and `Gemma 4`, complete with directory-level Sandboxing for local Browser and Computer Use agents.
2. **To replace 953MB headless Blender `bpy` containers with a `~1.7 MB` pure-Rust 3D B-Rep MCP server that exports watertight GLB assets `77×–89×` faster using `3.49×` fewer tokens** ➔ Select **[`wrong-nebula/sculta`](https://github.com/wrong-nebula/sculta) (`2,530 ★/d`, `★ 12,358`, `GPL-3.0`)**.
   - **Plain-English Mechanism**: Instead of asking LLMs to write fragile imperative `bpy` code (`79.1%` pass rate), `Sculta` exposes a compact declarative pipeline (`box | bevel | shell | cut`), semantic face/edge selectors, transactional snapshots, and a 4-tool MCP schema (`900 o200k` tokens), achieving **`15.3 ms`** GLB export and **`95.5%–100%`** pass rates across 12 models.
3. **To convert high-resolution (`2048 × 2048`) architecture sketches, CAD diagrams, and icons into `10,000+` token editable SVGs on a single local BF16 GPU** ➔ Select **[`baidu/Unlimited-SVG`](https://github.com/baidu/Unlimited-SVG) (`299 ★/d`, `★ 3,737`, `MIT`)**.
   - **Plain-English Mechanism**: Compresses an entire `2048 × 2048` canvas into **`1,024`** vision tokens via `DeepEncoder` (built on DeepSeek-OCR) and decodes with a sparse MoE activating only **`~0.5B`** parameters per token, sustaining real-time generation past `10,000` SVG tokens via Transformers or vLLM.
4. **To transform dry technical documentation, architecture runbooks, and compliance rules into interactive browser games where employees learn through decision-making and replay** ➔ Select **[`HKUDS/Game-Anything`](https://github.com/HKUDS/Game-Anything) (`1,328 ★/d`, `★ 1,918`, `MIT`)**.
   - **Plain-English Mechanism**: Encodes domain rules directly into playable HTML5/JavaScript game mechanics (`Learn -> Build -> Play`), giving learners immediate causal feedback instead of static multiple-choice quizzes.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Azure AI Foundry Fine-Tuning + Azure Batch 3D + Azure OpenAI Vision, Path B), and commercial SaaS/VM assembly (Path A)?

- **Four-Layer Open-Source Model Studio, 2D/3D Asset Synthesis & Gamified Enablement Stack (Path C)**:
  1. **Sandboxed Local Model Training & Inference Layer ➔ `unslothai/unsloth`**: Fine-tunes and runs domain LLMs and multimodal models locally with file-access sandboxing for connected coding agents.
  2. **Long-Horizon 2D Vector Projection Layer ➔ `baidu/Unlimited-SVG`**: Converts `2048 × 2048` diagrams and UI sketches into `10,000+` token editable SVGs on local BF16 GPUs (`~0.5B` active params/token).
  3. **Sub-16ms 3D B-Rep & Studio Preview Layer ➔ `wrong-nebula/sculta`**: Runs as an isolated 4-tool MCP process (`900 o200k` tokens) to generate watertight `.glb` models and zero-GPU studio renders in `15.3 ms`.
  4. **Interactive Gamified Training Delivery Layer ➔ `HKUDS/Game-Anything`**: Compiles domain SOPs and synthesized 2D/3D assets into interactive browser simulations.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure AI Foundry Fine-Tuning + Azure Batch + Azure OpenAI** when your team has no local GPU workstations and requires elastic cloud training clusters (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **local low-VRAM fine-tuning, high-throughput 2D SVG and 3D GLB asset synthesis, and rapid interactive courseware creation**—reducing monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (**`-96.95%`**, saving **`$9,210.00/mo`** or **`$110,520.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise workflow?

1. **Stage 1 — Local Model & Sandbox Provisioning (`unslothai/unsloth`)**:
   - Install Unsloth via `winget install --id UnslothAI.Unsloth -e` (Windows) or Docker (`unsloth/unsloth`), enable directory Sandboxing, and connect Claude Code or Codex to local `Qwen4` / `DeepSeek-V4` endpoints.
2. **Stage 2 — 2D SVG & 3D GLB Asset Synthesis (`baidu/Unlimited-SVG` + `wrong-nebula/sculta`)**:
   - Serve `baidu/Unlimited-SVG` via vLLM (`temperature=0–0.3` for exact diagram geometry) and mount `sculta` as an external MCP server so agents synthesize both `10,000+` token 2D SVGs and `15.3 ms` 3D GLB models in a single turn.
3. **Stage 3 — Gamified Simulation Packaging (`HKUDS/Game-Anything`)**:
   - Feed the domain curriculum and generated SVG/GLB assets into `Game-Anything` to build self-contained interactive browser training modules.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Isolate `wrong-nebula/sculta` (`GPL-3.0`) Behind a Process/MCP Boundary**: Because `sculta` is licensed under **`GPL-3.0`**, never statically or dynamically link its Rust crate into proprietary enterprise binaries; always invoke `sculta` as a standalone CLI or stdio/HTTP MCP server process and consume only its `.glb` and `.png` outputs.
  2. **Composite Alpha Channels & Tune Temperature in `baidu/Unlimited-SVG`**: Always composite transparent PNGs onto a white background before centering on the `2048 × 2048` gray canvas (preventing transparent regions from turning black), and keep `temperature` at **`0–0.3`** for CAD/diagrams vs **`0.5–0.8`** for natural scenes.
  3. **Use `winget` or Signed Packages for Managed Enterprise PCs (`unsloth`)**: Because enterprise EDR policies block `irm https://unsloth.ai/install.ps1 | iex`, deploy Unsloth on managed Windows endpoints via `winget install --id UnslothAI.Unsloth -e`.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 2 (R1066) Unsloth + Sculta + Unlimited-SVG + Game-Anything Architecture](../../../assets/github-ai-radar-2026-12-07-r2-r1066-unsloth-sculta-unlimitedsvg-gameanything.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Local Fine-Tuning, 2D SVG / 3D B-Rep Asset Gen & Gamified Training Selection"] --> B{"What is your primary workflow requirement?"}
    B -- "Zero local GPUs; fully managed cloud training & vision APIs" --> C["Select Cloud Managed PaaS<br/>(Azure AI Foundry Fine-Tuning + Azure OpenAI Vision)"]
    B -- "Local low-VRAM LLM/diffusion training & inference with agent file sandboxing" --> D["Select unslothai/unsloth<br/>(Apache-2.0 · +483★ today · ★81,978 · Desktop/CLI + NVFP4/GGUF/MLX + Sandbox)"]
    B -- "Headless 3D CAD/GLB generation without 953MB Blender or bpy script failures" --> E["Select wrong-nebula/sculta<br/>(GPL-3.0 Process-Isolated · 2,530★/d · ★12,358 · 1.7MB Rust · 15.3ms GLB)"]
    B -- "Converting 2048x2048 diagrams/sketches into 10,000+ token editable SVGs locally" --> F["Select baidu/Unlimited-SVG<br/>(MIT · 299★/d · ★3,737 · 1,024 Vision Tokens + ~0.5B Active MoE Decoder)"]
    B -- "Turning dry compliance/engineering docs into interactive browser learning games" --> G["Select HKUDS/Game-Anything<br/>(MIT · 1,328★/d · ★1,918 · Learn-Build-Play Interactive Game Engine)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Studio["1. Sandboxed Local Model Studio"]
        UNS["unslothai/unsloth (Apache-2.0 · ★81.9k)<br/>Local Train/Run (NVFP4/FP8/GGUF/MLX) · File Sandboxing"]
    end

    subgraph Vector2D["2. 0.5B Active-MoE 2D SVG Layer"]
        UNS --> USVG["baidu/Unlimited-SVG (MIT · ★3.7k)<br/>2048x2048 ➔ 1,024 Vision Tokens · 10k+ Token Editable SVG"]
    end

    subgraph Model3D["3. 15.3ms Pure-Rust 3D B-Rep Layer"]
        UNS --> SCU["wrong-nebula/sculta (GPL-3.0 Process · ★12.3k)<br/>1.7MB Binary · Sculta-Pipe · 4-Tool 900-Token MCP"]
    end

    subgraph Game["4. Gamified Simulation Delivery Layer"]
        USVG --> GAME["HKUDS/Game-Anything (MIT · ★1.9k)<br/>Rule-Encoded Browser Games · Decision → Feedback → Replay"]
        SCU --> GAME
    end
```

### 3.3 End-to-End Domain Fine-Tuning, 2D/3D Asset Synthesis & Interactive Game Packaging Sequence

```mermaid
sequenceDiagram
    participant Arch as Product / Enablement Architect
    participant Uns as unslothai/unsloth (Sandboxed Studio)
    participant SVG as baidu/Unlimited-SVG (vLLM BF16)
    participant Scu as wrong-nebula/sculta (Isolated MCP)
    participant Gam as HKUDS/Game-Anything (AGX Builder)

    Arch->>Uns: 1. Run fine-tuned local model inside Unsloth file sandbox to parse SOPs & diagrams
    Uns->>SVG: 2. Composite alpha to white, pad to 2048x2048 (temp=0.1) & decode 10k+ token SVG
    Uns->>Scu: 3. Call 4-tool Sculta MCP with Sculta-Pipe, exporting watertight GLB in 15.3ms
    Scu-->>Gam: 4. Supply 2D SVG + 3D GLB assets to Game-Anything rule compiler
    Gam-->>Arch: 5. Publish interactive browser training game with immediate causal feedback
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `unslothai/unsloth` (`★ 81,978`) | `wrong-nebula/sculta` (`★ 12,358`) | `baidu/Unlimited-SVG` (`★ 3,737`) | `HKUDS/Game-Anything` (`★ 1,918`) | Cloud Managed PaaS (`Azure AI Foundry + OpenAI Vision`) | Legacy Cloud Blender VMs + Commercial Courseware SaaS (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Local LLM/diffusion training & inference desktop/CLI with file sandboxing | `~1.7MB` pure-Rust headless 3D B-Rep modeling engine, WASM & MCP | `1,024`-vision-token + `~0.5B` active MoE long-context image-to-SVG model | Agentic `Learn-Build-Play` interactive learning game generator | Managed cloud fine-tuning, batch rendering & multimodal vision APIs | 953MB headless Blender VMs + frontier vision APIs + manual courseware |
| **Key Quantified Metric** | **`+483 ★ today`; NVFP4/FP8/GGUF/MLX + Claude/Codex/MCP sandbox** | **`15.3 ms` GLB (`77×–89×` faster); `3.49×` fewer tokens; `95.5%–100%` pass** | **`2048×2048 ➔ 1,024` tokens; `~0.5B` active params; `10,000+` token SVGs** | **`1,328 ★/d`; interactive rule-encoded browser games across 10 domains** | 99.9% SLA, elastic cloud GPU pools, Entra ID governance | `1,306.8 ms` Blender cold start, `79.1%` `bpy` pass rate, `294.6k` tokens |
| **Best-Fit Scenario** | Private domain fine-tuning, multi-vendor local inference & agent sandboxing | High-volume procedural 3D asset generation & browser WASM 3D previews | Converting architecture/CAD sketches and UI icons into editable SVGs | Technical onboarding, compliance simulations & interactive product demos | Enterprises without local GPU workstations | Teams paying per-seat authoring fees and debugging `bpy` failures |
| **License** | `Apache-2.0` | `GPL-3.0` (isolate via CLI/MCP process) | `MIT` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` local power/storage + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,630.00` cloud + `7.7h` ops) | **`$9,500.00/mo`** (`$5,250.00` SaaS/VM + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `unslothai/unsloth` (Trending `#8`, `+483 ★ today`, `★ 81,978`, `7,809 forks`, `Apache-2.0`) is verified directly from [`evidence/trending-daily-2026-12-07-raw.html`](../evidence/trending-daily-2026-12-07-raw.html) (LF `sha256: d25455feca39ac0b44edddc00d2d6b07b296e6d2554aec9c7ce6c6adb6d5176c`); Track B repositories `wrong-nebula/sculta` (`★ 12,358`, `2,530 ★/d`), `baidu/Unlimited-SVG` (`★ 3,737`, `299 ★/d`), and `HKUDS/Game-Anything` (`★ 1,918`, `1,328 ★/d`) are verified from [`evidence/search-new-repos-2026-12-07-raw.json`](../evidence/search-new-repos-2026-12-07-raw.json) (LF `sha256: ae6aad1f81c5799f50ddf42c912e4b99ce677d831281388f6a3c8a9552e82c53`) with `stars_today = not_measured`.
> - **Upstream Reported Benchmarks (`anonymized_reported`, `independently_reproduced=false`)**: `wrong-nebula/sculta` (`15.3 ms` vs `1,306.8 ms` cold-start GLB export [`77×–89× faster`], `84,551` vs `294,661` tokens [`3.49× fewer`], `95.5%–100%` vs `79.1%` 12-model pass rate, `~1.7 MB` binary, `6.1–13.5 MB` RSS, `900 o200k` token MCP schema) and `baidu/Unlimited-SVG` (`2048 × 2048 ➔ 1,024` vision tokens, `~0.5B` active MoE parameters, `10,000+` token SVGs) are cited from upstream documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise AI product, design, and enablement team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Cloud GPU/VM & Authoring SaaS Spend | Monthly `bpy` Debugging, Vector Redraw & Rework Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Cloud Fine-Tuning + Headless Blender VMs + Authoring SaaS** | `$5,250.00` | `42.5h` | `$4,250.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure AI Foundry + OpenAI Vision`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`unsloth` + `sculta` + `Unlimited-SVG` + `Game-Anything`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`sculta` `GPL-3.0` Process Isolation]** Run `wrong-nebula/sculta` strictly as an external CLI or MCP server child process communicating over stdio/HTTP and consuming only exported `.glb`/`.png` files, keeping proprietary application code license-clean.
- [ ] **[`Unlimited-SVG` White-Background Alpha Compositing & Temperature]** Pre-composite transparent PNGs onto white before padding to the `2048 × 2048` gray canvas, and set `temperature` to `0–0.3` for technical diagrams/CAD vs `0.5–0.8` for natural scenes.
- [ ] **[`Unsloth` Managed Endpoint Deployment & Sandboxing]** Deploy Unsloth on enterprise Windows PCs via `winget install --id UnslothAI.Unsloth -e` and enable directory-level Sandboxing before allowing local models to run Browser or Computer Use tasks.
- [ ] **[`Game-Anything` Domain Rule Sign-Off]** Verify that win/loss rules encoded in `HKUDS/Game-Anything` simulations accurately reflect current enterprise compliance policies before publishing to internal learners.
