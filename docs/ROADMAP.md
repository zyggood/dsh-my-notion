# dsh-my-notion Roadmap

> **核心原则：先打磨好无 AI 时的纯工具体验与数据主权，再叠加 DSH 原生 AI 联动。**

---

## 已发布：v0.2.0

### Phase 1: Core Block Editor & Local SQLite ✅
- Node 内置 `node:sqlite`（WAL + 外键 + FTS5 + 中文 `LIKE` 子串回退检索）作为唯一事实源，存储位于 `~/.dsh/state/my-notion/workspace.sqlite`。
- SHA-256 去重本地图片存储（`assets/`，10 MiB 上限，白名单 MIME 校验）。
- 轻量 TipTap（ProseMirror）块层：Markdown 快捷输入、提示框（Callout）、折叠块（Toggle）、2/3 栏布局、待办清单、3 级有序列表、可调宽图片、行内代码与 lowlight 语法高亮代码块、行内 `[[页面链接]]` 与反向链接、`/` 斜杠菜单、划词浮动工具栏、自适应 6 点块手柄与背景色。
- 按需懒加载分包：启动壳 `lib/client.js` 严格 `< 40 KB`，完整编辑器/数据库引擎/中英文字典通过 `lib/editor-chunk.js` 按需加载。

### Phase 2: Multi-View Databases ✅
- 表格（Table）、看板（Board，拖拽分组与排序）、画廊（Gallery）、列表（List）四种视图。
- 12 种基础属性类型（`title`、`text`、`number`、`select`、`multi_select`、`status`、`date`、`checkbox`、`url`、`relation`、`created_time`、`updated_time`）。
- 多条件 AND/OR 筛选、多列排序、关联（Relation）、关联数据库视图（Linked View / `/linkedDatabase`）、侧边预览抽屉（Side Peek）、空白/任务/笔记模板。
- 5,000 行查询基准测试稳定低于 150 ms（实测约 ~14–24 ms）。

### Route A & Phase 2.x: Single-Column Canvas & Sidebar UX ✅
- 纯 `main` 单栏沉浸画布，无常驻双侧边栏。
- 左下角 `sidebar.footer.action` 一级可折叠 `My Notion` 目录树：明确区分「收藏」与「空间」分区、自动展开祖先页面、双向回收站同步、底部固定「数据与备份」与「回收站」操作栏。
- 新增可选侧栏模式设置：文档模式下支持用 My Notion 目录树替换工作区视图。
- 顶栏空间 / DSH 工作区切换器（逻辑绑定 `bound_workspace_path`，默认不污染代码仓库），以及 DSH 工作区 `...` 右键菜单。兼容 DSH 0.4.0-rc.1 `workspaceRegistry` 与 `workspace.json` v3。

### Phase 2.5: Database Power-Ups ✅
- **Formula 公式列**：零 `eval` / 零 `new Function` 的安全递归下降解析器与求值器，支持 `prop("Name")`、四则/比较/逻辑运算、条件表达式、常用字符串/数学/日期内置函数与循环引用保护。
- **Rollup 关联汇总列**：基于 SQLite 批量查询（无 N+1）计算跨库关联字段汇总（`count_*`、`percent_*`、`sum`、`average`、`min`、`max`、`show_original`、`show_unique`）。
- **Calendar 日历视图**：按日期属性展示月视图网格、上月/下月/今天切换、当日快捷新建、拖拽卡片改期。
- **Table 列底部汇总统计**：支持总数、非空、唯一值、空值比例、求和、平均、中位数、最值、极差、勾选比例、最早/最晚日期。

### Phase 3: Data Sovereignty & Portability ✅
- **Markdown / ZIP / 文件夹导出**：支持单页复制/下载 Markdown，以及单页/单空间/整库导出为自包含 ZIP 或嵌套文件夹（带 YAML frontmatter、相对路径 `assets/<id>`、数据库 `.md` 与 `.csv`）。
- **拖拽导入与 CSV 转数据库**：支持拖拽或选择 `.md` / `.markdown`、`.zip`（含 Notion 嵌套导出包自动解包去 UUID）及独立 `.csv`（自动推断列类型建库）。
- **SQLite 在线备份与校验**：支持时间戳快照备份（WAL 安全的 `backupTo` + `assets/` + `backup-manifest.json` SHA-256 校验和）与 `PRAGMA integrity_check` 完整性检查。
- 后端同步保留 `portability/mirror` API（受 `.my-notion-mirror.json` 保护，绝不删除用户自建文件）；UI 已移除独立的 Mirror 标签页以保持界面简洁。

