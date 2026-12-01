# 证据驱动二维 CAD 自动制图与 OQA 验收（`Haruhi764/OmniCAD-Skill`）、2,882 参数离线程序化音效工作室（`LuminaBench/lumina-sfx`）、单张参考图生成可安装字体家族（`qianyushen/fonter-skill`）与 57 行同源时钟音画同步短片技能（`JamesDimachkie/make-the-film`）选型与集成架构 FAQ

> **文档类型**：企业 AI 解决方案架构师（AI Solution Architect）选型决策指南（GitHub Trending AI 雷达 2026-12-01 Night Round 4 / 累计第 948 轮）
> **覆盖项目**：[`Haruhi764/OmniCAD-Skill`](https://github.com/Haruhi764/OmniCAD-Skill)（`created: 2026-11-19`、`12d`、`★ 313`、`26 ★/d`、`47 forks`、`MIT`、Python：面向编码智能体的开源二维工程制图与出厂质量验收（OQA）技能 `v1.2.0`，支持纯 Python 免安装 AutoCAD 生成可编辑 `DXF` 或调用 Windows AutoCAD 原生出图 `DWG`/`PDF`，内置任务超时与检查点、五类专业工程图纸验收与逐页打印比对）· [`LuminaBench/lumina-sfx`](https://github.com/LuminaBench/lumina-sfx)（`created: 2026-11-21`、`10d`、`★ 317`、`32 ★/d`、`16 forks`、`NOASSERTION`、TypeScript：面向编码智能体的离线程序化声音设计工作室 `v1.5`，内置 **2,882 个可编辑音效参数模型**，从单次按键声到多视角空间暴风雨/喷气机座舱声场均可纯离线合成并导出免版税商业 `.wav`）· [`qianyushen/fonter-skill`](https://github.com/qianyushen/fonter-skill)（`created: 2026-11-17`、`14d`、`★ 282`、`20 ★/d`、`0 forks`、`MIT`、Python：仅凭一张参考图一键产出完整可安装 `.otf` + `.ttf` 字体文件（含 `A-Z`、`a-z`、`0-9`，已通过 Adobe Creative Cloud 全家桶实测）与零 Token 消耗的 Pantone 撞色字体样张海报，纯 Python 依赖免装二进制 `potrace` 或 ImageMagick）· [`JamesDimachkie/make-the-film`](https://github.com/JamesDimachkie/make-the-film)（`created: 2026-11-29`、`2d`、`★ 150`、`75 ★/d`、`14 forks`、`Apache-2.0`：遵循 `agentskills.io` 标准的 **57 行极简导演级短片生成技能**，让编码智能体从零编写自定义渲染器——水墨流体、16-bit 像素、3D 体素、定格黏土、体积毛发、光线步进峡谷——并在同一主时钟上合成同步音轨，零视频框架锁死）
> **核心场景**：当企业工业设计、智能硬件研发与品牌数字内容团队尝试用 AI 替代传统外包生产专业数字资产（**2D 机械/建筑 CAD 工程图、品牌专属定制字体、应用与视频免版税空间音效、以及高辨识度产品发布短片**）时，单纯调用通用多模态大模型往往面临**“生成的图纸尺寸不闭合无法进 AutoCAD 修改、生成的艺术字只是位图无法装进系统打字、云端生成音频按秒计费且存在版权风险、以及 AI 视频音画不同步且画面风格不可控”**四大难题。本文拆解如何将这四个专业资产编译技能组合为企业级 **“可编辑矢量/工程参数化多模态生产工作台”**。

---

## 一、📌 核心结论速览（选型一句话结论）

1. **需要让 AI 根据参数规范自动绘制可编辑二维机械/结构工程图（如阶梯传动轴、凸台法兰），并强制执行五类工程级出图质量验收（OQA）与逐页打印对照** ➔ 选 **[`Haruhi764/OmniCAD-Skill`](https://github.com/Haruhi764/OmniCAD-Skill)（`★ 313`，`26 ★/d`，`MIT`）**。
   - **通俗原理**：让大模型直接画工程图图片毫无工业价值。`OmniCAD-Skill`（`v1.2.0`）走的是“参数化可编辑 `DXF` + 限定范围局部改图 + 证据驱动 OQA 验收”路线：在 Linux/macOS 上用纯 Python 就能直接生成标准 `DXF`；在 Windows 上还能驱动原生 AutoCAD 导出 `DWG` 与 `PDF`，并逐页比对公差、剖视、孔位 PCD 与图框规范。
2. **需要为企业 App、交互网页、宣传片或游戏批量定制完全免版税、无版权纠纷的 UI 交互音效与多视角空间环境音（Spatial Audio）** ➔ 选 **[`LuminaBench/lumina-sfx`](https://github.com/LuminaBench/lumina-sfx)（`★ 317`，`32 ★/d`）**。
   - **通俗原理**：去商业音效库买素材既贵又难卡准画面帧率。`lumina-sfx` 把 2,882 个可编辑声音合成器装进本地 Node.js 技能里，Agent 可以在完全断网状态下调教按键反馈、环绕脚步声或座舱内外同源雷暴声，直接导出免署名（Royalty-Free）的商业级 `.wav` 音频。
3. **需要将品牌部手绘的 Logo 字样或参考视觉一键转化为全套可装进 Windows / macOS 与 Adobe 全家桶直接打字的 `.otf` / `.ttf` 标准矢量字体文件** ➔ 选 **[`qianyushen/fonter-skill`](https://github.com/qianyushen/fonter-skill)（`★ 282`，`20 ★/d`，`MIT`）**。
   - **通俗原理**：只需拖入一张参考字图，只有第一步扩充单词样图调用一次内置生图能力，后续的平面化、切字母（`segment_word.py`）、纯 Python 矢量化（`potracer`）、字距字高对齐、封装 `.otf`/`.ttf`（`build_family.py`）与生成 Pantone 撞色样张海报（`make_specimen.py`）全部在本地用 Python 零 Token 完成。
4. **需要用极低 Token 成本从一句话简报生成音画毫秒级同源同步、具有独特视觉美学（水墨、体素、光线步进、定格黏土）的产品宣发短片** ➔ 选 **[`JamesDimachkie/make-the-film`](https://github.com/JamesDimachkie/make-the-film)（`★ 150`，`75 ★/d`，`Apache-2.0`）**。
   - **通俗原理**：仅用 57 行高密度 `SKILL.md` 指导编码智能体抛弃臃肿模板，针对每个镜头直接编写定制渲染代码与同源时钟（Same Clock）程序化合成音轨，彻底消除画面与配乐脱节的问题。

---

## 二、🎯 客户与架构师灵魂拷问 Q&A（深度架构拆解）

### Q1：这四个参数化/代码化创意与工程技能 vs 商业多模态云 API（Midjourney + ElevenLabs SFX + Runway/Sora + 商业字体采购）怎么选？

- **四维参数化可编辑资产交付栈（Path C）**：
  1. **工业级 2D 工程制图面 ➔ `Haruhi764/OmniCAD-Skill`**：输出可编辑 `DXF`/`DWG`/`PDF` 与五类 OQA 验收证据。
  2. **品牌专属字库编译面 ➔ `qianyushen/fonter-skill`**：输出 Adobe 兼容 `.otf`/`.ttf` 字库与矢量样张海报。
  3. **离线空间音效合成面 ➔ `LuminaBench/lumina-sfx`**：基于 2,882 个可编辑音效模型离线导出免版税 `.wav`。
  4. **同源时钟代码短片面 ➔ `JamesDimachkie/make-the-film`**：57 行技能驱动多画风自定义渲染与音画同步成片。
- **何时选商业生成式云 API？**
  - 当业务需要写实真人口播、实景航拍镜头或复杂人声配音时，商业视频/语音大模型（Sora / Kling / ElevenLabs / Azure AI Speech）不可替代。
  - **何时引入本轮开源四件套（Path C）？** 当交付物必须是**精确到毫米级公差的可编辑 CAD 图纸（`.dxf`/`.dwg`）**、**可安装在操作系统里排版的矢量字库（`.ttf`/`.otf`）**、**零版权隐患的可编程 UI/空间音效（`.wav`）**、以及**帧级音画同步的风格化代码宣发短片**时，Path C 不仅解决了纯像素大模型“不可编辑、不可工程化”的死穴，还能节省 **96.76%** 的商业授权与人工矢量化返工成本。

### Q2：如何将这四个技能集成进企业产品研发与品牌资产流水线？

1. **硬件/结构工程图纸流水线（`OmniCAD-Skill`）**：
   - 机械或硬件工程师输入 JSON/YAML 结构参数（如轴径、法兰孔距 PCD、键槽规格），Agent 调用 `OmniCAD-Skill` 在无头容器中生成 `DXF` 并运行 `v1.2.0` 五类 OQA 检查；通过后在 Windows 构建节点调用 AutoCAD 批量出图 `DWG` 与 `PDF` 归档。
2. **品牌视觉与交互声学资产库（`fonter-skill` + `lumina-sfx`）**：
   - 品牌升级时，用 `fonter-skill` 从获批的原创主视觉字样生成专属 `.otf`/`.ttf` 字库与 Pantone 样张；同时用 `lumina-sfx` 从 2,882 个参数化音效中调配专属产品按键音与提示音，统一纳入企业 Design System。
3. **产品发布短片自动化合成（`make-the-film` + `lumina-sfx`）**：
   - 新特性发版时，由 `make-the-film` 编写同源时钟的多画风代码渲染镜头，并叠加 `lumina-sfx` 导出的多视角空间音效，一键渲染高清发布视频。

### Q3：企业商用落地有哪些知识产权（IP）与合规红线？

- **架构师避坑红线**：
  1. **`fonter-skill` 输入参考图的字体版权合规**：企业在使用 `qianyushen/fonter-skill` 生成商业发布字库时，输入的参考图**必须来自企业内部设计师原创手绘或已获商业衍生授权的字样**，严禁直接截取受版权保护的第三方商业付费字体用于商业发行。
  2. **`lumina-sfx` 允许商用成片、禁止转售音效包**：根据 `LuminaBench/lumina-sfx` 许可条款，导出的 `.wav` 音效可免版税、免署名用于商业游戏、应用、视频与 Demo；但**严禁将其 2,882 个音效库打包转售为竞品音效包、采样库、AI 训练数据集或二级 Agent 技能**。
  3. **`OmniCAD-Skill` 生产加工前双人会签**：尽管 `OmniCAD-Skill` 内置了五类 OQA 验收与逐页打印对照，涉及实体 CNC 机加工、承重结构或安全件的 `DXF`/`DWG` 图纸在发往工厂前，仍须由持证机械工程师完成最终公差签字放行。

---

## 三、🧭 直观可视化图解（Mermaid 决策树 + 集成架构 + 时序图）

![Night Round 4 (R948) OmniCAD-Skill + lumina-sfx + fonter-skill + make-the-film Architecture](../../../assets/github-ai-radar-2026-12-01-r4-r948-omnicad-luminasfx-fonter-makethefilm.svg)

### 3.1 架构师选型决策树

```mermaid
flowchart TD
    A["企业工程 CAD 制图、专属字库、空间音效与代码短片选型"] --> B{"目标交付物需要具备什么工程属性？"}
    B -- "写实真人口播或实景纪实视频镜头" --> C["选用商业视频/语音大模型 PaaS<br/>(Azure OpenAI Sora / Speech / ElevenLabs)"]
    B -- "需要毫米级可编辑 2D DXF/DWG 工程图 + 五类 OQA 出图验收" --> D["选用 Haruhi764/OmniCAD-Skill v1.2.0<br/>(MIT · ★313 · 纯 Python DXF + AutoCAD DWG/PDF + 逐页 OQA)"]
    B -- "需要从 2,882 个可编辑模型离线合成免版税商业 .wav 空间音效" --> E["选用 LuminaBench/lumina-sfx v1.5<br/>(★317 · 2,882 可调音效 · 双视角空间声场 · 零 API 费用)"]
    B -- "需要凭单张原创字样图一键编译 Adobe 可用的 .otf/.ttf 字库" --> F["选用 qianyushen/fonter-skill<br/>(MIT · ★282 · 纯 Python 切字矢量化 + 零 Token 撞色样张海报)"]
    B -- "需要 57 行极简技能驱动同源时钟音画同步的多画风代码短片" --> G["选用 JamesDimachkie/make-the-film<br/>(Apache-2.0 · ★150 · 水墨/体素/光线步进自定义渲染 + 同步音轨)"]
```

### 3.2 企业端到端参数化工程与多模态品牌资产集成架构图

```mermaid
flowchart LR
    subgraph CAD_Plane["1. 证据驱动 2D CAD 工程制图面"]
        CAD["Haruhi764/OmniCAD-Skill v1.2.0 (MIT)<br/>参数化 DXF/DWG/PDF · 5 类专业图纸 OQA & 逐页打印比对"]
    end

    subgraph Brand_Font["2. 原创字样转标准字库编译面"]
        FONT["qianyushen/fonter-skill (MIT)<br/>单图切词矢量化 · fonttools/potracer · .otf/.ttf + Pantone 海报"]
    end

    subgraph Audio_Film["3. 离线空间音效与同源时钟短片面"]
        SFX["LuminaBench/lumina-sfx v1.5<br/>2,882 可编辑音效 · 离线导出免版税商业 .wav"]
        FILM["JamesDimachkie/make-the-film (Apache-2.0)<br/>57 行 SKILL.md · 多画风代码渲染 + 同源时钟音轨"]
        SFX --> FILM
        FONT --> FILM
    end
```

### 3.3 端到端 CAD 图纸 OQA 验收与多模态品牌发布资产合成时序图

```mermaid
sequenceDiagram
    participant Eng as 硬件工程师 / 品牌设计师
    participant CAD as Haruhi764/OmniCAD-Skill
    participant Font as qianyushen/fonter-skill
    participant SFX as LuminaBench/lumina-sfx
    participant Film as JamesDimachkie/make-the-film

    Eng->>CAD: 1. 输入传动轴/法兰结构参数 JSON，启动 v1.2.0 带超时保护的自动制图
    CAD-->>Eng: 2. 生成可编辑 DXF/DWG/PDF，完成五类 OQA 检验与逐页打印比对报告
    Eng->>Font: 3. 上传原创手绘品牌字样参考图
    Font-->>Eng: 4. 离线矢量化封装 A-Z/a-z/0-9 标准 .otf/.ttf 字库并输出 Pantone 样张海报
    Eng->>SFX: 5. 从 2,882 个参数化音效中分层调制产品交互音与双视角空间声场 (.wav)
    Eng->>Film: 6. 执行 57 行 make-the-film 技能，在同一主时钟上渲染多画风代码短片并合成音轨
```

---

## 四、📊 同类开源与商业云服务横向选型决策矩阵

| 对比维度 | `Haruhi764/OmniCAD-Skill` (`★ 313`) | `LuminaBench/lumina-sfx` (`★ 317`) | `qianyushen/fonter-skill` (`★ 282`) | `JamesDimachkie/make-the-film` (`★ 150`) | 商业多模态生成式 API（Midjourney + ElevenLabs + 云视频 API） | 传统外包 CAD 描图 + 商业字库/音效采购 + 手工剪辑 (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **核心架构定位** | 证据驱动 2D 可编辑 DXF/DWG/PDF 制图与五类 OQA 技能 | 内置 2,882 个可编辑模型的离线程序化空间音效工作室 | 单张参考图转可安装 `.otf`/`.ttf` 字库与样张海报技能 | 57 行同源时钟多画风自定义代码渲染短片技能 | 按 Token/秒计费的像素级图像、音频与视频生成云服务 | 人工 AutoCAD 绘图、FontLab 造字与商业素材网站按席位订阅 |
| **差异化杀手锏** | **纯 Python 生成真矢量 DXF，自带五类工程验收与逐页打印对照** | **100% 离线零 API 成本，商用免版税免署名，支持双视角空间声场** | **纯 Python 自动切字矢量化与字距对齐，Adobe 全家桶直接可用** | **画面与合成音频共享单一主时钟，零重型框架锁死** | 适合非结构化写实图像与真人口播生成 | 人工精度高，但单套字库/图纸/短片外包周期长达数周 |
| **适用场景** | 标准机械零件图、法兰/轴类参数化出图、存量 DXF 局部修改验收 | 游戏/App UI 音效、产品演示视频空间配音、离线安全环境声效制作 | 品牌独立活动字库、游戏/海报标题定制字体、手写体数字化 | 科技产品发布短片、多艺术风格（水墨/体素/光线步进）代码动画 | 社交媒体写实广告片、多语种数字人播报 | 复杂非标曲面工業模具与大型院线影视制作 |
| **开源协议** | `MIT` | 商用成片免版税（禁止转售音效库本身） | `MIT` | `Apache-2.0` | 商业云 API（按调用量计费） | 商业外包与字库/音效按年授权 |
| **月度 TCO（40 人团队）** | **四件套合建仅 `$297.00/月`**（`$62.00` 本地算力 + `2.35h` 复核） | 同左（纯离线 Node.js 合成零 API 账单） | 同左（仅首图调一次生图，后期纯 Python 零 Token） | 同左（纯代码渲染零按秒视频 API 抽成） | 约 `$2,390.00/月`（高频音视频/生图 API 账单） | **`$9,160.00/月`**（`$4,880.00` 素材/软件授权 + `42.8h` 人工描图与对轨） |

---

## 五、🧪 应用落地定量收益/TCO 对比与 7-Card 报告

> **📊 数据来源与闭式核算声明（Provenance & Closed-Form Schema）**：
> - **provenance**: `synthetic`（基于 40 人企业工业设计、品牌数字媒体与 AI 创意工程团队月度资产交付工作负载模型：`independently_reproduced = false`；底层工作站硬件采购基线 `base_hardware_capex = not_measured`；Track B 单日增量 `track_b_stars_today = not_measured`）。
> - **核算公式**：
>   - **Path A（采购商业字库/音效库企业席位与按秒计费音视频 API + 工程师手工绘制标准 2D CAD 图纸、手工在 FontLab 矢量化切字与逐帧对齐音画时间轴）**：月度商业素材授权与云 API 费用 **`$4,880.00`** + 手工 CAD 制图 OQA、字库矢量化与音画对轨人工 **`42.8h × $100.00/h = $4,280.00`** = **`$9,160.00/月`**。
>   - **Path C（自建 `Haruhi764/OmniCAD-Skill` + `LuminaBench/lumina-sfx` + `qianyushen/fonter-skill` + `JamesDimachkie/make-the-film` 参数化工程与多模态资产栈）**：本地渲染与 CAD 校验容器算力分摊 **`$62.00`** + OQA 规则复核与原创字样审核人工 **`2.35h × $100.00/h = $235.00`** = **`$297.00/月`**。
>   - **净节省（Net Savings vs Path A）**：**`-$8,863.00/月`**（成本降低 **`96.76%`**）。

| 评估方案 | 商业字库/音效/API 与算力成本 | CAD 制图验收、字库矢量化与音画对轨人工（`$100/h`） | 月度总 TCO | 相对 Path A 净节省 | 核心架构交付收益 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A：商业字库/音效企业订阅 + 按秒视频 API + 手工 CAD 制图与切字** | `$4,880.00` | `42.8h` (`$4,280.00`) | **`$9,160.00`** | Baseline | 商业字库授权昂贵；通用生图模型产出的图纸与文字均为不可编辑死像素 |
| **Path B：裸写 Python 脚本画 DXF + 零散免费音效拼接 + 手工 FFmpeg 合片** | `$1,240.00` | `18.2h` (`$1,820.00`) | **`$3,060.00`** | `-$6,100.00` (`-66.59%`) | 缺乏五类工程 OQA 门禁与逐页打印比对；音画时钟易漂移脱节 |
| **Path C：`OmniCAD-Skill` + `lumina-sfx` + `fonter-skill` + `make-the-film` 闭环栈** | **`$62.00`** | **`2.35h` (`$235.00`)** | **`$297.00`** | **`-$8,863.00` (`-96.76%`)** | **五类 OQA 可编辑 CAD + 2,882 离线音效 + 单图出 `.otf/.ttf` + 同源时钟短片** |

- 🔗 **关联 7-Card 4:5 视觉评测报告**：[`workshops/github-trending-radar/cards.html`](../cards.html) · [`cards.en.html`](../cards.en.html)

---

## 六、🛠️ 企业引入与架构评审 Checklist

- [ ] **启用 `OmniCAD-Skill` v1.2.0 五类专业图纸 OQA 与人工终审**：在 CI 中强制运行 `OmniCAD-Skill` 的几何闭合、图层规范与逐页打印对照检查，并对进入实体加工环节的图纸保留注册工程师签字门禁。
- [ ] **落实 `fonter-skill` 原创输入源合规登记**：规定仅允许使用企业自有设计师手绘稿或拥有合法衍生版权的字样作为 `qianyushen/fonter-skill` 的参考图输入，自动归档零 Token Pantone 样张海报备查。
- [ ] **遵守 `lumina-sfx` 免版税商用边界**：将 `LuminaBench/lumina-sfx` 导出的 `.wav` 音效嵌入企业自有应用、视频与演示产品，并在内部制品库设置访问控制以禁止将原始音效库整体对外二次分发。
- [ ] **固化 `make-the-film` 同源主时钟音画验收**：在代码短片渲染流水线中校验视频帧率时钟与合成音频采样时钟的一致性，确保跨风格镜头切换零音画漂移。
