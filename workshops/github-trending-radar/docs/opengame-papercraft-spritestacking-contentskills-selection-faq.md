# 试玩广告与小游戏全栈工厂（`nexu-io/opengame`）、立体折纸风 3D 交互网页（`xikhar/papercraft`）、四视图体素切片伪 3D 引擎（`danielwh2/sprite-stacking`）与本地并行分镜内容工作台（`blotato/contentskills`）企业选型与集成架构 FAQ

> **文档类型**：企业级 AI 解决方案架构师（AI Solution Architect）选型决策与端到端集成架构指南（对标 `ib-vs-ethernet-roce-selection-faq.md` 标杆文风）  
> **覆盖日期与轮次**：2026-11-30 Night Round 11（累计第 **936** 轮 `R936`）  
> **核心覆盖项目**：
> - **`nexu-io/opengame`**：`★ 4,020` · **`670 ★/d`（近 6 天新建黑马 `#4`）** · `611 forks` · `Apache-2.0` · `TypeScript`（开源全栈游戏与可玩广告 Super Agent：内置 25 套完整源码模板，支持 22 款本地 Coding Agent 驱动开发、无头测试与数值平衡模拟，一键打包发布至微信/抖音/TapTap 等 8 大平台及 AppLovin/Meta/TikTok 等 9 大可玩广告网络）
> - **`xikhar/papercraft`**：`★ 2,035` · **`204 ★/d`（近 10 天新建黑马 `#12`）** · `184 forks` · `MIT` · `JavaScript`（将品牌官网、交互着陆页与动画渲染为“手工立体折纸书（Pop-up Papercraft Diorama）”风格的 Three.js 技能包：内置哑光卡纸材质、切边高光、移轴微距镜头、折页铰链运动与多画幅 `capture.py` 导出）
> - **`danielwh2/sprite-stacking`**：`★ 1,291` · **`117 ★/d`（近 11 天新建黑马 `#15`）** · `106 forks` · `MIT` · `Python / JS`（将 4 张正交像素图自动体素雕刻为可 360° 旋转伪 3D 精灵的 Agent 技能：生成 3D 法线贴图与自发光遮罩，Chrome 内零分配光栅化仅需 `0.2–1.5 ms/帧`，支持实时昼夜雨雪场景与 16 方向序列帧导出）
> - **`blotato/contentskills`**：`★ 337` · **`34 ★/d`（近 10 天新建黑马 `#40`）** · `79 forks` · `AGPL-3.0` · `JavaScript`（本地优先的 AI 视频全功能剪辑、分镜故事板审批台 `localhost:4600/dashboard/`、多镜头并行修改、100+ 空间特效与社媒发布/私信转化技能包）  
> **阅读耗时**：约 8 分钟 | **适用角色**：品牌数字体验与互动营销负责人、游戏化增长（Playable Ads）架构师、前端创意工程总监、内容电商与社媒运营主管、FinOps 架构师

---

## ① 📌 核心结论速览（Executive Summary — 选型一句话结论）

先跳出三维着色器与广告 SDK 打包细节，用通俗大白话回答企业互动营销、品牌官网与游戏化增长团队最关心的四个核心问题：**“它们是什么？能帮企业在什么获客场景降本增效？和外包互动广告公司 / 商业云剪辑比怎么选？”**

