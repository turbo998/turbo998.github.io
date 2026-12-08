'use strict';
const ui = require('./hub-layout.cjs');

const t = (zh, en, cn) => (zh ? cn : en);
const link = (label, url) => ({ label, url });

function diamondResources(zh) {
  const ceUrl = `workshops/diamond-demos/contoso-fabric/index${zh ? '' : '.en'}.html`;
  const ceStudioUrl = `workshops/diamond-demos/contoso-fabric/fabric-studio${zh ? '' : '.en'}.html`;
  const cePlaybookUrl = `workshops/diamond-demos/contoso-fabric/playbook${zh ? '' : '.en'}.html`;
  const dbxUrl = `workshops/diamond-demos/databricks-fabric/index${zh ? '' : '.en'}.html`;
  const gtrUrl = `workshops/diamond-demos/travel-retail-ops/index${zh ? '' : '.en'}.html`;
  const posH5Url = `workshops/diamond-demos/smart-retail-pos/index${zh ? '' : '.en'}.html`;
  const posLiveUrl = `workshops/diamond-demos/smart-retail-pos/live-demo${zh ? '' : '.en'}.html`;
  const voiceKioskUrl = `workshops/diamond-demos/voice-ordering-kiosk/index${zh ? '' : '.en'}.html`;
  const webiqAdvisorUrl = `workshops/diamond-demos/webiq-store-advisor/index${zh ? '' : '.en'}.html`;
  const m365AgentUrl = `workshops/diamond-demos/copilot-productive-agent/index${zh ? '' : '.en'}.html`;
  const kitchenTriadUrl = `workshops/diamond-demos/contoso-kitchen/supply-chain-triad${zh ? '' : '.en'}.html`;
  const kitchenOpsUrl = `workshops/diamond-demos/contoso-kitchen/index${zh ? '' : '.en'}.html`;
  const kitchenStudioUrl = `workshops/diamond-demos/contoso-kitchen/fabric-studio${zh ? '' : '.en'}.html`;
  const kitchenPlaybookUrl = `workshops/diamond-demos/contoso-kitchen/playbook${zh ? '' : '.en'}.html`;
  const retailFusionUrl = `workshops/diamond-demos/retail-store-agent-fusion/index${zh ? '' : '.en'}.html`;
  const retailFusionSvgUrl = 'workshops/diamond-demos/retail-store-agent-fusion/assets/retail-store-agent-fusion-architecture.svg';
  const hubUrl = zh ? 'zh-diamond.html' : 'diamond.html';
  return [
    {
      id: 'diamond-demo-center',
      track: 'data-infra',
      featured: true,
      stages: ['architecture', 'evaluation', 'demos', 'resources'],
      badge: ['DIAMOND LIVE DEMO CENTER', 'DIAMOND 企业级参考架构演示中心'],
      title: [
        'Diamond Enterprise Live Demos · Consumer Electronics · Zava · Aether · OmniPOS · BiteGo Kiosk · Web IQ Advisor · M365 Copilot 4-Mode · Contoso Kitchen · Retail Store Agent Fusion',
        'Diamond 企业级参考架构演示中心 · 消费电子 · Zava · 寰宇旅购 · 寰宇智店 · BiteGo 语音 · Web IQ 参谋 · M365 Copilot · 高端厨电三单串联 · 全渠道零售 AI 融合工作台'
      ],
      finding: [
        'Pre-integrated Entra ID OBO/B2B + M365 E5/E7 + Fabric IQ + Databricks + Voice Live + Web IQ + AP2 Commerce · 9 Industry Workbenches',
        '预集成 Entra ID OBO/B2B + M365 E5/E7 + Fabric IQ + Databricks + Voice Live + Web IQ + AP2 商务 · 九大行业架构工作台'
      ],
      description: [
        'Solution Architect showcase combining the pre-provisioned Diamond enterprise tenant pattern with nine end-to-end industry PoC workbenches (Consumer Electronics Global Operations on Fabric, Zava Cold-Chain on Databricks × Fabric, Aether Global Travel & Retail AI Operations on Azure Databricks, OmniPOS US & EU Smart Retail Terminal AI Landing Zone, BiteGo Multilingual Full-Duplex AI Voice Ordering Kiosk on Voice Live gpt-realtime-2.1, OmniPOS × Microsoft Web IQ Store Surroundings & Operations Advisor, Zava Commercial Operations × Microsoft 365 Copilot & Agent 365 4-Mode Productive Agent, Contoso Kitchen Microsoft Fabric & Fabric IQ Ontology Suite + Procurement × Planning × Logistics 3-BU Chained S&OP Workbench, and Omnichannel Retail Store Agent × Voice × Web IQ External-Only × Fabric Retailer DW × Databricks Supplier DW × AP2 3-Way Match 5-Act Fusion Workbench) plus a 10-dimension platform selection matrix.',
        '面向解决方案架构师（SA）的企业级参考架构演示专区：拆解预集成的 Diamond 演示环境架构（统一身份透传/B2B 免无痕直连 + 协同办公 + 双湖仓 + Fabric IQ 业务本体 + Voice Live 全双工语音 + Web IQ 实时接地 + AP2 智能体商务），提供消费电子全球运营 × Fabric、Zava × Databricks × Fabric、寰宇旅购 × Databricks AI、寰宇智店美欧跨国智慧门店终端 AI、BiteGo 多语种全双工 AI 语音点餐机、OmniPOS × Microsoft Web IQ 门店周边感知参谋、Zava × Microsoft 365 Copilot & Agent 365 四模式生产力智能体、Contoso Kitchen 高端厨电采购 × 计划 × 物流三单串联沙盘与全渠道零售 Store Agent × Voice × Web IQ 外部实时感知 × Fabric 零售商数仓 × Databricks 供应商数仓 × AP2 三单匹配五幕融合工作台九大实测工作台及选型矩阵。'
      ],
      links: [
        link(['Open Diamond Demo Center', '进入 Diamond 演示中心'], hubUrl),
        link(['Retail Store Agent 5-Act Fusion (PoC 09)', '全渠道零售五幕 AI 融合工作台 (PoC 09)'], retailFusionUrl),
        link(['Contoso Kitchen · 3-BU S&OP Triad (PoC 08)', '高端厨电 · 采购×计划×物流三单串联 (PoC 08)'], kitchenTriadUrl),
        link(['Consumer Electronics × Fabric PoC', '消费电子全球运营 × Fabric 六阶段工作台'], ceUrl),
        link(['Databricks × Fabric PoC', 'Databricks × Fabric 四阶段控制台'], dbxUrl),
        link(['Travel & Retail × Databricks AI PoC', '寰宇旅购（国际旅行零售）× Databricks AI 工作台'], gtrUrl),
        link(['Smart Retail POS AI (H5 + Live Demo)', '跨国智慧门店终端 AI（H5 + 三幕实测台）'], posH5Url),
        link(['BiteGo Voice Ordering Kiosk', 'BiteGo 全双工 AI 语音点餐机'], voiceKioskUrl),
        link(['Web IQ Store Surroundings Advisor', 'Web IQ 门店周边感知参谋'], webiqAdvisorUrl),
        link(['M365 Copilot & Agent 365 4-Mode PoC', 'M365 Copilot 与 Agent 365 四模式智能体'], m365AgentUrl)
      ]
    },
    {
      id: 'diamond-contoso-fabric',
      track: 'data-infra',
      featured: true,
      stages: ['architecture', 'demos', 'resources'],
      badge: ['DIAMOND POC 01 / FABRIC IQ & ONELAKE', 'DIAMOND 参考架构 01 / FABRIC IQ 与 ONELAKE'],
      title: [
        'Consumer Electronics Global Operations × Microsoft Fabric · 6-Stage Enterprise PoC Workbench',
        '消费电子厂商全球业务运营 × Microsoft Fabric · 六阶段参考架构验证工作台'
      ],
      finding: [
        '$135.33M Sell-In · $108.95M OMO Sell-Out · $582K Margin Protected · 15,319 Live Rows',
        '$135.33M Sell-In · $108.95M 全渠道动销 · 保护 $582K 渠道毛利 · 15,319 行实时验算'
      ],
      description: [
        'Global consumer electronics manufacturing & omnichannel operations across 36 channel partners (fictional entity: Contoso Electronics): OneLake Zero-Copy Shortcuts across SAP/POS/DTC, Eventhouse KQL Black Friday 2.8x surge & Rotterdam 11-day vessel delay 48h rebalance, Fabric IQ 10-entity Ontology, OMO Soundbar bundle vs price-protection simulator, Vietnam $162.5K channel-stuffing rebate block, Data/Operations Agent write-back, Fabric Studio artifact explorer, and in-browser DAX/KQL proof console.',
        '覆盖消费电子跨国制造与全球全渠道业务链路（虚拟演示品牌 Contoso Electronics · 36 家核心渠道商）：OneLake 零拷贝跨域挂载 SAP/POS/DTC、Eventhouse KQL 秒级捕捉黑五 2.8x 脉冲与鹿特丹港 11 天延误并触发法德 48h 调拨、Fabric IQ 十实体业务本体、OMO 回音壁捆绑对比直接价保保护 $582K 毛利、拦截越南 $162.5K 压货异动、Data/Ops Agent 审批回写、Fabric 平台架构台以及 15,319 行浏览器端 DAX/KQL 实时核验台。'
      ],
      links: [
        link(['Open 6-Stage Fabric Workbench', '打开消费电子 × Fabric 六阶段工作台'], ceUrl),
        link(['Fabric Studio Explorer', '进入 Fabric 平台架构台'], ceStudioUrl),
        link(['Dual-Screen SA Playbook', '双屏架构演示指南'], cePlaybookUrl),
        link(['Ontology & Margin Simulator', '业务本体与价保推演'], `${ceUrl}#act-4`),
        link(['Live DAX / KQL Proof Lab', 'DAX / KQL 实时核验台'], `${ceUrl}#act-6`)
      ]
    },
    {
      id: 'diamond-databricks-fabric',
      track: 'data-infra',
      featured: true,
      stages: ['architecture', 'evaluation', 'demos', 'resources'],
      badge: ['DIAMOND POC 02 / DATABRICKS × FABRIC', 'DIAMOND 参考架构 02 / DATABRICKS × FABRIC 协同'],
      title: [
        'Zava Cold-Chain Retail × Azure Databricks & Microsoft Fabric · Zero-Copy Coexistence',
        'Zava 全渠道生鲜冷链 × Azure Databricks & Microsoft Fabric · 零拷贝双平台协同工作台'
      ],
      finding: [
        'Unity Catalog 24,024→24,000 Gate · Genie 29.0%→25.9% Root Cause · 0 DBU Direct Lake',
        'Unity Catalog 24,024→24,000 质检 · Genie 追因毛利 29.0%→25.9% · 0 DBU Direct Lake 秒级看数'
      ],
      description: [
        'End-to-end Lakehouse + SaaS BI coexistence: Unity Catalog Bronze/Silver/Gold quality gate, column lineage & 135****8240 dynamic PII masking, AI/BI Genie root-cause drilldown on Kunshan #2 17.3h cold-chain delay vs Jiaxing #1 1,460 donor cases, Mirrored Azure Databricks Catalog in OneLake with 0 DBU Power BI Direct Lake, Lakebase + Teams dispatch write-back, and a 10-dimension Fabric vs Databricks SA selection matrix.',
        '演示“Databricks 重度数据工程 + Fabric 全员 BI 与协同回写”互通架构：Unity Catalog 三层奖牌质检、字段级血缘与 135****8240 动态脱敏、AI/BI Genie 五步追因华东生鲜净利率下滑（定位昆山 2 号仓 17.3h 延误与嘉兴 1 号仓 1,460 箱可调拨库存）、OneLake 零拷贝镜像目录支撑 0 DBU Power BI Direct Lake 秒级看数、Lakebase + Teams 调拨回写，以及 10 维度双平台选型矩阵。'
      ],
      links: [
        link(['Open 4-Stage Coexistence Console', '打开 Databricks × Fabric 四阶段控制台'], dbxUrl),
        link(['Live Zero-InPrivate Gateway & Video', '实机免无痕直连与实录'], `${dbxUrl}#act-live`),
        link(['AI/BI Genie Root-Cause Drilldown', 'AI/BI Genie 五步追因'], `${dbxUrl}#act-2`),
        link(['10-Dimension SA Selection Matrix', '10 维度双平台选型矩阵'], `${dbxUrl}#act-4`)
      ]
    },
    {
      id: 'diamond-travel-retail-ops',
      track: 'data-infra',
      featured: true,
      stages: ['architecture', 'evaluation', 'demos', 'resources'],
      badge: ['DIAMOND POC 03 / DATABRICKS AI/BI · GENIE · AGENT BRICKS', 'DIAMOND 参考架构 03 / DATABRICKS AI/BI · GENIE · AGENT BRICKS'],
      title: [
        'Aether Global Travel & Retail × Azure Databricks · AI Operations Workbench',
        '寰宇旅购 (Aether Global Travel & Retail) × Azure Databricks · 国际旅行零售 AI 运营工作台'
      ],
      finding: [
        '8 Packages NOR Waterfall · 93.3% Quota / 66.53% Margin Alert · ¥1.38M Quota Promo Guardrail · Cross-Border Zero-PII',
        '8 大奢旅免税线净营收 NOR 瀑布 · 93.3% 去化 / 66.53% 净利率预警 · ¥138万配额安全垫促收 · 源端零明文脱敏'
      ],
      description: [
        'Production core foundation (Omnichannel Net Operating Revenue NOR settlement domain + Private Concierge & Service domain with regional gateway HMAC-SHA256 GTR_OID_* zero-PII tokenization into Azure Databricks travel_retail_ops) plus six AI operational scenarios: dual AI/BI Dashboards (8-package Gross-to-NOR deduction waterfall & 6-channel Net Promo ROI), AI/BI Genie NL2SQL root-cause drilldown (GTR-EUR-202609 margin erosion & Private Concierge Group B 27.89% lock dropoff), Agent Bricks 100% Concierge Compliance QA & T-28 Quota Dynamic Promo Supervisor (PASS_GUARDRAIL above ¥29,500 NOR floor + ¥1.38M incremental NOR), normal-browser corporate B2B SSO, on-demand iframe embedding, and 5-chapter 1080p video theater.',
        '基于核心数据底座（全域净营收 NOR 结算域 + 全渠道私域礼宾与客服域，源端网关 HMAC-SHA256 GTR_OID_* 零明文 PII 入湖同步至 Azure Databricks travel_retail_ops）构建六大 AI 智能运营场景：贯通原生 AI/BI 运营双看板（8 大奢旅免税线路净营收扣减瀑布与 6 渠道净营促销比 ROI）、Genie 自然语言即席追因（GTR-EUR-202609 高去化低毛利归因与私域礼宾二组 27.89% 未锁位流失卡点）、Agent Bricks 100% 私域会话合规质检与 T-28 临期配额动态促收策略门禁（守住 ¥29,500 保本 NOR 底线释放 ¥138.07 万增量净营收），并支持正常浏览器免无痕企业主账号直连、页内实机嵌入与 5 章节 1080p 双语字幕实录。'
      ],
      links: [
        link(['Open 6-Scenario Travel Retail Workbench', '打开国际旅行零售 × Databricks 工作台'], gtrUrl),
        link(['Normal-Browser Live & Iframe Embed', '正常浏览器直连与页内嵌入'], `${gtrUrl}#act-live`),
        link(['Agent Bricks QA & Quota Promo Guardrail', 'Agent Bricks 质检与配额促收门禁'], `${gtrUrl}#act-3`)
      ]
    },
    {
      id: 'diamond-smart-retail-pos',
      track: 'data-infra',
      featured: true,
      stages: ['architecture', 'evaluation', 'demos', 'resources'],
      badge: ['DIAMOND POC 04 / AZURE AI SPEECH · 10M STS · STORE FINOPS · WEB IQ', 'DIAMOND 参考架构 04 / AZURE AI 语音 · 10 分钟 STS 直连 · 门店 FINOPS · WEB IQ'],
      title: [
        'OmniPOS Global Smart Retail × Azure AI Speech & Foundry · US & EU Store Terminal AI Landing Zone',
        '寰宇智店 (OmniPOS Global Smart Retail) × Azure AI Speech & Foundry · 美欧跨国智慧门店终端 AI 门户与三幕实测台'
      ],
      finding: [
        '590ms→285ms (-51.7%) 10m STS Direct · 1.7%–2.0% Clean / 5%–10% Noisy WER · 99.8% Prompt Cache (-63.2% Cost) · 42 Verified Snapshots',
        '590ms→285ms (-51.7%) 10 分钟 STS 直连 · 1.7%–2.0% 安静 / 5%–10% 强噪 WER · 99.8% 缓存命中省 63.2% 成本 · 42 组双区实测快照'
      ],
      description: [
        'Paired Solution Architect H5 Reference Portal and 100% serverless 3-Act Interactive Live Demo Workbench for multinational retail POS fleets (fictional entity: OmniPOS Global Smart Retail across Countertop All-in-One POS, Dual-Screen Flagship POS, Mobile Store Tablet POS, Self-Checkout Kiosk, and SmartAssist Screen): US East 2 (omnipos-ai-us-east2, Illinois BIPA zero-voiceprint volatile-RAM ASR) and EU Sweden Central (omnipos-ai-eu-sweden, EU Data Boundary GDPR Art. 9 zero-retention), playable 6-accent WAV audio with Phrase List 2.0 zero-training SKU boosting, L1/L2/L3 multi-tier store FinOps routing (2,249/2,252 cached_tokens = 99.8%), and Web IQ domain-allowlisted grounding blocking poisoned SEO recall/coupon traps.',
        '配套交互式 H5 参考架构方案门户与 100% 无服务器三幕实测演示工作台（虚拟跨国参考企业：寰宇智店 OmniPOS，覆盖桌面全能收银机、旗舰双屏收银终端、手持移动店务终端、自助收银与称重终端及 AI 导购交互屏）：拆解美东（omnipos-ai-us-east2，纯内存零声纹提取豁免 BIPA）与欧盟瑞典中部（omnipos-ai-eu-sweden，EU Data Boundary 零留存满足 GDPR）双区主权架构、6 组多口音真实 WAV 播放与 Phrase List 2.0 动态热词纠偏、门店 L1/L2/L3 三杯型路由叠加 99.8% Prompt 缓存（2,249/2,252 tokens，总成本降 63.2%），以及 Web IQ 权威域名白名单（fda.gov / efsa.europa.eu / rapex.ec.europa.eu）拦截 SEO 投毒与伪造优惠券陷阱。'
      ],
      links: [
        link(['Open H5 Architecture Portal', '打开智慧门店 H5 架构方案门户'], posH5Url),
        link(['Open 3-Act Live Demo Workbench', '进入三幕无服务器实测工作台'], posLiveUrl),
        link(['Act 1 · 10m STS & 6-Accent ASR', '第一幕 · 10 分钟 STS 直连与六口音 ASR'], `${posLiveUrl}#panel-act1`),
        link(['Act 2 · Store POS 3-Tier FinOps', '第二幕 · 门店三杯型路由与 99.8% 缓存'], `${posLiveUrl}#panel-act2`),
        link(['Act 3 · Web IQ Allowlist Guardrail', '第三幕 · Web IQ 权威信源防投毒护栏'], `${posLiveUrl}#panel-act3`)
      ]
    },
    {
      id: 'diamond-voice-ordering-kiosk',
      track: 'data-infra',
      featured: true,
      stages: ['architecture', 'evaluation', 'demos', 'resources'],
      badge: ['DIAMOND POC 05 / AZURE VOICE LIVE · GPT-REALTIME-2.1 KIOSK', 'DIAMOND 参考架构 05 / AZURE VOICE LIVE 全双工语音点餐机'],
      title: [
        'BiteGo Multilingual Full-Duplex AI Voice Ordering Kiosk · Azure AI Speech Voice Live & Turn-Epoch Fence',
        'BiteGo 海外快餐多语种全双工 AI 语音点餐机 · Azure Voice Live 毫秒级打断与状态机防脏写工作台'
      ],
      finding: [
        '579ms US / 812ms EU WSS · <30ms Barge-In Cutoff · 7 Real 24kHz Multi-Accent WAVs · Turn-Epoch Cart Fence',
        '579ms 美东 / 812ms 欧洲直连 · <30ms 硬件级打断截断 · 7 组 24kHz 多口音真实音频 · Turn-Epoch 防旧轮脏写'
      ],
      description: [
        '100% serverless interactive QSR self-ordering kiosk (BiteGo Kiosk S1 · 4-Mic Array across NYC, London, Madrid, Paris, and Berlin) paired with an Azure AI Landing Zone Voice Live Console (api-version=2026-07-15, gpt-realtime-2.1 + azure_semantic_vad + DeepNoiseSuppression): play 7 real 24kHz customer & assistant WAV captures across EN-US, EN-GB, ES-ES, FR-FR, and DE-DE, trigger the 1.8s mid-sentence full-duplex barge-in cutoff (<30ms Web Audio buffer flush), and inspect Turn-Epoch cart fencing blocking stale tool calls.',
        '100% 无服务器可交互海外快餐自助语音点餐机（BiteGo Kiosk S1 四麦阵列，覆盖纽约、伦敦、马德里、巴黎、柏林五国门店）与右侧 Azure Voice Live 架构师控制台（2026-07-15 · gpt-realtime-2.1 + 语义 VAD + 深度降噪）：支持播放 7 组英美西法德 24kHz 真实顾客与模型语音回复、一键触发 1.8 秒播报中途毫秒级全双工打断改单（$48.83 饮品单瞬间截断改单），并实时核验 Turn-Epoch 轮次纪元栅栏拦截旧轮残留购物车写入。'
      ],
      links: [
        link(['Open BiteGo Voice Kiosk PoC', '打开 BiteGo 全双工语音点餐机'], voiceKioskUrl),
        link(['1.8s Full-Duplex Barge-In Demo', '一键触发 1.8 秒全双工打断改单'], `${voiceKioskUrl}#oneClickBargeBtn`),
        link(['7 Multi-Accent 24kHz Clips', '7 组五国多口音 24kHz 实测音频'], `${voiceKioskUrl}#clipGrid`),
        link(['Turn-Epoch Fence Audit Log', 'Turn-Epoch 状态机防脏写日志'], `${voiceKioskUrl}#fenceLog`)
      ]
    },
    {
      id: 'diamond-webiq-store-advisor',
      track: 'data-infra',
      featured: true,
      stages: ['architecture', 'evaluation', 'demos', 'resources'],
      badge: ['DIAMOND POC 06 / MICROSOFT WEB IQ V3 · CATCHMENT RADAR', 'DIAMOND 参考架构 06 / MICROSOFT WEB IQ 门店周边感知参谋'],
      title: [
        'OmniPOS × Microsoft Web IQ · Store Surroundings & Operations Advisor (5-Signal Radar & POS Elasticity)',
        'OmniPOS × Microsoft Web IQ · 海外智慧门店周边感知与智能经营参谋（五维商圈雷达与 POS 归因）'
      ],
      finding: [
        '500m/2km/5km 5-Signal Radar · 6 QSR & Retail Presets + Global Scanner · Scopes Prompt-Injection Guardrail',
        '500m/2km/5km 五维同心圆雷达 · 6 大快餐与便利店预设 + 全球自定义扫描 · Scopes 防提示词注入护栏'
      ],
      description: [
        '100% serverless store catchment intelligence workbench uniting Microsoft Web IQ v3 (/v3/search/web + /v3/auto) and Azure Foundry Responses Grounding across 6 overseas presets (NYC MSG, London Wembley, Paris Republique QSR; Miami Brickell, Berlin Alexanderplatz, SF Moscone Convenience Retail) plus a Custom Global Store Scanner: correlating live sports, concerts, severe weather, disasters, and transit strikes with 8-slot POS baselines, Top-5 SKU DOS alerts, OmniPOS Kiosk/Signage directives, and poisoned-web prompt-injection blocking.',
        '100% 无服务器海外门店商圈情报与经营决策工作台，融合 Microsoft Web IQ v3（/v3/search/web + /v3/auto）与 Azure Foundry 接地推理，覆盖美欧 6 大快餐 QSR 与便利零售门店预设（纽约麦迪逊、伦敦温布利、巴黎共和国广场、迈阿密防飓风、柏林亚历山大广场、旧金山莫斯康）及全球任意城市自定义扫描：将赛事、演唱会、极端天气、灾害与罢工五维信号与 8 时段 POS 客流基线、Top 5 SKU 库存天数预警、自助屏促销推送及防网页投毒注入护栏闭环联动。'
      ],
      links: [
        link(['Open Web IQ Store Advisor', '打开 Web IQ 门店周边感知参谋'], webiqAdvisorUrl),
        link(['5-Signal Catchment Radar', '500m/2km/5km 五维商圈信号雷达'], `${webiqAdvisorUrl}#catchmentRadarSvg`),
        link(['OmniPOS Executable Directives', '四类可执行店务与双屏指令'], `${webiqAdvisorUrl}#actionsGrid`),
        link(['Custom Global Store Scanner', '全球任意门店自定义商圈扫描'], `${webiqAdvisorUrl}#btnToggleCustom`),
        link(['Web IQ v3 Anti-Injection Audit', 'Web IQ v3 报文与防投毒审计'], `${webiqAdvisorUrl}#auditDrawer`)
      ]
    },
    {
      id: 'diamond-copilot-productive-agent',
      track: 'data-infra',
      featured: true,
      stages: ['architecture', 'evaluation', 'demos', 'resources'],
      badge: [
        'DIAMOND POC 07 · MICROSOFT 365 COPILOT & AGENT 365 · 4-MODE PRODUCTIVE AGENT',
        'DIAMOND POC 07 · MICROSOFT 365 COPILOT 与 AGENT 365 · 四模式生产力智能体'
      ],
      title: [
        'Zava Commercial Operations × Microsoft 365 Copilot & Agent 365 · 4-Mode Productive Agent Workbench (Chat · Cowork · Code · Autopilot)',
        'Zava 商业运营 × Microsoft 365 Copilot & Agent 365 · 四模式生产力智能体工作台（Chat · Cowork · Code · Autopilot）'
      ],
      finding: [
        'Mode 0 Scenario & 4-Swimlane Role Workflow (EN/HK/CN) · Chat (Work IQ OBO) · Cowork · Code (Margin Solver) · Autopilot (Agent 365 + DLP)',
        '0 · 简繁英业务场景与四泳道角色工作流 · Chat（Work IQ 委托检索）· Cowork（跨应用编排）· Code（毛利求解器）· Autopilot（Agent 365 + DLP）'
      ],
      description: [
        'Opens with a trilingual (Simplified Chinese, Traditional Chinese, English) Pre-Demo Business Scenario Briefing and interactive 4-swimlane role workflow diagram (6 roles × 5 demo scenarios) before walking through Zava commercial key-account execution across four progressive agent modes: Chat (Assist · Work IQ OBO synthesis over 14 buyer emails & 45-min cold-chain transcripts), Cowork (Delegate · multi-app orchestration across Excel, PowerPoint, Outlook & Teams), Code (Build · interactive 18% gross-margin floor solver + isolated Python sandbox backed by Fabric IQ), and Autopilot (Automate · 24×7 Agent 365 digital worker under Entra Agent ID & Purview inline DLP), plus 1080p EN/HK/CN videos.',
        '开场内置简繁英三语《演示前业务场景说明》与交互式四泳道角色工作流示意图（涵盖 6 大参与角色与全部 5 个演示场景），帮助客户在演示前快速对齐业务全貌；随后以 Zava 一线大客户商务专员视角串联四阶生产力智能体模式：Chat（Assist 辅助 · Work IQ OBO 聚合 14 封买手邮件与 45 分钟仓储录音生成核对单）、Cowork（Delegate 委派 · 跨 Excel/PPT/Outlook/Teams 编排复盘方案）、Code（Build 构建 · 基于 Fabric IQ 的 18% 毛利红线求解器与隔离 Python 沙箱）与 Autopilot（Automate 自动值守 · Agent 365 数字员工 + Entra Agent ID + Purview 内联 DLP），配套 1080p 英粤普三语实录。'
      ],
      links: [
        link(['0 · Scenario Briefing & Role Workflow', '0 · 简繁英业务场景与角色工作流'], m365AgentUrl),
        link(['Mode 1–2 · Chat & Cowork', '模式一/二 · Chat 检索与 Cowork 编排'], `${m365AgentUrl}?mode=chat`),
        link(['Mode 3 · Margin Solver & Python Sandbox', '模式三 · 交互式毛利求解器与沙箱'], `${m365AgentUrl}?mode=code`),
        link(['Architecture Matrix & 1080p EN/HK/CN Video', '四模式架构矩阵与 1080p 英粤普实录'], `${m365AgentUrl}?mode=matrix`)
      ]
    },
    {
      id: 'diamond-contoso-kitchen',
      track: 'data-infra',
      featured: true,
      stages: ['architecture', 'evaluation', 'demos', 'resources'],
      badge: [
        'DIAMOND POC 08 / FABRIC IQ ONTOLOGY · PROCUREMENT × PLANNING × LOGISTICS',
        'DIAMOND 参考架构 08 / FABRIC IQ 本体 · 采购 × 计划 × 物流三单串联'
      ],
      title: [
        'Contoso Kitchen Global Appliance Suite × Microsoft Fabric & Fabric IQ · 3-BU Chained S&OP Triad & 5-Act Ops Command Suite',
        'Contoso Kitchen 高端厨电全球产销协同 × Microsoft Fabric & Fabric IQ · 采购×计划×物流三单串联与五幕成套履约套件'
      ],
      finding: [
        '6-Hop Fabric IQ Ontology · $13,860 Cost → +$756,600 Margin (54.6x ROI) · $186K Avoided WIP · 0-Day Stockout · 11×1080p Narrated Videos',
        '六跳 Fabric IQ 本体推演 · $13,860 协同成本净护 +$756,600 毛利（54.6x ROI）· 规避 $186K 半成品积压 · 0 天断货 · 11 段 1080p 配音字幕实录'
      ],
      description: [
        'Dual-scenario Microsoft Fabric & Fabric IQ Ontology suite for bundled kitchen appliances (Hood + Cooktop + Combi-Oven, fictional entity: Contoso Kitchen): (1) 4-Act Procurement × Master Planning × Global Logistics Chained S&OP Workbench resolving a +9-day primary BLDC motor slip (PO-45009182, 1,080-unit deficit) via secondary AVL split sourcing (600 units, +$3,900), freezing 300 unmatched cooktop/oven orders ($186K avoided WIP, 14h saved), swapping an EU 72h line slot (T+11d→T+3d), and bridging a 48h EWR→ONT 120-unit transfer ($4,560, DOS 2.8d→16.7d) with a 12-day ZIM fast vessel (+$5,400) for +$756,600 net protected margin; (2) 5-Act Overseas Suite Command Center (+$123,498 net gain & 11×1080p Narrated Videos); (3) 16-Artifact Fabric Studio (OneLake Shortcuts, Eventhouse KQL, GraphModel, TMDL); and (4) Dual-Scenario SA Playbook.',
        '面向高端厨电成套制造与全球化履约（烟灶蒸烤木桶齐套约束，虚拟演示品牌 Contoso Kitchen）的双场景 Microsoft Fabric & Fabric IQ 本体套件：① 采购 × 计划 × 物流三业务单元四幕串联沙盘——针对华东电机一供 PO-45009182 延期 +9 天（1,080 台缺口），联动华南二供紧急分单 600 台（+$3,900，36h 到厂）、APS 冻结 300 套非齐套灶烤工单（规避 $186K 半成品积压、释放 14h 产能）并借用欧线 72h 窗口（完工期 T+11d→T+3d）、物流近端美东调拨 120 台（$4,560，DOS 2.8d→16.7d）接力宁波港 12 天以星快船（+$5,400），以 $13,860 总成本净保护 +$756,600 毛利（54.6x ROI，0 天断货）；② 五幕海外成套产销指挥舱（+$123,498 净收益 + 11 段 1080p 配音字幕实录）；③ 16 项构件 Fabric 平台浏览台（OneLake 快捷方式、Eventhouse KQL、GraphModel、TMDL）；④ SA 双场景演示手册与逐字稿。'
      ],
      links: [
        link(['3-BU Chained S&OP Workbench', '采购 × 计划 × 物流三单串联沙盘'], kitchenTriadUrl),
        link(['5-Act Command Center & 1080p Video', '五幕海外产销指挥舱与 1080p 录像'], kitchenOpsUrl),
        link(['1080p Narrated Video Theater', '1080p 配音字幕实录剧场'], `${kitchenOpsUrl}?tab=video`),
        link(['Fabric 16-Artifact Studio', 'Fabric 16 项构件平台浏览台'], kitchenStudioUrl),
        link(['SA Architecture Playbook', 'SA 双场景演示手册与逐字稿'], kitchenPlaybookUrl)
      ]
    },
    {
      id: 'diamond-retail-store-agent-fusion',
      track: 'commerce',
      featured: true,
      stages: ['architecture', 'evaluation', 'demos', 'resources'],
      badge: [
        'DIAMOND POC 09 · RETAIL STORE AGENT × VOICE × WEB IQ × FABRIC × DATABRICKS × AP2',
        'DIAMOND 参考架构 09 · 零售门店智能体 × VOICE × WEB IQ × FABRIC × DATABRICKS × AP2'
      ],
      title: [
        'Omnichannel Retail End-to-End AI Fusion Workbench · Store Agent × Voice × Web IQ (External-Only) × Fabric Retailer DW × Databricks Supplier DW × AP2 3-Way Match',
        '全渠道零售端到端 AI 融合工作台 · Store Agent × Voice × Web IQ（仅外部实时）× Fabric 零售商数仓 × Databricks 供应商数仓 × AP2 三单匹配'
      ],
      finding: [
        '5-Act Interactive Workbench · 6-Plane Story Animation + 5 Segmented Demo MP4s · Strict External Web IQ vs Dual-Org Lakehouse Boundary · AP2 Signed Mandate & 3-Way Match',
        '五幕交互式工作台 · 六平面总览动画 + 5 段分幕实录 MP4 · 严格隔离外部 Web IQ 与跨企业双数仓边界 · AP2 签名授权与三单匹配闭环'
      ],
      description: [
        'End-to-end omnichannel retail replenishment fusion workbench uniting five live capabilities with strict data-plane boundaries: Act 1 Store Agent 3D digital twin & Azure Voice Live read-only/draft-only tools; Act 2 Microsoft Web IQ strictly constrained to external real-world signals (weather, civic events, competitor promos, public recalls—never supplier warehouse stock); Act 3 Retailer-owned Microsoft Fabric DW & Fabric IQ Ontology (POS sell-through, DC inventory, safety stock, margin guardrails); Act 4 Supplier-owned Azure Databricks Unity Catalog & Delta Sharing (lot-level ATP, lead times, cold-chain MOQ/tier pricing); and Act 5 AP2 cryptographic Intent/Cart/Payment Mandates with deterministic ERP/WMS 3-Way Match—complete with an interactive 6-plane SVG story animation, overview MP4, and 5 segmented demo recordings.',
        '端到端全渠道零售补货融合工作台，严格划分五类能力与六大架构平面边界：第 1 幕门店 3D 数字孪生与 Azure Voice Live 只读/草案工具；第 2 幕 Microsoft Web IQ 严格限定于外部真实世界实时信号（极端天气、周边赛事、竞品促销与公开召回，绝不读取供应商私有仓储）；第 3 幕零售商自有 Microsoft Fabric 数仓与 Fabric IQ 业务本体（POS 销量、DC 库存、安全库存与毛利护栏）；第 4 幕供应商自有 Azure Databricks Unity Catalog 与 Delta Sharing（批次级 ATP、交期、冷链起订量与阶梯报价）；第 5 幕 AP2 加密授权与确定性 ERP/WMS 三单匹配闭环——配套交互式六平面 SVG 剧情动画、总览动画 MP4 与 5 段分幕演示视频。'
      ],
      links: [
        link(['Open 5-Act Fusion Workbench', '进入五幕融合工作台'], retailFusionUrl),
        link(['6-Plane Story Animation (SVG + MP4)', '六平面场景总览动画 (SVG + MP4)'], `${retailFusionUrl}#hero-animation`),
        link(['5 Segmented Demo Recordings (MP4)', '5 段分幕实录演示视频 (MP4)'], `${retailFusionUrl}#clips-gallery`),
        link(['6-Plane Architecture SVG', '六平面架构矢量图 (SVG)'], retailFusionSvgUrl),
        link(['agentic-commerce-lab (GitHub)', 'agentic-commerce-lab 源码仓库'], 'https://github.com/turbo998/agentic-commerce-lab'),
        link(['gpt-live-1-demo Voice Tools (GitHub)', 'gpt-live-1-demo 语音工具仓库'], 'https://github.com/turbo998/gpt-live-1-demo')
      ]
    }
  ];
}

