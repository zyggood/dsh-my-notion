# dsh-my-notion Roadmap

> **核心原则：先打磨好无 AI 时的纯工具体验与数据主权，AI 联动放到最后阶段。**

---

## Baseline — 已完成基线（`f56d357`）

- **Phase 1: Core Block Editor & Local SQLite**
  - Node 内置 `node:sqlite`（WAL + 外键 + FTS5 + 中文 `LIKE` 子串回退检索）作为唯一事实源，存储位于 `~/.dsh/state/my-notion/workspace.sqlite`。
  - SHA-256 去重本地图片存储（`assets/`，10 MiB 上限，白名单 MIME 校验）。
  - 轻量 TipTap（ProseMirror）块层：Markdown 快捷输入、提示框（Callout）、折叠块（Toggle）、2/3 栏布局、待办清单、可调宽图片、行内 `[[页面链接]]` 与反向链接、`/` 斜杠菜单、划词浮动工具栏、自适应 6 点块手柄与背景色。
  - 按需懒加载分包：启动壳 `lib/client.js` 严格 `< 40 KB`，完整编辑器/数据库引擎/中英文字典通过 `lib/editor-chunk.js` 按需加载。
- **Phase 2: Multi-View Databases**
  - 四种视图：表格（Table）、看板（Board，拖拽分组与排序）、画廊（Gallery）、列表（List）。
  - 12 种可用属性类型（`title`、`text`、`number`、`select`、`multi_select`、`status`、`date`、`checkbox`、`url`、`relation`、`created_time`、`updated_time`）及预留的 `ai_autofill` 占位类型。
  - 多条件 AND/OR 筛选、多列排序、关联（Relation）、关联数据库视图（Linked View / `/linkedDatabase`）、侧边预览抽屉（Side Peek）、空白/任务/笔记模板。
  - 5,000 行查询基准测试约 ~15–24 ms。
- **Route A: Single-Column Canvas & Left Sidebar Tree**
  - 纯 `main` 单栏沉浸画布，无常驻双侧边栏。
  - 左下角 `sidebar.footer.action` 一级可折叠 `My Notion` 目录树（与宿主按钮防重叠、双向回收站同步、自动展开祖先页面）。
  - 顶栏空间 / DSH 工作区切换器（逻辑绑定 `bound_workspace_path`，默认不污染代码仓库），以及 DSH 工作区 `...` 右键菜单。
  - 36/36 全链路自动化测试通过。

---

## Phase 2.x — 体验打磨 & 交互修复（进行中 / 优先）

- 左下角目录树明确区分「收藏」与「空间」两个同级分区（视觉分隔线 + `空间` / `Spaces` 标题）。
- 左下角标题栏及各空间行 `+` 按钮升级为统一新建菜单（新建页面 / 空白数据库 / 任务看板（模板）/ 笔记库（模板）），明确标识“任务看板 / 笔记库”是底层相同的数据库模板。
- 持续收集并修复日常使用中的编辑器手感、目录树操作（重命名、移动、排序）与数据库四视图交互细节。

---

## Phase 2.5 — 数据库进阶能力（Database Power-Ups）

- **Formula 公式列**：零 `eval` / 零 `new Function` 的安全递归下降解析器与求值器，支持 `prop("Name")`、四则/比较/逻辑运算、条件表达式、常用字符串/数学/日期内置函数与循环引用保护。
- **Rollup 关联汇总列**：基于 SQLite 批量查询（无 N+1）计算跨库关联字段汇总（`count_*`、`percent_*`、`sum`、`average`、`min`、`max`、`show_original`、`show_unique`）。
- **Calendar 日历视图**：按日期属性展示月视图网格、上月/下月/今天切换、当日快捷新建、拖拽卡片改期。
- **Table 列底部汇总统计**：支持总数、非空、唯一值、空值比例、求和、平均、中位数、最值、极差、勾选比例、最早/最晚日期。

---

## Phase 3 — 数据主权与导入导出（Data Sovereignty，纯本地无 AI）

- **Markdown 一键导出**：支持单页 / 单空间 / 整库导出为嵌套 Markdown 文件夹，带 YAML frontmatter，图片链接自动重写为相对路径 `assets/<id>`，数据库同步导出 `.md` 与 `.csv`。
- **单向本地 Markdown 目录镜像**：维护 `.my-notion-mirror.json` 清单，按需增量写入新增/变更文件并清理已删除/重命名的受管文件，绝不删除目录中用户自建的无关文件；绑定 DSH 工作区的空间可在用户主动开启后镜像到指定目录。
- **Markdown 导入**：支持 `.md` 单文件及嵌套文件夹递归导入，解析标题/列表/待办/代码块/引用/Callout/本地图片与 frontmatter。
- **SQLite 在线备份与恢复**：支持时间戳快照备份（`VACUUM INTO` / 安全复制 + `assets/` + `backup-manifest.json` 校验和），恢复前执行 `PRAGMA integrity_check` 校验。

---

## Phase 4 — DSH 原生 AI 联动（延后）

> 等 Phase 2.x / 2.5 / 3 打磨稳定顺手后再启动。

- DSH Agent 读写 My Notion 知识库的工具集（搜索、读页、建页、更新属性/行）。
- 编辑器内 `/ai` 指令与划词改写/总结/翻译。
- 激活数据库 `ai_autofill` 属性列。
- 页面一键携带上下文发起新 DSH 会话。