1. **它们解决的完整企业级“互动获客、3D 品牌叙事与并行视频转化”闭环**：
   - 在移动互联网与B2B/B2C品牌获客成本（CAC）居高不下的今天，企业打造高转化互动体验（**可玩广告 Playable Ads → 高辨识度 3D 品牌交互页 → 超轻量网页端 3D 资产 → 多平台带货短视频与私信转化**）时，普遍卡在四大痛点上：
     1. **做一条跨平台可玩广告（Playable Ad）或品牌互动小游戏外包费动辄数万美元**：不仅开发周期长达数周，而且要分别适配 AppLovin、Meta、TikTok 等 9 家广告网络各自的古怪打包限制（单文件体积上限、内联资源規範）以及微信/抖音小游戏 SDK，人工移植苦不堪言；
     2. **企业活动官网想做 3D 交互却陷入“要么加载慢如蜗牛、要么像劣质廉价网游”的两难**：传统 WebGL/Three.js 项目需要加载几十 MB 的外部纹理与模型，且缺乏统一的高级美术指导；
     3. **轻量级网页或低配手机跑不动真 3D 多边形网格，但纯 2D 图标又太单调**：缺少一种既能 360° 旋转、支持实时雨雪光影，又能在核显/手机浏览器里 `0.2–1.5 ms/帧` 满帧飞跑的极轻量 3D 资产方案；
     4. **商业 AI 视频剪辑工具按 Credit（积分）高价扣费，且改一个镜头要排队干等**：在传统工具里改第 2 个镜头时没法同时批注第 5 个镜头，且做完视频后缺少从发布到私信（DM）自动承接销售线索的闭环。
   - 今晚 Round 11（`R936`）精选的四个高热度开源项目，恰好组成了企业**“可玩广告与小游戏全自动生产线 + 立体折纸书级 3D 品牌官网 + 毫秒级体素切片伪 3D 资产 + 本地并行分镜剪辑与私信转化”**的互动增长引擎：
     - **用 `nexu-io/opengame` 将本地 Coding Agent 变成“可玩广告与多端小游戏超级工厂”**：内置 **25 套完整可编辑源码的爆款可玩模板**（涵盖 3D、体素、二次元、像素与 9:16 竖屏），支持 Claude Code、Codex、DeepSeek 等 **22 款本地 Agent** 一键换皮改玩法、自动跑数值平衡模拟与无头测试（Headless Playtesting），并**一键打包分发至 8 大游戏/小程序平台（微信、抖音、QQ、小红书、TapTap CLI、Telegram、itch.io）及 9 大主流广告网络的可玩广告（AppLovin、Meta、TikTok 等）**。
     - **用 `xikhar/papercraft` 零外部建模打造“绘本级手工立体折纸 3D 品牌官网与宣传片”**：把经过商业游戏验证的整套折纸材质与光学参数（哑光卡纸纹理、深色切边与受光面浅色高光、环境色柔和层叠阴影、移轴微距镜头 Tilt-Shift Macro Lens、折页铰链翻起动画）浓缩为标准 Agent 技能。无需外部 3D 模型，纯代码即可生成从地面缓缓折起展开的海港小镇、太空基地或产品故事页，并通过 `capture.py` 自适应导出 `9:16 Reel`、`4:5`、`16:9` 与 `4K` 成片。
     - **用 `danielwh2/sprite-stacking` 把 4 张平面像素图瞬间变成 `<1.5 ms/帧` 的可交互 3D 立体旋转资产**：只需提供（或由 Agent 用几行 Python 自动画出）顶、侧、前、后 4 张正交视图，`views_to_slices.py` 即可通过 NumPy 向量化体素雕刻（Voxel Carving）生成切片条、3D 法线贴图（`--normals`）与车灯/窗户自发光遮罩（`--emissive`）。其零内存分配 Typed-Array 光栅化器在 Chrome 中每帧仅需 **`0.2–1.5 ms`**，自带实时昼夜交替、水面雨滴波纹倒影、朝上表面积雪（`normZ`）的交互式场景查看器，并可一键导出 16 方向烘焙 PNG 序列帧。
     - **用 `blotato/contentskills` 在本机零积分费实现“故事板审批 + 多镜头并行改片 + 社媒私信转化”**：在本地 `http://localhost:4600/dashboard/` 提供可视化工作台——Agent 先生成分镜故事板（Storyboard）供人工点击 **Make my video** 批准；审片时点击任意镜头即可截图喂给 AI，且**支持多个镜头在后台并行修改（Parallel Scene Editing，改镜头 A 时无需等待即可继续批注镜头 B）**，内置 100+ 视觉主题特效（如人物背后的空间悬浮窗口 `spatial windows`），并打通 TikTok/Instagram 自动排期发布与评论转私信（DM Automation）销售承接。
2. **一句话选型核心结论**：
   - **选外部互动广告代理商 + 商业云视频积分订阅（外包定制 Playable Ads + 商业按 Credit 计费视频 SaaS + 独立私信营销 SaaS）**：适合每年仅做 1–2 次大型品牌曝光、完全没有内部前端与增长工程师的传统企业；
   - **选 `opengame` + `papercraft` + `sprite-stacking` + `contentskills` 自建互动增长与内容工场**：适合 **20–200+ 人规模的移动应用/游戏买量团队、跨境电商、消费科技品牌与新媒体内容工程团队**。在 40 人互动营销与增长工程团队基准下，可将月度综合制作与工具 TCO 从 **$9,550.00/月** 降至 **$325.00/月**（净省 **$9,225.00/月，降幅 -96.60%**），同时将跨 9 大广告网络的可玩广告与 3D 互动落地页交付周期从数周压缩至小时级。

---

## ② 🎯 客户与架构师灵魂拷问 Q&A（聚焦业务场景、架构落地与选型边界）

### Q1：【应用场景与选型边界】这四个开源项目分别针对企业数字营销与互动前端中的什么痛点？何时该选哪一个？

**A：按“买量可玩广告与小程序 → 3D 品牌叙事官网 → 超轻量网页/端侧 3D 物件 → 短视频并行剪辑与转化”四大场景对号入座：**