function diamondArchitectureSvg(zh, idPrefix = 'diamond-arch') {
  const titleId = `${idPrefix}-title`;
  const descId = `${idPrefix}-desc`;
  return `<svg xmlns="http://www.w3.org/2000/svg" data-knowledge-atlas="data-infra" lang="${zh ? 'zh-CN' : 'en'}" role="img" aria-labelledby="${titleId} ${descId}" viewBox="0 0 1080 356" width="1080" style="width:100%;height:auto;font-family:system-ui,-apple-system,sans-serif">
  <title id="${titleId}">${t(zh, 'Diamond Enterprise Demo Reference Architecture: Entra ID, M365, Microsoft Fabric, and Azure Databricks', 'Diamond 企业级参考架构演示环境：Entra ID、M365、Microsoft Fabric 与 Azure Databricks 协同')}</title>
  <desc id="${descId}">${t(zh, 'Single-tenant Entra ID OBO identity plane governing Microsoft Fabric OneLake, Azure Databricks Unity Catalog, Zero-Copy Catalog Mirroring, Power BI Direct Lake, and Copilot Studio / Teams operational write-back.', '单租户 Entra ID OBO 统一身份治理平面，贯通 Microsoft Fabric OneLake、Azure Databricks Unity Catalog、零拷贝元数据镜像、Power BI Direct Lake 与 Copilot Studio / Teams 业务闭环回写。')}</desc>
  <rect width="1080" height="356" rx="16" fill="#091426" stroke="#2a476e"/>
  <rect x="24" y="18" width="1032" height="52" rx="10" fill="#102542" stroke="#366296"/>
  <text x="42" y="40" fill="#56ddcd" font-size="12" font-weight="700">${t(zh, '01 · UNIFIED IDENTITY & GOVERNANCE PLANE (DIAMOND SINGLE-TENANT · SANITIZED SNAPSHOT)', '01 · 统一身份与安全治理底座（DIAMOND 预集成单租户 · 已脱敏公开架构快照）')}</text>
  <text x="42" y="59" fill="#eef5ff" font-size="13.5" font-weight="600">${t(zh, 'Microsoft Entra ID Single-Tenant OBO Passthrough  ·  Unity Catalog Dynamic RLS/CLS Masking  ·  Microsoft Purview Lineage', 'Microsoft Entra ID 单租户 OBO 令牌透传  ·  Unity Catalog 行列级动态脱敏 (RLS/CLS)  ·  Microsoft Purview 跨域审计血缘')}</text>

  <rect x="24" y="88" width="328" height="178" rx="12" fill="#0e2038" stroke="#2f5685"/>
  <rect x="24" y="88" width="328" height="5" rx="2.5" fill="#38bdf8"/>
  <text x="40" y="114" fill="#38bdf8" font-size="11.5" font-weight="700">${t(zh, '02A · AZURE DATABRICKS LAKEHOUSE', '02A · AZURE DATABRICKS 湖仓与 AI 引擎')}</text>
  <text x="40" y="138" fill="#f4f8ff" font-size="15" font-weight="700">${t(zh, 'Medallion Engineering & AI/BI Genie', '重度数据工程 · 质检与对话追因')}</text>
  <text x="40" y="162" fill="#c6d7eb" font-size="12.5">${t(zh, '• Unity Catalog (zava_retail) Bronze/Silver/Gold', '• Unity Catalog (zava_retail) 三层奖牌架构')}</text>
  <text x="40" y="184" fill="#c6d7eb" font-size="12.5">${t(zh, '• Automated DLT/Spark quality gate & lineage', '• 自动化 DLT/Spark 质检拦截异常脏记录')}</text>
  <text x="40" y="206" fill="#c6d7eb" font-size="12.5">${t(zh, '• AI/BI Genie root-cause NL2SQL with proof', '• AI/BI Genie 业务语义追因与 SQL 可审计证明')}</text>
  <text x="40" y="228" fill="#c6d7eb" font-size="12.5">${t(zh, '• Serverless Lakebase low-latency state store', '• Serverless Lakebase 毫秒级事务状态回写')}</text>

  <rect x="376" y="88" width="328" height="178" rx="12" fill="#122844" stroke="#4778b0"/>
  <rect x="376" y="88" width="328" height="5" rx="2.5" fill="#56ddcd"/>
  <text x="392" y="114" fill="#56ddcd" font-size="11.5" font-weight="700">${t(zh, '02B · ZERO-COPY COEXISTENCE BRIDGE', '02B · ONELAKE 零拷贝共生桥接层')}</text>
  <text x="392" y="138" fill="#f4f8ff" font-size="15" font-weight="700">${t(zh, 'Zero-ETL Copy · Native Interoperability', '零 ETL 复制 · 双平台原生互操作')}</text>
  <text x="392" y="162" fill="#c6d7eb" font-size="12.5">${t(zh, '• Mirrored Azure Databricks Catalog in OneLake', '• Mirrored Azure Databricks Catalog 元数据同步')}</text>
  <text x="392" y="184" fill="#c6d7eb" font-size="12.5">${t(zh, '• OneLake Shortcuts across ADLS / S3 / GCS', '• OneLake Shortcuts 跨域挂载 ADLS / S3 / GCS')}</text>
  <text x="392" y="206" fill="#c6d7eb" font-size="12.5">${t(zh, '• Shared open Delta Parquet single source', '• 开放 Delta Parquet 单一事实底座免搬运')}</text>
  <text x="392" y="228" fill="#8eeadf" font-size="12.5" font-weight="700">${t(zh, '• Power BI Direct Lake reads consume 0 DBU', '• Power BI Direct Lake 看数消耗 0 DBU')}</text>

  <rect x="728" y="88" width="328" height="178" rx="12" fill="#0e2038" stroke="#2f5685"/>
  <rect x="728" y="88" width="328" height="5" rx="2.5" fill="#a78bfa"/>
  <text x="744" y="114" fill="#c4b5fd" font-size="11.5" font-weight="700">${t(zh, '02C · MICROSOFT FABRIC UNIFIED SAAS', '02C · MICROSOFT FABRIC 一体化智能平台')}</text>
  <text x="744" y="138" fill="#f4f8ff" font-size="15" font-weight="700">${t(zh, 'Real-Time KQL · Fabric IQ & Direct Lake', '实时智能 · 业务本体与经营分析平台')}</text>
  <text x="744" y="162" fill="#c6d7eb" font-size="12.5">${t(zh, '• Workspace Contoso_Global_Channel_IQ F-SKU', '• 工作区 Contoso_Global_Channel_IQ 统一容量池')}</text>
  <text x="744" y="184" fill="#c6d7eb" font-size="12.5">${t(zh, '• Eventhouse KQL sub-second surge & port alerts', '• Eventhouse KQL 毫秒级捕捉港口延误与黑五脉冲')}</text>
  <text x="744" y="206" fill="#c6d7eb" font-size="12.5">${t(zh, '• Fabric IQ Ontology binding margin & rebate rules', '• Fabric IQ 业务本体绑定毛利与防压货规则')}</text>
  <text x="744" y="228" fill="#c6d7eb" font-size="12.5">${t(zh, '• Data Agent + Operations Agent closed loop', '• Data Agent + Operations Agent 推演与执行')}</text>

  <path d="M352 177 H376" stroke="#56ddcd" stroke-width="2.5"/>
  <path d="M704 177 H728" stroke="#56ddcd" stroke-width="2.5"/>

  <rect x="24" y="284" width="1032" height="54" rx="10" fill="#13233f" stroke="#3c5a88"/>
  <text x="42" y="306" fill="#f59e0b" font-size="12" font-weight="700">${t(zh, '03 · COLLABORATION & ACTION CLOSED LOOP (M365 E5 + COPILOT STUDIO + AZURE AI FOUNDRY)', '03 · 业务协同触点与行动闭环（M365 E5 + COPILOT STUDIO + AZURE AI FOUNDRY）')}</text>
  <text x="42" y="325" fill="#eef5ff" font-size="13">${t(zh, 'Executives and regional ops approve price-protection or cold-chain transfers directly in Teams / Power BI and write back to ERP / WMS pipelines.', '高管与区域经营团队在 Teams / Power BI 内完成自然语言追因、价保/调拨方案审批，并自动回写 ERP / WMS 履约单据，告别只看不动的静态报表。')}</text>
</svg>`;
}

