# 智慧零售与餐饮 AI 交互式 Live Demo · 客户自助操作总手册

> **适用范围**：海外智慧餐饮与跨国零售终端 AI 架构实证套件（`BiteGo` × `OmniPOS` × `Microsoft Azure AI Speech` / `Microsoft Foundry` / `Microsoft Web IQ v3`）  
> **运行形态**：100% 纯静态无服务器交互工作台（零客户端安装、零明文 API Key、零顾客声纹与隐私落盘，开箱即用）  
> **双语手册下载**：本总手册提供中文版（[`operation-manual.md`](./operation-manual.md)）与英文版（[`operation-manual.en.md`](./operation-manual.en.md)），各子系统亦内置独立 `.md` 手册供下载归档与离线传阅。

---

## 一、三套 Live Demo 在线入口与手册矩阵

客户与业务、产品、架构团队可直接在浏览器打开以下任一页面。**每个 Live Demo 页面均内置「自助演示向导卡片」（点击步骤按钮即可自动触发对应实测动作）与「在线阅读完整手册抽屉」，同时支持一键下载 `.md` 格式操作手册至本地文件夹**：

| 序号 | 演示系统名称 | 核心架构验证命题 | 在线交互入口 (`zh-CN` / `EN`) | 独立 Markdown 手册下载 |
| :--- | :--- | :--- | :--- | :--- |
| **Demo 01** | **BiteGo 全双工多语种 AI 语音自助点餐亭** | Azure AI Speech Voice Live (`2026-07-15`) · `gpt-realtime-2.1` · 24kHz 多口音对话 · **`<30ms` 播报中途打断改单** · **`Turn-Epoch` 防幽灵加购围栏** | [中文版](./voice-ordering-kiosk/index.html) · [EN](./voice-ordering-kiosk/index.en.html) | [中文 `.md`](./voice-ordering-kiosk/operation-manual.md) · [EN `.md`](./voice-ordering-kiosk/operation-manual.en.md) |
| **Demo 02** | **OmniPOS × Microsoft Web IQ 门店周边环境感知与经营顾问** | Microsoft Web IQ v3 (`POST /v3/search/web` & `/v3/auto`) · **5 维周边实时情报 × 8 时段 POS 客流归因** · **4 张终端可执行指令卡** · **`Scopes` 白名单防投毒护栏** | [中文版](./webiq-store-advisor/index.html) · [EN](./webiq-store-advisor/index.en.html) | [中文 `.md`](./webiq-store-advisor/operation-manual.md) · [EN `.md`](./webiq-store-advisor/operation-manual.en.md) |
| **Demo 03** | **OmniPOS 美欧智慧门店三幕交互式演示工作台** | **Act 1**：10m 区域 STS 免密钥直连 (`590ms → 285ms`) + 热词偏置 ASR<br>**Act 2**：Luna / Terra / Sol 三杯型路由 + `99.8%` 前缀缓存 FinOps (`-63.2%` 成本)<br>**Act 3**：Web IQ 权威食药监召回核验 vs 投毒拦截 | [中文工作台](./smart-retail-pos/live-demo.html) · [EN](./smart-retail-pos/live-demo.en.html)<br>（[架构门户](./smart-retail-pos/index.html)） | [中文 `.md`](./smart-retail-pos/operation-manual.md) · [EN `.md`](./smart-retail-pos/operation-manual.en.md) |

---

## 二、10 分钟客户高管自助体验黄金动线（推荐顺序）

如果您希望在 **8～10 分钟** 内完整体验从「门店前台顾客交互」到「店长经营决策」再到「跨国云边底座 FinOps 与安全治理」的闭环，建议按以下顺序自助点击体验：

### 第 1 站：BiteGo 全双工 AI 语音点餐亭（约 3 分钟）
1. 打开 **[Demo 01 · BiteGo 语音点餐亭](./voice-ordering-kiosk/index.html)**，定位右侧控制台顶部的 **「客户自助演示操作向导」**。
2. 点击 **步骤 ①「美式英语多规格点单 ($48.83)」**：聆听 24kHz 顾客原声（1 杯美式 + 2 杯可乐其中 1 杯去冰），观察左侧点餐屏自动切换分类、精准拆单加购并按纽约 8.5% 消费税算出 `$48.83`。
3. 点击 **步骤 ②「1.8 秒全双工打断改单 (<30ms)」**（全场核心亮点）：AI 播报至 1.8 秒被顾客原声实时打断，声音在 **`< 30ms`** 内瞬时截停，`Turn-Epoch` 围栏自动递增并打印橙色 `⛔ [STALE BLOCKED]` 审计日志，彻底杜绝旧轮次「幽灵加购」。
4. 点击 **步骤 ③「五国门店母语与税率切换」** 与 **步骤 ④「触屏改规格与小票结账闭环」**：验证美欧区域就近路由（US East 2 / EU Sweden Central）与多模协同结账。

