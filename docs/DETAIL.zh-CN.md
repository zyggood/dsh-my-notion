# My Notion

直接嵌入 DeepSeek Harness 的本地优先 Notion 风格知识库插件。

当前无 AI 体验优先路线图详见 [ROADMAP.md](./ROADMAP.md)。

## 架构与特性亮点

- **沉浸式单栏画布（`main` 插槽）**：打开即为全宽无常驻双侧栏的编辑画布。左上角空间切换器支持切换空间、打开/绑定 DSH 工作区，或在需要整理顺序时打开「管理目录与排序」抽屉。
- **左下角可折叠目录树（`sidebar.footer.action` 插槽）**：在 DSH 左侧栏底部以一级卡片入口展示，展开后将 **收藏** 与 **空间** 作为清晰的同级分区显示；首次展开才发起请求，自动展开当前页面的祖先层级，支持悬停移入回收站并双向同步，且顶部及各空间行 `+` 按钮可直接新建页面或数据库模板（空白 / 任务看板 / 笔记库）。
- **DSH 工作区逻辑绑定（默认不污染代码仓库）**：通过 SQLite 中的 `bound_workspace_path` 字段将空间与 DSH 工作区关联，并接入工作区 `...` 右键菜单（`在 My Notion 中打开` / `在 My Notion 中新建页面`）。默认**不会**在你的代码仓库中创建任何文件，后续由 Phase 3 提供按需导出与单向 Markdown 目录镜像。
- **零启动开销**：启动时仅加载轻量注册壳（`lib/client.js`，严格 `< 40 KB`）与精简启动文案；完整的 TipTap 编辑器、多维数据库引擎与完整中英文字典均在 `lib/editor-chunk.js` 中按需懒加载。
- **本地 SQLite 存储**：基于 Node 内置 `node:sqlite`（WAL 模式 + FTS5 全文索引与中文子串回退检索）。
- **Notion 风格块编辑**：支持 Markdown 快捷输入、提示框（Callout）、折叠块（Toggle）、2/3 栏布局、待办清单、可调宽度本地图片（SHA-256 去重）、`[[页面链接]]` 与反向链接、`/` 斜杠命令菜单、自适应 6 点块手柄（含背景色）及划词浮动工具栏。
- **多视图数据库**：支持表格（Table）、看板（Board，拖拽分组与排序）、画廊（Gallery）与列表（List）四种视图，内置 12 种可用属性类型（外加 `ai_autofill` 占位）、AND/OR 组合筛选、多列排序、关联（Relation）、关联视图（`/linkedDatabase`）、侧边预览抽屉（Side Peek）与分页 SQL 查询。**空白数据库**、**任务看板（模板）** 与 **笔记库（模板）** 底层完全一致，后两者只是预置了属性列与示例行的模板，创建后可自由增删改。
- **快速切换**：在 My Notion 面板内按 `Cmd/Ctrl+Shift+K`（或点击目录树/顶栏搜索图标）跨空间搜索页面并高亮匹配片段。
- **导出 Markdown**：支持一键将当前页面复制为干净的 Markdown。

## 数据存储

默认所有数据均存储在 `~/.dsh/state/my-notion/`：

- `workspace.sqlite` — 空间（含可选 `bound_workspace_path`）、多级嵌套页面、数据库、视图、属性值、关联关系、页面链接与 FTS5 搜索索引。
- `assets/` — 按 SHA-256 去重的图片资源（单文件上限 10 MiB，限制安全 MIME 类型）。

所有 HTTP 路由均通过 DSH 原生 `connection.fetch.register` 注册在 `/api/dsh-my-notion/*` 下，继承宿主鉴权。
