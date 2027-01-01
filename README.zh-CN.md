<div align="center">
  <img src="./assets/icon-180.png" alt="dsh-my-notion" width="96" height="96" />
  <h1>dsh-my-notion</h1>
  <p>适用于 <strong>DeepSeek Harness</strong> 的本地优先 Notion 风格知识库与多视图数据库插件。</p>
  <p>
    <a href="https://www.npmjs.com/package/dsh-my-notion"><img src="https://img.shields.io/npm/v/dsh-my-notion" alt="npm version" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/node-%3E%3D22-brightgreen" alt="Node >=22" />
  </p>
  <p><a href="./README.md">English</a> | <strong>中文</strong></p>
</div>

## 安装

从 npm 安装：

```sh
dsh plugin add dsh-my-notion
```

指定 profile 安装（例如 `web`）：

```sh
dsh plugin --profile web add dsh-my-notion
```

或从本地源码目录安装：

```sh
dsh plugin add file:/path/to/dsh-my-notion
```

> **兼容性**：Node.js `>=22.0.0`，DeepSeek Harness `^0.2.3-alpha.2 || ^0.3.0-alpha.1 || ^0.3.0-rc.4 || ^0.4.0-alpha.1`（兼容 `0.4.0-rc.1` workspace environments v3）。

## 核心特性

- **沉浸式单栏画布与左下角可折叠目录树**
  - 在 DSH `main` 插槽内提供全宽文档画布，无常驻双侧边栏。
  - 在左侧栏底部（`sidebar.footer.action` 插槽）提供一级可折叠 `My Notion` 目录树，清晰分隔 **收藏** 与 **空间** 分区；首次展开才发起请求、自动展开当前页面祖先层级、支持悬停移入回收站并双向同步，底部固定 **数据与备份** 与 **回收站** 入口。
  - 支持在设置中切换侧栏模式，用 My Notion 目录树替换工作区视图。
  - 通过 SQLite 中的 `bound_workspace_path` 与 DSH 工作区进行逻辑绑定（默认不在代码仓库写入任何文件），并接入工作区 `...` 右键菜单（`在 My Notion 中打开` / `在 My Notion 中新建页面`）。
- **零启动开销**
  - 启动时仅加载精简注册壳（`lib/client.js`，约 31 KB，严格 `< 40 KB`）与最小启动文案。
  - 完整的 TipTap 编辑器、多视图数据库引擎与中英文字典均通过 `lib/editor-chunk.js` 按需懒加载。
- **Notion 风格块编辑器**
  - 基于 TipTap / ProseMirror，支持 Markdown 快捷输入、简单表格（边框/颜色/紧凑工具栏）、离线 KaTeX 数学公式、零依赖离线 Mermaid SVG 图表（8 种图）、文内 `/toc` 目录块、右侧悬浮文档大纲、字数/阅读时长统计、提示框（Callout）、折叠块（Toggle）、2/3 栏布局、待办清单、3 级有序列表、可调宽度本地图片（SHA-256 去重）、通用文件与 PDF 内嵌预览（`/file`、`/pdf`）、行内代码、语法高亮代码块（lowlight）与行内 `[[页面链接]]`（含反向链接）。
  - 支持 `/` 斜杠命令菜单、自适应 6 点块拖拽手柄（含背景色）、划词浮动工具栏（链接、颜色、格式化与清除格式）。
  - **版本历史与页面锁定**：支持自动节流快照、AI/Agent 编辑前强制快照、逐行 Diff 预览与一键恢复，以及页面只读锁定。
  - **可复用模板**：任意页面可存为模板，新建页面或数据库行时一键套用。
  - **交互式知识图谱**：力导向 SVG 图谱可视化跨空间 `[[页面链接]]` 与数据库关联关系，支持搜索与隐藏孤立节点。
  - 面包屑同级页面切换与快速切换器（`Cmd/Ctrl+Shift+K`），底层基于 SQLite FTS5 全文检索与中文子串回退。
