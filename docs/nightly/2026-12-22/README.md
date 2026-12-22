# 企业 AI 夜间研究公开选编 · 2026-12-22

[English](README.en.md) · [三分钟 H5 导读](../../../nightly-2026-12-22.html) · [GitHub AI 工作台](../../../workshops/github-trending-radar/nightly/2026-12-22/workbench.html)

本合集聚焦企业应用场景、集成架构和方案选型。它只收录逐文件核验并完成独立静态展示检查的公开资产，不将源仓测试自述、历史验收或局部演示外推为当前产品认证。

## 证据怎么读

- [公开包台账](integrated-packages.json) 区分源版本、文件摘要、发布者验收范围与远端发布状态。私有来源只保留净化公开选编，不分发私库名、源提交、路径、内部清单或源码。
- [官方图标核验](official-icon-verification.json) 记录八种 Microsoft 图标与官方分发包的字节比对；版权与使用条款仍归 Microsoft。
- GitHub 的日徽标属于上游报告；精确 24h 增长未知时为 `null`。新仓观测使用真实时间窗口，负值不会被改成零或正增长。
- TCO、工作负载和参考控制可为 `synthetic`；工具或产品能力可为 `anonymized_reported`。文件展示、公式和数据坐标核对不等于模型、云服务或生产系统实测。
- 源仓推送、站点推送和实际 Pages 部署分别验收；本地 SHA 不是线上成功回执。

## 发布与归档边界

完整网页抓取与过程收据仅保留在本地。公开发布使用已经校验的事实/成果树，不把未公开的研究过程历史一起推送。最终发布须是授权远端主线的快进，不强推、不覆盖占用或脏的本地工作树。

个人站可以包含已授权的公开选编。中央研究库保留 Radar 原创专题与跨域目录；有仅限个人站托管范围的内容（例如本班 Voice 包）只提供访问和源仓链接，不额外复制其载荷。各领域原始研究仍按自己的公开范围与许可证维护。

## 维护命令

```powershell
node scripts\build-enterprise-radar.cjs 2026-12-22
node scripts\build-current-research.cjs 2026-12-22
node --test tests\enterprise-radar.cjs tests\current-research.cjs tests\homepage-packet.cjs tests\security-public-export.cjs
```

首页更新只替换已有 nightly 插入标记，测试核对标记外内容保持不变。完整仓库的其他历史校验与本班选编验收是不同范围，不能把局部通过称为整站全绿。