function diamondMatrixHtml(zh) {
  const rows = [
    [
      t(zh, 'Core Positioning', '核心平台定位'),
      t(zh, 'End-to-end SaaS data, real-time analytics, business ontology & M365 BI platform', '端到端 SaaS 一体化数据、实时智能、业务本体（Fabric IQ）与 M365 全员分析平台'),
      t(zh, 'Code-first Spark/Photon lakehouse, complex ETL, ML/AI engineering & Unity Catalog', '代码优先（Spark/Python/SQL）大规模数据工程、复杂特征管线与 AI 研发湖仓底座'),
      t(zh, 'Databricks transforms & governs Bronze/Silver/Gold; Fabric serves 0-DBU Direct Lake BI & Teams actions', 'Databricks 负责重度清洗与 AI 建模；通过 OneLake 零拷贝镜像交由 Fabric 承载全员秒级 BI 与协同行动')
    ],
    [
      t(zh, 'Storage & Format', '存储与开放格式'),
      t(zh, 'OneLake open Delta Parquet + Zero-Copy Shortcuts across ADLS / S3 / GCS', 'OneLake 开放 Delta Parquet + 跨云零拷贝 Shortcuts（ADLS / S3 / GCS）'),
      t(zh, 'ADLS Gen2 open Delta Lake + Liquid Clustering + Predictive Optimization', 'ADLS Gen2 开放 Delta Lake + Liquid Clustering 物理聚簇与预测性自动优化'),
      t(zh, 'Single Delta Parquet copy on Azure; Mirrored Azure Databricks Catalog eliminates scheduled copy pipelines', '底层共享同一份 Delta Parquet，通过 Mirrored Catalog 秒级同步元数据，彻底消灭定时搬运 ETL')
    ],
    [
      t(zh, 'Semantic & AI Layer', '业务语义与智能体'),
      t(zh, 'Fabric IQ Ontology + Data Agent + Operations Agent + Copilot in Power BI', 'Fabric IQ 业务本体 + Data Agent 问数 + Operations Agent 业务规则回写'),
      t(zh, 'Unity Catalog Metric Views + AI/BI Genie conversational SQL + Mosaic AI Agents', 'Unity Catalog 指标视图 + AI/BI Genie 自然语言追因 + Mosaic AI 智能体'),
      t(zh, 'Genie empowers data/ops analysts on Gold tables while Fabric IQ & Copilot Studio drive M365 workflows', '数据团队用 Genie 深度追因，业务高管在 Power BI / Teams 用 Fabric IQ 与 Copilot 审批执行')
    ],
    [
      t(zh, 'Real-Time & Operational State', '实时流与事务闭环'),
      t(zh, 'Real-Time Intelligence (Eventstreams + Eventhouse KQL + Activator alerts)', 'Real-Time Intelligence（Eventstreams + Eventhouse KQL 毫秒级时序分析 + Activator）'),
      t(zh, 'Structured Streaming + Delta Live Tables (DLT) + Serverless Lakebase (Postgres)', 'Structured Streaming 流式管线 + DLT 声明式质检 + Serverless Lakebase 事务库'),
      t(zh, 'Eventhouse handles sub-second IoT/logistics telemetry; Lakebase/Pipelines persist approved dispatch orders', 'Eventhouse 捕捉毫秒级航运/门店脉冲，Lakebase 与 Data Pipeline 持久化审批调拨回写')
    ],
    [
      t(zh, 'BI & Executive Consumption', '高管看数与消费成本'),
      t(zh, 'Native Power BI Direct Lake over OneLake (sub-second, zero import refresh)', '原生 Power BI Direct Lake 直连 OneLake（亚秒级响应，免定时全量导入刷新）'),
      t(zh, 'AI/BI Dashboards + Serverless SQL Warehouse (billed per DBU query workload)', 'AI/BI 原生看板 + Serverless SQL Warehouse（按查询负载消耗 DBU 计费）'),
      t(zh, 'Direct Lake reads mirrored Gold tables directly from OneLake with 0 SQL Warehouse DBU cost', 'Power BI Direct Lake 直接读取镜像黄金表，高并发高管看数实现 0 SQL Warehouse DBU 消耗')
    ],
    [
      t(zh, 'Commercial & FinOps Model', '计费与 FinOps 模型'),
      t(zh, 'Unified Capacity Units (F-SKU pool shared across Data Factory, KQL, Spark & BI)', '单一统一容量池（F-SKU 跨数据集成、KQL、Spark 与 Power BI 削峰填谷共享）'),
      t(zh, 'Workload-isolated DBU + Azure VM/Serverless compute with granular cluster policies', '按作业类型计量 DBU + 弹性 Serverless 算力，支持细粒度集群配额与自动休眠'),
      t(zh, 'Right-size Databricks DBU strictly for heavy ETL/ML while pooling org-wide BI on existing Fabric/P-SKU', '将 Databricks DBU 聚焦于高价值 ETL/ML 算力，全员报表复用企业既有 Fabric 容量与 M365 许可')
    ]
  ];
  return `<div class="diamond-matrix-wrap">
    <p class="eyebrow">${t(zh, 'SA WORKLOAD SELECTION MATRIX · FABRIC VS DATABRICKS VS BETTER TOGETHER', '解决方案架构师选型矩阵 · FABRIC 原生 vs DATABRICKS 原生 vs 双平台零拷贝协同')}</p>
    <h3>${t(zh, 'When to choose Microsoft Fabric, Azure Databricks, or Zero-Copy Coexistence', '何时选择 Microsoft Fabric 原生、Azure Databricks 原生，或双平台零拷贝共生架构？')}</h3>
    <table class="diamond-matrix">
      <thead>
        <tr>
          <th>${t(zh, 'Architecture Dimension', '架构评估维度')}</th>
          <th>${t(zh, 'Microsoft Fabric Native (Consumer Electronics Ops Demo)', 'Microsoft Fabric 原生闭环（消费电子全球运营演示）')}</th>
          <th>${t(zh, 'Azure Databricks Native', 'Azure Databricks 原生重度工程')}</th>
          <th>${t(zh, 'Fabric × Databricks Better Together (Zava Demo)', 'Fabric × Databricks 零拷贝共生（如 Zava 演示）')}</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(cols => `<tr>${cols.map((c, idx) => idx === 0 ? `<td><strong>${ui.esc(c)}</strong></td>` : `<td>${ui.esc(c)}</td>`).join('')}</tr>`).join('')}
      </tbody>
    </table>
  </div>`;
}

