# BIM Portfolio — 完整照片 / 截图与角度清单 (`assets/`)

网页已统一装配为 **Light Architectural Plate（浅灰白底建筑画册风 `#F4F4F2`）** 的同风格 3D BIM 参考图。找到或重新截取你的真实项目图片后，只需按下方文件名覆盖 `assets/` 并把 `data/projects.js` 中对应图版的 `isPlaceholder` 设为 `false`，页面角落的 `REF` 标记和角度提示框就会自动消失。

---

## 一、Revit / Navisworks / Civil 3D 统一出图配方 & 保密脱敏建议

### 1. 画面规格与配色配方
| 参数 | 封面大图 (`-01.jpg`) | 弹窗附表图 (`-02` / `-03`) |
| :--- | :--- | :--- |
| **画幅比例** | `16:10`（建议 `1600 × 1000 px`） | `4:3`（建议 `1200 × 900 px`） |
| **背景颜色** | **纯白 `#FFFFFF` 或浅暖灰 `#F4F4F2`**（切忌 Revit 默认渐变天空） | 纯白或极浅灰 `#F5F5F5` |
| **Revit 视觉样式** | `Consistent Colors` 或 `Shaded` + 打开 `Smooth lines with anti-aliasing` + 打开 `Cast Shadows / Ambient Shadows` | 同左；或正交 2D Sheet / Schedule 截图 |
| **Navisworks 视觉样式** | 背景改白/浅灰；碰撞构件标红/朱红，其余模型开启 `Dim Other`（半透明灰） | Collision Report 配合 3D 视点双拼 |
| **清理辅助线** | 隐藏不必要的 `Levels`、`Grids`、`Scope Boxes` 和 `Section Box` 外框线（只保留模型本身干净边界） | — |

### 2. CIC CCBC 评审保密脱敏原则
- **遮挡/裁剪**：抹去图签栏（Titleblock）里的业主正式公章、涉密预算金额、具体项目机密编号或个人/分包商邮箱电话。
- **保留重点**：完整保留 **Model Naming 规范、HK1980 坐标偏置、LOD-G 几何精度、LOD-I / COBie 参数字段名、Clash 数量与状态**——这些才是 CIC 评审最看重的实操证据。

---

## 二、核心 5 个真实项目（01–05，共 15 张图）逐张清单

### 项目 01：Central Kowloon Route — BEM Works（`HY/2019/13`）
| 图号 | 替换文件名 | 推荐相机角度 / 构图方式 | 画面必须包含的关键元素 | 可选现场实景替代角度 |
| :--- | :--- | :--- | :--- | :--- |
| `FIG 01-A` | `assets/ckr-bem-01.jpg` | **45° 等轴测 3D Section Box 剖切**（白底） | 4 座项目大楼（Admin 或 Vent Bldg）之一的结构框架（柱、剪力墙、转换板、竖井）与下方隧道接口同框 | 若用实拍：高架/基坑制高点 **30° 俯拍通风楼或隧道门洞结构全貌**（避开过近街景车辆） |
| `FIG 01-B` | `assets/ckr-bem-02.jpg` | **45° 等轴测点云叠加 / 碰撞前后对比**（白底） | 现有参考图已是高水准点云+隧道机电模型。可换为你自己的 **ReCap 点云叠加 Revit As-Built 模型** 或 **Navisworks 碰撞解决前后双拼图** | 若用实拍：隧道内机电管架安装完成后 **沿轴线低角度透视拍**，配一张对应位置的 BIM 截面 |
| `FIG 01-C` | `assets/ckr-bem-03.svg`（可换 `.jpg/.png`） | **正交 2D 图纸 / 合规矩阵拼接图** | Revit 导出的结构平面/剖面 GA 图，并列展示你对 **EMSD / HyD / ArchSD (Arch SDM)** 的 QA 检查项与通过率 | — |

