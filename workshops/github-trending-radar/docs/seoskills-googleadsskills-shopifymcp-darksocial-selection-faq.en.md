# Google Search Console SEO Skills (`Ryze-AI-Adgent/seo-skills`), Google Ads & PMax Audit Skills (`Ryze-AI-Adgent/google-ads-skills`), Shopify Analytics MCP (`Ryze-AI-Adgent/shopify-mcp`) & Dark Social Time-Series Attribution (`sarwarner/dark-social-attribution`) Selection & Architecture FAQ (2026-12-13 Night Round 22 · R1147)

> **Executive Reader Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)**: Built for Enterprise AI Solution Architects (SAs), E-Commerce & DTC Platform Leads, Growth Engineering Teams, and MarTech Data Architects, this guide evaluates four breakout repositories (all `MIT` or `Unlicense`) from the 2026-12-13 GitHub radar spanning **automated GSC technical SEO auditing, Google Ads Smart Bidding/PMax diagnostics, privacy-first Shopify cohort analytics, and unattributed dark-social traffic reconstruction**:
> 1. **`Ryze-AI-Adgent/seo-skills`** (`★ 286`, `0 forks`, `29★/day`, `MIT`, `Python`): Claude skills for Google Search Console (`GSC`) audits, traffic-drop root-cause diagnosis, indexing inspection, and keyword research;
> 2. **`Ryze-AI-Adgent/google-ads-skills`** (`★ 274`, `0 forks`, `27★/day`, `MIT`, `Python`): Google Ads Claude skills for account audits, negative search-term mining, Smart Bidding diagnostics, Performance Max (`PMax`) channel breakdown, and monthly budget pacing;
> 3. **`Ryze-AI-Adgent/shopify-mcp`** (`★ 272`, `0 forks`, `27★/day`, `MIT`, `Python`): A Shopify MCP server and 5 Claude skills to analyze Shopify orders, refunds, repeat-purchase customer cohorts, discount cannibalization, and SKU profitability—including a built-in **offline CSV path**;
> 4. **`sarwarner/dark-social-attribution`** (`★ 280`, `24 forks`, `35★/day`, `Unlicense`, `Python`): A Claude Code Skill that reconstructs unattributed ("dark social") traffic, branded-search lift, and conversion spikes from indirect time-series signals when UTM tracking systematically under-reports.

![2026-12-13 Night Round 22 R1147 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r22-r1147-seoskills-googleadsskills-shopifymcp-darksocial.svg)

---

## ① 📌 Executive Summary (TL;DR Selection Verdict)

1. **Reconstructing "Dark Social" Lift vs. Naive Last-Click UTM Attribution**:
   - **Choose `sarwarner/dark-social-attribution` (`Unlicense`)** when high-intent distribution across X/Twitter, Discord, Telegram, private Slack/WeChat communities, newsletters, and podcasts gets stripped of UTM parameters and misclassified as `Direct` or claimed by branded search ads. It correlates timestamped content events against baseline traffic anomalies to quantify **dark lift**, **response lag**, and **attribution confidence**.
2. **Full-Funnel Search & Paid Acquisition Auditing (`GSC` + `Google Ads PMax`)**:
   - **Combine `Ryze-AI-Adgent/seo-skills` (`MIT`) + `Ryze-AI-Adgent/google-ads-skills` (`MIT`)** to audit organic traffic drops and indexing issues in Google Search Console alongside negative keyword mining, Smart Bidding health, and Performance Max (`PMax`) cannibalization in Google Ads.
3. **Privacy-First E-Commerce Cohort & Margin Analytics (`Shopify MCP` + Offline CSV Path)**:
   - **Choose `Ryze-AI-Adgent/shopify-mcp` (`MIT`)** to evaluate net SKU profitability after refunds, discount usage, and repeat-purchase cohort retention—running either via read-only MCP or 100% locally via its **offline CSV path** without paying `$1,000+/mo` for commercial attribution SaaS (`Triple Whale` / `Northbeam`).