### Phase 4: DSH Native AI Integration ✅
- **8 个内置 DSH Agent 工具**：`my_notion_list_spaces`、`my_notion_search`、`my_notion_get_page`、`my_notion_create_page`、`my_notion_append_page`、`my_notion_query_database`、`my_notion_upsert_database_row`、`my_notion_trash_page`。
- **编辑器内 `/ai` 指令与划词 AI 操作**：支持流式 SSE 输出与可选模型切换。
- **数据库 `ai_autofill` 属性列**：支持单元格与批量生成、仅填充空行/覆盖模式及可选模型切换。
- **原生 `@My Notion` 引用源与可点击引用芯片**：支持在 DSH 对话中引用页面或数据库并一键跳转。
- **一键 Ask DSH AI**：携带当前页面或数据库上下文发起新对话。

---

## 近期已落地（v0.3.x – v0.4.0 增量）

### v0.3.x 编辑器与模块化重构 ✅
- 简单表格块（`client/extensions/table.ts` + 紧凑表格工具栏 `EditorTableToolbar.tsx`）。
- 离线 KaTeX 数学公式（行内 & 块级）与零依赖离线 Mermaid SVG 渲染器（8 种图，`shared/mermaid-render.js`）。
- 文内 `/toc` 目录块、侧栏目录树替换模式同步、Biome lint CI。
- 模块化拆分：`lib/store/`（`schema` / `spaces` / `pages` / `databases` / `assets`）、`client/components/editor/`、`client/components/database/`、`client/styles/` 与 `shared/`。

### v0.4.0（借鉴 Anytype & AppFlowy）✅
- **页面版本历史与页面锁定**：`page_revisions` 表（自动节流 + 手动 + `agent_before_edit` + `before_restore`）、逐行 Diff 抽屉与一键恢复；`is_locked` 只读锁定保护。
- **可视化备份恢复向导**：`listBackups` + `validateBackupIntegrity` + `restoreBackup`（安全预备份 + `store.reopen()` 热重开）。
- **右侧悬浮文档大纲 + 字数/阅读时长统计**：自动提取 H1–H3 标题与中英文混排字数/时长估算。
- **页面与数据库行模板**：`templates` 表、存为模板、顶栏与数据库工具栏快捷套用与管理。
- **通用文件 / PDF 附件与 `files` 数据库列**：白名单扩展（25 MiB 上限，安全 MIME，PDF/音视频 inline，其余 attachment）、`/file` 与 `/pdf` 内嵌预览块。
- **数据库 Chart 图表视图与条件格式高亮**：零依赖 SVG 柱状图/折线图/环形图（支持点击下钻），按规则为表格行着色。
- **交互式知识图谱视图（Graph View）**：零依赖 SVG 力导向图谱，融合 `page_links` 与 `database_relations`，支持空间过滤、搜索与隐藏孤立节点。

### 本地 Markdown 文件夹直连空间 + 多模式编辑器 ✅
- 直接挂载本地 `.md` / `.markdown` 文件夹（项目 `docs/` / Obsidian 库），与 SQLite 空间并存，零导入导出、零目录元数据污染，移除挂载绝不删除本地文件。
- 编辑器新增 **富文本 / 源码 / 分屏** 三模式切换（`Cmd/Ctrl+Shift+M`），支持源码字节级直写、YAML Frontmatter 与 BOM/换行符原样保留、Obsidian `![[image.png]]` 与相对路径附件解析/上传。
- 支持外部修改实时轮询同步与 409 冲突提示（重新加载 / 覆盖磁盘）、跨盘 `EXDEV` 安全的可恢复回收站（`local_trash`）、中英文全文搜索、知识图谱及 DSH Agent 工具原样读写。

---

## 未来规划（v0.5+ 候选）

- 定期重复数据库模板（Daily/Weekly 自动按模板创建行）。
- 混合语义检索（FTS5 + 本地向量/RAG）并开放给 `my_notion_search`。
- 看板泳道、日历周视图与多块框选批量操作。
- 轻量 Git / 网盘目录双向增量同步。
