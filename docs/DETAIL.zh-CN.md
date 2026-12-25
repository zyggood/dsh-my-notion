# My Notion

直接嵌入 DeepSeek Harness 的本地优先 Notion 风格知识库插件。

## 特性亮点

- **页面即对话（Page as a Conversation）**：点击 DSH 侧边栏「新对话」按钮旁的 `📄` 按钮（同时支持展开与折叠窄栏），即可创建绑定真实持久化 DSH Session 的页面或数据库（空白 / 任务 / 笔记模板，零 LLM 调用、零 Token 消耗）。左侧会话行自动展示页面图标（`sidebar.session.row.leading`），页面标题与 DSH 会话标题双向同步（带防回声锁）。
- **告别双侧边栏**：在绑定页面的会话中默认进入 **My Notion** 标签页，呈现全宽文档画布（文档视图下自动隐藏聊天输入框，切回 Chat 标签页立即恢复）。嵌套子页面统一收拢在顶部面包屑旁的 **`📑` 子页面树浮层** 中，支持跳转、新建子页面/子数据库与拖拽重挂载。
- **普通对话一键挂载文档**：在任意普通对话会话中切换到 **My Notion** 标签页，即可一键创建并绑定关联页面或数据库。
- **轻量概览与废纸篓面板**：侧边栏面板入口打开简洁的概览视图（收藏、数据库卡片网格、最近页面列表、工作区筛选标签、快速搜索）与废纸篓标签页（恢复 / 彻底删除）。
- **归档与废纸篓解耦**：DSH 左侧栏「归档（Archive）」与 My Notion「废纸篓（Trash）」完全独立——在 DSH 归档会话不会将关联的 Notion 页面移入废纸篓，插件也不会修改宿主归档按钮或 DOM。
- **零启动开销**：启动时仅加载轻量注册壳（`lib/client.js`，目标 `< 32 KB`）与精简启动文案；完整的 TipTap 编辑器、数据库引擎及完整中英文字典均在 `lib/editor-chunk.js` 中按需懒加载。
- **本地 SQLite 存储**：基于 Node 内置 `node:sqlite`（WAL 模式 + FTS5 全文索引与中文子串回退检索）。
- **Notion 风格块编辑**：支持 Markdown 快捷输入、提示框（Callout）、折叠块（Toggle）、2/3 栏布局、可调宽度本地图片（SHA-256 去重）、`[[页面链接]]` 与反向链接、`/` 斜杠命令菜单、左侧 6 点拖拽句柄及划词浮动工具栏。
- **多视图数据库**：支持表格（Table）、看板（Board，拖拽分组与排序）、画廊（Gallery）与列表（List）四种视图，内置 13 种属性类型、AND/OR 组合筛选、多列排序、关联（Relation）、关联视图（`/linkedDatabase`）、侧边预览抽屉（Side Peek）与分页 SQL 查询。
- **快速切换**：在概览面板或任意 My Notion 会话视图内按 `Cmd/Ctrl+Shift+K` 跨空间搜索页面并高亮匹配片段。
- **导出 Markdown**：支持一键将当前页面复制为干净的 Markdown。

## 数据存储

默认存储在 `~/.dsh/state/my-notion/`：

- `workspace.sqlite` — 空间、页面（含可选 `session_id` 映射）、数据库、页面链接与 FTS5 搜索索引。
- `assets/` — 按 SHA-256 去重的图片资源（单文件上限 10 MiB，限制安全 MIME 类型）。

所有 HTTP 路由均通过 DSH 原生 `connection.fetch.register` 注册在 `/api/dsh-my-notion/*` 下，继承宿主鉴权。
