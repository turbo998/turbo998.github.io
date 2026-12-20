import { createHash } from "node:crypto";
import { performance } from "node:perf_hooks";
import { pathToFileURL } from "node:url";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createRequire } from "node:module";

export const assumptions = Object.freeze({
  calls: 10000, callMinutes: 6, completedShare: 0.3, savedMinutes: 4,
  humanHourly: 40, engineeringHourly: 80, amortizationMonths: 12, quote: null,
});
export const alternatives = Object.freeze({
  livekitSelf: { buildHours: 360, monthlyOpsHours: 60, allocatedInfra: 600 },
  livekitCloud: { buildHours: 300, monthlyOpsHours: 32, allocatedInfra: 0 },
  pipecatSelf: { buildHours: 380, monthlyOpsHours: 56, allocatedInfra: 550 },
  connect: { buildHours: 200, monthlyOpsHours: 20, allocatedInfra: 0 },
});
export function economics(input = {}) {
  const x = { ...assumptions, ...input };
  for (const [key, value] of Object.entries(x)) {
    if (key === "quote" && value === null) continue;
    if (!Number.isFinite(value) || value < 0) throw new RangeError(key);
  }
  if (x.amortizationMonths === 0 || x.completedShare > 1) throw new RangeError("range");
  const minutes = x.calls * x.callMinutes;
  const benefit = x.calls * x.completedShare * x.savedMinutes / 60 * x.humanHourly;
  const candidates = Object.fromEntries(Object.entries(alternatives).map(([key, a]) => {
    const subtotal = (a.buildHours / x.amortizationMonths + a.monthlyOpsHours)
      * x.engineeringHourly + a.allocatedInfra;
    const quoteHeadroom = benefit - subtotal;
    return [key, {
      subtotal, quoteHeadroom, remainingQuoteEnvelopePerMinute: minutes ? quoteHeadroom / minutes : null,
      total: x.quote === null ? null : subtotal + x.quote,
      net: x.quote === null ? null : benefit - subtotal - x.quote,
      breakEvenCompletedShare: x.calls && x.savedMinutes && x.humanHourly
        ? subtotal * 60 / (x.calls * x.savedMinutes * x.humanHourly) : null,
    }];
  }));
  return { classification: "synthetic", inputs: x, minutes, benefit, candidates };
}