1. **场景一：移动买量可玩广告（Playable Ads）与微信/抖音互动小程序（`nexu-io/opengame` vs 外包广告工作室 vs 从零手写 Unity/Cocos 适配）**
   - **真实业务痛点**：在 AppLovin、Meta、TikTok 上投流时，可玩广告（Playable Ads）的转化率远高于普通视频，但每家广告平台对 HTML5 可玩包的文件大小（如 `<2MB` 或 `<5MB`）、MRAID 接口和内联资源格式要求各不相同；如果每次换个节日主题或新角色都找外包重写，不仅单条成本数千美元，还错过买量窗口期。
   - **何时必选 `opengame`**：当企业需要 **基于 25 套成熟爆款玩法模板快速换皮（Remix & Re-style）**，由本地 Agent 自动完成数值平衡与无头测试，并一键导出适配 **9 大广告网络（AppLovin / Meta / TikTok 等）的可玩广告包** 与 **8 大平台（微信/抖音/小红书/TapTap 等）的小游戏包** 时。

2. **场景二：极具高级手作质感的品牌故事页與产品发布会微缩景观（`xikhar/papercraft` vs 传统重型 GLTF 3D 官网）**
   - **真实业务痛点**：企业想做一个让人眼前一亮的新品发布页或品牌故事馆，用普通模板太俗气，找 3D 团队建写实 `.glb` 模型又动辄几十 MB、手机打开卡顿发热，且大模型直接写的普通 Three.js 场景往往像粗糙的塑料积木。
   - **何时必选 `papercraft`**：当品牌希望呈现 **温暖、精致、有实体触感的“立体折纸书（Pop-up Storybook / Paper Diorama）”风格** 时。它完全用代码生成带微距景深（Tilt-Shift）、纸张切边高光与折页展开动画的立体世界，且同一套场景自动适配手机竖屏（自动拉近镜头并避开底部字幕遮挡区）与桌面 4K 宽屏。

3. **场景三：超低开销可旋转 3D 产品图标、游戏道具与微缩街景（`danielwh2/sprite-stacking` vs WebGL 多边形建模 vs 静态 2D 贴图）**
   - **真实业务痛点**：在电商活动页、复古风互动应用或轻量级 Godot/Web 小游戏中，想放入几十个可 360° 旋转、带法线光照、车灯自发光和雨雪反射的 3D 物件（如车辆、建筑、奖杯），但既没有 3D 建模师，又不能引入重型 3D 引擎拖慢页面首屏。
   - **何时必选 `sprite-stacking`**：只需 4 张正交像素图（甚至无需绘图模型，Agent 用几行 Python 脚本就能画出四视图），即可通过体素雕刻生成 **每帧仅需 `0.2–1.5 ms` 的伪 3D 旋转组件** 或直接导出 16 方向序列帧 PNG，支持实时拖拽太阳角度投射 3D 阴影与雨天地面倒影。

4. **场景四：高频口播/无脸（Faceless）营销视频批量精修与私信转化（`blotato/contentskills` vs 按积分收费的商业云剪辑 SaaS）**
   - **真实业务痛点**：商业 AI 视频 SaaS 每渲染一分钟都要扣昂贵的 Credits，且网页编辑器无法直接调用本地庞大的素材库；更慢的是串行改稿——你让 AI 改第一段字幕特效时，整个会话被锁死，没法同时审阅修改后面五个片段。
   - **何时必选 `contentskills`**：当团队需要在本地 `localhost:4600/dashboard/` 上实现 **“先审故事板（Storyboard）再渲染 + 点击画面截图直传 Agent + 多镜头并行异步修改（Parallel Scene Editing）”**，并直接调用 100+ 特效主题、排期发布至 Instagram/TikTok 同时配置私信自动回复转化链路时。

---

### Q2：【端到端集成架构】如何将 `opengame`、`papercraft`、`sprite-stacking` 与 `contentskills` 串联成企业级“3D 品牌资产 → 可玩广告与互动页 → 并行视频宣发”生产流水线？

**A：构建“四层企业级游戏化互动体验与全渠道多模态买量架构”：**

1. **第一层：极轻量 3D/伪 3D 视觉资产与微缩世界合成层（`xikhar/papercraft` + `danielwh2/sprite-stacking`）**
   - **主视觉世界构建**：前端与创意 Agent 调用 `papercraft` 技能，读取品牌色板与参考情绪板（Moodboard），用纯 Three.js 代码构建具备移轴微距景深与折页铰链动画的立体折纸主题场景。
   - **高帧率旋转道具生产**：通过 `sprite-stacking` 的 `views_to_slices.py` 将 4 视图快速雕刻为 32–48 层体素切片，附带自动检测的 `--normals` 法线贴图与 `--emissive` 自发光遮罩，导出 `<1.5 ms/帧` 的独立交互 HTML 组件或 16 向精灵表供下游小游戏与网页直接复用。

