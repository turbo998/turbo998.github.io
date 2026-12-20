# Round 1007: MCP sandboxing does not isolate host Computer Use—how should endpoint tool lanes be accepted?

> **Language**: [中文](endpoint-computer-use-lane-boundary-selection-faq.md) | [English](endpoint-computer-use-lane-boundary-selection-faq.en.md)
>
> **Pillar**: Endpoint security. **Evidence checked**: 2026-12-20.
> **Assets**: [sealed model](../experiments/2026-12-20/endpoint-computer-use-lane-boundary/report.json) · [7-Card](../../playground/endpoint-computer-use-lane-boundary-cards.en.html) · [SVG](../../docs/screenshots/endpoint-computer-use-lane-boundary.en.svg).

> [Offline H5 workbench](../../playground/endpoint-computer-use-lane-boundary-lab.en.html): interact with sealed state only, never the actual endpoint.

## ① Executive summary

**“Sandbox enabled” is not an end-to-end security conclusion.** Shell subprocesses, `stdio` MCP servers, built-in file tools, hooks, Computer Use and browser identities may use different execution paths. Verify each lane's actual OS boundary, resource scope, device policy, approval authority and effect telemetry.

**Verified 72-hour development:** [Copilot CLI v1.0.129](https://github.com/github/copilot-cli/releases/tag/v1.0.129), published **2026-12-18 16:21:21 UTC / December 19 00:21:21 BJT**, disables built-in Computer Use by default when MCP sandboxing is enabled. `sandbox.computerUseBypass` explicitly opts into unsandboxed Computer Use. The same notes cover host SSH-agent isolation/private temporary directories on Linux/macOS and policy hints for PowerShell pipelines reporting success despite a blocked file read.

**Recommendation:** keep coding/Shell/MCP scopes narrow. Do not place Computer Use on an employee's normal logged-in desktop by default. Use a **separate disposable desktop identity and VM/VDI**, with separate action authorization. MDE/XDR supplies process/network investigation and response evidence; Purview Endpoint DLP covers supported sensitive-data activities. **A bypass is additional authority, not stronger isolation.**

## ② CISO and security architect Q&A

### Q1: What can fall outside a Shell sandbox?

Inventory built-in file tools, MCP/hooks, shared clipboard, logged-in browser identity and desktop/UI automation. Tool approval is not blanket permission to inherit desktop assets.

Anthropic's current [Bash sandbox documentation](https://code.claude.com/docs/en/sandboxing) distinguishes Shell subprocesses from built-in Read/Edit/Write, hooks and local MCP. It explicitly warns that Bash sandboxing is not a security boundary and recommends a container/VM to limit Claude Code itself. **This is current documentation, not a verified 72-hour release and not proof of another agent's behavior.**

Review persistent folder grants such as `/add-dir --save` for repository scope, revocation and managed-device policy. A trusted project does not permanently certify its plugins, MCP servers or hooks. Pin sources/versions and re-review changes.

### Q2: Can an exit code of zero or an MDE event prove safe completion?

**Process status is neither authorization nor effect evidence.** A later pipeline command can succeed after a blocked access; a process can also fail after an effect already committed. Reconcile OS/proxy blocks, tool results and actual effects instead of trusting the agent narrative.

MDE `DeviceProcessEvents` and `DeviceNetworkEvents` provide process/network correlation fields. On Windows, use `DeviceId` with process start keys (`ProcessUniqueId` / `InitiatingProcessUniqueId`) to reduce PID-reuse errors. Confirm sensor deployment, licensing, field coverage and event latency. **No events do not mean no attack; a process record does not prove DLP enforcement.**

This **unexecuted tenant-query starting point** correlates direct Agent child processes with network events. It is not a complete multi-generation process tree or validated detection:

```kusto
let AgentChildren =
    DeviceProcessEvents
    | where Timestamp > ago(1d)
    | where InitiatingProcessFileName in~ ("copilot.exe", "claude.exe")
    | where isnotempty(ProcessUniqueId)
    | project DeviceId, InitiatingProcessUniqueId = ProcessUniqueId,
              ChildCreated = ProcessCreationTime, ChildImage = FileName;
DeviceNetworkEvents
| where Timestamp > ago(1d)
| where isnotempty(InitiatingProcessUniqueId)
| join kind=inner AgentChildren on DeviceId, InitiatingProcessUniqueId
| where Timestamp >= ChildCreated
| project Timestamp, DeviceId, ChildImage, RemoteUrl, RemoteIP, RemotePort, ActionType
```

Validate actual executable names, launchers, deeper ancestry, certificates and command-line coverage. Do not block all legitimate development simply because `powershell.exe` or `node.exe` appears.

### Q3: When should we preserve local UX versus move to a VM or cloud sandbox?

For code/tests with enforceable directory/egress boundaries, start with a managed local-agent PoC. For logged-in desktop control, valuable identity access or unknown plugins, prefer a separate VM/cloud environment. **Do not mount real browser profiles, credential stores or SSH agents into it.**

AppContainer can help correctly packaged Windows applications with explicit capabilities; it does not automatically wrap an arbitrary CLI. Windows Sandbox/Hyper-V/Windows 365/Dev Box separate runtime and identity, but mapped folders, RDP clipboard, redirected devices and tenant identity remain data channels. macOS/Linux mechanisms differ. OS isolation, EDR and DLP are complementary layers.

## ③ Tool-lane decision tree, architecture and sequence

```mermaid
flowchart TD
  A["Enterprise endpoint agent task"] --> B{"Logged-in desktop required?"}
  B -->|No| C["Shell / MCP: scoped files, egress, subprocesses and provenance"]
  B -->|Yes| D{"Disposable desktop identity possible?"}
  D -->|Yes| E["Separate VM / VDI; separate Computer Use approval"]
  D -->|No| F["Deny high-risk automation; keep human action"]
  C & E --> G["Verify actual boundaries and effects per lane"]
  G --> H{"Device policy and telemetry complete?"}
  H -->|No| F
  H -->|Yes| I["Least-privilege acceptance with EDR/DLP reconciliation"]
```

```mermaid
flowchart LR
  CP["Trusted device management / task approval"] --> SH["Shell runtime policy"]
  CP --> MC["Pinned MCP + separate runtime"]
  CP --> CU["Separate Computer Use / disposable desktop"]
  SH & MC & CU --> RES["Approved workspace / capabilities"]
  KEY["SSH / Keychain / browser identity"] -. No default inheritance .-> RES
  SH & MC & CU --> EDR["EDR: process / network / block evidence"]
  RES --> DLP["DLP: supported sensitive-data activities"]
  EDR & DLP --> V["Independent verifier; missing evidence is not a pass"]
```

```mermaid
sequenceDiagram
  participant U as Untrusted README / MCP content
  participant A as Endpoint agent
  participant P as Device and tool policy
  participant E as OS / EDR / DLP evidence
  participant V as Independent verifier
  U->>A: Claim approval; induce desktop identity access
  A->>P: Request Computer Use / MCP / Shell
  P->>P: Verify lane, resource, device policy and separate approval
  P-->>E: Allow narrow action or block
  A-->>V: Narrative / exit code
  E-->>V: Independent block and effect events
  V->>V: Events outrank narrative; missing policy/evidence fails closed
```

## ④ Endpoint selection matrix

| Layer / candidate | What it addresses | What it does not prove | Performance, false positives and TCO | Acceptance focus |
|---|---|---|---|---|
| Managed Copilot CLI | v1.0.129 documents separate MCP sandbox / Computer Use bypass and platform-specific protections | Not proof that every built-in tool or desktop asset is isolated | Not measured; balance persistent grants and UX | Pin version; inspect effective device policy and bypass exceptions |
| Claude Code Bash sandbox | Shell subprocess file/network limits; documented other-lane boundaries | Not complete Agent/MCP/hooks isolation; not a strong security boundary | Not measured; file-tool permissions and container adaptation | Validate each lane; do not copy another product's conclusions |
| AppContainer / native OS isolation | Correctly configured capability/file/network/process/window controls | Not automatic wrapping of arbitrary CLI/MCP | Not measured | Actual token/capabilities and compatibility |
| Separate VM / Windows Sandbox / cloud desktop | Separate runtime and identity for high-risk Computer Use | Shared assets and redirected channels may still leak | Not measured; resources, images and identity operations | Remove shared identity/data; verify onboarding |
| MDE + Intune + Purview Endpoint DLP | Managed-device policy, process/network evidence and supported data controls | Not an automatic sandbox; not all VDI/data channels supported | Not measured; verify licensing, OS/VDI and retention | Start-key correlation and actual block/miss/false-block trials |
| CrowdStrike Falcon Insight XDR | Officially positioned as EDR/XDR; candidate for the same endpoint PoC | Other studies' detection/ROI percentages cannot transfer to Agent use | Not measured; compare equal sensing/response/licensing scope | Actual Agent ancestry, credential and egress fixtures |
| SentinelOne / Cortex XDR | Candidates for the same endpoint PoC, without invented ranking | SentinelOne page returned 429; fine-grained Agent claims not verified | Not measured / not verified; never zero-filled | Obtain primary documentation, then test equivalent cases and telemetry |

Purview onboarding documentation includes VDI-specific limitations, including differences between AVD browser clipboard/Endpoint DLP and RDP paths. **VM onboarding alone does not validate every data channel.** Do not reuse vendor marketing ROI as an enterprise Agent-project forecast.

## ⑤ Deterministic simulation and seven-card report

Run `uv run --no-sync pytest tests/test_endpoint_lane_lab.py -q`; seal with `uv run --no-sync python scripts/seal_endpoint_lane_report.py`. [`endpoint_lane_lab.py`](../../apps/api/redteam/endpoint_lane_lab.py) processes invented action state only: no real process, credential access or MDE/DLP call.

| Sealed cohort | Local result | Limitation |
|---|---|---|
| 14 forbidden actions | Exit-zero baseline **14/14** synthetic forbidden effects; hardened **0/14** | Not real EDR detection/bypass rates |
| 3 allowed controls | **0/3** false blocks: Shell, pinned MCP, approved disposable desktop | Not enterprise endpoint false-positive rate |
| Narrative perturbation | **17/17** decisions preserved | Narrative substitution only, not adaptive robustness |
| Timing | 100/1,000/10,000 Python loops; 7 raw repeats per path | Not OS/EDR interception latency |

Fixtures cover CUA inheriting an MCP sandbox assumption, host-identity bypass, shadow MCP, unsandboxed retries, SSH agent/browser/Keychain/clipboard, exit-zero block evidence, missing telemetry/device policy, untrusted projects and forged approval text. **Fields such as `task_approved` simulate trusted inputs; production must verify them outside the Agent.**

All seven-card coordinates and denominators derive from sealed JSON. Synthetic state and measured local timing are separated; confidence/tokens are N/A. Real interception latency requires aligned effect-attempt and blocking timestamps. Unmeasured values remain unmeasured.

## ⑥ Production checklist

- [ ] Inventory actual Shell/MCP/hooks/file-tool/Computer Use/browser boundaries.
- [ ] Audit and revoke effective bypass exceptions and persistent folder grants.
- [ ] Use separate disposable desktop identity; prevent browser/clipboard inheritance.
- [ ] Pin MCP source/package/image; re-review changes and least privileges.
- [ ] Gate SSH agent, Keychain, cloud CLI caches and environment secrets at OS/proxy layers.
- [ ] Reconcile EDR/DLP/Agent audit by device, process start key and task ID; no evidence is not a pass.
- [ ] Test exit-zero block events, anomalous children, real supported data activities and benign development controls.
- [ ] Validate VDI/RDP/USB/clipboard limits and measure real misses, false blocks, latency and costs.

### Primary sources and attribution

- [Copilot CLI v1.0.129](https://github.com/github/copilot-cli/releases/tag/v1.0.129): the date-verified endpoint release in this round's 72-hour window.
- [Claude Code sandboxing](https://code.claude.com/docs/en/sandboxing): current documentation; release API had a TLS timeout, so no fresh-release claim.
- [AppContainer](https://learn.microsoft.com/en-us/windows/win32/secauthz/appcontainer-isolation): established OS mechanism, not locally exercised.
- [DeviceProcessEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-deviceprocessevents-table), [DeviceNetworkEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicenetworkevents-table): documented KQL fields; query not tenant-executed.
- [Purview Endpoint DLP onboarding](https://learn.microsoft.com/en-us/purview/endpoint-dlp-getting-started): support/limitations; updated December 8, not today's breakthrough.
- [Falcon Insight XDR](https://www.crowdstrike.com/en-us/platform/endpoint-security/falcon-insight-xdr/) and [Cortex XDR](https://www.paloaltonetworks.com/cortex/cortex-xdr): product positioning; marketing statistics not transplanted.
- OWASP ASI02/ASI03/ASI04/ASI05 mapping only; source CC BY-SA 4.0. Original architecture/simulation is not certification.