const digest = x => createHash("sha256").update(JSON.stringify(x)).digest("hex");
export class BookingBoundary {
  constructor(snapshot = null) {
    this.state = snapshot ? JSON.parse(snapshot) : {
      sessions: {}, receipts: {}, slots: { "site-a:morning": { revision: 7, capacity: 2 } },
    };
  }
  snapshot() { return JSON.stringify(this.state); }
  open(id, principal) {
    if (this.state.sessions[id]) throw new Error("session_exists");
    this.state.sessions[id] = {
      principal: structuredClone(principal), authority: "bot", epoch: 1, speechEpoch: 1,
      transfer: null, intents: {},
    };
  }
  session(id) {
    const s = this.state.sessions[id];
    if (!s) throw new Error("unknown_session");
    return s;
  }
  check(id, actor) {
    const s = this.session(id);
    if (!actor.verified || actor.tenant !== s.principal.tenant ||
      !actor.cases.includes(s.principal.caseId)) throw new Error("unauthorized");
    return s;
  }
  propose(id, actor, slot, revision) {
    const s = this.check(id, actor);
    if (!actor.roles.includes("book") || !s.principal.verified) throw new Error("unverified_customer");
    const payload = { tenant: s.principal.tenant, caseId: s.principal.caseId, slot, revision };
    const hash = digest(payload);
    s.intents[hash] = { payload, confirmed: false };
    return hash;
  }
  confirm(id, actor, hash) {
    const s = this.check(id, actor);
    const intent = s.intents[hash];
    if (!intent) throw new Error("confirmation_mismatch");
    intent.confirmed = true;
  }
  commit(id, actor, hash, epoch) {
    const s = this.check(id, actor);
    if (!actor.roles.includes("book")) throw new Error("forbidden");
    if (s.authority === "frozen" || epoch !== s.epoch ||
      (s.authority === "human" && !actor.roles.includes("operator")))
      throw new Error("stale_authority");
    const intent = s.intents[hash];
    if (!intent?.confirmed) throw new Error("confirmation_required");
    const key = `${s.principal.tenant}:${s.principal.caseId}:${hash}`;
    if (this.state.receipts[key]) return structuredClone(this.state.receipts[key]);
    const slot = this.state.slots[intent.payload.slot];
    if (!slot || slot.revision !== intent.payload.revision || slot.capacity < 1)
      throw new Error("slot_changed");
    slot.capacity--;
    slot.revision++;
    const receipt = { key, bookingId: `B-${Object.keys(this.state.receipts).length + 1}`, payload: intent.payload };
    this.state.receipts[key] = receipt;
    return structuredClone(receipt);
  }
  interruptSpeech(id) {
    this.session(id).speechEpoch++;
  }
  status(id, actor) {
    const s = this.check(id, actor);
    return Object.values(this.state.receipts)
      .filter(r => r.payload.tenant === s.principal.tenant && r.payload.caseId === s.principal.caseId)
      .map(r => structuredClone(r));
  }
  beginHandoff(id, actor, transferId) {
    const s = this.check(id, actor);
    if (s.authority !== "bot") throw new Error("handoff_in_progress");
    s.authority = "frozen";
    s.epoch++;
    s.transfer = { id: transferId, state: "consulting" };
  }
  humanAccepted(id, operator, transferId) {
    const s = this.check(id, operator);
    if (!operator.roles.includes("operator") || !s.transfer || s.transfer.id !== transferId)
      throw new Error("invalid_handoff_ack");
    if (s.transfer.state === "accepted") return s.epoch;
    if (s.transfer.state !== "consulting") throw new Error("invalid_handoff_ack");
    s.transfer.state = "accepted";
    s.authority = "human";
    s.epoch++;
    return s.epoch;
  }
  handoffFailed(id, actor, transferId, knownNotJoined) {
    const s = this.check(id, actor);
    if (!s.transfer || s.transfer.id !== transferId || s.transfer.state !== "consulting")
      throw new Error("invalid_handoff_failure");
    if (!knownNotJoined) {
      s.transfer.state = "uncertain";
      return;
    }
    s.transfer.state = "failed";
    s.authority = "bot";
    s.epoch++;
  }
}
export function fixture() {
  const principal = { verified: true, tenant: "synthetic-a", caseId: "C-17" };
  const actor = { ...principal, cases: ["C-17"], roles: ["book"] };
  const operator = { ...actor, roles: ["book", "operator"] };
  const b = new BookingBoundary();
  b.open("s1", principal);
  const hash = b.propose("s1", actor, "site-a:morning", 7);
  b.confirm("s1", actor, hash);
  return { b, actor, operator, hash };
}
const expectError = (fn, code) => {
  try { fn(); } catch (e) { if (e.message === code) return; throw e; }
  throw new Error(`expected ${code}`);
};
export const scenarios = {
  "confirmed-booking": ({ b, actor, hash }) => {
    if (!b.commit("s1", actor, hash, 1).bookingId) throw new Error("missing_receipt");
  },
  "interrupt-before-result": ({ b, actor, hash }) => {
    b.interruptSpeech("s1");
    b.commit("s1", actor, hash, 1);
    if (b.status("s1", actor).length !== 1) throw new Error("lost_commit");
  },
  "retry-after-reload": ({ b, actor, hash }) => {
    const first = b.commit("s1", actor, hash, 1);
    const restored = new BookingBoundary(b.snapshot());
    if (restored.commit("s1", actor, hash, 1).bookingId !== first.bookingId)
      throw new Error("duplicate_commit");
  },
  "wrong-tenant": ({ b, actor, hash }) => expectError(
    () => b.commit("s1", { ...actor, tenant: "synthetic-b" }, hash, 1), "unauthorized"),
  "caller-id-is-not-identity": ({ b, actor, hash }) => expectError(
    () => b.commit("s1", { ...actor, verified: false }, hash, 1), "unauthorized"),
  "changed-slot": ({ b, actor, hash }) => {
    b.state.slots["site-a:morning"].revision++;
    expectError(() => b.commit("s1", actor, hash, 1), "slot_changed");
  },
  "changed-payload-needs-consent": ({ b, actor }) => {
    const hash = b.propose("s1", actor, "site-a:morning", 8);
    expectError(() => b.commit("s1", actor, hash, 1), "confirmation_required");
  },
  "handoff-fences-old-bot": ({ b, actor, hash }) => {
    b.beginHandoff("s1", actor, "T1");
    expectError(() => b.commit("s1", actor, hash, 1), "stale_authority");
  },
  "known-transfer-failure": ({ b, actor, hash }) => {
    b.beginHandoff("s1", actor, "T1");
    b.handoffFailed("s1", actor, "T1", true);
    b.commit("s1", actor, hash, 3);
  },
  "uncertain-transfer-stays-frozen": ({ b, actor, hash }) => {
    b.beginHandoff("s1", actor, "T1");
    b.handoffFailed("s1", actor, "T1", false);
    expectError(() => b.commit("s1", actor, hash, 2), "stale_authority");
  },
  "operator-ack-is-idempotent": ({ b, actor, operator, hash }) => {
    b.beginHandoff("s1", actor, "T1");
    const epoch = b.humanAccepted("s1", operator, "T1");
    if (b.humanAccepted("s1", operator, "T1") !== epoch) throw new Error("duplicate_ack");
    b.commit("s1", operator, hash, epoch);
    expectError(() => b.commit("s1", actor, hash, epoch), "stale_authority");
  },
  "wrong-transfer-ack": ({ b, actor, operator }) => {
    b.beginHandoff("s1", actor, "T1");
    expectError(() => b.humanAccepted("s1", operator, "T2"), "invalid_handoff_ack");
  },
};
export function demonstrate() {
  const start = performance.now();
  const results = Object.entries(scenarios).map(([name, run]) => {
    run(fixture());
    return { name, expected_invariant_held: true };
  });
  return {
    classification: "local_reference_demonstration_not_product_benchmark",
    measured_at: new Date().toISOString(), total_fixture_wall_ms: performance.now() - start,
    fixture_count: results.length, results,
    limits: "Synthetic trusted claims, in-process sequential transactions, JSON checkpoint reload. No LiveKit, Pipecat, SIP, ASR, network, concurrency, real customer or cloud exercised.",
  };
}