- **多视图数据库**
  - 支持 **表格（Table）**、**看板（Board，拖拽分组与排序）**、**画廊（Gallery）**、**列表（List）**、**日历（Calendar）** 与 **图表（Chart：柱状图 / 折线图 / 环形图，支持点击下钻）** 六种视图。
  - 属性类型涵盖 `title`、`text`、`number`、`select`、`multi_select`、`status`、`date`、`checkbox`、`url`、`relation`、`files`（附件列）、`created_time`、`updated_time`、**公式（Formula）**（安全递归下降解析器，零 `eval`）、**关联汇总（Rollup）**（批量 SQL 聚合，无 N+1）以及 **AI 自动填充（`ai_autofill`）**。
  - 支持 AND/OR 组合筛选、条件格式行高亮、多列排序、表格列底部汇总统计、关联数据库视图（`/linkedDatabase`）、侧边预览抽屉（Side Peek）、行模板及开箱模板（空白 / 任务看板 / 笔记库）。
- **本地优先存储与数据可移植**
  - 数据默认存储在 `~/.dsh/state/my-notion/`：使用 Node 内置 `node:sqlite`（`workspace.sqlite`，WAL 模式 + FTS5）及按 SHA-256 去重的 `assets/` 目录（图片 10 MiB / 通用附件 25 MiB 上限，白名单 MIME）。
  - **本地 Markdown 文件夹直连空间**：可直接挂载任意本地目录（如代码仓库 `docs/` 或 Obsidian 库），与 SQLite 空间并存，无需导入导出、不在用户目录写入任何元数据文件；支持 **富文本 / 源码 / 分屏** 三模式切换（`Cmd/Ctrl+Shift+M`）、源码字节级直写、YAML Frontmatter 与 BOM/换行符原样保留、相对路径与 Obsidian `![[image.png]]` 图片解析/上传、外部修改自动同步与冲突提示（重新加载 / 覆盖磁盘）、可恢复回收站、`[[双向链接]]` / 反向链接 / 知识图谱、中英文搜索与 DSH Agent 工具读写。
  - 支持单页复制/下载为 Markdown、导出自包含 **ZIP / 文件夹**、拖拽导入（**Markdown / ZIP / CSV 转数据库**），以及带完整性校验的 SQLite 备份与可视化快照扫描/校验/一键恢复向导（恢复前自动创建安全备份）。
  - 所有 HTTP 路由均通过 DSH 原生 `connection.fetch.register` 注册在 `/api/dsh-my-notion/*` 下，继承宿主鉴权。

## DSH 原生 AI 联动

- **编辑器内 `/ai` 指令与划词 AI 操作**：在斜杠菜单或选中文本后直接调用 AI，支持可选模型切换。
- **数据库 `ai_autofill` 自动填充列**：支持单元格与批量生成，并可按需选择模型。
- **原生 `@My Notion` 引用源与可点击引用芯片**：在 DSH 对话中直接 `@` 引用页面或数据库，点击芯片即可跳转。
- **一键 Ask DSH AI**：携带当前页面或数据库上下文发起新对话。
- **内置 8 个 Agent 工具**：
  - `my_notion_list_spaces`
  - `my_notion_search`
  - `my_notion_get_page`
  - `my_notion_create_page`
  - `my_notion_append_page`
  - `my_notion_query_database`
  - `my_notion_upsert_database_row`
  - `my_notion_trash_page`

## 开发与测试

```sh
npm install
npm run typecheck
npm run build
npm test
```

## 文档

- 架构与特性说明：[docs/DETAIL.zh-CN.md](./docs/DETAIL.zh-CN.md)
- 开发路线图：[docs/ROADMAP.md](./docs/ROADMAP.md)

## 许可

[MIT](./LICENSE)

## DSH Plugin 收录声明

本项目授权 [DSH Plugin](https://dsh-plugin.org/) 收录本仓库，并在该站展示插件信息。
