# 递归自进化经验剧本马具（`greyhaven-ai/autocontext`）、单会话操控多机/容器的安全 MCP 运行时（`uvwt/agentdock`）、SPEC 驱动且支持 `Claude×GLM` 混合车道的开发套件（`modu-ai/moai-adk`）及高德开源 iOS/Android/HarmonyOS 三端 120fps 原生 A2UI 渲染引擎（`AGenUI/AGenUI`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 `2026-12-07` Night Round 34 / 累计第 1,098 轮 `R1098`）
> **覆盖项目**：[`greyhaven-ai/autocontext`](https://github.com/greyhaven-ai/autocontext)（总星 **`★ 1,333`**、`112 forks`、`Apache-2.0`、Python：递归自进化智能体评测与提炼马具 [`uv tool install autocontext==0.19.1`]，针对目标任务对标评测集运行，自动保留有效经验、剔除死胡同，并为下一轮产出可复用的 **Playbooks [经验剧本]、Traces、Datasets 与本地模型微调构件**，内置严格分离的练习搜索上限与独立确认门禁 [Confirmation Gate]）· [`uvwt/agentdock`](https://github.com/uvwt/agentdock)（总星 **`★ 1,313`**、`174 forks`、`Apache-2.0`、Go：安全可控的跨设备 MCP 运行时 [`ghcr.io/uvwt/agentdock`]，让用户在同一个 ChatGPT / Claude / Codex 对话中同时操控本机 Mac、内网主机、云端 VPS 与 Docker 容器，统一执行文件、命令、Git、Skill 与浏览器任务且**不消耗昂贵的云端 Codex 专用编码配额**）· [`modu-ai/moai-adk`](https://github.com/modu-ai/moai-adk)（总星 **`★ 1,266`**、`223 forks`、`Apache-2.0`、Go：单二进制零依赖的 Claude Code 规范驱动 [`SPEC-driven plan/run/sync`] 开发马具，支持 16 种语言、**TRUST 5** 质量门禁、**`v3.2 Factory Mode` [1 个 Leader + N 条独立编号 Lane 车道，每张任务卡在专属 Lane 内跑完 `plan->run->sync` 后自动清空上下文，每条 Lane 最多并发 10 个 Worktree 隔离的 `Agent()` 子智能体]** 以及 **`Claude × GLM` 多模型成本控制** [`moai glm -f` 用低价 GLM 守队列，`moai cc -l` 跑核心编码]）· [`AGenUI/AGenUI`](https://github.com/AGenUI/AGenUI)（总星 **`★ 1,262`**、`177 forks`、`Apache-2.0`、C++：高德 [`genui.amap.com`] 开源的 **iOS 13+ / Android API 21+ / HarmonyOS NEXT API 17+ 三端原生生成式 UI 渲染引擎 [`v1.10.0`]**，完整实现 Google 开源的 **`A2UI v0.9` 协议** [`github.com/google/A2UI`]，基于跨平台共享 C++ 核心与三端原生绘制实现 **120 fps** 丝滑流式卡片/表单/列表/媒体渲染）
> **核心场景**：企业在推进智能体持续自我迭代、跨多台研发机/服务器联合运维、控制长会话 Token 膨胀与 429 限流、以及在移动端（iOS/Android/鸿蒙 NEXT）交付丝滑生成式 UI 时，常遭遇四大痛点：**① 智能体在同一类复杂任务上每次都重新踩一遍相同的死胡同，无法把成功轨迹沉淀为下一轮可读的 Playbook 与微调样本；② 跨本机、测试服与云容器排障需要在多个 SSH 窗口间来回复制粘贴，或白白烧掉昂贵的云端 Codex 沙箱额度；③ 单个 Claude Code 长会话塞入大 SPEC 后，规划、实现、审查历史层层堆积导致上下文爆满或触发单账号 429 限流；④ 在手机 App 里用 WebView 渲染大模型流式卡片掉帧严重，且 iOS、Android、HarmonyOS NEXT 三端组件代码维护成本乘三**。本文以 [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) 为标杆，给出四层企业集成架构、横向选型矩阵与 40 人团队闭合 FinOps TCO 测算。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要让智能体面对任务时围绕评测指标自动试错、淘汰死胡同，并把有效经验沉淀为下一代可直接复用的 Playbook（剧本）、数据集与权重微调资产** ➔ 选 **[`greyhaven-ai/autocontext`](https://github.com/greyhaven-ai/autocontext)（`★ 1,333`，`112 forks`，`Apache-2.0`）**。
   - **通俗原理**：给智能体装上“错题本与进化飞轮”。通过练习集搜索（Practice）与独立确认门禁（Confirmation Gate）双阶段防过拟合，确保每次迭代留下的 Playbook 真实有效。
2. **需要在同一个聊天窗口（ChatGPT / Claude / Codex）里安全受控地跨本机 Mac、内网测试机与云端 VPS 执行命令/Git/浏览器操作，且不消耗昂贵的云端编码沙箱配额** ➔ 选 **[`uvwt/agentdock`](https://github.com/uvwt/agentdock)（`★ 1,313`，`174 forks`，`Apache-2.0`）**。
   - **通俗原理**：多设备统一 MCP 坞站。在每台受管机器或容器里起一个轻量 Go 实例，即可在一个对话里完成“本机改代码 ➔ 内网机跑构建 ➔ 云端 VPS 验日志”的全链路联调。
3. **需要用单二进制 Go 马具开启 `v3.2 Factory Mode`（1 个低成本 GLM Leader 盯队列 + N 条独立 Claude/GLM 车道按卡清空上下文）并执行 SPEC `plan -> run -> sync` 与 TRUST 5 质量门禁** ➔ 选 **[`modu-ai/moai-adk`](https://github.com/modu-ai/moai-adk)（`★ 1,266`，`223 forks`，`Apache-2.0`）**。
   - **通俗原理**：彻底解决长会话“上下文包袱越背越重”与单账号 429 限流。每张卡片独占一条 Lane 跑完规划、执行、同步后立即清空窗口接下一张卡，Leader 挂在便宜的 `moai glm -f` 上零焦虑待命。
4. **需要在 iOS、Android 与 HarmonyOS NEXT（原生鸿蒙）三端用共享 C++ 内核与系统原生控件以 120 fps 流式渲染 Google `A2UI v0.9` 生成式 UI 卡片** ➔ 选 **[`AGenUI/AGenUI`](https://github.com/AGenUI/AGenUI)（`★ 1,262`，`177 forks`，`Apache-2.0`）**。
   - **通俗原理**：高德地图生产级开源引擎。告别卡顿的 WebView，共享 C++ 引擎实时解析大模型增量吐出的 `A2UI v0.9` 协议，在三端原生绘制 120 帧流畅交互卡片、表单与列表。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这套开源四件套（Path C）vs 云厂商托管 PaaS（云端主机舰队管理 + 托管评测台 + 云端移动 BFF，Path B）vs 反复踩死胡同 + 多窗口手工 SSH + 长会话烧爆配额 + 三端重复写卡片 UI（Path A）怎么选？

- **四层开源 SPEC 工厂车道编排、多机受控 MCP 联调、Autocontext 递归经验沉淀与 AGenUI 三端 120fps 原生生成式 UI 架构（Path C）**：
  1. **SPEC 工厂车道与 `Claude × GLM` 混合成本控制层 ➔ `modu-ai/moai-adk`**：通过 `moai glm -f`（Leader）与 `moai cc -l` / `moai glm -l`（Lanes）按卡片隔离上下文并强制执行 **TRUST 5** 质量门禁。
  2. **跨本机、内网与云容器受控执行层 ➔ `uvwt/agentdock`**：通过多实例 MCP 让智能体在真实目标机器上完成跨机文件、命令、Git 与浏览器联调。
  3. **递归自进化评测与 Playbook 提炼层 ➔ `greyhaven-ai/autocontext`**：对智能体执行轨迹做确定性评测与确认门禁（Confirmation Gate）核验，提炼 Playbook 与训练数据。
  4. **iOS / Android / HarmonyOS NEXT 原生 120fps 流式呈现层 ➔ `AGenUI/AGenUI`**：基于 C++ 核心与 Google `A2UI v0.9` 协议在移动端原生渲染智能体流式交互界面。
- **何时优先选云厂商托管 PaaS（Path B）？**
  - 当企业仅管理纯云端同构虚拟机、无需本地开发机联调且移动端仅做简单 H5 嵌页时，可选用云托管套件（40 人团队月均 TCO 约 `$2,400.00/月`）。
- **何时选本轮开源四件套（Path C）？**
  - 当企业需要**通过 `moai-adk` 混合调度 Claude 与 GLM 消除上下文膨胀、用 `AgentDock` 打通多机 MCP 联调、用 `autocontext` 自动提炼防踩坑 Playbook、并用 `AGenUI` 一次接入覆盖 iOS/Android/鸿蒙三端 120fps 原生生成式 UI** 时，Path C 可将 40 人团队月度总成本从传统方案（Path A）的 `$9,500.00/月` 降至 **`$290.00/月`**（净省 **`$9,210.00/月`**，降幅 **`96.95%`**）。

### Q2：如何在企业研发与移动端 AI 交付中把这四个项目组合落地？

1. **第一步：启动 `modu-ai/moai-adk` Factory Mode 与 `greyhaven-ai/autocontext` 经验飞轮**：
   - 运行 `moai glm -f` 启动低成本队列 Leader，按需开启多条 `moai cc -l` 车道执行 `plan -> run -> sync`；每轮任务结束后由 `autocontext` 评测并更新团队共享 Playbook。
2. **第二步：挂载 `uvwt/agentdock` 执行跨设备真机/服务器联调**：
   - 将本地开发机、内网构建服务器与测试容器注册为 `AgentDock` MCP 节点，让车道内的 `Agent()` 子智能体在单次会话中完成跨环境部署与验证。
3. **第三步：在 iOS / Android / HarmonyOS NEXT 客户端集成 `AGenUI/AGenUI` (`v1.10.0`)**：
   - 后端智能体按 Google `A2UI v0.9` 协议流式下发组件描述，三端 App 通过 `AGenUI` 共享 C++ 内核渲染 120fps 原生交互卡片并接入宿主 `ImageLoader` 缓存策略。

### Q3：企业生产落地这四个项目有哪些红线与避坑指南？

- **架构师避坑红线**：
  1. **严禁直接用 `sqlite3` 手工打开猜测路径的 `moai-adk` 数据库（如 `~/.moai/db/todo.db`）**：`moai-adk` 使用按项目哈希隔离的 `~/.moai/db/<project-key>/factory/factory.db`（WAL 模式）；手工用 `sqlite3` 打开错误路径会创建空文件破坏检测，务必使用 `moai paths`、`moai todo list --json` 与 `moai factory status` CLI。
  2. **在 `greyhaven-ai/autocontext` 中严格隔离 Practice 搜索集与 Confirmation 确认门禁**：切勿将确认集（Confirmation Gate）反馈泄漏给自适应搜索循环，否则提炼出的 Playbook 会沦为针对单次测试集的过拟合捷径。
  3. **在 `AGenUI/AGenUI` (`v1.10.0+`) iOS 端必须注册宿主 `ImageLoader`**：自 `v1.10.0` 起 iOS 背景图统一走共享 `ImageLoader` 以支持宿主的缓存与裁剪策略，并在组件销毁时自动取消挂起请求，集成时务必完成 Loader 注入。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 34 (R1098) Autocontext + AgentDock + MoAI-ADK + AGenUI Architecture](../../../assets/github-ai-radar-2026-12-07-r34-r1098-autocontext-agentdock-moaiadk-agenui.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业递归经验提炼、跨设备安全MCP、SPEC工厂车道与三端原生A2UI选型"] --> B{"当前研发或移动端交付的核心瓶颈是什么？"}
    B -- "纯同构云主机管理与简单移动端H5网页，无多机MCP或原生120fps要求" --> C["选用云厂商托管 PaaS<br/>(Cloud Fleet Manager + 托管评测台 + 移动 H5 BFF)"]
    B -- "让智能体围绕评测指标自动试错，淘汰死胡同并沉淀Playbook与数据集" --> D["选用 greyhaven-ai/autocontext<br/>(Apache-2.0 · ★1,333 · v0.19.1 · Practice+Confirmation Gate)"]
    B -- "在单个ChatGPT/Claude/Codex会话中同时操控Mac、内网主机与云容器" --> E["选用 uvwt/agentdock<br/>(Apache-2.0 · ★1,313 · Go多机安全MCP · 免耗云端Codex配额)"]
    B -- "用1个GLM Leader + N条独立Lane按卡清空上下文跑SPEC plan->run->sync" --> F["选用 modu-ai/moai-adk<br/>(Apache-2.0 · ★1,266 · v3.2 Factory Mode · TRUST 5 + Claude×GLM)"]
    B -- "在iOS/Android/HarmonyOS NEXT三端以120fps原生渲染Google A2UI v0.9流式卡片" --> G["选用 AGenUI/AGenUI<br/>(Apache-2.0 · ★1,262 · 高德开源v1.10.0 · 共享C++内核)"]
```

### 3.2 企业端到端集成参考架构图

```mermaid
flowchart LR
    subgraph Factory["1. MoAI SPEC 工厂车道层"]
        MOAI["modu-ai/moai-adk (★1.2k · v3.2)<br/>GLM Leader + Claude Lanes · plan➔run➔sync · TRUST 5"]
    end

    subgraph MultiHost["2. AgentDock 跨机安全 MCP 层"]
        MOAI --> DOCK["uvwt/agentdock (Apache-2.0 · ★1.3k)<br/>单会话统管本地 Mac + 内网主机 + 云端 VPS/容器"]
    end

    subgraph Evolution["3. Autocontext 递归自进化层"]
        DOCK --> AUTO["greyhaven-ai/autocontext (Apache-2.0 · ★1.3k)<br/>确定性评测 + Confirmation Gate ➔ 沉淀 Playbooks"]
    end

    subgraph MobileUI["4. AGenUI 三端 120fps 渲染层"]
        AUTO --> AGEN["AGenUI/AGenUI (Apache-2.0 · ★1.2k)<br/>C++ 核心 · Google A2UI v0.9 ➔ iOS / Android / 鸿蒙 NEXT"]
    end
```

### 3.3 端到端 `MoAI` 车道分发、`AgentDock` 跨机执行、`Autocontext` 剧本提炼与 `AGenUI` 三端流式渲染时序图

```mermaid
sequenceDiagram
    participant Dev as 工程师/移动端用户
    participant Moai as modu-ai/moai-adk (Leader moai glm -f + Lanes)
    participant Dock as uvwt/agentdock (Multi-Device MCP Runtime)
    participant Auto as greyhaven-ai/autocontext (Eval & Playbook Engine)
    participant Agen as AGenUI/AGenUI (iOS/Android/HarmonyOS 120fps)

    Dev->>Moai: 1. 提交 SPEC 任务卡 (/moai gtd)，GLM Leader 将卡片整张派发给空闲 Claude Lane
    Moai->>Dock: 2. Lane 子智能体通过 AgentDock MCP 跨本地 Mac 与云端测试容器执行 plan -> run -> sync
    Dock->>Auto: 3. Autocontext 运行评测与 Confirmation Gate，剔除死胡同并将成功策略写入 Playbook
    Auto->>Agen: 4. 服务端按 Google A2UI v0.9 协议流式下发组件树，AGenUI 在三端原生渲染 120fps 卡片
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `greyhaven-ai/autocontext` (`★ 1,333`) | `uvwt/agentdock` (`★ 1,313`) | `modu-ai/moai-adk` (`★ 1,266`) | `AGenUI/AGenUI` (`★ 1,262`) | 云厂商托管 PaaS（云主机管理 + 托管评测） | 重复踩坑 + 手工 SSH + 三端重写（Path A） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 递归自进化智能体评测、死胡同剪枝与 Playbook/数据集提炼马具 | 跨本地电脑、远程服务器与容器的多设备安全受控 MCP 运行时 | 支持 `v3.2 Factory Mode` 与 `Claude×GLM` 混排的 SPEC 开发马具 | 面向 iOS/Android/HarmonyOS NEXT 的 C++ 原生 `A2UI v0.9` 流式渲染引擎 | 商业云主机运维、云端评测台与移动 WebView 容器 | 每次重犯相同错误、多终端手工切 SSH、长会话爆 Token、三端重复写 UI |
| **核心量化指标** | **`★ 1,333`；双门禁防过拟合 + 自动产出 `Playbooks/Datasets`** | **`★ 1,313`；`1` 个对话统管多台主机/容器 + 省云端编码配额** | **`★ 1,266`；`1` Leader + `N` Lanes × `10` Worktree 子智能体** | **`★ 1,262`；覆盖 `3` 大移动 OS + `120 fps` 原生流式渲染** | 99.9% SLA、免本地额外部署 | Frontier 账号频繁 429、三端 UI 开发工时翻三倍 |
| **适用场景** | 让智能体在重复业务/研发任务上越用越准并积累微调语料 | 在单个 ChatGPT/Claude 会话中跨多机开发、构建与排障 | 多张任务卡并行执行 `plan->run->sync` 且严格控制上下文与模型成本 | 高帧率移动端 AI 助手、车载/出行卡片（iOS + Android + 原生鸿蒙） | 纯云端轻度应用团队 | 缺乏跨机 MCP、车道隔离与跨端原生 A2UI 引擎的团队 |
| **开源协议** | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | 商业云服务 | 闭源 SaaS + 三端手工开发 |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$290.00/月`**（`$58.00` 中继与评测节点 + `2.32h` 维护） | 同左（直接复用现有开发机与容器算力） | 同左（单 Go 二进制零外部依赖，`GLM` 替掉空等开销） | 同左（一套 `A2UI v0.9` 协议直通三端原生渲染） | **`$2,400.00/月`**（`$1,640.00` 云消费 + `7.6h` 运维） | **`$9,500.00/月`**（`$5,250.00` 配额/工具 + `42.5h` 返工） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 基准摘要

> **🛡️ 数据溯源与严谨性声明（Provenance & Quantitative Transparency）**：
> - **一手实测（`measured`）**：本轮四个仓库的 Star、Fork、语言与许可证元数据均通过 GitHub REST API 实时核验（`greyhaven-ai/autocontext` `★ 1,333`、`uvwt/agentdock` `★ 1,313`、`modu-ai/moai-adk` `★ 1,266`、`AGenUI/AGenUI` `★ 1,262`）；`stars_today` 严格标注为 **`not_measured`**。
> - **上游公开报告指标（`anonymized_reported`, `independently_reproduced=false`）**：`greyhaven-ai/autocontext`（`v0.19.1`）的递归 Playbook/Dataset 提炼与 Confirmation Gate，`uvwt/agentdock` 的多设备 MCP 编排，`modu-ai/moai-adk`（`v3.2`）的 Factory Mode（Leader + N Lanes，每条 Lane 最多 `10` 个 `Agent()` 子智能体）、`TRUST 5` 门禁与 `Claude×GLM` 路由，以及高德 `AGenUI/AGenUI`（`v1.10.0`）的 iOS/Android/HarmonyOS NEXT 三端共享 C++ 内核、`A2UI v0.9` 协议与 `120 fps` 原生渲染均引自各项目官方 README 原文。
> - **架构师参数化 TCO 模型（`synthetic`, `independently_reproduced=false`）**：以下 **40 人企业自进化智能体评测、跨机 MCP 运维、SPEC 工厂研发与三端移动生成式 UI 团队**（全载工程时薪 `$100.00/h`）月度 TCO 对比由闭合参数方程计算得出，并由 `tests/radar-integration.cjs` 自动校验：

| 方案路径 | 月度前沿模型超额配额、多机堡垒机 SaaS 与移动端工具支出 | 月度重复踩死胡同重试、手工跨机 SSH 部署与 iOS/Android/鸿蒙三端卡片重写工时 | 工时折算成本 (`$100.00/h`) | **月度总成本 (Monthly TCO)** | **年度总成本 (Annual TCO)** | 相对 Path A 净节省 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A：重复踩死胡同 + 手工多机 SSH + 长会话爆配额 + 三端重写 UI** | `$5,250.00` | `42.5h` | `$4,250.00` | **`$9,500.00`** | `$114,000.00` | 基准 (`0.00%`) |
| **Path B：云厂商托管 PaaS (`云主机舰队 + 托管评测台 + 移动 BFF`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/月` (`-74.74%`) |
| **Path C：开源四件套 (`autocontext` + `agentdock` + `moai-adk` + `AGenUI`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/月` (`-96.95%`)** |

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **【`greyhaven-ai/autocontext` Practice 搜索与 Confirmation Gate 严格分离】** 在使用 `autocontext`（`0.19.1`）提炼智能体 Playbooks 与微调数据集时，是否已配置独立的确认门禁（Confirmation Gate）以防经验规则对单一测试集过拟合？
- [ ] **【`uvwt/agentdock` 多机 MCP 最小权限与代码签名核验】** 在将本地开发机、内网主机与云端容器接入 `AgentDock` 时，是否已校验官方代码签名并按主机角色限制命令与目录访问范围？
- [ ] **【`modu-ai/moai-adk` `v3.2 Factory Mode` 逐车道渐进启动与 CLI 状态读取】** 开启 `moai-adk` Factory Mode 时，是否已遵循“先用 `moai glm -f` 起 Leader、再先起 1 条 `-l` Lane 确认有产出后渐进扩容”的原则，且严禁用 `sqlite3` 直接打开猜测路径？
- [ ] **【`AGenUI/AGenUI` Google `A2UI v0.9` 协议对齐与 iOS `ImageLoader` 注入】** 在 iOS、Android 与 HarmonyOS NEXT 集成 `AGenUI`（`v1.10.0+`）时，是否已统一后端输出为 `A2UI v0.9` 流式协议并在 iOS 端注入共享 `ImageLoader`？
