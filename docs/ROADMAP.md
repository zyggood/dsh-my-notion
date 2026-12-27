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

## 未来规划（v0.3+ 候选）

- 可视化备份恢复向导（在「数据与备份」弹窗中直接浏览并校验历史快照后恢复）。
- 块级协作与历史版本快照（Page revision history）。
- 更丰富的数据库视图配置（看板游泳道、日历周视图、画廊卡片字段自定义排序）。
