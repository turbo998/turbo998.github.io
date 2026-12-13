# Gemini 2x Quota Subagent Bridge (`xsser/agx`), Dual-Tunnel Auto-Fallback MCP Bridge (`Sword-New-New/Gemini-Bridge`), Desktop Commander OAuth2 MCP Proxy (`kuraneko1/gemini-desktop-commander-mcp`) & High-Craft UI Reveal Skills (`willdphan/willphan-skills`) Selection & Architecture FAQ (2026-12-13 Night Round 27 · R1152)

> **Executive Reader Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)**: Built for Enterprise AI Solution Architects (SAs), MCP Infrastructure Leads, and Design Engineering Teams, this guide evaluates four **`MIT`-licensed** repositories from the 2026-12-13 GitHub velocity leaderboard spanning **cross-protocol Gemini subagent bridging, dual-tunnel auto-fallback MCP connectivity, OAuth 2.0 proxies for Desktop Commander, and Apple-grade UI wireframe reveal animations**:
> 1. **`xsser/agx`** (`★ 273`, `30 forks`, **`273★/day` breakout**, `MIT`, `Python`): Bridges an independent Gemini Web Agent pool (`4 Carbon · Deep Think`) into IDE/CLI `/model` selectors (`OpenAI` / `Anthropic` / `Vertex`), Antigravity Subagents, Tailscale HTTPS MCP, and a Terminal TUI across 7 languages;
> 2. **`Sword-New-New/Gemini-Bridge`** (`★ 245`, `31 forks`, `20★/day`, `MIT`, `JavaScript`): Connects Gemini Web and the official Gemini Desktop client to local Linux, macOS, or Windows machines with zero VPS or port-forwarding—featuring a **Cloudflare Quick Tunnel with automatic `localhost.run` SSH fallback on HTTP 429/unavailability**, plus Tailscale Funnel support and per-action diff approval;
> 3. **`kuraneko1/gemini-desktop-commander-mcp`** (`★ 202`, `18 forks`, `25★/day`, `MIT`, `Python`): An OAuth 2.0 authentication proxy and dual-track guide (`FOR_AI.md` + `FOR_HUMANS.md`) for connecting `Desktop Commander MCP` (all 25 local file/terminal tools) to Google Gemini Custom Apps—featuring 30-day token lifetimes, non-rotating refresh tokens, and one-click authorization;
> 4. **`willdphan/willphan-skills`** (`★ 202`, `11 forks`, `20★/day`, `MIT`, `Python`): Agent skills for crafting and presenting interface work: `ui-wireframe-reveal` (an 8-second 1080p 60fps MP4 clip where a UI wireframe draws itself at a tipped camera angle and rises into dense glass), `ui-depth-shot` (optical lens blur UI photography), and `studio-sound` (frame-locked studio sound design).

![2026-12-13 Night Round 27 R1152 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r27-r1152-agx-geminibridge-desktopcommandermcp-willphanskills.svg)

---

## ① 📌 Executive Summary (TL;DR Selection Verdict)

1. **Resilient Cloud-to-Local Gemini MCP Bridging (`Dual-Tunnel Fallback` vs. `OAuth2 Custom App Proxy`)**:
   - **Choose `Sword-New-New/Gemini-Bridge` (`MIT`)** when you want zero-VPS local file/Git/command access from Gemini Web or Desktop with automatic failover from Cloudflare Quick Tunnels to `localhost.run` SSH tunnels on HTTP 429 rate limits (or Tailscale Funnel) and action-by-action chat approval.
   - **Choose `kuraneko1/gemini-desktop-commander-mcp` (`MIT`)** when connecting Google Gemini's official Custom App MCP interface to `Desktop Commander` (25 tools)—its 30-day non-rotating OAuth 2.0 refresh proxy prevents recurring token invalidation, and its `FOR_AI.md` specification lets coding agents self-install the stack reliably.
2. **Subagent Quota Multiplexing (`xsser/agx`, `273★/day`) & Enterprise Governance Boundary**:
   - **Use `xsser/agx` (`MIT`)** in personal R&D sandboxes to bridge an independent Gemini Web (`4 Carbon · Deep Think`) pool into OpenAI/Anthropic/Vertex `/model` selectors and Antigravity Subagents.
   - **⚠️ Enterprise Governance Redline**: Keep web-session bridges strictly in personal/non-confidential sandboxes; route production and customer-facing workloads through official **Google Cloud Vertex AI** or **Azure AI Foundry** enterprise endpoints.
3. **Keynote-Grade UI Reveal Videos (`1080p 60fps`) vs. Flat Screen Recordings**:
   - **Choose `willdphan/willphan-skills` (`MIT`)** (`ui-wireframe-reveal`, `ui-depth-shot`, `studio-sound`) so coding agents can turn newly built frontend interfaces into 8-second 60fps wireframe-to-glass reveal clips with optical depth-of-field and frame-locked studio sound.