function renderDataPageDiamondShowcase(file, zh) {
  const cards = diamondResources(zh).map((item, i) =>
    ui.card(file, zh, {
      ...item,
      id: `diamond-showcase-${item.id}`,
      number: `DIAMOND-0${i + 1}`,
      url: item.links[0].url
    })
  );
  return `<section id="diamond-showcase" class="diamond-showcase">
    <div class="section-heading">
      <div>
        <p class="eyebrow">${t(zh, '05 / DIAMOND ENTERPRISE LIVE DEMO SHOWCASE', '05 / DIAMOND 企业级参考架构演示专区')}</p>
        <h2>${t(zh, 'Diamond Enterprise Live Demo Showcase (Consumer Electronics Global Ops · Microsoft Fabric · Azure Databricks)', 'Diamond 企业级参考架构演示专区（消费电子全球运营 · Microsoft Fabric · Azure Databricks）')}</h2>
        <p class="section-intro">${t(zh, 'Built for Cloud & AI Solution Architects: see how a pre-integrated enterprise tenant (Entra ID single-tenant OBO + M365 E5 + Microsoft Fabric + Azure Databricks + Copilot Studio) turns complex cross-cloud architecture into interactive, quantified industry PoCs.', '面向云与 AI 解决方案架构师（SA）：展示如何利用预集成的 Diamond 企业级演示环境（Entra ID 单租户身份透传 + M365 E5 + Microsoft Fabric + Azure Databricks + Copilot Studio），将跨云湖仓协同与实时智能转化为可量化的行业 PoC 验证链路。')}</p>
      </div>
    </div>
    <div class="diamond-arch-box">
      <p class="eyebrow">${t(zh, 'PRE-INTEGRATED ENTERPRISE DEMO TOPOLOGY · SANITIZED PUBLIC ARCHITECTURE', '预集成企业级参考架构拓扑 · 已脱敏公开架构快照')}</p>
      <h3>${t(zh, 'Why Solution Architects use the Diamond Environment for Customer PoCs', '为什么架构师使用 Diamond 预集成环境交付客户架构验证？')}</h3>
      <p class="wb-desc">${t(zh, 'Traditional PoCs stall on cross-service authentication, empty synthetic tables, and disconnected BI slides. The Diamond pattern unifies Entra ID OBO identity, M365 Teams collaboration, Microsoft Fabric (OneLake, Eventhouse KQL, Fabric IQ), and Azure Databricks (Unity Catalog, AI/BI Genie, Lakebase) over real-scale industry datasets.', '传统客户 PoC 常受制于跨服务鉴权复杂、测试表缺乏真实业务约束，以及仅展示静态截图。Diamond 企业级演示环境预先打通单租户 Entra ID 身份边界、M365 Teams 协同流、Microsoft Fabric 与 Azure Databricks 双底座，支持在浏览器中连贯验证从源端质检、实时脉冲预警到智能体回写的完整链路。')}</p>
      <div class="diamond-pill-row">
        <span class="diamond-pill">${t(zh, 'Tenant: Diamond Enterprise (Sanitized Snapshot)', '租户边界：Diamond 企业级单租户（已脱敏快照）')}</span>
        <span class="diamond-pill">Workspace: Contoso_Global_Channel_IQ</span>
        <span class="diamond-pill">Catalogs: zava_retail · travel_retail_ops</span>
        <span class="diamond-pill">${t(zh, 'Zero-Copy OneLake & Normal-Browser B2B SSO', 'OneLake 零拷贝与正常浏览器 B2B 免无痕直连')}</span>
      </div>
      ${diamondArchitectureSvg(zh, 'data-page-diamond-arch')}
    </div>
    <div style="margin-top:22px">${ui.grid(cards)}</div>
    ${diamondMatrixHtml(zh)}
  </section>`;
}