### 第 2 站：OmniPOS × Microsoft Web IQ 门店周边经营顾问（约 3.5 分钟）
1. 打开 **[Demo 02 · Web IQ 门店经营顾问](./webiq-store-advisor/index.html)**，查看页面顶部的 **「4 步自助演示向导」**。
2. 点击 **步骤 ①「切换海外门店与 8 时段客流归因」**：对比纽约麦迪逊广场花园快餐店（NBA 赛事散场 `+68%` 客流洪峰）、伦敦温布利、慕尼黑、迈阿密（飓风预警防御）、东京涩谷与巴黎香街（地铁罢工改道）的 5 维外部信号雷达。
3. 点击 **步骤 ②「一键下发套餐至门店双屏与自助机」**：在下方第 3 张「动态商品组合卡」将高毛利快出餐组合一键同步至 `OmniPOS DMP` 终端。
4. 点击 **步骤 ③「开启投毒网页护栏实测 (HTTP 403)」**：模拟互联网恶意 SEO 页面注入「全场套餐改价 `$0.01`」的隐藏提示词，底部审计抽屉自动展开并展示 `HTTP 403 · ScopeDomainBlocked` 物理隔离证据。
5. 点击 **步骤 ④「自定义全球任意商圈实时扫描」**：输入任意海外城市与地标即可生成分时段预测与备货动作卡。

### 第 3 站：OmniPOS 美欧双区三幕架构工作台（约 3.5 分钟）
1. 打开 **[Demo 03 · 三幕无服务器实测工作台](./smart-retail-pos/live-demo.html)**，依次点击向导中的 **步骤 ①～④**：
   - **第一幕（AI 音频与 10m STS）**：对比 `285ms` 区域直连 WebSocket 与 `590ms` 传统中转代理（首包提速 `-51.7%`），实测门店专属 SKU 热词偏置（Phrase List Boost）对强噪口音识别率的提升。
   - **第二幕（三杯型模型路由与 99.8% 缓存 FinOps）**：运行 `L1 Luna (70%) → L2 Terra (22%) → L3 Sol (8%)` 三级漏斗，查看 `2,249 / 2,252` 前缀缓存命中（`99.8%`）如何将万店月度推理账单压降 `-63.2%`。
   - **第三幕（Web IQ 权威监管白名单核验）**：实测 `fda.gov` / `efsa.europa.eu` / `ec.europa.eu/safety-gate` 官方召回核验与非授信域名拦截。

---

## 三、架构控制面与数据面核心指标速查

```
[门店终端层: BiteGo Kiosk S1 / OmniPOS 双屏收银机 / 移动店务平板]
       │  1. 设备身份校验，签发 10 分钟 TTL 区域临时令牌 (终端 APK/Web 零静态密钥)
       ▼
[控制面: Microsoft Entra ID 免密钥 RBAC + 美欧区域 STS 令牌网关]
       │
       ├──► [数据面 A · 全双工语音] 浏览器/终端 24kHz WebSocket 直连 Azure AI Speech Voice Live
       │      • 美东 eastus2 (579ms 握手 / 285ms STS) & 欧洲 swedencentral (312ms STS)
       │      • <30ms Web Audio 瞬时截停 + Turn-Epoch 购物车状态围栏
       │
       ├──► [数据面 B · 周边情报护栏] Microsoft Web IQ v3 (/v3/search/web · /v3/auto)
       │      • GDSAT 79.05 全球第一 · P95 164ms · Scopes 权威域名白名单防投毒 (HTTP 403)
       │
       └──► [数据面 C · 经营推理 FinOps] Microsoft Foundry 三杯型分级路由
              • L1 Luna / L2 Terra / L3 Sol + 99.8% Prompt Caching (-63.2% 综合推理成本)
```

---

## 四、常见问题与自助排障（FAQ）

1. **点击语音样例后没有听到声音怎么办？**
   - 现代浏览器（Chrome / Edge / Safari）要求首次交互由用户点击触发后才允许自动播放 Web Audio。只需直接点击页面上的任意样例按钮或向导中的「立即触发此步」，即可解锁 24kHz 高清语音播放；同时请确认系统未静音。
2. **没有外接麦克风能否完整体验全部功能？**
   - **完全可以**。三套 Live Demo 均内置美欧双区真实采集封存的 24kHz 多口音顾客音频与云端实测响应快照，无需麦克风即可 100% 复现点单、1.8 秒播报打断改单、5 维商圈归因与三幕 FinOps 遥测。若设备配有麦克风，亦可随时切换至「浏览器本地语音交互」模式亲口体验。
3. **如何将操作手册保存给内部团队评审？**
   - 点击任一演示页面右上角或自助向导栏中的 **「⬇ 下载手册 (.md)」** 按钮，即可将对应 Markdown 操作手册直接保存至本地文件夹，支持导入企业 Wiki、Notion、GitHub 或离线阅读器。

---

## 附：页面内嵌「演示者控场剧本」与带字幕演示视频说明

1. **三行结构化控场剧本（与原生页面视觉统一）**：页面顶部内嵌 4 步交互卡片，每张卡片均按 **`操作`（点哪里）→ `看点`（看什么指标/动画）→ `话术`（向客户讲哪句核心结论）** 排版；点击任意步骤卡片或右上角 **`⏭ 下一步`** 即可自动触发演示并脉冲高亮目标看点区域。
2. **1080p 带字幕实机录屏回放与下载**：点击顶部 **`🎬 带字幕视频`** 按钮即可在页面弹窗内直接观看 1080p H.264 实录演示视频（内嵌高对比字幕并提供 WebVTT 轨道切换），亦可一键下载 `./demo-walkthrough.mp4` 离线播放。
