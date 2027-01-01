# My Notion

直接嵌入 DeepSeek Harness 的本地优先 Notion 风格知识库与多视图数据库插件。

里程碑历史与后续规划详见 [ROADMAP.md](./ROADMAP.md)。

## 架构与特性亮点

- **沉浸式单栏画布（`main` 插槽）**：打开即为全宽无常驻双侧栏的编辑画布。左上角空间切换器支持切换空间、打开/绑定 DSH 工作区，或在需要整理顺序时打开「管理目录与排序」抽屉。
- **左下角可折叠目录树（`sidebar.footer.action` 插槽）**：在 DSH 左侧栏底部以一级卡片入口展示，展开后将 **收藏** 与 **空间** 作为清晰的同级分区显示；首次展开才发起请求，自动展开当前页面的祖先层级，支持悬停移入回收站并双向同步，底部固定 **数据与备份** 与 **回收站** 入口，且顶部及各空间行 `+` 按钮可直接新建页面或数据库模板（空白 / 任务看板 / 笔记库）。支持在设置中切换侧栏模式，在文档面板激活时用 My Notion 目录树替换工作区视图。
- **DSH 工作区逻辑绑定（默认不污染代码仓库）**：通过 SQLite 中的 `bound_workspace_path` 字段将空间与 DSH 工作区关联，并接入工作区 `...` 右键菜单（`在 My Notion 中打开` / `在 My Notion 中新建页面`）。默认**不会**在你的代码仓库中创建任何文件，仅在你主动执行导出或备份时写入指定目录。
- **零启动开销**：启动时仅加载轻量注册壳（`lib/client.js`，约 31 KB，严格 `< 40 KB`）与精简启动文案；完整的 TipTap 编辑器、多维数据库引擎与完整中英文字典均在 `lib/editor-chunk.js` 中按需懒加载。
- **本地 SQLite 存储**：基于 Node 内置 `node:sqlite`（WAL 模式 + FTS5 全文索引与中文子串回退检索）。
- **Notion 风格块编辑**：支持 Markdown 快捷输入、简单表格（边框/颜色/紧凑工具栏）、离线 KaTeX 数学公式、零依赖离线 Mermaid SVG 图表（8 种图）、文内 `/toc` 目录块、右侧悬浮文档大纲、字数/阅读时长统计、提示框（Callout）、折叠块（Toggle）、2/3 栏布局、待办清单、3 级有序列表、可调宽度本地图片（SHA-256 去重）、通用文件与 PDF 内嵌预览（`/file`、`/pdf`）、行内代码、语法高亮代码块（lowlight）、`[[页面链接]]` 与反向链接、`/` 斜杠命令菜单、自适应 6 点块手柄（含背景色）及划词浮动工具栏。
- **版本历史、页面锁定与模板**：`page_revisions` 表支持自动节流快照、AI/Agent 编辑前与恢复前强制快照、逐行 Diff 抽屉与一键恢复；支持 `is_locked` 只读锁定；任意页面可存为模板并在新建页面或数据库行时一键套用。
- **交互式知识图谱**：零依赖 SVG 力导向图谱，融合 `page_links` 与 `database_relations`，支持空间过滤、节点搜索与隐藏孤立节点。
- **多视图数据库**：支持 **表格（Table）**、**看板（Board，拖拽分组与排序）**、**画廊（Gallery）**、**列表（List）**、**日历（Calendar）** 与 **图表（Chart：柱状/折线/环形图，支持点击下钻）** 六种视图，内置 13 种基础属性类型（`title`、`text`、`number`、`select`、`multi_select`、`status`、`date`、`checkbox`、`url`、`relation`、`files`、`created_time`、`updated_time`）、**公式（Formula）**（安全递归下降解析器，零 `eval`）、**关联汇总（Rollup）**（批量 SQL 聚合，无 N+1）与 **AI 自动填充（`ai_autofill`）**，支持 AND/OR 组合筛选、条件格式行高亮、多列排序、表格列底部汇总统计、关联视图（`/linkedDatabase`）、侧边预览抽屉（Side Peek）、行模板与分页 SQL 查询。**空白数据库**、**任务看板（模板）** 与 **笔记库（模板）** 底层完全一致，后两者只是预置了属性列与示例行的模板，创建后可自由增删改。
- **本地 Markdown 文件夹直连空间**：可直接挂载任意本地目录（如代码仓库 `docs/` 或 Obsidian 库），与 SQLite 空间并存，无需导入导出且不在挂载目录写入任何元数据文件。支持 **富文本 / 源码 / 分屏** 三模式切换（`Cmd/Ctrl+Shift+M`）、源码字节级直写、YAML Frontmatter 与 BOM/换行符原样保留、相对路径与 Obsidian `![[image.png]]` 图片解析/上传、外部修改自动同步与冲突提示（重新加载 / 覆盖磁盘）、暂存于 `~/.dsh/state/my-notion/local-trash/` 的可恢复回收站、`[[双向链接]]` / 反向链接 / 知识图谱、中英文搜索及 DSH Agent 工具读写。移除空间挂载绝不会删除本地磁盘文件。
- **数据可移植与备份**：支持单页复制/下载为 Markdown、导出自包含 **ZIP / 文件夹**、拖拽导入（**Markdown / ZIP / CSV 转数据库**），以及带 SHA-256 清单与 `PRAGMA integrity_check` 校验的 SQLite 在线备份与可视化快照扫描/校验/一键恢复向导（自动创建安全回滚备份并热重开 SQLite）。
- **快速切换**：在 My Notion 面板内按 `Cmd/Ctrl+Shift+K`（或点击目录树/顶栏搜索图标）跨空间搜索页面并高亮匹配片段。
- **DSH 原生 AI 联动**：支持编辑器内 `/ai` 指令与划词 AI 操作（可选模型切换）、数据库 `ai_autofill` 自动填充列（单元格与批量）、原生 `@My Notion` 引用源与可点击引用芯片、一键 Ask DSH AI，以及 8 个内置 Agent 工具（`my_notion_list_spaces`、`my_notion_search`、`my_notion_get_page`、`my_notion_create_page`、`my_notion_append_page`、`my_notion_query_database`、`my_notion_upsert_database_row`、`my_notion_trash_page`）。

## 数据存储

默认所有数据均存储在 `~/.dsh/state/my-notion/`：

- `workspace.sqlite` — 空间（含可选 `bound_workspace_path`）、多级嵌套页面（含 `is_locked`）、`page_revisions`、`templates`、数据库、视图、属性值、关联关系、页面链接与 FTS5 搜索索引。
- `assets/` — 按 SHA-256 去重的图片（10 MiB 上限）与通用文件/PDF 附件（25 MiB 上限，白名单 MIME）。

- `local-trash/` — 本地 Markdown 文件夹空间移入回收站的文件暂存区（保证挂载目录本身绝对干净）。

全部 63 条 HTTP 路由均通过 DSH 原生 `connection.fetch.register` 注册在 `/api/dsh-my-notion/*` 下，继承宿主鉴权。
