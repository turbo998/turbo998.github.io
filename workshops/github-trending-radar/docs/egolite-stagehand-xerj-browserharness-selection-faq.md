# 人机并行 Spaces 智能体浏览器（`citrolabs/ego-lite`）、零凭据泄露自愈网页提取 SDK（`browserbase/stagehand`）、省 `2.7×` Token 的单二进制 Rust 搜索引擎与 MCP（`xerj-org/xerj`）及自编写辅助函数浏览器马具（`browser-use/browser-harness`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 5 / 累计第 1,069 轮 `R1069`）
> **覆盖项目**：[`citrolabs/ego-lite`](https://github.com/citrolabs/ego-lite)（总星 **`★ 26,650`**、`1,497 forks`、`MIT`、JavaScript：专为人类与 AI 智能体并行协作设计的原生浏览器，通过浏览器内部的隔离工作区 **Spaces** 让智能体在后台独立 Space 中复用你的真实登录态高速执行任务，而人类在前台 Space 继续正常办公，彻底终结“智能体抢鼠标焦点、另起独立浏览器丢失登录态”的痛点，并通过 `npx skills add citrolabs/ego-lite` 一键注入 `ego-browser` 技能）· [`browserbase/stagehand`](https://github.com/browserbase/stagehand)（总星 **`★ 26,281`**、`1,857 forks`、`MIT`、TypeScript/Python/Go：Browserbase 开源的浏览器智能体 v4 SDK，提供三大核心原语：**`observe()`** [仅返回真实 DOM 选择器，让账号密码通过本地 `page.locator().fill()` 直接填入而**绝不经过大模型上下文**]、**`act()`** [当目标网站改版表单时自动自愈执行] 与 **`extract()`** [基于 Zod v4 / Pydantic 的强类型 Schema 结构化数据抽取]，支持 `./browser-data` 持久化登录 Cookie）· [`xerj-org/xerj`](https://github.com/xerj-org/xerj)（总星 **`★ 25,586`**、`1,395 forks`、`Apache-2.0`、Rust：免 JVM 的单二进制 Rust AI 原生搜索引擎、Elasticsearch 兼容替代品 [通过 **`1,448 / 1,458` 项 ES-YAML 一致性测试（`0 failed`）**]、`/_memory` 智能体记忆服务与原生 MCP Server；公开基准显示在代码检索中比 `grep` 驱动的智能体节省 **`2.7×` 输出 Token** [同样 `16/16` 满分通过]，其离线纯 CPU 模型 `XERJ Query-1` 延迟仅 **`220 ms P50`**、每百万次问答 CPU 成本仅 **`$42`**，在 160 题事实问答中仅错 **1 题** [对比 Opus 5.5 RAG 错 9–15 题]）· [`browser-use/browser-harness`](https://github.com/browser-use/browser-harness)（总星 **`★ 19,409`**、`1,930 forks`、`MIT`、Python：`Browser Use` 核心引擎马具，支持通过 CDP 连接真实已登录 Chrome，并在任务执行过程中由智能体实时把缺失的页面操作编写沉淀进 `agent-workspace/agent_helpers.py`，让后续同类任务退化为确定性 Python 函数调用）
> **核心场景**：企业在落地 Web 业务流自动化、跨系统数据抽取与代码/日志知识检索时，普遍面临四大痛点：**① 办公电脑上跑浏览器 Agent 时会抢占当前窗口焦点打断员工工作，而另起无头浏览器又没有企业内网登录态；② 让大模型直接执行网页登录极易把明文密码写入 Prompt 日志，且网页前端一改版传统 XPath/CSS 脚本就全线崩溃；③ 部署传统 Elasticsearch/OpenSearch 集群不仅需要沉重的 JVM 内存开销，而且编码 Agent 用 `grep` 盲搜代码库会浪费近 3 倍输出 Token；④ 通用浏览器 Agent 每次面对同一内部网站都要重新推理点击步骤，越跑越慢且无法积累确定性脚本**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 45 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要在员工办公 Mac/Windows 上让 AI 智能体共享真实浏览器登录态并行干活，同时绝不抢占员工当前的浏览标签页与鼠标焦点** ➔ 选 **[`citrolabs/ego-lite`](https://github.com/citrolabs/ego-lite)（`★ 26,650`，`1,497 forks`，`MIT`）**。
   - **通俗原理**：传统 CDP 桥接工具要么跟你抢同一个前台窗口，要么新开一个完全没登录过的空白 Chrome。`ego-lite` 从浏览器底层引入了 **Spaces（隔离空间）**——你在自己的 Space 里正常看文档写邮件，智能体通过 `ego-browser` 技能在同一个浏览器的专属 Space 里复用你的 Cookie 后台跑自动化，互不干扰。
2. **需要在 TypeScript / Python / Go 生产代码中编写“密码绝不进大模型、网页改版能自愈、返回数据带强类型校验”的企业级浏览器采集与操作流水线** ➔ 选 **[`browserbase/stagehand`](https://github.com/browserbase/stagehand)（`★ 26,281`，`1,857 forks`，`MIT`）**。
   - **通俗原理**：`Stagehand` 把自然语言与确定性 Playwright 代码完美融合：先用 `stagehand.observe("find the password input")` 让模型找出选择器，再用原生 `page.locator(selector).fill(process.env.APP_PASSWORD)` 本地填入密钥（**密码零 LLM 暴露**）；日常点击用自愈 `act()`，数据拉取用 Zod/Pydantic 强校验 `extract()`。
3. **需要用一个零 JVM、零配置的 Rust 单二进制文件替代臃肿的 Elasticsearch 集群，并为编码智能体节省 `2.7×` 检索输出 Token** ➔ 选 **[`xerj-org/xerj`](https://github.com/xerj-org/xerj)（`★ 25,586`，`1,395 forks`，`Apache-2.0`）**。
   - **通俗原理**：单二进制集齐了 `BM25 + kNN 向量 + 混合检索`、`/_memory` 智能体记忆、原生 MCP Server 与 `llms.txt` 支持，并通过了 `1,448/1,458` 项 Elasticsearch YAML 官方兼容测试（`0 failed`）。其内置离线 CPU 引擎 `XERJ Query-1` 在无 GPU 下仅需 **`220 ms P50`**（`$42 / 百万次查询`），且让 Coding Agent 比盲目跑 `grep` 少花 **`2.7×` 输出 Token**。
4. **需要让智能体在操控真实 Chrome 完成探索任务的同时，自动把高频操作沉淀为可复用的 Python 辅助脚本（`agent_helpers.py`）** ➔ 选 **[`browser-use/browser-harness`](https://github.com/browser-use/browser-harness)（`★ 19,409`，`1,930 forks`，`MIT`）**。
   - **通俗原理**：普通 Web Agent 跑 100 次同样的任务要调 100 次大模型。`browser-harness`（现已集成进 `browser-use` CLI 与 `--cli-mcp`）在第一次遇到缺失动作时，会自动编写 Python 辅助函数存入 `agent-workspace/agent_helpers.py`，让马具随每次运行越用越快、越用越省 Token。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（Azure AI Search + ACA 浏览器池，Path B）vs 托管 JVM Elasticsearch + 商业爬虫云（Path A）怎么选？

- **四层开源人机共驾浏览器、自愈提取与单二进制混合检索架构（Path C）**：
  1. **人机并行 Spaces 浏览器宿主层 ➔ `citrolabs/ego-lite`**：在桌面端提供带登录态共享且不抢焦点的多 Space 浏览器容器。
  2. **自进化辅助脚本马具层 ➔ `browser-use/browser-harness`**：在探索阶段通过 CDP 驱动浏览器并自动合成 `agent_helpers.py` 领域动作库。
  3. **零凭据暴露与自愈 Schema 提取 SDK 层 ➔ `browserbase/stagehand`**：在核心生产流水线中通过 `observe() + locator.fill() + act() + extract()` 安全执行登录、防改版点击与结构化账单/表单抽取。
  4. **单二进制 Rust 混合检索与 `/_memory` 索引层 ➔ `xerj-org/xerj`**：将抽取到的结构化业务数据、代码库与运行日志实时写入 `XERJ`，以 `220 ms P50` 纯 CPU 延迟向全体智能体暴露 MCP 检索与记忆服务。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业已有 PB 级云端数据湖且需要与 Microsoft Purview / Entra ID 深度绑定的全托管检索服务时，首选 **Azure AI Search + ACA**（45 人团队月均 TCO 约 `$2,450.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业希望**淘汰高成本 JVM Elasticsearch 集群、将编码 Agent 检索输出 Token 削减 `2.7×`、确保自动化登录密码绝不流入大模型上下文、并实现桌面端人机无感并行浏览**时，Path C 可将 45 人团队月度总成本从传统方案（Path A）的 `$9,700.00/月` 降至 **`$300.00/月`**（净省 **`$9,400.00/月`**，降幅 **`96.91%`**）。

### Q2：如何在企业环境中把这四个项目组合落地？

1. **第一步：部署 `xerj` 单二进制替换内部研发与知识库的重量级 ES 节点**：
   - 启动 `xerj` 开启零配置自动索引（Autoindex），对代码库、日志与 JSONL 知识文档建立离线词法（Lexical）+ 可选 `~90 MB` 神经嵌入混合索引，并将原生 MCP 端点与 `/_memory` 挂载至 Claude Code 与 Cursor。
2. **第二步：用 `Stagehand` 编写零密码暴露的生产级数据同步管道**：
   - 在定时同步任务中，使用 `Stagehand` 的 `./browser-data` 持久化会话；首次登录时严格采用 `observe()` 获取选择器 + 本地环境变量 `fill()` 注入凭据，再用 `extract(prompt, zodSchema)` 拉取账单/工单并直接写入 `xerj` 索引。
3. **第三步：在员工桌面部署 `ego-lite` + `browser-harness` 赋能日常交互式任务**：
   - 员工安装 `ego-lite` 并注册 `ego-browser` 与 `browser-use` 技能；当员工让 Agent 处理复杂的内部门户操作时，Agent 在 `ego-lite` 独立 Space 中运行，并通过 `browser-harness` 自动沉淀 `agent_helpers.py` 复用脚本。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **严禁在 `Stagehand` 的 `act()` 字符串中直接拼接账号密码**：许多初级开发者会写出 `stagehand.act(\`type ${password} into password box\`)`，这会直接将明文密码发送给云端 LLM！必须严格遵循 `Stagehand` 官方安全范式：先调 `const { data } = await stagehand.observe("find password input")` 拿到真实 DOM 选择器，再用本地 Playwright `page.locator(data[0].selector).fill(process.env.APP_PASSWORD)` 注入，确保敏感凭据 100% 留在本地进程内存中。
  2. **对 `browser-harness` 自动生成的 `agent_helpers.py` 执行 Git 代码审查**：`browser-harness` 允许智能体在运行期动态编写并导入 `agent_helpers.py`；在企业生产环境中，只应在开发/录制阶段允许自动写入新 Helper，进入生产调度前必须将 `agent_helpers.py` 锁定为只读并纳入 Git PR 审查。
  3. **根据内网硬件条件选择 `xerj` 的默认离线词法嵌入 vs `~90 MB` 神经嵌入**：`xerj` 默认采用完全离线、零下载的词法嵌入器（配合 `XERJ Query-1` 在纯 CPU 上即可跑出 `220 ms P50` 与 `159/160` 准确率）；若需跨语言语义召回，再显式开启可选的 `~90 MB` 神经嵌入器。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 5 (R1069) ego-lite + Stagehand + XERJ + Browser-Harness Architecture](../../../assets/github-ai-radar-2026-12-07-r5-r1069-egolite-stagehand-xerj-browserharness.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业智能体浏览器、抗改版数据提取与AI原生搜索引擎选型"] --> B{"当前团队的核心业务诉求是什么？"}
    B -- "PB级云端托管检索与原生Entra ID文档权限集成" --> C["选用云厂商托管 PaaS<br/>(Azure AI Search + ACA 托管容器池)"]
    B -- "员工电脑上人机共享登录态并行操作网页，且绝不能抢鼠标焦点" --> D["选用 citrolabs/ego-lite<br/>(MIT · ★26,650 · 浏览器内置独立 Agent Spaces + ego-browser 技能)"]
    B -- "生产级网页自动化需密码零LLM暴露、UI改版自愈与Zod强类型提取" --> E["选用 browserbase/stagehand<br/>(MIT · ★26,281 · observe选择器填密 + act自愈 + extract强校验)"]
    B -- "用单二进制无JVM引擎替代Elasticsearch，并省2.7倍代码检索Token" --> F["选用 xerj-org/xerj<br/>(Apache-2.0 · ★25,586 · 1448/1458 ES兼容 + 220ms CPU问答 + /_memory MCP)"]
    B -- "连接真实Chrome并在干活时自动把缺失动作写成可复用Python脚本" --> G["选用 browser-use/browser-harness<br/>(MIT · ★19,409 · 自动合成 agent_helpers.py + browser-use --cli-mcp)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph Desktop["1. 人机并行 Spaces 浏览器层"]
        EGO["citrolabs/ego-lite (MIT · ★26.6k)<br/>隔离 Spaces 共享登录态 · 零焦点抢占"]
    end

    subgraph Evolve["2. 自编写辅助函数马具层"]
        EGO --> BH["browser-use/browser-harness (MIT · ★19.4k)<br/>自动合成 agent_helpers.py · --cli-mcp"]
    end

    subgraph SDK["3. 零泄密自愈提取 SDK 层"]
        BH --> STG["browserbase/stagehand (MIT · ★26.2k)<br/>observe() 零泄密填表 · act() 自愈 · extract() 强校验"]
    end

    subgraph Search["4. 单二进制 Rust 搜索与记忆层"]
        STG --> XRJ["xerj-org/xerj (Apache-2.0 · ★25.5k)<br/>BM25+kNN+/_memory · 省 2.7x Token · 220ms CPU Query-1"]
    end
```

### 3.3 端到端零密码暴露登录、自愈账单抽取与单二进制混合检索时序图

```mermaid
sequenceDiagram
    participant Op as 业务操作员 / 开发者
    participant Ego as citrolabs/ego-lite (Agent Space)
    participant Stg as browserbase/stagehand (v4 SDK)
    participant Har as browser-use/browser-harness (agent_helpers.py)
    participant Xrj as xerj-org/xerj (Rust Search & MCP)

    Op->>Ego: 1. 在后台隔离 Space 启动任务，前台继续正常办公浏览
    Ego->>Stg: 2. 调用 observe() 获取登录框选择器，本地直接 fill(APP_PASSWORD) 确保密码零送入 LLM
    Stg->>Har: 3. 遇到新门户复杂上传组件时，自动编写并固化可复用函数至 agent_helpers.py
    Har-->>Stg: 4. 执行 act() 自愈导航并通过 extract(zodSchema) 提取结构化业务单据
    Stg->>Xrj: 5. 将结构化单据与日志写入 XERJ 单二进制索引 (兼容 ES API 且免 JVM)
    Xrj-->>Op: 6. 以 220ms P50 纯 CPU 速度与 2.7x 更少输出 Token 响应后续智能体精准问答
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `citrolabs/ego-lite` (`★ 26,650`) | `browserbase/stagehand` (`★ 26,281`) | `xerj-org/xerj` (`★ 25,586`) | `browser-use/browser-harness` (`★ 19,409`) | 云厂商托管 PaaS（Azure AI Search + ACA） | 托管 JVM ES + 商业爬虫云（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 支持人机在不同 Space 并行工作的智能体原生桌面浏览器 | 融合 `observe / act / extract` 的防改版多语言浏览器 Agent SDK | 免 JVM 单二进制 Rust 混合搜索引擎、ES 替代品与 `/_memory` MCP | 连接真实 Chrome 并自动编写 `agent_helpers.py` 的自进化马具 | 云原生全托管混合向量检索与弹性容器运行服务 | 重量级 JVM Elasticsearch 集群 + 按量计费商业云浏览器 |
| **核心量化指标** | **`★ 26,650`；浏览器内隔离 Spaces + 共享真实登录态** | **`★ 26,281`；`observe()` 密码零送 LLM + Zod/Pydantic 强校验** | **`★ 25,586`；省 `2.7×` Token；`220ms P50` CPU（`$42/百万次`）；`159/160` 准确** | **`★ 19,409`；自动合成 `agent_helpers.py` + `--doctor` 自检** | 99.9% SLA、Entra ID 权限集成、免底层运维 | JVM 内存高昂、`grep` 浪费 2.7 倍 Token、前端改版脚本即崩 |
| **适用场景** | 员工桌面端人机协同办公、免打断后台网页任务执行 | 企业财务单据自动拉取、抗前端改版 E2E 流程、敏感系统自动登录 | 替代中小型 Elasticsearch、代码库低 Token 精准检索、离线事实问答 | 快速把探索性网页操作固化为确定性 Python 辅助脚本 | 深度绑定 Azure 云底座的大型企业知识检索平台 | 依赖专职运维团队维护重型 ES 集群与脆弱爬虫脚本 |
| **开源协议** | `MIT` | `MIT` | `Apache-2.0` | `MIT` | 商业云服务 | 商业云 / 专有许可 |
| **月度 TCO（45 人团队）** | **四件套合建仅 `$300.00/月`**（`$60.00` 节点/存储 + `2.40h` 维护） | 同左（本地持久化会话免重跑） | 同左（单二进制无 JVM 极省服务器） | 同左（辅助函数复用省去重复 LLM 调用） | **`$2,450.00/月`**（`$1,680.00` 云消费 + `7.7h` 运维） | **`$9,700.00/月`**（`$5,450.00` 集群/SaaS + `42.5h` 排障返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`citrolabs/ego-lite` `★ 26,650`、`browserbase/stagehand` `★ 26,281`、`xerj-org/xerj` `★ 25,586`、`browser-use/browser-harness` `★ 19,409`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`xerj-org/xerj` 的 `2.7×` 输出 Token 节省（`16/16` 任务通过）、`1,448 / 1,458` ES-YAML 一致性测试（`0 failed`）、以及 `XERJ Query-1` 的 `220 ms P50` CPU 延迟、`$42 / 百万次问答` CPU 成本与 `1/160` 错误率（对比 Opus 5.5 RAG 的 `9–15/160`）均引自其官方基准文档。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **45 人企业 AI 检索与 Web 自动化工程团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度 JVM 搜索集群与商业浏览器 SaaS 费 | 月度选择器崩溃修复、`grep` Token 浪费与运维工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：托管 JVM Elasticsearch 集群 + 商业浏览器自动化 SaaS** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`Azure AI Search + ACA`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/月` (`-74.74%`) |
| **Path C：开源四件套 (`ego-lite` + `stagehand` + `xerj` + `browser-harness`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/月` (`-96.91%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`Stagehand` `observe()` 零凭据暴露强制规范】** 在代码审查中是否已建立静态规则：凡涉及密码、Token 或支付信息的表单填写，必须先调用 `stagehand.observe()` 获取选择器再通过本地 `page.locator().fill()` 注入，严禁将敏感环境变量拼入 `stagehand.act()` 提示词？
- [ ] **【`XERJ` 单二进制 ES 兼容性与离线模式验证】** 在使用 `xerj-org/xerj` 替换内部日志/代码检索节点时，是否已验证现有客户端查询在 `1,448/1,458` ES-YAML 兼容范围内，并启用了 `/_memory` MCP 接口替代高损耗的全文 `grep`？
- [ ] **【`browser-harness` 生产环境 `agent_helpers.py` 锁定】** 在开发期通过 `browser-use/browser-harness` 自动生成 `agent_helpers.py` 后，是否在上线 CI/CD 前将其纳入人工 Code Review 并设为只读挂载？
- [ ] **【`ego-lite` 办公终端 Space 权限隔离】** 在员工 Mac/Windows 终端部署 `citrolabs/ego-lite` 时，是否已指导员工将高敏管理后台与日常 Agent 自动化划分在不同 Space 中运行？
