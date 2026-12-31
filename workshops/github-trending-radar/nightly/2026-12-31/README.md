# 2026-12-31 企业 GitHub AI 雷达

[English](README.en.md) · [完整工作台](workbench.html) · [三分钟简报](briefing.html)

## 核心结论

按真实业务任务选择插件、知识摄取、Agent工作台与持久工作流，不按Star决定上线。
Top15是三张GitHub日榜中筛选的企业应用观察池，V1–V8按同页日徽标排序；
精确24h增长未知。五个近14天新仓的同REST端点实测窗口另列，不从搜索索引推算增速。
上游产品能力为来源报告，未独立复现；所有TCO为合成预算，不是产品报价或客户ROI。

## 学习入口

- [R1: Cursor插件包企业落地 FAQ：研发流程复用、集成边界与Copilot/托管方案怎么选](r1-cursor-plugin-governance.html)
- [R2: 企业研发Skills选型 FAQ：先把需求与验收讲清，再比较方法库、原生指令与托管流程](r2-engineering-skills.html)
- [R3: Firecrawl企业知识摄取 FAQ：网页采集、RAG入库与Crawl4AI/托管索引器怎么选](r3-firecrawl-knowledge-ingestion.html)
- [R4: MinerU企业文档知识库 FAQ：复杂版面、引用与Docling/Unstructured/托管解析怎么选](r4-mineru-document-ingestion.html)
- [R5: DeerFlow企业长任务 FAQ：调研工作台、Deep Agents与托管Agent如何选型](r5-deerflow-enterprise-research.html)
- [R6: Hermes企业助理 FAQ：消息入口、持久记忆与OpenClaw/托管业务Agent怎么选](r6-hermes-enterprise-assistant.html)
- [R7: raea企业内容生产 FAQ：可编辑视频模板、OpenMotion与托管剪辑怎么选](r7-raea-content-production.html)
- [R8: Agent Sprite Forge企业培训原型 FAQ：游戏化素材、人工编辑与托管图像API怎么选](r8-sprite-enterprise-training.html)
- [R9: last30days企业情报 FAQ：市场信号、一手证据与研究/搜索平台怎么选](r9-public-signal-enterprise-research.html)
- [R10: OpenIDEA企业研发入口 FAQ：IDE、Agent工具与云执行环境怎么选](r10-openidea-development-workspace.html)
- [R11: FounderOS企业经营工作台 FAQ：业务壳、Appsmith、Power Apps与现有系统怎么选](r11-founderos-business-workspace.html)
- [R12: Ruflo企业Agent协作 FAQ：先验收任务，再增加编排层](r12-ruflo-agent-task-orchestration.html)
- [R13: Bob企业3D素材工作流 FAQ：Agent草稿、Blender交接与云渲染怎么选](r13-bob-agent-asset-workflow.html)
- [R14: OpenHawk企业产品分析 FAQ：兼容埋点不等于完整替换PostHog](r14-openhawk-product-analytics.html)
- [R15: PCP企业上下文分享 FAQ：可撤销快照、MCP工具与API网关分层](r15-pcp-governed-context-sharing.html)
- [R16: GFlow4AI企业创作工作台 FAQ：个人Flow会话与官方生成API怎么选](r16-gflow4ai-creative-workspace.html)
- [R17: Bungee企业桌面自动化 FAQ：真人批准、撤销边界与Windows选型](r17-bungee-desktop-workflow.html)
- [R18: Headroom企业上下文治理 FAQ：先减少无用数据，再比较压缩与原生缓存](r18-headroom-context-governance.html)
- [R19: OpenMotion企业视频工作台 FAQ：云MCP、自管Worker与Microsoft 365怎么选](r19-openmotion-enterprise-video-studio.html)
- [R20: MiniCPM-o企业实时助手 FAQ：音视频前台与后台业务执行如何解耦](r20-minicpm-realtime-enterprise-assistant.html)
- [R21: VoxCPM企业语音合成 FAQ：自管TTS、Azure Speech与预录素材怎么选](r21-voxcpm-enterprise-speech-synthesis.html)
- [R22: Speech-to-Speech企业语音链路 FAQ：协议兼容、网关与可替换组件](r22-speech-to-speech-application-pipeline.html)
- [R23: Astro企业AI知识门户 FAQ：内容网站、React应用与托管平台分层](r23-astro-enterprise-ai-portal.html)
- [日徽标高清SVG](summary.svg) · [新仓实测窗口SVG](observed-velocity.svg)
- [7-Card](r1-cursor-plugin-governance.cards.html)

## 复现与边界

在仓库根依次执行 `node scripts\build-radar-shift.cjs 2026-12-31` 与
`node scripts\link-radar-studies.cjs 2026-12-31` 重建；
`node tests\radar-shift.cjs 2026-12-31` 核对封存来源、公式、双语和卡片。
`report.json` 保留榜单输入哈希，专题 `.report.json` 保留合成成本输入及派生结果。
事实快照只保留公开元数据与摘要；不分发原始网页全文、第三方代码、会话清单或本地路径。
发布前检查版本、许可与实际客户验收标准。AI辅助整理，选型与投产由客户团队评审。

## 同仓选型补充

[66个企业应用、平台与参考验收专题](../../../radar-enterprise-patterns-2026-12-31/increment-r65-r66.html)。
先按业务问题选择：[8条路线与前50专题固定学习快照](../../../radar-enterprise-patterns-2026-12-31/learning-guide-r1-r50.html)；完整66题见前一入口。
补充比较不冒充新增热榜席位；合成参考lab不代表上游产品测试。