### 项目 02：Hung Shui Kiu / Ha Tsuen NDA — Contract 5（`YL/2023/05`）
| 图号 | 替换文件名 | 推荐相机角度 / 构图方式 | 画面必须包含的关键元素 | 可选现场实景替代角度 |
| :--- | :--- | :--- | :--- | :--- |
| `FIG 02-A` | `assets/hsk-c5-01.jpg` | **35° 高空鸟瞰市政总图轴测（Aerial Axonometric）**（白底） | 阶梯状场地平整台地、主干道立交/箱涵路口、挡土墙，以及地下彩色排水/污水/给水综合管网 | 若用实拍：**航拍 35°–45° 俯拍大片场地平整或道路管网施工面**（避免地面路障平视） |
| `FIG 02-B` | `assets/hsk-c5-02.jpg` | **45° 地下管网剖切或 4D 施工模拟分镜**（白底） | 现有参考图已契合地下综合管网。可换为你制作的 **4D Method Statement Video 关键帧（按月着色施工工序）** 或 5D 工程量关联视图 | — |
| `FIG 02-C` | `assets/hsk-c5-03.svg`（可换 `.jpg/.png`） | **脚本运行界面 + HK1980 点云地形双拼** | 你的 pyRevit/Python 自动化工具窗口截图 + 地形点云偏差或 HK1980 共享坐标校验截图 | — |

### 项目 03：WKCD L2 — Lyric Theatre Complex Expansion（`WKCD Contract L2`）
| 图号 | 替换文件名 | 推荐相机角度 / 构图方式 | 画面必须包含的关键元素 | 可选现场实景替代角度 |
| :--- | :--- | :--- | :--- | :--- |
| `FIG 03-A` | `assets/wkcd-l2-01.jpg` | **45° 剧院大厅立体剖切（3D Cutaway）**（白底） | 现有参考图已是剧院观众席、台口、屋顶钢桁架与暖通管线立体剖切。可换为 **你负责区块的真实 Revit 3D Cutaway** | 若用实拍：剧院内部 **从观众席后排高处广角平拍大跨度屋顶钢结构与声学吊顶** |
| `FIG 03-B` | `assets/wkcd-l2-02.jpg` | **45° 放大局部：地下机房 / 吊顶钢架 + 选中构件高亮**（白底） | 扩建地下室机房或复杂声学吊顶钢架 + 选中重点设备高亮，展示你核对 **LOD-I 资产参数 & WKCDA 规范** 的实操证据（可附 Properties 属性栏局部） | — |
| `FIG 03-C` | `assets/wkcd-l2-03.svg`（可换 `.jpg/.png`） | **正交模型审计表 / COBie 清单** | WKCDA BIM Standard Manual 审计结果汇总表（命名、分类编码、LOD-I 完整度 100%） | — |

### 项目 04：WKCD ASB — Artist Square Bridge（`WKCD ASB`）
| 图号 | 替换文件名 | 推荐相机角度 / 构图方式 | 画面必须包含的关键元素 | 可选现场实景替代角度 |
| :--- | :--- | :--- | :--- | :--- |
| `FIG 04-A` | `assets/wkcd-asb-01.jpg` | **35° 全跨度 78m 天桥轴测图（Full-Span Axonometric）**（白底） | 完整呈现 78 米钢桁架天桥主跨、两端接驳平台（九龙站 & 艺术广场）、雨棚局部剖开露出的机电桥架 | 若用实拍：**无水印相机广角从侧面斜 45° 拍整座天桥跨度与两端落地**（务必关闭手机日期水印，避开人流近景） |
| `FIG 04-B` | `assets/wkcd-asb-02.svg`（可换 `.jpg/.png`） | **接驳口 3D 示意 / WKCDA 合规检查表** | 体现 WKCDA BIM Standard Manual 交付验收（命名、坐标、LOD-I 参数完整） | — |
| `FIG 04-C` | `assets/wkcd-asb-03.jpg` | **45° 放大局部：桥台接驳口与支座节点剖切** | 放大展示天桥钢箱梁在九龙站混凝土挑台处的支座、伸缩缝、扶梯坑位，以及穿墙套管内的桥架与排水管 | 若用实拍：**仰拍或平视拍天桥与商场/车站外墙接驳缝、钢支座节点大样** |