4. **FinOps 45-Person Team Quantitative ROI (`R1147`)**:
   - Replacing **Path A (`$9,700.00/mo`: expensive commercial attribution SaaS + ad-agency tooling markups + manual spreadsheet stitching)** with **Path C (`$300.00/mo`: `seo-skills` + `google-ads-skills` + `shopify-mcp` + `dark-social-attribution`)** yields **`$9,400.00/mo` in net savings (`-96.91%`)**.

---

## ② 🎯 Architect & Customer Soul-Searching Q&A

### Q1: Why does standard UTM tracking systematically fail on modern social/community channels, and how does `sarwarner/dark-social-attribution` recover the signal?

- **The Structural Blind Spot of UTM Tracking**:
  - When a buyer sees a product mentioned in a private Slack workspace, Discord server, Telegram channel, WeChat group, or podcast, they rarely click a tracked link and convert in the same in-app browser session. Instead, they search the brand name hours later on desktop or type the URL directly.
  - Consequently, last-click UTM dashboards credit `Direct` or allow Google Ads `Performance Max` (`PMax`) branded campaigns to take credit for organic community lift.
- **How `sarwarner/dark-social-attribution` (`★ 280`, `Unlicense`) Works**:
  - Correlates timestamped distribution events against de-seasonalized baseline time series of direct traffic, branded search queries, and conversions to estimate **dark lift**, **response lag distributions**, and **confidence intervals** without overclaiming causality.

### Q2: How do `seo-skills`, `google-ads-skills`, and `shopify-mcp` connect acquisition metrics to true net contribution margin?

- **Stage 1 — Organic Baseline & Indexing (`seo-skills`, `★ 286`, `MIT`)**: Diagnoses Google Search Console traffic drops, unindexed URLs, and branded vs. non-branded query trends.
- **Stage 2 — Paid Waste Elimination (`google-ads-skills`, `★ 274`, `MIT`)**: Audits Google Ads search terms to flag wasted spend for negative keyword lists, inspects Smart Bidding and PMax asset performance, and tracks monthly budget pacing.
- **Stage 3 — Post-Refund Cohort Profitability (`shopify-mcp`, `★ 272`, `MIT`)**: Bridges the gap between top-of-funnel ROAS and real bottom-line profit by analyzing Shopify orders, refund rates, discount code erosion, and customer repeat-purchase cohorts—supporting both live MCP queries and an **offline CSV path**.

### Q3: How can enterprise teams use the `Ryze-AI-Adgent` skills without vendor lock-in or data leakage?

- **100% Standalone `MIT` Execution**:
  - Although the READMEs note optional Ryze AI platform access, all three repositories (`seo-skills`, `google-ads-skills`, `shopify-mcp`) are released under the **`MIT` License** and support local CSV exports or direct read-only merchant API credentials—allowing enterprises to run every audit locally inside Claude Code or Cursor with zero external SaaS dependency.

---