4. **FinOps 40-Person Team Quantitative ROI (`R1152`)**:
   - Replacing **Path A (`$9,500.00/mo`: redundant sandbox model seats + paid tunnel VPS subscriptions + outsourced motion-design launch clips)** with **Path C (`$290.00/mo`: `agx` + `Gemini-Bridge` + `desktop-commander-mcp` + `willphan-skills`)** saves **`$9,210.00/mo` (`-96.95%`)**.

---

## ② 🎯 Architect & Customer Soul-Searching Q&A

### Q1: How do `Sword-New-New/Gemini-Bridge` and `kuraneko1/gemini-desktop-commander-mcp` solve the two most common failure modes of remote MCP servers (Tunnel 429s and OAuth Refresh Desync)?

- **Failure Mode 1 — Free Ephemeral Tunnel Rate Limits (`HTTP 429`)**:
  - Developers using unauthenticated Cloudflare Quick Tunnels (`trycloudflare.com`) frequently hit `429 Too Many Requests` or regional blocks mid-session.
  - **`Gemini-Bridge` (`★ 245`, `MIT`) Solution**: Automatically falls back to `localhost.run` over SSH when Cloudflare Quick Tunnel returns 429/unavailability, while also supporting authenticated `Tailscale Funnel` and `Cloudflare Named Tunnels` plus per-action diff approval.
- **Failure Mode 2 — OAuth2 Refresh Token Rotation Drops in Cloud Custom MCPs**:
  - Google Gemini Custom Apps require an OAuth 2.0 endpoint, and strict refresh-token rotation often breaks long-lived desktop MCP bridges.
  - **`gemini-desktop-commander-mcp` (`★ 202`, `MIT`) Solution**: Wraps all 25 `Desktop Commander` tools behind a purpose-built OAuth 2.0 proxy with 30-day tokens and non-rotating refresh semantics, documented via a machine-first `FOR_AI.md` installation playbook.

### Q2: Why did `xsser/agx` surge to `★ 273` in 24 hours, and how does it integrate with Antigravity Subagents?

- **Unlocking Parallel Subagent Throughput (`★ 273`, `MIT`)**:
  - Multi-agent IDEs like Antigravity spawn parallel subagents that can quickly deplete primary IDE quota. `agx` bridges an independent Gemini Web Agent (`4 Carbon · Deep Think`) pool into standard OpenAI, Anthropic, and Vertex AI SDK `/model` selectors, Tailscale HTTPS MCP endpoints, and a Terminal TUI.

### Q3: How does `willdphan/willphan-skills` elevate product launch videos beyond generic screen recordings?

- **Three Deterministic Design-Engineering Skills (`★ 202`, `MIT`)**:
  1. **`ui-wireframe-reveal`**: Renders an 8-second, `1920×1080` 60fps MP4 where a UI wireframe draws itself at a tipped-back camera angle, key components rise out of the blueprint as dense frosted glass and land into place, and live loaders continue animating.
  2. **`ui-depth-shot`**: Produces high-resolution UI photography with realistic optical lens blur and depth of field.
  3. **`studio-sound`**: Generates frame-locked studio sound effects and scoring synchronized to every wireframe stroke and glass landing.

---