2. **第二层：可玩广告（Playable Ads）与多端小游戏自动化工厂（`nexu-io/opengame`）**
   - 将第一层产出的视觉资产与玩法需求输入 `opengame`，基于 25 套内置可玩模板进行一键换皮与规则定制。
   - 自动运行内置的**逻辑校验（Logic Checks）、数值平衡模拟（Balance Simulation）与无头自动试玩（Headless Playtesting）**，自动生成游戏封面与实机预告片（Gameplay Trailers）。

3. **第三层：本地故事板审批与多镜头并行精剪中心（`blotato/contentskills` Dashboard）**
   - 将 `papercraft`（通过 `capture.py --size reel` 导出的竖屏动画）与 `opengame` 的实机录屏导入本地 `contentskills` 工作台（`http://localhost:4600/dashboard/`）。
   - 营销负责人先在浏览器审批分镜故事板（Storyboard），随后针对不同镜头并行下达修改指令（如叠加 `spatial windows` 空间悬浮窗、数据图表、3D 字幕与转场），所有镜头修改在本地并行渲染、零云端积分消耗。

4. **第四层：8 大游戏/小程序平台 + 9 大广告网络 + 社媒私信全渠道分发层**
   - **买量与小程序通道**：由 `opengame` 一键编译打包推送至 **微信小游戏、抖音小游戏、小红书、TapTap（官方 CLI 引导）、Telegram、itch.io** 以及 **AppLovin、Meta、TikTok 等 9 大可玩广告网络**。
   - **社媒内容与线索转化通道**：由 `contentskills` 自动将精剪短视频与轮播图文（Carousels）排期发布至 Instagram / TikTok，并挂载 DM Automation 将视频评论与私信互动自动转化为销售线索。

---

### Q3：【核心机制与优缺点边界】在生产环境落地这四个项目时，架构师必须注意哪些性能约束、许可证隔离与平台审核要点？

**A：四大核心技术机制与生产防踩坑指南如下：**

1. **`nexu-io/opengame` 的“9 大可玩广告网络包体预算与无头测试门禁”**：
   - **核心优势**：Apache-2.0 开源，一次性打通 22 款本地 Coding Agent、8 大发布平台与 9 大买量广告网络。
   - **架构防坑点**：AppLovin、Meta、Unity Ads 等可玩广告网络对首包加载体积、外链请求禁令与首次交互时间（Time-to-First-Interaction）有极其严苛的硬限制——在导出可玩广告包前，必须强制跑通 `opengame` 内置的无头自动试玩（Headless Playtesting）与包体检查，并优先使用像 `sprite-stacking` 这样极小体积的程序化切片资产替代动辄数 MB 的重型 3D 模型。

2. **`xikhar/papercraft` 的“非互相穿插铰链几何（Non-Intersecting Card Hinges）与画幅自适应”机制**：
   - **核心优势**：内置了经过商业发行的折纸结构原语（十字插槽 `slotted crosses`、多层平卡 `layered flats`、折叠盒与棱柱 `folded boxes/prisms`、穹顶 `domes`）与 `measure-and-critique` 自检循环。
   - **架构防坑点**：折纸风格最忌讳“两张卡纸在折叠或角色走动时发生 Z-fighting 穿模闪烁”以及“竖屏模式下主体被短视频平台的底部文案遮挡”——必须遵循 `papercraft` 的 `SKILL.md` 规范，使用其内置的铰链偏移量与相机短边自适应法则（竖屏 `9:16` 自动推近镜头并将视觉中心上移避开字幕区）。

3. **`danielwh2/sprite-stacking` 的“四视图比例对齐与法线/自发光缓存”机制**：
   - **核心优势**：依靠角度与光照键值缓存（Angle/Lighting-Keyed Prop Sprite Caching），在普通浏览器 CPU 上即可跑出 `0.2–1.5 ms/帧` 的实时阴影与雨雪反射效果。
   - **架构防坑点**：体素雕刻（Carve）的核心规则是**“只有当顶、侧、前、后四个正交视图在该位置都存在像素时，该体素才会被保留”**——因此如果四张视图的高宽比例或车头朝向不一致，雕刻出的模型会被意外削平！在命令行调用 `views_to_slices.py` 时，务必对圆柱体开启 `--round`、明确指定 `--side-nose right/left` 与 `--order reading`，并先检查输出的 `--preview check.png`。

4. **`blotato/contentskills` 的 `AGPL-3.0` 许可证隔离与社媒自动化合规边界**：
   - **核心优势**：本地 `localhost:4600/dashboard/` 零积分消耗、支持点击画面直接截图喂给 Agent 以及多镜头并行编辑。
   - **架构防坑点**：① `contentskills` 采用 **AGPL-3.0** 协议，企业应将其部署在内容营销团队的本地工作站或内部独立创作服务器上运行，切勿将其代码打包改造成对外收费的 SaaS 产品；② 在启用自动发帖与 DM 私信自动化转化功能时，必须遵守 Instagram / TikTok 官方 API 的消息触发频次限制（仅对主动评论或发起会话的用户触发私信回复），防止企业官方社媒账号被判定为垃圾群发而限流。