## ③ 🧭 Visual Architecture & Selection Diagrams

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise Growth, SEO/SEM Auditing, Shopify Analytics & Attribution"] --> Q1{"What is the primary diagnostic question?"}
    Q1 -->|"Why did organic traffic drop / why aren't pages indexed?"| SEONode["Adopt Ryze-AI-Adgent/seo-skills (MIT)<br/>Google Search Console audit, indexing & keyword skills"]
    Q1 -->|"Where is Google Ads / PMax wasting budget?"| AdsNode["Adopt Ryze-AI-Adgent/google-ads-skills (MIT)<br/>Negative keywords, Smart Bidding, PMax & budget pacing"]

    Q1 -->|"Which SKUs & cohorts are truly profitable after refunds?"| ShopNode["What is your data governance posture?"]
    ShopNode -->|"Air-gapped / zero third-party cloud uploads"| PickShopCSV["✅ Ryze-AI-Adgent/shopify-mcp (MIT)<br/>Use built-in Offline CSV Path for local cohort & refund math"]
    ShopNode -->|"Live read-only store queries in Claude"| PickShopMCP["✅ shopify-mcp Read-Only API Token via MCP"]

    Q1 -->|"How much lift came from unlinked community/social posts?"| DarkNode["Adopt sarwarner/dark-social-attribution (Unlicense)<br/>Time-series anomaly correlation for dark lift & lag"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph OrganicDark["① Organic & Dark Social Attribution Plane"]
        GSC["Google Search Console Exports"] --> SEOSkill["seo-skills (MIT)<br/>Traffic Drop & Brand Query Baseline"]
        Events["Community / Podcast / Post Timestamps"] --> DarkSkill["dark-social-attribution (Unlicense)<br/>Dark Lift, Response Lag & Confidence"]
        SEOSkill --> DarkSkill
    end

    subgraph PaidAds["② Paid Search & PMax Audit Plane"]
        GAds["Google Ads Reports"] --> AdsSkill["google-ads-skills (MIT)<br/>Negative Keywords + PMax Audit + Pacing"]
    end

    subgraph CommerceCore["③ Store Cohort & Net Margin Plane"]
        ShopData["Shopify Read-Only API / Offline CSV"] --> ShopMCP["shopify-mcp (MIT)<br/>Orders, Refunds, Discounts & Cohorts"]
    end

    subgraph DecisionLoop["④ True Incrementality & Human Approval Gate"]
        Report["Claude Code Growth Workbench<br/>Net Contribution Margin + Read-Only Guardrails"]
    end

    OrganicDark --> DecisionLoop
    PaidAds --> DecisionLoop
    CommerceCore --> DecisionLoop
```

### 3.3 End-to-End Execution Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Growth as Solution Architect / Growth Lead
    participant SEO as seo-skills (GSC)
    participant Dark as dark-social-attribution
    participant Ads as google-ads-skills
    participant Shop as shopify-mcp (Offline CSV / MCP)

    Growth->>SEO: 1. Audit GSC indexing status, query drops & branded search baseline
    Growth->>Dark: 2. Correlate community/social launch timestamps against traffic & brand-search spikes
    Dark-->>Growth: Return quantified Dark Lift, response lag distribution & confidence intervals
    Growth->>Ads: 3. Audit Google Ads search terms & PMax to strip out cannibalized brand-search credit
    Growth->>Shop: 4. Analyze Shopify orders, refunds, discount usage & repeat cohorts via Offline CSV / MCP
    Shop-->>Growth: 5. Output net contribution margin report & human-reviewed negative keyword changeset
```

---

## ④ 📊 Peer Open-Source vs. Commercial Cloud Selection Matrix

| Dimension | `seo-skills` (★ 286) | `google-ads-skills` (★ 274) | `shopify-mcp` (★ 272) | `dark-social-attribution` (★ 280) | Peer OSS (`PostHog` / Ad-Hoc Pandas Scripts) | Managed SaaS (Triple Whale / Northbeam / Semrush) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Positioning** | Claude skills for GSC audits, traffic drops, indexing & keywords | Claude skills for Google Ads audits, search terms, Smart Bidding & PMax | Shopify MCP + 5 skills for orders, refunds, discounts & cohorts | Claude skill reconstructing unattributed dark-social lift from time series | Product analytics platform / unstandardized notebooks | High-cost commercial attribution & SEO SaaS suites |
| **Best-Fit Scenario** | Automated root-cause diagnosis of organic traffic drops | Daily negative-keyword mining, PMax auditing & monthly budget pacing | Net SKU profitability after refunds/discounts & cohort retention | Measuring ROI of podcasts, Discord/Slack/WeChat communities & viral posts | In-app event funnels / custom data science | Non-technical retail teams with large SaaS budgets |
| **Key Differentiator** | Connects GSC diagnostics directly to coding agents for site fixes | Purpose-built prompts/scripts for Smart Bidding & PMax blind spots | Includes **Offline CSV Path** so merchant order PII stays 100% local | Quantifies dark lift, response lag & confidence without cookies/UTMs | Flexible infrastructure but lacks prebuilt GSC/Ads/Shopify workflows | Turnkey connectors & executive web dashboards |
| **Integration Effort** | Very Low (drop-in Claude skill + GSC export or API) | Very Low (drop-in Claude skill + Google Ads exports) | Very Low (local CSV folder or read-only Shopify MCP server) | Very Low (drop-in skill consuming event timestamps + traffic CSV) | Medium | Low (billed at `$300–$2,500+/mo`) |
| **License** | `MIT` | `MIT` | `MIT` | `Unlicense` (Public Domain) | `MIT` / `Apache-2.0` | Commercial Proprietary SLA |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO & 7-Card Report Summary

> **Provenance & Guardrails**:
> - **GitHub Telemetry (`measured`)**: Captured on 2026-12-13 via GitHub REST API: `Ryze-AI-Adgent/seo-skills` (`★ 286`, `0 forks`, `29★/d`, `MIT`, `stars_today=not_measured`), `Ryze-AI-Adgent/google-ads-skills` (`★ 274`, `0 forks`, `27★/d`, `MIT`, `stars_today=not_measured`), `Ryze-AI-Adgent/shopify-mcp` (`★ 272`, `0 forks`, `27★/d`, `MIT`, `stars_today=not_measured`), and `sarwarner/dark-social-attribution` (`★ 280`, `24 forks`, `35★/d`, `Unlicense`, `stars_today=not_measured`).
> - **FinOps TCO Model (`synthetic`, `independently_reproduced=false`)**: Modeled for a **45-person e-commerce, digital growth, and MarTech data engineering team** at a loaded rate of **`$100.00/h`**, governed by the closed-form identity $\text{Monthly Total} = \text{Infra/SaaS Spend} + (\text{Hours} \times \$100.00)$.

### 5.1 Closed-Form Monthly & Annual FinOps TCO Comparison Table

| Architecture Path | Monthly Infra / Attribution SaaS Spend | Monthly Reporting & Audit Hours | Engineering Labor (`$100.00/h`) | Monthly Total Cost | Annual Total Cost | Net Savings vs. Path A |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A (Baseline: Commercial attribution SaaS [Triple Whale/Northbeam] + agency tool fees + manual spreadsheet stitching)** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | — (Baseline) |
| **Path B (Managed cloud BI dashboard + naive last-click UTM attribution pipeline)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | Saves `$7,250.00/mo` (`-74.74%`) |
| **Path C (Permissive OSS Stack: `seo-skills` + `google-ads-skills` + `shopify-mcp` + `dark-social-attribution`)** | `$60.00` | `2.40h` | `$240.00` | **`$300.00`** | `$3,600.00` | **Saves `$9,400.00/mo` (`-96.91%`)** |

### 5.2 Visual TCO Breakdown Chart

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Attribution SaaS & Manual Excel", "category": "SaaS & Agency Fees", "cost": 5450 },
      { "path": "Path A: Attribution SaaS & Manual Excel", "category": "Engineering Labor", "cost": 4250 },
      { "path": "Path B: Managed Cloud BI Pipeline", "category": "SaaS & Agency Fees", "cost": 1680 },
      { "path": "Path B: Managed Cloud BI Pipeline", "category": "Engineering Labor", "cost": 770 },
      { "path": "Path C: Open-Source Stack (R1147)", "category": "SaaS & Agency Fees", "cost": 60 },
      { "path": "Path C: Open-Source Stack (R1147)", "category": "Engineering Labor", "cost": 240 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 45-person MarTech & commerce analytics TCO by 96.91% ($9,700 to $300)",
    "subtitle": "Monthly FinOps TCO breakdown in USD (synthetic benchmark, $100/h blended rate)",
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

- [ ] **Offline CSV Mode for Sensitive Order PII (`shopify-mcp`)**: Default to the built-in **Offline CSV Path** in `Ryze-AI-Adgent/shopify-mcp` (`MIT`) or scope Shopify API tokens strictly to read-only analytics without customer PII fields.
- [ ] **Dark Social Calibration Before PMax Reallocation (`dark-social-attribution`)**: Run `sarwarner/dark-social-attribution` (`Unlicense`) alongside `seo-skills` (`MIT`) before crediting Google Ads Performance Max for branded-search spikes following community launches or podcast drops.
- [ ] **Post-Refund Net Margin Gating**: Combine `google-ads-skills` spend data with `shopify-mcp` refund and discount cohort analysis so campaigns are evaluated on net contribution margin rather than gross top-line ROAS.
- [ ] **Read-Only Guardrails on Ad Accounts**: Restrict `google-ads-skills` (`MIT`) to read-only reporting and negative-keyword proposal generation; require human approval before applying bid or budget mutations in production Google Ads accounts.