### 项目 05：Residensi ZIG（Kiara Bay, Kuala Lumpur）
| 图号 | 替换文件名 | 推荐相机角度 / 构图方式 | 画面必须包含的关键元素 | 可选现场实景替代角度 |
| :--- | :--- | :--- | :--- | :--- |
| `FIG 05-A` | `assets/zig-01.jpg` | **全高 3/4 轴测 + 局部翼楼垂直剖切**（白底） | 57 层塔楼 + 5 层裙楼停车场与空中设施全貌，切开一侧外墙露出核心筒和贯穿全楼的彩色竖向管井 | 若用实拍：**城市远景或对面高楼中低角度仰拍/平拍 57 层塔楼+裙楼完整立面**（避免只拍阳台局部） |
| `FIG 05-B` | `assets/zig-02.jpg` | **45° 转换层 & 核心筒管井 3D Section Box**（白底） | 聚焦裙楼深转换梁（Transfer Beam）与核心筒交汇处，清晰展现竖井给水/排污/消防/强电管线如何穿过预留套管 | — |
| `FIG 05-C` | `assets/zig-03.svg`（可换 `.jpg/.png`） | **标准户型 Revit Sheet 出图（平面 + 明细表）** | 展示标准层户型平面 + 3D 剖切 + 自动生成的面积/套数明细表（1,126 Units） | — |

---

## 三、Automation Lab（`0 Zero.extension`，1 张图）

| 位置 | 文件名 | 推荐角度 / 截图方式 | 画面重点 |
| :--- | :--- | :--- | :--- |
| Section 03 右下角图版 | `assets/lab-zero-extension.svg`（可换 `.png` 并同步改 `index.html` 引用） | **正交软件桌面拼图（2×1）** | 上半部截取 **Revit 顶部 `0 Zero.extension` Ribbon 工具栏全貌**；下半部截取 **插件弹窗 UI 或 C# QA/QC 导出报告界面**（比纯命令行黑框更有软件工程感） |

---

## 四、可选补充：示例项目（06–07）与工程师个人职业照

1. **项目 06 & 07（目前为 `SAMPLE-HK-06` / `SAMPLE-MY-07`）**：
   - `assets/mtr-station-01.jpg` ~ `03.svg`、`assets/kl-tower-01.jpg` ~ `03.jpg` 均已渲染为同风格参考图。如果你有第 6、第 7 个真实项目，直接在 `data/projects.js` 中替换文案与照片即可；如果只需展示 5 个核心项目，可将这两条从 `PORTFOLIO_PROJECTS` 数组中删去，并把 `index.html` 筛选按钮改为 `All (05)`、`Hong Kong (04)`、`Malaysia (01)`。
2. **Section 04 个人工程师职业照（可选 1 张）**：
   - 建议机位：**半身胸像平视（略偏 15° 侧身）**，背景选择整洁办公区、工地现场虚化或浅灰白墙面；穿着工程反光背心 + 安全帽（工地风格）或极简深色衬衫（建筑师/FDE 风格），保持眼神平视镜头。如需加到页面 Profile 左侧，可告诉我一键帮你排版进去。

---

## 五、一键替换步骤

1. 将你准备好的截图按上表**完全相同的路径和文件名**放入 `assets/` 文件夹（如覆盖 `assets/ckr-bem-01.jpg`）。
2. 打开 `data/projects.js`，找到对应图版，将 `isPlaceholder: true` 改为 `isPlaceholder: false`（如果你把原本是 `.svg` 的 `03` 号图换成了 `.jpg`/`.png`，顺便把该图版的 `filename` 和 `image` 后缀改过来即可）。
3. 刷新浏览器，页面上该图版右上角的 `REF` 角标和弹窗里的拍摄引导框就会自动消失，进入纯展示状态。