---

## ③ 🧭 直观可视化图解（选型决策树 + 企业集成参考架构图 + 业务流时序图）

### 3.1 企业互动营销、可玩广告、3D 品牌页面与并行视频工场选型决策树

```mermaid
flowchart TD
    Start["🏢 企业互动获客、3D 品牌体验与多模态宣发选型"] --> Q1{"当前核心业务目标是什么？"}

    Q1 -->|"1. 制作高转化可玩广告 (Playable Ads) 或微信/抖音品牌小游戏"| GameCheck{"是否需要跨多端平台与多广告网络一键分发？"}
    GameCheck -->|"基于 25 套模板快速换皮 + 投流 9 大广告网 & 8 大平台"| OpenGame["✅ 部署 nexu-io/opengame (Apache-2.0)<br/>• 支持 Claude Code / Codex / DeepSeek 等 22 款本地 Agent<br/>• 自动数值平衡模拟 + 无头试玩 (Headless Playtesting)<br/>• 一键发布微信/抖音/TapTap 等 8 平台 + AppLovin/Meta/TikTok 9 大广告网"]

    Q1 -->|"2. 打造极具辨识度的 3D 品牌官网、故事着陆页或竖屏宣传片"| StyleCheck{"追求哪种 3D 视觉风格与性能体积比？"}
    StyleCheck -->|"温暖精致的‘手工立体折纸书 (Pop-up Diorama)’风格"| Papercraft["✅ 引入 xikhar/papercraft (MIT · Three.js)<br/>• 哑光卡纸 + 切边高光 + 移轴微距镜头 + 折页铰链动画<br/>• 同一场景自适应 16:9 / 9:16 Reel (自动避让字幕) / 4K<br/>• capture.py 一键渲染多画幅高清静帧与 MP4"]
    StyleCheck -->|"超轻量 (<1.5ms/帧) 可 360° 旋转复古像素伪 3D 道具/街景"| SpriteStack["✅ 引入 danielwh2/sprite-stacking (MIT)<br/>• 4 正交视图 NumPy 体素雕刻 -> 36-48 层切片 + 法线/自发光<br/>• 实时昼夜 + 太阳阴影 + 雨水倒影 / 积雪 (normZ)<br/>• 导出独立交互 Viewer 或 16 方向 PNG 精灵表"]

    Q1 -->|"3. 批量剪辑产品短视频、加 100+ 特效并自动承接社媒私信线索"| ContentCheck{"如何摆脱商业视频 SaaS 的积分扣费与串行等待？"}
    ContentCheck -->|"本地故事板审批 + 多镜头并行修改 + 社媒 DM 转化"| ContentSkills["✅ 部署 blotato/contentskills (localhost:4600)<br/>• 先审 Storyboard 再制片 + 一键截图喂给 Agent<br/>• 多镜头并行编辑 (Parallel Scene Editing) 省数小时等待<br/>• 100+ 主题特效 + IG/TikTok 排期与私信销售自动化"]
```

---

### 3.2 企业级“折纸/体素 3D 资产 → 可玩广告多网分发 → 并行视频精剪与私信转化”参考架构图

```mermaid
flowchart TB
    subgraph AssetLayer["🎨 第一层：零外包程序化 3D 与伪 3D 品牌视觉资产层 (papercraft + sprite-stacking)"]
        PaperEngine["xikhar/papercraft 立体折纸书引擎 (Three.js)<br/>哑光卡纸 · 切边高光 · 移轴微距镜头 · 折页铰链 · capture.py 多画幅渲染"]
        VoxelSlicer["danielwh2/sprite-stacking 四视图体素雕刻器<br/>views_to_slices.py · --normals 3D 法线 · --emissive 自发光 · 0.2–1.5ms/帧光栅化"]
    end

    subgraph PlayableLayer["🎮 第二层：可玩广告与多端互动小游戏超级工厂 (nexu-io/opengame)"]
        RemixStudio["25 套内置可玩模板一键换皮 (支持 22 款本地 Coding Agent)<br/>3D / 体素 / 二次元 / 像素 / 9:16 竖屏玩法定制"]
        AutoVerify["自动化质量门禁与多端编译器<br/>逻辑检查 · 数值平衡模拟 · 无头试玩 (Headless Playtest) · 自动生成实机预告片"]
    end

    subgraph VideoLayer["🎬 第三层：本地故事板审批与多镜头并行剪辑中心 (blotato/contentskills)"]
        LocalStudio["本地可视化仪表盘 (http://localhost:4600/dashboard/)<br/>Storyboard 故事板预审 · 画面一键 Screenshot 直传 Agent · 零云端积分费"]
        ParallelEdit["多镜头并行异步修改引擎 (Parallel Scene Editing)<br/>内置 100+ 视觉特效与主题 (spatial windows / 3D 图表 / 动态字幕)"]
    end

    subgraph DistLayer["🚀 第四层：8 大游戏平台 + 9 大买量广告网 + 社媒 DM 销售转化层"]
        AdNetworks["9 大可玩广告网络 & 8 大游戏/小程序平台<br/>AppLovin · Meta · TikTok · 微信/抖音/QQ小游戏 · 小红书 · TapTap CLI · Telegram"]
        SocialDm["社媒自动排期与私信线索承接 (DM Automation)<br/>Instagram / TikTok 视频与轮播图发布 · 互动评论自动触发私信销售转化"]
    end

    PaperEngine --> RemixStudio
    VoxelSlicer --> RemixStudio
    PaperEngine -->|"capture.py 导出 9:16/4K 镜头"| LocalStudio
    RemixStudio --> AutoVerify
    AutoVerify -->|"导出实机录屏与预告片"| LocalStudio
    AutoVerify --> AdNetworks
    LocalStudio --> ParallelEdit
    ParallelEdit --> SocialDm
```