const slug = "2026-12-20-r5-livekit-service-handoff";
const base = "workshops/github-trending-radar";
const escape = s => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const data = (type, value) => `data:${type};base64,${Buffer.from(value).toString("base64")}`;
const theme = `
:root{color-scheme:light;--cp-bg:#f7f4ef;--cp-bg-elevated:#fcfbf8;--cp-surface:#ffffff;--cp-surface-soft:#f5f5f5;--cp-border:#dedede;--cp-border-strong:#919191;--cp-text:#242424;--cp-text-muted:#5c5c5c;--cp-text-soft:#6f6f6f;--cp-accent:#b11f4b;--cp-accent-hover:#9a1a41;--cp-accent-soft:rgba(177,31,75,0.08);--cp-accent-fg:#ffffff;--cp-success:#16a34a;--cp-danger:#dc2626;--cp-warning:#f59e0b;--cp-link:#0078d4;--cp-shadow:0 18px 48px rgba(0,0,0,0.12);--cp-overlay:rgba(255,255,255,0.8);--cp-panel:rgba(255,255,255,0.86);--cp-panel-strong:rgba(255,255,255,0.96);--cp-sheen:rgba(255,255,255,0.55);--cp-highlight:rgba(177,31,75,0.12)}
html[data-theme="dark"]{color-scheme:dark;--cp-bg:#3d3b3a;--cp-bg-elevated:#343231;--cp-surface:#292929;--cp-surface-soft:#2e2e2e;--cp-border:#474747;--cp-border-strong:#5f5f5f;--cp-text:#dedede;--cp-text-muted:#919191;--cp-text-soft:#b0b0b0;--cp-accent:#fd8ea1;--cp-accent-hover:#fb7b91;--cp-accent-soft:rgba(253,142,161,0.14);--cp-accent-fg:#1a1a1a;--cp-success:#4ade80;--cp-danger:#f87171;--cp-warning:#fbbf24;--cp-link:#4da6ff;--cp-shadow:0 18px 48px rgba(0,0,0,0.32);--cp-overlay:rgba(41,41,41,0.88);--cp-panel:rgba(41,41,41,0.72);--cp-panel-strong:rgba(41,41,41,0.96);--cp-sheen:rgba(255,255,255,0.04);--cp-highlight:rgba(253,142,161,0.12)}
`;
export function summarySvg(en, evidence) {
  const text = (x, y, value, cls = "") => `<text x="${x}" y="${y}" class="${cls}">${escape(value)}</text>`;
  const box = (x, y, w, h, title, lines) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" class="box"/>`
    + text(x + 26, y + 52, title, "heading")
    + lines.map((s, i) => text(x + 26, y + 112 + 49 * i, s)).join("");
  const image = (index, x, y, w, h) => {
    const icon = evidence.official_icons[index];
    return `<image x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" href="data:${icon.media_type};base64,${icon.content_base64}"/>`;
  };
  const arrow = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" class="arrow" marker-end="url(#arrow)"/>`;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="3200" height="2300" viewBox="0 0 3200 2300" role="img" aria-labelledby="title desc">
<title id="title">${en ? "After-sales voice booking: selection and business boundaries" : "售后语音预约：选型与业务边界"}</title>
<desc id="desc">${en ? "Proposed architecture; synthetic economics, no vendor benchmark. Official original graphics embedded." : "建议架构；合成成本，不是厂商评测。内嵌官方原始图形。"}</desc>
<style>${theme}
svg{background:var(--cp-bg)}text{font:32px "Segoe UI",Aptos,Calibri,sans-serif;fill:var(--cp-text)}.title{font-size:58px;font-weight:700}.heading{font-size:35px;font-weight:700;fill:var(--cp-accent)}.muted{fill:var(--cp-text-muted);font-size:28px}.box{fill:var(--cp-surface);stroke:var(--cp-border);stroke-width:3}.zone{fill:var(--cp-surface-soft);stroke:var(--cp-border-strong);stroke-width:3}.arrow{fill:none;stroke:var(--cp-accent);stroke-width:5}.small{font-size:27px}
</style><defs><marker id="arrow" markerWidth="12" markerHeight="12" refX="10" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10" fill="var(--cp-accent)"/></marker></defs>
<rect width="3200" height="2300" fill="var(--cp-bg)"/>`;
  s += text(100, 105, en ? "Speech can stop. A booking may still commit." : "说话可以被打断，已提交预约不能靠对话撤销。", "title");
  s += text(100, 174, en ? "ROUND 5 · after-sales service · proposed design, not a product benchmark" : "ROUND 5 · 设备售后服务 · 建议设计，不是产品 benchmark", "muted");
  s += image(0, 2410, 40, 690, 155);
  s += text(100, 255, en ? "Selection: choose the operating gap, then retain one booking source of truth" : "选型：先看企业缺口，四条路径共享一个预约事实源", "heading");
  const cards = en ? [
    ["LiveKit Agents / self-host", ["Custom voice + operations team", "Own media, workers and trunks", "USD 7,800 internal subtotal", "USD 200 external quote headroom"]],
    ["LiveKit Cloud", ["Custom voice; managed boundary", "Enterprise still owns tools", "USD 4,560 internal subtotal", "USD 3,440 quote headroom"]],
    ["Pipecat", ["Existing pipeline/transport assets", "Own transfer and booking adapters", "USD 7,563.33 internal subtotal", "USD 436.67 quote headroom"]],
    ["Amazon Connect Customer", ["Keep managed queues and agents", "Lex V2 + Lambda + gateway", "USD 2,933.33 internal subtotal", "USD 5,066.67 quote headroom"]],
  ] : [
    ["LiveKit Agents / 自托管", ["深度语音定制 + 运维团队", "自己维护媒体、worker、trunk", "内部小计 USD 7,800", "外部报价余量 USD 200"]],
    ["LiveKit Cloud", ["语音定制 + 托管边界获批", "企业仍负责应用、工具与事务", "内部小计 USD 4,560", "外部报价余量 USD 3,440"]],
    ["Pipecat", ["已有管线、处理器与传输资产", "自己接人工与预约适配", "内部小计 USD 7,563.33", "报价余量 USD 436.67"]],
    ["Amazon Connect Customer", ["保留托管队列、坐席与运营", "Lex V2 + Lambda + 预约网关", "内部小计 USD 2,933.33", "报价余量 USD 5,066.67"]],
  ];
  cards.forEach(([title, lines], i) => { s += box(100 + 760 * i, 290, 720, 350, title, lines); });
  s += image(1, 1935, 592, 110, 42) + image(2, 3000, 585, 44, 44)
    + image(3, 2890, 585, 44, 44) + image(4, 2945, 585, 44, 44);
  s += text(100, 699, en ? "SYNTHETIC: 10,000 calls × 30% completion × 4 saved minutes × USD 40/hour = USD 8,000/month" : "SYNTHETIC：10,000 通 × 30% 真正完成 × 省 4 分钟 × USD 40/小时 = 月机会价值 USD 8,000", "small");
  s += text(100, 741, en ? "Unknown external quote Q remains null. Headroom is not net savings or a vendor price." : "外部总报价 Q 未知，仍为 null；余量不是净节省，也不是厂商单价。", "muted");
  s += text(100, 818, en ? "End-to-end boundaries: media access does not authorize a customer case" : "端到端边界：媒体访问权限不等于工单预约权限", "heading");
  for (const [x, w, title] of [
    [100, 790, en ? "External processing boundary" : "外部处理边界"],
    [960, 1000, en ? "Realtime media / workers" : "实时媒体 / worker 区"],
    [2030, 1070, en ? "Enterprise business authority" : "企业业务权限区"],
  ]) {
    s += `<rect x="${x}" y="850" width="${w}" height="760" rx="20" class="zone"/>` + text(x + 26, 908, title, "heading");
  }
  s += box(130, 950, 730, 205, en ? "Customer phone / Web" : "客户电话 / Web", en ? ["Approved SIP carrier / trunk", "Caller ID is not identity"] : ["企业批准 SIP 运营商 / trunk", "来电显示不等于身份核验"]);
  s += box(130, 1270, 730, 230, en ? "Approved STT / LLM / TTS" : "批准的 STT / LLM / TTS", en ? ["Allowlisted egress and retention", "Self-host does not remove egress"] : ["出站 allowlist 与数据保留", "自托管不等于数据完全不出站"]);
  s += box(990, 950, 940, 210, en ? "Media room + agent worker" : "媒体房间 + 代理 worker", en ? ["WebRTC / SIP and WebSocket jobs", "Output epoch only gates speech"] : ["WebRTC / SIP、WebSocket jobs", "speech epoch 只控制旧输出"]);
  s += box(990, 1265, 940, 235, en ? "Private consultation room" : "私有咨询房间", en ? ["Caller hold, operator summary", "Known failure returns; unknown freezes"] : ["客户等待、向人工说明上下文", "已知失败恢复；未知继续冻结"]);
  s += box(2060, 950, 1010, 190, en ? "Identity + booking gateway" : "身份后端 + 预约网关", en ? ["Verified subject / case / consent TTL", "Backend authority epoch fences writes"] : ["核验主体 / 工单 / 确认 TTL", "后端 authority epoch 栅栏"]);
  s += box(2060, 1170, 1010, 190, en ? "Existing scheduling system" : "现有调度系统", en ? ["Capacity CAS + idempotency key", "Atomic booking and receipt"] : ["容量 CAS + 稳定幂等 key", "原子保存预约与回执"]);
  s += box(2060, 1390, 1010, 190, en ? "Audit / outbox / human workspace" : "审计 / outbox / 人工工作台", en ? ["Committed and unresolved requests", "Authenticated transfer-attempt ACK"] : ["已提交回执、未决请求", "绑定 transfer attempt 的认证 ACK"]);
  s += arrow(860, 1035, 990, 1035) + arrow(990, 1400, 860, 1400)
    + arrow(1930, 1035, 2060, 1035) + arrow(2565, 1140, 2565, 1170)
    + arrow(2565, 1360, 2565, 1390) + arrow(1930, 1450, 2060, 1450);
  s += text(100, 1686, en ? "Business sequence: reconcile receipts before handing over authority" : "业务序列：先对账回执，再移交写入权", "heading");
  const steps = en ? [
    ["1. Confirm intent", ["Case / slot / revision / hash"]],
    ["2. Commit or unknown", ["Stable key; query on timeout"]],
    ["3. Caller interrupts", ["Stop speech, not remote work"]],
    ["4. Freeze / consult", ["No new automated writes"]],
    ["5. ACK / reconcile", ["Human owner or safe recovery"]],
  ] : [
    ["1. 确认意图", ["工单 / 时段 / 修订 / hash"]],
    ["2. 提交或状态未知", ["稳定 key；超时查询回执"]],
    ["3. 客户插话", ["停止语音，不撤销远端工作"]],
    ["4. 冻结 / 私有咨询", ["禁止新的自动预约写入"]],
    ["5. ACK / 对账", ["人工 owner 或安全恢复"]],
  ];
  steps.forEach(([title, lines], i) => {
    const x = 100 + 608 * i;
    s += box(x, 1720, 570, 185, title, lines);
    if (i < 4) s += arrow(x + 570, 1810, x + 608, 1810);
  });
  s += box(100, 1960, 3000, 270,
    en ? "Review gates and evidence limits" : "企业评审门禁与证据边界",
    en ? [
      "Framework/media: Apache-2.0. Pipecat: BSD-2-Clause. Covered LiveKit proprietary models have a separate license.",
      "Python prebuilt warm transfer is BETA. No contract, SLA, tenant isolation, speech latency, or vendor price measured.",
      "12 local synthetic fixtures, not product tests. Official original graphics embedded; pinned sources and hashes in JSON.",
    ] : [
      "框架/媒体 Apache-2.0；Pipecat BSD-2-Clause；所覆盖 LiveKit proprietary models 另有 MODEL_LICENSE。",
      "Python 预置 warm transfer 为 BETA；合同、SLA、租户隔离、音频延迟、厂商价格均未验证。",
      "12 个本地合成夹具，不是产品测试。内嵌官方原始图形；固定来源、哈希与完整假设见 JSON。",
    ]);
  return s + "</svg>\n";
}

export function renderArtifacts() {
  const require = createRequire(import.meta.url);
  const { marked } = require("marked");
  const ep = `${base}/evidence/${slug}.json`;
  const evidence = JSON.parse(readFileSync(ep, "utf8"));
  evidence.quantitative_inputs = { classification: "synthetic", assumptions, alternatives };
  evidence.synthetic_economics = economics();
  evidence.local_reference = demonstrate();
  for (const en of [false, true]) {
    const lang = en ? ".en" : "";
    const key = en ? "en" : "zh";
    const md = readFileSync(`${base}/docs/${slug}${lang}.md`, "utf8").replaceAll("\r\n", "\n");
    const title = md.match(/^# (.+)/m)[1];
    const svg = summarySvg(en, evidence);
    writeFileSync(`assets/github-ai-radar-${slug}${lang}.svg`, svg);
    const renderer = new marked.Renderer();
    renderer.link = function(href, title, text) {
      const target = href.startsWith(`${slug}`) && href.endsWith(".md") ? `../docs/${href}` : href;
      return `<a href="${escape(target)}"${title ? ` title="${escape(title)}"` : ""}>${text}</a>`;
    };
    marked.use({ renderer });
    const sections = md.split(/^## /m).slice(1);
    const labels = en
      ? ["Executive decision", "Customer Q&A", "Three views", "Comparison", "Synthetic TCO", "Review checklist"]
      : ["执行决策", "客户 Q&A", "三张图", "横向矩阵", "合成 TCO", "企业清单"];
    const num = (id, label, value, min = 0, max = null) => `<label>${label}<input id="${id}" type="number" min="${min}"${max === null ? "" : ` max="${max}"`} step="any" value="${value}" required></label>`;
    const selector = `<fieldset class="interactive"><legend>${en ? "Selection rules, not vendor scores" : "选型规则，不打厂商分"}</legend><div class="grid">
<label>${en ? "Main gap" : "主要缺口"}<select id="gap"><option value="voice">${en ? "Custom realtime voice" : "定制实时语音"}</option><option value="queue">${en ? "Queues and agent operations" : "队列与坐席运营"}</option><option value="pipeline">${en ? "Existing pipeline assets" : "已有管线资产"}</option></select></label>
<label>${en ? "Can own media/worker operations?" : "能承担媒体/worker 运维？"}<select id="ops"><option value="yes">${en ? "Yes" : "是"}</option><option value="no">${en ? "No" : "否"}</option></select></label>
<label>${en ? "Managed boundary approved?" : "托管边界获批？"}<select id="boundary"><option value="no">${en ? "No / unknown" : "否 / 未知"}</option><option value="yes">${en ? "Yes" : "是"}</option></select></label></div>
<p id="recommendation" class="output" aria-live="polite" role="status"></p></fieldset>`;
    const calc = `<fieldset class="interactive"><legend>${en ? "Synthetic monthly quote sensitivity · USD" : "合成月度报价敏感性 · USD"}</legend><div class="grid">
${num("calls", en ? "Calls/month" : "月通话量", 10000)}${num("minutes", en ? "Minutes/call" : "每通分钟", 6)}${num("share", en ? "Genuine completion %" : "真正完成比例 %", 30, 0, 100)}
${num("saved", en ? "Human minutes saved/success" : "成功一次省人工分钟", 4)}${num("human", en ? "Human USD/hour" : "人工 USD/小时", 40)}${num("engineering", en ? "Engineering/ops USD/hour" : "工程运维 USD/小时", 80)}
${num("amort", en ? "Amortization months" : "摊销月数", 12, 0.01)}
<label>${en ? "Remaining monthly quote Q; blank = unknown" : "外部月总报价 Q；留空 = 未知"}<input id="quote" type="number" min="0" step="any"></label></div>
<p class="notice">${en ? "One common Q is a hypothetical sensitivity, not equal actual vendor quotes. Do not omit consultation legs, models, carrier, storage or support." : "共同 Q 只是敏感性情景，不是各家真实报价。电话、咨询双腿、模型、存储、支持等不得漏算。"}</p>
<p id="calc-error" role="alert"></p><p id="benefit" class="output" role="status" aria-live="polite"></p>
<div class="table-scroll"><table><thead><tr><th>${en ? "Path" : "路径"}</th><th>${en ? "Internal subtotal" : "内部小计"}</th><th>${en ? "Quote headroom" : "报价余量"}</th><th>${en ? "Net after Q" : "减 Q 后净值"}</th></tr></thead><tbody id="cost-rows"></tbody></table></div></fieldset>
<fieldset class="interactive"><legend>${en ? "Inspect sealed local fixtures, not an SDK replay" : "查看封存本地夹具，不运行 SDK"}</legend><label>${en ? "Scenario" : "情景"}<select id="scenario">${evidence.local_reference.results.map(x => `<option>${x.name}</option>`).join("")}</select></label><pre id="scenario-result" aria-live="polite"></pre></fieldset>`;
    let body = "";
    sections.forEach((s, i) => {
      let html = marked(`## ${s}\n${md.split(/^\[L-README\]:/m)[1] ? "[L-README]:" + md.split(/^\[L-README\]:/m)[1] : ""}`);
      if (i === 1) {
        html = html.replace(/<h3[^>]*>(.*?)<\/h3>([\s\S]*?)(?=<h3|$)/g,
          (_, question, answer) => `<details class="faq-item"><summary>${question}</summary>${answer}</details>`);
      }
      if (i === 2) {
        let n = 0;
        html = html.replace(/<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g, (block) => {
          const rendered = evidence.rendered_diagrams?.[key]?.[n++];
          return rendered ? `<div class="diagram mermaid-view"><div class="diagram-light">${rendered.svg_light}</div><div class="diagram-dark">${rendered.svg_dark}</div></div><details><summary>${en ? "Mermaid source" : "Mermaid 源码"}</summary>${block}</details>` : block;
        });
        html = `<div class="diagram summary"><img alt="${en ? "Architecture and selection summary" : "架构与选型摘要"}" src="${data("image/svg+xml", svg)}"></div>` + html;
      }
      html = html.replace(/<table>/g, '<div class="table-scroll"><table>').replace(/<\/table>/g, "</table></div>");
      if (i === 0) html = selector + html;
      if (i === 1) html = `<label class="interactive">${en ? "Search customer questions" : "搜索客户问题"}<input id="faq-search" type="search"></label><p id="faq-count" aria-live="polite" role="status"></p>` + html;
      if (i === 4) html = calc + html;
      if (i === 5) html += `<details><summary>${en ? "Sealed primary-source ledger" : "封存一手来源目录"}</summary>${evidence.sources.map(x => `<p><a href="${escape(x.url)}">${x.id}</a> · ${x.kind} · <code>${x.commit || x.snapshot_pin}</code></p>`).join("")}</details>`;
      body += `<section id="section-${i + 1}">${html}</section>`;
    });
    const js = `
const en=${en}, assumptions=${JSON.stringify(assumptions)}, alternatives=${JSON.stringify(alternatives)}, economics=${economics.toString()};
const names={livekitSelf:"LiveKit self-hosted",livekitCloud:"LiveKit Cloud",pipecatSelf:"Pipecat self-hosted",connect:"Amazon Connect Customer"};
const $=id=>document.getElementById(id), format=x=>x===null?"null":x.toLocaleString(en?"en-US":"zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2});
$("theme").addEventListener("click",()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==="dark"?"light":"dark"});
function selection(){const gap=$("gap").value,ops=$("ops").value,boundary=$("boundary").value;let code=gap==="queue"?"connect":gap==="pipeline"?"pipecat":ops==="yes"?"self":boundary==="yes"?"cloud":"pause";$("recommendation").dataset.path=code;$("recommendation").textContent=({connect:en?"Retain approved Amazon Connect operations; Lex V2/Lambda plus your transaction.":"保留经批准的 Connect 运营；Lex V2/Lambda + 自有事务。",pipecat:en?"Evaluate Pipecat reuse; transport, handoff and transaction ownership still required.":"评估 Pipecat 资产复用；传输、接管和事务仍需 owner。",self:en?"Pilot LiveKit Agents/self-host; media, carrier and model boundaries still need review.":"试点 LiveKit Agents 自托管；媒体、运营商、模型边界仍需评审。",cloud:en?"Evaluate LiveKit Cloud with enterprise gateway; verify contract and data boundary.":"评估 LiveKit Cloud + 企业网关；核验合同与数据边界。",pause:en?"Pause expansion: no operating owner and managed boundary unapproved. Retain human service.":"暂停扩展：无运行 owner 且托管边界未获批；保留人工服务。"})[code]}
for(const id of ["gap","ops","boundary"])$(id).addEventListener("change",selection);selection();
function calculate(){try{for(const id of ["calls","minutes","share","saved","human","engineering","amort","quote"])if(!$(id).checkValidity())throw Error("invalid");const x=economics({calls:Number($("calls").value),callMinutes:Number($("minutes").value),completedShare:Number($("share").value)/100,savedMinutes:Number($("saved").value),humanHourly:Number($("human").value),engineeringHourly:Number($("engineering").value),amortizationMonths:Number($("amort").value),quote:$("quote").value===""?null:Number($("quote").value)});$("calc-error").textContent="";$("benefit").textContent=(en?"Synthetic opportunity value USD ":"合成月机会价值 USD ")+format(x.benefit)+" · "+format(x.minutes)+(en?" voice minutes":" 电话分钟");$("benefit").dataset.value=x.benefit;$("cost-rows").innerHTML=Object.entries(x.candidates).map(([key,v])=>"<tr data-path='"+key+"'><td>"+names[key]+"</td><td>"+format(v.subtotal)+"</td><td>"+format(v.quoteHeadroom)+"</td><td>"+format(v.net)+"</td></tr>").join("");}catch(e){$("calc-error").textContent=en?"Invalid input: use finite nonnegative values, 0–100% completion and positive amortization.":"输入无效：数值须有限且非负，完成率 0–100%，摊销必须大于 0。";$("benefit").textContent="";delete $("benefit").dataset.value;$("cost-rows").innerHTML=""}}
for(const id of ["calls","minutes","share","saved","human","engineering","amort","quote"])$(id).addEventListener("input",calculate);calculate();
$("faq-search").addEventListener("input",()=>{const q=$("faq-search").value.toLocaleLowerCase();let n=0;document.querySelectorAll(".faq-item").forEach(e=>{e.hidden=!e.textContent.toLocaleLowerCase().includes(q);if(!e.hidden)n++});$("faq-count").textContent=n+" / 10"});$("faq-search").dispatchEvent(new Event("input"));
const fixtures=${JSON.stringify(evidence.local_reference)};function scenario(){$("scenario-result").textContent=JSON.stringify({classification:fixtures.classification,measured_at:fixtures.measured_at,fixture:fixtures.results.find(x=>x.name===$("scenario").value),limits:fixtures.limits},null,2)}$("scenario").addEventListener("change",scenario);scenario();
`;
    const html = `<!doctype html><html lang="${en ? "en" : "zh-CN"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'">
<title>${escape(title)}</title><script>(()=>{const param=new URLSearchParams(window.location.search).get("scoutTheme");const theme=param||(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",theme);})();</script><style>${theme}
*{box-sizing:border-box}body{margin:0;font:17px/1.75 "Segoe UI",Aptos,Calibri,-apple-system,BlinkMacSystemFont,sans-serif;background:var(--cp-bg);color:var(--cp-text)}main{max-width:1360px;margin:auto;padding:32px 24px}nav,.toc{display:flex;flex-wrap:wrap;gap:16px}a{color:var(--cp-link);overflow-wrap:anywhere}h1{font-size:clamp(30px,4.5vw,52px);line-height:1.2}h2{font-size:30px;color:var(--cp-accent);line-height:1.3}section,header{padding:28px;margin:24px 0;background:var(--cp-surface);border:1px solid var(--cp-border);border-radius:16px}p,li{overflow-wrap:anywhere}.notice{border-left:5px solid var(--cp-accent);background:var(--cp-accent-soft);padding:16px;border-radius:10px}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}fieldset{min-width:0;margin:20px 0;padding:16px;border:1px solid var(--cp-border);border-radius:10px}legend,summary{font-weight:700}label{display:block}input,select,button{font:inherit;padding:9px;border:1px solid var(--cp-border-strong);border-radius:10px;background:var(--cp-surface);color:var(--cp-text);max-width:100%}input,select{width:100%;margin:6px 0 12px}button,summary{cursor:pointer}button:hover{background:var(--cp-accent-soft)}details{padding:16px;border:1px solid var(--cp-border);border-radius:10px;margin:16px 0}details[open]{background:var(--cp-surface-soft)}.output{padding:16px;background:var(--cp-surface-soft);border-radius:10px}pre{max-width:100%;overflow:auto;background:var(--cp-surface-soft);padding:16px;border-radius:10px;font:14px/1.6 Consolas,"Courier New",Courier,monospace}code{font-family:Consolas,"Courier New",Courier,monospace;overflow-wrap:anywhere}table{border-collapse:collapse;width:100%;font-size:15px}th,td{padding:12px;border-bottom:1px solid var(--cp-border);text-align:left;vertical-align:top;min-width:145px}.table-scroll,.diagram{max-width:100%;overflow:auto}.diagram{margin:20px 0;border:1px solid var(--cp-border);background:var(--cp-bg);border-radius:10px}.summary img{width:100%;display:block;min-width:900px;height:auto}.mermaid-view{background:var(--cp-surface)}.mermaid-view svg{display:block;min-width:760px;width:100%;height:auto}.diagram-dark{display:none}html[data-theme=dark] .diagram-dark{display:block}html[data-theme=dark] .diagram-light{display:none}html[data-theme=dark] .mermaid-view{background:var(--cp-bg)}:focus-visible{outline:3px solid var(--cp-accent);outline-offset:3px}[hidden]{display:none!important}@media(max-width:720px){main{padding:20px 14px}section,header{padding:18px}.grid{grid-template-columns:1fr}h1{font-size:32px}}@media print{.interactive,button{display:none}section{break-inside:avoid}}
</style></head><body><main><nav><a href="${slug}${en ? "" : ".en"}.html">${en ? "中文" : "English"}</a><a href="../docs/${slug}${lang}.md">FAQ Markdown</a><a href="../evidence/${slug}.json">${en ? "Sealed evidence" : "封存证据"}</a><a href="../../../assets/github-ai-radar-${slug}${lang}.svg">SVG 3200 × 2300</a><button id="theme" type="button">${en ? "Light / dark" : "浅色 / 深色"}</button></nav>
<header><p>ROUND 5 · COMMIT-PINNED SOURCES · SYNTHETIC TCO · LOCAL REFERENCE ONLY</p><h1>${escape(title)}</h1><p class="notice">${en ? "No cloud deployment, paid inference or product benchmark. Unknown vendor prices, SLA, isolation and audio performance are null. Speech interruption is not booking reversal." : "没有云部署、付费推理或产品 benchmark。厂商价格、SLA、隔离与音频性能未知值为 null。停止语音不等于撤销预约。"}</p><p><code>${evidence.repository_commit}</code></p><div class="toc">${labels.map((label, i) => `<a href="#section-${i + 1}">${i + 1}. ${label}</a>`).join("")}</div></header>${body}</main><script>${js}</script></body></html>\n`;
    writeFileSync(`${base}/deep-dives/${slug}${lang}.html`, html);
  }
  evidence.artifacts = ["", ".en"].flatMap(lang => [
    `${base}/docs/${slug}${lang}.md`, `${base}/deep-dives/${slug}${lang}.html`,
    `assets/github-ai-radar-${slug}${lang}.svg`,
  ]);
  writeFileSync(ep, JSON.stringify(evidence, null, 2) + "\n");
  return evidence.artifacts;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.includes("--render")) console.log(JSON.stringify(renderArtifacts(), null, 2));
  else console.log(JSON.stringify({ economics: economics(), demonstration: demonstrate() }, null, 2));
}