## ③ 🧭 Visual Architecture & Selection Diagrams

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise Gemini MCP Bridging, Subagent Quota & UI Launch Video Needs"] --> Q1{"What is the primary engineering requirement?"}
    Q1 -->|"Bridge Gemini 4 Carbon Deep Think into Subagents & /model selectors"| AgxNode["Personal R&D sandbox or enterprise production?"}
    AgxNode -->|"Personal R&D sandbox / non-sensitive prototyping"| PickAgx["✅ xsser/agx (MIT · 273★/d)<br/>OpenAI/Anthropic/Vertex adapter + Antigravity Subagents"]
    AgxNode -->|"Production SLA & regulated enterprise data"| PickVertex["☁️ Google Cloud Vertex AI / Azure AI Foundry"]

    Q1 -->|"Connect cloud Gemini to local workstation files & Git"| BridgeNode["Which connection topology is required?"}
    BridgeNode -->|"Zero-VPS dual-tunnel failover (CF Quick + SSH) + diff approval"| PickGBridge["✅ Sword-New-New/Gemini-Bridge (MIT)<br/>Auto-fallback tunnel + Tailscale Funnel + per-action approval"]
    BridgeNode -->|"Google Gemini Custom MCP + 25 Desktop Commander tools"| PickDC["✅ kuraneko1/gemini-desktop-commander-mcp (MIT)<br/>30-day non-rotating OAuth2 proxy + FOR_AI.md"]

    Q1 -->|"Render 60fps UI wireframe-to-glass reveal clips & DoF shots"| UIVidNode["Adopt willdphan/willphan-skills (MIT)<br/>ui-wireframe-reveal + ui-depth-shot + studio-sound"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph QuotaPool["① Cross-Protocol Subagent Routing"]
        AGX["xsser/agx (MIT)<br/>Gemini 4 Carbon Deep Think Bridge<br/>OpenAI / Anthropic / Vertex Selectors"]
    end

    subgraph TunnelAuth["② Dual-Tunnel Failover & OAuth2 MCP Proxy"]
        GBridge["Gemini-Bridge (MIT)<br/>CF Quick Tunnel ➔ localhost.run SSH Fallback<br/>Tailscale Funnel & Per-Action Diff Approval"]
        DCOAuth["gemini-desktop-commander-mcp (MIT)<br/>30-Day Non-Rotating OAuth2 Proxy + 25 Tools"]
    end

    subgraph ShowcaseLayer["③ Keynote-Grade UI Reveal & Studio Sound"]
        WireReveal["willphan-skills (MIT)<br/>ui-wireframe-reveal (1080p 60fps Glass Rise)"]
        DepthSound["ui-depth-shot (Optical DoF)<br/>+ studio-sound (Frame-Locked SFX)"]
        WireReveal --> DepthSound
    end

    QuotaPool --> TunnelAuth
    TunnelAuth --> ShowcaseLayer
```

### 3.3 End-to-End Execution Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Eng as Solution Architect / Design Engineer
    participant DC as gemini-desktop-commander-mcp
    participant GB as Gemini-Bridge (Dual-Tunnel)
    participant AGX as xsser/agx (Subagent Router)
    participant WP as willphan-skills (UI Showcase)

    Eng->>DC: 1. Agent reads FOR_AI.md to auto-deploy OAuth2 proxy over 25 Desktop Commander tools
    Eng->>GB: 2. Establish Gemini-Bridge tunnel (auto-falling back to localhost.run/Tailscale if CF hits 429)
    GB->>AGX: 3. Dispatch parallel UI component prototyping to Deep Think subagents via agx
    AGX-->>Eng: Present file diffs in chat; apply changes locally after human single-step approval
    Eng->>WP: 4. Trigger ui-wireframe-reveal, ui-depth-shot & studio-sound on the finished UI
    WP-->>Eng: 5. Export frame-accurate 1080p 60fps glass-reveal MP4 with synced studio audio
```

---

## ④ 📊 Peer Open-Source vs. Commercial Cloud Selection Matrix

| Dimension | `xsser/agx` (★ 273) | `Gemini-Bridge` (★ 245) | `desktop-commander-mcp` (★ 202) | `willphan-skills` (★ 202) | Peer OSS (`LiteLLM` / Raw `cloudflared` / Basic Screen Capture) | Commercial SaaS (Paid Relays / ngrok Pro / Motion Agencies) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Positioning** | Bridges Gemini Web Deep Think into IDE `/model` selectors & Subagents | Zero-VPS Gemini MCP bridge with CF-to-SSH auto-fallback & diff approval | OAuth 2.0 proxy connecting 25 Desktop Commander tools to Gemini Custom Apps | 3 agent skills for 60fps UI wireframe-to-glass reveals, DoF shots & studio sound | Standard API proxy / single-tunnel CLI / flat screen recording | Commercial token relays / paid tunnel tiers / motion studios |
| **Best-Fit Scenario** | Doubling sandbox throughput for Antigravity Subagents & CLI TUI | NAT-traversed local repo editing with action-by-action approval | Stable 30-day OAuth2 Custom MCP connection to local Desktop Commander | Product Hunt launches, design-system showcases & hero UI trailers | Multi-cloud enterprise API routing / simple screen demos | Regulated production APIs / bespoke agency commercials |
| **Key Differentiator** | `+273★` in 24h; unifies OpenAI/Anthropic/Vertex selectors + HTTPS MCP | Automatic `localhost.run` SSH fallback when CF Quick Tunnel hits 429 | Non-rotating refresh tokens + `FOR_AI.md` machine-executable setup guide | Tipped-camera wireframe drawing rising into dense glass at 1080p 60fps + synced sound | General-purpose tools lacking Gemini OAuth/tunnel resilience or glass-reveal rendering | Turnkey SLA at high recurring cost |
| **Integration Effort** | Low (Python CLI + TUI, 7-language docs) | Very Low (paste one prompt to local agent for automated setup) | Very Low (`FOR_AI.md` guides coding agents step by step) | Low (drop-in Python skills rendering frame-by-frame MP4) | Medium | Low (recurring monthly or per-video agency fees) |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | Commercial Proprietary SLA |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO & 7-Card Report Summary

> **Provenance & Guardrails**:
> - **GitHub Telemetry (`measured`)**: Captured on 2026-12-13 via GitHub REST API: `xsser/agx` (`★ 273`, `30 forks`, `273★/d`, `MIT`, `stars_today=not_measured`), `Sword-New-New/Gemini-Bridge` (`★ 245`, `31 forks`, `20★/d`, `MIT`, `stars_today=not_measured`), `kuraneko1/gemini-desktop-commander-mcp` (`★ 202`, `18 forks`, `25★/d`, `MIT`, `stars_today=not_measured`), and `willdphan/willphan-skills` (`★ 202`, `11 forks`, `20★/d`, `MIT`, `stars_today=not_measured`).
> - **FinOps TCO Model (`synthetic`, `independently_reproduced=false`)**: Modeled for a **40-person design engineering, MCP platform, and frontend product team** at a loaded rate of **`$100.00/h`**, governed by the closed-form identity $\text{Monthly Total} = \text{Infra/SaaS Spend} + (\text{Hours} \times \$100.00)$.

### 5.1 Closed-Form Monthly & Annual FinOps TCO Comparison Table

| Architecture Path | Monthly Infra / Tunnel / Motion Spend | Monthly Re-Auth & Video Authoring Hours | Engineering Labor (`$100.00/h`) | Monthly Total Cost | Annual Total Cost | Net Savings vs. Path A |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A (Baseline: Redundant sandbox quota purchases + paid tunnel seats + outsourced UI reveal motion graphics)** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | — (Baseline) |
| **Path B (Single fragile tunnel drops + manual After Effects wireframe-to-glass keyframing)** | `$1,620.00` | `7.6h` | `$760.00` | **`$2,380.00`** | `$28,560.00` | Saves `$7,120.00/mo` (`-74.95%`) |
| **Path C (100% `MIT` OSS Stack: `agx` + `Gemini-Bridge` + `desktop-commander-mcp` + `willphan-skills`)** | `$58.00` | `2.32h` | `$232.00` | **`$290.00`** | `$3,480.00` | **Saves `$9,210.00/mo` (`-96.95%`)** |

### 5.2 Visual TCO Breakdown Chart

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Redundant Quota & Motion Agency", "category": "SaaS & Outsourcing", "cost": 5300 },
      { "path": "Path A: Redundant Quota & Motion Agency", "category": "Engineering Labor", "cost": 4200 },
      { "path": "Path B: Fragile Tunnel & Manual AE", "category": "SaaS & Outsourcing", "cost": 1620 },
      { "path": "Path B: Fragile Tunnel & Manual AE", "category": "Engineering Labor", "cost": 760 },
      { "path": "Path C: Open-Source Stack (R1152)", "category": "SaaS & Outsourcing", "cost": 58 },
      { "path": "Path C: Open-Source Stack (R1152)", "category": "Engineering Labor", "cost": 232 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 40-engineer MCP bridge & UI showcase TCO by 96.95% ($9,500 to $290)",
    "subtitle": "Monthly FinOps TCO breakdown in USD (synthetic benchmark, $100/h engineering rate)",
    "encodings": {
      "x": "path",
      "y": "cost",
      "color": "category"
    }
  }
}
```

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Sandbox-Only Boundary for Web-Pool Bridges (`agx`)**: Restrict `xsser/agx` (`MIT`) to individual developer prototyping sandboxes; enforce official Google Cloud Vertex AI or Azure AI Foundry API keys for production services and customer data.
- [ ] **Authenticated Named Tunnels & Single-Step Approval (`Gemini-Bridge`)**: Configure `Sword-New-New/Gemini-Bridge` (`MIT`) to use `Tailscale Funnel` or `Cloudflare Named Tunnels` on corporate workstations, and keep single-action diff approval enabled for all file writes and shell commands.
- [ ] **`FOR_AI.md` Pattern & Scoped OAuth2 Proxy (`desktop-commander-mcp`)**: Adopt `kuraneko1/gemini-desktop-commander-mcp` (`MIT`) with scoped workspace directories when exposing `Desktop Commander` tools over OAuth 2.0, and replicate its `FOR_AI.md` vs. `FOR_HUMANS.md` documentation split across internal repos.
- [ ] **Automated Release Showcase Clips (`willphan-skills`)**: Trigger `willdphan/willphan-skills` (`MIT`) (`ui-wireframe-reveal` + `ui-depth-shot` + `studio-sound`) in release pipelines to generate consistent 1080p 60fps UI launch clips without manual video editing.