---

### 3.3 品牌互动活动从 3D 折纸/体素资产生成、可玩广告打包到并行视频宣发全链路时序图

```mermaid
sequenceDiagram
    autonumber
    actor Growth as 互动营销 / 增长负责人
    participant Paper as xikhar/papercraft & sprite-stacking
    participant Game as nexu-io/opengame (Super Game Agent)
    participant Studio as blotato/contentskills (localhost:4600)
    participant Channels as 9 大广告网 / 微信抖音 / IG & TikTok

    Growth->>Paper: 1. 要求生成品牌新品主题的“立体折纸小镇”着陆页与可旋转 3D 产品模型
    Paper-->>Growth: 2. papercraft 生成移轴微距折纸场景；sprite-stacking 雕刻出 <1.5ms/帧带雨雪光影的旋转道具
    Growth->>Game: 3. 选定 opengame 9:16 竖屏模板，注入品牌道具定制互动小游戏与可玩广告
    Game->>Game: 4. 自动执行逻辑校验、数值平衡模拟与无头自动试玩 (Headless Playtesting)
    Game-->>Channels: 5. 一键打包发布至微信/抖音/小红书/TapTap 及 AppLovin/Meta/TikTok 9 大可玩广告网
    Growth->>Studio: 6. 将折纸动画 (capture.py) 与小游戏实机录屏拖入 contentskills (localhost:4600)
    Studio-->>Growth: 7. 生成分镜故事板 (Storyboard)，负责人点击 "Make my video" 批准渲染
    Growth->>Studio: 8. 在第 1 镜头点 Screenshot 加 spatial windows 特效，同时并行批注修改第 3、5 镜头字幕
    Studio->>Studio: 9. 多个镜头在本地并行渲染合成，秒级刷新预览（0 云端 Credits 消耗）
    Studio-->>Channels: 10. 自动排期发布至 Instagram / TikTok 并激活评论转 DM 私信销售自动化
```

---

## ④ 📊 同类开源与商业云服务横向选型决策矩阵

以下矩阵从**核心定位、最适用企业场景、量化技术指标、集成成本、开源协议与月度 TCO** 六个维度，对比本轮四大项目与传统外包制作 / 商业按积分计费 SaaS 方案：