function renderDiamondPage(file, zh) {
  const ceUrl = `workshops/diamond-demos/contoso-fabric/index${zh ? '' : '.en'}.html`;
  const dbxUrl = `workshops/diamond-demos/databricks-fabric/index${zh ? '' : '.en'}.html`;
  const gtrUrl = `workshops/diamond-demos/travel-retail-ops/index${zh ? '' : '.en'}.html`;
  const posH5Url = `workshops/diamond-demos/smart-retail-pos/index${zh ? '' : '.en'}.html`;
  const posLiveUrl = `workshops/diamond-demos/smart-retail-pos/live-demo${zh ? '' : '.en'}.html`;
  const voiceKioskUrl = `workshops/diamond-demos/voice-ordering-kiosk/index${zh ? '' : '.en'}.html`;
  const webiqAdvisorUrl = `workshops/diamond-demos/webiq-store-advisor/index${zh ? '' : '.en'}.html`;
  const m365AgentUrl = `workshops/diamond-demos/copilot-productive-agent/index${zh ? '' : '.en'}.html`;
  const kitchenTriadUrl = `workshops/diamond-demos/contoso-kitchen/supply-chain-triad${zh ? '' : '.en'}.html`;
  const kitchenOpsUrl = `workshops/diamond-demos/contoso-kitchen/index${zh ? '' : '.en'}.html`;
  const retailFusionUrl = `workshops/diamond-demos/retail-store-agent-fusion/index${zh ? '' : '.en'}.html`;
  const dataInfraUrl = `studio/${zh ? 'zh-' : ''}data-infra.html#diamond-showcase`;
  const dataLabUrl = `workshops/data-lab/index${zh ? '' : '.en'}.html?lang=${zh ? 'zh-CN' : 'en'}`;

  let body = ui.crumb(file, zh, t(zh, 'Diamond Live Demos', 'Diamond 架构演示'));
  body += `<section class="page-hero">
    <div>
      <p class="eyebrow"><span class="status-dot" aria-hidden="true"></span>${t(zh, 'DIAMOND ENTERPRISE DEMO ENVIRONMENT · CONSUMER ELECTRONICS · ZAVA · AETHER · OMNIPOS · BITEGO VOICE · WEB IQ · M365 COPILOT · CONTOSO KITCHEN · RETAIL STORE AGENT FUSION', 'DIAMOND 企业级参考架构演示环境 · 消费电子 · ZAVA · 寰宇旅购 · 寰宇智店 · BITEGO 语音 · WEB IQ 参谋 · M365 COPILOT · 高端厨电 · 全渠道零售 AI 融合工作台')}</p>
      <h1>${t(zh, 'Diamond Enterprise Live Demo Center', 'Diamond 企业级参考架构演示中心')}</h1>
      <p class="lead">${t(zh, 'Interactive, strictly sanitized Solution Architect PoC workbenches built on the Diamond enterprise architecture: explore Omnichannel Retail Store Agent × Voice × Web IQ External-Only × Fabric Retailer DW × Databricks Supplier DW × AP2 3-Way Match 5-Act Fusion Workbench (with 6-plane story animation + 5 segmented demo MP4s), Contoso Kitchen 3-BU Chained S&OP Triad (54.6x ROI), Consumer Electronics Global Ops on Fabric, Zava Cold-Chain on Databricks × Fabric, Aether Travel & Retail AI, OmniPOS Smart Retail Terminal AI, BiteGo Multilingual Voice Ordering Kiosk, OmniPOS × Web IQ Store Advisor, and Zava M365 Copilot & Agent 365 4-Mode Productive Agent.', '面向云与 AI 解决方案架构师（SA）的企业级参考架构演示中心：基于严格脱敏的 Diamond 预集成企业环境，提供全渠道零售 Store Agent × Voice × Web IQ 外部实时感知 × Fabric 零售商数仓 × Databricks 供应商数仓 × AP2 三单匹配五幕融合工作台（含六平面场景总览动画与 5 段分幕实录视频）、Contoso Kitchen 高端厨电采购×计划×物流三单串联沙盘、消费电子全球运营、Zava 冷链双湖仓、寰宇旅购、寰宇智店终端 AI、BiteGo 全双工语音点餐机、OmniPOS × Web IQ 门店周边感知参谋与 Zava M365 Copilot 四模式生产力智能体九大实测工作台。')}</p>
      <div class="actions">
        <a class="button primary" href="${ui.href(file, retailFusionUrl)}" style="background:linear-gradient(135deg,#0284c7 0%,#6366f1 100%);border-color:#818cf8;color:#fff">${t(zh, 'Open PoC 9 · Retail Store Agent 5-Act Fusion + Videos', '打开 PoC 9 · 全渠道零售五幕融合工作台 + 动画/实录')} ↗</a>
        <a class="button primary" href="${ui.href(file, kitchenTriadUrl)}" style="background:linear-gradient(135deg,#0d9488 0%,#0284c7 100%);border-color:#38bdf8;color:#fff">${t(zh, 'Open PoC 8 · Contoso Kitchen 3-BU S&OP Triad', '打开 PoC 8 · 高端厨电采购×计划×物流三单串联')} ↗</a>
        <a class="button" href="${ui.href(file, kitchenOpsUrl)}" style="border-color:rgba(45,212,191,.55);background:rgba(13,148,136,.14);font-weight:600">${t(zh, 'PoC 8 · 5-Act Suite Command + 1080p Video', 'PoC 8 · 五幕海外成套指挥舱 + 1080p 录像')} ↗</a>
        <a class="button primary" href="${ui.href(file, ceUrl)}">${t(zh, 'Open PoC 1 · Consumer Electronics × Fabric', '打开演示 1 · 消费电子全球运营 × Fabric 六阶段工作台')} ↗</a>
        <a class="button diamond-cta" href="${ui.href(file, dbxUrl)}">${t(zh, 'Open PoC 2 · Databricks × Fabric', '打开演示 2 · Databricks × Fabric 四阶段控制台')} ↗</a>
        <a class="button primary" href="${ui.href(file, gtrUrl)}" style="background:linear-gradient(135deg,#9f1239 0%,#be123c 100%);border-color:#e11d48;color:#fff">${t(zh, 'Open PoC 3 · Travel & Retail × Databricks AI', '打开演示 3 · 国际旅行零售 × Databricks AI 工作台')} ↗</a>
        <a class="button primary" href="${ui.href(file, posH5Url)}" style="background:linear-gradient(135deg,#c2410c 0%,#ea580c 100%);border-color:#f97316;color:#fff">${t(zh, 'Open PoC 4 · Smart Retail POS AI Portal', '打开演示 4 · 智慧门店终端 AI 方案门户 (H5)')} ↗</a>
        <a class="button" href="${ui.href(file, posLiveUrl)}" style="border-color:rgba(14,165,233,.55);background:rgba(14,165,233,.14);font-weight:600">${t(zh, '3-Act POS Serverless Live Demo', '三幕智慧门店无服务器实测台')} ↗</a>
        <a class="button primary" href="${ui.href(file, voiceKioskUrl)}" style="background:linear-gradient(135deg,#4f46e5 0%,#7c3aed 100%);border-color:#8b5cf6;color:#fff">${t(zh, 'Open PoC 5 · BiteGo Voice Ordering Kiosk', '打开演示 5 · BiteGo 全双工 AI 语音点餐机')} ↗</a>
        <a class="button primary" href="${ui.href(file, webiqAdvisorUrl)}" style="background:linear-gradient(135deg,#0369a1 0%,#0284c7 100%);border-color:#38bdf8;color:#fff">${t(zh, 'Open PoC 6 · Web IQ Store Advisor', '打开演示 6 · Web IQ 门店周边感知参谋')} ↗</a>
        <a class="button primary" href="${ui.href(file, m365AgentUrl)}" style="background:linear-gradient(135deg,#0f766e 0%,#0d9488 100%);border-color:#2dd4bf;color:#fff">${t(zh, 'Open PoC 7 · M365 Copilot 4-Mode Agent', '打开 PoC 7 · M365 Copilot 四模式智能体')} ↗</a>
        <a class="button" href="${ui.href(file, dataInfraUrl)}">${t(zh, 'Data & Infra Lab Track', '数据与云底座实验室专区')} ↗</a>
      </div>
    </div>
    <aside class="hero-callout">
      <p class="eyebrow">${t(zh, 'ARCHITECT VALUE PROPOSITION', 'SA 核心交付价值')}</p>
      <strong>${t(zh, 'One Tenant.<br>Dual Lakehouse.<br>Auditable Action.', '统一租户。<br>双湖仓零拷贝。<br>可审计业务回写。')}</strong>
      <p>${t(zh, 'Sanitized public snapshot of the Diamond demo architecture—zero real customer names, tenant credentials, or internal IDs, 100% browser-verifiable DAX, KQL, SQL, and FinOps trade-offs.', '公开脱敏版架构快照：剥离真实客户信息、租户敏感凭据与内部 ID，100% 在浏览器端提供真实行业数据分布、DAX/KQL/SQL 口径验算与架构选型权衡。')}</p>
      <a class="text-link" href="#selection-matrix">${t(zh, 'Jump to Fabric vs Databricks Matrix', '查看 Fabric vs Databricks 选型矩阵')} ↓</a>
    </aside>
  </section>`;

  body += `<section id="environment" class="section">
    <div class="section-heading">
      <div>
        <p class="eyebrow">01 / DIAMOND ENVIRONMENT ARCHITECTURE</p>
        <h2>${t(zh, 'How the Diamond Enterprise Demo Environment Works', 'Diamond 企业级预集成演示环境：架构拓扑与 SA 验证方法')}</h2>
        <p class="section-intro">${t(zh, 'In enterprise architecture engagements, customers rarely run a greenfield single-vendor stack. The Diamond architecture pre-wires identity (Entra ID OBO & Cross-Tenant B2B), collaboration (M365 E5 Teams/SharePoint), unified SaaS analytics (Microsoft Fabric), and code-first lakehouse AI (Azure Databricks) so Solution Architects can demonstrate both native depth and zero-copy coexistence.', '在大型企业与跨国制造/零售/航旅客户的架构选型中，客户通常同时运行 SAP/ERP 核心系统、跨境脱敏合规要求以及 Databricks 与 Power BI 混合资产。Diamond 演示环境预先集成统一身份传递（Entra ID OBO 与跨租户 B2B 免无痕直连）、M365 协同触点、Microsoft Fabric 与 Azure Databricks，支持 SA 连贯验证底层数据治理与一线业务审批回写。')}</p>
      </div>
    </div>
    <div class="diamond-arch-box">
      <div class="diamond-pill-row">
        <span class="diamond-pill">${t(zh, 'Identity: Entra ID OBO + Cross-Tenant B2B + Dynamic RLS/CLS', '身份治理：Entra ID OBO + 跨租户 B2B + 行列级脱敏')}</span>
        <span class="diamond-pill">Fabric Workspace: Contoso_Global_Channel_IQ</span>
        <span class="diamond-pill">Unity Catalogs: zava_retail · travel_retail_ops</span>
        <span class="diamond-pill">${t(zh, 'Action Loop: Agent Bricks + Copilot Studio + Write-Back', '业务回写：Agent Bricks + Copilot Studio + 工单执行')}</span>
      </div>
      ${diamondArchitectureSvg(zh, 'diamond-center-arch')}
    </div>
  </section>`;

  const demoCards = diamondResources(zh).slice(1).map((item, i) =>
    ui.card(file, zh, {
      ...item,
      id: `center-${item.id}`,
      number: `DEMO-0${i + 1}`,
      url: item.links[0].url
    })
  );
  demoCards.push(
    ui.card(file, zh, {
      id: 'center-data-lab-workbench',
      number: 'WORKBENCH-10',
      badge: ['CROSS-CLOUD DATA BENCHMARK', '跨云数据平台对比工作台'],
      title: [
        'Enterprise Data Lab · Fabric IQ vs Databricks / Snowflake / BigQuery / Redshift',
        '企业级数据实验室 · Fabric IQ 对比 Databricks / Snowflake / BigQuery / Redshift'
      ],
      finding: [
        'OneLake Storage Economics · Direct Lake Latency · Governance & BCDR Trade-offs',
        'OneLake 存储经济学 · Direct Lake 时延 · 跨云治理与容灾选型'
      ],
      description: [
        'Complement the nine industry PoCs with interactive TCO & latency modeling across five cloud data platforms in the Data Lab workbench.',
        '配合九大行业参考架构工作台，在 Data Lab 中交互推演五大云数据平台的存储成本、查询时延、流批一体与跨云容灾边界。'
      ],
      url: dataLabUrl,
      links: [
        link(['Open Data Lab Workbench', '打开 Data Lab 对比工作台'], dataLabUrl),
        link(['Data & Infra Track Hub', '返回数据与云底座主页'], dataInfraUrl)
      ]
    })
  );

  body += ui.section(
    'live-cockpits',
    '02 / INTERACTIVE POC WORKBENCHES',
    t(zh, 'Nine Enterprise Industry PoC Workbenches (Consumer Electronics · Zava · Aether · OmniPOS · BiteGo Kiosk · Web IQ Advisor · M365 Copilot · Contoso Kitchen · Retail Store Agent Fusion)', '九大企业级参考架构工作台（消费电子 · Zava 冷链 · 寰宇旅购 · 寰宇智店 · BiteGo 语音 · Web IQ 参谋 · M365 Copilot · 高端厨电 · 全渠道零售五幕融合）'),
    t(zh, 'Open any standalone workbench to run step-by-step architecture walkthroughs, inspect live DAX / KQL / SQL / ASR / FinOps telemetry, launch normal-browser sessions, and simulate executive operational decisions.', '进入任一独立架构验证工作台，支持浏览器内真实数据行级 DAX/KQL/SQL 与多区域语音/FinOps 遥测核验、正常浏览器免无痕云端直连，以及高管审批回写推演。'),
    ui.grid(demoCards)
  );

  body += `<section id="selection-matrix" class="section">
    <div class="section-heading">
      <div>
        <p class="eyebrow">03 / ARCHITECT DECISION GUIDE</p>
        <h2>${t(zh, 'Microsoft Fabric vs Azure Databricks vs Better-Together Selection Guide', 'Microsoft Fabric vs Azure Databricks vs 零拷贝互通架构选型指南')}</h2>
        <p class="section-intro">${t(zh, 'Avoid binary "rip-and-replace" pitches: match each customer team and workload to the platform boundary where it delivers the lowest TCO and fastest time-to-action.', '避免非黑即白的单一平台替换：根据客户现有数据工程技能栈、实时流处理需求与全员 BI 覆盖规模，选择最优的原生或零拷贝互通边界。')}</p>
      </div>
    </div>
    ${diamondMatrixHtml(zh)}
  </section>`;

  return ui.shell(file, zh, t(zh, 'Diamond Live Demos · Consumer Electronics Global Ops · Fabric · Databricks', 'Diamond 企业级参考架构演示中心 · 消费电子全球运营 · Fabric · Databricks'), body, {
    active: 1,
    track: 'diamond',
    counterpart: zh ? 'diamond.html' : 'zh-diamond.html'
  });
}

module.exports = {
  diamondResources,
  diamondArchitectureSvg,
  diamondMatrixHtml,
  renderDataPageDiamondShowcase,
  renderDiamondPage
};