| 对比维度 | `nexu-io/opengame` (`★ 4,020` · `#4` `670 ★/d`) | `xikhar/papercraft` (`★ 2,035` · `#12` `204 ★/d`) | `danielwh2/sprite-stacking` (`★ 1,291` · `#15` `117 ★/d`) | `blotato/contentskills` (`★ 337` · `#40` `34 ★/d`) | 传统商业方案（外包可玩广告 + 重型 3D 外包 + 按积分计费云视频 SaaS） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **核心业务定位** | 面向 22 款本地 Agent 的**全栈 3D/小游戏与跨 9 网可玩广告（Playable Ads）工厂** | 纯代码生成**手工立体折纸书（Pop-up Papercraft）风格 3D 网页与视频**技能 | 将 4 视图自动体素雕刻为 **毫秒级伪 3D 旋转精灵与实时光影天气场景**技能 | 本地优先的 **AI 视频故事板审批、多镜头并行剪辑、100+ 特效与私信转化**技能包 | 找外部工作室定制 H5 买量广告与 3D 页面 + 购买按分钟/积分扣费的云剪辑 SaaS |
| **最适用企业场景** | 移动应用/游戏买量可玩广告、品牌节日互动微信/抖音/小红书小游戏快速换皮上线 | 高辨识度品牌故事官网、新品微缩景观互动页、自适应 `9:16 Reel` 与 `4K` 折纸动画 | 轻量级网页 360° 旋转产品展示、带昼夜雨雪光影的互动街景、导出 16 向 PNG 精灵表 | 口播/无脸营销视频精剪、多镜头并行异步改稿、社媒轮播图生成与评论转 DM 销售 | 预算极其充裕、对数周外包排期不敏感且无内部编码 Agent 的传统品牌部 |
| **量化工程指标** | **25 套可玩源码模板**、适配 **22 款 Agent**、分发 **8 大游戏平台 + 9 大广告网** | **5 套完整示范世界 + 16 帧多行业样板**、移轴微距镜头、`capture.py` 多画幅直出 | Chrome 内 **`0.2–1.5 ms/帧`**、支持 **15–48 层切片**、自动生成 `--normals` 与 `--emissive` | 本地 **`localhost:4600` 仪表盘**、**100+ 主题特效**、**多镜头并行编辑**、0 积分费 | 外包一条跨网 Playable Ad 动辄 `$3K–$10K`；云视频 SaaS 串行等待且按积分高价扣费 |
| **集成与运维成本** | **低**（Node.js `22.18+`，直接对接本地 Claude Code / Codex / DeepSeek CLI） | **极低**（`npx skills add xikhar/papercraft`，遵循 `agentskills.io` 开放标准） | **极低**（`npx skills add danielwh2/sprite-stacking`，仅依赖 Python 3 + Pillow + NumPy） | **低**（Claude Code 插件或 `setup` 一键安装，完全在本地电脑运行） | **高**（漫长的商务外包招标、多广告网 SDK 反复联调返工与多套 SaaS 续费） |
| **开源协议** | **Apache-2.0** | **MIT** | **MIT** | **AGPL-3.0**（作为本地创作工作台独立运行） | 闭源商业外包合同（源码往往不交付或按渠道额外收费） |
| **40 人团队月均 TCO** | **$0 许可费**（省去高昂的可玩广告外包与跨渠道移植费） | **$0 许可费**（纯代码生成，省去外部 3D 美术建模与贴图采购费） | **$0 许可费**（几行脚本生成四视图并雕刻，零 GPU 负担） | **$0 许可费**（本地算力与自有 Token，彻底告别云视频积分充值） | **$9,550.00 / 月**（切换至上述 Path C 自建互动增长栈后降至 **$325.00 / 月**，净省 **-96.60%**） |

---

## ⑤ 🧪 应用落地定量收益 / TCO 对比与 7-Card 报告口径

为帮助互动营销总监、买量增长负责人与 FinOps 委员会量化投资回报，我们以 **40 人规模的企业互动营销、可玩广告（Playable Ads）工程与多模态内容增长团队**（每月上线 6 款跨 9 大广告网络的可玩广告与微信/抖音品牌互动小游戏、发布 8 个 3D 创意品牌活动页、精剪并分发 80+ 条特效短视频与社媒轮播图，工程师与创意设计人员综合人力工时成本按 `$100.00/小时` 计算）为基准，建立闭式（Closed-Form）月度 TCO 精算模型：

### 5.1 三种架构路径月度 TCO 闭式定量对比表（Provenance: `synthetic` · `independently_reproduced = false`）

| 成本构成项 | Path A：外包可玩广告/3D 制作 + 商业可玩广告打包 SaaS + 按积分计费云视频剪辑与私信 SaaS | Path B：商业低代码互动广告平台 + 商业云视频与社媒排期企业席位 | Path C：`opengame` + `papercraft` + `sprite-stacking` + `contentskills` 自建互动增长工场 | Path C 对比 Path A 净节省 |
| :--- | :--- | :--- | :--- | :--- |
| **可玩广告打包订阅、3D 素材采购、云视频积分包与社媒自动化 SaaS 费** | **$5,300.00 / 月**<br/>（多渠道 Playable Ad 商业导出许可 + 外部 3D 模型采购 + 云视频渲染 Credits + 社媒 DM 营销 SaaS） | **$2,750.00 / 月**<br/>（商业互动广告模板订阅 + 云端视频/社媒协作席位） | **$90.00 / 月**<br/>（本地 Agent 调用增量 Token 与共享构建机存储开销，`base_hardware_capex = not_measured`） | **-$5,210.00 / 月** (`-98.30%`) |
| **跨 9 大广告网手工适配、3D 建模调优与视频串行改稿人工工时** | **42.5 小时 / 月 × $100.00/h = $4,250.00 / 月**<br/>（手工适配 AppLovin/Meta/TikTok/微信小游戏包 `16h` + 手工调 3D/像素模型 `12.5h` + 视频串行等待改稿 `14h`） | **9.0 小时 / 月 × $100.00/h = $900.00 / 月**<br/>（平台模板微调与导出检查） | **2.35 小时 / 月 × $100.00/h = $235.00 / 月**<br/>（审阅 `opengame` 无头试玩报告、验收 `papercraft` 页面与 `contentskills` 故事板批准） | **-$4,015.00 / 月** (`-94.47%`) |
| **月度总拥有成本（Total Monthly TCO）** | **$9,550.00 / 月** | **$3,650.00 / 月**（省 `-61.78%`） | **$325.00 / 月** | **-$9,225.00 / 月（净省 -96.60%）** |
| **核心获客与效率收益** | 可玩广告迭代慢；传统 3D 网页臃肿卡顿；云剪辑串行改稿耗时且扣积分 | 模板受限易同质化，且无法本地零成本并行编辑多镜头 | **25 模板一键发 8 平台 + 9 广告网** + **折纸/体素极速 3D** + **本地多镜头并行精剪** | **买量转化率提升 + 制作周期缩短 10 倍** |

> **数据溯源与护栏声明（Guardrails）**：上述闭式 TCO 参数（`Path A = $5,300.00 + 42.5h × $100.00 = $9,550.00/月`，`Path C = $90.00 + 2.35h × $100.00 = $325.00/月`，净节省 `$9,225.00/月 [-96.60%]`）代表面向 40 人企业互动营销、可玩广告与内容增长团队的标准化架构精算场景（`provenance: synthetic`, `independently_reproduced: false`）；存量创作工作站硬件折旧记为 `base_hardware_capex = not_measured`，Track B 黑马仓库单日增量记为 `track_b_stars_today = not_measured`，绝不将未测量值虚构为零。

---

## ⑥ 🛠️ 企业引入与架构评审 Checklist（Actionable Architecture Review Checklist）

在将 `nexu-io/opengame`、`xikhar/papercraft`、`danielwh2/sprite-stacking` 与 `blotato/contentskills` 引入企业生产环境前，请逐项落实以下 10 条架构评审清单：

- [ ] **1. `opengame` 环境（Node.js `22.18+`）与 25 套内置可玩模板基线化**：在团队开发机初始化 `opengame`，验证与本地 Claude Code、Codex 或 DeepSeek (DSH) 的 MCP 连接，并将 25 套可玩模板建立为内部快速换皮（Remix）基线库。
- [ ] **2. 可玩广告上线前强制通过无头自动试玩（Headless Playtesting）与数值平衡模拟**：在导出任何面向微信/抖音小游戏或买量广告网的构建包前，必须运行 `opengame` 内置的自动化逻辑检查与无头试玩，确保零死锁与首屏交互流畅。
- [ ] **3. 校验 9 大广告网络（AppLovin / Meta / TikTok 等）的单包体积与内联规范**：针对不同买量渠道启用对应的 `opengame` 导出 Preset，优先采用程序化生成的折纸/体素切片资产将可玩广告包体积严格控制在渠道上限（如 `<2MB` / `<5MB`）以内。
- [ ] **4. `papercraft` 折页铰链防穿模检查与 `measure-and-critique` 视觉闭环**：在构建折纸风格 3D 品牌页时，启用技能内置的 `measure-and-critique` 检查循环，确认多层卡纸与角色卡片在折叠运动时无几何穿插（Z-fighting）。
- [ ] **5. 使用 `papercraft` 的 `capture.py` 验证横竖屏（`16:9` / `9:16 Reel` / `4K`）安全区**：在导出移动端竖屏页面或短视频片段（`--size reel`）时，确认镜头自动推近且核心折纸主体避开了短视频平台底部文案与右侧图标遮挡区。
- [ ] **6. `sprite-stacking` 四视图正交对齐与 `--preview check.png` 预检**：在运行 `views_to_slices.py` 进行体素雕刻时，明确指定 `--order reading`、`--side-nose` 与圆形物体的 `--round` 参数，并先审阅 `check.png` 确认四视图无比例错位削边。
- [ ] **7. 开启 `sprite-stacking` 的 `--normals` 与 `--emissive` 实现 `<1.5 ms/帧` 动态光影**：为网页端旋转道具生成匹配的 3D 法线贴图条与车灯/屏幕自发光遮罩条，利用其角度/光照缓存机制在核显与手机浏览器上保持 60 FPS 满帧运行。
- [ ] **8. 本地部署 `contentskills` (`localhost:4600/dashboard/`) 故事板预审门禁**：规定所有批量生成的营销短视频必须先在本地 Dashboard 完成分镜故事板（Storyboard）人工审批，点击 **Make my video** 后方可触发完整视频渲染。
- [ ] **9. 善用 `contentskills` 的画面一键 Screenshot 与多镜头并行修改（Parallel Editing）**：培训内容团队直接在预览画面点击 Screenshot 定位视觉问题，并对多个待改镜头同时下发并行编辑指令，彻底消除串行排队等待。
- [ ] **10. `contentskills` 的 `AGPL-3.0` 本地边界与社媒 DM 自动化限流合规**：将 `contentskills` 严格作为内部本地创作工具运行，并在配置 Instagram / TikTok 私信自动化转化规则时设置合理的回复延迟与频次上限以符合平台反垃圾规范。
