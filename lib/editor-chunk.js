(function(){(window.__DSH_MY_NOTION_CHUNKS__=window.__DSH_MY_NOTION_CHUNKS__||{factories:{},register:function(e,t){this.factories[e]=t}}).register(`0.1.0`,function(e){var t={exports:{}},n=t.exports;Object.defineProperty(n,Symbol.toStringTag,{value:`Module`});var r=Object.create,i=Object.defineProperty,a=Object.getOwnPropertyDescriptor,o=Object.getOwnPropertyNames,s=Object.getPrototypeOf,c=Object.prototype.hasOwnProperty,l=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let s of o(t))!c.call(e,s)&&s!==n&&(r=a(t,s),i(e,s,{get:r&&r.get&&!r.configurable?r.get:()=>t[s],enumerable:!r||r.enumerable}));return e},u=(e,t,n)=>(n=e==null?{}:r(s(e)),l(t||!e||!e.__esModule||!c.call(e,`default`)?i(n,`default`,{value:e,enumerable:!0}):n,e));let d=e("react"),f=e("react-dom"),p=e("react/jsx-runtime");d=u(d,1),f=u(f,1);var m={"panel.title":`My Notion`,"mini.open":`Open workspace`,"mini.spaces":`{count} spaces`,"mini.pages":`{count} pages`,"mini.empty":`Local workspace ready. Open to start writing.`,"mini.error":`Could not reach workspace service.`,"mini.loading":`Loading workspace summary…`,"shell.loading":`Loading editor…`,"shell.errorTitle":`Could not load editor`,"shell.errorBody":`Check that the dsh-my-notion Host routes are running and retry.`,"shell.retry":`Retry`,"sidebar.search":`Quick search`,"sidebar.searchShortcut":`⇧⌘K`,"sidebar.favorites":`Favorites`,"sidebar.spaces":`Spaces`,"sidebar.newSpace":`New space`,"sidebar.newPage":`New page`,"sidebar.addChild":`Add child page`,"sidebar.newDatabase":`New database`,"sidebar.addChildDatabase":`Add child database`,"sidebar.trash":`Trash`,"sidebar.collapse":`Collapse sidebar`,"sidebar.expand":`Expand sidebar`,"sidebar.workspaceBound":`Project`,"sidebar.workspaceBind":`Bind project workspace`,"sidebar.workspaceNone":`No workspace binding`,"sidebar.emptySpace":`No pages yet`,"sidebar.spaceNamePlaceholder":`Space name`,"sidebar.renameSpace":`Rename space`,"sidebar.deleteSpace":`Delete space`,"sidebar.deleteSpaceConfirm":`Delete this space and all its pages? This cannot be undone.`,"sidebar.more":`More actions`,"page.untitled":`Untitled`,"page.favorite":`Favorite`,"page.unfavorite":`Remove from favorites`,"page.fullWidth":`Full width`,"page.normalWidth":`Standard width`,"page.copyMarkdown":`Copy as Markdown`,"page.copiedMarkdown":`Markdown copied`,"page.copyLink":`Copy page link`,"page.copiedLink":`Page link copied`,"page.duplicate":`Duplicate page`,"page.moveToTrash":`Move to trash`,"page.addIcon":`Add icon`,"page.changeIcon":`Change icon`,"page.removeIcon":`Remove icon`,"page.addCover":`Add cover`,"page.changeCover":`Change cover`,"page.removeCover":`Remove cover`,"page.uploadCover":`Upload image`,"page.titlePlaceholder":`Untitled`,"page.bodyPlaceholder":`Type '/' for commands, or '[[' to link a page…`,"page.save.saved":`Saved`,"page.save.saving":`Saving…`,"page.save.dirty":`Unsaved changes`,"page.save.error":`Save failed`,"page.empty.title":`Select or create a page`,"page.empty.body":`Pick a page from the sidebar or create a new one to start writing.`,"page.backlinks":`Backlinks ({count})`,"page.noBacklinks":`No pages link here yet.`,"trash.title":`Trash`,"trash.empty":`Trash is empty.`,"trash.restore":`Restore`,"trash.purge":`Delete forever`,"trash.purgeConfirm":`Permanently delete this page and its content?`,"trash.close":`Close`,"search.placeholder":`Search pages across all spaces…`,"search.recent":`Recent pages`,"search.results":`Results`,"search.empty":`No matching pages found.`,"search.hint":`↑↓ navigate · Enter open · Esc close`,"block.turnInto":`Turn into`,"block.duplicate":`Duplicate`,"block.delete":`Delete`,"block.bgColor":`Background`,"block.bgNone":`Default`,"block.paragraph":`Text`,"block.h1":`Heading 1`,"block.h2":`Heading 2`,"block.h3":`Heading 3`,"block.bulletList":`Bulleted list`,"block.orderedList":`Numbered list`,"block.taskList":`To-do list`,"block.quote":`Quote`,"block.callout":`Callout`,"block.toggle":`Toggle list`,"block.code":`Code block`,"block.divider":`Divider`,"block.image":`Image`,"block.cols2":`2 columns`,"block.cols3":`3 columns`,"block.subpage":`Child page`,"block.pageLink":`Link to page`,"block.database":`Inline database`,"block.linkedDatabase":`Linked database view`,"block.calloutPlaceholder":`Write a callout…`,"block.togglePlaceholder":`Toggle heading`,"block.imageUploadFailed":`Image upload failed`,"block.imageAlt":`Page image`,"block.imageWidthSmall":`S`,"block.imageWidthMedium":`M`,"block.imageWidthLarge":`L`,"block.imageWidthFull":`Full`,"bubble.bold":`Bold`,"bubble.italic":`Italic`,"bubble.underline":`Underline`,"bubble.strike":`Strikethrough`,"bubble.code":`Inline code`,"bubble.link":`Link`,"bubble.linkPrompt":`Enter URL`,"bubble.textColor":`Text color`,"bubble.highlight":`Highlight`,"slash.noResults":`No matching blocks`,"link.noPages":`No pages found`,"common.cancel":`Cancel`,"common.confirm":`Confirm`,"common.create":`Create`,"common.save":`Save`,"common.close":`Close`,"common.loading":`Loading…`,"common.error":`Something went wrong`,"space.modalTitle":`Create space`,"space.editTitle":`Space settings`,"space.iconLabel":`Icon`,"space.nameLabel":`Name`,"space.bindingLabel":`Project workspace binding`,"db.untitled":`Untitled database`,"db.template.title":`Choose template`,"db.template.blank":`Blank`,"db.template.tasks":`Tasks`,"db.template.notes":`Notes`,"db.template.blankTitle":`Untitled database`,"db.template.tasksTitle":`Tasks`,"db.template.notesTitle":`Notes`,"db.view.table":`Table`,"db.view.board":`Board`,"db.view.gallery":`Gallery`,"db.view.list":`List`,"db.view.calendar":`Calendar`,"db.embed.createInline":`Create inline database`,"db.embed.linkTitle":`Insert linked database view`,"db.embed.linkExisting":`Link existing database`,"db.embed.loading":`Loading existing databases…`,"db.embed.none":`No existing databases yet. Create one first.`,"db.toolbar.addView":`Add view`,"db.toolbar.viewBtn":`+ View`,"db.toolbar.filter":`Filter`,"db.toolbar.filters":`Filters`,"db.toolbar.sort":`Sort`,"db.toolbar.properties":`Properties`,"db.toolbar.viewOptions":`View options`,"db.toolbar.searchPlaceholder":`Search…`,"db.toolbar.clearSearch":`Clear search`,"db.toolbar.new":`New`,"db.toolbar.renameView":`Rename view`,"db.toolbar.duplicateView":`Duplicate view`,"db.toolbar.deleteView":`Delete view`,"db.toolbar.viewCopySuffix":`{name} copy`,"db.toolbar.and":`AND`,"db.toolbar.or":`OR`,"db.toolbar.clear":`Clear`,"db.toolbar.noFilters":`No active filters. Add a rule to narrow rows.`,"db.toolbar.checked":`Checked`,"db.toolbar.unchecked":`Unchecked`,"db.toolbar.selectOption":`Select…`,"db.toolbar.valuePlaceholder":`Value…`,"db.toolbar.removeRule":`Remove rule`,"db.toolbar.addFilterRule":`+ Add filter rule`,"db.toolbar.noSorts":`No active sorts. Add a sort rule to order rows.`,"db.toolbar.ascending":`Ascending`,"db.toolbar.descending":`Descending`,"db.toolbar.moveUp":`Move up`,"db.toolbar.moveDown":`Move down`,"db.toolbar.removeSort":`Remove sort`,"db.toolbar.addSort":`+ Add sort`,"db.toolbar.titleAlwaysVisible":`Title is always visible`,"db.toolbar.toggleVisibility":`Toggle visibility`,"db.toolbar.editProperty":`Edit property`,"db.toolbar.addProperty":`Add property`,"db.toolbar.propertyNamePlaceholder":`Property name…`,"db.toolbar.add":`Add`,"db.toolbar.deleteProperty":`Delete property`,"db.toolbar.options":`Options`,"db.toolbar.changeColor":`Change color`,"db.toolbar.deleteOption":`Delete option`,"db.toolbar.newOptionPlaceholder":`New option…`,"db.toolbar.numberPlain":`Plain number`,"db.toolbar.numberPercent":`Percent (%)`,"db.toolbar.numberCurrency":`Currency ($)`,"db.toolbar.selectTargetDb":`Select target database…`,"db.toolbar.groupBy":`Group by`,"db.toolbar.noGroupableProps":`No status or select properties`,"db.toolbar.cardCover":`Card cover`,"db.toolbar.coverPage":`Page cover`,"db.toolbar.coverFirstImage":`First image in page`,"db.toolbar.coverNone":`None`,"db.toolbar.cardRowProps":`Card / row properties`,"db.toolbar.tableHint":`Click column headers to sort, drag the right edge of headers to resize, and toggle visibility in the Properties tab.`,"db.toolbar.defaultOption1":`Option 1`,"db.toolbar.defaultOption2":`Option 2`,"db.toolbar.statusNotStarted":`Not started`,"db.toolbar.statusInProgress":`In progress`,"db.toolbar.statusDone":`Done`,"db.toolbar.statusGroupTodo":`To-do`,"db.toolbar.statusGroupInProgress":`In progress`,"db.toolbar.statusGroupComplete":`Complete`,"db.loading":`Loading database…`,"db.loadError":`Database could not be loaded.`,"db.linked":`Linked`,"db.open":`Open`,"db.openAsFullPage":`Open as full page`,"db.descPlaceholder":`Add a description…`,"db.rowsShowing":`Showing {shown} of {total} rows`,"db.rowCountOne":`{total} row`,"db.rowCountMany":`{total} rows`,"db.loadMore":`Load more`,"db.noRows":`No rows yet. Click "+ New" to create your first item.`,"db.noItems":`No items yet. Click "+ New" to add one.`,"db.sortColumnHint":`{name} ({type}) — click to sort`,"db.board.noStatus":`No status`,"db.board.noValue":`No value`,"db.board.requiresGroupProp":`Board view requires a status or select property to group columns.`,"db.board.addStatusProp":`+ Add status property`,"db.board.newInGroup":`New in {group}`,"db.board.statusPropName":`Status`,"db.peek.previewAria":`Page preview`,"db.peek.dragToResize":`Drag to resize`,"db.peek.database":`Database`,"db.peek.openFullPage":`Open full page`,"db.peek.closeAria":`Close side peek`,"db.peek.closeTitle":`Close (Esc)`,"db.cell.openLink":`Open link`,"db.cell.searchOrCreateOption":`Search or create option…`,"db.cell.searchOrCreateTag":`Search or create tag…`,"db.cell.clearSelection":`Clear selection`,"db.cell.clearAll":`Clear all`,"db.cell.createOption":`Create "{label}"`,"db.cell.noOptions":`No options`,"db.cell.noRelationTarget":`No target database configured. Open Properties to link a database.`,"db.cell.searchTargetPages":`Search target pages…`,"db.cell.searching":`Searching…`,"db.cell.noMatchingRows":`No matching rows`,"db.cell.aiAutofillSoon":`AI autofill coming soon`,"db.propType.title":`Title`,"db.propType.text":`Text`,"db.propType.number":`Number`,"db.propType.select":`Select`,"db.propType.multi_select":`Multi-select`,"db.propType.status":`Status`,"db.propType.date":`Date`,"db.propType.checkbox":`Checkbox`,"db.propType.url":`URL`,"db.propType.relation":`Relation`,"db.propType.created_time":`Created time`,"db.propType.updated_time":`Updated time`,"db.propType.ai_autofill":`AI autofill`,"db.propType.formula":`Formula`,"db.propType.rollup":`Rollup`,"db.calendar.noDateProperty":`Add a date property to use Calendar view.`,"db.calendar.noDateProperties":`No date properties`,"db.calendar.previousMonth":`Previous month`,"db.calendar.nextMonth":`Next month`,"db.calendar.today":`Today`,"db.calendar.dateProperty":`Date property`,"db.calendar.addOnDay":`Add on {date}`,"db.formula.expression":`Formula expression`,"db.formula.placeholder":`prop("Price") * prop("Qty")`,"db.formula.hint":`Reference properties with prop("Property name").`,"db.formula.empty":`Empty formula returns no value.`,"db.formula.error":`Formula error`,"db.rollup.relationProperty":`Relation property`,"db.rollup.selectRelation":`Select a relation property…`,"db.rollup.targetProperty":`Target property`,"db.rollup.targetPlaceholder":`Target property id or title`,"db.rollup.function":`Rollup function`,"db.rollup.noRelationProperty":`Add a relation property first.`,"db.rollup.fn.count_all":`Count all`,"db.rollup.fn.count_values":`Count values`,"db.rollup.fn.count_unique":`Count unique`,"db.rollup.fn.count_empty":`Count empty`,"db.rollup.fn.count_not_empty":`Count not empty`,"db.rollup.fn.percent_empty":`Percent empty`,"db.rollup.fn.percent_not_empty":`Percent not empty`,"db.rollup.fn.sum":`Sum`,"db.rollup.fn.average":`Average`,"db.rollup.fn.min":`Min`,"db.rollup.fn.max":`Max`,"db.rollup.fn.show_original":`Show original`,"db.rollup.fn.show_unique":`Show unique`,"db.agg.summary":`Column summary`,"db.agg.none":`None`,"db.agg.count_all":`Count all`,"db.agg.count_values":`Count values`,"db.agg.count_unique":`Count unique`,"db.agg.count_empty":`Count empty`,"db.agg.count_not_empty":`Count not empty`,"db.agg.percent_empty":`Percent empty`,"db.agg.percent_not_empty":`Percent not empty`,"db.agg.sum":`Sum`,"db.agg.average":`Average`,"db.agg.median":`Median`,"db.agg.min":`Min`,"db.agg.max":`Max`,"db.agg.range":`Range`,"db.agg.checked":`Checked`,"db.agg.unchecked":`Unchecked`,"db.agg.percent_checked":`Percent checked`,"db.agg.earliest":`Earliest`,"db.agg.latest":`Latest`,"db.filterOp.eq":`is`,"db.filterOp.neq":`is not`,"db.filterOp.contains":`contains`,"db.filterOp.not_contains":`does not contain`,"db.filterOp.gt":`>`,"db.filterOp.gte":`≥`,"db.filterOp.lt":`<`,"db.filterOp.lte":`≤`,"db.filterOp.is_empty":`is empty`,"db.filterOp.is_not_empty":`is not empty`,"db.filterOp.has":`has`,"db.filterOp.not_has":`does not have`,"contextMenu.openWorkspace":`Open in My Notion`,"contextMenu.newPage":`New page in My Notion`,"drawer.open":`Open page list`,"drawer.close":`Close page list`,"drawer.pin":`Pin sidebar`,"drawer.unpin":`Unpin sidebar`,"spaceSwitcher.title":`Spaces`,"spaceSwitcher.unboundWorkspaces":`DSH Workspaces`,"spaceSwitcher.bindAndOpen":`Open`,"spaceSwitcher.manageTree":`Manage pages & order`,"topbar.newBtn":`New`,"topbar.newDoc":`New document`,"topbar.newPage":`New page`,"topbar.newBlankDb":`Blank database`,"topbar.newTasksDb":`Tasks board (template)`,"topbar.newNotesDb":`Notes library (template)`,"port.menuEntry":`Data & backup`,"port.title":`Data & backup`,"port.eyebrow":`MY NOTION`,"port.tabs":`Data tools`,"port.tabExport":`Export Markdown`,"port.tabMirror":`Folder mirror`,"port.tabImport":`Import Markdown`,"port.tabBackup":`Backup & restore`,"port.scope":`Scope`,"port.scopePage":`Current page`,"port.scopeSpace":`Current space`,"port.scopeAll":`All spaces`,"port.scopeMissing":`Open a page or space first.`,"port.exportSuccess":`Export complete`,"port.mirrorSuccess":`Mirror synchronized`,"port.importSuccess":`Markdown imported`,"port.backupSuccess":`Backup created`,"port.pagesExported":`Pages exported`,"port.databasesExported":`Databases exported`,"port.assetsCopied":`Assets copied`,"port.filesWritten":`Files written`,"port.mirrorWritten":`Written`,"port.mirrorUnchanged":`Unchanged`,"port.mirrorPruned":`Pruned`,"port.pagesImported":`Pages imported`,"port.assetsImported":`Assets imported`,"port.skipped":`Skipped`,"port.backupPages":`Pages`,"port.backupAssets":`Assets`,"port.failed":`Operation failed`,"port.emptyResponse":`The host returned an empty response.`,"port.working":`Working…`,"port.exportAction":`Start export`,"port.mirrorAction":`Sync mirror`,"port.importAction":`Import folder`,"port.backupAction":`Create backup`,"port.targetSpace":`Import into space`,"port.noSpaces":`No spaces yet`,"port.targetDir":`Target folder`,"port.targetDirPlaceholder":`e.g. /Users/me/Documents/My Notion`,"port.sourceDir":`Markdown folder`,"port.sourceDirPlaceholder":`e.g. /Users/me/Documents/Notes`,"port.includeAssets":`Include image assets`,"port.mirrorHint":`Only files recorded in the My Notion manifest are overwritten or pruned; other files in the mirror folder stay untouched.`,"port.backupHint":`The backup contains the current SQLite database, image assets, and an integrity manifest.`},h={"panel.title":`My Notion`,"mini.open":`打开工作区`,"mini.spaces":`{count} 个空间`,"mini.pages":`{count} 个页面`,"mini.empty":`本地工作区已就绪，点击打开开始记录。`,"mini.error":`无法连接工作区服务。`,"mini.loading":`正在读取工作区摘要…`,"shell.loading":`正在加载编辑器…`,"shell.errorTitle":`无法加载编辑器`,"shell.errorBody":`请确认 dsh-my-notion 宿主路由已启动后重试。`,"shell.retry":`重试`,"sidebar.search":`快速搜索`,"sidebar.searchShortcut":`⇧⌘K`,"sidebar.favorites":`收藏夹`,"sidebar.spaces":`空间`,"sidebar.newSpace":`新建空间`,"sidebar.newPage":`新建页面`,"sidebar.addChild":`新建子页面`,"sidebar.newDatabase":`新建数据库`,"sidebar.addChildDatabase":`新建子数据库`,"sidebar.trash":`回收站`,"sidebar.collapse":`收起侧栏`,"sidebar.expand":`展开侧栏`,"sidebar.workspaceBound":`项目`,"sidebar.workspaceBind":`绑定项目工作区`,"sidebar.workspaceNone":`不绑定工作区`,"sidebar.emptySpace":`暂无页面`,"sidebar.spaceNamePlaceholder":`空间名称`,"sidebar.renameSpace":`重命名空间`,"sidebar.deleteSpace":`删除空间`,"sidebar.deleteSpaceConfirm":`确定删除该空间及其所有页面吗？此操作无法撤销。`,"sidebar.more":`更多操作`,"page.untitled":`无标题`,"page.favorite":`收藏`,"page.unfavorite":`取消收藏`,"page.fullWidth":`全宽显示`,"page.normalWidth":`标准宽度`,"page.copyMarkdown":`复制为 Markdown`,"page.copiedMarkdown":`已复制 Markdown`,"page.copyLink":`复制页面链接`,"page.copiedLink":`已复制页面链接`,"page.duplicate":`创建副本`,"page.moveToTrash":`移至回收站`,"page.addIcon":`添加图标`,"page.changeIcon":`更换图标`,"page.removeIcon":`移除图标`,"page.addCover":`添加封面`,"page.changeCover":`更换封面`,"page.removeCover":`移除封面`,"page.uploadCover":`上传图片`,"page.titlePlaceholder":`无标题`,"page.bodyPlaceholder":`输入 '/' 插入块，或输入 '[[' 链接页面…`,"page.save.saved":`已保存`,"page.save.saving":`保存中…`,"page.save.dirty":`未保存更改`,"page.save.error":`保存失败`,"page.empty.title":`选择或创建页面`,"page.empty.body":`从左侧边栏选择一个页面，或新建页面开始书写。`,"page.backlinks":`反向链接（{count}）`,"page.noBacklinks":`暂无其他页面链接到此页。`,"trash.title":`回收站`,"trash.empty":`回收站为空。`,"trash.restore":`恢复`,"trash.purge":`永久删除`,"trash.purgeConfirm":`确定永久删除此页面及其内容吗？`,"trash.close":`关闭`,"search.placeholder":`跨空间搜索页面…`,"search.recent":`最近页面`,"search.results":`搜索结果`,"search.empty":`未找到匹配页面。`,"search.hint":`↑↓ 选择 · Enter 打开 · Esc 关闭`,"block.turnInto":`转换为`,"block.duplicate":`复制块`,"block.delete":`删除块`,"block.bgColor":`背景色`,"block.bgNone":`默认`,"block.paragraph":`正文`,"block.h1":`标题 1`,"block.h2":`标题 2`,"block.h3":`标题 3`,"block.bulletList":`无序列表`,"block.orderedList":`有序列表`,"block.taskList":`待办清单`,"block.quote":`引用`,"block.callout":`提示框`,"block.toggle":`折叠列表`,"block.code":`代码块`,"block.divider":`分割线`,"block.image":`图片`,"block.cols2":`双栏布局`,"block.cols3":`三栏布局`,"block.subpage":`子页面`,"block.pageLink":`链接页面`,"block.database":`内嵌数据库`,"block.linkedDatabase":`关联数据库视图`,"block.calloutPlaceholder":`输入提示内容…`,"block.togglePlaceholder":`折叠标题`,"block.imageUploadFailed":`图片上传失败`,"block.imageAlt":`页面图片`,"block.imageWidthSmall":`小`,"block.imageWidthMedium":`中`,"block.imageWidthLarge":`大`,"block.imageWidthFull":`全宽`,"bubble.bold":`加粗`,"bubble.italic":`斜体`,"bubble.underline":`下划线`,"bubble.strike":`删除线`,"bubble.code":`行内代码`,"bubble.link":`链接`,"bubble.linkPrompt":`输入链接地址`,"bubble.textColor":`文字颜色`,"bubble.highlight":`高亮背景`,"slash.noResults":`没有匹配的块`,"link.noPages":`没有找到页面`,"common.cancel":`取消`,"common.confirm":`确定`,"common.create":`创建`,"common.save":`保存`,"common.close":`关闭`,"common.loading":`加载中…`,"common.error":`操作失败`,"space.modalTitle":`新建空间`,"space.editTitle":`空间设置`,"space.iconLabel":`图标`,"space.nameLabel":`名称`,"space.bindingLabel":`绑定项目工作区`,"db.untitled":`无标题数据库`,"db.template.title":`选择模板`,"db.template.blank":`空白表格`,"db.template.tasks":`任务看板`,"db.template.notes":`笔记库`,"db.template.blankTitle":`无标题数据库`,"db.template.tasksTitle":`任务`,"db.template.notesTitle":`笔记`,"db.view.table":`表格`,"db.view.board":`看板`,"db.view.gallery":`画廊`,"db.view.list":`列表`,"db.view.calendar":`日历`,"db.embed.createInline":`创建内嵌数据库`,"db.embed.linkTitle":`插入关联数据库视图`,"db.embed.linkExisting":`关联已有数据库`,"db.embed.loading":`正在加载数据库列表…`,"db.embed.none":`暂无已有数据库，请先创建一个。`,"db.toolbar.addView":`添加视图`,"db.toolbar.viewBtn":`+ 视图`,"db.toolbar.filter":`筛选`,"db.toolbar.filters":`筛选条件`,"db.toolbar.sort":`排序`,"db.toolbar.properties":`属性`,"db.toolbar.viewOptions":`视图选项`,"db.toolbar.searchPlaceholder":`搜索…`,"db.toolbar.clearSearch":`清空搜索`,"db.toolbar.new":`新建`,"db.toolbar.renameView":`重命名视图`,"db.toolbar.duplicateView":`复制视图`,"db.toolbar.deleteView":`删除视图`,"db.toolbar.viewCopySuffix":`{name} 副本`,"db.toolbar.and":`且`,"db.toolbar.or":`或`,"db.toolbar.clear":`清空`,"db.toolbar.noFilters":`暂无筛选条件，添加规则以筛选数据。`,"db.toolbar.checked":`已勾选`,"db.toolbar.unchecked":`未勾选`,"db.toolbar.selectOption":`请选择…`,"db.toolbar.valuePlaceholder":`输入值…`,"db.toolbar.removeRule":`移除规则`,"db.toolbar.addFilterRule":`+ 添加筛选条件`,"db.toolbar.noSorts":`暂无排序规则，添加规则以排列数据。`,"db.toolbar.ascending":`升序`,"db.toolbar.descending":`降序`,"db.toolbar.moveUp":`上移`,"db.toolbar.moveDown":`下移`,"db.toolbar.removeSort":`移除排序`,"db.toolbar.addSort":`+ 添加排序`,"db.toolbar.titleAlwaysVisible":`标题列始终显示`,"db.toolbar.toggleVisibility":`切换显示`,"db.toolbar.editProperty":`编辑属性`,"db.toolbar.addProperty":`添加属性`,"db.toolbar.propertyNamePlaceholder":`属性名称…`,"db.toolbar.add":`添加`,"db.toolbar.deleteProperty":`删除属性`,"db.toolbar.options":`选项`,"db.toolbar.changeColor":`更改颜色`,"db.toolbar.deleteOption":`删除选项`,"db.toolbar.newOptionPlaceholder":`新选项…`,"db.toolbar.numberPlain":`普通数字`,"db.toolbar.numberPercent":`百分比（%）`,"db.toolbar.numberCurrency":`货币（$）`,"db.toolbar.selectTargetDb":`选择目标数据库…`,"db.toolbar.groupBy":`分组依据`,"db.toolbar.noGroupableProps":`暂无状态或单选属性`,"db.toolbar.cardCover":`卡片封面`,"db.toolbar.coverPage":`页面封面`,"db.toolbar.coverFirstImage":`页面首图`,"db.toolbar.coverNone":`无`,"db.toolbar.cardRowProps":`卡片 / 行属性`,"db.toolbar.tableHint":`点击表头排序，拖拽表头右侧边缘调整列宽，在“属性”标签中切换列显示。`,"db.toolbar.defaultOption1":`选项 1`,"db.toolbar.defaultOption2":`选项 2`,"db.toolbar.statusNotStarted":`未开始`,"db.toolbar.statusInProgress":`进行中`,"db.toolbar.statusDone":`已完成`,"db.toolbar.statusGroupTodo":`待办`,"db.toolbar.statusGroupInProgress":`进行中`,"db.toolbar.statusGroupComplete":`已完成`,"db.loading":`正在加载数据库…`,"db.loadError":`无法加载数据库。`,"db.linked":`关联`,"db.open":`打开`,"db.openAsFullPage":`全屏打开`,"db.descPlaceholder":`添加描述…`,"db.rowsShowing":`显示 {shown} / {total} 行`,"db.rowCountOne":`共 {total} 行`,"db.rowCountMany":`共 {total} 行`,"db.loadMore":`加载更多`,"db.noRows":`暂无记录，点击“+ 新建”创建第一条。`,"db.noItems":`暂无条目，点击“+ 新建”添加。`,"db.sortColumnHint":`{name}（{type}）— 点击排序`,"db.board.noStatus":`无状态`,"db.board.noValue":`无值`,"db.board.requiresGroupProp":`看板视图需要一个状态或单选属性来分组。`,"db.board.addStatusProp":`+ 添加状态属性`,"db.board.newInGroup":`在“{group}”中新建`,"db.board.statusPropName":`状态`,"db.peek.previewAria":`页面预览`,"db.peek.dragToResize":`拖拽调整宽度`,"db.peek.database":`数据库`,"db.peek.openFullPage":`打开完整页面`,"db.peek.closeAria":`关闭侧边预览`,"db.peek.closeTitle":`关闭（Esc）`,"db.cell.openLink":`打开链接`,"db.cell.searchOrCreateOption":`搜索或创建选项…`,"db.cell.searchOrCreateTag":`搜索或创建标签…`,"db.cell.clearSelection":`清除选择`,"db.cell.clearAll":`全部清除`,"db.cell.createOption":`创建“{label}”`,"db.cell.noOptions":`暂无选项`,"db.cell.noRelationTarget":`未配置目标数据库，请在“属性”中选择要关联的数据库。`,"db.cell.searchTargetPages":`搜索目标页面…`,"db.cell.searching":`搜索中…`,"db.cell.noMatchingRows":`没有匹配的记录`,"db.cell.aiAutofillSoon":`AI 自动填充即将推出`,"db.propType.title":`标题`,"db.propType.text":`文本`,"db.propType.number":`数字`,"db.propType.select":`单选`,"db.propType.multi_select":`多选`,"db.propType.status":`状态`,"db.propType.date":`日期`,"db.propType.checkbox":`复选框`,"db.propType.url":`网址`,"db.propType.relation":`关联`,"db.propType.created_time":`创建时间`,"db.propType.updated_time":`更新时间`,"db.propType.ai_autofill":`AI 自动填充`,"db.propType.formula":`公式`,"db.propType.rollup":`汇总`,"db.calendar.noDateProperty":`请添加一个日期属性以使用日历视图。`,"db.calendar.noDateProperties":`没有日期属性`,"db.calendar.previousMonth":`上个月`,"db.calendar.nextMonth":`下个月`,"db.calendar.today":`今天`,"db.calendar.dateProperty":`日期属性`,"db.calendar.addOnDay":`添加到 {date}`,"db.formula.expression":`公式表达式`,"db.formula.placeholder":`prop("价格") * prop("数量")`,"db.formula.hint":`使用 prop("属性名称") 引用属性。`,"db.formula.empty":`空公式不返回任何值。`,"db.formula.error":`公式错误`,"db.rollup.relationProperty":`关联属性`,"db.rollup.selectRelation":`选择关联属性…`,"db.rollup.targetProperty":`目标属性`,"db.rollup.targetPlaceholder":`目标属性 ID 或名称`,"db.rollup.function":`汇总函数`,"db.rollup.noRelationProperty":`请先添加一个关联属性。`,"db.rollup.fn.count_all":`全部计数`,"db.rollup.fn.count_values":`值计数`,"db.rollup.fn.count_unique":`唯一值计数`,"db.rollup.fn.count_empty":`空值计数`,"db.rollup.fn.count_not_empty":`非空值计数`,"db.rollup.fn.percent_empty":`空值百分比`,"db.rollup.fn.percent_not_empty":`非空值百分比`,"db.rollup.fn.sum":`求和`,"db.rollup.fn.average":`平均值`,"db.rollup.fn.min":`最小值`,"db.rollup.fn.max":`最大值`,"db.rollup.fn.show_original":`显示原始值`,"db.rollup.fn.show_unique":`显示唯一值`,"db.agg.summary":`列汇总`,"db.agg.none":`无`,"db.agg.count_all":`全部计数`,"db.agg.count_values":`值计数`,"db.agg.count_unique":`唯一值计数`,"db.agg.count_empty":`空值计数`,"db.agg.count_not_empty":`非空值计数`,"db.agg.percent_empty":`空值百分比`,"db.agg.percent_not_empty":`非空值百分比`,"db.agg.sum":`求和`,"db.agg.average":`平均值`,"db.agg.median":`中位数`,"db.agg.min":`最小值`,"db.agg.max":`最大值`,"db.agg.range":`极差`,"db.agg.checked":`已勾选`,"db.agg.unchecked":`未勾选`,"db.agg.percent_checked":`勾选百分比`,"db.agg.earliest":`最早`,"db.agg.latest":`最晚`,"db.filterOp.eq":`等于`,"db.filterOp.neq":`不等于`,"db.filterOp.contains":`包含`,"db.filterOp.not_contains":`不包含`,"db.filterOp.gt":`大于`,"db.filterOp.gte":`大于等于`,"db.filterOp.lt":`小于`,"db.filterOp.lte":`小于等于`,"db.filterOp.is_empty":`为空`,"db.filterOp.is_not_empty":`不为空`,"db.filterOp.has":`包含`,"db.filterOp.not_has":`不包含`,"contextMenu.openWorkspace":`在 My Notion 中打开`,"contextMenu.newPage":`在 My Notion 中新建页面`,"drawer.open":`打开页面列表`,"drawer.close":`关闭页面列表`,"drawer.pin":`固定侧栏`,"drawer.unpin":`取消固定侧栏`,"spaceSwitcher.title":`空间`,"spaceSwitcher.unboundWorkspaces":`DSH 工作区`,"spaceSwitcher.bindAndOpen":`打开`,"spaceSwitcher.manageTree":`管理目录与排序`,"topbar.newBtn":`新建`,"topbar.newDoc":`新建文档`,"topbar.newPage":`新建页面`,"topbar.newBlankDb":`空白数据库`,"topbar.newTasksDb":`任务看板（模板）`,"topbar.newNotesDb":`笔记库（模板）`,"port.menuEntry":`数据与备份`,"port.title":`数据与备份`,"port.eyebrow":`MY NOTION`,"port.tabs":`数据工具`,"port.tabExport":`导出 Markdown`,"port.tabMirror":`本地镜像`,"port.tabImport":`导入 Markdown`,"port.tabBackup":`备份恢复`,"port.scope":`范围`,"port.scopePage":`当前页面`,"port.scopeSpace":`当前空间`,"port.scopeAll":`全部空间`,"port.scopeMissing":`请先打开一个页面或空间。`,"port.exportSuccess":`导出完成`,"port.mirrorSuccess":`镜像已同步`,"port.importSuccess":`Markdown 已导入`,"port.backupSuccess":`备份已创建`,"port.pagesExported":`导出页面`,"port.databasesExported":`导出数据库`,"port.assetsCopied":`复制图片`,"port.filesWritten":`写入文件`,"port.mirrorWritten":`已写入`,"port.mirrorUnchanged":`未变化`,"port.mirrorPruned":`已清理`,"port.pagesImported":`导入页面`,"port.assetsImported":`导入图片`,"port.skipped":`已跳过`,"port.backupPages":`页面`,"port.backupAssets":`图片`,"port.failed":`操作失败`,"port.emptyResponse":`宿主返回了空响应。`,"port.working":`处理中…`,"port.exportAction":`开始导出`,"port.mirrorAction":`同步镜像`,"port.importAction":`导入文件夹`,"port.backupAction":`创建备份`,"port.targetSpace":`导入到空间`,"port.noSpaces":`暂无空间`,"port.targetDir":`目标文件夹`,"port.targetDirPlaceholder":`例如：/Users/me/Documents/My Notion`,"port.sourceDir":`Markdown 文件夹`,"port.sourceDirPlaceholder":`例如：/Users/me/Documents/Notes`,"port.includeAssets":`同时导出/镜像图片资源`,"port.mirrorHint":`只会删除或覆盖由 My Notion 清单记录的文件；镜像目录中的其他文件不会被动。`,"port.backupHint":`备份包含当前 SQLite 数据库、图片资源及完整性清单。`};async function g(e,t={},n){let r=await fetch(e,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(t),signal:n}),i=await r.json().catch(()=>null);if(!i||typeof i!=`object`)throw Error(`HTTP ${r.status}`);if(!i.ok)throw Error(i.error?.message||i.error?.code||`HTTP ${r.status}`);return i.value}async function _(e,t={}){try{let n=await fetch(e,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(t)}),r=await n.json().catch(()=>null);if(!r||typeof r!=`object`)return{ok:!1,error:{code:`invalid-response`,message:`HTTP ${n.status}`}};if(r.ok)return{ok:!0,value:r.value};let i=r.error;return{ok:!1,error:{code:typeof i?.code==`string`?i.code:`request-failed`,message:typeof i?.message==`string`?i.message:`HTTP ${n.status}`}}}catch(e){return{ok:!1,error:{code:`network-error`,message:e instanceof Error?e.message:String(e)}}}}let v={bootstrap(e){return g(`/api/dsh-my-notion/bootstrap`,{},e)},createSpace(e){return g(`/api/dsh-my-notion/spaces/create`,e)},updateSpace(e){return g(`/api/dsh-my-notion/spaces/update`,e)},deleteSpace(e){return g(`/api/dsh-my-notion/spaces/delete`,{id:e})},ensureWorkspaceSpace(e){return g(`/api/dsh-my-notion/spaces/ensure-workspace`,e)},getPage(e,t){return g(`/api/dsh-my-notion/pages/get`,{id:e},t)},createPage(e){return g(`/api/dsh-my-notion/pages/create`,e)},savePage(e){return g(`/api/dsh-my-notion/pages/save`,e)},movePage(e){return g(`/api/dsh-my-notion/pages/move`,e)},trashPage(e){return g(`/api/dsh-my-notion/pages/trash`,{id:e})},restorePage(e){return g(`/api/dsh-my-notion/pages/restore`,{id:e})},purgePage(e){return g(`/api/dsh-my-notion/pages/purge`,{id:e})},listTrash(){return g(`/api/dsh-my-notion/pages/trash-list`,{})},exportMarkdown(e){return g(`/api/dsh-my-notion/pages/markdown`,{id:e})},search(e,t={},n){return g(`/api/dsh-my-notion/search`,{query:e,...t},n)},async uploadImage(e,t){let n=e.type||`image/png`,r=await fetch(`/api/dsh-my-notion/upload`,{method:`POST`,headers:{"content-type":n,"x-filename":encodeURIComponent(t||(e instanceof File?e.name:`image`))},body:e}),i=await r.json().catch(()=>null);if(!i?.ok)throw Error(i?.error?.message||`Upload failed (${r.status})`);return i.value},exportFolder(e){return _(`/api/dsh-my-notion/portability/export`,e)},syncMirror(e){return _(`/api/dsh-my-notion/portability/mirror`,e)},importMarkdown(e){return _(`/api/dsh-my-notion/portability/import`,e)},createBackup(e){return _(`/api/dsh-my-notion/portability/backup`,e)}},y=`📄.📝.✨.💡.🚀.📌.📚.🧠.🗂️.🏠.🛠️.🎯.🔥.🌿.⭐.⚡.🧩.🔬.🎨.📊.💬.🔒.🧭.📦.🌍.🧪.📅.✅.🏆.🎵.☕.🌙`.split(`.`),b=[{id:`gradient:aurora`,label:`Aurora`,style:`linear-gradient(120deg, #4f46e5 0%, #0ea5e9 52%, #14b8a6 100%)`},{id:`gradient:sunset`,label:`Sunset`,style:`linear-gradient(120deg, #fb7185 0%, #f97316 50%, #facc15 100%)`},{id:`gradient:forest`,label:`Forest`,style:`linear-gradient(120deg, #065f46 0%, #10b981 55%, #6ee7b7 100%)`},{id:`gradient:graphite`,label:`Graphite`,style:`linear-gradient(120deg, #0f172a 0%, #334155 55%, #64748b 100%)`},{id:`gradient:lavender`,label:`Lavender`,style:`linear-gradient(120deg, #7c3aed 0%, #c084fc 50%, #f472b6 100%)`},{id:`gradient:sand`,label:`Sand`,style:`linear-gradient(120deg, #e7e5e4 0%, #fcd34d 60%, #fb923c 100%)`},{id:`gradient:ocean`,label:`Ocean`,style:`linear-gradient(120deg, #1d4ed8 0%, #2563eb 45%, #38bdf8 100%)`},{id:`gradient:rose`,label:`Rose`,style:`linear-gradient(120deg, #9f1239 0%, #e11d48 55%, #fda4af 100%)`}];function x(e){if(!e)return null;let t=b.find(t=>t.id===e);return t?t.style:e.startsWith(`/api/dsh-my-notion/asset?id=`)?`center / cover no-repeat url("${e.replace(/"/g,`%22`)}")`:null}let S=[{id:``,label:`Default`,color:`transparent`},{id:`gray`,label:`Gray`,color:`rgba(148, 163, 184, 0.16)`},{id:`blue`,label:`Blue`,color:`rgba(59, 130, 246, 0.14)`},{id:`green`,label:`Green`,color:`rgba(16, 185, 129, 0.14)`},{id:`amber`,label:`Amber`,color:`rgba(245, 158, 11, 0.15)`},{id:`red`,label:`Red`,color:`rgba(239, 68, 68, 0.13)`},{id:`purple`,label:`Purple`,color:`rgba(139, 92, 246, 0.14)`}],C=[{id:`blue`,swatch:`#3b82f6`},{id:`gray`,swatch:`#64748b`},{id:`green`,swatch:`#10b981`},{id:`amber`,swatch:`#f59e0b`},{id:`red`,swatch:`#ef4444`},{id:`purple`,swatch:`#8b5cf6`}],ee=[{id:``,label:`Default`,value:``},{id:`gray`,label:`Gray`,value:`#64748b`},{id:`red`,label:`Red`,value:`#dc2626`},{id:`amber`,label:`Amber`,value:`#d97706`},{id:`green`,label:`Green`,value:`#059669`},{id:`blue`,label:`Blue`,value:`#2563eb`},{id:`purple`,label:`Purple`,value:`#7c3aed`}],w=[{id:``,label:`None`,value:``},{id:`yellow`,label:`Yellow`,value:`rgba(250, 204, 21, 0.35)`},{id:`green`,label:`Green`,value:`rgba(52, 211, 153, 0.3)`},{id:`blue`,label:`Blue`,value:`rgba(96, 165, 250, 0.3)`},{id:`pink`,label:`Pink`,value:`rgba(244, 114, 182, 0.28)`},{id:`purple`,label:`Purple`,value:`rgba(167, 139, 250, 0.3)`}];async function T(e,t={},n){let r=await fetch(e,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(t),signal:n}),i=await r.json().catch(()=>null);if(!i||typeof i!=`object`)throw Error(`HTTP ${r.status}`);if(!i.ok)throw Error(i.error?.message||i.error?.code||`HTTP ${r.status}`);return i.value}function E(e,t){let n={};if(!t||typeof t!=`object`)return n;let r=Object.values(t);if(r.some(Array.isArray)){for(let[e,r]of Object.entries(t))Array.isArray(r)&&(n[e]=r);return n}let i=r.filter(e=>!!e&&typeof e==`object`&&`pageId`in e);for(let t of e)t.type===`relation`&&(n[t.id]=t.relationDatabaseId?i.filter(e=>e.databaseId===t.relationDatabaseId):i);return n}let D={async list(e={},t){let n=await T(`/api/dsh-my-notion/databases/list`,e,t);return Array.isArray(n?.databases)?n.databases:[]},create(e){return T(`/api/dsh-my-notion/databases/create`,e)},async get(e,t){let n=await T(`/api/dsh-my-notion/databases/get`,e,t);return{database:n.database,view:n.view??null,rows:Array.isArray(n.rows)?n.rows:[],totalCount:Number(n.totalCount??0),offset:typeof n.offset==`number`?n.offset:e.offset??0,limit:typeof n.limit==`number`?n.limit:e.limit??200,hasMore:!!n.hasMore,groupCounts:n.groupCounts,relationTargets:E(n.database?.properties??[],n.relationTargets)}},async update(e){return(await T(`/api/dsh-my-notion/databases/update`,e)).database},delete(e){return T(`/api/dsh-my-notion/databases/delete`,{databaseId:e})},async createView(e){return(await T(`/api/dsh-my-notion/databases/views/create`,e)).view},async updateView(e){return(await T(`/api/dsh-my-notion/databases/views/update`,e)).view},deleteView(e){return T(`/api/dsh-my-notion/databases/views/delete`,{viewId:e})},async createRow(e){return(await T(`/api/dsh-my-notion/databases/rows/create`,e)).row},async updateRowProps(e){return(await T(`/api/dsh-my-notion/databases/rows/update-props`,e)).row},async reorderRow(e){return(await T(`/api/dsh-my-notion/databases/rows/reorder`,e)).row}},O=`
/* ---- Option Color Palette (theme-adaptive translucent pills) ------------- */

.mn-db-pill,
.mn-db-swatch,
.mn-db-status-dot {
  --mn-db-tint: #64748b;
}

[data-db-color="default"] { --mn-db-tint: #64748b; }
[data-db-color="gray"]    { --mn-db-tint: #6b7280; }
[data-db-color="brown"]   { --mn-db-tint: #9a6b49; }
[data-db-color="orange"]  { --mn-db-tint: #ea580c; }
[data-db-color="yellow"]  { --mn-db-tint: #ca8a04; }
[data-db-color="green"]   { --mn-db-tint: #16a34a; }
[data-db-color="blue"]    { --mn-db-tint: #2563eb; }
[data-db-color="purple"]  { --mn-db-tint: #7c3aed; }
[data-db-color="pink"]    { --mn-db-tint: #db2777; }
[data-db-color="red"]     { --mn-db-tint: #dc2626; }

/* ---- Root Container ----------------------------------------------------- */

.mn-db-root {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  min-height: 0;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  font-size: 13.5px;
  position: relative;
}

.mn-db-root * {
  box-sizing: border-box;
}

.mn-db-root.fullpage {
  height: 100%;
  padding: 20px 32px 24px;
  background: var(--dsw-alias-bg-base, #ffffff);
}

.mn-db-root.embedded {
  margin: 12px 0;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.09));
  border-radius: 10px;
  background: var(--dsw-alias-bg-base, #ffffff);
  overflow: hidden;
}

.mn-db-root.embedded .mn-db-toolbar {
  padding: 0 12px;
}

.mn-db-root.embedded .mn-db-content {
  max-height: 520px;
}

/* ---- Header (full-page & embedded) ------------------------------------- */

.mn-db-header {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 12px;
  flex-shrink: 0;
}

.mn-db-header-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.mn-db-icon-btn {
  border: none;
  background: transparent;
  padding: 2px 5px;
  border-radius: 6px;
  font-size: 26px;
  line-height: 1.1;
  cursor: pointer;
  flex-shrink: 0;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-icon-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-db-title-input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 28px;
  font-weight: 700;
  line-height: 1.25;
  padding: 2px 0;
  font-family: inherit;
}

.mn-db-title-input::placeholder {
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-db-desc-input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 13.5px;
  padding: 2px 0;
  font-family: inherit;
}

.mn-db-desc-input::placeholder {
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-db-embed-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px 4px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
}

.mn-db-embed-title-group {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.mn-db-embed-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #1f2329);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-db-linked-badge {
  font-size: 10.5px;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  flex-shrink: 0;
}

.mn-db-embed-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

/* ---- Shared Buttons & Inputs ------------------------------------------- */

.mn-db-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  font-family: inherit;
  transition: background 110ms ease, color 110ms ease, border-color 110ms ease;
}

.mn-db-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.mn-db-btn.active {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-btn.primary {
  background: var(--dsw-alias-state-business-primary, #4f46e5);
  color: #ffffff;
  font-weight: 550;
}

.mn-db-btn.primary:hover {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 88%, #000000);
  color: #ffffff;
}

.mn-db-btn.outline {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-btn.outline:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.2));
}

.mn-db-btn.danger {
  color: #dc2626;
}

.mn-db-btn.danger:hover {
  background: color-mix(in srgb, #dc2626 10%, transparent);
  color: #dc2626;
}

.mn-db-btn.sm {
  height: 24px;
  padding: 0 7px;
  font-size: 12px;
}

.mn-db-btn.icon {
  width: 26px;
  padding: 0;
}

.mn-db-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 600;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 16%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-input,
.mn-db-select {
  height: 28px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  outline: none;
  font-family: inherit;
}

.mn-db-input:focus,
.mn-db-select:focus {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

/* ---- Toolbar & View Tabs ----------------------------------------------- */

.mn-db-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 38px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  flex-shrink: 0;
  flex-wrap: wrap;
}

.mn-db-view-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
  overflow-x: auto;
  flex: 1;
}

.mn-db-view-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 36px;
  padding: 0 10px;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  border-radius: 6px 6px 0 0;
  font-family: inherit;
  transition: color 110ms ease, background 110ms ease;
}

.mn-db-view-tab:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-view-tab.active {
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 600;
}

.mn-db-view-tab.active::after {
  content: "";
  position: absolute;
  left: 6px;
  right: 6px;
  bottom: 0;
  height: 2px;
  border-radius: 2px;
  background: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-view-tab-more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 3px;
  opacity: 0;
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-db-view-tab:hover .mn-db-view-tab-more,
.mn-db-view-tab.active .mn-db-view-tab-more {
  opacity: 0.75;
}

.mn-db-view-tab-more:hover {
  opacity: 1 !important;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.08));
}

.mn-db-toolbar-controls {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  padding: 4px 0;
}

.mn-db-search-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.mn-db-search-icon {
  position: absolute;
  left: 8px;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  pointer-events: none;
}

.mn-db-search-input {
  width: 150px;
  height: 28px;
  padding: 0 24px 0 26px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  outline: none;
  font-family: inherit;
  transition: width 150ms ease, border-color 120ms ease, background 120ms ease;
}

.mn-db-search-input:focus {
  width: 210px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-search-clear {
  position: absolute;
  right: 4px;
  width: 18px;
  height: 18px;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  cursor: pointer;
  font-size: 11px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.mn-db-search-clear:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.07));
  color: var(--dsw-alias-label-primary, #1f2329);
}

/* ---- Popovers & Menus --------------------------------------------------- */

.mn-db-popover-anchor {
  position: relative;
  display: inline-flex;
}

.mn-db-popover {
  position: fixed;
  z-index: 9000;
  min-width: 220px;
  max-width: min(460px, calc(100vw - 24px));
  max-height: min(460px, calc(100vh - 32px));
  overflow-y: auto;
  padding: 8px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.18);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  -webkit-app-region: no-drag;
  app-region: no-drag;
  pointer-events: auto;
}

.mn-db-popover-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 4px 8px;
  margin-bottom: 6px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  font-weight: 600;
  font-size: 12.5px;
}

.mn-db-popover-tabs {
  display: flex;
  gap: 2px;
  padding: 2px;
  border-radius: 7px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
  margin-bottom: 8px;
}

.mn-db-popover-tab {
  flex: 1;
  height: 26px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  font-family: inherit;
}

.mn-db-popover-tab.active {
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.mn-db-menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
}

.mn-db-menu-item:hover,
.mn-db-menu-item.active {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-db-menu-item.danger {
  color: #dc2626;
}

.mn-db-menu-sep {
  height: 1px;
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  margin: 5px 0;
}

.mn-db-menu-label {
  padding: 4px 6px 2px;
  font-size: 10.5px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

/* ---- Filter / Sort / Schema Builders ----------------------------------- */

.mn-db-rule-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
  flex-wrap: nowrap;
}

.mn-db-rule-row .mn-db-select,
.mn-db-rule-row .mn-db-input {
  min-width: 0;
  flex: 1;
}

.mn-db-combinator {
  display: inline-flex;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;
}

.mn-db-combinator button {
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 11px;
  font-weight: 600;
  padding: 3px 7px;
  cursor: pointer;
  font-family: inherit;
}

.mn-db-combinator button.active {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-prop-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.mn-db-prop-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 6px;
  border-radius: 6px;
}

.mn-db-prop-row:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
}

.mn-db-prop-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}

.mn-db-prop-type-badge {
  font-size: 10.5px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-tertiary, #8f959e);
  flex-shrink: 0;
}

.mn-db-swatch-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px 0;
}

.mn-db-swatch {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid transparent;
  background: var(--mn-db-tint);
  cursor: pointer;
  padding: 0;
}

.mn-db-swatch.selected {
  border-color: var(--dsw-alias-label-primary, #1f2329);
  transform: scale(1.1);
}

.mn-db-option-edit-row {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 5px;
}

.mn-db-option-dot-btn {
  width: 22px;
  height: 22px;
  border-radius: 5px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-base, #ffffff);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  padding: 0;
}

.mn-db-option-dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--mn-db-tint);
}

/* ---- Content Area ------------------------------------------------------- */

.mn-db-content {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  position: relative;
}

.mn-db-status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 10px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  flex-shrink: 0;
  background: var(--dsw-alias-bg-base, #ffffff);
}

.mn-db-error-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px;
  background: color-mix(in srgb, #dc2626 10%, transparent);
  color: #dc2626;
  font-size: 12.5px;
  border-bottom: 1px solid color-mix(in srgb, #dc2626 20%, transparent);
  flex-shrink: 0;
}

.mn-db-loading,
.mn-db-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 36px 20px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 13px;
  text-align: center;
}

/* ---- Property Pills & Cells -------------------------------------------- */

.mn-db-cell {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  min-width: 0;
  padding: 0 8px;
  cursor: pointer;
  gap: 4px;
  overflow: hidden;
}

.mn-db-cell.compact {
  padding: 0;
  height: auto;
  min-height: 20px;
  flex-wrap: wrap;
}

.mn-db-cell.readonly {
  cursor: default;
}

.mn-db-cell-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
}

.mn-db-cell-text.muted {
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-db-cell-text.num {
  font-variant-numeric: tabular-nums;
  margin-left: auto;
}

.mn-db-cell-text.title {
  font-weight: 500;
  flex: 1;
}

.mn-db-cell-input {
  width: 100%;
  height: 100%;
  min-height: 24px;
  border: none;
  outline: 2px solid var(--dsw-alias-state-business-primary, #4f46e5);
  outline-offset: -2px;
  border-radius: 3px;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  padding: 0 6px;
  font-family: inherit;
}

.mn-db-cell-input.num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.mn-db-cell-open-btn {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 22px;
  padding: 0 7px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  border-radius: 5px;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  cursor: pointer;
  flex-shrink: 0;
  opacity: 0;
  transition: opacity 100ms ease, background 100ms ease, color 100ms ease;
}

.mn-db-table-row:hover .mn-db-cell-open-btn,
.mn-db-list-row:hover .mn-db-cell-open-btn,
.mn-db-cell:hover .mn-db-cell-open-btn,
.mn-db-cell-open-btn:focus {
  opacity: 1;
}

.mn-db-cell-open-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.07));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  height: 21px;
  padding: 0 7px;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  background: color-mix(in srgb, var(--mn-db-tint) 16%, transparent);
  color: color-mix(in srgb, var(--mn-db-tint) 78%, var(--dsw-alias-label-primary, #1f2329));
  flex-shrink: 0;
}

.mn-db-pill.status {
  border-radius: 999px;
}

.mn-db-pill.ai {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 9%, transparent);
  color: var(--dsw-alias-label-tertiary, #8f959e);
  border: 1px dashed var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
  font-size: 11px;
}

.mn-db-pill.relation {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-primary, #1f2329);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-db-pill-group {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  overflow: hidden;
}

.mn-db-cell.compact .mn-db-pill-group {
  flex-wrap: wrap;
}

.mn-db-status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--mn-db-tint);
  flex-shrink: 0;
}

.mn-db-checkbox {
  width: 15px;
  height: 15px;
  accent-color: var(--dsw-alias-state-business-primary, #4f46e5);
  cursor: pointer;
  margin: 0;
}

.mn-db-url-wrap {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  width: 100%;
}

.mn-db-url-link {
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  text-decoration: underline;
  text-underline-offset: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12.5px;
  min-width: 0;
}

.mn-db-url-ext {
  font-size: 11px;
  opacity: 0.7;
  text-decoration: none;
  flex-shrink: 0;
}

/* ---- Table View (Windowed Virtualization) ------------------------------- */

.mn-db-table-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  position: relative;
  width: 100%;
}

.mn-db-table-inner {
  min-width: 100%;
  width: max-content;
  display: flex;
  flex-direction: column;
}

.mn-db-table-head {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: stretch;
  height: 34px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
}

.mn-db-th {
  position: relative;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 0 8px;
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  font-size: 12px;
  font-weight: 550;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  user-select: none;
  flex-shrink: 0;
  overflow: hidden;
}

.mn-db-th:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-th-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-db-th-sort {
  font-size: 10px;
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  flex-shrink: 0;
}

.mn-db-col-resizer {
  position: absolute;
  top: 0;
  right: -3px;
  bottom: 0;
  width: 6px;
  cursor: col-resize;
  z-index: 5;
}

.mn-db-col-resizer:hover,
.mn-db-col-resizer.dragging {
  background: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-table-row {
  display: flex;
  align-items: stretch;
  height: 36px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  background: var(--dsw-alias-bg-base, #ffffff);
}

.mn-db-table-row:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
}

.mn-db-td {
  display: flex;
  align-items: center;
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  flex-shrink: 0;
  min-width: 0;
  overflow: hidden;
}

.mn-db-table-new-row {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 12px;
  border: none;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 13px;
  cursor: pointer;
  width: 100%;
  text-align: left;
  font-family: inherit;
}

.mn-db-table-new-row:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  color: var(--dsw-alias-label-primary, #1f2329);
}

/* ---- Column Summary / Aggregation Footer -------------------------------- */

.mn-db-table-footer {
  position: sticky;
  bottom: 0;
  z-index: 8;
  display: flex;
  align-items: stretch;
  height: 34px;
  flex-shrink: 0;
  background: var(--dsw-alias-bg-layer-1, #f7f8fa);
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  backdrop-filter: blur(4px);
}

.mn-db-agg-cell {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  padding: 0 7px;
  flex-shrink: 0;
  overflow: hidden;
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
}

.mn-db-agg-select {
  max-width: 94px;
  min-width: 0;
  height: 22px;
  padding: 0 4px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  border-radius: 5px;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-secondary, #646a73);
  font-family: inherit;
  font-size: 11px;
  cursor: pointer;
}

.mn-db-agg-select:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.2));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-agg-select:focus-visible {
  outline: 1.5px solid var(--dsw-alias-state-business-primary, #4f46e5);
  outline-offset: 1px;
}

.mn-db-agg-value {
  margin-left: auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}

/* ---- Calendar View ------------------------------------------------------ */

.mn-cal-root {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding: 4px 2px 8px;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-cal-header {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding: 6px 2px;
}

.mn-cal-nav {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.mn-cal-nav button,
.mn-cal-date-property {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  border-radius: 7px;
  padding: 5px 9px;
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
}

.mn-cal-nav button:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-cal-title {
  font-weight: 650;
  font-size: 15px;
  min-width: 150px;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-cal-date-property {
  margin-left: auto;
  max-width: 220px;
}

.mn-cal-weekdays,
.mn-cal-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
}

.mn-cal-weekdays {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  border-bottom: 0;
  border-radius: 9px 9px 0 0;
  overflow: hidden;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
}

.mn-cal-weekday {
  padding: 7px 8px;
  font-size: 11px;
  font-weight: 650;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.mn-cal-grid {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  border-radius: 0 0 9px 9px;
  overflow: hidden;
  background: var(--dsw-alias-bg-base, #ffffff);
}

.mn-cal-cell {
  min-height: 108px;
  padding: 6px;
  min-width: 0;
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.07));
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.07));
  background: transparent;
  transition: background 0.12s ease, box-shadow 0.12s ease;
}

.mn-cal-cell:nth-child(7n) {
  border-right: 0;
}

.mn-cal-cell:nth-last-child(-n + 7) {
  border-bottom: 0;
}

.mn-cal-cell-outside {
  opacity: 0.4;
}

.mn-cal-cell-today {
  box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 45%, transparent);
}

.mn-cal-cell-dragover {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 8%, transparent);
  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 34%, transparent);
}

.mn-cal-cell-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  margin-bottom: 4px;
}

.mn-cal-day-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 4px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-cal-cell-today .mn-cal-day-num {
  background: var(--dsw-alias-state-business-primary, #4f46e5);
  color: #ffffff;
}

.mn-cal-add-btn {
  width: 22px;
  height: 22px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  opacity: 0;
  font-size: 16px;
  line-height: 1;
}

.mn-cal-cell:hover .mn-cal-add-btn,
.mn-cal-add-btn:focus-visible {
  opacity: 0.72;
}

.mn-cal-add-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.08));
  color: var(--dsw-alias-label-primary, #1f2329);
  opacity: 1;
}

.mn-cal-events {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.mn-cal-chip {
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  min-width: 0;
  border: 0;
  border-radius: 5px;
  padding: 3px 6px;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 7%, transparent);
  color: var(--dsw-alias-label-primary, #1f2329);
  text-align: left;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}

.mn-cal-chip:hover {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 14%, transparent);
}

.mn-cal-chip:active {
  cursor: grabbing;
}

.mn-cal-chip-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-cal-empty {
  padding: 24px;
  border: 1px dashed var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.2));
  border-radius: 9px;
  text-align: center;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

@media (max-width: 720px) {
  .mn-cal-cell {
    min-height: 84px;
    padding: 4px;
  }

  .mn-cal-title {
    min-width: 0;
  }
}

/* ---- Board View (Kanban) ----------------------------------------------- */

.mn-db-board-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 12px;
}

.mn-db-board {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-height: 100%;
}

.mn-db-board-col {
  width: 268px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
  border: 1px solid transparent;
  transition: border-color 120ms ease, background 120ms ease;
}

.mn-db-board-col.drag-over {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 5%, var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025)));
}

.mn-db-board-col-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 2px 2px 4px;
}

.mn-db-board-col-title {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.mn-db-board-count {
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-variant-numeric: tabular-nums;
}

.mn-db-board-cards {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-height: 24px;
}

.mn-db-board-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 10px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
  cursor: pointer;
  transition: border-color 110ms ease, box-shadow 110ms ease, opacity 110ms ease;
}

.mn-db-board-card:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.07);
}

.mn-db-board-card.dragging {
  opacity: 0.45;
}

.mn-db-board-card.drop-before::before,
.mn-db-board-card.drop-after::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  border-radius: 2px;
  background: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-board-card.drop-before::before { top: -4px; }
.mn-db-board-card.drop-after::after { bottom: -4px; }

.mn-db-card-title {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 550;
  line-height: 1.35;
  color: var(--dsw-alias-label-primary, #1f2329);
  word-break: break-word;
}

.mn-db-card-props {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mn-db-card-prop-item {
  display: flex;
  align-items: center;
  min-width: 0;
  font-size: 12px;
}

.mn-db-board-new-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  width: 100%;
  padding: 6px 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 12.5px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
}

.mn-db-board-new-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

/* ---- Gallery View ------------------------------------------------------- */

.mn-db-gallery-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 14px;
}

.mn-db-gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(236px, 1fr));
  gap: 14px;
}

.mn-db-gallery-card {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.09));
  background: var(--dsw-alias-bg-base, #ffffff);
  overflow: hidden;
  cursor: pointer;
  transition: border-color 120ms ease, box-shadow 120ms ease, transform 120ms ease;
}

.mn-db-gallery-card:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.18));
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  transform: translateY(-1px);
}

.mn-db-gallery-cover {
  width: 100%;
  height: 128px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
  background-size: cover;
  background-position: center;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 28px;
  overflow: hidden;
}

.mn-db-gallery-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.mn-db-gallery-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px 12px;
}

.mn-db-gallery-new {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 140px;
  border-radius: 10px;
  border: 1.5px dashed var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  font-family: inherit;
  transition: border-color 120ms ease, color 120ms ease, background 120ms ease;
}

.mn-db-gallery-new:hover {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 5%, transparent);
}

/* ---- List View ---------------------------------------------------------- */

.mn-db-list-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 8px 4px;
}

.mn-db-list-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 36px;
  padding: 4px 10px;
  border-radius: 7px;
  cursor: pointer;
  transition: background 100ms ease;
}

.mn-db-list-row:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
}

.mn-db-list-left {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}

.mn-db-list-title {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary, #1f2329);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-db-list-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  max-width: 55%;
  overflow: hidden;
}

/* ---- Side Peek Drawer --------------------------------------------------- */

.mn-db-peek-backdrop {
  position: fixed;
  inset: 0;
  z-index: 8600;
  background: rgba(0, 0, 0, 0.16);
}

.mn-db-peek-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 8610;
  display: flex;
  flex-direction: column;
  background: var(--dsw-alias-bg-base, #ffffff);
  border-left: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: -12px 0 36px rgba(0, 0, 0, 0.16);
  color: var(--dsw-alias-label-primary, #1f2329);
  max-width: 100vw;
}

.mn-db-peek-resizer {
  position: absolute;
  top: 0;
  left: -3px;
  bottom: 0;
  width: 6px;
  cursor: col-resize;
  z-index: 20;
}

.mn-db-peek-resizer:hover,
.mn-db-peek-resizer.dragging {
  background: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-peek-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 44px;
  padding: 0 12px 0 16px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  flex-shrink: 0;
}

.mn-db-peek-head-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.mn-db-peek-head-title {
  font-size: 13px;
  font-weight: 550;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-db-peek-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.mn-db-peek-props {
  padding: 16px 24px 12px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mn-db-peek-prop-row {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  min-height: 32px;
}

.mn-db-peek-prop-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  color: var(--dsw-alias-label-secondary, #646a73);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-db-peek-prop-value {
  min-width: 0;
  min-height: 30px;
  border-radius: 6px;
  display: flex;
  align-items: center;
}

.mn-db-peek-prop-value:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
}

.mn-db-peek-editor {
  flex: 1;
  min-height: 260px;
  padding: 8px 0 32px;
}

/* ---- Embedded Block Picker --------------------------------------------- */

.mn-db-embed-picker {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  border-radius: 10px;
  padding: 12px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  margin: 10px 0;
}

.mn-db-embed-picker-title {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 8px;
}

.mn-db-embed-picker-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}

.mn-db-embed-node {
  margin: 10px 0;
}

.mn-db-embed-node.selected .mn-db-root.embedded {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  box-shadow: 0 0 0 1px var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-load-more-wrap {
  display: flex;
  justify-content: center;
  padding: 12px 0 4px;
}

.mn-modal-backdrop .mn-db-embed-picker {
  background: var(--dsw-alias-bg-base, #ffffff);
  box-shadow: 0 22px 56px rgba(0, 0, 0, 0.25);
  margin: 0;
  padding: 16px;
}

.mn-main.mn-embedded-peek {
  height: auto;
  overflow: visible;
}

.mn-main.mn-embedded-peek .mn-scroll-area {
  overflow: visible;
}

.mn-main.mn-embedded-peek .mn-page-container {
  padding: 18px 28px 36px;
  max-width: 100%;
}
`,k=`dsh-my-notion-database`;function te(){if(typeof document>`u`)return;let e=document.querySelector(`style[data-plugin="${k}"]`);if(e){e.textContent!==`
/* ---- Option Color Palette (theme-adaptive translucent pills) ------------- */

.mn-db-pill,
.mn-db-swatch,
.mn-db-status-dot {
  --mn-db-tint: #64748b;
}

[data-db-color="default"] { --mn-db-tint: #64748b; }
[data-db-color="gray"]    { --mn-db-tint: #6b7280; }
[data-db-color="brown"]   { --mn-db-tint: #9a6b49; }
[data-db-color="orange"]  { --mn-db-tint: #ea580c; }
[data-db-color="yellow"]  { --mn-db-tint: #ca8a04; }
[data-db-color="green"]   { --mn-db-tint: #16a34a; }
[data-db-color="blue"]    { --mn-db-tint: #2563eb; }
[data-db-color="purple"]  { --mn-db-tint: #7c3aed; }
[data-db-color="pink"]    { --mn-db-tint: #db2777; }
[data-db-color="red"]     { --mn-db-tint: #dc2626; }

/* ---- Root Container ----------------------------------------------------- */

.mn-db-root {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  min-height: 0;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  font-size: 13.5px;
  position: relative;
}

.mn-db-root * {
  box-sizing: border-box;
}

.mn-db-root.fullpage {
  height: 100%;
  padding: 20px 32px 24px;
  background: var(--dsw-alias-bg-base, #ffffff);
}

.mn-db-root.embedded {
  margin: 12px 0;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.09));
  border-radius: 10px;
  background: var(--dsw-alias-bg-base, #ffffff);
  overflow: hidden;
}

.mn-db-root.embedded .mn-db-toolbar {
  padding: 0 12px;
}

.mn-db-root.embedded .mn-db-content {
  max-height: 520px;
}

/* ---- Header (full-page & embedded) ------------------------------------- */

.mn-db-header {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 12px;
  flex-shrink: 0;
}

.mn-db-header-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.mn-db-icon-btn {
  border: none;
  background: transparent;
  padding: 2px 5px;
  border-radius: 6px;
  font-size: 26px;
  line-height: 1.1;
  cursor: pointer;
  flex-shrink: 0;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-icon-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-db-title-input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 28px;
  font-weight: 700;
  line-height: 1.25;
  padding: 2px 0;
  font-family: inherit;
}

.mn-db-title-input::placeholder {
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-db-desc-input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 13.5px;
  padding: 2px 0;
  font-family: inherit;
}

.mn-db-desc-input::placeholder {
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-db-embed-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px 4px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
}

.mn-db-embed-title-group {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.mn-db-embed-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #1f2329);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-db-linked-badge {
  font-size: 10.5px;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  flex-shrink: 0;
}

.mn-db-embed-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

/* ---- Shared Buttons & Inputs ------------------------------------------- */

.mn-db-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  font-family: inherit;
  transition: background 110ms ease, color 110ms ease, border-color 110ms ease;
}

.mn-db-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.mn-db-btn.active {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-btn.primary {
  background: var(--dsw-alias-state-business-primary, #4f46e5);
  color: #ffffff;
  font-weight: 550;
}

.mn-db-btn.primary:hover {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 88%, #000000);
  color: #ffffff;
}

.mn-db-btn.outline {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-btn.outline:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.2));
}

.mn-db-btn.danger {
  color: #dc2626;
}

.mn-db-btn.danger:hover {
  background: color-mix(in srgb, #dc2626 10%, transparent);
  color: #dc2626;
}

.mn-db-btn.sm {
  height: 24px;
  padding: 0 7px;
  font-size: 12px;
}

.mn-db-btn.icon {
  width: 26px;
  padding: 0;
}

.mn-db-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 600;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 16%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-input,
.mn-db-select {
  height: 28px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  outline: none;
  font-family: inherit;
}

.mn-db-input:focus,
.mn-db-select:focus {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

/* ---- Toolbar & View Tabs ----------------------------------------------- */

.mn-db-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 38px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  flex-shrink: 0;
  flex-wrap: wrap;
}

.mn-db-view-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
  overflow-x: auto;
  flex: 1;
}

.mn-db-view-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 36px;
  padding: 0 10px;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  border-radius: 6px 6px 0 0;
  font-family: inherit;
  transition: color 110ms ease, background 110ms ease;
}

.mn-db-view-tab:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-view-tab.active {
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 600;
}

.mn-db-view-tab.active::after {
  content: "";
  position: absolute;
  left: 6px;
  right: 6px;
  bottom: 0;
  height: 2px;
  border-radius: 2px;
  background: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-view-tab-more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 3px;
  opacity: 0;
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-db-view-tab:hover .mn-db-view-tab-more,
.mn-db-view-tab.active .mn-db-view-tab-more {
  opacity: 0.75;
}

.mn-db-view-tab-more:hover {
  opacity: 1 !important;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.08));
}

.mn-db-toolbar-controls {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  padding: 4px 0;
}

.mn-db-search-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.mn-db-search-icon {
  position: absolute;
  left: 8px;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  pointer-events: none;
}

.mn-db-search-input {
  width: 150px;
  height: 28px;
  padding: 0 24px 0 26px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  outline: none;
  font-family: inherit;
  transition: width 150ms ease, border-color 120ms ease, background 120ms ease;
}

.mn-db-search-input:focus {
  width: 210px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-search-clear {
  position: absolute;
  right: 4px;
  width: 18px;
  height: 18px;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  cursor: pointer;
  font-size: 11px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.mn-db-search-clear:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.07));
  color: var(--dsw-alias-label-primary, #1f2329);
}

/* ---- Popovers & Menus --------------------------------------------------- */

.mn-db-popover-anchor {
  position: relative;
  display: inline-flex;
}

.mn-db-popover {
  position: fixed;
  z-index: 9000;
  min-width: 220px;
  max-width: min(460px, calc(100vw - 24px));
  max-height: min(460px, calc(100vh - 32px));
  overflow-y: auto;
  padding: 8px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.18);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  -webkit-app-region: no-drag;
  app-region: no-drag;
  pointer-events: auto;
}

.mn-db-popover-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 4px 8px;
  margin-bottom: 6px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  font-weight: 600;
  font-size: 12.5px;
}

.mn-db-popover-tabs {
  display: flex;
  gap: 2px;
  padding: 2px;
  border-radius: 7px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
  margin-bottom: 8px;
}

.mn-db-popover-tab {
  flex: 1;
  height: 26px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  font-family: inherit;
}

.mn-db-popover-tab.active {
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.mn-db-menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
}

.mn-db-menu-item:hover,
.mn-db-menu-item.active {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-db-menu-item.danger {
  color: #dc2626;
}

.mn-db-menu-sep {
  height: 1px;
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  margin: 5px 0;
}

.mn-db-menu-label {
  padding: 4px 6px 2px;
  font-size: 10.5px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

/* ---- Filter / Sort / Schema Builders ----------------------------------- */

.mn-db-rule-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
  flex-wrap: nowrap;
}

.mn-db-rule-row .mn-db-select,
.mn-db-rule-row .mn-db-input {
  min-width: 0;
  flex: 1;
}

.mn-db-combinator {
  display: inline-flex;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;
}

.mn-db-combinator button {
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 11px;
  font-weight: 600;
  padding: 3px 7px;
  cursor: pointer;
  font-family: inherit;
}

.mn-db-combinator button.active {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-prop-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.mn-db-prop-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 6px;
  border-radius: 6px;
}

.mn-db-prop-row:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
}

.mn-db-prop-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}

.mn-db-prop-type-badge {
  font-size: 10.5px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-tertiary, #8f959e);
  flex-shrink: 0;
}

.mn-db-swatch-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px 0;
}

.mn-db-swatch {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid transparent;
  background: var(--mn-db-tint);
  cursor: pointer;
  padding: 0;
}

.mn-db-swatch.selected {
  border-color: var(--dsw-alias-label-primary, #1f2329);
  transform: scale(1.1);
}

.mn-db-option-edit-row {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 5px;
}

.mn-db-option-dot-btn {
  width: 22px;
  height: 22px;
  border-radius: 5px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-base, #ffffff);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  padding: 0;
}

.mn-db-option-dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--mn-db-tint);
}

/* ---- Content Area ------------------------------------------------------- */

.mn-db-content {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  position: relative;
}

.mn-db-status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 10px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  flex-shrink: 0;
  background: var(--dsw-alias-bg-base, #ffffff);
}

.mn-db-error-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px;
  background: color-mix(in srgb, #dc2626 10%, transparent);
  color: #dc2626;
  font-size: 12.5px;
  border-bottom: 1px solid color-mix(in srgb, #dc2626 20%, transparent);
  flex-shrink: 0;
}

.mn-db-loading,
.mn-db-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 36px 20px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 13px;
  text-align: center;
}

/* ---- Property Pills & Cells -------------------------------------------- */

.mn-db-cell {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  min-width: 0;
  padding: 0 8px;
  cursor: pointer;
  gap: 4px;
  overflow: hidden;
}

.mn-db-cell.compact {
  padding: 0;
  height: auto;
  min-height: 20px;
  flex-wrap: wrap;
}

.mn-db-cell.readonly {
  cursor: default;
}

.mn-db-cell-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
}

.mn-db-cell-text.muted {
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-db-cell-text.num {
  font-variant-numeric: tabular-nums;
  margin-left: auto;
}

.mn-db-cell-text.title {
  font-weight: 500;
  flex: 1;
}

.mn-db-cell-input {
  width: 100%;
  height: 100%;
  min-height: 24px;
  border: none;
  outline: 2px solid var(--dsw-alias-state-business-primary, #4f46e5);
  outline-offset: -2px;
  border-radius: 3px;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  padding: 0 6px;
  font-family: inherit;
}

.mn-db-cell-input.num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.mn-db-cell-open-btn {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 22px;
  padding: 0 7px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  border-radius: 5px;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  cursor: pointer;
  flex-shrink: 0;
  opacity: 0;
  transition: opacity 100ms ease, background 100ms ease, color 100ms ease;
}

.mn-db-table-row:hover .mn-db-cell-open-btn,
.mn-db-list-row:hover .mn-db-cell-open-btn,
.mn-db-cell:hover .mn-db-cell-open-btn,
.mn-db-cell-open-btn:focus {
  opacity: 1;
}

.mn-db-cell-open-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.07));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  height: 21px;
  padding: 0 7px;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  background: color-mix(in srgb, var(--mn-db-tint) 16%, transparent);
  color: color-mix(in srgb, var(--mn-db-tint) 78%, var(--dsw-alias-label-primary, #1f2329));
  flex-shrink: 0;
}

.mn-db-pill.status {
  border-radius: 999px;
}

.mn-db-pill.ai {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 9%, transparent);
  color: var(--dsw-alias-label-tertiary, #8f959e);
  border: 1px dashed var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
  font-size: 11px;
}

.mn-db-pill.relation {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-primary, #1f2329);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-db-pill-group {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  overflow: hidden;
}

.mn-db-cell.compact .mn-db-pill-group {
  flex-wrap: wrap;
}

.mn-db-status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--mn-db-tint);
  flex-shrink: 0;
}

.mn-db-checkbox {
  width: 15px;
  height: 15px;
  accent-color: var(--dsw-alias-state-business-primary, #4f46e5);
  cursor: pointer;
  margin: 0;
}

.mn-db-url-wrap {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  width: 100%;
}

.mn-db-url-link {
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  text-decoration: underline;
  text-underline-offset: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12.5px;
  min-width: 0;
}

.mn-db-url-ext {
  font-size: 11px;
  opacity: 0.7;
  text-decoration: none;
  flex-shrink: 0;
}

/* ---- Table View (Windowed Virtualization) ------------------------------- */

.mn-db-table-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  position: relative;
  width: 100%;
}

.mn-db-table-inner {
  min-width: 100%;
  width: max-content;
  display: flex;
  flex-direction: column;
}

.mn-db-table-head {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: stretch;
  height: 34px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
}

.mn-db-th {
  position: relative;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 0 8px;
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  font-size: 12px;
  font-weight: 550;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  user-select: none;
  flex-shrink: 0;
  overflow: hidden;
}

.mn-db-th:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-th-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-db-th-sort {
  font-size: 10px;
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  flex-shrink: 0;
}

.mn-db-col-resizer {
  position: absolute;
  top: 0;
  right: -3px;
  bottom: 0;
  width: 6px;
  cursor: col-resize;
  z-index: 5;
}

.mn-db-col-resizer:hover,
.mn-db-col-resizer.dragging {
  background: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-table-row {
  display: flex;
  align-items: stretch;
  height: 36px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  background: var(--dsw-alias-bg-base, #ffffff);
}

.mn-db-table-row:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
}

.mn-db-td {
  display: flex;
  align-items: center;
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  flex-shrink: 0;
  min-width: 0;
  overflow: hidden;
}

.mn-db-table-new-row {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 12px;
  border: none;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 13px;
  cursor: pointer;
  width: 100%;
  text-align: left;
  font-family: inherit;
}

.mn-db-table-new-row:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  color: var(--dsw-alias-label-primary, #1f2329);
}

/* ---- Column Summary / Aggregation Footer -------------------------------- */

.mn-db-table-footer {
  position: sticky;
  bottom: 0;
  z-index: 8;
  display: flex;
  align-items: stretch;
  height: 34px;
  flex-shrink: 0;
  background: var(--dsw-alias-bg-layer-1, #f7f8fa);
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  backdrop-filter: blur(4px);
}

.mn-db-agg-cell {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  padding: 0 7px;
  flex-shrink: 0;
  overflow: hidden;
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
}

.mn-db-agg-select {
  max-width: 94px;
  min-width: 0;
  height: 22px;
  padding: 0 4px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  border-radius: 5px;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-secondary, #646a73);
  font-family: inherit;
  font-size: 11px;
  cursor: pointer;
}

.mn-db-agg-select:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.2));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-agg-select:focus-visible {
  outline: 1.5px solid var(--dsw-alias-state-business-primary, #4f46e5);
  outline-offset: 1px;
}

.mn-db-agg-value {
  margin-left: auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}

/* ---- Calendar View ------------------------------------------------------ */

.mn-cal-root {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding: 4px 2px 8px;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-cal-header {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding: 6px 2px;
}

.mn-cal-nav {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.mn-cal-nav button,
.mn-cal-date-property {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  border-radius: 7px;
  padding: 5px 9px;
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
}

.mn-cal-nav button:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-cal-title {
  font-weight: 650;
  font-size: 15px;
  min-width: 150px;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-cal-date-property {
  margin-left: auto;
  max-width: 220px;
}

.mn-cal-weekdays,
.mn-cal-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
}

.mn-cal-weekdays {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  border-bottom: 0;
  border-radius: 9px 9px 0 0;
  overflow: hidden;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
}

.mn-cal-weekday {
  padding: 7px 8px;
  font-size: 11px;
  font-weight: 650;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.mn-cal-grid {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  border-radius: 0 0 9px 9px;
  overflow: hidden;
  background: var(--dsw-alias-bg-base, #ffffff);
}

.mn-cal-cell {
  min-height: 108px;
  padding: 6px;
  min-width: 0;
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.07));
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.07));
  background: transparent;
  transition: background 0.12s ease, box-shadow 0.12s ease;
}

.mn-cal-cell:nth-child(7n) {
  border-right: 0;
}

.mn-cal-cell:nth-last-child(-n + 7) {
  border-bottom: 0;
}

.mn-cal-cell-outside {
  opacity: 0.4;
}

.mn-cal-cell-today {
  box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 45%, transparent);
}

.mn-cal-cell-dragover {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 8%, transparent);
  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 34%, transparent);
}

.mn-cal-cell-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  margin-bottom: 4px;
}

.mn-cal-day-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 4px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-cal-cell-today .mn-cal-day-num {
  background: var(--dsw-alias-state-business-primary, #4f46e5);
  color: #ffffff;
}

.mn-cal-add-btn {
  width: 22px;
  height: 22px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  opacity: 0;
  font-size: 16px;
  line-height: 1;
}

.mn-cal-cell:hover .mn-cal-add-btn,
.mn-cal-add-btn:focus-visible {
  opacity: 0.72;
}

.mn-cal-add-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.08));
  color: var(--dsw-alias-label-primary, #1f2329);
  opacity: 1;
}

.mn-cal-events {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.mn-cal-chip {
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  min-width: 0;
  border: 0;
  border-radius: 5px;
  padding: 3px 6px;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 7%, transparent);
  color: var(--dsw-alias-label-primary, #1f2329);
  text-align: left;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}

.mn-cal-chip:hover {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 14%, transparent);
}

.mn-cal-chip:active {
  cursor: grabbing;
}

.mn-cal-chip-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-cal-empty {
  padding: 24px;
  border: 1px dashed var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.2));
  border-radius: 9px;
  text-align: center;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

@media (max-width: 720px) {
  .mn-cal-cell {
    min-height: 84px;
    padding: 4px;
  }

  .mn-cal-title {
    min-width: 0;
  }
}

/* ---- Board View (Kanban) ----------------------------------------------- */

.mn-db-board-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 12px;
}

.mn-db-board {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-height: 100%;
}

.mn-db-board-col {
  width: 268px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
  border: 1px solid transparent;
  transition: border-color 120ms ease, background 120ms ease;
}

.mn-db-board-col.drag-over {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 5%, var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025)));
}

.mn-db-board-col-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 2px 2px 4px;
}

.mn-db-board-col-title {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.mn-db-board-count {
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-variant-numeric: tabular-nums;
}

.mn-db-board-cards {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-height: 24px;
}

.mn-db-board-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 10px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
  cursor: pointer;
  transition: border-color 110ms ease, box-shadow 110ms ease, opacity 110ms ease;
}

.mn-db-board-card:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.07);
}

.mn-db-board-card.dragging {
  opacity: 0.45;
}

.mn-db-board-card.drop-before::before,
.mn-db-board-card.drop-after::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  border-radius: 2px;
  background: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-board-card.drop-before::before { top: -4px; }
.mn-db-board-card.drop-after::after { bottom: -4px; }

.mn-db-card-title {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 550;
  line-height: 1.35;
  color: var(--dsw-alias-label-primary, #1f2329);
  word-break: break-word;
}

.mn-db-card-props {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mn-db-card-prop-item {
  display: flex;
  align-items: center;
  min-width: 0;
  font-size: 12px;
}

.mn-db-board-new-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  width: 100%;
  padding: 6px 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 12.5px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
}

.mn-db-board-new-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

/* ---- Gallery View ------------------------------------------------------- */

.mn-db-gallery-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 14px;
}

.mn-db-gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(236px, 1fr));
  gap: 14px;
}

.mn-db-gallery-card {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.09));
  background: var(--dsw-alias-bg-base, #ffffff);
  overflow: hidden;
  cursor: pointer;
  transition: border-color 120ms ease, box-shadow 120ms ease, transform 120ms ease;
}

.mn-db-gallery-card:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.18));
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  transform: translateY(-1px);
}

.mn-db-gallery-cover {
  width: 100%;
  height: 128px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
  background-size: cover;
  background-position: center;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 28px;
  overflow: hidden;
}

.mn-db-gallery-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.mn-db-gallery-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px 12px;
}

.mn-db-gallery-new {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 140px;
  border-radius: 10px;
  border: 1.5px dashed var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  font-family: inherit;
  transition: border-color 120ms ease, color 120ms ease, background 120ms ease;
}

.mn-db-gallery-new:hover {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 5%, transparent);
}

/* ---- List View ---------------------------------------------------------- */

.mn-db-list-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 8px 4px;
}

.mn-db-list-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 36px;
  padding: 4px 10px;
  border-radius: 7px;
  cursor: pointer;
  transition: background 100ms ease;
}

.mn-db-list-row:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
}

.mn-db-list-left {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}

.mn-db-list-title {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary, #1f2329);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-db-list-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  max-width: 55%;
  overflow: hidden;
}

/* ---- Side Peek Drawer --------------------------------------------------- */

.mn-db-peek-backdrop {
  position: fixed;
  inset: 0;
  z-index: 8600;
  background: rgba(0, 0, 0, 0.16);
}

.mn-db-peek-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 8610;
  display: flex;
  flex-direction: column;
  background: var(--dsw-alias-bg-base, #ffffff);
  border-left: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: -12px 0 36px rgba(0, 0, 0, 0.16);
  color: var(--dsw-alias-label-primary, #1f2329);
  max-width: 100vw;
}

.mn-db-peek-resizer {
  position: absolute;
  top: 0;
  left: -3px;
  bottom: 0;
  width: 6px;
  cursor: col-resize;
  z-index: 20;
}

.mn-db-peek-resizer:hover,
.mn-db-peek-resizer.dragging {
  background: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-peek-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 44px;
  padding: 0 12px 0 16px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  flex-shrink: 0;
}

.mn-db-peek-head-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.mn-db-peek-head-title {
  font-size: 13px;
  font-weight: 550;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-db-peek-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.mn-db-peek-props {
  padding: 16px 24px 12px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mn-db-peek-prop-row {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  min-height: 32px;
}

.mn-db-peek-prop-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  color: var(--dsw-alias-label-secondary, #646a73);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-db-peek-prop-value {
  min-width: 0;
  min-height: 30px;
  border-radius: 6px;
  display: flex;
  align-items: center;
}

.mn-db-peek-prop-value:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
}

.mn-db-peek-editor {
  flex: 1;
  min-height: 260px;
  padding: 8px 0 32px;
}

/* ---- Embedded Block Picker --------------------------------------------- */

.mn-db-embed-picker {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  border-radius: 10px;
  padding: 12px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  margin: 10px 0;
}

.mn-db-embed-picker-title {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 8px;
}

.mn-db-embed-picker-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}

.mn-db-embed-node {
  margin: 10px 0;
}

.mn-db-embed-node.selected .mn-db-root.embedded {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  box-shadow: 0 0 0 1px var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-load-more-wrap {
  display: flex;
  justify-content: center;
  padding: 12px 0 4px;
}

.mn-modal-backdrop .mn-db-embed-picker {
  background: var(--dsw-alias-bg-base, #ffffff);
  box-shadow: 0 22px 56px rgba(0, 0, 0, 0.25);
  margin: 0;
  padding: 16px;
}

.mn-main.mn-embedded-peek {
  height: auto;
  overflow: visible;
}

.mn-main.mn-embedded-peek .mn-scroll-area {
  overflow: visible;
}

.mn-main.mn-embedded-peek .mn-page-container {
  padding: 18px 28px 36px;
  max-width: 100%;
}
`&&(e.textContent=O);return}let t=document.createElement(`style`);t.dataset.plugin=k,t.textContent=O,document.head.appendChild(t)}let A=[`default`,`gray`,`brown`,`orange`,`yellow`,`green`,`blue`,`purple`,`pink`,`red`],j={title:{icon:`Aa`,label:`Title`,editable:!0},text:{icon:`≡`,label:`Text`,editable:!0},number:{icon:`#`,label:`Number`,editable:!0},select:{icon:`▾`,label:`Select`,editable:!0},multi_select:{icon:`⋮`,label:`Multi-select`,editable:!0},status:{icon:`◔`,label:`Status`,editable:!0},date:{icon:`📅`,label:`Date`,editable:!0},checkbox:{icon:`☑`,label:`Checkbox`,editable:!0},url:{icon:`🔗`,label:`URL`,editable:!0},relation:{icon:`↗`,label:`Relation`,editable:!0},created_time:{icon:`◷`,label:`Created time`,editable:!1},updated_time:{icon:`↻`,label:`Updated time`,editable:!1},ai_autofill:{icon:`✦`,label:`AI autofill`,editable:!1},formula:{icon:`ƒx`,label:`Formula`,editable:!1},rollup:{icon:`∑`,label:`Rollup`,editable:!1}};function M(e,t){let n=j[e].label;return t?t(`db.propType.${e}`):n}function ne(e=`id`){let t=Math.random().toString(36).slice(2,9);return`${e}_${Date.now().toString(36)}_${t}`}function N(e){let t=e.trim();if(!t)return null;try{let e=new URL(t,`https://example.invalid`);return e.protocol===`http:`||e.protocol===`https:`||e.protocol===`mailto:`?t.startsWith(`http://`)||t.startsWith(`https://`)||t.startsWith(`mailto:`)?t:`https://${t}`:null}catch{return null}}function P(e){if(typeof e==`number`&&Number.isFinite(e)){let t=new Date(e);return Number.isNaN(t.getTime())?``:t.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})}if(typeof e==`string`&&e.trim()){let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})}return``}function re(e){if(typeof e!=`string`||!e.trim())return``;let t=e.trim(),n=/^(\d{4})-(\d{2})-(\d{2})/.exec(t);if(n)return`${n[1]}-${n[2]}-${n[3]}`;let r=new Date(t);return Number.isNaN(r.getTime())?t:r.toISOString().slice(0,10)}function ie(e,t=`plain`){if(e==null||e===``)return``;let n=typeof e==`number`?e:Number(e);if(!Number.isFinite(n))return String(e);if(t===`percent`)return`${Number((n*100).toFixed(2))}%`;if(t===`currency`)try{return new Intl.NumberFormat(void 0,{style:`currency`,currency:`USD`,maximumFractionDigits:2}).format(n)}catch{return`$${n.toLocaleString()}`}return n.toLocaleString()}function F(e){switch(e){case`formula`:case`rollup`:case`number`:return[`eq`,`neq`,`gt`,`gte`,`lt`,`lte`,`is_empty`,`is_not_empty`];case`checkbox`:return[`eq`,`neq`];case`select`:case`status`:return[`eq`,`neq`,`is_empty`,`is_not_empty`];case`multi_select`:case`relation`:return[`has`,`not_has`,`is_empty`,`is_not_empty`];case`date`:case`created_time`:case`updated_time`:return[`eq`,`neq`,`gt`,`gte`,`lt`,`lte`,`is_empty`,`is_not_empty`];default:return[`contains`,`not_contains`,`eq`,`neq`,`is_empty`,`is_not_empty`]}}function ae(e,t){if(e==null||e===``)return{text:`—`,empty:!0,error:!1};if(typeof e==`string`&&e.startsWith(`#ERR:`))return{text:e,empty:!1,error:!0};if(typeof e==`number`)return{text:ie(e,t),empty:!1,error:!1};if(typeof e==`boolean`)return{text:e?`✓`:`✗`,empty:!1,error:!1};if(e instanceof Date){let t=Number.isNaN(e.getTime())?``:e.toISOString();return t?{text:re(t),empty:!1,error:!1}:{text:`—`,empty:!0,error:!1}}if(Array.isArray(e)){let n=e.map(e=>ae(e,t)).filter(e=>!e.empty).map(e=>e.text);return n.length>0?{text:n.join(`, `),empty:!1,error:!1}:{text:`—`,empty:!0,error:!1}}if(typeof e==`object`){if(`start`in e){let t=e.start;if(typeof t==`string`&&t.trim())return{text:re(t),empty:!1,error:!1}}try{return{text:JSON.stringify(e),empty:!1,error:!1}}catch{return{text:String(e),empty:!1,error:!1}}}let n=String(e);return/^\d{4}-\d{2}-\d{2}/.test(n)?{text:re(n),empty:!1,error:!1}:{text:n,empty:!1,error:!1}}function oe(e,t){if(t)return t(`db.filterOp.${e}`);switch(e){case`eq`:return`is`;case`neq`:return`is not`;case`contains`:return`contains`;case`not_contains`:return`does not contain`;case`gt`:return`>`;case`gte`:return`≥`;case`lt`:return`<`;case`lte`:return`≤`;case`is_empty`:return`is empty`;case`is_not_empty`:return`is not empty`;case`has`:return`has`;case`not_has`:return`does not have`}}function se(e){return e?.color??`default`}function ce(e){return Array.isArray(e)?e.filter(e=>typeof e==`string`&&e.trim().length>0):typeof e==`string`&&e.trim()?[e.trim()]:[]}function le(e){return Array.isArray(e)?e.filter(e=>typeof e==`string`&&e.trim().length>0):typeof e==`string`&&e.trim()?[e.trim()]:[]}function ue(e){let t=[`blue`,`green`,`yellow`,`orange`,`purple`,`pink`,`red`,`gray`,`brown`];return t[e%t.length]}function de({anchorEl:e,minWidth:t=220,maxWidth:n=340,onClose:r,children:i}){let a=(0,d.useRef)(null),[o,s]=(0,d.useState)({left:0,top:0}),c=(0,d.useCallback)(()=>{if(!e)return;let n=e.getBoundingClientRect(),r=a.current,i=r?.offsetWidth??t,o=r?.offsetHeight??260,c=window.innerWidth,l=window.innerHeight,u=n.left,d=n.bottom+4;u+i>c-12&&(u=Math.max(12,c-i-12)),u<12&&(u=12),d+o>l-12&&n.top-o-4>12?d=n.top-o-4:d+o>l-12&&(d=Math.max(12,l-o-12)),s({left:u,top:d})},[e,t]);return(0,d.useLayoutEffect)(()=>{c()},[c]),(0,d.useEffect)(()=>{let t=t=>{let n=t.target;n&&(a.current?.contains(n)||e?.contains(n)||r())},n=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),r())},i=()=>c();return document.addEventListener(`mousedown`,t),document.addEventListener(`keydown`,n,!0),window.addEventListener(`resize`,i),()=>{document.removeEventListener(`mousedown`,t),document.removeEventListener(`keydown`,n,!0),window.removeEventListener(`resize`,i)}},[e,r,c]),!e||typeof document>`u`?null:(0,f.createPortal)((0,p.jsx)(`div`,{ref:a,className:`mn-db-popover`,style:{left:o.left,top:o.top,minWidth:t,maxWidth:n},onMouseDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:i}),document.body)}function fe({property:e,row:t,value:n,compact:r=!1,readOnly:i=!1,showOpenButton:a=!1,relationTargets:o=[],onChange:s,onCreateOption:c,onOpenRow:l,t:u}){let f=(e,t,n)=>u?u(e,n):t,m=(0,d.useRef)(null),[h,g]=(0,d.useState)(!1),[_,v]=(0,d.useState)(!1),[y,b]=(0,d.useState)(``),[x,S]=(0,d.useState)(``),[C,ee]=(0,d.useState)(!1),[w,T]=(0,d.useState)(``),[E,O]=(0,d.useState)([]),[k,te]=(0,d.useState)(!1),A=i||e.type===`created_time`||e.type===`updated_time`||e.type===`ai_autofill`||e.type===`formula`||e.type===`rollup`,j=(0,d.useCallback)(()=>{v(!1),S(``),T(``)},[]);(0,d.useEffect)(()=>{if(!_||e.type!==`relation`||!e.relationDatabaseId)return;let t=new AbortController,n=window.setTimeout(async()=>{te(!0);try{let n=(await D.get({databaseId:e.relationDatabaseId,search:w.trim()||void 0,limit:30},t.signal)).rows.map(e=>({pageId:e.pageId,title:e.title||f(`page.untitled`,`Untitled`),icon:e.icon,databaseId:e.databaseId}));O(n)}catch{}finally{t.signal.aborted||te(!1)}},180);return()=>{window.clearTimeout(n),t.abort()}},[_,e.type,e.relationDatabaseId,w]);let M=(0,d.useMemo)(()=>{let e=new Map;for(let t of o)e.set(t.pageId,t);for(let t of E)e.set(t.pageId,t);return Array.from(e.values())},[o,E]),ne=(0,d.useMemo)(()=>{let e=w.trim().toLowerCase();return e?M.filter(t=>(t.title||``).toLowerCase().includes(e)):M},[M,w]),F=e.options??[],oe=(0,d.useMemo)(()=>{let e=x.trim().toLowerCase();return e?F.filter(t=>t.label.toLowerCase().includes(e)):F},[F,x]),fe=(0,d.useMemo)(()=>{let e=x.trim();return!e||!c?!1:!F.some(t=>t.label.toLowerCase()===e.toLowerCase())},[x,c,F]),pe=()=>{if(g(!1),e.type===`number`){let e=y.trim();if(!e){n!=null&&n!==``&&s(null);return}let t=Number(e);Number.isFinite(t)&&t!==n&&s(t)}else if(e.type===`title`){let e=y.trim();e!==(t.title||``)&&s(e)}else y!==(typeof n==`string`?n:``)&&s(y)},I=async t=>{let r=x.trim();if(r&&c&&!C){ee(!0);try{let i=ue(F.length),a=await c(e.id,r,i);if(a){if(t===`single`)s(a.id),j();else{let e=le(n);e.includes(a.id)||s([...e,a.id]),S(``)}}}finally{ee(!1)}}};if(h&&!A)return e.type===`date`?(0,p.jsx)(`div`,{ref:m,className:`mn-db-cell${r?` compact`:``}`,onClick:e=>e.stopPropagation(),children:(0,p.jsx)(`input`,{type:`date`,className:`mn-db-cell-input`,autoFocus:!0,value:re(n),onChange:e=>{s(e.target.value||null),g(!1)},onBlur:()=>g(!1),onKeyDown:e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),g(!1))}})}):(0,p.jsx)(`div`,{ref:m,className:`mn-db-cell${r?` compact`:``}`,onClick:e=>e.stopPropagation(),children:(0,p.jsx)(`input`,{type:e.type===`number`?`number`:e.type===`url`?`url`:`text`,step:e.type===`number`?`any`:void 0,className:`mn-db-cell-input${e.type===`number`?` num`:``}`,autoFocus:!0,value:y,onChange:e=>b(e.target.value),onBlur:pe,onKeyDown:e=>{e.key===`Enter`&&!e.nativeEvent.isComposing?(e.preventDefault(),pe()):e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),g(!1))}})});if(e.type===`title`){let e=typeof n==`string`?n:t.title;return(0,p.jsxs)(`div`,{ref:m,className:`mn-db-cell${r?` compact`:``}${A?` readonly`:``}`,onClick:t=>{r||A||(t.stopPropagation(),b(e||``),g(!0))},children:[t.icon&&(0,p.jsx)(`span`,{style:{fontSize:r?13:14,flexShrink:0},children:t.icon}),(0,p.jsx)(`span`,{className:`mn-db-cell-text title${e?``:` muted`}`,children:e||f(`page.untitled`,`Untitled`)}),a&&l&&(0,p.jsx)(`button`,{type:`button`,className:`mn-db-cell-open-btn`,onClick:e=>{e.stopPropagation(),l(t.pageId,`peek`)},children:f(`db.open`,`Open`)})]})}if(e.type===`formula`||e.type===`rollup`){let t=ae(n,e.numberFormat);return(0,p.jsx)(`div`,{ref:m,className:`mn-db-cell readonly${r?` compact`:``}`,title:t.error?t.text:void 0,children:(0,p.jsx)(`span`,{className:`mn-db-cell-text${t.empty?` muted`:``}`,style:t.error?{color:`#dc2626`,fontSize:12.5}:{fontSize:12.5},children:t.text})})}if(e.type===`checkbox`){let e=!!n;return(0,p.jsx)(`div`,{ref:m,className:`mn-db-cell${r?` compact`:``}${A?` readonly`:``}`,onClick:t=>{t.stopPropagation(),A||s(!e)},children:(0,p.jsx)(`input`,{type:`checkbox`,className:`mn-db-checkbox`,checked:e,disabled:A,onChange:e=>{e.stopPropagation(),A||s(e.target.checked)}})})}if(e.type===`number`){let t=ie(n,e.numberFormat);return(0,p.jsx)(`div`,{ref:m,className:`mn-db-cell${r?` compact`:``}${A?` readonly`:``}`,onClick:e=>{A||r||(e.stopPropagation(),b(n==null?``:String(n)),g(!0))},children:(0,p.jsx)(`span`,{className:`mn-db-cell-text num${t?``:` muted`}`,children:t})})}if(e.type===`url`){let e=typeof n==`string`?n.trim():``,t=e?N(e):null;return(0,p.jsx)(`div`,{ref:m,className:`mn-db-cell${r?` compact`:``}${A?` readonly`:``}`,onClick:t=>{A||r||(t.stopPropagation(),b(e),g(!0))},children:e?(0,p.jsx)(`div`,{className:`mn-db-url-wrap`,children:t?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`a`,{href:t,target:`_blank`,rel:`noopener noreferrer`,className:`mn-db-url-link`,onClick:e=>e.stopPropagation(),children:e.replace(/^https?:\/\//,``)}),(0,p.jsx)(`a`,{href:t,target:`_blank`,rel:`noopener noreferrer`,className:`mn-db-url-ext`,title:f(`db.cell.openLink`,`Open link`),onClick:e=>e.stopPropagation(),children:`↗`})]}):(0,p.jsx)(`span`,{className:`mn-db-cell-text`,children:e})}):(0,p.jsx)(`span`,{className:`mn-db-cell-text muted`})})}if(e.type===`date`){let e=re(n);return(0,p.jsx)(`div`,{ref:m,className:`mn-db-cell${r?` compact`:``}${A?` readonly`:``}`,onClick:e=>{A||r||(e.stopPropagation(),g(!0))},children:(0,p.jsx)(`span`,{className:`mn-db-cell-text${e?``:` muted`}`,children:e})})}if(e.type===`select`||e.type===`status`){let t=e.type===`status`,i=typeof n==`string`?n:``,a=F.find(e=>e.id===i||e.label===i)??null,o=e.statusGroups??[],c=new Set(o.flatMap(e=>e.optionIds)),l=oe.filter(e=>!c.has(e.id));return(0,p.jsxs)(`div`,{ref:m,className:`mn-db-cell${r?` compact`:``}${A?` readonly`:``}`,onClick:e=>{A||r||(e.stopPropagation(),v(!0))},children:[a?(0,p.jsxs)(`span`,{className:`mn-db-pill${t?` status`:``}`,"data-db-color":se(a),children:[t&&(0,p.jsx)(`span`,{className:`mn-db-status-dot`,"data-db-color":se(a)}),(0,p.jsx)(`span`,{children:a.label})]}):i?(0,p.jsx)(`span`,{className:`mn-db-pill${t?` status`:``}`,"data-db-color":`default`,children:i}):null,_&&(0,p.jsxs)(de,{anchorEl:m.current,minWidth:210,maxWidth:280,onClose:j,children:[(0,p.jsx)(`input`,{type:`text`,className:`mn-db-input`,style:{width:`100%`,marginBottom:6},placeholder:f(`db.cell.searchOrCreateOption`,`Search or create option…`),autoFocus:!0,value:x,onChange:e=>S(e.target.value),onKeyDown:e=>{e.key===`Enter`&&fe&&(e.preventDefault(),I(`single`))}}),i&&(0,p.jsxs)(`button`,{type:`button`,className:`mn-db-menu-item`,onClick:()=>{s(null),j()},children:[(0,p.jsx)(`span`,{style:{opacity:.6},children:`✕`}),` `,f(`db.cell.clearSelection`,`Clear selection`)]}),t&&o.length>0&&!x.trim()?o.map(e=>{let t=e.optionIds.map(e=>F.find(t=>t.id===e)).filter(e=>!!e);return t.length===0?null:(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{className:`mn-db-menu-label`,children:e.label}),t.map(e=>(0,p.jsx)(`button`,{type:`button`,className:`mn-db-menu-item${a?.id===e.id?` active`:``}`,onClick:()=>{s(e.id),j()},children:(0,p.jsxs)(`span`,{className:`mn-db-pill status`,"data-db-color":e.color,children:[(0,p.jsx)(`span`,{className:`mn-db-status-dot`,"data-db-color":e.color}),e.label]})},e.id))]},e.id)}):null,(t&&o.length>0&&!x.trim()?l:oe).map(e=>(0,p.jsx)(`button`,{type:`button`,className:`mn-db-menu-item${a?.id===e.id?` active`:``}`,onClick:()=>{s(e.id),j()},children:(0,p.jsxs)(`span`,{className:`mn-db-pill${t?` status`:``}`,"data-db-color":e.color,children:[t&&(0,p.jsx)(`span`,{className:`mn-db-status-dot`,"data-db-color":e.color}),e.label]})},e.id)),fe&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`div`,{className:`mn-db-menu-sep`}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-db-menu-item`,disabled:C,onClick:()=>void I(`single`),children:[(0,p.jsx)(`span`,{children:`+`}),(0,p.jsx)(`span`,{children:f(`db.cell.createOption`,`Create "${x.trim()}"`,{label:x.trim()})})]})]}),oe.length===0&&!fe&&(0,p.jsx)(`div`,{style:{padding:`6px 8px`,opacity:.6,fontSize:12},children:f(`db.cell.noOptions`,`No options`)})]})]})}if(e.type===`multi_select`){let e=le(n),t=t=>{e.includes(t)?s(e.filter(e=>e!==t)):s([...e,t])};return(0,p.jsxs)(`div`,{ref:m,className:`mn-db-cell${r?` compact`:``}${A?` readonly`:``}`,onClick:e=>{A||r||(e.stopPropagation(),v(!0))},children:[(0,p.jsx)(`div`,{className:`mn-db-pill-group`,children:e.map(e=>{let t=F.find(t=>t.id===e||t.label===e);return(0,p.jsx)(`span`,{className:`mn-db-pill`,"data-db-color":se(t),children:t?t.label:e},e)})}),_&&(0,p.jsxs)(de,{anchorEl:m.current,minWidth:220,maxWidth:300,onClose:j,children:[(0,p.jsx)(`input`,{type:`text`,className:`mn-db-input`,style:{width:`100%`,marginBottom:6},placeholder:f(`db.cell.searchOrCreateTag`,`Search or create tag…`),autoFocus:!0,value:x,onChange:e=>S(e.target.value),onKeyDown:e=>{e.key===`Enter`&&fe&&(e.preventDefault(),I(`multi`))}}),oe.map(n=>{let r=e.includes(n.id)||e.includes(n.label);return(0,p.jsxs)(`button`,{type:`button`,className:`mn-db-menu-item${r?` active`:``}`,onClick:()=>t(n.id),children:[(0,p.jsx)(`span`,{style:{width:14,textAlign:`center`,fontSize:11},children:r?`✓`:``}),(0,p.jsx)(`span`,{className:`mn-db-pill`,"data-db-color":n.color,children:n.label})]},n.id)}),fe&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`div`,{className:`mn-db-menu-sep`}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-db-menu-item`,disabled:C,onClick:()=>void I(`multi`),children:[(0,p.jsx)(`span`,{children:`+`}),(0,p.jsx)(`span`,{children:f(`db.cell.createOption`,`Create "${x.trim()}"`,{label:x.trim()})})]})]}),e.length>0&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`div`,{className:`mn-db-menu-sep`}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-menu-item`,onClick:()=>s([]),children:f(`db.cell.clearAll`,`Clear all`)})]})]})]})}if(e.type===`relation`){let t=ce(n),i=e=>{t.includes(e)?s(t.filter(t=>t!==e)):s([...t,e])};return(0,p.jsxs)(`div`,{ref:m,className:`mn-db-cell${r?` compact`:``}${A?` readonly`:``}`,onClick:e=>{A||r||(e.stopPropagation(),v(!0))},children:[(0,p.jsx)(`div`,{className:`mn-db-pill-group`,children:t.map(e=>{let t=M.find(t=>t.pageId===e);return(0,p.jsxs)(`span`,{className:`mn-db-pill relation`,title:t?.title||e,onClick:t=>{r&&l&&(t.stopPropagation(),l(e,`peek`))},children:[(0,p.jsx)(`span`,{children:t?.icon||`📄`}),(0,p.jsx)(`span`,{children:t?.title||e.slice(0,8)})]},e)})}),_&&(0,p.jsx)(de,{anchorEl:m.current,minWidth:250,maxWidth:320,onClose:j,children:e.relationDatabaseId?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`input`,{type:`text`,className:`mn-db-input`,style:{width:`100%`,marginBottom:6},placeholder:f(`db.cell.searchTargetPages`,`Search target pages…`),autoFocus:!0,value:w,onChange:e=>T(e.target.value)}),k&&(0,p.jsx)(`div`,{style:{padding:`4px 8px`,opacity:.6,fontSize:11.5},children:f(`db.cell.searching`,`Searching…`)}),(0,p.jsxs)(`div`,{style:{maxHeight:220,overflowY:`auto`},children:[ne.map(e=>{let n=t.includes(e.pageId);return(0,p.jsxs)(`button`,{type:`button`,className:`mn-db-menu-item${n?` active`:``}`,onClick:()=>i(e.pageId),children:[(0,p.jsx)(`span`,{style:{width:14,textAlign:`center`,fontSize:11},children:n?`✓`:``}),(0,p.jsx)(`span`,{children:e.icon||`📄`}),(0,p.jsx)(`span`,{style:{flex:1,overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`},children:e.title||f(`page.untitled`,`Untitled`)})]},e.pageId)}),!k&&ne.length===0&&(0,p.jsx)(`div`,{style:{padding:`6px 8px`,opacity:.6,fontSize:12},children:f(`db.cell.noMatchingRows`,`No matching rows`)})]})]}):(0,p.jsx)(`div`,{style:{padding:`6px 8px`,opacity:.7,fontSize:12},children:f(`db.cell.noRelationTarget`,`No target database configured. Open Properties to link a database.`)})})]})}if(e.type===`created_time`||e.type===`updated_time`){let i=P(n??(e.type===`created_time`?t.createdAt:t.updatedAt));return(0,p.jsx)(`div`,{ref:m,className:`mn-db-cell readonly${r?` compact`:``}`,children:(0,p.jsx)(`span`,{className:`mn-db-cell-text muted`,style:{fontSize:12},children:i})})}if(e.type===`ai_autofill`){let e=typeof n==`string`&&n.trim()?n:null;return(0,p.jsx)(`div`,{ref:m,className:`mn-db-cell readonly${r?` compact`:``}`,children:e?(0,p.jsx)(`span`,{className:`mn-db-cell-text`,style:{fontSize:12.5},children:e}):(0,p.jsxs)(`span`,{className:`mn-db-pill ai`,title:f(`db.cell.aiAutofillSoon`,`AI autofill coming soon`),children:[`✦ `,f(`db.propType.ai_autofill`,`AI autofill`)]})})}let me=typeof n==`string`?n:n==null?``:String(n);return(0,p.jsx)(`div`,{ref:m,className:`mn-db-cell${r?` compact`:``}${A?` readonly`:``}`,onClick:e=>{A||r||(e.stopPropagation(),b(me),g(!0))},children:(0,p.jsx)(`span`,{className:`mn-db-cell-text${me?``:` muted`}`,children:me})})}let pe=`__none__`;function I({schema:e,view:t,rows:n,totalCount:r,hasMore:i,loadingMore:a,groupCounts:o={},relationTargets:s={},onLoadMore:c,onMoveCard:l,onCreateRowInGroup:u,onUpdateCell:f,onCreateOption:m,onOpenRow:h,onAddStatusProperty:g,t:_}){let v=(e,t,n)=>_?_(e,n):t,[y,b]=(0,d.useState)(null),[x,S]=(0,d.useState)(null),[C,ee]=(0,d.useState)(null),w=(0,d.useMemo)(()=>[...e.properties].sort((e,t)=>e.sortOrder-t.sortOrder),[e.properties]),T=(0,d.useMemo)(()=>{let e=t?.config?.groupByPropertyId;if(e){let t=w.find(t=>t.id===e&&(t.type===`status`||t.type===`select`));if(t)return t}return w.find(e=>e.type===`status`)??w.find(e=>e.type===`select`)??null},[w,t?.config?.groupByPropertyId]),E=(0,d.useMemo)(()=>{let e=t?.config?.cardPropertyIds;return e&&e.length>0?e.map(e=>w.find(t=>t.id===e)).filter(e=>!!e&&e.type!==`title`):w.filter(e=>e.type!==`title`&&e.id!==T?.id).slice(0,3)},[w,t?.config?.cardPropertyIds,T?.id]),D=(0,d.useMemo)(()=>{if(!T)return[];let e=T.type===`status`,t=T.options??[],n=t;if(e&&T.statusGroups&&T.statusGroups.length>0){let e=new Set,r=[];for(let n of T.statusGroups)for(let i of n.optionIds){let n=t.find(e=>e.id===i);n&&!e.has(n.id)&&(e.add(n.id),r.push(n))}for(let n of t)e.has(n.id)||r.push(n);n=r}let r=n.map(t=>({key:t.id,label:t.label,color:se(t),value:t.id,isStatus:e}));return r.push({key:pe,label:e?v(`db.board.noStatus`,`No status`):v(`db.board.noValue`,`No value`),color:`gray`,value:null,isStatus:e}),r},[T,_]),O=(0,d.useMemo)(()=>{let e=new Map;for(let t of D)e.set(t.key,[]);if(!T)return e;let t=T.options??[];for(let r of n){let n=r.properties[T.id],i=typeof n==`string`?n:``,a=t.find(e=>e.id===i||e.label===i),o=a?a.id:pe;(e.get(o)??e.get(pe)).push(r)}return e},[D,T,n]);if(!T)return(0,p.jsxs)(`div`,{className:`mn-db-empty`,children:[(0,p.jsx)(`div`,{children:v(`db.board.requiresGroupProp`,`Board view requires a status or select property to group columns.`)}),g&&(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn primary sm`,onClick:g,children:v(`db.board.addStatusProp`,`+ Add status property`)})]});let k=(e,t)=>{if(e.value!==null&&typeof o[e.value]==`number`)return o[e.value];if(e.value===null){if(typeof o[pe]==`number`)return o[pe];if(typeof o[``]==`number`)return o[``];if(typeof o.null==`number`)return o.null}return t},te=()=>{b(null),S(null),ee(null)},A=(e,t,n)=>{e.preventDefault(),e.stopPropagation();let r=e.dataTransfer.getData(`text/plain`)||y,i=C?.pageId===n.pageId?C.position:`after`;if(te(),!r||r===n.pageId)return;let a=(O.get(t.key)??[]).filter(e=>e.pageId!==r),o=a.findIndex(e=>e.pageId===n.pageId);l(r,{beforePageId:i===`before`?o>0?a[o-1].pageId:null:n.pageId,afterPageId:i===`before`?n.pageId:o>=0&&o<a.length-1?a[o+1].pageId:null,groupPropertyId:T.id,groupValue:t.value})},j=(e,t)=>{e.preventDefault();let n=e.dataTransfer.getData(`text/plain`)||y;if(te(),!n)return;let r=(O.get(t.key)??[]).filter(e=>e.pageId!==n),i=r[r.length-1]??null;l(n,{beforePageId:i?i.pageId:null,afterPageId:null,groupPropertyId:T.id,groupValue:t.value})};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`div`,{className:`mn-db-board-scroll`,children:(0,p.jsx)(`div`,{className:`mn-db-board`,children:D.map(e=>{let t=O.get(e.key)??[],n=k(e,t.length),r=x===e.key;return(0,p.jsxs)(`div`,{className:`mn-db-board-col${r?` drag-over`:``}`,onDragOver:t=>{t.preventDefault(),S(e.key)},onDragLeave:t=>{t.currentTarget.contains(t.relatedTarget)||S(t=>t===e.key?null:t)},onDrop:t=>j(t,e),children:[(0,p.jsxs)(`div`,{className:`mn-db-board-col-head`,children:[(0,p.jsxs)(`div`,{className:`mn-db-board-col-title`,children:[(0,p.jsxs)(`span`,{className:`mn-db-pill${e.isStatus?` status`:``}`,"data-db-color":e.color,children:[e.isStatus&&(0,p.jsx)(`span`,{className:`mn-db-status-dot`,"data-db-color":e.color}),(0,p.jsx)(`span`,{children:e.label})]}),(0,p.jsx)(`span`,{className:`mn-db-board-count`,children:n})]}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,title:v(`db.board.newInGroup`,`New in ${e.label}`,{group:e.label}),onClick:()=>u(T.id,e.value),children:`+`})]}),(0,p.jsx)(`div`,{className:`mn-db-board-cards`,children:t.map(t=>{let n=y===t.pageId,r=C?.pageId===t.pageId?C.position===`before`?` drop-before`:` drop-after`:``;return(0,p.jsxs)(`div`,{className:`mn-db-board-card${n?` dragging`:``}${r}`,draggable:!0,onDragStart:e=>{e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t.pageId),b(t.pageId)},onDragEnd:te,onDragOver:n=>{n.preventDefault(),n.stopPropagation(),S(e.key);let r=n.currentTarget.getBoundingClientRect(),i=n.clientY<r.top+r.height/2?`before`:`after`;ee({pageId:t.pageId,position:i})},onDrop:n=>A(n,e,t),onClick:()=>h(t.pageId,`peek`),children:[(0,p.jsxs)(`div`,{className:`mn-db-card-title`,children:[t.icon&&(0,p.jsx)(`span`,{style:{flexShrink:0},children:t.icon}),(0,p.jsx)(`span`,{children:t.title||v(`page.untitled`,`Untitled`)})]}),E.length>0&&(0,p.jsx)(`div`,{className:`mn-db-card-props`,children:E.map(e=>{let n=t.properties[e.id];return(n==null||n===``||Array.isArray(n)&&n.length===0)&&e.type!==`checkbox`?null:(0,p.jsx)(`div`,{className:`mn-db-card-prop-item`,children:(0,p.jsx)(fe,{property:e,row:t,value:n,compact:!0,readOnly:e.type!==`checkbox`,relationTargets:e.type===`relation`?s[e.id]:void 0,onChange:n=>f(t,e,n),onCreateOption:m,onOpenRow:h,t:_})},e.id)})})]},t.pageId)})}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-db-board-new-btn`,onClick:()=>u(T.id,e.value),children:[(0,p.jsx)(`span`,{children:`+`}),(0,p.jsx)(`span`,{children:v(`db.toolbar.new`,`New`)})]})]},e.key)})})}),(0,p.jsxs)(`div`,{className:`mn-db-status-bar`,children:[(0,p.jsx)(`span`,{children:n.length<r?v(`db.rowsShowing`,`Showing ${n.length.toLocaleString()} of ${r.toLocaleString()} rows`,{shown:n.length.toLocaleString(),total:r.toLocaleString()}):v(r===1?`db.rowCountOne`:`db.rowCountMany`,`${r.toLocaleString()} ${r===1?`row`:`rows`}`,{total:r.toLocaleString()})}),i&&(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm outline`,disabled:a,onClick:c,children:a?v(`common.loading`,`Loading…`):v(`db.loadMore`,`Load more`)})]})]})}let me=[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`];function L(e){return`${String(e.getFullYear()).padStart(4,`0`)}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function R(e){if(e==null)return null;if(Array.isArray(e))return R(e[0]);if(e instanceof Date)return Number.isNaN(e.getTime())?null:L(e);if(typeof e==`number`){if(!Number.isFinite(e))return null;let t=new Date(e);return Number.isNaN(t.getTime())?null:L(t)}if(typeof e==`object`&&`start`in e)return R(e.start);if(typeof e==`string`){let t=e.trim();if(!t)return null;let n=/^(\d{4})-(\d{2})-(\d{2})/.exec(t);if(n){let e=Number(n[1]),t=Number(n[2]),r=Number(n[3]);if(t>=1&&t<=12&&r>=1&&r<=31)return`${String(e).padStart(4,`0`)}-${String(t).padStart(2,`0`)}-${String(r).padStart(2,`0`)}`}if(/^-?\d+(?:\.\d+)?$/.test(t))return R(Number(t));let r=new Date(t);return Number.isNaN(r.getTime())?null:L(r)}return null}function he(e){let t=e.getFullYear(),n=e.getMonth(),r=new Date(t,n,1),i=new Date(t,n+1,0).getDate(),a=r.getDay(),o=Math.ceil((a+i)/7)*7,s=Math.max(35,Math.min(42,o)),c=new Date(t,n,1-a),l=[];for(let e=0;e<s;e+=1){let r=new Date(c.getFullYear(),c.getMonth(),c.getDate()+e);l.push({key:L(r),date:r,inMonth:r.getFullYear()===t&&r.getMonth()===n})}return l}function ge({database:e,view:t,rows:n,t:r,onOpenRow:i,onCreateRow:a,onUpdateRowProps:o,onUpdateViewConfig:s}){let[c,l]=(0,d.useState)(()=>{let e=new Date;return new Date(e.getFullYear(),e.getMonth(),1)}),[u,f]=(0,d.useState)(null),[m,h]=(0,d.useState)(null),[g,_]=(0,d.useState)(null),v=(0,d.useMemo)(()=>[...e.properties].filter(e=>e.type===`date`).sort((e,t)=>e.sortOrder-t.sortOrder),[e.properties]),y=t.config.datePropertyId,b=typeof y==`string`?v.find(e=>e.id===y)??null:null,x=u?v.find(e=>e.id===u)??null:null,S=b??x??v[0]??null,C=S?.id??null,ee=(0,d.useMemo)(()=>he(c),[c]),w=L(new Date),T=(0,d.useMemo)(()=>{let e=new Map;if(!C)return e;for(let t of n){let n=R(t.properties?.[C]);if(!n)continue;let r=e.get(n);r?r.push(t):e.set(n,[t])}return e},[C,n]),E=(0,d.useMemo)(()=>new Intl.DateTimeFormat(void 0,{month:`long`,year:`numeric`}).format(c),[c]),D=r(`page.untitled`)||`Untitled`,O=e=>{l(t=>new Date(t.getFullYear(),t.getMonth()+e,1))},k=()=>{let e=new Date;l(new Date(e.getFullYear(),e.getMonth(),1))},te=e=>{if(f(e),s){let t={};t.datePropertyId=e,s(t)}},A=e=>{C&&a({[C]:e})},j=(e,t)=>{h(t.pageId),e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t.pageId)},M=()=>{h(null),_(null)},ne=(e,t)=>{e.preventDefault();let n=e.dataTransfer.getData(`text/plain`)||m;M(),n&&C&&o(n,{[C]:t})};return S?(0,p.jsxs)(`div`,{className:`mn-cal-root`,children:[(0,p.jsx)(`style`,{children:`
        .mn-cal-root { display: flex; flex-direction: column; gap: 10px; min-width: 0; color: inherit; }
        .mn-cal-header { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 6px 2px; }
        .mn-cal-nav { display: inline-flex; align-items: center; gap: 6px; }
        .mn-cal-nav button, .mn-cal-date-property { border: 1px solid color-mix(in srgb, currentColor 18%, transparent); background: transparent; color: inherit; border-radius: 7px; padding: 5px 9px; font: inherit; cursor: pointer; }
        .mn-cal-nav button:hover { background: color-mix(in srgb, currentColor 7%, transparent); }
        .mn-cal-title { font-weight: 650; font-size: 15px; min-width: 150px; }
        .mn-cal-date-property { margin-left: auto; max-width: 220px; }
        .mn-cal-weekdays, .mn-cal-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); }
        .mn-cal-weekdays { border: 1px solid color-mix(in srgb, currentColor 14%, transparent); border-bottom: 0; border-radius: 9px 9px 0 0; overflow: hidden; }
        .mn-cal-weekday { padding: 7px 8px; font-size: 11px; font-weight: 650; opacity: .58; text-align: center; text-transform: uppercase; letter-spacing: .04em; }
        .mn-cal-grid { border: 1px solid color-mix(in srgb, currentColor 14%, transparent); border-radius: 0 0 9px 9px; overflow: hidden; }
        .mn-cal-cell { min-height: 108px; padding: 6px; border-right: 1px solid color-mix(in srgb, currentColor 12%, transparent); border-bottom: 1px solid color-mix(in srgb, currentColor 12%, transparent); background: transparent; min-width: 0; transition: background .12s ease, box-shadow .12s ease; }
        .mn-cal-cell:nth-child(7n) { border-right: 0; }
        .mn-cal-cell:nth-last-child(-n + 7) { border-bottom: 0; }
        .mn-cal-cell-outside { opacity: .4; }
        .mn-cal-cell-today { box-shadow: inset 0 0 0 1.5px color-mix(in srgb, currentColor 45%, transparent); }
        .mn-cal-cell-dragover { background: color-mix(in srgb, currentColor 10%, transparent); box-shadow: inset 0 0 0 2px color-mix(in srgb, currentColor 34%, transparent); }
        .mn-cal-cell-head { display: flex; align-items: center; justify-content: space-between; gap: 4px; margin-bottom: 4px; }
        .mn-cal-day-num { display: inline-flex; align-items: center; justify-content: center; min-width: 22px; height: 22px; padding: 0 4px; border-radius: 999px; font-size: 12px; font-weight: 600; }
        .mn-cal-cell-today .mn-cal-day-num { background: currentColor; color: Canvas; }
        .mn-cal-add-btn { width: 22px; height: 22px; border: 0; border-radius: 6px; background: transparent; color: inherit; cursor: pointer; opacity: 0; font-size: 16px; line-height: 1; }
        .mn-cal-cell:hover .mn-cal-add-btn, .mn-cal-add-btn:focus-visible { opacity: .72; }
        .mn-cal-add-btn:hover { background: color-mix(in srgb, currentColor 10%, transparent); opacity: 1; }
        .mn-cal-events { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
        .mn-cal-chip { display: flex; align-items: center; gap: 4px; width: 100%; min-width: 0; border: 0; border-radius: 5px; padding: 3px 6px; background: color-mix(in srgb, currentColor 7%, transparent); color: inherit; text-align: left; font: inherit; font-size: 12px; cursor: pointer; }
        .mn-cal-chip:hover { background: color-mix(in srgb, currentColor 13%, transparent); }
        .mn-cal-chip:active { cursor: grabbing; }
        .mn-cal-chip-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .mn-cal-empty { padding: 24px; border: 1px dashed color-mix(in srgb, currentColor 22%, transparent); border-radius: 9px; text-align: center; opacity: .72; }
        @media (max-width: 720px) { .mn-cal-cell { min-height: 84px; padding: 4px; } .mn-cal-title { min-width: 0; } }
      `}),(0,p.jsxs)(`div`,{className:`mn-cal-header`,children:[(0,p.jsxs)(`div`,{className:`mn-cal-nav`,children:[(0,p.jsx)(`button`,{type:`button`,onClick:()=>O(-1),"aria-label":r(`db.calendar.previousMonth`)||`Previous month`,children:`‹`}),(0,p.jsx)(`button`,{type:`button`,onClick:k,children:r(`db.calendar.today`)||`Today`}),(0,p.jsx)(`button`,{type:`button`,onClick:()=>O(1),"aria-label":r(`db.calendar.nextMonth`)||`Next month`,children:`›`})]}),(0,p.jsx)(`div`,{className:`mn-cal-title`,children:E}),(0,p.jsx)(`select`,{className:`mn-cal-date-property`,value:C,onChange:e=>te(e.target.value),"aria-label":r(`db.calendar.dateProperty`)||`Date property`,children:v.map(e=>(0,p.jsx)(`option`,{value:e.id,children:e.name},e.id))})]}),(0,p.jsx)(`div`,{className:`mn-cal-weekdays`,role:`row`,children:me.map(e=>(0,p.jsx)(`div`,{className:`mn-cal-weekday`,role:`columnheader`,children:e},e))}),(0,p.jsx)(`div`,{className:`mn-cal-grid`,role:`grid`,children:ee.map(e=>{let t=T.get(e.key)??[],n=[`mn-cal-cell`,e.inMonth?``:`mn-cal-cell-outside`,e.key===w?`mn-cal-cell-today`:``,e.key===g?`mn-cal-cell-dragover`:``].filter(Boolean).join(` `);return(0,p.jsxs)(`div`,{className:n,role:`gridcell`,onDragOver:t=>{t.preventDefault(),t.dataTransfer.dropEffect=`move`,g!==e.key&&_(e.key)},onDragLeave:()=>{_(t=>t===e.key?null:t)},onDrop:t=>ne(t,e.key),children:[(0,p.jsxs)(`div`,{className:`mn-cal-cell-head`,children:[(0,p.jsx)(`span`,{className:`mn-cal-day-num`,children:e.date.getDate()}),(0,p.jsx)(`button`,{type:`button`,className:`mn-cal-add-btn`,onClick:t=>{t.stopPropagation(),A(e.key)},"aria-label":r(`db.calendar.addOnDay`,{date:e.key})||`Add on ${e.key}`,children:`+`})]}),(0,p.jsx)(`div`,{className:`mn-cal-events`,children:t.map(e=>(0,p.jsxs)(`button`,{type:`button`,className:`mn-cal-chip`,draggable:!0,onClick:t=>{t.stopPropagation(),i(e.pageId)},onDragStart:t=>j(t,e),onDragEnd:M,title:e.title||D,children:[e.icon&&(0,p.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),(0,p.jsx)(`span`,{className:`mn-cal-chip-title`,children:e.title||D})]},e.pageId))})]},e.key)})})]}):(0,p.jsx)(`div`,{className:`mn-cal-root mn-cal-empty`,children:r(`db.calendar.noDateProperty`)||`Add a date property to use Calendar view.`})}function _e({schema:e,view:t,rows:n,totalCount:r,hasMore:i,loadingMore:a,relationTargets:o={},onLoadMore:s,onUpdateCell:c,onCreateOption:l,onOpenRow:u,onCreateRow:f,t:m}){let h=(e,t,n)=>m?m(e,n):t,g=t?.config?.cardCoverSource??`page_cover`,_=(0,d.useMemo)(()=>[...e.properties].sort((e,t)=>e.sortOrder-t.sortOrder),[e.properties]),v=(0,d.useMemo)(()=>{let e=t?.config?.cardPropertyIds;return e&&e.length>0?e.map(e=>_.find(t=>t.id===e)).filter(e=>!!e&&e.type!==`title`):_.filter(e=>e.type!==`title`).slice(0,4)},[_,t?.config?.cardPropertyIds]),y=e=>{if(g===`none`)return null;if(g===`first_image`){if(e.firstImageUrl)return(0,p.jsx)(`div`,{className:`mn-db-gallery-cover`,children:(0,p.jsx)(`img`,{src:e.firstImageUrl,alt:e.title||``,loading:`lazy`})});let t=x(e.cover);return(0,p.jsx)(`div`,{className:`mn-db-gallery-cover`,style:t?{background:t}:void 0,children:!t&&(0,p.jsx)(`span`,{children:e.icon||`📄`})})}let t=x(e.cover);return(0,p.jsx)(`div`,{className:`mn-db-gallery-cover`,style:t?{background:t}:void 0,children:!t&&(e.firstImageUrl?(0,p.jsx)(`img`,{src:e.firstImageUrl,alt:e.title||``,loading:`lazy`}):(0,p.jsx)(`span`,{children:e.icon||`📄`}))})};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)(`div`,{className:`mn-db-gallery-scroll`,children:[(0,p.jsxs)(`div`,{className:`mn-db-gallery-grid`,children:[n.map(e=>(0,p.jsxs)(`div`,{className:`mn-db-gallery-card`,onClick:()=>u(e.pageId,`peek`),children:[y(e),(0,p.jsxs)(`div`,{className:`mn-db-gallery-body`,children:[(0,p.jsxs)(`div`,{className:`mn-db-card-title`,children:[e.icon&&(0,p.jsx)(`span`,{style:{flexShrink:0},children:e.icon}),(0,p.jsx)(`span`,{children:e.title||h(`page.untitled`,`Untitled`)})]}),v.length>0&&(0,p.jsx)(`div`,{className:`mn-db-card-props`,children:v.map(t=>{let n=e.properties[t.id];return(n==null||n===``||Array.isArray(n)&&n.length===0)&&t.type!==`checkbox`?null:(0,p.jsx)(`div`,{className:`mn-db-card-prop-item`,children:(0,p.jsx)(fe,{property:t,row:e,value:n,compact:!0,readOnly:t.type!==`checkbox`,relationTargets:t.type===`relation`?o[t.id]:void 0,onChange:n=>c(e,t,n),onCreateOption:l,onOpenRow:u,t:m})},t.id)})})]})]},e.pageId)),(0,p.jsxs)(`button`,{type:`button`,className:`mn-db-gallery-new`,onClick:f,children:[(0,p.jsx)(`span`,{style:{fontSize:20},children:`+`}),(0,p.jsx)(`span`,{children:h(`db.toolbar.new`,`New`)})]})]}),i&&(0,p.jsx)(`div`,{className:`mn-db-load-more-wrap`,children:(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn outline`,disabled:a,onClick:s,children:a?h(`common.loading`,`Loading…`):h(`db.loadMore`,`Load more`)})})]}),(0,p.jsx)(`div`,{className:`mn-db-status-bar`,children:(0,p.jsx)(`span`,{children:n.length<r?h(`db.rowsShowing`,`Showing ${n.length.toLocaleString()} of ${r.toLocaleString()} rows`,{shown:n.length.toLocaleString(),total:r.toLocaleString()}):h(r===1?`db.rowCountOne`:`db.rowCountMany`,`${r.toLocaleString()} ${r===1?`row`:`rows`}`,{total:r.toLocaleString()})})})]})}function ve({schema:e,view:t,rows:n,totalCount:r,hasMore:i,loadingMore:a,relationTargets:o={},onLoadMore:s,onUpdateCell:c,onCreateOption:l,onOpenRow:u,onCreateRow:f,t:m}){let h=(e,t,n)=>m?m(e,n):t,g=(0,d.useMemo)(()=>[...e.properties].sort((e,t)=>e.sortOrder-t.sortOrder),[e.properties]),_=(0,d.useMemo)(()=>{let e=t?.config?.cardPropertyIds;return e&&e.length>0?e.map(e=>g.find(t=>t.id===e)).filter(e=>!!e&&e.type!==`title`):g.filter(e=>e.type!==`title`).slice(0,4)},[g,t?.config?.cardPropertyIds]);return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)(`div`,{className:`mn-db-list-scroll`,children:[n.length===0?(0,p.jsx)(`div`,{className:`mn-db-empty`,children:h(`db.noItems`,`No items yet. Click "+ New" to add one.`)}):n.map(e=>(0,p.jsxs)(`div`,{className:`mn-db-list-row`,onClick:()=>u(e.pageId,`peek`),children:[(0,p.jsxs)(`div`,{className:`mn-db-list-left`,children:[(0,p.jsx)(`span`,{style:{fontSize:15,flexShrink:0},children:e.icon||`📄`}),(0,p.jsx)(`span`,{className:`mn-db-list-title`,children:e.title||h(`page.untitled`,`Untitled`)})]}),(0,p.jsxs)(`div`,{className:`mn-db-list-right`,children:[_.map(t=>{let n=e.properties[t.id];return(n==null||n===``||Array.isArray(n)&&n.length===0)&&t.type!==`checkbox`?null:(0,p.jsx)(fe,{property:t,row:e,value:n,compact:!0,readOnly:t.type!==`checkbox`,relationTargets:t.type===`relation`?o[t.id]:void 0,onChange:n=>c(e,t,n),onCreateOption:l,onOpenRow:u,t:m},t.id)}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-cell-open-btn`,onClick:t=>{t.stopPropagation(),u(e.pageId,`peek`)},children:h(`db.open`,`Open`)})]})]},e.pageId)),(0,p.jsxs)(`button`,{type:`button`,className:`mn-db-table-new-row`,style:{borderBottom:`none`,marginTop:4,borderRadius:6},onClick:f,children:[(0,p.jsx)(`span`,{children:`+`}),(0,p.jsx)(`span`,{children:h(`db.toolbar.new`,`New`)})]}),i&&(0,p.jsx)(`div`,{className:`mn-db-load-more-wrap`,children:(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn outline`,disabled:a,onClick:s,children:a?h(`common.loading`,`Loading…`):h(`db.loadMore`,`Load more`)})})]}),(0,p.jsx)(`div`,{className:`mn-db-status-bar`,children:(0,p.jsx)(`span`,{children:n.length<r?h(`db.rowsShowing`,`Showing ${n.length.toLocaleString()} of ${r.toLocaleString()} rows`,{shown:n.length.toLocaleString(),total:r.toLocaleString()}):h(r===1?`db.rowCountOne`:`db.rowCountMany`,`${r.toLocaleString()} ${r===1?`row`:`rows`}`,{total:r.toLocaleString()})})})]})}let ye=Object.freeze([`none`,`count_all`,`count_values`,`count_unique`,`count_empty`,`count_not_empty`,`percent_empty`,`percent_not_empty`,`sum`,`average`,`median`,`min`,`max`,`range`,`checked`,`unchecked`,`percent_checked`,`earliest`,`latest`]),be=new Set(ye);function xe(e,t){let n=String(e?.type??``);if(n===`title`)return t?.title;if(n===`created_time`)return t?.createdAt;if(n===`updated_time`)return t?.updatedAt;let r=t?.properties;if(r&&typeof r==`object`)return r[String(e?.id??``)]}function Se(e){return e==null?!0:typeof e==`string`?e.trim()===``:typeof e==`number`?Number.isNaN(e):Array.isArray(e)?e.every(e=>Se(e)):e instanceof Date?Number.isNaN(e.getTime()):typeof e==`object`?`start`in e?Se(e.start):Object.keys(e).length===0:!1}function Ce(e,t=[]){if(Array.isArray(e))for(let n of e)Ce(n,t);else t.push(e);return t}function z(e){if(e==null)return`null`;if(e instanceof Date)return`date:${e.toISOString()}`;switch(typeof e){case`string`:return`string:${e}`;case`number`:return`number:${Object.is(e,-0)?`0`:String(e)}`;case`boolean`:return`boolean:${e}`;case`object`:return Array.isArray(e)?`array:[${e.map(z).join(`,`)}]`:`object:{${Object.keys(e).sort().map(t=>`${JSON.stringify(t)}:${z(e[t])}`).join(`,`)}}`;default:return`${typeof e}:${String(e)}`}}function we(e){if(typeof e==`number`)return Number.isFinite(e)?e:null;if(typeof e==`boolean`)return+!!e;if(typeof e==`string`){let t=e.trim();if(!t)return null;let n=Number(t);return Number.isFinite(n)?n:null}return null}function Te(e){if(e==null||e===``)return null;if(typeof e==`number`)return Number.isFinite(e)?e:null;if(e instanceof Date){let t=e.getTime();return Number.isFinite(t)?t:null}if(typeof e==`string`){let t=e.trim();if(!t)return null;if(/^-?\d+(?:\.\d+)?$/.test(t)){let e=Number(t);return Number.isFinite(e)?e:null}let n=Date.parse(t);return Number.isFinite(n)?n:null}return typeof e==`object`&&!Array.isArray(e)&&`start`in e?Te(e.start):null}function B(e,t){return typeof e==`string`&&/^\d{4}-\d{2}-\d{2}$/.test(e.trim())?e.trim():e&&typeof e==`object`&&!Array.isArray(e)&&`start`in e?B(e.start,t):new Date(t).toISOString()}function Ee(e,t){return!Number.isFinite(t)||t<=0?0:Math.round(e/t*100)}function De(e,t){if(Array.isArray(e))return e.map(e=>De(e,t));if(e==null)return e;if(typeof e==`object`)return typeof e.label==`string`?e.label:typeof e.id==`string`?De(e.id,t):e;if(!Array.isArray(t)||t.length===0)return e;let n=t.find(t=>t&&(t.id===e||t.label===e));return n&&typeof n.label==`string`?n.label:e}function V(e,t){if(!Number.isFinite(e))return``;if(t===`percent`)return`${Number((e*100).toFixed(2))}%`;if(t===`currency`)try{return new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`,maximumFractionDigits:2}).format(e)}catch{return`$${e.toFixed(2)}`}return new Intl.NumberFormat(`en-US`,{maximumFractionDigits:2}).format(e)}function Oe(e,t,n){if(n===`none`||!be.has(n))return{value:null,formatted:``};let r=Array.isArray(t)?t:[],i=String(e?.type??``),a=Array.isArray(e?.options)?e.options:[],o=r.map(t=>xe(e??{},t));if(n===`count_all`)return{value:r.length,formatted:String(r.length)};let s=o.filter(e=>!Se(e)),c=[];for(let e of o)if(!Se(e))for(let t of Ce(e))Se(t)||c.push(t);if(n===`count_values`)return{value:s.length,formatted:String(s.length)};if(n===`count_empty`){let e=r.length-s.length;return{value:e,formatted:String(e)}}if(n===`count_not_empty`)return{value:s.length,formatted:String(s.length)};if(n===`count_unique`){let e=c.map(e=>i===`select`||i===`multi_select`||i===`status`?De(e,a):e),t=new Set(e.map(z)).size;return{value:t,formatted:String(t)}}if(n===`percent_empty`){let e=Ee(r.length-s.length,r.length);return{value:e,formatted:`${e}%`}}if(n===`percent_not_empty`){let e=Ee(s.length,r.length);return{value:e,formatted:`${e}%`}}if(n===`checked`||n===`unchecked`||n===`percent_checked`){let e=o.filter(e=>e===!0||e===1||e===`true`).length,t=r.length-e;if(n===`checked`)return{value:e,formatted:String(e)};if(n===`unchecked`)return{value:t,formatted:String(t)};let i=Ee(e,r.length);return{value:i,formatted:`${i}%`}}if(n===`earliest`||n===`latest`){let e=null;for(let t of c){let r=Te(t);r!==null&&(!e||(n===`earliest`?r<e.timestamp:r>e.timestamp))&&(e={raw:t,timestamp:r})}if(!e)return{value:null,formatted:``};let t=B(e.raw,e.timestamp);return{value:t,formatted:t}}if(n===`sum`||n===`average`||n===`median`||n===`min`||n===`max`||n===`range`){let t=[];for(let e of c){let n=we(e);n!==null&&t.push(n)}if(n===`sum`){let n=t.reduce((e,t)=>e+t,0);return{value:n,formatted:V(n,e?.numberFormat)}}if(t.length===0)return{value:null,formatted:``};if(n===`average`){let n=t.reduce((e,t)=>e+t,0)/t.length;return{value:n,formatted:V(n,e?.numberFormat)}}if(n===`median`){let n=[...t].sort((e,t)=>e-t),r=Math.floor(n.length/2),i=n.length%2==1?n[r]:(n[r-1]+n[r])/2;return{value:i,formatted:V(i,e?.numberFormat)}}if(n===`min`){let n=Math.min(...t);return{value:n,formatted:V(n,e?.numberFormat)}}if(n===`max`){let n=Math.max(...t);return{value:n,formatted:V(n,e?.numberFormat)}}let r=Math.max(...t)-Math.min(...t);return{value:r,formatted:V(r,e?.numberFormat)}}return{value:null,formatted:``}}let ke={none:`None`,count_all:`Count all`,count_values:`Count values`,count_unique:`Count unique`,count_empty:`Count empty`,count_not_empty:`Count not empty`,percent_empty:`Percent empty`,percent_not_empty:`Percent not empty`,sum:`Sum`,average:`Average`,median:`Median`,min:`Min`,max:`Max`,range:`Range`,checked:`Checked`,unchecked:`Unchecked`,percent_checked:`Percent checked`,earliest:`Earliest`,latest:`Latest`};function Ae(e){if(e.width&&e.width>=84)return e.width;switch(e.type){case`title`:return 280;case`checkbox`:return 92;case`number`:return 120;case`date`:return 138;case`created_time`:case`updated_time`:return 164;case`select`:case`status`:return 148;default:return 172}}function je({schema:e,view:t,rows:n,totalCount:r,hasMore:i,loadingMore:a,relationTargets:o={},onLoadMore:s,onUpdateCell:c,onCreateOption:l,onOpenRow:u,onCreateRow:f,onSortColumn:m,onResizeColumn:h,onChangeAggregation:g,t:_}){let v=(e,t,n)=>_?_(e,n):t,y=(0,d.useRef)(null),[b,x]=(0,d.useState)(0),[S,C]=(0,d.useState)(480),[ee,w]=(0,d.useState)({}),[T,E]=(0,d.useState)(null),D=(0,d.useRef)(!1),O=(0,d.useRef)(null),k=(0,d.useMemo)(()=>{let n=[...e.properties].sort((e,t)=>e.sortOrder-t.sortOrder),r=t?.config?.visiblePropertyIds;if(!r||r.length===0)return n;let i=new Set(r);return n.filter(e=>e.type===`title`||i.has(e.id))},[e.properties,t?.config?.visiblePropertyIds]),te=(0,d.useCallback)(e=>{if(ee[e.id]!==void 0)return ee[e.id];let n=t?.config?.columnWidths?.[e.id];return typeof n==`number`&&n>=84?n:Ae(e)},[ee,t?.config?.columnWidths]),A=(0,d.useMemo)(()=>{let e=new Map;for(let n of t?.config?.sorts??[])e.set(n.propertyId,n.direction);return e},[t?.config?.sorts]);(0,d.useEffect)(()=>{let e=y.current;if(!e)return;let t=()=>C(e.clientHeight||480);if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,d.useEffect)(()=>{a||(D.current=!1)},[a,n.length]);let ne=(0,d.useCallback)(()=>{let e=y.current;e&&O.current===null&&(O.current=window.requestAnimationFrame(()=>{O.current=null;let t=e.scrollTop;x(t),i&&!a&&!D.current&&e.scrollHeight-(t+e.clientHeight)<432&&(D.current=!0,s())}))},[i,a,s]);(0,d.useEffect)(()=>()=>{O.current!==null&&window.cancelAnimationFrame(O.current)},[]);let N=(0,d.useCallback)((e,t)=>{e.preventDefault(),e.stopPropagation();let n=e.clientX,r=te(t);E(t.id);let i=e=>{let i=Math.max(84,Math.round(r+(e.clientX-n)));w(e=>({...e,[t.id]:i}))},a=e=>{window.removeEventListener(`mousemove`,i),window.removeEventListener(`mouseup`,a),E(null);let o=Math.max(84,Math.round(r+(e.clientX-n)));w(e=>{let n={...e};return delete n[t.id],n}),h(t.id,o)};window.addEventListener(`mousemove`,i),window.addEventListener(`mouseup`,a)},[te,h]),P=k.reduce((e,t)=>e+te(t),0),re=Math.max(0,Math.floor(b/36)-12),ie=Math.ceil(S/36)+24,F=Math.min(n.length,re+ie),ae=re*36,oe=Math.max(0,(n.length-F)*36),se=n.slice(re,F);return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`div`,{ref:y,className:`mn-db-table-scroll`,onScroll:ne,children:(0,p.jsxs)(`div`,{className:`mn-db-table-inner`,style:{minWidth:Math.max(P,1)},children:[(0,p.jsx)(`div`,{className:`mn-db-table-head`,children:k.map(e=>{let t=te(e),n=A.get(e.id),r=j[e.type];return(0,p.jsxs)(`div`,{className:`mn-db-th`,style:{width:t},onClick:()=>m(e.id),title:v(`db.sortColumnHint`,`${e.name} (${M(e.type,_)}) — click to sort`,{name:e.name,type:M(e.type,_)}),children:[(0,p.jsx)(`span`,{style:{fontSize:11.5,opacity:.72,flexShrink:0},children:r.icon}),(0,p.jsx)(`span`,{className:`mn-db-th-label`,children:e.name}),n&&(0,p.jsx)(`span`,{className:`mn-db-th-sort`,children:n===`asc`?`↑`:`↓`}),(0,p.jsx)(`div`,{className:`mn-db-col-resizer${T===e.id?` dragging`:``}`,onMouseDown:t=>N(t,e),onClick:e=>e.stopPropagation()})]},e.id)})}),ae>0&&(0,p.jsx)(`div`,{style:{height:ae,flexShrink:0}}),se.map(e=>(0,p.jsx)(`div`,{className:`mn-db-table-row`,children:k.map(t=>{let n=te(t),r=t.type===`title`?e.title:e.properties[t.id];return(0,p.jsx)(`div`,{className:`mn-db-td`,style:{width:n},children:(0,p.jsx)(fe,{property:t,row:e,value:r,showOpenButton:t.type===`title`,relationTargets:t.type===`relation`?o[t.id]:void 0,onChange:n=>c(e,t,n),onCreateOption:l,onOpenRow:u,t:_})},t.id)})},e.pageId)),oe>0&&(0,p.jsx)(`div`,{style:{height:oe,flexShrink:0}}),(0,p.jsx)(`div`,{className:`mn-db-table-footer`,role:`row`,children:k.map(e=>{let r=te(e),i=t?.config?.columnAggregations?.[e.id]??`none`,a=Oe(e,n,i);return(0,p.jsxs)(`div`,{className:`mn-db-agg-cell`,style:{width:r},children:[(0,p.jsx)(`select`,{className:`mn-db-agg-select`,value:i,title:v(`db.agg.summary`,`Column summary`),"aria-label":`${e.name} — ${v(`db.agg.summary`,`Column summary`)}`,onChange:t=>g?.(e.id,t.target.value),children:ye.map(e=>(0,p.jsx)(`option`,{value:e,children:v(`db.agg.${e}`,ke[e]??e)},e))}),(0,p.jsx)(`span`,{className:`mn-db-agg-value`,title:a.formatted,children:a.formatted})]},e.id)})}),n.length===0&&(0,p.jsx)(`div`,{className:`mn-db-empty`,style:{padding:`28px 16px`},children:v(`db.noRows`,`No rows yet. Click "+ New" to create your first item.`)}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-db-table-new-row`,onClick:f,children:[(0,p.jsx)(`span`,{children:`+`}),(0,p.jsx)(`span`,{children:v(`db.toolbar.new`,`New`)})]})]})}),(0,p.jsxs)(`div`,{className:`mn-db-status-bar`,children:[(0,p.jsx)(`span`,{children:n.length<r?v(`db.rowsShowing`,`Showing ${n.length.toLocaleString()} of ${r.toLocaleString()} rows`,{shown:n.length.toLocaleString(),total:r.toLocaleString()}):v(r===1?`db.rowCountOne`:`db.rowCountMany`,`${r.toLocaleString()} ${r===1?`row`:`rows`}`,{total:r.toLocaleString()})}),i&&(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm outline`,disabled:a,onClick:s,children:a?v(`common.loading`,`Loading…`):v(`db.loadMore`,`Load more`)})]})]})}let Me=Object.freeze([`count_all`,`count_values`,`count_unique`,`count_empty`,`count_not_empty`,`percent_empty`,`percent_not_empty`,`sum`,`average`,`min`,`max`,`show_original`,`show_unique`]);new Set(Me);let Ne={table:{icon:`⊞`,label:`Table`},board:{icon:`◫`,label:`Board`},gallery:{icon:`▦`,label:`Gallery`},list:{icon:`☰`,label:`List`},calendar:{icon:`📅`,label:`Calendar`}},Pe=[`text`,`number`,`select`,`multi_select`,`status`,`date`,`checkbox`,`url`,`relation`,`created_time`,`updated_time`,`ai_autofill`,`formula`,`rollup`],Fe={count_all:`Count all`,count_values:`Count values`,count_unique:`Count unique`,count_empty:`Count empty`,count_not_empty:`Count not empty`,percent_empty:`Percent empty`,percent_not_empty:`Percent not empty`,sum:`Sum`,average:`Average`,min:`Min`,max:`Max`,show_original:`Show original`,show_unique:`Show unique`};function Ie({schema:e,activeView:t,search:n,availableDatabases:r,onSearchChange:i,onSelectView:a,onCreateView:o,onRenameView:s,onDeleteView:c,onUpdateViewConfig:l,onUpdateProperties:u,onCreateRow:f,onOpenDatabasesPicker:m,t:h}){let g=(e,t,n)=>h?h(e,n):t,_=e=>g(`db.view.${e}`,Ne[e].label),v=(0,d.useRef)(null),y=(0,d.useRef)(null),b=(0,d.useRef)(null),x=(0,d.useRef)(null),[S,C]=(0,d.useState)(null),[ee,w]=(0,d.useState)(null),[T,E]=(0,d.useState)(null),[D,O]=(0,d.useState)(``),[k,te]=(0,d.useState)(`props`),[N,P]=(0,d.useState)(null),[re,ie]=(0,d.useState)(null),[ae,se]=(0,d.useState)(``),[ce,le]=(0,d.useState)(`text`),[ue,fe]=(0,d.useState)(``),pe=[...e.views].sort((e,t)=>e.sortOrder-t.sortOrder),I=[...e.properties].sort((e,t)=>e.sortOrder-t.sortOrder),me=t?.config??{filters:[],filterCombinator:`and`,sorts:[]},L=me.filters??[],R=me.sorts??[],he=me.visiblePropertyIds??I.map(e=>e.id),ge=me.cardPropertyIds??I.filter(e=>e.type!==`title`).slice(0,4).map(e=>e.id),_e=I.filter(e=>e.type===`status`||e.type===`select`),ve=I.filter(e=>e.type===`relation`),ye=I.filter(e=>e.type===`date`),be=e=>{e===`props`&&m?.(),C(t=>t===e?null:e)},xe=()=>{let e=I.find(e=>e.type!==`title`)??I[0];if(!e)return;let t=F(e.type),n={id:ne(`flt`),propertyId:e.id,op:t[0],value:e.type===`checkbox`||``};l({filters:[...L,n]})},Se=(e,t)=>{l({filters:L.map(n=>n.id===e?{...n,...t}:n)})},Ce=e=>{l({filters:L.filter(t=>t.id!==e)})},z=()=>{let e=I.find(e=>!R.some(t=>t.propertyId===e.id))??I[0];e&&l({sorts:[...R,{propertyId:e.id,direction:`asc`}]})},we=(e,t)=>{l({sorts:R.map((n,r)=>r===e?{...n,...t}:n)})},Te=(e,t)=>{let n=e+t;if(n<0||n>=R.length)return;let r=[...R],[i]=r.splice(e,1);r.splice(n,0,i),l({sorts:r})},B=e=>{l({sorts:R.filter((t,n)=>n!==e)})},Ee=e=>{let t=I.find(t=>t.id===e);t&&t.type!==`title`&&l({visiblePropertyIds:he.includes(e)?he.filter(t=>t!==e):[...he,e]})},De=e=>{l({cardPropertyIds:ge.includes(e)?ge.filter(t=>t!==e):[...ge,e]})},V=(e,t)=>{let n=I.findIndex(t=>t.id===e),r=n+t;if(n<0||r<0||r>=I.length)return;let i=[...I],[a]=i.splice(n,1);i.splice(r,0,a),u(i.map((e,t)=>({...e,sortOrder:t})))},Oe=(e,t)=>{u(I.map(n=>n.id===e?{...n,...t}:n))},ke=e=>{let t=I.find(t=>t.id===e);t&&t.type!==`title`&&(u(I.filter(t=>t.id!==e).map((e,t)=>({...e,sortOrder:t}))),N===e&&P(null))},Ae=()=>{let t=ae.trim()||M(ce,h),n={id:ne(`prop`),name:t,type:ce,sortOrder:I.length,width:ce===`checkbox`?96:ce===`number`?120:168};if(ce===`select`||ce===`multi_select`)n.options=[{id:ne(`opt`),label:g(`db.toolbar.defaultOption1`,`Option 1`),color:`blue`},{id:ne(`opt`),label:g(`db.toolbar.defaultOption2`,`Option 2`),color:`green`}];else if(ce===`status`){let e={id:ne(`opt`),label:g(`db.toolbar.statusNotStarted`,`Not started`),color:`gray`},t={id:ne(`opt`),label:g(`db.toolbar.statusInProgress`,`In progress`),color:`blue`},r={id:ne(`opt`),label:g(`db.toolbar.statusDone`,`Done`),color:`green`};n.options=[e,t,r],n.statusGroups=[{id:`todo`,label:g(`db.toolbar.statusGroupTodo`,`To-do`),optionIds:[e.id]},{id:`in_progress`,label:g(`db.toolbar.statusGroupInProgress`,`In progress`),optionIds:[t.id]},{id:`complete`,label:g(`db.toolbar.statusGroupComplete`,`Complete`),optionIds:[r.id]}]}else ce===`number`?n.numberFormat=`plain`:ce===`relation`?n.relationDatabaseId=r.find(t=>t.id!==e.id)?.id??null:ce===`formula`?n.formulaExpression=``:ce===`rollup`&&(n.relationPropertyId=I.find(e=>e.type===`relation`)?.id??null,n.targetPropertyId=null,n.rollupFunction=`count_all`);u([...I,n]),he.includes(n.id)||l({visiblePropertyIds:[...he,n.id]}),se(``),P(n.id)},je=e=>{let t=ue.trim();if(!t)return;let n=e.options??[],r=A[(n.length+1)%A.length],i={id:ne(`opt`),label:t,color:r},a={options:[...n,i]};e.type===`status`&&e.statusGroups&&e.statusGroups.length>0&&(a.statusGroups=e.statusGroups.map((e,t)=>t===0?{...e,optionIds:[...e.optionIds,i.id]}:e)),Oe(e.id,a),fe(``)},Ie=(e,t,n)=>{let r=(e.options??[]).map(e=>e.id===t?{...e,...n}:e);Oe(e.id,{options:r})},Le=(e,t)=>{let n={options:(e.options??[]).filter(e=>e.id!==t)};e.statusGroups&&(n.statusGroups=e.statusGroups.map(e=>({...e,optionIds:e.optionIds.filter(e=>e!==t)}))),Oe(e.id,n)},Re=()=>{if(T){let e=D.trim();e&&s(T,e)}E(null)};return(0,p.jsxs)(`div`,{className:`mn-db-toolbar`,children:[(0,p.jsxs)(`div`,{className:`mn-db-view-tabs`,children:[pe.map(e=>{let n=t?.id===e.id,r=Ne[e.type];return T===e.id?(0,p.jsx)(`input`,{type:`text`,className:`mn-db-input`,style:{width:120,height:26,margin:`4px 2px`},autoFocus:!0,value:D,onChange:e=>O(e.target.value),onBlur:Re,onKeyDown:e=>{e.key===`Enter`&&Re(),e.key===`Escape`&&E(null)}},e.id):(0,p.jsxs)(`button`,{type:`button`,className:`mn-db-view-tab${n?` active`:``}`,onClick:()=>a(e.id),onDoubleClick:()=>{E(e.id),O(e.name)},children:[(0,p.jsx)(`span`,{style:{fontSize:12,opacity:.8},children:r.icon}),(0,p.jsx)(`span`,{children:e.name}),(0,p.jsx)(`span`,{className:`mn-db-view-tab-more`,onClick:t=>{t.stopPropagation(),w({view:e,el:t.currentTarget})},children:`⋯`})]},e.id)}),(0,p.jsx)(`button`,{ref:v,type:`button`,className:`mn-db-btn sm`,style:{marginLeft:2},title:g(`db.toolbar.addView`,`Add view`),onClick:()=>be(`addView`),children:g(`db.toolbar.viewBtn`,`+ View`)})]}),(0,p.jsxs)(`div`,{className:`mn-db-toolbar-controls`,children:[(0,p.jsxs)(`button`,{ref:y,type:`button`,className:`mn-db-btn sm${L.length>0?` active`:``}`,onClick:()=>be(`filter`),children:[(0,p.jsx)(`span`,{children:g(`db.toolbar.filter`,`Filter`)}),L.length>0&&(0,p.jsx)(`span`,{className:`mn-db-badge`,children:L.length})]}),(0,p.jsxs)(`button`,{ref:b,type:`button`,className:`mn-db-btn sm${R.length>0?` active`:``}`,onClick:()=>be(`sort`),children:[(0,p.jsx)(`span`,{children:g(`db.toolbar.sort`,`Sort`)}),R.length>0&&(0,p.jsx)(`span`,{className:`mn-db-badge`,children:R.length})]}),(0,p.jsx)(`button`,{ref:x,type:`button`,className:`mn-db-btn sm${S===`props`?` active`:``}`,onClick:()=>be(`props`),children:(0,p.jsx)(`span`,{children:g(`db.toolbar.properties`,`Properties`)})}),(0,p.jsxs)(`div`,{className:`mn-db-search-wrap`,children:[(0,p.jsx)(`span`,{className:`mn-db-search-icon`,children:`⌕`}),(0,p.jsx)(`input`,{type:`text`,className:`mn-db-search-input`,placeholder:g(`db.toolbar.searchPlaceholder`,`Search…`),value:n,onChange:e=>i(e.target.value)}),n&&(0,p.jsx)(`button`,{type:`button`,className:`mn-db-search-clear`,"aria-label":g(`db.toolbar.clearSearch`,`Clear search`),onClick:()=>i(``),children:`✕`})]}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-db-btn primary sm`,onClick:f,children:[`+ `,g(`db.toolbar.new`,`New`)]})]}),ee&&(0,p.jsxs)(de,{anchorEl:ee.el,minWidth:160,maxWidth:220,onClose:()=>w(null),children:[(0,p.jsx)(`button`,{type:`button`,className:`mn-db-menu-item`,onClick:()=>{E(ee.view.id),O(ee.view.name),w(null)},children:g(`db.toolbar.renameView`,`Rename view`)}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-menu-item`,onClick:()=>{o(ee.view.type,g(`db.toolbar.viewCopySuffix`,`${ee.view.name} copy`,{name:ee.view.name})),w(null)},children:g(`db.toolbar.duplicateView`,`Duplicate view`)}),pe.length>1&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`div`,{className:`mn-db-menu-sep`}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-menu-item danger`,onClick:()=>{c(ee.view.id),w(null)},children:g(`db.toolbar.deleteView`,`Delete view`)})]})]}),S===`addView`&&(0,p.jsxs)(de,{anchorEl:v.current,minWidth:170,maxWidth:220,onClose:()=>C(null),children:[(0,p.jsx)(`div`,{className:`mn-db-menu-label`,children:g(`db.toolbar.addView`,`Add view`)}),[`table`,`board`,`gallery`,`list`,`calendar`].map(e=>(0,p.jsxs)(`button`,{type:`button`,className:`mn-db-menu-item`,onClick:()=>{o(e,_(e)),C(null)},children:[(0,p.jsx)(`span`,{style:{width:18,textAlign:`center`},children:Ne[e].icon}),(0,p.jsx)(`span`,{children:_(e)})]},e))]}),S===`filter`&&(0,p.jsxs)(de,{anchorEl:y.current,minWidth:360,maxWidth:460,onClose:()=>C(null),children:[(0,p.jsxs)(`div`,{className:`mn-db-popover-head`,children:[(0,p.jsx)(`span`,{children:g(`db.toolbar.filters`,`Filters`)}),(0,p.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:6},children:[(0,p.jsxs)(`div`,{className:`mn-db-combinator`,children:[(0,p.jsx)(`button`,{type:`button`,className:me.filterCombinator===`or`?``:`active`,onClick:()=>l({filterCombinator:`and`}),children:g(`db.toolbar.and`,`AND`)}),(0,p.jsx)(`button`,{type:`button`,className:me.filterCombinator===`or`?`active`:``,onClick:()=>l({filterCombinator:`or`}),children:g(`db.toolbar.or`,`OR`)})]}),L.length>0&&(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm danger`,onClick:()=>l({filters:[]}),children:g(`db.toolbar.clear`,`Clear`)})]})]}),L.length===0?(0,p.jsx)(`div`,{style:{padding:`8px 4px`,opacity:.65,fontSize:12},children:g(`db.toolbar.noFilters`,`No active filters. Add a rule to narrow rows.`)}):L.map(e=>{let t=I.find(t=>t.id===e.propertyId)??I[0];if(!t)return null;let n=F(t.type),r=e.op===`is_empty`||e.op===`is_not_empty`;return(0,p.jsxs)(`div`,{className:`mn-db-rule-row`,children:[(0,p.jsx)(`select`,{className:`mn-db-select`,value:t.id,onChange:t=>{let n=I.find(e=>e.id===t.target.value);if(!n)return;let r=F(n.type);Se(e.id,{propertyId:n.id,op:r[0],value:n.type===`checkbox`||``})},children:I.map(e=>(0,p.jsx)(`option`,{value:e.id,children:e.name},e.id))}),(0,p.jsx)(`select`,{className:`mn-db-select`,style:{maxWidth:122},value:e.op,onChange:t=>Se(e.id,{op:t.target.value}),children:n.map(e=>(0,p.jsx)(`option`,{value:e,children:oe(e,h)},e))}),!r&&(t.type===`checkbox`?(0,p.jsxs)(`select`,{className:`mn-db-select`,style:{maxWidth:92},value:String(!!e.value),onChange:t=>Se(e.id,{value:t.target.value===`true`}),children:[(0,p.jsx)(`option`,{value:`true`,children:g(`db.toolbar.checked`,`Checked`)}),(0,p.jsx)(`option`,{value:`false`,children:g(`db.toolbar.unchecked`,`Unchecked`)})]}):t.type===`select`||t.type===`status`||t.type===`multi_select`?(0,p.jsxs)(`select`,{className:`mn-db-select`,value:typeof e.value==`string`?e.value:``,onChange:t=>Se(e.id,{value:t.target.value}),children:[(0,p.jsx)(`option`,{value:``,children:g(`db.toolbar.selectOption`,`Select…`)}),(t.options??[]).map(e=>(0,p.jsx)(`option`,{value:e.id,children:e.label},e.id))]}):(0,p.jsx)(`input`,{type:t.type===`number`?`number`:t.type===`date`?`date`:`text`,className:`mn-db-input`,placeholder:g(`db.toolbar.valuePlaceholder`,`Value…`),value:e.value===null||e.value===void 0?``:String(e.value),onChange:n=>Se(e.id,{value:t.type===`number`?n.target.value===``?``:Number(n.target.value):n.target.value})})),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,title:g(`db.toolbar.removeRule`,`Remove rule`),onClick:()=>Ce(e.id),children:`✕`})]},e.id)}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm`,style:{marginTop:4},onClick:xe,children:g(`db.toolbar.addFilterRule`,`+ Add filter rule`)})]}),S===`sort`&&(0,p.jsxs)(de,{anchorEl:b.current,minWidth:310,maxWidth:380,onClose:()=>C(null),children:[(0,p.jsxs)(`div`,{className:`mn-db-popover-head`,children:[(0,p.jsx)(`span`,{children:g(`db.toolbar.sort`,`Sort`)}),R.length>0&&(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm danger`,onClick:()=>l({sorts:[]}),children:g(`db.toolbar.clear`,`Clear`)})]}),R.length===0?(0,p.jsx)(`div`,{style:{padding:`8px 4px`,opacity:.65,fontSize:12},children:g(`db.toolbar.noSorts`,`No active sorts. Add a sort rule to order rows.`)}):R.map((e,t)=>(0,p.jsxs)(`div`,{className:`mn-db-rule-row`,children:[(0,p.jsx)(`select`,{className:`mn-db-select`,value:e.propertyId,onChange:e=>we(t,{propertyId:e.target.value}),children:I.map(e=>(0,p.jsx)(`option`,{value:e.id,children:e.name},e.id))}),(0,p.jsxs)(`select`,{className:`mn-db-select`,style:{maxWidth:112},value:e.direction,onChange:e=>we(t,{direction:e.target.value}),children:[(0,p.jsx)(`option`,{value:`asc`,children:g(`db.toolbar.ascending`,`Ascending`)}),(0,p.jsx)(`option`,{value:`desc`,children:g(`db.toolbar.descending`,`Descending`)})]}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,disabled:t===0,title:g(`db.toolbar.moveUp`,`Move up`),onClick:()=>Te(t,-1),children:`↑`}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,disabled:t===R.length-1,title:g(`db.toolbar.moveDown`,`Move down`),onClick:()=>Te(t,1),children:`↓`}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,title:g(`db.toolbar.removeSort`,`Remove sort`),onClick:()=>B(t),children:`✕`})]},`${e.propertyId}-${t}`)),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm`,style:{marginTop:4},onClick:z,children:g(`db.toolbar.addSort`,`+ Add sort`)})]}),S===`props`&&(0,p.jsxs)(de,{anchorEl:x.current,minWidth:310,maxWidth:370,onClose:()=>{C(null),ie(null)},children:[(0,p.jsxs)(`div`,{className:`mn-db-popover-tabs`,children:[(0,p.jsx)(`button`,{type:`button`,className:`mn-db-popover-tab${k===`props`?` active`:``}`,onClick:()=>te(`props`),children:g(`db.toolbar.properties`,`Properties`)}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-popover-tab${k===`view`?` active`:``}`,onClick:()=>te(`view`),children:g(`db.toolbar.viewOptions`,`View options`)})]}),k===`props`?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`div`,{className:`mn-db-prop-list`,children:I.map((e,t)=>{let n=e.type===`title`||he.includes(e.id),i=N===e.id,a=j[e.type];return(0,p.jsxs)(`div`,{children:[(0,p.jsxs)(`div`,{className:`mn-db-prop-row`,children:[(0,p.jsx)(`input`,{type:`checkbox`,className:`mn-db-checkbox`,checked:n,disabled:e.type===`title`,title:e.type===`title`?g(`db.toolbar.titleAlwaysVisible`,`Title is always visible`):g(`db.toolbar.toggleVisibility`,`Toggle visibility`),onChange:()=>Ee(e.id)}),(0,p.jsx)(`span`,{style:{fontSize:12,opacity:.7,width:16,textAlign:`center`},children:a.icon}),(0,p.jsx)(`span`,{className:`mn-db-prop-name`,style:{cursor:`pointer`},onClick:()=>P(i?null:e.id),children:e.name}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,disabled:t===0,onClick:()=>V(e.id,-1),title:g(`db.toolbar.moveUp`,`Move up`),children:`↑`}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,disabled:t===I.length-1,onClick:()=>V(e.id,1),title:g(`db.toolbar.moveDown`,`Move down`),children:`↓`}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon${i?` active`:``}`,onClick:()=>P(i?null:e.id),title:g(`db.toolbar.editProperty`,`Edit property`),children:`✎`})]}),i&&(0,p.jsxs)(`div`,{style:{padding:`8px 10px`,margin:`2px 0 6px 8px`,borderLeft:`2px solid var(--dsw-alias-line-l1, rgba(0,0,0,0.1))`,display:`flex`,flexDirection:`column`,gap:6},children:[(0,p.jsxs)(`div`,{style:{display:`flex`,gap:6,alignItems:`center`},children:[(0,p.jsx)(`input`,{type:`text`,className:`mn-db-input`,style:{flex:1},value:e.name,onChange:t=>Oe(e.id,{name:t.target.value})}),(0,p.jsx)(`span`,{className:`mn-db-prop-type-badge`,children:M(e.type,h)})]}),e.type===`number`&&(0,p.jsxs)(`select`,{className:`mn-db-select`,value:e.numberFormat??`plain`,onChange:t=>Oe(e.id,{numberFormat:t.target.value}),children:[(0,p.jsx)(`option`,{value:`plain`,children:g(`db.toolbar.numberPlain`,`Plain number`)}),(0,p.jsx)(`option`,{value:`percent`,children:g(`db.toolbar.numberPercent`,`Percent (%)`)}),(0,p.jsx)(`option`,{value:`currency`,children:g(`db.toolbar.numberCurrency`,`Currency ($)`)})]}),e.type===`relation`&&(0,p.jsxs)(`select`,{className:`mn-db-select`,value:e.relationDatabaseId??``,onChange:t=>Oe(e.id,{relationDatabaseId:t.target.value||null}),children:[(0,p.jsx)(`option`,{value:``,children:g(`db.toolbar.selectTargetDb`,`Select target database…`)}),r.map(e=>(0,p.jsxs)(`option`,{value:e.id,children:[e.icon?`${e.icon} `:``,e.title||g(`db.untitled`,`Untitled database`)]},e.id))]}),e.type===`formula`&&(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:g(`db.formula.expression`,`Formula expression`)}),(0,p.jsx)(`textarea`,{className:`mn-db-input`,rows:2,style:{width:`100%`,minHeight:48,resize:`vertical`,fontFamily:`ui-monospace, SFMono-Regular, Menlo, monospace`,fontSize:12},placeholder:g(`db.formula.placeholder`,`prop("Price") * prop("Qty")`),value:e.formulaExpression??``,onChange:t=>Oe(e.id,{formulaExpression:t.target.value})}),(0,p.jsx)(`div`,{style:{marginTop:3,fontSize:11.5,opacity:.6},children:g(`db.formula.hint`,`Reference properties with prop("Property name").`)})]}),e.type===`rollup`&&(0,p.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:6},children:[(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:g(`db.rollup.relationProperty`,`Relation property`)}),(0,p.jsxs)(`select`,{className:`mn-db-select`,style:{width:`100%`},value:e.relationPropertyId??``,onChange:t=>Oe(e.id,{relationPropertyId:t.target.value||null}),children:[(0,p.jsx)(`option`,{value:``,children:g(`db.rollup.selectRelation`,`Select a relation property…`)}),ve.map(e=>(0,p.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:g(`db.rollup.targetProperty`,`Target property`)}),(0,p.jsx)(`input`,{type:`text`,className:`mn-db-input`,style:{width:`100%`},placeholder:g(`db.rollup.targetPlaceholder`,`Target property id or title`),value:e.targetPropertyId??``,onChange:t=>Oe(e.id,{targetPropertyId:t.target.value.trim()?t.target.value:null})})]}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:g(`db.rollup.function`,`Rollup function`)}),(0,p.jsx)(`select`,{className:`mn-db-select`,style:{width:`100%`},value:e.rollupFunction??`count_all`,onChange:t=>Oe(e.id,{rollupFunction:t.target.value}),children:Me.map(e=>(0,p.jsx)(`option`,{value:e,children:g(`db.rollup.fn.${e}`,Fe[e]??e)},e))})]}),ve.length===0&&(0,p.jsx)(`div`,{style:{fontSize:11.5,opacity:.65},children:g(`db.rollup.noRelationProperty`,`Add a relation property first.`)})]}),(e.type===`select`||e.type===`multi_select`||e.type===`status`)&&(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:g(`db.toolbar.options`,`Options`)}),(e.options??[]).map(t=>(0,p.jsxs)(`div`,{children:[(0,p.jsxs)(`div`,{className:`mn-db-option-edit-row`,children:[(0,p.jsx)(`button`,{type:`button`,className:`mn-db-option-dot-btn`,title:g(`db.toolbar.changeColor`,`Change color`),onClick:()=>ie(re===t.id?null:t.id),children:(0,p.jsx)(`span`,{className:`mn-db-option-dot`,"data-db-color":t.color})}),(0,p.jsx)(`input`,{type:`text`,className:`mn-db-input`,style:{flex:1,height:24},value:t.label,onChange:n=>Ie(e,t.id,{label:n.target.value})}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,onClick:()=>Le(e,t.id),title:g(`db.toolbar.deleteOption`,`Delete option`),children:`✕`})]}),re===t.id&&(0,p.jsx)(`div`,{className:`mn-db-swatch-grid`,children:A.map(n=>(0,p.jsx)(`button`,{type:`button`,className:`mn-db-swatch${t.color===n?` selected`:``}`,"data-db-color":n,title:n,onClick:()=>{Ie(e,t.id,{color:n}),ie(null)}},n))})]},t.id)),(0,p.jsxs)(`div`,{style:{display:`flex`,gap:4,marginTop:4},children:[(0,p.jsx)(`input`,{type:`text`,className:`mn-db-input`,style:{flex:1,height:25},placeholder:g(`db.toolbar.newOptionPlaceholder`,`New option…`),value:ue,onChange:e=>fe(e.target.value),onKeyDown:t=>{t.key===`Enter`&&(t.preventDefault(),je(e))}}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm outline`,onClick:()=>je(e),children:g(`db.toolbar.add`,`Add`)})]})]}),e.type!==`title`&&(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm danger`,style:{alignSelf:`flex-start`},onClick:()=>ke(e.id),children:g(`db.toolbar.deleteProperty`,`Delete property`)})]})]},e.id)})}),(0,p.jsx)(`div`,{className:`mn-db-menu-sep`}),(0,p.jsx)(`div`,{className:`mn-db-menu-label`,children:g(`db.toolbar.addProperty`,`Add property`)}),(0,p.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:6,padding:`2px 4px`},children:[(0,p.jsx)(`input`,{type:`text`,className:`mn-db-input`,placeholder:g(`db.toolbar.propertyNamePlaceholder`,`Property name…`),value:ae,onChange:e=>se(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Ae())}}),(0,p.jsxs)(`div`,{style:{display:`flex`,gap:6},children:[(0,p.jsx)(`select`,{className:`mn-db-select`,style:{flex:1},value:ce,onChange:e=>le(e.target.value),children:Pe.map(e=>(0,p.jsxs)(`option`,{value:e,children:[j[e].icon,` `,M(e,h)]},e))}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn primary sm`,onClick:Ae,children:g(`db.toolbar.add`,`Add`)})]})]})]}):(0,p.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:10,padding:`2px 4px`},children:[t?.type===`board`&&(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:g(`db.toolbar.groupBy`,`Group by`)}),(0,p.jsxs)(`select`,{className:`mn-db-select`,style:{width:`100%`},value:me.groupByPropertyId??_e[0]?.id??``,onChange:e=>l({groupByPropertyId:e.target.value||null}),children:[_e.length===0&&(0,p.jsx)(`option`,{value:``,children:g(`db.toolbar.noGroupableProps`,`No status or select properties`)}),_e.map(e=>(0,p.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),t?.type===`gallery`&&(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:g(`db.toolbar.cardCover`,`Card cover`)}),(0,p.jsxs)(`select`,{className:`mn-db-select`,style:{width:`100%`},value:me.cardCoverSource??`page_cover`,onChange:e=>l({cardCoverSource:e.target.value}),children:[(0,p.jsx)(`option`,{value:`page_cover`,children:g(`db.toolbar.coverPage`,`Page cover`)}),(0,p.jsx)(`option`,{value:`first_image`,children:g(`db.toolbar.coverFirstImage`,`First image in page`)}),(0,p.jsx)(`option`,{value:`none`,children:g(`db.toolbar.coverNone`,`None`)})]})]}),t?.type===`calendar`&&(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:g(`db.calendar.dateProperty`,`Date property`)}),(0,p.jsxs)(`select`,{className:`mn-db-select`,style:{width:`100%`},value:me.datePropertyId??ye[0]?.id??``,onChange:e=>l({datePropertyId:e.target.value||null}),children:[ye.length===0&&(0,p.jsx)(`option`,{value:``,children:g(`db.calendar.noDateProperties`,`No date properties`)}),ye.map(e=>(0,p.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),(t?.type===`board`||t?.type===`gallery`||t?.type===`list`)&&(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:g(`db.toolbar.cardRowProps`,`Card / row properties`)}),(0,p.jsx)(`div`,{className:`mn-db-prop-list`,children:I.filter(e=>e.type!==`title`).map(e=>{let t=ge.includes(e.id);return(0,p.jsxs)(`label`,{className:`mn-db-prop-row`,style:{cursor:`pointer`},children:[(0,p.jsx)(`input`,{type:`checkbox`,className:`mn-db-checkbox`,checked:t,onChange:()=>De(e.id)}),(0,p.jsx)(`span`,{style:{fontSize:12,opacity:.7},children:j[e.type].icon}),(0,p.jsx)(`span`,{className:`mn-db-prop-name`,children:e.name})]},e.id)})})]}),t?.type===`table`&&(0,p.jsx)(`div`,{style:{opacity:.7,fontSize:12},children:g(`db.toolbar.tableHint`,`Click column headers to sort, drag the right edge of headers to resize, and toggle visibility in the Properties tab.`)})]})]})]})}function Le({databaseId:e,t,embedded:n=!1,isLinked:r=!1,initialViewId:i=null,availableDatabases:a,refreshKey:o=0,className:s,onOpenRow:c,onOpenDatabasePage:l,onTitleChange:u,onSchemaChange:f}){te();let[m,h]=(0,d.useState)(null),[g,_]=(0,d.useState)(i),[v,b]=(0,d.useState)([]),[x,S]=(0,d.useState)(0),[C,ee]=(0,d.useState)(!1),[w,T]=(0,d.useState)({}),[E,O]=(0,d.useState)({}),[k,A]=(0,d.useState)(!0),[j,M]=(0,d.useState)(!1),[N,P]=(0,d.useState)(null),[re,ie]=(0,d.useState)(``),[F,ae]=(0,d.useState)(``),[oe,se]=(0,d.useState)(``),[ce,le]=(0,d.useState)(``),[ue,fe]=(0,d.useState)(!1),pe=(0,d.useRef)(null),[me,L]=(0,d.useState)([]),R=a??me,he=(0,d.useRef)(null),ye=(0,d.useRef)(null),be=(0,d.useRef)(null),xe=(0,d.useRef)([]);xe.current=v,(0,d.useEffect)(()=>{_(i),h(null),b([]),ie(``),ae(``),P(null)},[e,i]),(0,d.useEffect)(()=>{let e=window.setTimeout(()=>{ae(re.trim())},250);return()=>window.clearTimeout(e)},[re]);let Se=(0,d.useCallback)(async()=>{if(!a)try{let e=await D.list();L(e)}catch{}},[a]),Ce=(0,d.useCallback)(async(t={})=>{let{viewId:n=g,offset:r=0,append:i=!1,search:a=F}=t;i?M(!0):(he.current?.abort(),A(e=>e||!m));let o=new AbortController;i||(he.current=o);try{let t=await D.get({databaseId:e,viewId:n||void 0,search:a||void 0,offset:r,limit:100},o.signal);if(o.signal.aborted)return;h(t.database),se(t.database.title),le(t.database.description??``),f?.(t.database);let s=t.view?.id??t.database.views[0]?.id??null;!n&&s&&_(s),b(i?e=>{let n=new Set(e.map(e=>e.pageId)),r=[...e];for(let e of t.rows)n.has(e.pageId)||(n.add(e.pageId),r.push(e));return r}:t.rows),S(t.totalCount),ee(t.hasMore),t.groupCounts&&T(t.groupCounts),t.relationTargets&&O(t.relationTargets),P(null)}catch(e){if(o.signal.aborted)return;P(e instanceof Error?e.message:String(e))}finally{o.signal.aborted||(A(!1),M(!1))}},[g,e,F,f,m]);(0,d.useEffect)(()=>(Ce({viewId:g,offset:0,append:!1,search:F}),()=>{he.current?.abort()}),[e,g,F,o]),(0,d.useEffect)(()=>()=>{ye.current!==null&&window.clearTimeout(ye.current),be.current!==null&&window.clearTimeout(be.current)},[]);let z=(0,d.useMemo)(()=>{if(!m)return null;if(g){let e=m.views.find(e=>e.id===g);if(e)return e}return m.views[0]??null},[m,g]),we=(0,d.useCallback)(()=>{!j&&C&&Ce({viewId:z?.id??g,offset:xe.current.length,append:!0,search:F})},[z?.id,g,F,Ce,C,j]),Te=t=>{se(t),h(e=>e&&{...e,title:t}),u?.(t),ye.current!==null&&window.clearTimeout(ye.current),ye.current=window.setTimeout(async()=>{try{await D.update({databaseId:e,title:t})}catch(e){P(e instanceof Error?e.message:String(e))}},350)},B=t=>{le(t),h(e=>e&&{...e,description:t}),be.current!==null&&window.clearTimeout(be.current),be.current=window.setTimeout(async()=>{try{await D.update({databaseId:e,description:t})}catch(e){P(e instanceof Error?e.message:String(e))}},400)},Ee=async t=>{if(fe(!1),!m)return;let n=m.icon;h({...m,icon:t});try{await D.update({databaseId:e,icon:t})}catch(e){h(e=>e&&{...e,icon:n}),P(e instanceof Error?e.message:String(e))}},De=async(t,n)=>{if(m)try{let i=await D.createView({databaseId:e,type:t,name:n,isLinked:r,config:z?{visiblePropertyIds:z.config.visiblePropertyIds}:void 0});h(e=>e&&{...e,views:[...e.views,i]}),_(i.id)}catch(e){P(e instanceof Error?e.message:String(e))}},V=async(e,t)=>{if(!m)return;let n=m.views;h({...m,views:m.views.map(n=>n.id===e?{...n,name:t}:n)});try{await D.updateView({viewId:e,name:t})}catch(e){h(e=>e&&{...e,views:n}),P(e instanceof Error?e.message:String(e))}},Oe=async e=>{if(!m||m.views.length<=1)return;let t=m.views,n=t.filter(t=>t.id!==e);h({...m,views:n}),g===e&&_(n[0]?.id??null);try{await D.deleteView(e)}catch(e){h(e=>e&&{...e,views:t}),P(e instanceof Error?e.message:String(e))}},ke=(0,d.useCallback)(async e=>{if(!m||!z)return;let t=z,n={...z.config,...e},r={...z,config:n};h(e=>e&&{...e,views:e.views.map(e=>e.id===z.id?r:e)});try{let t=await D.updateView({viewId:z.id,config:e});h(e=>e&&{...e,views:e.views.map(e=>e.id===z.id?t:e)}),(`filters`in e||`filterCombinator`in e||`sorts`in e||`groupByPropertyId`in e)&&Ce({viewId:z.id,offset:0,append:!1,search:F})}catch(e){h(e=>e&&{...e,views:e.views.map(e=>e.id===t.id?t:e)}),P(e instanceof Error?e.message:String(e))}},[z,F,Ce,m]),Ae=(0,d.useCallback)(e=>{if(!z)return;let t=(z.config.sorts??[])[0];!t||t.propertyId!==e?ke({sorts:[{propertyId:e,direction:`asc`}]}):t.direction===`asc`?ke({sorts:[{propertyId:e,direction:`desc`}]}):ke({sorts:[]})},[z,ke]),Me=(0,d.useCallback)((e,t)=>{if(!z)return;let n={...z.config.columnWidths??{},[e]:t};ke({columnWidths:n})},[z,ke]),Ne=(0,d.useCallback)((e,t)=>{if(!z)return;let n={...z.config.columnAggregations??{}};t===`none`?delete n[e]:n[e]=t,ke({columnAggregations:n})},[z,ke]),Pe=(0,d.useCallback)(async t=>{if(!m)return;let n=m,r={...m,properties:t};h(r),f?.(r);try{let n=await D.update({databaseId:e,properties:t});h(n),f?.(n)}catch(e){h(n),f?.(n),P(e instanceof Error?e.message:String(e))}},[e,f,m]),Fe=(0,d.useCallback)(async(t,n,r)=>{if(!m||!m.properties.find(e=>e.id===t))return null;let i={id:ne(`opt`),label:n,color:r},a=m.properties.map(e=>{if(e.id!==t)return e;let n={...e,options:[...e.options??[],i]};return e.type===`status`&&e.statusGroups&&e.statusGroups.length>0&&(n.statusGroups=e.statusGroups.map((e,t)=>t===0?{...e,optionIds:[...e.optionIds,i.id]}:e)),n}),o=m;h({...m,properties:a});try{let t=await D.update({databaseId:e,properties:a});return h(t),f?.(t),i}catch(e){return h(o),P(e instanceof Error?e.message:String(e)),null}},[e,f,m]),Le=(0,d.useCallback)(async()=>{if(!m)return;let e={id:ne(`opt`),label:t(`db.toolbar.statusNotStarted`),color:`gray`},n={id:ne(`opt`),label:t(`db.toolbar.statusInProgress`),color:`blue`},r={id:ne(`opt`),label:t(`db.toolbar.statusDone`),color:`green`},i={id:ne(`prop`),name:t(`db.board.statusPropName`),type:`status`,sortOrder:m.properties.length,options:[e,n,r],statusGroups:[{id:`todo`,label:t(`db.toolbar.statusGroupTodo`),optionIds:[e.id]},{id:`in_progress`,label:t(`db.toolbar.statusGroupInProgress`),optionIds:[n.id]},{id:`complete`,label:t(`db.toolbar.statusGroupComplete`),optionIds:[r.id]}],width:148};await Pe([...m.properties,i]),ke({groupByPropertyId:i.id})},[Pe,ke,m,t]),Re=(0,d.useCallback)(async(e,t,n)=>{let r=xe.current,i=w;b(r=>r.map(r=>{if(r.pageId!==e.pageId)return r;let i={...r.properties,[t.id]:n};return{...r,title:t.type===`title`?String(n??``):r.title,properties:i,updatedAt:Date.now()}}));try{let r=await D.updateRowProps({pageId:e.pageId,properties:{[t.id]:n}});r&&b(t=>t.map(t=>t.pageId===e.pageId?{...t,...r}:t))}catch(e){b(r),T(i),P(e instanceof Error?e.message:String(e))}},[w]),ze=(0,d.useCallback)(async t=>{if(m)try{let n=await D.createRow({databaseId:e,title:``,properties:t});if(b(e=>[...e,n]),S(e=>e+1),t&&z?.config?.groupByPropertyId){let e=String(t[z.config.groupByPropertyId]??`__none__`);T(t=>({...t,[e]:(t[e]??0)+1}))}t||c(n.pageId,`peek`)}catch(e){P(e instanceof Error?e.message:String(e))}},[z?.config?.groupByPropertyId,e,c,m]),Be=(0,d.useCallback)((e,t)=>{ze({[e]:t})},[ze]),Ve=(0,d.useCallback)(async t=>{try{await D.createRow({databaseId:e,title:``,properties:t}),await Ce({viewId:z?.id??g,offset:0,append:!1,search:F})}catch(e){P(e instanceof Error?e.message:String(e))}},[z?.id,g,e,F,Ce]),He=(0,d.useCallback)(async(e,t)=>{let n=xe.current;b(n=>n.map(n=>n.pageId===e?{...n,properties:{...n.properties,...t},updatedAt:Date.now()}:n));try{await D.updateRowProps({pageId:e,properties:t}),m?.properties.some(e=>e.type===`formula`||e.type===`rollup`)&&Ce({viewId:z?.id??g,offset:0,append:!1,search:F})}catch(e){b(n),P(e instanceof Error?e.message:String(e))}},[z?.id,g,F,Ce,m]),Ue=(0,d.useCallback)(async(t,n)=>{let r=xe.current,i=w,a=r.find(e=>e.pageId===t);if(!a)return;let o=n.groupPropertyId,s=o?a.properties[o]??null:null,c=o?n.groupValue??null:null,l={...a,properties:o?{...a.properties,[o]:n.groupValue??null}:a.properties},u=r.filter(e=>e.pageId!==t),d=u.length;if(n.afterPageId){let e=u.findIndex(e=>e.pageId===n.afterPageId);e>=0&&(d=e)}else if(n.beforePageId){let e=u.findIndex(e=>e.pageId===n.beforePageId);e>=0&&(d=e+1)}let f=[...u];if(f.splice(d,0,l),b(f),o&&s!==c){let e=s?String(s):`__none__`,t=c?String(c):`__none__`;T(n=>({...n,[e]:Math.max(0,(n[e]??1)-1),[t]:(n[t]??0)+1}))}try{await D.reorderRow({databaseId:e,pageId:t,beforePageId:n.beforePageId??null,afterPageId:n.afterPageId??null,groupPropertyId:n.groupPropertyId??null,groupValue:n.groupValue})}catch(e){b(r),T(i),P(e instanceof Error?e.message:String(e))}},[e,w]),We=[`mn-db-root`,n?`embedded`:`fullpage`,s||``].filter(Boolean).join(` `);return k&&!m?(0,p.jsx)(`div`,{className:We,children:(0,p.jsx)(`div`,{className:`mn-db-loading`,children:t(`db.loading`)})}):m?(0,p.jsxs)(`div`,{className:We,children:[n?(0,p.jsxs)(`div`,{className:`mn-db-embed-head`,children:[(0,p.jsxs)(`div`,{className:`mn-db-embed-title-group`,children:[(0,p.jsx)(`span`,{children:m.icon||`🗂️`}),(0,p.jsx)(`span`,{className:`mn-db-embed-title`,children:m.title||t(`db.untitled`)}),r&&(0,p.jsx)(`span`,{className:`mn-db-linked-badge`,children:t(`db.linked`)})]}),(0,p.jsx)(`div`,{className:`mn-db-embed-actions`,children:l&&(0,p.jsxs)(`button`,{type:`button`,className:`mn-db-btn sm`,title:t(`db.openAsFullPage`),onClick:()=>l(m.pageId),children:[`⤢ `,t(`db.open`)]})})]}):(0,p.jsxs)(`div`,{className:`mn-db-header`,children:[(0,p.jsxs)(`div`,{className:`mn-db-header-row`,children:[(0,p.jsx)(`button`,{ref:pe,type:`button`,className:`mn-db-icon-btn`,title:t(`page.changeIcon`),onClick:()=>fe(e=>!e),children:m.icon||`🗂️`}),(0,p.jsx)(`input`,{type:`text`,className:`mn-db-title-input`,placeholder:t(`db.untitled`),value:oe,onChange:e=>Te(e.target.value)})]}),(0,p.jsx)(`input`,{type:`text`,className:`mn-db-desc-input`,placeholder:t(`db.descPlaceholder`),value:ce,onChange:e=>B(e.target.value)}),ue&&(0,p.jsxs)(de,{anchorEl:pe.current,minWidth:260,maxWidth:290,onClose:()=>fe(!1),children:[(0,p.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(8, 1fr)`,gap:2},children:y.map(e=>(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn icon`,style:{fontSize:18,width:30,height:30},onClick:()=>void Ee(e),children:e},e))}),m.icon&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`div`,{className:`mn-db-menu-sep`}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-menu-item`,onClick:()=>void Ee(null),children:t(`page.removeIcon`)})]})]})]}),N&&(0,p.jsxs)(`div`,{className:`mn-db-error-banner`,children:[(0,p.jsx)(`span`,{children:N}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,style:{color:`inherit`},onClick:()=>P(null),children:`✕`})]}),(0,p.jsx)(Ie,{schema:m,activeView:z,search:re,availableDatabases:R,onSearchChange:ie,onSelectView:_,onCreateView:De,onRenameView:V,onDeleteView:Oe,onUpdateViewConfig:ke,onUpdateProperties:Pe,onCreateRow:()=>void ze(),onOpenDatabasesPicker:()=>void Se(),t}),(0,p.jsx)(`div`,{className:`mn-db-content`,children:z?.type===`board`?(0,p.jsx)(I,{schema:m,view:z,rows:v,totalCount:x,hasMore:C,loadingMore:j,groupCounts:w,relationTargets:E,onLoadMore:we,onMoveCard:Ue,onCreateRowInGroup:Be,onUpdateCell:Re,onCreateOption:Fe,onOpenRow:c,onAddStatusProperty:()=>void Le(),t}):z?.type===`gallery`?(0,p.jsx)(_e,{schema:m,view:z,rows:v,totalCount:x,hasMore:C,loadingMore:j,relationTargets:E,onLoadMore:we,onUpdateCell:Re,onCreateOption:Fe,onOpenRow:c,onCreateRow:()=>void ze(),t}):z?.type===`list`?(0,p.jsx)(ve,{schema:m,view:z,rows:v,totalCount:x,hasMore:C,loadingMore:j,relationTargets:E,onLoadMore:we,onUpdateCell:Re,onCreateOption:Fe,onOpenRow:c,onCreateRow:()=>void ze(),t}):z?.type===`calendar`?(0,p.jsx)(ge,{database:m,view:z,rows:v,t,onOpenRow:e=>c(e,`peek`),onCreateRow:Ve,onUpdateRowProps:He,onUpdateViewConfig:ke}):(0,p.jsx)(je,{schema:m,view:z,rows:v,totalCount:x,hasMore:C,loadingMore:j,relationTargets:E,onLoadMore:we,onUpdateCell:Re,onCreateOption:Fe,onOpenRow:c,onCreateRow:()=>void ze(),onSortColumn:Ae,onResizeColumn:Me,onChangeAggregation:Ne,t})})]}):(0,p.jsx)(`div`,{className:We,children:(0,p.jsxs)(`div`,{className:`mn-db-empty`,children:[(0,p.jsx)(`div`,{children:N||t(`db.loadError`)}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn outline sm`,onClick:()=>void Ce({viewId:g,offset:0,append:!1}),children:t(`shell.retry`)})]})})}let Re=[`export`,`mirror`,`import`,`backup`];function ze(e){if(typeof e==`string`)return e;if(e&&typeof e==`object`&&`message`in e){let t=e.message;if(typeof t==`string`&&t)return t}if(e==null)return`Unknown error`;try{return JSON.stringify(e)}catch{return String(e)}}function Be(e){let{spaces:t,activeSpaceId:n,activePageId:r,t:i,onClose:a,onExport:o,onSyncMirror:s,onImportMarkdown:c,onCreateBackup:l}=e,u=(e,t)=>{try{let n=i(e);return n&&n!==e?n:t}catch{return t}},[f,m]=(0,d.useState)(`export`),[h,g]=(0,d.useState)(r?`page`:n?`space`:`all`),[_,v]=(0,d.useState)(n??t[0]?.id??``),[y,b]=(0,d.useState)(``),[x,S]=(0,d.useState)(``),[C,ee]=(0,d.useState)(!0),[w,T]=(0,d.useState)(!1),[E,D]=(0,d.useState)(null);(0,d.useEffect)(()=>{!_&&t.length>0&&v(n??t[0]?.id??``)},[n,_,t]),(0,d.useEffect)(()=>{let e=e=>{e.key===`Escape`&&!w&&(e.preventDefault(),a())};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[w,a]);let O=e=>{w||(m(e),D(null))},k=h===`all`||h===`page`&&!!r||h===`space`&&!!n,te=w||!y.trim()||(f===`export`||f===`mirror`?!k:!1),A=(e,t)=>{let n=[],r=e===`export`?u(`port.exportSuccess`,`Export complete`):e===`mirror`?u(`port.mirrorSuccess`,`Mirror synchronized`):e===`import`?u(`port.importSuccess`,`Markdown imported`):u(`port.backupSuccess`,`Backup created`);return e===`export`&&t?(n.push(u(`port.pagesExported`,`Pages`)+`: ${Number(t.pagesExported??0)}`),n.push(u(`port.databasesExported`,`Databases`)+`: ${Number(t.databasesExported??0)}`),n.push(u(`port.assetsCopied`,`Assets`)+`: ${Number(t.assetsCopied??0)}`),n.push(u(`port.filesWritten`,`Files written`)+`: ${Number(t.filesWritten??0)}`),t.targetDir&&n.push(String(t.targetDir))):e===`mirror`&&t?(n.push(u(`port.mirrorWritten`,`Written`)+`: ${Number(t.written??0)}`),n.push(u(`port.mirrorUnchanged`,`Unchanged`)+`: ${Number(t.unchanged??0)}`),n.push(u(`port.mirrorPruned`,`Pruned`)+`: ${Number(t.pruned??0)}`),t.manifestPath&&n.push(String(t.manifestPath))):e===`import`&&t?(n.push(u(`port.pagesImported`,`Imported pages`)+`: ${Number(t.importedPages??0)}`),n.push(u(`port.assetsImported`,`Imported assets`)+`: ${Number(t.assetsImported??0)}`),t.skipped!==void 0&&n.push(u(`port.skipped`,`Skipped`)+`: ${Number(t.skipped??0)}`)):e===`backup`&&t&&(t.backupDir&&n.push(String(t.backupDir)),t.manifest&&(n.push(u(`port.backupPages`,`Pages`)+`: ${Number(t.manifest.pageCount??0)}`),n.push(u(`port.backupAssets`,`Assets`)+`: ${Number(t.manifest.assetCount??0)}`))),{ok:!0,title:r,lines:n}},j=async()=>{if(!w){T(!0),D(null);try{let e;e=f===`export`?await o({scope:h,...h===`page`?{pageId:r}:{},...h===`space`?{spaceId:n}:{},targetDir:y.trim(),includeAssets:C}):f===`mirror`?await s({scope:h,...h===`page`?{pageId:r}:{},...h===`space`?{spaceId:n}:{},targetDir:y.trim(),includeAssets:C}):f===`import`?await c({spaceId:_,sourceDir:x.trim()}):await l({targetDir:y.trim()}),!e||typeof e!=`object`?D({ok:!1,title:u(`port.failed`,`Operation failed`),lines:[u(`port.emptyResponse`,`The host returned an empty response.`)]}):e.ok===!1?D({ok:!1,title:u(`port.failed`,`Operation failed`),lines:[ze(e.error)]}):D(A(f,e.value))}catch(e){D({ok:!1,title:u(`port.failed`,`Operation failed`),lines:[ze(e)]})}finally{T(!1)}}},M=e=>e===`export`?u(`port.tabExport`,`导出 Markdown`):e===`mirror`?u(`port.tabMirror`,`本地镜像`):e===`import`?u(`port.tabImport`,`导入 Markdown`):u(`port.tabBackup`,`备份恢复`),ne=()=>w?u(`port.working`,`处理中…`):f===`export`?u(`port.exportAction`,`开始导出`):f===`mirror`?u(`port.mirrorAction`,`同步镜像`):f===`import`?u(`port.importAction`,`导入文件夹`):u(`port.backupAction`,`创建备份`),N=f===`import`?!!(x.trim()&&_):f===`backup`?!!y.trim():te===!1;return(0,p.jsxs)(`div`,{className:`mn-port-backdrop`,onClick:()=>{w||a()},children:[(0,p.jsxs)(`div`,{className:`mn-port-modal`,role:`dialog`,"aria-modal":`true`,"aria-label":u(`port.title`,`数据与备份`),onClick:e=>e.stopPropagation(),children:[(0,p.jsxs)(`div`,{className:`mn-port-head`,children:[(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{className:`mn-port-eyebrow`,children:u(`port.eyebrow`,`MY NOTION`)}),(0,p.jsx)(`h2`,{children:u(`port.title`,`数据与备份`)})]}),(0,p.jsx)(`button`,{type:`button`,className:`mn-port-icon`,onClick:()=>{w||a()},disabled:w,"aria-label":u(`common.close`,`关闭`),children:`✕`})]}),(0,p.jsx)(`div`,{className:`mn-port-tabs`,role:`tablist`,"aria-label":u(`port.tabs`,`数据工具`),children:Re.map(e=>(0,p.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":f===e,className:`mn-port-tab${f===e?` mn-port-tab-active`:``}`,onClick:()=>O(e),disabled:w,children:M(e)},e))}),(0,p.jsxs)(`div`,{className:`mn-port-body`,children:[(f===`export`||f===`mirror`)&&(0,p.jsxs)(`section`,{className:`mn-port-section`,children:[(0,p.jsx)(`label`,{className:`mn-port-label`,children:u(`port.scope`,`范围`)}),(0,p.jsxs)(`div`,{className:`mn-port-scopes`,children:[(0,p.jsx)(`button`,{type:`button`,className:`mn-port-scope${h===`page`?` mn-port-scope-active`:``}`,disabled:!r||w,onClick:()=>g(`page`),children:u(`port.scopePage`,`当前页面`)}),(0,p.jsx)(`button`,{type:`button`,className:`mn-port-scope${h===`space`?` mn-port-scope-active`:``}`,disabled:!n||w,onClick:()=>g(`space`),children:u(`port.scopeSpace`,`当前空间`)}),(0,p.jsx)(`button`,{type:`button`,className:`mn-port-scope${h===`all`?` mn-port-scope-active`:``}`,disabled:w,onClick:()=>g(`all`),children:u(`port.scopeAll`,`全部空间`)})]}),!k&&(0,p.jsx)(`div`,{className:`mn-port-hint`,children:u(`port.scopeMissing`,`请先打开一个页面或空间。`)})]}),f===`import`&&(0,p.jsxs)(`section`,{className:`mn-port-section`,children:[(0,p.jsx)(`label`,{className:`mn-port-label`,htmlFor:`mn-port-import-space`,children:u(`port.targetSpace`,`导入到空间`)}),(0,p.jsxs)(`select`,{id:`mn-port-import-space`,className:`mn-port-input`,value:_,onChange:e=>v(e.target.value),disabled:w||t.length===0,children:[t.length===0&&(0,p.jsx)(`option`,{value:``,children:u(`port.noSpaces`,`暂无空间`)}),t.map(e=>(0,p.jsxs)(`option`,{value:e.id,children:[e.icon,` `,e.name]},e.id))]})]}),(f===`export`||f===`mirror`||f===`backup`)&&(0,p.jsxs)(`section`,{className:`mn-port-section`,children:[(0,p.jsx)(`label`,{className:`mn-port-label`,htmlFor:`mn-port-target-dir`,children:u(`port.targetDir`,`目标文件夹`)}),(0,p.jsx)(`input`,{id:`mn-port-target-dir`,className:`mn-port-input`,type:`text`,value:y,onChange:e=>b(e.target.value),placeholder:u(`port.targetDirPlaceholder`,`例如：/Users/me/Documents/My Notion`),disabled:w,autoFocus:!0})]}),f===`import`&&(0,p.jsxs)(`section`,{className:`mn-port-section`,children:[(0,p.jsx)(`label`,{className:`mn-port-label`,htmlFor:`mn-port-source-dir`,children:u(`port.sourceDir`,`Markdown 文件夹`)}),(0,p.jsx)(`input`,{id:`mn-port-source-dir`,className:`mn-port-input`,type:`text`,value:x,onChange:e=>S(e.target.value),placeholder:u(`port.sourceDirPlaceholder`,`例如：/Users/me/Documents/Notes`),disabled:w,autoFocus:!0})]}),(f===`export`||f===`mirror`)&&(0,p.jsxs)(`label`,{className:`mn-port-check`,children:[(0,p.jsx)(`input`,{type:`checkbox`,checked:C,onChange:e=>ee(e.target.checked),disabled:w}),(0,p.jsx)(`span`,{children:u(`port.includeAssets`,`同时导出/镜像图片资源`)})]}),f===`mirror`&&(0,p.jsx)(`div`,{className:`mn-port-hint`,children:u(`port.mirrorHint`,`只会删除或覆盖由 My Notion 清单记录的文件；镜像目录中的其他文件不会被动。`)}),f===`backup`&&(0,p.jsx)(`div`,{className:`mn-port-hint`,children:u(`port.backupHint`,`备份包含当前 SQLite 数据库、图片资源及完整性清单。`)}),E&&(0,p.jsxs)(`div`,{className:`mn-port-result ${E.ok?`mn-port-result-success`:`mn-port-result-error`}`,role:`status`,children:[(0,p.jsxs)(`div`,{className:`mn-port-result-title`,children:[(0,p.jsx)(`span`,{"aria-hidden":`true`,children:E.ok?`✓`:`!`}),E.title]}),E.lines.map((e,t)=>(0,p.jsx)(`div`,{className:`mn-port-result-line`,children:e},`${t}-${e}`))]})]}),(0,p.jsxs)(`div`,{className:`mn-port-foot`,children:[(0,p.jsx)(`button`,{type:`button`,className:`mn-port-secondary`,onClick:a,disabled:w,children:u(`common.close`,`关闭`)}),(0,p.jsx)(`button`,{type:`button`,className:`mn-port-primary`,onClick:()=>{j()},disabled:w||!N,children:ne()})]})]}),(0,p.jsx)(`style`,{children:`
        .mn-port-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: rgba(20, 24, 33, 0.42);
          backdrop-filter: blur(3px);
        }
        .mn-port-modal {
          width: min(640px, 100%);
          max-height: min(760px, calc(100vh - 48px));
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border-radius: 16px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.12));
          background: var(--dsw-alias-bg-layer-1, #ffffff);
          box-shadow: 0 24px 70px rgba(15, 23, 42, 0.24);
          color: var(--dsw-alias-text-primary, #1f2937);
        }
        .mn-port-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          padding: 20px 22px 14px;
        }
        .mn-port-head h2 {
          margin: 2px 0 0;
          font-size: 19px;
          line-height: 1.3;
          font-weight: 650;
        }
        .mn-port-eyebrow {
          font-size: 10px;
          letter-spacing: 0.16em;
          font-weight: 700;
          opacity: 0.52;
        }
        .mn-port-icon {
          width: 30px;
          height: 30px;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: inherit;
          cursor: pointer;
          font-size: 15px;
        }
        .mn-port-icon:hover:not(:disabled) {
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
        }
        .mn-port-tabs {
          display: flex;
          gap: 4px;
          padding: 0 18px;
          border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
          overflow-x: auto;
        }
        .mn-port-tab {
          position: relative;
          flex: 0 0 auto;
          padding: 10px 12px 11px;
          border: 0;
          background: transparent;
          color: inherit;
          opacity: 0.58;
          font-size: 13px;
          cursor: pointer;
        }
        .mn-port-tab-active {
          opacity: 1;
          font-weight: 650;
        }
        .mn-port-tab-active::after {
          content: '';
          position: absolute;
          left: 10px;
          right: 10px;
          bottom: -1px;
          height: 2px;
          border-radius: 2px 2px 0 0;
          background: var(--dsw-alias-text-primary, #1f2937);
        }
        .mn-port-body {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 18px 22px 20px;
          overflow-y: auto;
        }
        .mn-port-section {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }
        .mn-port-label {
          font-size: 12px;
          font-weight: 600;
          opacity: 0.76;
        }
        .mn-port-input {
          width: 100%;
          box-sizing: border-box;
          min-height: 36px;
          padding: 8px 10px;
          border-radius: 8px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
          background: var(--dsw-alias-bg-layer-2, rgba(255, 255, 255, 0.75));
          color: inherit;
          font: inherit;
          font-size: 13px;
          outline: none;
        }
        .mn-port-input:focus {
          border-color: var(--dsw-alias-accent, #4f6df5);
          box-shadow: 0 0 0 3px rgba(79, 109, 245, 0.12);
        }
        .mn-port-scopes {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .mn-port-scope {
          padding: 7px 11px;
          border-radius: 8px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
          background: transparent;
          color: inherit;
          font-size: 12.5px;
          cursor: pointer;
        }
        .mn-port-scope-active {
          border-color: var(--dsw-alias-text-primary, #1f2937);
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
          font-weight: 600;
        }
        .mn-port-check {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12.5px;
          cursor: pointer;
        }
        .mn-port-check input {
          width: 15px;
          height: 15px;
          margin: 0;
        }
        .mn-port-hint {
          font-size: 12px;
          line-height: 1.55;
          opacity: 0.64;
        }
        .mn-port-result {
          padding: 11px 12px;
          border-radius: 10px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
          font-size: 12.5px;
          line-height: 1.55;
          overflow-wrap: anywhere;
        }
        .mn-port-result-success {
          background: rgba(22, 163, 74, 0.08);
          border-color: rgba(22, 163, 74, 0.28);
        }
        .mn-port-result-error {
          background: rgba(220, 38, 38, 0.07);
          border-color: rgba(220, 38, 38, 0.26);
        }
        .mn-port-result-title {
          display: flex;
          align-items: center;
          gap: 7px;
          font-weight: 650;
        }
        .mn-port-result-title span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 17px;
          height: 17px;
          border-radius: 50%;
          color: #fff;
          background: #16a34a;
          font-size: 11px;
          font-weight: 800;
        }
        .mn-port-result-error .mn-port-result-title span {
          background: #dc2626;
        }
        .mn-port-result-line {
          margin-top: 3px;
          opacity: 0.76;
        }
        .mn-port-foot {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
          padding: 12px 22px 16px;
          border-top: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
        }
        .mn-port-secondary,
        .mn-port-primary {
          min-height: 34px;
          padding: 7px 14px;
          border-radius: 8px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
          font: inherit;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
        }
        .mn-port-secondary {
          background: transparent;
          color: inherit;
        }
        .mn-port-primary {
          min-width: 112px;
          border-color: transparent;
          background: var(--dsw-alias-text-primary, #1f2937);
          color: var(--dsw-alias-bg-layer-1, #ffffff);
        }
        .mn-port-icon:disabled,
        .mn-port-tab:disabled,
        .mn-port-scope:disabled,
        .mn-port-secondary:disabled,
        .mn-port-primary:disabled {
          cursor: not-allowed;
          opacity: 0.45;
        }
        @media (max-width: 560px) {
          .mn-port-backdrop {
            padding: 10px;
          }
          .mn-port-modal {
            max-height: calc(100vh - 20px);
            border-radius: 12px;
          }
          .mn-port-head,
          .mn-port-body {
            padding-left: 16px;
            padding-right: 16px;
          }
          .mn-port-foot {
            padding-left: 16px;
            padding-right: 16px;
          }
        }
      `})]})}function Ve(e){this.content=e}Ve.prototype={constructor:Ve,find:function(e){for(var t=0;t<this.content.length;t+=2)if(this.content[t]===e)return t;return-1},get:function(e){var t=this.find(e);return t==-1?void 0:this.content[t+1]},update:function(e,t,n){var r=n&&n!=e?this.remove(n):this,i=r.find(e),a=r.content.slice();return i==-1?a.push(n||e,t):(a[i+1]=t,n&&(a[i]=n)),new Ve(a)},remove:function(e){var t=this.find(e);if(t==-1)return this;var n=this.content.slice();return n.splice(t,2),new Ve(n)},addToStart:function(e,t){return new Ve([e,t].concat(this.remove(e).content))},addToEnd:function(e,t){var n=this.remove(e).content.slice();return n.push(e,t),new Ve(n)},addBefore:function(e,t,n){var r=this.remove(t),i=r.content.slice(),a=r.find(e);return i.splice(a==-1?i.length:a,0,t,n),new Ve(i)},forEach:function(e){for(var t=0;t<this.content.length;t+=2)e(this.content[t],this.content[t+1])},prepend:function(e){return e=Ve.from(e),e.size?new Ve(e.content.concat(this.subtract(e).content)):this},append:function(e){return e=Ve.from(e),e.size?new Ve(this.subtract(e).content.concat(e.content)):this},subtract:function(e){var t=this;e=Ve.from(e);for(var n=0;n<e.content.length;n+=2)t=t.remove(e.content[n]);return t},toObject:function(){var e={};return this.forEach(function(t,n){e[t]=n}),e},get size(){return this.content.length>>1}},Ve.from=function(e){if(e instanceof Ve)return e;var t=[];if(e)for(var n in e)t.push(n,e[n]);return new Ve(t)};function He(e,t,n){for(let r=0;;r++){if(r==e.childCount||r==t.childCount)return e.childCount==t.childCount?null:n;let i=e.child(r),a=t.child(r);if(i==a)n+=i.nodeSize;else{if(!i.sameMarkup(a))return n;if(i.isText&&i.text!=a.text){let e=i.text,t=a.text,r=0;for(;e[r]==t[r];r++)n++;return r&&r<e.length&&r<t.length&&Ge(e.charCodeAt(r-1))&&We(e.charCodeAt(r))&&n--,n}if(i.content.size||a.content.size){let e=He(i.content,a.content,n+1);if(e!=null)return e}n+=i.nodeSize}}}function Ue(e,t,n,r){for(let i=e.childCount,a=t.childCount;;){if(i==0||a==0)return i==a?null:{a:n,b:r};let o=e.child(--i),s=t.child(--a),c=o.nodeSize;if(o==s)n-=c,r-=c;else{if(!o.sameMarkup(s))return{a:n,b:r};if(o.isText&&o.text!=s.text){let e=o.text,t=s.text,i=e.length,a=t.length;for(;i>0&&a>0&&e[i-1]==t[a-1];)i--,a--,n--,r--;return i&&a&&i<e.length&&Ge(e.charCodeAt(i-1))&&We(e.charCodeAt(i))&&(n++,r++),{a:n,b:r}}if(o.content.size||s.content.size){let e=Ue(o.content,s.content,n-1,r-1);if(e)return e}n-=c,r-=c}}}function We(e){return e>=56320&&e<57344}function Ge(e){return e>=55296&&e<56320}var H=class e{constructor(e,t){if(this.content=e,this.size=t||0,t==null)for(let t=0;t<e.length;t++)this.size+=e[t].nodeSize}nodesBetween(e,t,n,r=0,i){for(let a=0,o=0;o<t;a++){let s=this.content[a],c=o+s.nodeSize;if(c>e&&n(s,r+o,i||null,a)!==!1&&s.content.size){let i=o+1;s.nodesBetween(Math.max(0,e-i),Math.min(s.content.size,t-i),n,r+i)}o=c}}descendants(e){this.nodesBetween(0,this.size,e)}textBetween(e,t,n,r){let i=``,a=!0;return this.nodesBetween(e,t,(o,s)=>{let c=o.isText?o.text.slice(Math.max(e,s)-s,t-s):o.isLeaf?r?typeof r==`function`?r(o):r:o.type.spec.leafText?o.type.spec.leafText(o):``:``;o.isBlock&&(o.isLeaf&&c||o.isTextblock)&&n&&(a?a=!1:i+=n),i+=c},0),i}append(t){if(!t.size)return this;if(!this.size)return t;let n=this.lastChild,r=t.firstChild,i=this.content.slice(),a=0;for(n.isText&&n.sameMarkup(r)&&(i[i.length-1]=n.withText(n.text+r.text),a=1);a<t.content.length;a++)i.push(t.content[a]);return new e(i,this.size+t.size)}cut(t,n=this.size){if(t==0&&n==this.size)return this;let r=[],i=0;if(n>t)for(let e=0,a=0;a<n;e++){let o=this.content[e],s=a+o.nodeSize;s>t&&((a<t||s>n)&&(o=o.isText?o.cut(Math.max(0,t-a),Math.min(o.text.length,n-a)):o.cut(Math.max(0,t-a-1),Math.min(o.content.size,n-a-1))),r.push(o),i+=o.nodeSize),a=s}return new e(r,i)}cutByIndex(t,n){return t==n?e.empty:t==0&&n==this.content.length?this:new e(this.content.slice(t,n))}replaceChild(t,n){let r=this.content[t];if(r==n)return this;let i=this.content.slice(),a=this.size+n.nodeSize-r.nodeSize;return i[t]=n,new e(i,a)}addToStart(t){return new e([t].concat(this.content),this.size+t.nodeSize)}addToEnd(t){return new e(this.content.concat(t),this.size+t.nodeSize)}eq(e){if(this.content.length!=e.content.length)return!1;for(let t=0;t<this.content.length;t++)if(!this.content[t].eq(e.content[t]))return!1;return!0}get firstChild(){return this.content.length?this.content[0]:null}get lastChild(){return this.content.length?this.content[this.content.length-1]:null}get childCount(){return this.content.length}child(e){let t=this.content[e];if(!t)throw RangeError(`Index `+e+` out of range for `+this);return t}maybeChild(e){return this.content[e]||null}forEach(e){for(let t=0,n=0;t<this.content.length;t++){let r=this.content[t];e(r,n,t),n+=r.nodeSize}}findDiffStart(e,t=0){return He(this,e,t)}findDiffEnd(e,t=this.size,n=e.size){return Ue(this,e,t,n)}findIndex(e){if(e==0)return qe(0,e);if(e==this.size)return qe(this.content.length,e);if(e>this.size||e<0)throw RangeError(`Position ${e} outside of fragment (${this})`);for(let t=0,n=0;;t++){let r=this.child(t),i=n+r.nodeSize;if(i>=e)return i==e?qe(t+1,i):qe(t,n);n=i}}toString(){return`<`+this.toStringInner()+`>`}toStringInner(){return this.content.join(`, `)}toJSON(){return this.content.length?this.content.map(e=>e.toJSON()):null}static fromJSON(t,n){if(!n)return e.empty;if(!Array.isArray(n))throw RangeError(`Invalid input for Fragment.fromJSON`);return e.fromArray(n.map(t.nodeFromJSON))}static fromArray(t){if(!t.length)return e.empty;let n,r=0;for(let e=0;e<t.length;e++){let i=t[e];r+=i.nodeSize,e&&i.isText&&t[e-1].sameMarkup(i)?(n||=t.slice(0,e),n[n.length-1]=i.withText(n[n.length-1].text+i.text)):n&&n.push(i)}return new e(n||t,r)}static from(t){if(!t)return e.empty;if(t instanceof e)return t;if(Array.isArray(t))return this.fromArray(t);if(t.attrs)return new e([t],t.nodeSize);throw RangeError(`Can not convert `+t+` to a Fragment`+(t.nodesBetween?` (looks like multiple versions of prosemirror-model were loaded)`:``))}};H.empty=new H([],0);let Ke={index:0,offset:0};function qe(e,t){return Ke.index=e,Ke.offset=t,Ke}function Je(e,t){if(e===t)return!0;if(!(e&&typeof e==`object`)||!(t&&typeof t==`object`))return!1;let n=Array.isArray(e);if(Array.isArray(t)!=n)return!1;if(n){if(e.length!=t.length)return!1;for(let n=0;n<e.length;n++)if(!Je(e[n],t[n]))return!1}else{for(let n in e)if(!(n in t)||!Je(e[n],t[n]))return!1;for(let n in t)if(!(n in e))return!1}return!0}var U=class e{constructor(e,t){this.type=e,this.attrs=t}addToSet(e){let t,n=!1;for(let r=0;r<e.length;r++){let i=e[r];if(this.eq(i))return e;if(this.type.excludes(i.type))t||=e.slice(0,r);else if(i.type.excludes(this.type))return e;else!n&&i.type.rank>this.type.rank&&(t||=e.slice(0,r),t.push(this),n=!0),t&&t.push(i)}return t||=e.slice(),n||t.push(this),t}removeFromSet(e){for(let t=0;t<e.length;t++)if(this.eq(e[t]))return e.slice(0,t).concat(e.slice(t+1));return e}isInSet(e){for(let t=0;t<e.length;t++)if(this.eq(e[t]))return!0;return!1}eq(e){return this==e||this.type==e.type&&Je(this.attrs,e.attrs)}toJSON(){let e={type:this.type.name};for(let t in this.attrs){e.attrs=this.attrs;break}return e}static fromJSON(e,t){if(!t)throw RangeError(`Invalid input for Mark.fromJSON`);let n=e.marks[t.type];if(!n)throw RangeError(`There is no mark type ${t.type} in this schema`);return n.create(t.attrs)}static sameSet(e,t){if(e==t)return!0;if(e.length!=t.length)return!1;for(let n=0;n<e.length;n++)if(!e[n].eq(t[n]))return!1;return!0}static setFrom(t){if(!t||Array.isArray(t)&&t.length==0)return e.none;if(t instanceof e)return[t];let n=t.slice();return n.sort((e,t)=>e.type.rank-t.type.rank),n}};U.none=[];var Ye=class extends Error{},W=class e{constructor(e,t,n){this.content=e,this.openStart=t,this.openEnd=n}get size(){return this.content.size-this.openStart-this.openEnd}insertAt(t,n){let r=Ze(this.content,t+this.openStart,n,this.openStart+1,this.openEnd+1);return r&&new e(r,this.openStart,this.openEnd)}removeBetween(t,n){return new e(Xe(this.content,t+this.openStart,n+this.openStart),this.openStart,this.openEnd)}eq(e){return this.content.eq(e.content)&&this.openStart==e.openStart&&this.openEnd==e.openEnd}toString(){return this.content+`(`+this.openStart+`,`+this.openEnd+`)`}toJSON(){if(!this.content.size)return null;let e={content:this.content.toJSON()};return this.openStart>0&&(e.openStart=this.openStart),this.openEnd>0&&(e.openEnd=this.openEnd),e}static fromJSON(t,n){if(!n)return e.empty;let r=n.openStart||0,i=n.openEnd||0;if(typeof r!=`number`||typeof i!=`number`)throw RangeError(`Invalid input for Slice.fromJSON`);return new e(H.fromJSON(t,n.content),r,i)}static maxOpen(t,n=!0){let r=0,i=0;for(let e=t.firstChild;e&&!e.isLeaf&&(n||!e.type.spec.isolating);e=e.firstChild)r++;for(let e=t.lastChild;e&&!e.isLeaf&&(n||!e.type.spec.isolating);e=e.lastChild)i++;return new e(t,r,i)}};W.empty=new W(H.empty,0,0);function Xe(e,t,n){let{index:r,offset:i}=e.findIndex(t),a=e.maybeChild(r),{index:o,offset:s}=e.findIndex(n);if(i==t||a.isText){if(s!=n&&!e.child(o).isText)throw RangeError(`Removing non-flat range`);return e.cut(0,t).append(e.cut(n))}if(r!=o)throw RangeError(`Removing non-flat range`);return e.replaceChild(r,a.copy(Xe(a.content,t-i-1,n-i-1)))}function Ze(e,t,n,r,i,a){let{index:o,offset:s}=e.findIndex(t),c=e.maybeChild(o);if(s==t||c.isText)return a&&r<=0&&i<=0&&!a.canReplace(o,o,n)?null:e.cut(0,t).append(n).append(e.cut(t));let l=Ze(c.content,t-s-1,n,o==0?r-1:0,o==e.childCount-1?i-1:0,c);return l&&e.replaceChild(o,c.copy(l))}function Qe(e,t,n){if(n.openStart>e.depth)throw new Ye(`Inserted content deeper than insertion position`);if(e.depth-n.openStart!=t.depth-n.openEnd)throw new Ye(`Inconsistent open depths`);return $e(e,t,n,0)}function $e(e,t,n,r){let i=e.index(r),a=e.node(r);if(i==t.index(r)&&r<e.depth-n.openStart){let o=$e(e,t,n,r+1);return a.copy(a.content.replaceChild(i,o))}if(!n.content.size)return it(a,ot(e,t,r));if(!n.openStart&&!n.openEnd&&e.depth==r&&t.depth==r){let r=e.parent,i=r.content;return it(r,i.cut(0,e.parentOffset).append(n.content).append(i.cut(t.parentOffset)))}{let{start:i,end:o}=st(n,e);return it(a,at(e,i,o,t,r))}}function et(e,t){if(!t.type.compatibleContent(e.type))throw new Ye(`Cannot join `+t.type.name+` onto `+e.type.name)}function tt(e,t,n){let r=e.node(n);return et(r,t.node(n)),r}function nt(e,t){let n=t.length-1;n>=0&&e.isText&&e.sameMarkup(t[n])?t[n]=e.withText(t[n].text+e.text):t.push(e)}function rt(e,t,n,r){let i=(t||e).node(n),a=0,o=t?t.index(n):i.childCount;e&&(a=e.index(n),e.depth>n?a++:e.textOffset&&(nt(e.nodeAfter,r),a++));for(let e=a;e<o;e++)nt(i.child(e),r);t&&t.depth==n&&t.textOffset&&nt(t.nodeBefore,r)}function it(e,t){if(!e.type.validContent(t))throw new Ye(`Invalid content for node `+e.type.name);return e.copy(t)}function at(e,t,n,r,i){let a=e.depth>i&&tt(e,t,i+1),o=r.depth>i&&tt(n,r,i+1),s=[];return rt(null,e,i,s),a&&o&&t.index(i)==n.index(i)?(et(a,o),nt(it(a,at(e,t,n,r,i+1)),s)):(a&&nt(it(a,ot(e,t,i+1)),s),rt(t,n,i,s),o&&nt(it(o,ot(n,r,i+1)),s)),rt(r,null,i,s),new H(s)}function ot(e,t,n){let r=[];return rt(null,e,n,r),e.depth>n&&nt(it(tt(e,t,n+1),ot(e,t,n+1)),r),rt(t,null,n,r),new H(r)}function st(e,t){let n=t.depth-e.openStart,r=t.node(n).copy(e.content);for(let e=n-1;e>=0;e--)r=t.node(e).copy(H.from(r));return{start:r.resolveNoCache(e.openStart+n),end:r.resolveNoCache(r.content.size-e.openEnd-n)}}var ct=class e{constructor(e,t,n){this.pos=e,this.path=t,this.parentOffset=n,this.depth=t.length/3-1}resolveDepth(e){return e==null?this.depth:e<0?this.depth+e:e}get parent(){return this.node(this.depth)}get doc(){return this.node(0)}node(e){return this.path[this.resolveDepth(e)*3]}index(e){return this.path[this.resolveDepth(e)*3+1]}indexAfter(e){return e=this.resolveDepth(e),this.index(e)+(e==this.depth&&!this.textOffset?0:1)}start(e){return e=this.resolveDepth(e),e==0?0:this.path[e*3-1]+1}end(e){return e=this.resolveDepth(e),this.start(e)+this.node(e).content.size}before(e){if(e=this.resolveDepth(e),!e)throw RangeError(`There is no position before the top-level node`);return e==this.depth+1?this.pos:this.path[e*3-1]}after(e){if(e=this.resolveDepth(e),!e)throw RangeError(`There is no position after the top-level node`);return e==this.depth+1?this.pos:this.path[e*3-1]+this.path[e*3].nodeSize}get textOffset(){return this.pos-this.path[this.path.length-1]}get nodeAfter(){let e=this.parent,t=this.index(this.depth);if(t==e.childCount)return null;let n=this.pos-this.path[this.path.length-1],r=e.child(t);return n?e.child(t).cut(n):r}get nodeBefore(){let e=this.index(this.depth),t=this.pos-this.path[this.path.length-1];return t?this.parent.child(e).cut(0,t):e==0?null:this.parent.child(e-1)}posAtIndex(e,t){t=this.resolveDepth(t);let n=this.path[t*3],r=t==0?0:this.path[t*3-1]+1;for(let t=0;t<e;t++)r+=n.child(t).nodeSize;return r}marks(){let e=this.parent,t=this.index();if(e.content.size==0)return U.none;if(this.textOffset)return e.child(t).marks;let n=e.maybeChild(t-1),r=e.maybeChild(t);if(!n){let e=n;n=r,r=e}let i=n.marks;for(var a=0;a<i.length;a++)i[a].type.spec.inclusive!==!1||r&&i[a].isInSet(r.marks)||(i=i[a--].removeFromSet(i));return i}marksAcross(e){let t=this.parent.maybeChild(this.index());if(!t||!t.isInline)return null;let n=t.marks,r=e.parent.maybeChild(e.index());for(var i=0;i<n.length;i++)n[i].type.spec.inclusive!==!1||r&&n[i].isInSet(r.marks)||(n=n[i--].removeFromSet(n));return n}sharedDepth(e){for(let t=this.depth;t>0;t--)if(this.start(t)<=e&&this.end(t)>=e)return t;return 0}blockRange(e=this,t){if(e.pos<this.pos)return e.blockRange(this);for(let n=this.depth-(this.parent.inlineContent||this.pos==e.pos?1:0);n>=0;n--)if(e.pos<=this.end(n)&&(!t||t(this.node(n))))return new ft(this,e,n);return null}sameParent(e){return this.pos-this.parentOffset==e.pos-e.parentOffset}max(e){return e.pos>this.pos?e:this}min(e){return e.pos<this.pos?e:this}toString(){let e=``;for(let t=1;t<=this.depth;t++)e+=(e?`/`:``)+this.node(t).type.name+`_`+this.index(t-1);return e+`:`+this.parentOffset}static resolve(t,n){if(!(n>=0&&n<=t.content.size))throw RangeError(`Position `+n+` out of range`);let r=[],i=0,a=n;for(let e=t;;){let{index:t,offset:n}=e.content.findIndex(a),o=a-n;if(r.push(e,t,i+n),!o||(e=e.child(t),e.isText))break;a=o-1,i+=n+1}return new e(n,r,a)}static resolveCached(t,n){let r=dt.get(t);if(r)for(let e=0;e<r.elts.length;e++){let t=r.elts[e];if(t.pos==n)return t}else dt.set(t,r=new lt);let i=r.elts[r.i]=e.resolve(t,n);return r.i=(r.i+1)%ut,i}},lt=class{constructor(){this.elts=[],this.i=0}};let ut=12,dt=new WeakMap;var ft=class{constructor(e,t,n){this.$from=e,this.$to=t,this.depth=n}get start(){return this.$from.before(this.depth+1)}get end(){return this.$to.after(this.depth+1)}get parent(){return this.$from.node(this.depth)}get startIndex(){return this.$from.index(this.depth)}get endIndex(){return this.$to.indexAfter(this.depth)}};let pt=Object.create(null);var G=class e{constructor(e,t,n,r=U.none){this.type=e,this.attrs=t,this.marks=r,this.content=n||H.empty}get children(){return this.content.content}get nodeSize(){return this.isLeaf?1:2+this.content.size}get childCount(){return this.content.childCount}child(e){return this.content.child(e)}maybeChild(e){return this.content.maybeChild(e)}forEach(e){this.content.forEach(e)}nodesBetween(e,t,n,r=0){this.content.nodesBetween(e,t,n,r,this)}descendants(e){this.nodesBetween(0,this.content.size,e)}get textContent(){return this.isLeaf&&this.type.spec.leafText?this.type.spec.leafText(this):this.textBetween(0,this.content.size,``)}textBetween(e,t,n,r){return this.content.textBetween(e,t,n,r)}get firstChild(){return this.content.firstChild}get lastChild(){return this.content.lastChild}eq(e){return this==e||this.sameMarkup(e)&&this.content.eq(e.content)}sameMarkup(e){return this.hasMarkup(e.type,e.attrs,e.marks)}hasMarkup(e,t,n){return this.type==e&&Je(this.attrs,t||e.defaultAttrs||pt)&&U.sameSet(this.marks,n||U.none)}copy(t=null){return t==this.content?this:new e(this.type,this.attrs,t,this.marks)}mark(t){return t==this.marks?this:new e(this.type,this.attrs,this.content,t)}cut(e,t=this.content.size){return e==0&&t==this.content.size?this:this.copy(this.content.cut(e,t))}slice(e,t=this.content.size,n=!1){if(e==t)return W.empty;let r=this.resolve(e),i=this.resolve(t),a=n?0:r.sharedDepth(t),o=r.start(a);return new W(r.node(a).content.cut(r.pos-o,i.pos-o),r.depth-a,i.depth-a)}replace(e,t,n){return Qe(this.resolve(e),this.resolve(t),n)}nodeAt(e){for(let t=this;;){let{index:n,offset:r}=t.content.findIndex(e);if(t=t.maybeChild(n),!t)return null;if(r==e||t.isText)return t;e-=r+1}}childAfter(e){let{index:t,offset:n}=this.content.findIndex(e);return{node:this.content.maybeChild(t),index:t,offset:n}}childBefore(e){if(e==0)return{node:null,index:0,offset:0};let{index:t,offset:n}=this.content.findIndex(e);if(n<e)return{node:this.content.child(t),index:t,offset:n};let r=this.content.child(t-1);return{node:r,index:t-1,offset:n-r.nodeSize}}resolve(e){return ct.resolveCached(this,e)}resolveNoCache(e){return ct.resolve(this,e)}rangeHasMark(e,t,n){let r=!1;return t>e&&this.nodesBetween(e,t,e=>(n.isInSet(e.marks)&&(r=!0),!r)),r}get isBlock(){return this.type.isBlock}get isTextblock(){return this.type.isTextblock}get inlineContent(){return this.type.inlineContent}get isInline(){return this.type.isInline}get isText(){return this.type.isText}get isLeaf(){return this.type.isLeaf}get isAtom(){return this.type.isAtom}toString(){if(this.type.spec.toDebugString)return this.type.spec.toDebugString(this);let e=this.type.name;return this.content.size&&(e+=`(`+this.content.toStringInner()+`)`),gt(this.marks,e)}contentMatchAt(e){let t=this.type.contentMatch.matchFragment(this.content,0,e);if(!t)throw Error(`Called contentMatchAt on a node with invalid content`);return t}canReplace(e,t,n=H.empty,r=0,i=n.childCount){let a=this.contentMatchAt(e).matchFragment(n,r,i),o=a&&a.matchFragment(this.content,t);if(!o||!o.validEnd)return!1;for(let e=r;e<i;e++)if(!this.type.allowsMarks(n.child(e).marks))return!1;return!0}canReplaceWith(e,t,n,r){if(r&&!this.type.allowsMarks(r))return!1;let i=this.contentMatchAt(e).matchType(n),a=i&&i.matchFragment(this.content,t);return a?a.validEnd:!1}canAppend(e){return e.content.size?this.canReplace(this.childCount,this.childCount,e.content):this.type.compatibleContent(e.type)}check(){this.type.checkContent(this.content),_t(this.type.attrs,this.attrs,`node`,this.type.name);let e=U.none;for(let t=0;t<this.marks.length;t++){let n=this.marks[t];_t(n.type.attrs,n.attrs,`mark`,n.type.name),e=n.addToSet(e)}if(!U.sameSet(e,this.marks))throw RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map(e=>e.type.name)}`);this.content.forEach(e=>e.check())}toJSON(){let e={type:this.type.name};for(let t in this.attrs){e.attrs=this.attrs;break}return this.content.size&&(e.content=this.content.toJSON()),this.marks.length&&(e.marks=this.marks.map(e=>e.toJSON())),e}static fromJSON(e,t){if(!t)throw RangeError(`Invalid input for Node.fromJSON`);let n;if(t.marks){if(!Array.isArray(t.marks))throw RangeError(`Invalid mark data for Node.fromJSON`);n=t.marks.map(e.markFromJSON)}if(t.type==`text`){if(typeof t.text!=`string`)throw RangeError(`Invalid text node in JSON`);return e.text(t.text,n)}let r=H.fromJSON(e,t.content);return e.nodeType(t.type).create(t.attrs,r,n)}};G.prototype.text=void 0;let mt=(()=>{let{stack:e}=Error(`/`);if(!e||!/\n\s*at\s/.test(e))return e=>e;let t=Object.create(null);return e=>(t[e],e)})();var ht=class e extends G{constructor(e,t,n,r){if(super(e,t,null,r),!n)throw RangeError(`Empty text nodes are not allowed`);this.text=n}toString(){return this.type.spec.toDebugString?this.type.spec.toDebugString(this):gt(this.marks,JSON.stringify(this.text))}get textContent(){return this.text}textBetween(e,t){return mt(this.text.slice(e,t))}get nodeSize(){return this.text.length}mark(t){return t==this.marks?this:new e(this.type,this.attrs,this.text,t)}withText(t){return t==this.text?this:new e(this.type,this.attrs,t,this.marks)}cut(e=0,t=this.text.length){return e==0&&t==this.text.length?this:this.withText(mt(this.text.slice(e,t)))}eq(e){return this.sameMarkup(e)&&this.text==e.text}toJSON(){let e=super.toJSON();return e.text=this.text,e}};function gt(e,t){for(let n=e.length-1;n>=0;n--)t=e[n].type.name+`(`+t+`)`;return t}function _t(e,t,n,r){for(let i in t)if(!(i in e))throw RangeError(`Unsupported attribute ${i} for ${n} of type ${r}`);for(let n in e)e[n].validate&&e[n].validate(t[n])}var vt=class e{constructor(e){this.validEnd=e,this.next=[],this.wrapCache=[]}static parse(t,n){let r=new yt(t,n);if(r.next==null)return e.empty;let i=bt(r);r.next&&r.err(`Unexpected trailing text`);let a=At(Dt(i));return jt(a,r),a}matchType(e){for(let t=0;t<this.next.length;t++)if(this.next[t].type==e)return this.next[t].next;return null}matchFragment(e,t=0,n=e.childCount){let r=this;for(let i=t;r&&i<n;i++)r=r.matchType(e.child(i).type);return r}get inlineContent(){return this.next.length!=0&&this.next[0].type.isInline}get defaultType(){for(let e=0;e<this.next.length;e++){let{type:t}=this.next[e];if(!(t.isText||t.hasRequiredAttrs()))return t}return null}compatible(e){for(let t=0;t<this.next.length;t++)for(let n=0;n<e.next.length;n++)if(this.next[t].type==e.next[n].type)return!0;return!1}fillBefore(e,t=!1,n=0){let r=[this];function i(a,o){let s=a.matchFragment(e,n);if(s&&(!t||s.validEnd))return H.from(o.map(e=>e.createAndFill()));for(let e=0;e<a.next.length;e++){let{type:t,next:n}=a.next[e];if(!(t.isText||t.hasRequiredAttrs())&&r.indexOf(n)==-1){r.push(n);let e=i(n,o.concat(t));if(e)return e}}return null}return i(this,[])}findWrapping(e){for(let t=0;t<this.wrapCache.length;t+=2)if(this.wrapCache[t]==e)return this.wrapCache[t+1];let t=this.computeWrapping(e);return this.wrapCache.push(e,t),t}computeWrapping(e){let t=Object.create(null),n=[{match:this,type:null,via:null}];for(;n.length;){let r=n.shift(),i=r.match;if(i.matchType(e)){let e=[];for(let t=r;t.type;t=t.via)e.push(t.type);return e.reverse()}for(let e=0;e<i.next.length;e++){let{type:a,next:o}=i.next[e];a.isLeaf||a.hasRequiredAttrs()||a.name in t||r.type&&!o.validEnd||(n.push({match:a.contentMatch,type:a,via:r}),t[a.name]=!0)}}return null}get edgeCount(){return this.next.length}edge(e){if(e>=this.next.length)throw RangeError(`There's no ${e}th edge in this content match`);return this.next[e]}toString(){let e=[];function t(n){e.push(n);for(let r=0;r<n.next.length;r++)e.indexOf(n.next[r].next)==-1&&t(n.next[r].next)}return t(this),e.map((t,n)=>{let r=n+(t.validEnd?`*`:` `)+` `;for(let n=0;n<t.next.length;n++)r+=(n?`, `:``)+t.next[n].type.name+`->`+e.indexOf(t.next[n].next);return r}).join(`
`)}};vt.empty=new vt(!0);var yt=class{constructor(e,t){this.string=e,this.nodeTypes=t,this.inline=null,this.pos=0,this.tokens=e.split(/\s*(?=\b|\W|$)/),this.tokens[this.tokens.length-1]==``&&this.tokens.pop(),this.tokens[0]==``&&this.tokens.shift()}get next(){return this.tokens[this.pos]}eat(e){return this.next==e&&(this.pos++||!0)}err(e){throw SyntaxError(e+` (in content expression '`+this.string+`')`)}};function bt(e){let t=[];do t.push(xt(e));while(e.eat(`|`));return t.length==1?t[0]:{type:`choice`,exprs:t}}function xt(e){let t=[];do t.push(St(e));while(e.next&&e.next!=`)`&&e.next!=`|`);return t.length==1?t[0]:{type:`seq`,exprs:t}}function St(e){let t=Et(e);for(;;)if(e.eat(`+`))t={type:`plus`,expr:t};else if(e.eat(`*`))t={type:`star`,expr:t};else if(e.eat(`?`))t={type:`opt`,expr:t};else if(e.eat(`{`))t=wt(e,t);else break;return t}function Ct(e){/\D/.test(e.next)&&e.err(`Expected number, got '`+e.next+`'`);let t=Number(e.next);return e.pos++,t}function wt(e,t){let n=Ct(e),r=n;return e.eat(`,`)&&(r=e.next==`}`?-1:Ct(e)),e.eat(`}`)||e.err(`Unclosed braced range`),{type:`range`,min:n,max:r,expr:t}}function Tt(e,t){let n=e.nodeTypes,r=n[t];if(r)return[r];let i=[];for(let e in n){let r=n[e];r.isInGroup(t)&&i.push(r)}return i.length==0&&e.err(`No node type or group '`+t+`' found`),i}function Et(e){if(e.eat(`(`)){let t=bt(e);return e.eat(`)`)||e.err(`Missing closing paren`),t}if(/\W/.test(e.next))e.err(`Unexpected token '`+e.next+`'`);else{let t=Tt(e,e.next).map(t=>(e.inline==null?e.inline=t.isInline:e.inline!=t.isInline&&e.err(`Mixing inline and block content`),{type:`name`,value:t}));return e.pos++,t.length==1?t[0]:{type:`choice`,exprs:t}}}function Dt(e){let t=[[]];return i(a(e,0),n()),t;function n(){return t.push([])-1}function r(e,n,r){let i={term:r,to:n};return t[e].push(i),i}function i(e,t){e.forEach(e=>e.to=t)}function a(e,t){if(e.type==`choice`)return e.exprs.reduce((e,n)=>e.concat(a(n,t)),[]);if(e.type==`seq`)for(let r=0;;r++){let o=a(e.exprs[r],t);if(r==e.exprs.length-1)return o;i(o,t=n())}else if(e.type==`star`){let o=n();return r(t,o),i(a(e.expr,o),o),[r(o)]}else if(e.type==`plus`){let o=n();return i(a(e.expr,t),o),i(a(e.expr,o),o),[r(o)]}else if(e.type==`opt`)return[r(t)].concat(a(e.expr,t));else if(e.type==`range`){let o=t;for(let t=0;t<e.min;t++){let t=n();i(a(e.expr,o),t),o=t}if(e.max==-1)i(a(e.expr,o),o);else for(let t=e.min;t<e.max;t++){let t=n();r(o,t),i(a(e.expr,o),t),o=t}return[r(o)]}else if(e.type==`name`)return[r(t,void 0,e.value)];else throw Error(`Unknown expr type`)}}function Ot(e,t){return t-e}function kt(e,t){let n=[];return r(t),n.sort(Ot);function r(t){let i=e[t];if(i.length==1&&!i[0].term)return r(i[0].to);n.push(t);for(let e=0;e<i.length;e++){let{term:t,to:a}=i[e];!t&&n.indexOf(a)==-1&&r(a)}}}function At(e){let t=Object.create(null);return n(kt(e,0));function n(r){let i=[];r.forEach(t=>{e[t].forEach(({term:t,to:n})=>{if(!t)return;let r;for(let e=0;e<i.length;e++)i[e][0]==t&&(r=i[e][1]);kt(e,n).forEach(e=>{r||i.push([t,r=[]]),r.indexOf(e)==-1&&r.push(e)})})});let a=t[r.join(`,`)]=new vt(r.indexOf(e.length-1)>-1);for(let e=0;e<i.length;e++){let r=i[e][1].sort(Ot);a.next.push({type:i[e][0],next:t[r.join(`,`)]||n(r)})}return a}}function jt(e,t){for(let n=0,r=[e];n<r.length;n++){let e=r[n],i=!e.validEnd,a=[];for(let t=0;t<e.next.length;t++){let{type:n,next:o}=e.next[t];a.push(n.name),i&&!(n.isText||n.hasRequiredAttrs())&&(i=!1),r.indexOf(o)==-1&&r.push(o)}i&&t.err(`Only non-generatable nodes (`+a.join(`, `)+`) in a required position (see https://prosemirror.net/docs/guide/#generatable)`)}}function Mt(e){let t=Object.create(null);for(let n in e){let r=e[n];if(!r.hasDefault)return null;t[n]=r.default}return t}function Nt(e,t){let n=Object.create(null);for(let r in e){let i=e[r],a=t&&t[r];if(a===void 0){if(i.hasDefault)a=i.default;else throw RangeError(`No value supplied for attribute `+r)}else i.validate&&i.validate(a);n[r]=a}return n}function Pt(e,t){let n=Object.create(null);if(t)for(let r in t)n[r]=new Rt(e,r,t[r]);return n}var Ft=class e{constructor(e,t,n){this.name=e,this.schema=t,this.spec=n,this.markSet=null,this.groups=n.group?n.group.split(` `):[],this.attrs=Pt(e,n.attrs),this.defaultAttrs=Mt(this.attrs),this.contentMatch=null,this.inlineContent=null,this.isBlock=!(n.inline||e==`text`),this.isText=e==`text`}get isInline(){return!this.isBlock}get isTextblock(){return this.isBlock&&this.inlineContent}get isLeaf(){return this.contentMatch==vt.empty}get isAtom(){return this.isLeaf||!!this.spec.atom}isInGroup(e){return this.groups.indexOf(e)>-1}get whitespace(){return this.spec.whitespace||(this.spec.code?`pre`:`normal`)}hasRequiredAttrs(){for(let e in this.attrs)if(this.attrs[e].isRequired)return!0;return!1}compatibleContent(e){return this==e||this.contentMatch.compatible(e.contentMatch)}computeAttrs(e){return!e&&this.defaultAttrs?this.defaultAttrs:Nt(this.attrs,e)}create(e=null,t,n){if(this.isText)throw Error(`NodeType.create can't construct text nodes`);return new G(this,this.computeAttrs(e),H.from(t),U.setFrom(n))}createChecked(e=null,t,n){return t=H.from(t),this.checkContent(t),new G(this,this.computeAttrs(e),t,U.setFrom(n))}createAndFill(e=null,t,n){if(e=this.computeAttrs(e),t=H.from(t),t.size){let e=this.contentMatch.fillBefore(t);if(!e)return null;t=e.append(t)}let r=this.contentMatch.matchFragment(t),i=r&&r.fillBefore(H.empty,!0);return i?new G(this,e,t.append(i),U.setFrom(n)):null}validContent(e){let t=this.contentMatch.matchFragment(e);if(!t||!t.validEnd)return!1;for(let t=0;t<e.childCount;t++)if(!this.allowsMarks(e.child(t).marks))return!1;return!0}checkContent(e){if(!this.validContent(e))throw RangeError(`Invalid content for node ${this.name}: ${e.toString().slice(0,50)}`)}checkAttrs(e){}allowsMarkType(e){return this.markSet==null||this.markSet.indexOf(e)>-1}allowsMarks(e){if(this.markSet==null)return!0;for(let t=0;t<e.length;t++)if(!this.allowsMarkType(e[t].type))return!1;return!0}allowedMarks(e){if(this.markSet==null)return e;let t;for(let n=0;n<e.length;n++)this.allowsMarkType(e[n].type)?t&&t.push(e[n]):t||=e.slice(0,n);return t?t.length?t:U.none:e}static compile(t,n){let r=Object.create(null);t.forEach((t,i)=>r[t]=new e(t,n,i));let i=n.spec.topNode||`doc`;if(!r[i])throw RangeError(`Schema is missing its top node type ('`+i+`')`);if(!r.text)throw RangeError(`Every schema needs a 'text' type`);for(let e in r.text.attrs)throw RangeError(`The text node type should not have attributes`);return r}};function It(e,t,n){let r=n.split(`|`);return n=>{let i=n===null?`null`:typeof n;if(r.indexOf(i)<0)throw new Lt(`Expected value of type ${r} for attribute ${t} on type ${e}, got ${i}`)}}var Lt=class extends Error{constructor(e,t){super(e),this.cause=t}},Rt=class{constructor(e,t,n){this.hasDefault=Object.prototype.hasOwnProperty.call(n,`default`),this.default=n.default;let{validate:r}=n;this.validate=typeof r==`string`?It(e,t,r):r?e=>{try{r(e)}catch(e){throw e instanceof Lt?e:e instanceof Error?new Lt(e.message,e):new Lt(String(e))}}:void 0}get isRequired(){return!this.hasDefault}},zt=class e{constructor(e,t,n,r){this.name=e,this.rank=t,this.schema=n,this.spec=r,this.attrs=Pt(e,r.attrs),this.excluded=null;let i=Mt(this.attrs);this.instance=i?new U(this,i):null}create(e=null){return!e&&this.instance?this.instance:new U(this,Nt(this.attrs,e))}static compile(t,n){let r=Object.create(null),i=0;return t.forEach((t,a)=>r[t]=new e(t,i++,n,a)),r}removeFromSet(e){for(var t=0;t<e.length;t++)e[t].type==this&&(e=e.slice(0,t).concat(e.slice(t+1)),t--);return e}isInSet(e){for(let t=0;t<e.length;t++)if(e[t].type==this)return e[t]}excludes(e){return this.excluded.indexOf(e)>-1}},Bt=class{constructor(e){this.linebreakReplacement=null,this.cached=Object.create(null);let t=this.spec={};for(let n in e)t[n]=e[n];t.nodes=Ve.from(e.nodes),t.marks=Ve.from(e.marks||{}),this.nodes=Ft.compile(this.spec.nodes,this),this.marks=zt.compile(this.spec.marks,this);let n=Object.create(null);for(let e in this.nodes){if(e in this.marks)throw RangeError(e+` can not be both a node and a mark`);let t=this.nodes[e],r=t.spec.content||``,i=t.spec.marks;if(t.contentMatch=n[r]||(n[r]=vt.parse(r,this.nodes)),t.inlineContent=t.contentMatch.inlineContent,t.spec.linebreakReplacement){if(this.linebreakReplacement)throw RangeError(`Multiple linebreak nodes defined`);if(!t.isInline||!t.isLeaf)throw RangeError(`Linebreak replacement nodes must be inline leaf nodes`);this.linebreakReplacement=t}t.markSet=i==`_`?null:i?Vt(this,i.split(` `)):i==``||!t.inlineContent?[]:null}for(let e in this.marks){let t=this.marks[e],n=t.spec.excludes;t.excluded=n==null?[t]:n==``?[]:Vt(this,n.split(` `))}this.nodeFromJSON=e=>G.fromJSON(this,e),this.markFromJSON=e=>U.fromJSON(this,e),this.topNodeType=this.nodes[this.spec.topNode||`doc`],this.cached.wrappings=Object.create(null)}node(e,t=null,n,r){if(typeof e==`string`)e=this.nodeType(e);else if(!(e instanceof Ft))throw RangeError(`Invalid node type: `+e);else if(e.schema!=this)throw RangeError(`Node type from different schema used (`+e.name+`)`);return e.createChecked(t,n,r)}text(e,t){let n=this.nodes.text;return new ht(n,n.defaultAttrs,e,U.setFrom(t))}mark(e,t){return typeof e==`string`&&(e=this.marks[e]),e.create(t)}nodeType(e){let t=this.nodes[e];if(!t)throw RangeError(`Unknown node type: `+e);return t}};function Vt(e,t){let n=[];for(let r=0;r<t.length;r++){let i=t[r],a=e.marks[i],o=a;if(a)n.push(a);else for(let t in e.marks){let r=e.marks[t];(i==`_`||r.spec.group&&r.spec.group.split(` `).indexOf(i)>-1)&&n.push(o=r)}if(!o)throw SyntaxError(`Unknown mark type: '`+t[r]+`'`)}return n}function Ht(e){return e.tag!=null}function Ut(e){return e.style!=null}var Wt=class e{constructor(e,t){this.schema=e,this.rules=t,this.tags=[],this.styles=[];let n=this.matchedStyles=[];t.forEach(e=>{if(Ht(e))this.tags.push(e);else if(Ut(e)){let t=/[^=]*/.exec(e.style)[0];n.indexOf(t)<0&&n.push(t),this.styles.push(e)}}),this.normalizeLists=!this.tags.some(t=>{if(!/^(ul|ol)\b/.test(t.tag)||!t.node)return!1;let n=e.nodes[t.node];return n.contentMatch.matchType(n)})}parse(e,t={}){let n=new Xt(this,t,!1);return n.addAll(e,U.none,t.from,t.to),n.finish()}parseSlice(e,t={}){let n=new Xt(this,t,!0);return n.addAll(e,U.none,t.from,t.to),W.maxOpen(n.finish())}matchTag(e,t,n){for(let r=n?this.tags.indexOf(n)+1:0;r<this.tags.length;r++){let n=this.tags[r];if(Qt(e,n.tag)&&(n.namespace===void 0||e.namespaceURI==n.namespace)&&(!n.context||t.matchesContext(n.context))){if(n.getAttrs){let t=n.getAttrs(e);if(t===!1)continue;n.attrs=t||void 0}return n}}}matchStyle(e,t,n,r){for(let i=r?this.styles.indexOf(r)+1:0;i<this.styles.length;i++){let r=this.styles[i],a=r.style;if(!(a.indexOf(e)!=0||r.context&&!n.matchesContext(r.context)||a.length>e.length&&(a.charCodeAt(e.length)!=61||a.slice(e.length+1)!=t))){if(r.getAttrs){let e=r.getAttrs(t);if(e===!1)continue;r.attrs=e||void 0}return r}}}static schemaRules(e){let t=[];function n(e){let n=e.priority==null?50:e.priority,r=0;for(;r<t.length;r++){let e=t[r];if((e.priority==null?50:e.priority)<n)break}t.splice(r,0,e)}for(let t in e.marks){let r=e.marks[t].spec.parseDOM;r&&r.forEach(e=>{n(e=$t(e)),e.mark||e.ignore||e.clearMark||(e.mark=t)})}for(let t in e.nodes){let r=e.nodes[t].spec.parseDOM;r&&r.forEach(e=>{n(e=$t(e)),e.node||e.ignore||e.mark||(e.node=t)})}return t}static fromSchema(t){return t.cached.domParser||(t.cached.domParser=new e(t,e.schemaRules(t)))}};let Gt={address:!0,article:!0,aside:!0,blockquote:!0,body:!0,canvas:!0,dd:!0,div:!0,dl:!0,fieldset:!0,figcaption:!0,figure:!0,footer:!0,form:!0,h1:!0,h2:!0,h3:!0,h4:!0,h5:!0,h6:!0,header:!0,hgroup:!0,hr:!0,li:!0,noscript:!0,ol:!0,output:!0,p:!0,pre:!0,section:!0,table:!0,tfoot:!0,ul:!0},Kt={head:!0,noscript:!0,object:!0,script:!0,style:!0,title:!0},qt={ol:!0,ul:!0};function Jt(e,t,n){return t==null?e&&e.whitespace==`pre`?3:n&-5:!!t|(t===`full`?2:0)}var Yt=class{constructor(e,t,n,r,i,a){this.type=e,this.attrs=t,this.marks=n,this.solid=r,this.options=a,this.content=[],this.activeMarks=U.none,this.match=i||(a&4?null:e.contentMatch)}findWrapping(e){if(!this.match){if(!this.type)return[];let t=this.type.contentMatch.fillBefore(H.from(e));if(t)this.match=this.type.contentMatch.matchFragment(t);else{let t=this.type.contentMatch,n;return(n=t.findWrapping(e.type))?(this.match=t,n):null}}return this.match.findWrapping(e.type)}finish(e){if(!(this.options&1)){let e=this.content[this.content.length-1],t;if(e&&e.isText&&(t=/[ \t\r\n\u000c]+$/.exec(e.text))){let n=e;e.text.length==t[0].length?this.content.pop():this.content[this.content.length-1]=n.withText(n.text.slice(0,n.text.length-t[0].length))}}let t=H.from(this.content);return!e&&this.match&&(t=t.append(this.match.fillBefore(H.empty,!0))),this.type?this.type.create(this.attrs,t,this.marks):t}inlineContext(e){return this.type?this.type.inlineContent:this.content.length?this.content[0].isInline:e.parentNode&&!Gt.hasOwnProperty(e.parentNode.nodeName.toLowerCase())}},Xt=class{constructor(e,t,n){this.parser=e,this.options=t,this.isOpen=n,this.open=0,this.localPreserveWS=!1;let r=t.topNode,i,a=Jt(null,t.preserveWhitespace,0)|(n?4:0);i=r?new Yt(r.type,r.attrs,U.none,!0,t.topMatch||r.type.contentMatch,a):n?new Yt(null,null,U.none,!0,null,a):new Yt(e.schema.topNodeType,null,U.none,!0,null,a),this.nodes=[i],this.find=t.findPositions,this.needsBlock=!1}get top(){return this.nodes[this.open]}addDOM(e,t){e.nodeType==3?this.addTextNode(e,t):e.nodeType==1&&this.addElement(e,t)}addTextNode(e,t){let n=e.nodeValue,r=this.top,i=r.options&2?`full`:this.localPreserveWS||(r.options&1)>0,{schema:a}=this.parser;if(i===`full`||r.inlineContext(e)||/[^ \t\r\n\u000c]/.test(n)){if(!i){if(n=n.replace(/[ \t\r\n\u000c]+/g,` `),/^[ \t\r\n\u000c]/.test(n)&&this.open==this.nodes.length-1){let t=r.content[r.content.length-1],i=e.previousSibling;(!t||i&&i.nodeName==`BR`||t.isText&&/[ \t\r\n\u000c]$/.test(t.text))&&(n=n.slice(1))}}else if(i===`full`)n=n.replace(/\r\n?/g,`
`);else if(a.linebreakReplacement&&/[\r\n]/.test(n)&&this.top.findWrapping(a.linebreakReplacement.create())){let e=n.split(/\r?\n|\r/);for(let n=0;n<e.length;n++)n&&this.insertNode(a.linebreakReplacement.create(),t,!0),e[n]&&this.insertNode(a.text(e[n]),t,!/\S/.test(e[n]));n=``}else n=n.replace(/\r?\n|\r/g,` `);n&&this.insertNode(a.text(n),t,!/\S/.test(n)),this.findInText(e)}else this.findInside(e)}addElement(e,t,n){let r=this.localPreserveWS,i=this.top;(e.tagName==`PRE`||/pre/.test(e.style&&e.style.whiteSpace))&&(this.localPreserveWS=!0);let a=e.nodeName.toLowerCase(),o;qt.hasOwnProperty(a)&&this.parser.normalizeLists&&Zt(e);let s=this.options.ruleFromNode&&this.options.ruleFromNode(e)||(o=this.parser.matchTag(e,this,n));e:if(s?s.ignore:Kt.hasOwnProperty(a))this.findInside(e),this.ignoreFallback(e,t);else if(!s||s.skip||s.closeParent){s&&s.closeParent?this.open=Math.max(0,this.open-1):s&&s.skip.nodeType&&(e=s.skip);let n,r=this.needsBlock;if(Gt.hasOwnProperty(a))i.content.length&&i.content[0].isInline&&this.open&&(this.open--,i=this.top),n=!0,i.type||(this.needsBlock=!0);else if(!e.firstChild){this.leafFallback(e,t);break e}let o=s&&s.skip?t:this.readStyles(e,t);o&&this.addAll(e,o),n&&this.sync(i),this.needsBlock=r}else{let n=this.readStyles(e,t);n&&this.addElementByRule(e,s,n,s.consuming===!1?o:void 0)}this.localPreserveWS=r}leafFallback(e,t){e.nodeName==`BR`&&this.top.type&&this.top.type.inlineContent&&this.addTextNode(e.ownerDocument.createTextNode(`
`),t)}ignoreFallback(e,t){e.nodeName!=`BR`||this.top.type&&this.top.type.inlineContent||this.findPlace(this.parser.schema.text(`-`),t,!0)}readStyles(e,t){let n=e.style;if(n&&n.length)for(let e=0;e<this.parser.matchedStyles.length;e++){let r=this.parser.matchedStyles[e],i=n.getPropertyValue(r);if(i)for(let e;;){let n=this.parser.matchStyle(r,i,this,e);if(!n)break;if(n.ignore)return null;if(t=n.clearMark?t.filter(e=>!n.clearMark(e)):t.concat(this.parser.schema.marks[n.mark].create(n.attrs)),n.consuming===!1)e=n;else break}}return t}addElementByRule(e,t,n,r){let i,a;if(t.node){if(a=this.parser.schema.nodes[t.node],a.isLeaf)this.insertNode(a.create(t.attrs),n,e.nodeName==`BR`)||this.leafFallback(e,n);else{let e=this.enter(a,t.attrs||null,n,t.preserveWhitespace);e&&(i=!0,n=e)}}else{let e=this.parser.schema.marks[t.mark];n=n.concat(e.create(t.attrs))}let o=this.top;if(a&&a.isLeaf)this.findInside(e);else if(r)this.addElement(e,n,r);else if(t.getContent)this.findInside(e),t.getContent(e,this.parser.schema).forEach(e=>this.insertNode(e,n,!1));else{let r=e;typeof t.contentElement==`string`?r=e.querySelector(t.contentElement):typeof t.contentElement==`function`?r=t.contentElement(e):t.contentElement&&(r=t.contentElement),this.findAround(e,r,!0),this.addAll(r,n),this.findAround(e,r,!1)}i&&this.sync(o)&&this.open--}addAll(e,t,n,r){let i=n||0;for(let a=n?e.childNodes[n]:e.firstChild,o=r==null?null:e.childNodes[r];a!=o;a=a.nextSibling,++i)this.findAtPoint(e,i),this.addDOM(a,t);this.findAtPoint(e,i)}findPlace(e,t,n){let r,i;for(let t=this.open,a=0;t>=0;t--){let o=this.nodes[t],s=o.findWrapping(e);if(s&&(!r||r.length>s.length+a)&&(r=s,i=o,!s.length))break;if(o.solid){if(n)break;a+=2}}if(!r)return null;this.sync(i);for(let e=0;e<r.length;e++)t=this.enterInner(r[e],null,t,!1);return t}insertNode(e,t,n){if(e.isInline&&this.needsBlock&&!this.top.type){let e=this.textblockFromContext();e&&(t=this.enterInner(e,null,t))}let r=this.findPlace(e,t,n);if(r){this.closeExtra();let t=this.top;t.match&&=t.match.matchType(e.type);let n=U.none;for(let i of r.concat(e.marks))(t.type?t.type.allowsMarkType(i.type):en(i.type,e.type))&&(n=i.addToSet(n));return t.content.push(e.mark(n)),!0}return!1}enter(e,t,n,r){let i=this.findPlace(e.create(t),n,!1);return i&&=this.enterInner(e,t,n,!0,r),i}enterInner(e,t,n,r=!1,i){this.closeExtra();let a=this.top;a.match=a.match&&a.match.matchType(e);let o=Jt(e,i,a.options);a.options&4&&a.content.length==0&&(o|=4);let s=U.none;return n=n.filter(t=>!(a.type?a.type.allowsMarkType(t.type):en(t.type,e))||(s=t.addToSet(s),!1)),this.nodes.push(new Yt(e,t,s,r,null,o)),this.open++,n}closeExtra(e=!1){let t=this.nodes.length-1;if(t>this.open){for(;t>this.open;t--)this.nodes[t-1].content.push(this.nodes[t].finish(e));this.nodes.length=this.open+1}}finish(){return this.open=0,this.closeExtra(this.isOpen),this.nodes[0].finish(!!(this.isOpen||this.options.topOpen))}sync(e){for(let t=this.open;t>=0;t--)if(this.nodes[t]==e)return this.open=t,!0;else this.localPreserveWS&&(this.nodes[t].options|=1);return!1}get currentPos(){this.closeExtra();let e=0;for(let t=this.open;t>=0;t--){let n=this.nodes[t].content;for(let t=n.length-1;t>=0;t--)e+=n[t].nodeSize;t&&e++}return e}findAtPoint(e,t){if(this.find)for(let n=0;n<this.find.length;n++)this.find[n].node==e&&this.find[n].offset==t&&(this.find[n].pos=this.currentPos)}findInside(e){if(this.find)for(let t=0;t<this.find.length;t++)this.find[t].pos==null&&e.nodeType==1&&e.contains(this.find[t].node)&&(this.find[t].pos=this.currentPos)}findAround(e,t,n){if(e!=t&&this.find)for(let r=0;r<this.find.length;r++)this.find[r].pos==null&&e.nodeType==1&&e.contains(this.find[r].node)&&t.compareDocumentPosition(this.find[r].node)&(n?2:4)&&(this.find[r].pos=this.currentPos)}findInText(e){if(this.find)for(let t=0;t<this.find.length;t++)this.find[t].node==e&&(this.find[t].pos=this.currentPos-(e.nodeValue.length-this.find[t].offset))}matchesContext(e){if(e.indexOf(`|`)>-1)return e.split(/\s*\|\s*/).some(this.matchesContext,this);let t=e.split(`/`),n=this.options.context,r=!this.isOpen&&(!n||n.parent.type==this.nodes[0].type),i=-(n?n.depth+1:0)+ +!r,a=(e,o)=>{for(;e>=0;e--){let s=t[e];if(s==``){if(e==t.length-1||e==0)continue;for(;o>=i;o--)if(a(e-1,o))return!0;return!1}{let e=o>0||o==0&&r?this.nodes[o].type:n&&o>=i?n.node(o-i).type:null;if(!e||e.name!=s&&!e.isInGroup(s))return!1;o--}}return!0};return a(t.length-1,this.open)}textblockFromContext(){let e=this.options.context;if(e)for(let t=e.depth;t>=0;t--){let n=e.node(t).contentMatchAt(e.indexAfter(t)).defaultType;if(n&&n.isTextblock&&n.defaultAttrs)return n}for(let e in this.parser.schema.nodes){let t=this.parser.schema.nodes[e];if(t.isTextblock&&t.defaultAttrs)return t}}};function Zt(e){for(let t=e.firstChild,n=null;t;t=t.nextSibling){let e=t.nodeType==1?t.nodeName.toLowerCase():null;e&&qt.hasOwnProperty(e)&&n?(n.appendChild(t),t=n):e==`li`?n=t:e&&(n=null)}}function Qt(e,t){return(e.matches||e.msMatchesSelector||e.webkitMatchesSelector||e.mozMatchesSelector).call(e,t)}function $t(e){let t={};for(let n in e)t[n]=e[n];return t}function en(e,t){let n=t.schema.nodes;for(let r in n){let i=n[r];if(!i.allowsMarkType(e))continue;let a=[],o=e=>{a.push(e);for(let n=0;n<e.edgeCount;n++){let{type:r,next:i}=e.edge(n);if(r==t||a.indexOf(i)<0&&o(i))return!0}};if(o(i.contentMatch))return!0}}var tn=class e{constructor(e,t){this.nodes=e,this.marks=t}serializeFragment(e,t={},n){n||=rn(t).createDocumentFragment();let r=n,i=[];return e.forEach(e=>{if(i.length||e.marks.length){let n=0,a=0;for(;n<i.length&&a<e.marks.length;){let t=e.marks[a];if(!this.marks[t.type.name])a++;else{if(!t.eq(i[n][0])||t.type.spec.spanning===!1)break;n++,a++}}for(;n<i.length;)r=i.pop()[1];for(;a<e.marks.length;){let n=e.marks[a++],o=this.serializeMark(n,e.isInline,t);o&&(i.push([n,r]),r.appendChild(o.dom),r=o.contentDOM||o.dom)}}r.appendChild(this.serializeNodeInner(e,t))}),n}serializeNodeInner(e,t){if(e.isText)return rn(t).createTextNode(e.text);let{dom:n,contentDOM:r}=cn(rn(t),this.nodes[e.type.name](e),null,e.attrs);if(r){if(e.isLeaf)throw RangeError(`Content hole not allowed in a leaf node spec`);this.serializeFragment(e.content,t,r)}return n}serializeNode(e,t={}){let n=this.serializeNodeInner(e,t);for(let r=e.marks.length-1;r>=0;r--){let i=this.serializeMark(e.marks[r],e.isInline,t);i&&((i.contentDOM||i.dom).appendChild(n),n=i.dom)}return n}serializeMark(e,t,n={}){let r=this.marks[e.type.name];return r&&cn(rn(n),r(e,t),null,e.attrs)}static renderSpec(e,t,n=null,r){return typeof t==`string`?{dom:e.createTextNode(t)}:cn(e,t,n,r)}static fromSchema(t){return t.cached.domSerializer||(t.cached.domSerializer=new e(this.nodesFromSchema(t),this.marksFromSchema(t)))}static nodesFromSchema(e){let t=nn(e.nodes);return t.text||=e=>e.text,t}static marksFromSchema(e){return nn(e.marks)}};function nn(e){let t={};for(let n in e){let r=e[n].spec.toDOM;r&&(t[n]=r)}return t}function rn(e){return e.document||window.document}let an=new WeakMap;function on(e){let t=an.get(e);return t===void 0&&an.set(e,t=sn(e)),t}function sn(e){let t=null;function n(e){if(e&&typeof e==`object`){if(Array.isArray(e)){if(typeof e[0]==`string`)t||=[],t.push(e);else for(let t=0;t<e.length;t++)n(e[t])}else for(let t in e)n(e[t])}}return n(e),t}function cn(e,t,n,r){if(t.nodeType==1)return{dom:t};if(t.dom&&t.dom.nodeType==1)return t;let i=t[0],a;if(typeof i!=`string`)throw RangeError(`Invalid array passed to renderSpec`);if(r&&(a=on(r))&&a.indexOf(t)>-1)throw RangeError(`Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.`);let o=i.indexOf(` `);o>0&&(n=i.slice(0,o),i=i.slice(o+1));let s,c=n?e.createElementNS(n,i):e.createElement(i),l=t[1],u=1;if(l&&typeof l==`object`&&l.nodeType==null&&!Array.isArray(l)){u=2;for(let e in l)if(l[e]!=null){let t=e.indexOf(` `);t>0?c.setAttributeNS(e.slice(0,t),e.slice(t+1),l[e]):e==`style`&&c.style?c.style.cssText=l[e]:c.setAttribute(e,l[e])}}for(let i=u;i<t.length;i++){let a=t[i];if(a===0){if(i<t.length-1||i>u)throw RangeError(`Content hole must be the only child of its parent node`);return{dom:c,contentDOM:c}}if(typeof a==`string`)c.appendChild(e.createTextNode(a));else{let{dom:t,contentDOM:i}=cn(e,a,n,r);if(c.appendChild(t),i){if(s)throw RangeError(`Multiple content holes`);s=i}}}return{dom:c,contentDOM:s}}let ln=65535,un=2**16;function dn(e,t){return e+t*un}function fn(e){return e&ln}function pn(e){return(e-(e&ln))/un}var mn=class{constructor(e,t,n){this.pos=e,this.delInfo=t,this.recover=n}get deleted(){return(this.delInfo&8)>0}get deletedBefore(){return(this.delInfo&5)>0}get deletedAfter(){return(this.delInfo&6)>0}get deletedAcross(){return(this.delInfo&4)>0}},hn=class e{constructor(t,n=!1){if(this.ranges=t,this.inverted=n,!t.length&&e.empty)return e.empty}recover(e){let t=0,n=fn(e);if(!this.inverted)for(let e=0;e<n;e++)t+=this.ranges[e*3+2]-this.ranges[e*3+1];return this.ranges[n*3]+t+pn(e)}mapResult(e,t=1){return this._map(e,t,!1)}map(e,t=1){return this._map(e,t,!0)}_map(e,t,n){let r=0,i=this.inverted?2:1,a=this.inverted?1:2;for(let o=0;o<this.ranges.length;o+=3){let s=this.ranges[o]-(this.inverted?r:0);if(s>e)break;let c=this.ranges[o+i],l=this.ranges[o+a],u=s+c;if(e<=u){let i=c?e==s?-1:e==u?1:t:t,a=s+r+(i<0?0:l);if(n)return a;let d=e==(t<0?s:u)?null:dn(o/3,e-s),f=0;return c&&(f|=e==s?2:e==u?1:4,(t<0?e!=s:e!=u)&&(f|=8)),new mn(a,f,d)}r+=l-c}return n?e+r:new mn(e+r,0,null)}touches(e,t){let n=0,r=fn(t),i=this.inverted?2:1,a=this.inverted?1:2;for(let t=0;t<this.ranges.length;t+=3){let o=this.ranges[t]-(this.inverted?n:0);if(o>e)break;let s=this.ranges[t+i];if(e<=o+s&&t==r*3)return!0;n+=this.ranges[t+a]-s}return!1}forEach(e){let t=this.inverted?2:1,n=this.inverted?1:2;for(let r=0,i=0;r<this.ranges.length;r+=3){let a=this.ranges[r],o=a-(this.inverted?i:0),s=a+(this.inverted?0:i),c=this.ranges[r+t],l=this.ranges[r+n];e(o,o+c,s,s+l),i+=l-c}}invert(){return new e(this.ranges,!this.inverted)}compose(t){if(!this.ranges.length)return t;if(!t.ranges.length)return this;let n=new gn(this),r=new gn(t),i=[];for(;;){if(n.fromA==1e9&&r.fromA==1e9)return new e(i);let t,a,o,s;for(n.fromB<r.fromA?({fromA:t,del:o,ins:s}=n,a=n.fromB+s,n.next()):({del:o,ins:s}=r,t=r.fromA-n.off,a=r.fromA+o,r.next());;)if(n.fromB<r.fromA&&n.fromB<a){let e=Math.min(n.fromB+n.ins,a)-n.fromB;o+=n.del-e,s+=n.ins-e,a=Math.max(a,n.fromB+n.ins),n.next()}else if(r.fromA<a){let e=Math.min(r.fromA+r.del,a)-r.fromA;o+=r.del-e,s+=r.ins-e,a=Math.max(a,r.fromA+r.del),r.next()}else break;i.push(t,o,s)}}toString(){return(this.inverted?`-`:``)+JSON.stringify(this.ranges)}static offset(t){return t==0?e.empty:new e(t<0?[0,-t,0]:[0,0,t])}};hn.empty=new hn([]);var gn=class{constructor(e){this.fromA=-1,this.fromB=-1,this.del=0,this.ins=0,this.off=0,this.i=0,this.ranges=e.ranges,this.inverted=e.inverted,this.next()}next(){return this.off+=this.ins-this.del,this.i==this.ranges.length?(this.fromA=this.fromB=1e9,this.ins=this.del=0):this.inverted?(this.fromB=this.ranges[this.i++],this.ins=this.ranges[this.i++],this.del=this.ranges[this.i++],this.fromA=this.fromB-this.off):(this.fromA=this.ranges[this.i++],this.del=this.ranges[this.i++],this.ins=this.ranges[this.i++],this.fromB=this.fromA+this.off),this}},_n=class e{constructor(e,t,n=0,r=e?e.length:0){this.mirror=t,this.from=n,this.to=r,this._maps=e||[],this.ownData=!(e||t)}get maps(){return this._maps}slice(t=0,n=this.maps.length){return new e(this._maps,this.mirror,t,n)}appendMap(e,t){this.ownData||=(this._maps=this._maps.slice(),this.mirror=this.mirror&&this.mirror.slice(),!0),this.to=this._maps.push(e),t!=null&&this.setMirror(this._maps.length-1,t)}appendMapping(e){for(let t=e.from,n=this._maps.length;t<e.to;t++){let r=e.getMirror(t);r!=null&&(r=r<t&&r>=e.from?n+(r-e.from):void 0),this.appendMap(e._maps[t],r)}}getMirror(e){if(this.mirror){for(let t=0;t<this.mirror.length;t++)if(this.mirror[t]==e)return this.mirror[t+(t%2?-1:1)]}}setMirror(e,t){this.mirror||=[],this.mirror.push(e,t)}appendMappingInverted(e){for(let t=e.to-1,n=this._maps.length+(e.to-e.from);t>=e.from;t--){let r=e.getMirror(t);r!=null&&(r=r>t&&r<e.to?n-(r-e.from)-1:void 0),this.appendMap(e._maps[t].invert(),r)}}invert(){let t=new e;return t.appendMappingInverted(this),t}map(e,t=1){if(this.mirror)return this._map(e,t,!0);for(let n=this.from;n<this.to;n++)e=this._maps[n].map(e,t);return e}mapResult(e,t=1){return this._map(e,t,!1)}_map(e,t,n){let r=0;for(let n=this.from;n<this.to;n++){let i=this._maps[n].mapResult(e,t);if(i.recover!=null){let t=this.getMirror(n);if(t!=null&&t>n&&t<this.to){n=t,e=this._maps[t].recover(i.recover);continue}}r|=i.delInfo,e=i.pos}return n?e:new mn(e,r,null)}};let vn=Object.create(null);var yn=class{getMap(){return hn.empty}merge(e){return null}static fromJSON(e,t){if(!t||!t.stepType)throw RangeError(`Invalid input for Step.fromJSON`);let n=vn[t.stepType];if(!n)throw RangeError(`No step type ${t.stepType} defined`);return n.fromJSON(e,t)}static jsonID(e,t){if(e in vn)throw RangeError(`Duplicate use of step JSON ID `+e);return vn[e]=t,t.prototype.jsonID=e,t}},bn=class e{constructor(e,t){this.doc=e,this.failed=t}static ok(t){return new e(t,null)}static fail(t){return new e(null,t)}static fromReplace(t,n,r,i){try{return e.ok(t.replace(n,r,i))}catch(t){if(t instanceof Ye)return e.fail(t.message);throw t}}};function xn(e,t,n){let r=[];for(let i=0;i<e.childCount;i++){let a=e.child(i);a.content.size&&(a=a.copy(xn(a.content,t,a))),a.isInline&&(a=t(a,n,i)),r.push(a)}return H.fromArray(r)}var Sn=class e extends yn{constructor(e,t,n){super(),this.from=e,this.to=t,this.mark=n}apply(e){let t=e.slice(this.from,this.to),n=e.resolve(this.from),r=n.node(n.sharedDepth(this.to)),i=new W(xn(t.content,(e,t)=>!e.isAtom||!t.type.allowsMarkType(this.mark.type)?e:e.mark(this.mark.addToSet(e.marks)),r),t.openStart,t.openEnd);return bn.fromReplace(e,this.from,this.to,i)}invert(t){let n=[];return t.nodesBetween(this.from,this.to,(t,r)=>{if(t.isInline&&t.isAtom){let i=this.mark.addToSet(t.marks);if(!U.sameSet(i,t.marks)){let a=Math.max(this.from,r),o=Math.min(this.to,r+t.nodeSize);wn(Cn,a,o,this.mark,n);for(let r of t.marks)r.isInSet(i)||wn(e,a,o,r,n)}}}),n.length==1?n[0]:new Tn(n)}map(t){let n=t.map(this.from,1),r=t.map(this.to,-1);return n>=r?null:new e(n,r,this.mark)}merge(t){return t instanceof e&&t.mark.eq(this.mark)&&this.from<=t.to&&this.to>=t.from?new e(Math.min(this.from,t.from),Math.max(this.to,t.to),this.mark):null}toJSON(){return{stepType:`addMark`,mark:this.mark.toJSON(),from:this.from,to:this.to}}static fromJSON(t,n){if(typeof n.from!=`number`||typeof n.to!=`number`)throw RangeError(`Invalid input for AddMarkStep.fromJSON`);return new e(n.from,n.to,t.markFromJSON(n.mark))}};yn.jsonID(`addMark`,Sn);var Cn=class e extends yn{constructor(e,t,n){super(),this.from=e,this.to=t,this.mark=n}apply(e){let t=e.slice(this.from,this.to),n=new W(xn(t.content,e=>e.mark(this.mark.removeFromSet(e.marks)),e),t.openStart,t.openEnd);return bn.fromReplace(e,this.from,this.to,n)}invert(e){let t=[];return e.nodesBetween(this.from,this.to,(e,n)=>{e.isInline&&e.isAtom&&this.mark.isInSet(e.marks)&&wn(Sn,Math.max(this.from,n),Math.min(this.to,n+e.nodeSize),this.mark,t)}),t.length==1?t[0]:new Tn(t)}map(t){let n=t.map(this.from,1),r=t.map(this.to,-1);return n>=r?null:new e(n,r,this.mark)}merge(t){return t instanceof e&&t.mark.eq(this.mark)&&this.from<=t.to&&this.to>=t.from?new e(Math.min(this.from,t.from),Math.max(this.to,t.to),this.mark):null}toJSON(){return{stepType:`removeMark`,mark:this.mark.toJSON(),from:this.from,to:this.to}}static fromJSON(t,n){if(typeof n.from!=`number`||typeof n.to!=`number`)throw RangeError(`Invalid input for RemoveMarkStep.fromJSON`);return new e(n.from,n.to,t.markFromJSON(n.mark))}};yn.jsonID(`removeMark`,Cn);function wn(e,t,n,r,i){let a=i.length?i[i.length-1]:null;a&&a instanceof e&&a.to==t&&a.mark.eq(r)?i[i.length-1]=new e(a.from,n,r):i.push(new e(t,n,r))}var Tn=class e extends yn{constructor(e){super(),this.steps=e}apply(e){for(let t of this.steps){let n=t.apply(e);if(!n.doc)return n;e=n.doc}return new bn(e,null)}invert(t){let n=[];for(let r of this.steps){let i=r.invert(t);i instanceof e?i.steps.forEach(e=>n.push(e)):n.push(i)}return new e(n)}map(t){let n=[];for(let e of this.steps){let r=e.map(t);r&&n.push(r)}return n.length?new e(n):null}toJSON(){return{stepType:`markSet`,steps:this.steps.map(e=>e.toJSON())}}static fromJSON(t,n){if(!Array.isArray(n.steps)||!n.steps.every(e=>e.stepType==`addMark`||e.stepType==`removeMark`))throw RangeError(`Invalid JSON for MarkSetStep`);return new e(n.steps.map(e=>yn.fromJSON(t,e)))}};yn.jsonID(`markSet`,Tn);var En=class e extends yn{constructor(e,t){super(),this.pos=e,this.mark=t}apply(e){let t=e.nodeAt(this.pos);if(!t)return bn.fail(`No node at mark step's position`);let n=t.type.create(t.attrs,null,this.mark.addToSet(t.marks));return bn.fromReplace(e,this.pos,this.pos+1,new W(H.from(n),0,+!n.isLeaf))}invert(t){let n=t.nodeAt(this.pos);if(n){let t=this.mark.addToSet(n.marks);if(t.length==n.marks.length){for(let r=0;r<n.marks.length;r++)if(!n.marks[r].isInSet(t))return new e(this.pos,n.marks[r]);return new e(this.pos,this.mark)}}return new Dn(this.pos,this.mark)}map(t){let n=t.mapResult(this.pos,1);return n.deletedAfter?null:new e(n.pos,this.mark)}toJSON(){return{stepType:`addNodeMark`,pos:this.pos,mark:this.mark.toJSON()}}static fromJSON(t,n){if(typeof n.pos!=`number`)throw RangeError(`Invalid input for AddNodeMarkStep.fromJSON`);return new e(n.pos,t.markFromJSON(n.mark))}};yn.jsonID(`addNodeMark`,En);var Dn=class e extends yn{constructor(e,t){super(),this.pos=e,this.mark=t}apply(e){let t=e.nodeAt(this.pos);if(!t)return bn.fail(`No node at mark step's position`);let n=t.type.create(t.attrs,null,this.mark.removeFromSet(t.marks));return bn.fromReplace(e,this.pos,this.pos+1,new W(H.from(n),0,+!n.isLeaf))}invert(e){let t=e.nodeAt(this.pos);return!t||!this.mark.isInSet(t.marks)?this:new En(this.pos,this.mark)}map(t){let n=t.mapResult(this.pos,1);return n.deletedAfter?null:new e(n.pos,this.mark)}toJSON(){return{stepType:`removeNodeMark`,pos:this.pos,mark:this.mark.toJSON()}}static fromJSON(t,n){if(typeof n.pos!=`number`)throw RangeError(`Invalid input for RemoveNodeMarkStep.fromJSON`);return new e(n.pos,t.markFromJSON(n.mark))}};yn.jsonID(`removeNodeMark`,Dn);var On=class e extends yn{constructor(e,t,n,r=!1){super(),this.from=e,this.to=t,this.slice=n,this.structure=r}apply(e){return this.structure&&An(e,this.from,this.to)?bn.fail(`Structure replace would overwrite content`):bn.fromReplace(e,this.from,this.to,this.slice)}getMap(){return new hn([this.from,this.to-this.from,this.slice.size])}invert(t){return new e(this.from,this.from+this.slice.size,t.slice(this.from,this.to))}map(t){let n=t.mapResult(this.to,-1),r=this.from==this.to&&e.MAP_BIAS<0?n:t.mapResult(this.from,1);return r.deletedAcross&&n.deletedAcross?null:new e(r.pos,Math.max(r.pos,n.pos),this.slice,this.structure)}merge(t){if(!(t instanceof e)||t.structure||this.structure)return null;if(this.from+this.slice.size==t.from&&!this.slice.openEnd&&!t.slice.openStart){let n=this.slice.size+t.slice.size==0?W.empty:new W(this.slice.content.append(t.slice.content),this.slice.openStart,t.slice.openEnd);return new e(this.from,this.to+(t.to-t.from),n,this.structure)}if(t.to==this.from&&!this.slice.openStart&&!t.slice.openEnd){let n=this.slice.size+t.slice.size==0?W.empty:new W(t.slice.content.append(this.slice.content),t.slice.openStart,this.slice.openEnd);return new e(t.from,this.to,n,this.structure)}return null}toJSON(){let e={stepType:`replace`,from:this.from,to:this.to};return this.slice.size&&(e.slice=this.slice.toJSON()),this.structure&&(e.structure=!0),e}static fromJSON(t,n){if(typeof n.from!=`number`||typeof n.to!=`number`)throw RangeError(`Invalid input for ReplaceStep.fromJSON`);return new e(n.from,n.to,W.fromJSON(t,n.slice),!!n.structure)}};On.MAP_BIAS=1,yn.jsonID(`replace`,On);var kn=class e extends yn{constructor(e,t,n,r,i,a,o=!1){super(),this.from=e,this.to=t,this.gapFrom=n,this.gapTo=r,this.slice=i,this.insert=a,this.structure=o}apply(e){if(this.structure&&(An(e,this.from,this.gapFrom)||An(e,this.gapTo,this.to)))return bn.fail(`Structure gap-replace would overwrite content`);let t=e.slice(this.gapFrom,this.gapTo);if(t.openStart||t.openEnd)return bn.fail(`Gap is not a flat range`);let n=this.slice.insertAt(this.insert,t.content);return n?bn.fromReplace(e,this.from,this.to,n):bn.fail(`Content does not fit in gap`)}getMap(){return new hn([this.from,this.gapFrom-this.from,this.insert,this.gapTo,this.to-this.gapTo,this.slice.size-this.insert])}invert(t){let n=this.gapTo-this.gapFrom;return new e(this.from,this.from+this.slice.size+n,this.from+this.insert,this.from+this.insert+n,t.slice(this.from,this.to).removeBetween(this.gapFrom-this.from,this.gapTo-this.from),this.gapFrom-this.from,this.structure)}map(t){let n=t.mapResult(this.from,1),r=t.mapResult(this.to,-1),i=this.from==this.gapFrom?n.pos:t.map(this.gapFrom,-1),a=this.to==this.gapTo?r.pos:t.map(this.gapTo,1);return n.deletedAcross&&r.deletedAcross||i<n.pos||a>r.pos||i>a?null:new e(n.pos,r.pos,i,a,this.slice,this.insert,this.structure)}toJSON(){let e={stepType:`replaceAround`,from:this.from,to:this.to,gapFrom:this.gapFrom,gapTo:this.gapTo,insert:this.insert};return this.slice.size&&(e.slice=this.slice.toJSON()),this.structure&&(e.structure=!0),e}static fromJSON(t,n){if(typeof n.from!=`number`||typeof n.to!=`number`||typeof n.gapFrom!=`number`||typeof n.gapTo!=`number`||typeof n.insert!=`number`)throw RangeError(`Invalid input for ReplaceAroundStep.fromJSON`);return new e(n.from,n.to,n.gapFrom,n.gapTo,W.fromJSON(t,n.slice),n.insert,!!n.structure)}};yn.jsonID(`replaceAround`,kn);function An(e,t,n){let r=e.resolve(t),i=n-t,a=r.depth;for(;i>0&&a>0&&r.indexAfter(a)==r.node(a).childCount;)a--,i--;if(i>0){let e=r.node(a).maybeChild(r.indexAfter(a));for(;i>0;){if(!e||e.isLeaf)return!0;e=e.firstChild,i--}}return!1}function jn(e,t,n,r){let i=[];e.doc.nodesBetween(t,n,(e,a,o)=>{if(!e.isInline)return;let s=e.marks;!r.isInSet(s)&&o.type.allowsMarkType(r.type)&&wn(Sn,Math.max(a,t),Math.min(a+e.nodeSize,n),r,i)}),i.forEach(t=>e.step(t))}function Mn(e,t,n,r){let i=[],a=0;e.doc.nodesBetween(t,n,(e,o)=>{if(!e.isInline||!e.isAtom)return;a++;let s=null;if(r instanceof zt){let t=e.marks,n;for(;n=r.isInSet(t);)(s||=[]).push(n),t=n.removeFromSet(t)}else r?r.isInSet(e.marks)&&(s=[r]):s=e.marks;if(s&&s.length){let r=Math.min(o+e.nodeSize,n);for(let e=0;e<s.length;e++){let n=s[e],c;for(let e=0;e<i.length;e++){let t=i[e];t.step==a-1&&n.eq(i[e].style)&&(c=t)}c?(c.to=r,c.step=a):i.push({style:n,from:Math.max(o,t),to:r,step:a})}}}),i.forEach(t=>e.step(new Cn(t.from,t.to,t.style)))}function Nn(e,t,n,r=n.contentMatch,i=!0){let a=e.doc.nodeAt(t),o=[],s=t+1;for(let t=0;t<a.childCount;t++){let c=a.child(t),l=s+c.nodeSize,u=r.matchType(c.type);if(!u)o.push(new On(s,l,W.empty));else{r=u;for(let t=0;t<c.marks.length;t++)n.allowsMarkType(c.marks[t].type)||e.step(new Cn(s,l,c.marks[t]));if(i&&c.isText&&n.whitespace!=`pre`){let e,t=/\r?\n|\r/g,r;for(;e=t.exec(c.text);)r||=new W(H.from(n.schema.text(` `,n.allowedMarks(c.marks))),0,0),o.push(new On(s+e.index,s+e.index+e[0].length,r))}}s=l}if(!r.validEnd){let t=r.fillBefore(H.empty,!0);e.replace(s,s,new W(t,0,0))}for(let t=o.length-1;t>=0;t--)e.step(o[t])}function Pn(e,t,n){return(t==0||e.canReplace(t,e.childCount))&&(n==e.childCount||e.canReplace(0,n))}function Fn(e){let t=e.parent.content.cutByIndex(e.startIndex,e.endIndex);for(let n=e.depth,r=0,i=0;;--n){let a=e.$from.node(n),o=e.$from.index(n)+r,s=e.$to.indexAfter(n)-i;if(n<e.depth&&a.canReplace(o,s,t))return n;if(n==0||a.type.spec.isolating||!Pn(a,o,s))break;o&&(r=1),s<a.childCount&&(i=1)}return null}function In(e,t,n){let{$from:r,$to:i,depth:a}=t,o=r.before(a+1),s=i.after(a+1),c=o,l=s,u=H.empty,d=0;for(let e=a,t=!1;e>n;e--)t||r.index(e)>0?(t=!0,u=H.from(r.node(e).copy(u)),d++):c--;let f=H.empty,p=0;for(let e=a,t=!1;e>n;e--)t||i.after(e+1)<i.end(e)?(t=!0,f=H.from(i.node(e).copy(f)),p++):l++;e.step(new kn(c,l,o,s,new W(u.append(f),d,p),u.size-d,!0))}function Ln(e,t,n=null,r=e){let i=zn(e,t),a=i&&Bn(r,t);return a?i.map(Rn).concat({type:t,attrs:n}).concat(a.map(Rn)):null}function Rn(e){return{type:e,attrs:null}}function zn(e,t){let{parent:n,startIndex:r,endIndex:i}=e,a=n.contentMatchAt(r).findWrapping(t);if(!a)return null;let o=a.length?a[0]:t;return n.canReplaceWith(r,i,o)?a:null}function Bn(e,t){let{parent:n,startIndex:r,endIndex:i}=e,a=n.child(r),o=t.contentMatch.findWrapping(a.type);if(!o)return null;let s=(o.length?o[o.length-1]:t).contentMatch;for(let e=r;s&&e<i;e++)s=s.matchType(n.child(e).type);return!s||!s.validEnd?null:o}function Vn(e,t,n){let r=H.empty;for(let e=n.length-1;e>=0;e--){if(r.size){let t=n[e].type.contentMatch.matchFragment(r);if(!t||!t.validEnd)throw RangeError(`Wrapper type given to Transform.wrap does not form valid content of its parent wrapper`)}r=H.from(n[e].type.create(n[e].attrs,r))}let i=t.start,a=t.end;e.step(new kn(i,a,i,a,new W(r,0,0),n.length,!0))}function Hn(e,t,n,r,i){if(!r.isTextblock)throw RangeError(`Type given to setBlockType should be a textblock`);let a=e.steps.length;e.doc.nodesBetween(t,n,(t,n)=>{let o=typeof i==`function`?i(t):i;if(t.isTextblock&&!t.hasMarkup(r,o)&&Gn(e.doc,e.mapping.slice(a).map(n),r)){let i=null;if(r.schema.linebreakReplacement){let e=r.whitespace==`pre`,t=!!r.contentMatch.matchType(r.schema.linebreakReplacement);e&&!t?i=!1:!e&&t&&(i=!0)}i===!1&&Wn(e,t,n,a),Nn(e,e.mapping.slice(a).map(n,1),r,void 0,i===null);let s=e.mapping.slice(a),c=s.map(n,1),l=s.map(n+t.nodeSize,1);return e.step(new kn(c,l,c+1,l-1,new W(H.from(r.create(o,null,t.marks)),0,0),1,!0)),i===!0&&Un(e,t,n,a),!1}})}function Un(e,t,n,r){t.forEach((i,a)=>{if(i.isText){let o,s=/[\r\n]/g;for(;o=s.exec(i.text);){let i=e.mapping.slice(r).map(n+1+a+o.index);e.replaceWith(i,i+1,t.type.schema.linebreakReplacement.create())}}})}function Wn(e,t,n,r){t.forEach((i,a)=>{if(i.type==i.type.schema.linebreakReplacement){let i=e.mapping.slice(r).map(n+1+a);e.replaceWith(i,i+1,t.type.schema.text(`
`))}})}function Gn(e,t,n){let r=e.resolve(t),i=r.index();return r.parent.canReplaceWith(i,i+1,n)}function Kn(e,t,n,r,i){let a=e.doc.nodeAt(t);if(!a)throw RangeError(`No node at given position`);n||=a.type;let o=n.create(r,null,i||a.marks);if(a.isLeaf)return e.replaceWith(t,t+a.nodeSize,o);if(!n.validContent(a.content))throw RangeError(`Invalid content for node type `+n.name);e.step(new kn(t,t+a.nodeSize,t+1,t+a.nodeSize-1,new W(H.from(o),0,0),1,!0))}function qn(e,t,n=1,r){let i=e.resolve(t),a=i.depth-n,o=r&&r[r.length-1]||i.parent;if(a<0||i.parent.type.spec.isolating||!i.parent.canReplace(i.index(),i.parent.childCount)||!o.type.validContent(i.parent.content.cutByIndex(i.index(),i.parent.childCount)))return!1;for(let e=i.depth-1,t=n-2;e>a;e--,t--){let n=i.node(e),a=i.index(e);if(n.type.spec.isolating)return!1;let o=n.content.cutByIndex(a,n.childCount),s=r&&r[t+1];s&&(o=o.replaceChild(0,s.type.create(s.attrs)));let c=r&&r[t]||n;if(!n.canReplace(a+1,n.childCount)||!c.type.validContent(o))return!1}let s=i.indexAfter(a),c=r&&r[0];return i.node(a).canReplaceWith(s,s,c?c.type:i.node(a+1).type)}function Jn(e,t,n=1,r){let i=e.doc.resolve(t),a=H.empty,o=H.empty;for(let e=i.depth,t=i.depth-n,s=n-1;e>t;e--,s--){a=H.from(i.node(e).copy(a));let t=r&&r[s];o=H.from(t?t.type.create(t.attrs,o):i.node(e).copy(o))}e.step(new On(t,t,new W(a.append(o),n,n),!0))}function Yn(e,t){let n=e.resolve(t),r=n.index();return Zn(n.nodeBefore,n.nodeAfter)&&n.parent.canReplace(r,r+1)}function Xn(e,t){t.content.size||e.type.compatibleContent(t.type);let n=e.contentMatchAt(e.childCount),{linebreakReplacement:r}=e.type.schema;for(let i=0;i<t.childCount;i++){let a=t.child(i),o=a.type==r?e.type.schema.nodes.text:a.type;if(n=n.matchType(o),!n||!e.type.allowsMarks(a.marks))return!1}return n.validEnd}function Zn(e,t){return!!(e&&t&&!e.isLeaf&&Xn(e,t))}function Qn(e,t,n=-1){let r=e.resolve(t);for(let e=r.depth;;e--){let i,a,o=r.index(e);if(e==r.depth?(i=r.nodeBefore,a=r.nodeAfter):n>0?(i=r.node(e+1),o++,a=r.node(e).maybeChild(o)):(i=r.node(e).maybeChild(o-1),a=r.node(e+1)),i&&!i.isTextblock&&Zn(i,a)&&r.node(e).canReplace(o,o+1))return t;if(e==0)break;t=n<0?r.before(e):r.after(e)}}function $n(e,t,n){let r=null,{linebreakReplacement:i}=e.doc.type.schema,a=e.doc.resolve(t-n),o=a.node().type;if(i&&o.inlineContent){let e=o.whitespace==`pre`,t=!!o.contentMatch.matchType(i);e&&!t?r=!1:!e&&t&&(r=!0)}let s=e.steps.length;if(r===!1){let r=e.doc.resolve(t+n);Wn(e,r.node(),r.before(),s)}o.inlineContent&&Nn(e,t+n-1,o,a.node().contentMatchAt(a.index()),r==null);let c=e.mapping.slice(s),l=c.map(t-n);if(e.step(new On(l,c.map(t+n,-1),W.empty,!0)),r===!0){let t=e.doc.resolve(l);Un(e,t.node(),t.before(),e.steps.length)}return e}function er(e,t,n){let r=e.resolve(t);if(r.parent.canReplaceWith(r.index(),r.index(),n))return t;if(r.parentOffset==0)for(let e=r.depth-1;e>=0;e--){let t=r.index(e);if(r.node(e).canReplaceWith(t,t,n))return r.before(e+1);if(t>0)return null}if(r.parentOffset==r.parent.content.size)for(let e=r.depth-1;e>=0;e--){let t=r.indexAfter(e);if(r.node(e).canReplaceWith(t,t,n))return r.after(e+1);if(t<r.node(e).childCount)return null}return null}function tr(e,t,n){let r=e.resolve(t);if(!n.content.size)return t;let i=n.content;for(let e=0;e<n.openStart;e++)i=i.firstChild.content;for(let e=1;e<=(n.openStart==0&&n.size?2:1);e++)for(let t=r.depth;t>=0;t--){let n=t==r.depth?0:r.pos<=(r.start(t+1)+r.end(t+1))/2?-1:1;for(let a=0;a<2;a++){if(a){if(!n)break;n=-n}let o=r.index(t)+ +(n>0),s=r.node(t),c=!1;if(e==1)c=s.canReplace(o,o,i);else{let e=s.contentMatchAt(o).findWrapping(i.firstChild.type);c=e&&s.canReplaceWith(o,o,e[0])}if(c)return n==0?r.pos:n<0?r.before(t+1):r.after(t+1)}}return null}function nr(e,t,n=t,r=W.empty){if(t==n&&!r.size)return null;let i=e.resolve(t),a=e.resolve(n);return rr(i,a,r)?new On(t,n,r):new ir(i,a,r).fit()}function rr(e,t,n){return!n.openStart&&!n.openEnd&&e.start()==t.start()&&e.parent.canReplace(e.index(),t.index(),n.content)}var ir=class{constructor(e,t,n){this.$from=e,this.$to=t,this.unplaced=n,this.frontier=[],this.placed=H.empty;for(let t=0;t<=e.depth;t++){let n=e.node(t);this.frontier.push({type:n.type,match:n.contentMatchAt(e.indexAfter(t))})}for(let t=e.depth;t>0;t--)this.placed=H.from(e.node(t).copy(this.placed))}get depth(){return this.frontier.length-1}fit(){for(;this.unplaced.size;){let e=this.findFittable();e?this.placeNodes(e):this.openMore()||this.dropNode()}let e=this.mustMoveInline(),t=this.placed.size-this.depth-this.$from.depth,n=this.$from,r=this.close(e<0?this.$to:n.doc.resolve(e));if(!r)return null;let i=this.placed,a=n.depth,o=r.depth;for(;a&&o&&i.childCount==1;)i=i.firstChild.content,a--,o--;let s=new W(i,a,o);return e>-1?new kn(n.pos,e,this.$to.pos,this.$to.end(),s,t):s.size||n.pos!=this.$to.pos?new On(n.pos,r.pos,s):null}findFittable(){let e=this.unplaced.openStart;for(let t=this.unplaced.content,n=0,r=this.unplaced.openEnd;n<e;n++){let i=t.firstChild;if(t.childCount>1&&(r=0),i.type.spec.isolating&&r<=n){e=n;break}t=i.content}for(let t=1;t<=2;t++)for(let n=t==1?e:this.unplaced.openStart;n>=0;n--){let e,r=null;n?(r=sr(this.unplaced.content,n-1).firstChild,e=r.content):e=this.unplaced.content;let i=e.firstChild;for(let e=this.depth;e>=0;e--){let{type:a,match:o}=this.frontier[e],s,c=null;if(t==1&&(i?o.matchType(i.type)||(c=o.fillBefore(H.from(i),!1)):r&&a.compatibleContent(r.type)))return{sliceDepth:n,frontierDepth:e,parent:r,inject:c};if(t==2&&i&&(s=o.findWrapping(i.type)))return{sliceDepth:n,frontierDepth:e,parent:r,wrap:s};if(r&&o.matchType(r.type))break}}}openMore(){let{content:e,openStart:t,openEnd:n}=this.unplaced;return fr(e,-1)<=t?!1:(this.unplaced.size>1&&fr(e,1)>n&&n++,this.unplaced=new W(e,t+1,n),!0)}dropNode(){let{content:e,openStart:t,openEnd:n}=this.unplaced,r=sr(e,t);if(r.childCount<=1&&t>0){let i=e.size-t<=t+r.size;this.unplaced=new W(ar(e,t-1,1),t-1,i?t-1:n)}else this.unplaced=new W(ar(e,t,1),t,n)}placeNodes({sliceDepth:e,frontierDepth:t,parent:n,inject:r,wrap:i}){for(;this.depth>t;)this.closeFrontierNode();if(i)for(let e=0;e<i.length;e++)this.openFrontierNode(i[e]);let a=this.unplaced,o=n?n.content:a.content,s=a.openStart-e,c=0,l=[],{match:u,type:d}=this.frontier[t];if(r){for(let e=0;e<r.childCount;e++)l.push(r.child(e));u=u.matchFragment(r)}let f=o.size+e-(a.content.size-a.openEnd);for(;c<o.childCount;){let e=o.child(c),t=u.matchType(e.type);if(!t)break;c++,(c>1||s==0||e.content.size)&&(u=t,l.push(cr(e.mark(d.allowedMarks(e.marks)),c==1?s:0,c==o.childCount?f:-1)))}let p=c==o.childCount;p||(f=-1),this.placed=or(this.placed,t,H.from(l)),this.frontier[t].match=u,p&&f<0&&n&&n.type==this.frontier[this.depth].type&&this.frontier.length>1&&this.closeFrontierNode();for(let e=0,t=l[l.length-1];t&&e<f;e++)this.frontier.push({type:t.type,match:t.contentMatchAt(t.childCount)}),t=t.lastChild;this.unplaced=p?e==0?W.empty:new W(ar(a.content,e-1,1),e-1,f<0?a.openEnd:e-1):new W(ar(a.content,e,c),e,a.openEnd)}mustMoveInline(){if(!this.$to.parent.isTextblock)return-1;let e=this.frontier[this.depth],t;if(!e.type.isTextblock||!lr(this.$to,this.$to.depth,e.type,e.match,!1)||this.$to.depth==this.depth&&(t=this.findCloseLevel(this.$to))&&t.depth==this.depth)return-1;let{depth:n}=this.$to,r=this.$to.after(n);for(;n>1&&r==this.$to.end(--n);)++r;return r}findCloseLevel(e){e:for(let t=Math.min(this.depth,e.depth);t>=0;t--){let{match:n,type:r}=this.frontier[t],i=t<e.depth&&e.end(t+1)==e.pos+(e.depth-(t+1)),a=lr(e,t,r,n,i);if(a){for(let n=t-1;n>=0;n--){let{match:t,type:r}=this.frontier[n],i=lr(e,n,r,t,!0);if(!i||i.childCount)continue e}return{depth:t,fit:a,move:i?e.doc.resolve(e.after(t+1)):e}}}}close(e){let t=this.findCloseLevel(e);if(!t)return null;for(;this.depth>t.depth;)this.closeFrontierNode();t.fit.childCount&&(this.placed=or(this.placed,t.depth,t.fit)),e=t.move;for(let n=t.depth+1;n<=e.depth;n++){let t=e.node(n),r=t.type.contentMatch.fillBefore(t.content,!0,e.index(n));this.openFrontierNode(t.type,t.attrs,r)}return e}openFrontierNode(e,t=null,n){let r=this.frontier[this.depth];r.match=r.match.matchType(e),this.placed=or(this.placed,this.depth,H.from(e.create(t,n))),this.frontier.push({type:e,match:e.contentMatch})}closeFrontierNode(){let e=this.frontier.pop().match.fillBefore(H.empty,!0);e.childCount&&(this.placed=or(this.placed,this.frontier.length,e))}};function ar(e,t,n){return t==0?e.cutByIndex(n,e.childCount):e.replaceChild(0,e.firstChild.copy(ar(e.firstChild.content,t-1,n)))}function or(e,t,n){return t==0?e.append(n):e.replaceChild(e.childCount-1,e.lastChild.copy(or(e.lastChild.content,t-1,n)))}function sr(e,t){for(let n=0;n<t;n++)e=e.firstChild.content;return e}function cr(e,t,n){if(t<=0)return e;let r=e.content;return t>1&&(r=r.replaceChild(0,cr(r.firstChild,t-1,r.childCount==1?n-1:0))),t>0&&(r=e.type.contentMatch.fillBefore(r).append(r),n<=0&&(r=r.append(e.type.contentMatch.matchFragment(r).fillBefore(H.empty,!0)))),e.copy(r)}function lr(e,t,n,r,i){let a=e.node(t),o=i?e.indexAfter(t):e.index(t);if(o==a.childCount&&!n.compatibleContent(a.type))return null;let s=r.fillBefore(a.content,!0,o);return s&&!ur(n,a.content,o)?s:null}function ur(e,t,n){for(let r=n;r<t.childCount;r++)if(!e.allowsMarks(t.child(r).marks))return!0;return!1}function dr(e){return e.spec.defining||e.spec.definingForContent}function fr(e,t){for(let n=0;;n++){let r=t<0?e.firstChild:e.lastChild;if(!r||r.isAtom)return n;e=r.content}}function pr(e,t,n,r){if(!r.size)return e.deleteRange(t,n);let i=e.doc.resolve(t),a=e.doc.resolve(n);if(rr(i,a,r))return e.step(new On(t,n,r));let o=_r(i,a);o[o.length-1]==0&&o.pop();let s=-(i.depth+1);o.unshift(s);for(let e=i.depth,t=i.pos-1;e>0;e--,t--){let n=i.node(e).type.spec;if(n.defining||n.definingAsContext||n.isolating)break;o.indexOf(e)>-1?s=e:i.before(e)==t&&o.splice(1,0,-e)}let c=o.indexOf(s),l=[],u=r.openStart;for(let e=r.content,t=0;;t++){let n=e.firstChild;if(l.push(n),t==r.openStart)break;e=n.content}for(let e=u-1;e>=0;e--){let t=l[e],n=dr(t.type);if(n&&!t.sameMarkup(i.node(Math.abs(s)-1)))u=e;else if(n||!t.type.isTextblock)break}for(let t=r.openStart;t>=0;t--){let s=(t+u+1)%(r.openStart+1),d=l[s];if(d)for(let t=0;t<o.length;t++){let l=o[(t+c)%o.length],u=!0;l<0&&(u=!1,l=-l);let f=i.node(l-1),p=i.index(l-1);if(f.canReplaceWith(p,p,d.type,d.marks))return e.replace(i.before(l),u?a.after(l):n,new W(mr(r.content,0,r.openStart,s),s,r.openEnd))}}let d=e.steps.length;for(let s=o.length-1;s>=0&&(e.replace(t,n,r),!(e.steps.length>d));s--){let e=o[s];e<0||(t=i.before(e),n=a.after(e))}}function mr(e,t,n,r,i){if(t<n){let i=e.firstChild;e=e.replaceChild(0,i.copy(mr(i.content,t+1,n,r,i)))}if(t>r){let t=i.contentMatchAt(0),n=t.fillBefore(e).append(e);e=n.append(t.matchFragment(n).fillBefore(H.empty,!0))}return e}function hr(e,t,n,r){if(!r.isInline&&t==n&&e.doc.resolve(t).parent.content.size){let i=er(e.doc,t,r.type);i!=null&&(t=n=i)}e.replaceRange(t,n,new W(H.from(r),0,0))}function gr(e,t,n){let r=e.doc.resolve(t),i=e.doc.resolve(n);if(r.parent.isTextblock&&i.parent.isTextblock&&r.start()!=i.start()&&r.parentOffset==0&&i.parentOffset==0){let a=r.sharedDepth(n),o=!1;for(let e=r.depth;e>a;e--)r.node(e).type.spec.isolating&&(o=!0);for(let e=i.depth;e>a;e--)i.node(e).type.spec.isolating&&(o=!0);if(!o){for(let e=r.depth;e>0&&t==r.start(e);e--)t=r.before(e);for(let e=i.depth;e>0&&n==i.start(e);e--)n=i.before(e);r=e.doc.resolve(t),i=e.doc.resolve(n)}}let a=_r(r,i);for(let t=0;t<a.length;t++){let n=a[t],o=t==a.length-1;if(o&&n==0||r.node(n).type.contentMatch.validEnd)return e.delete(r.start(n),i.end(n));if(n>0&&(o||r.node(n-1).canReplace(r.index(n-1),i.indexAfter(n-1))))return e.delete(r.before(n),i.after(n))}for(let a=1;a<=r.depth&&a<=i.depth;a++)if(t-r.start(a)==r.depth-a&&n>r.end(a)&&i.end(a)-n!=i.depth-a&&r.start(a-1)==i.start(a-1)&&r.node(a-1).canReplace(r.index(a-1),i.index(a-1)))return e.delete(r.before(a),n);e.delete(t,n)}function _r(e,t){let n=[],r=Math.min(e.depth,t.depth);for(let i=r;i>=0;i--){let r=e.start(i);if(r<e.pos-(e.depth-i)||t.end(i)>t.pos+(t.depth-i)||e.node(i).type.spec.isolating||t.node(i).type.spec.isolating)break;(r==t.start(i)||i==e.depth&&i==t.depth&&e.parent.inlineContent&&t.parent.inlineContent&&i&&t.start(i-1)==r-1)&&n.push(i)}return n}var vr=class e extends yn{constructor(e,t,n){super(),this.pos=e,this.attr=t,this.value=n}apply(e){let t=e.nodeAt(this.pos);if(!t)return bn.fail(`No node at attribute step's position`);let n=Object.create(null);for(let e in t.attrs)n[e]=t.attrs[e];n[this.attr]=this.value;try{t=t.type.create(n,null,t.marks)}catch(e){if(!(e instanceof Lt))throw e;return bn.fail(e.message)}return bn.fromReplace(e,this.pos,this.pos+1,new W(H.from(t),0,+!t.isLeaf))}getMap(){return hn.empty}invert(t){return new e(this.pos,this.attr,t.nodeAt(this.pos).attrs[this.attr])}map(t){let n=t.mapResult(this.pos,1);return n.deletedAfter?null:new e(n.pos,this.attr,this.value)}toJSON(){return{stepType:`attr`,pos:this.pos,attr:this.attr,value:this.value}}static fromJSON(t,n){if(typeof n.pos!=`number`||typeof n.attr!=`string`)throw RangeError(`Invalid input for AttrStep.fromJSON`);return new e(n.pos,n.attr,n.value)}};yn.jsonID(`attr`,vr);var yr=class e extends yn{constructor(e,t){super(),this.attr=e,this.value=t}apply(e){let t=Object.create(null);for(let n in e.attrs)t[n]=e.attrs[n];t[this.attr]=this.value;try{e=e.type.create(t,e.content,e.marks)}catch(e){if(!(e instanceof Lt))throw e;return bn.fail(e.message)}return bn.ok(e)}getMap(){return hn.empty}invert(t){return new e(this.attr,t.attrs[this.attr])}map(e){return this}toJSON(){return{stepType:`docAttr`,attr:this.attr,value:this.value}}static fromJSON(t,n){if(typeof n.attr!=`string`)throw RangeError(`Invalid input for DocAttrStep.fromJSON`);return new e(n.attr,n.value)}};yn.jsonID(`docAttr`,yr);let br=class extends Error{};br=function e(t){let n=Error.call(this,t);return n.__proto__=e.prototype,n},br.prototype=Object.create(Error.prototype),br.prototype.constructor=br,br.prototype.name=`TransformError`;var xr=class{constructor(e){this.doc=e,this.steps=[],this.docs=[],this.mapping=new _n}get before(){return this.docs.length?this.docs[0]:this.doc}step(e){let t=this.maybeStep(e);if(t.failed)throw new br(t.failed);return this}maybeStep(e){let t=e.apply(this.doc);return t.failed||this.addStep(e,t.doc),t}get docChanged(){return this.steps.length>0}changedRange(){let e=1e9,t=-1e9;for(let n=0;n<this.mapping.maps.length;n++){let r=this.mapping.maps[n];n&&(e=r.map(e,1),t=r.map(t,-1)),r.forEach((n,r,i,a)=>{e=Math.min(e,i),t=Math.max(t,a)})}return e==1e9?null:{from:e,to:t}}addStep(e,t){this.docs.push(this.doc),this.steps.push(e),this.mapping.appendMap(e.getMap()),this.doc=t}replace(e,t=e,n=W.empty){let r=nr(this.doc,e,t,n);return r&&this.step(r),this}replaceWith(e,t,n){return this.replace(e,t,new W(H.from(n),0,0))}delete(e,t){return this.replace(e,t,W.empty)}insert(e,t){return this.replaceWith(e,e,t)}replaceRange(e,t,n){return pr(this,e,t,n),this}replaceRangeWith(e,t,n){return hr(this,e,t,n),this}deleteRange(e,t){return gr(this,e,t),this}lift(e,t){return In(this,e,t),this}join(e,t=1){return $n(this,e,t),this}wrap(e,t){return Vn(this,e,t),this}setBlockType(e,t=e,n,r=null){return Hn(this,e,t,n,r),this}setNodeMarkup(e,t,n=null,r){return Kn(this,e,t,n,r),this}setNodeAttribute(e,t,n){return this.step(new vr(e,t,n)),this}setDocAttribute(e,t){return this.step(new yr(e,t)),this}addNodeMark(e,t){return this.step(new En(e,t)),this}removeNodeMark(e,t){let n=this.doc.nodeAt(e);if(!n)throw RangeError(`No node at position `+e);if(t instanceof U)t.isInSet(n.marks)&&this.step(new Dn(e,t));else{let r=n.marks,i,a=[];for(;i=t.isInSet(r);)a.push(new Dn(e,i)),r=i.removeFromSet(r);for(let e=a.length-1;e>=0;e--)this.step(a[e])}return this}split(e,t=1,n){return Jn(this,e,t,n),this}addMark(e,t,n){return jn(this,e,t,n),this}removeMark(e,t,n){return Mn(this,e,t,n),this}clearIncompatible(e,t,n){return Nn(this,e,t,n),this}};let Sr=Object.create(null);var K=class{constructor(e,t,n){this.$anchor=e,this.$head=t,this.ranges=n||[new Cr(e.min(t),e.max(t))]}get anchor(){return this.$anchor.pos}get head(){return this.$head.pos}get from(){return this.$from.pos}get to(){return this.$to.pos}get $from(){return this.ranges[0].$from}get $to(){return this.ranges[0].$to}get empty(){let e=this.ranges;for(let t=0;t<e.length;t++)if(e[t].$from.pos!=e[t].$to.pos)return!1;return!0}content(){return this.$from.doc.slice(this.from,this.to,!0)}replace(e,t=W.empty){let n=t.content.lastChild,r=null;for(let e=0;e<t.openEnd;e++)r=n,n=n.lastChild;let i=e.steps.length,a=this.ranges;for(let o=0;o<a.length;o++){let{$from:s,$to:c}=a[o],l=e.mapping.slice(i);e.replaceRange(l.map(s.pos),l.map(c.pos),o?W.empty:t),o==0&&jr(e,i,(n?n.isInline:r&&r.isTextblock)?-1:1)}}replaceWith(e,t){let n=e.steps.length,r=this.ranges;for(let i=0;i<r.length;i++){let{$from:a,$to:o}=r[i],s=e.mapping.slice(n),c=s.map(a.pos),l=s.map(o.pos);i?e.deleteRange(c,l):(e.replaceRangeWith(c,l,t),jr(e,n,t.isInline?-1:1))}}static findFrom(e,t,n=!1){let r=e.parent.inlineContent?new q(e):Ar(e.node(0),e.parent,e.pos,e.index(),t,n);if(r)return r;for(let r=e.depth-1;r>=0;r--){let i=t<0?Ar(e.node(0),e.node(r),e.before(r+1),e.index(r),t,n):Ar(e.node(0),e.node(r),e.after(r+1),e.index(r)+1,t,n);if(i)return i}return null}static near(e,t=1){return this.findFrom(e,t)||this.findFrom(e,-t)||new Or(e.node(0))}static atStart(e){return Ar(e,e,0,0,1)||new Or(e)}static atEnd(e){return Ar(e,e,e.content.size,e.childCount,-1)||new Or(e)}static fromJSON(e,t){if(!t||!t.type)throw RangeError(`Invalid input for Selection.fromJSON`);let n=Sr[t.type];if(!n)throw RangeError(`No selection type ${t.type} defined`);return n.fromJSON(e,t)}static jsonID(e,t){if(e in Sr)throw RangeError(`Duplicate use of selection JSON ID `+e);return Sr[e]=t,t.prototype.jsonID=e,t}getBookmark(){return q.between(this.$anchor,this.$head).getBookmark()}};K.prototype.visible=!0;var Cr=class{constructor(e,t){this.$from=e,this.$to=t}};let wr=!1;function Tr(e){!wr&&!e.parent.inlineContent&&(wr=!0,console.warn(`TextSelection endpoint not pointing into a node with inline content (`+e.parent.type.name+`)`))}var q=class e extends K{constructor(e,t=e){Tr(e),Tr(t),super(e,t)}get $cursor(){return this.$anchor.pos==this.$head.pos?this.$head:null}map(t,n){let r=t.resolve(n.map(this.head));if(!r.parent.inlineContent)return K.near(r);let i=t.resolve(n.map(this.anchor));return new e(i.parent.inlineContent?i:r,r)}replace(e,t=W.empty){if(super.replace(e,t),t==W.empty){let t=this.$from.marksAcross(this.$to);t&&e.ensureMarks(t)}}eq(t){return t instanceof e&&t.anchor==this.anchor&&t.head==this.head}getBookmark(){return new Er(this.anchor,this.head)}toJSON(){return{type:`text`,anchor:this.anchor,head:this.head}}static fromJSON(t,n){if(typeof n.anchor!=`number`||typeof n.head!=`number`)throw RangeError(`Invalid input for TextSelection.fromJSON`);return new e(t.resolve(n.anchor),t.resolve(n.head))}static create(e,t,n=t){let r=e.resolve(t);return new this(r,n==t?r:e.resolve(n))}static between(t,n,r){let i=t.pos-n.pos;if((!r||i)&&(r=i>=0?1:-1),!n.parent.inlineContent){let e=K.findFrom(n,r,!0)||K.findFrom(n,-r,!0);if(e)n=e.$head;else return K.near(n,r)}return t.parent.inlineContent||(i==0?t=n:(t=(K.findFrom(t,-r,!0)||K.findFrom(t,r,!0)).$anchor,t.pos<n.pos!=i<0&&(t=n))),new e(t,n)}};K.jsonID(`text`,q);var Er=class e{constructor(e,t){this.anchor=e,this.head=t}map(t){return new e(t.map(this.anchor),t.map(this.head))}resolve(e){return q.between(e.resolve(this.anchor),e.resolve(this.head))}},J=class e extends K{constructor(e){let t=e.nodeAfter,n=e.node(0).resolve(e.pos+t.nodeSize);super(e,n),this.node=t}map(t,n){let{deleted:r,pos:i}=n.mapResult(this.anchor),a=t.resolve(i);return r?K.near(a):new e(a)}content(){return new W(H.from(this.node),0,0)}eq(t){return t instanceof e&&t.anchor==this.anchor}toJSON(){return{type:`node`,anchor:this.anchor}}getBookmark(){return new Dr(this.anchor)}static fromJSON(t,n){if(typeof n.anchor!=`number`)throw RangeError(`Invalid input for NodeSelection.fromJSON`);return new e(t.resolve(n.anchor))}static create(t,n){return new e(t.resolve(n))}static isSelectable(e){return!e.isText&&e.type.spec.selectable!==!1}};J.prototype.visible=!1,K.jsonID(`node`,J);var Dr=class e{constructor(e){this.anchor=e}map(t){let{deleted:n,pos:r}=t.mapResult(this.anchor);return n?new Er(r,r):new e(r)}resolve(e){let t=e.resolve(this.anchor),n=t.nodeAfter;return n&&J.isSelectable(n)?new J(t):K.near(t)}},Or=class e extends K{constructor(e){super(e.resolve(0),e.resolve(e.content.size))}replace(e,t=W.empty){if(t==W.empty){e.delete(0,e.doc.content.size);let t=K.atStart(e.doc);t.eq(e.selection)||e.setSelection(t)}else super.replace(e,t)}toJSON(){return{type:`all`}}static fromJSON(t){return new e(t)}map(t){return new e(t)}eq(t){return t instanceof e}getBookmark(){return kr}};K.jsonID(`all`,Or);let kr={map(){return this},resolve(e){return new Or(e)}};function Ar(e,t,n,r,i,a=!1){if(t.inlineContent)return q.create(e,n);for(let o=r-(i>0?0:1);i>0?o<t.childCount:o>=0;o+=i){let r=t.child(o);if(!r.isAtom){let t=Ar(e,r,n+i,i<0?r.childCount:0,i,a);if(t)return t}else if(!a&&J.isSelectable(r))return J.create(e,n-(i<0?r.nodeSize:0));n+=r.nodeSize*i}return null}function jr(e,t,n){let r=e.steps.length-1;if(r<t)return;let i=e.steps[r];if(!(i instanceof On||i instanceof kn))return;let a=e.mapping.maps[r],o;a.forEach((e,t,n,r)=>{o??=r}),e.setSelection(K.near(e.doc.resolve(o),n))}var Mr=class extends xr{constructor(e){super(e.doc),this.curSelectionFor=0,this.updated=0,this.meta=Object.create(null),this.time=Date.now(),this.curSelection=e.selection,this.storedMarks=e.storedMarks}get selection(){return this.curSelectionFor<this.steps.length&&(this.curSelection=this.curSelection.map(this.doc,this.mapping.slice(this.curSelectionFor)),this.curSelectionFor=this.steps.length),this.curSelection}setSelection(e){if(e.$from.doc!=this.doc)throw RangeError(`Selection passed to setSelection must point at the current document`);return this.curSelection=e,this.curSelectionFor=this.steps.length,this.updated=(this.updated|1)&-3,this.storedMarks=null,this}get selectionSet(){return(this.updated&1)>0}setStoredMarks(e){return this.storedMarks=e,this.updated|=2,this}ensureMarks(e){return U.sameSet(this.storedMarks||this.selection.$from.marks(),e)||this.setStoredMarks(e),this}addStoredMark(e){return this.ensureMarks(e.addToSet(this.storedMarks||this.selection.$head.marks()))}removeStoredMark(e){return this.ensureMarks(e.removeFromSet(this.storedMarks||this.selection.$head.marks()))}get storedMarksSet(){return(this.updated&2)>0}addStep(e,t){super.addStep(e,t),this.updated&=-3,this.storedMarks=null}setTime(e){return this.time=e,this}replaceSelection(e){return this.selection.replace(this,e),this}replaceSelectionWith(e,t=!0){let n=this.selection;return t&&(e=e.mark(this.storedMarks||(n.empty?n.$from.marks():n.$from.marksAcross(n.$to)||U.none))),n.replaceWith(this,e),this}deleteSelection(){return this.selection.replace(this),this}insertText(e,t,n){let r=this.doc.type.schema;if(t==null)return e?this.replaceSelectionWith(r.text(e),!0):this.deleteSelection();{if(n??=t,!e)return this.deleteRange(t,n);let i=this.storedMarks;if(!i){let e=this.doc.resolve(t);i=n==t?e.marks():e.marksAcross(this.doc.resolve(n))}return this.replaceRangeWith(t,n,r.text(e,i)),!this.selection.empty&&this.selection.to==t+e.length&&this.setSelection(K.near(this.selection.$to)),this}}setMeta(e,t){return this.meta[typeof e==`string`?e:e.key]=t,this}getMeta(e){return this.meta[typeof e==`string`?e:e.key]}get isGeneric(){for(let e in this.meta)return!1;return!0}scrollIntoView(){return this.updated|=4,this}get scrolledIntoView(){return(this.updated&4)>0}};function Nr(e,t){return!t||!e?e:e.bind(t)}var Pr=class{constructor(e,t,n){this.name=e,this.init=Nr(t.init,n),this.apply=Nr(t.apply,n)}};let Fr=[new Pr(`doc`,{init(e){return e.doc||e.schema.topNodeType.createAndFill()},apply(e){return e.doc}}),new Pr(`selection`,{init(e,t){return e.selection||K.atStart(t.doc)},apply(e){return e.selection}}),new Pr(`storedMarks`,{init(e){return e.storedMarks||null},apply(e,t,n,r){return r.selection.$cursor?e.storedMarks:null}}),new Pr(`scrollToSelection`,{init(){return 0},apply(e,t){return e.scrolledIntoView?t+1:t}})];var Ir=class{constructor(e,t){this.schema=e,this.plugins=[],this.pluginsByKey=Object.create(null),this.fields=Fr.slice(),t&&t.forEach(e=>{if(this.pluginsByKey[e.key])throw RangeError(`Adding different instances of a keyed plugin (`+e.key+`)`);this.plugins.push(e),this.pluginsByKey[e.key]=e,e.spec.state&&this.fields.push(new Pr(e.key,e.spec.state,e))})}},Lr=class e{constructor(e){this.config=e}get schema(){return this.config.schema}get plugins(){return this.config.plugins}apply(e){return this.applyTransaction(e).state}filterTransaction(e,t=-1){for(let n=0;n<this.config.plugins.length;n++)if(n!=t){let t=this.config.plugins[n];if(t.spec.filterTransaction&&!t.spec.filterTransaction.call(t,e,this))return!1}return!0}applyTransaction(e){if(!this.filterTransaction(e))return{state:this,transactions:[]};let t=[e],n=this.applyInner(e),r=null;for(;;){let i=!1;for(let a=0;a<this.config.plugins.length;a++){let o=this.config.plugins[a];if(o.spec.appendTransaction){let s=r?r[a].n:0,c=r?r[a].state:this,l=s<t.length&&o.spec.appendTransaction.call(o,s?t.slice(s):t,c,n);if(l&&n.filterTransaction(l,a)){if(l.setMeta(`appendedTransaction`,e),!r){r=[];for(let e=0;e<this.config.plugins.length;e++)r.push(e<a?{state:n,n:t.length}:{state:this,n:0})}t.push(l),n=n.applyInner(l),i=!0}r&&(r[a]={state:n,n:t.length})}}if(!i)return{state:n,transactions:t}}}applyInner(t){if(!t.before.eq(this.doc))throw RangeError(`Applying a mismatched transaction`);let n=new e(this.config),r=this.config.fields;for(let e=0;e<r.length;e++){let i=r[e];n[i.name]=i.apply(t,this[i.name],this,n)}return n}get tr(){return new Mr(this)}static create(t){let n=new Ir(t.doc?t.doc.type.schema:t.schema,t.plugins),r=new e(n);for(let e=0;e<n.fields.length;e++)r[n.fields[e].name]=n.fields[e].init(t,r);return r}reconfigure(t){let n=new Ir(this.schema,t.plugins),r=n.fields,i=new e(n);for(let e=0;e<r.length;e++){let n=r[e].name;i[n]=this.hasOwnProperty(n)?this[n]:r[e].init(t,i)}return i}toJSON(e){let t={doc:this.doc.toJSON(),selection:this.selection.toJSON()};if(this.storedMarks&&(t.storedMarks=this.storedMarks.map(e=>e.toJSON())),e&&typeof e==`object`)for(let n in e){if(n==`doc`||n==`selection`)throw RangeError("The JSON fields `doc` and `selection` are reserved");let r=e[n],i=r.spec.state;i&&i.toJSON&&(t[n]=i.toJSON.call(r,this[r.key]))}return t}static fromJSON(t,n,r){if(!n)throw RangeError(`Invalid input for EditorState.fromJSON`);if(!t.schema)throw RangeError(`Required config field 'schema' missing`);let i=new Ir(t.schema,t.plugins),a=new e(i);return i.fields.forEach(e=>{if(e.name==`doc`)a.doc=G.fromJSON(t.schema,n.doc);else if(e.name==`selection`)a.selection=K.fromJSON(a.doc,n.selection);else if(e.name==`storedMarks`)n.storedMarks&&(a.storedMarks=n.storedMarks.map(t.schema.markFromJSON));else{if(r)for(let i in r){let o=r[i],s=o.spec.state;if(o.key==e.name&&s&&s.fromJSON&&Object.prototype.hasOwnProperty.call(n,i)){a[e.name]=s.fromJSON.call(o,t,n[i],a);return}}a[e.name]=e.init(t,a)}}),a}};function Rr(e,t,n){for(let r in e){let i=e[r];i instanceof Function?i=i.bind(t):r==`handleDOMEvents`&&(i=Rr(i,t,{})),n[r]=i}return n}var zr=class{constructor(e){this.spec=e,this.props={},e.props&&Rr(e.props,this,this.props),this.key=e.key?e.key.key:Vr(`plugin`)}getState(e){return e[this.key]}};let Br=Object.create(null);function Vr(e){return e in Br?e+`$`+ ++Br[e]:(Br[e]=0,e+`$`)}var Hr=class{constructor(e=`key`){this.key=Vr(e)}get(e){return e.config.pluginsByKey[this.key]}getState(e){return e[this.key]}};let Ur=function(e){for(var t=0;;t++)if(e=e.previousSibling,!e)return t};function Wr(e){let t=e.assignedSlot||e.parentNode;return t&&t.nodeType==11?t.host:t}let Gr=null;function Kr(e,t,n){let r=Gr||=document.createRange();return r.setEnd(e,n??e.nodeValue.length),r.setStart(e,t||0),r}function qr(){Gr=null}function Jr(e,t,n,r){return n&&(Xr(e,t,n,r,-1)||Xr(e,t,n,r,1))}let Yr=/^(img|br|input|textarea|hr)$/i;function Xr(e,t,n,r,i){for(;;){if(e==n&&t==r)return!0;if(t==(i<0?0:Zr(e))){let n=e.parentNode;if(!n||!Y(n)||Y(e)&&ri(e)||Yr.test(e.nodeName)||e.contentEditable==`false`)return!1;t=Ur(e)+(i<0?0:1),e=n}else if(Y(e)){let n=e.childNodes[t+(i<0?-1:0)];if(Y(n)&&n.contentEditable==`false`){if(n.pmViewDesc?.ignoreForSelection)t+=i;else return!1}else if(Y(n)&&ri(n)||Yr.test(n.nodeName))return!1;else e=n,t=i<0?Zr(e):0}else return!1}}function Zr(e){return e.nodeType==3?e.nodeValue.length:e.childNodes.length}function Y(e){return e.nodeType==1}function Qr(e){return e.nodeType==3}function $r(e,t){return t?e.contains(Y(t)?t:t.parentNode):!1}function ei(e,t){for(;;){if(Qr(e)&&t)return e;if(Y(e)&&t>0){if(e.contentEditable==`false`)return null;e=e.childNodes[t-1],t=Zr(e)}else if(e.parentNode&&!ri(e,!0))t=Ur(e),e=e.parentNode;else return null}}function ti(e,t){for(;;){if(Qr(e)&&t<e.nodeValue.length)return e;if(Y(e)&&t<e.childNodes.length){if(e.contentEditable==`false`)return null;e=e.childNodes[t],t=0}else if(e.parentNode&&!ri(e,!0))t=Ur(e)+1,e=e.parentNode;else return null}}function ni(e,t,n){for(let r=t==0,i=t==Zr(e);r||i;){if(e==n)return!0;let t=Ur(e);if(e=e.parentNode,!e)return!1;r&&=t==0,i&&=t==Zr(e)-1}return!1}function ri(e,t=!1){let n;for(let t=e;t&&!(n=t.pmViewDesc);t=t.parentNode);return n&&n.node&&(!t||n.node.isBlock)&&(n.dom==e||n.contentDOM==e)}function ii(e){return e.focusNode&&Jr(e.focusNode,e.focusOffset,e.anchorNode,e.anchorOffset)}function ai(e,t){e.collapse(t.anchorNode,t.anchorOffset),(t.focusNode!=t.anchorNode||t.focusOffset!=t.anchorOffset)&&e.extend(t.focusNode,t.focusOffset)}function oi(e,t){let n=document.createEvent(`Event`);return n.initEvent(`keydown`,!0,!0),n.keyCode=e,n.key=n.code=t,n}function si(e){let t=e.activeElement;for(;t&&t.shadowRoot;)t=t.shadowRoot.activeElement;return t}function ci(e,t,n){if(e.caretPositionFromPoint)try{let r=e.caretPositionFromPoint(t,n);if(r)return{node:r.offsetNode,offset:Math.min(Zr(r.offsetNode),r.offset)}}catch{}if(e.caretRangeFromPoint){let r=e.caretRangeFromPoint(t,n);if(r)return{node:r.startContainer,offset:Math.min(Zr(r.startContainer),r.startOffset)}}}let li=typeof navigator<`u`?navigator:null,ui=typeof document<`u`?document:null,di=li&&li.userAgent||``,fi=/gecko\/(\d+)/i.test(di)&&!/edge?\//i.test(di);fi&&+(/Firefox\/(\d+)/.exec(di)||[0,0])[1];let pi=/Chrome\/(\d+)/.exec(di),mi=!!pi,hi=pi?+pi[1]:0,gi=!!li&&/Apple Computer/.test(li.vendor),_i=gi?Number((/ Version\/(\d+(\.\d+)?)/.exec(di)||[0,0])[1]):0,vi=gi&&(/Mobile\/\w+/.test(di)||!!li&&li.maxTouchPoints>2),yi=vi||(li?/Mac/.test(li.platform):!1),bi=li?/Win/.test(li.platform):!1,xi=/Android \d/.test(di),Si=!!ui&&`webkitFontSmoothing`in ui.documentElement.style,Ci=Si?+(/\bAppleWebKit\/(\d+)/.exec(di)||[0,0])[1]:0;function wi(e){let t=e.defaultView&&e.defaultView.visualViewport;return t?{left:0,right:t.width,top:0,bottom:t.height}:{left:0,right:e.documentElement.clientWidth,top:0,bottom:e.documentElement.clientHeight}}function Ti(e,t){return typeof e==`number`?e:e[t]}function Ei(e){let t=e.getBoundingClientRect(),n=t.width/e.offsetWidth||1,r=t.height/e.offsetHeight||1;return{left:t.left,right:t.left+e.clientWidth*n,top:t.top,bottom:t.top+e.clientHeight*r}}function Di(e,t,n){for(;;)if(n<0?t:t<Zr(e)){if(Qr(e))return Ki(Kr(e,t+(n<0?-1:0),t+ +(n>0)),-n);let r=e.childNodes[n<0?t-1:t];if(Qr(r))e=r,t=n<0?r.nodeValue.length:0;else if(Y(r))return Ki(r,-n);else return null}else if(ri(e,!0)||!e.parentNode)return null;else t=Ur(e)+(n<0?0:1),e=e.parentNode}function Oi(e,t,n){if(!Gi(t)&&t.left==0)return;let r=e.someProp(`scrollThreshold`)||0,i=e.someProp(`scrollMargin`)||5,a=e.dom.ownerDocument;for(let o=n||e.dom;o;){if(!Y(o)){o=Wr(o);continue}let e=o==a.body,n=e?wi(a):Ei(o),s=0,c=0;if(t.top<n.top+Ti(r,`top`)?c=-(n.top-t.top+Ti(i,`top`)):t.bottom>n.bottom-Ti(r,`bottom`)&&(c=t.bottom-t.top>n.bottom-n.top?t.top+Ti(i,`top`)-n.top:t.bottom-n.bottom+Ti(i,`bottom`)),t.left<n.left+Ti(r,`left`)?s=-(n.left-t.left+Ti(i,`left`)):t.right>n.right-Ti(r,`right`)&&(s=t.right-n.right+Ti(i,`right`)),s||c){if(e)a.defaultView.scrollBy(s,c);else{let e=o.scrollLeft,n=o.scrollTop;c&&(o.scrollTop+=c),s&&(o.scrollLeft+=s);let r=o.scrollLeft-e,i=o.scrollTop-n;t={left:t.left-r,top:t.top-i,right:t.right-r,bottom:t.bottom-i}}}let l=e?`fixed`:getComputedStyle(o).position;if(/^(fixed|sticky)$/.test(l))break;o=l==`absolute`?o.offsetParent:Wr(o)}}function ki(e){let t=e.dom.getBoundingClientRect(),n=Math.max(0,t.top),r,i;for(let a=(t.left+t.right)/2,o=n+1;o<Math.min(innerHeight,t.bottom);o+=5){let t=e.root.elementFromPoint(a,o);if(!t||t==e.dom||!e.dom.contains(t))continue;let s=t.getBoundingClientRect();if(s.top>=n-20){r=t,i=s.top;break}}return{refDOM:r,refTop:i,stack:Ai(e.dom)}}function Ai(e){let t=[],n=e.ownerDocument;for(let r=e;r&&(t.push({dom:r,top:r.scrollTop,left:r.scrollLeft}),e!=n);r=Wr(r));return t}function ji({refDOM:e,refTop:t,stack:n}){let r=e?e.getBoundingClientRect().top:0;Mi(n,r==0?0:r-t)}function Mi(e,t){for(let n=0;n<e.length;n++){let{dom:r,top:i,left:a}=e[n];r.scrollTop!=i+t&&(r.scrollTop=i+t),r.scrollLeft!=a&&(r.scrollLeft=a)}}let Ni=null;function Pi(e){if(e.setActive)return e.setActive();if(Ni)return e.focus(Ni);let t=Ai(e);e.focus(Ni==null?{get preventScroll(){return Ni={preventScroll:!0},!0}}:void 0),Ni||(Ni=!1,Mi(t,0))}function Fi(e,t){let n,r=2e8,i,a=0,o=t.top,s=t.top,c;for(let l=e.firstChild,u=0;l;l=l.nextSibling,u++){let e;if(Y(l)&&l.contentEditable!==`false`)e=l.getClientRects();else if(Qr(l))e=Kr(l).getClientRects();else continue;for(let d=0;d<e.length;d++){let f=e[d];if(f.top<=o&&f.bottom>=s){o=Math.max(f.bottom,o),s=Math.min(f.top,s);let e=f.left>t.left?f.left-t.left:f.right<t.left?t.left-f.right:0;if(e<r){n=l,r=e,i=e&&Qr(n)?{left:f.right<t.left?f.right:f.left,top:t.top}:t,Y(l)&&e&&(a=u+ +(t.left>=(f.left+f.right)/2));continue}}else if(f.top>t.top&&(!c||c.rect.top<f.top-20)){let e=Bi(t.left,f);(!c||(!e==!c.dx?c.rect.top>f.top:!e))&&(c={node:l,rect:f,dx:e,index:u})}!n&&(t.left>=f.right&&t.top>=f.top||t.left>=f.left&&t.top>=f.bottom)&&(a=u+1)}}return!n&&c&&(n=c.node,i={left:Math.max(c.rect.left,Math.min(c.rect.right,t.left)),top:c.rect.top},a=c.index,r=c.dx),n&&Qr(n)?Ii(n,i):!n||r?{node:e,offset:a}:Fi(n,i)}function Ii(e,t){let n=e.nodeValue.length,r=document.createRange(),i;for(let a=0;a<n;a++){r.setEnd(e,a+1),r.setStart(e,a);let n=Ki(r,1);if(n.top!=n.bottom&&Li(t,n)){i={node:e,offset:a+ +(t.left>=(n.left+n.right)/2)};break}}return r.detach(),i||{node:e,offset:0}}function Li(e,t){return e.left>=t.left-1&&e.left<=t.right+1&&e.top>=t.top-1&&e.top<=t.bottom+1}function Ri(e,t){let n=e.parentNode;return n&&/^li$/i.test(n.nodeName)&&t.left<e.getBoundingClientRect().left?n:e}function zi(e,t,n){let r=e.docView.nearestDesc(t,!0),{node:i,offset:a}=Fi(r?r.dom:e.dom,n),o=-1;if(Y(i)&&!i.firstChild){let e=i.getBoundingClientRect();o=e.left!=e.right&&n.left>(e.left+e.right)/2?1:-1}return{pos:e.docView.posFromDOM(i,a,o),affinity:Vi(i,a,n)}}function Bi(e,t){return e<t.left?t.left-e:e>t.right?e-t.right:0}function Vi(e,t,n){let r=Di(e,t,-1),i=Di(e,t,1);return r?i?r.bottom<=i.top?n.top>(r.bottom+i.top)/2?1:-1:Bi(n.left,r)<Bi(n.left,i)?-1:1:-1:1}function Hi(e,t,n,r){let i=-1,a=0;for(let n=t;n!=e.dom;){let t=e.docView.nearestDesc(n,!0),o;if(!t)return null;if(Y(t.dom)&&((o=t.dom.getBoundingClientRect()).width||o.height)){if(!t.contentDOM&&!t.node.isText&&r.left>=o.left&&r.left<=o.right&&r.top>=o.top&&r.top<=o.bottom){let e=t.node.isBlock?r.top<(o.top+o.bottom)/2:r.left<(o.left+o.right)/2;return{pos:e?t.posBefore:t.posAfter,affinity:e?1:-1}}if(t.node.isBlock){if(t.parent&&(r.top<o.top||r.top>o.bottom))/^T(R|BODY|HEAD|FOOT)$/.test(t.dom.nodeName)||([i,a]=r.top<o.top?[t.posBefore,1]:[t.posAfter,-1]);else break}}n=t.dom.parentNode}return i>-1?{pos:i,affinity:a}:{pos:e.docView.posFromDOM(t,n,-1),affinity:Vi(t,n,r)}}function Ui(e,t,n){let r=e.childNodes.length;if(r&&n.top<n.bottom)for(let i=Math.max(0,Math.min(r-1,Math.floor(r*(t.top-n.top)/(n.bottom-n.top))-2)),a=i;;){let n=e.childNodes[a];if(Y(n)){let e=n.getClientRects();for(let r=0;r<e.length;r++){let i=e[r];if(Li(t,i))return Ui(n,t,i)}}if((a=(a+1)%r)==i)break}return e}function Wi(e,t){let n=e.dom.ownerDocument,r,i=0,a=ci(n,t.left,t.top);a&&({node:r,offset:i}=a);let o=(e.root.elementFromPoint?e.root:n).elementFromPoint(t.left,t.top),s,c=0;if(!o||!e.dom.contains(o)){let n=e.dom.getBoundingClientRect();if(!Li(t,n)||(o=Ui(e.dom,t,n),!o))return null}if(gi)for(let e=o;r&&e;e=Wr(e))e.draggable&&(r=void 0);if(o=Ri(o,t),r){if(fi&&Y(r)&&(i=Math.min(i,r.childNodes.length),i<r.childNodes.length)){let e=r.childNodes[i],n;e.nodeName==`IMG`&&(n=e.getBoundingClientRect()).right<=t.left&&n.bottom>t.top&&i++}let n;if(Si&&i&&Y(r)&&Y(n=r.childNodes[i-1])&&n.contentEditable==`false`&&n.getBoundingClientRect().top>=t.top&&i--,r==e.dom&&i==r.childNodes.length-1&&Y(r.lastChild)&&t.top>r.lastChild.getBoundingClientRect().bottom)s=e.state.doc.content.size;else if(i==0||!Y(r)||r.childNodes[i-1].nodeName!=`BR`){let n=Hi(e,r,i,t);n&&({pos:s,affinity:c}=n)}}s??({pos:s,affinity:c}=zi(e,o,t));let l=e.docView.nearestDesc(o,!0);return{pos:s,inside:l?l.posAtStart-l.border:-1,affinity:c}}function Gi(e){return e.top<e.bottom||e.left<e.right}function Ki(e,t){let n=e.getClientRects();if(n.length){let e=n[t<0?0:n.length-1];if(Gi(e))return e}return Array.prototype.find.call(n,Gi)||e.getBoundingClientRect()}let qi=/[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;function Ji(e,t,n){let{node:r,offset:i,atom:a}=e.docView.domFromPos(t,n<0?-1:1),o=Si||fi;if(Qr(r)){if(o&&(qi.test(r.nodeValue)||(n<0?!i:i==r.nodeValue.length))){let e=Ki(Kr(r,i,i),n);if(fi&&i&&/\s/.test(r.nodeValue[i-1])&&i<r.nodeValue.length){let t=Ki(Kr(r,i-1,i-1),-1);if(t.top==e.top){let n=Ki(Kr(r,i,i+1),-1);if(n.top!=e.top)return Yi(n,n.left<t.left)}}return e}{let e=i,t=i,a=n<0?1:-1;return n<0&&!i?(t++,a=-1):n>=0&&i==r.nodeValue.length?(e--,a=1):n<0?e--:t++,Yi(Ki(Kr(r,e,t),a),a<0)}}if(!e.state.doc.resolve(t-(a||0)).parent.inlineContent){if(a==null&&i&&(n<0||i==Zr(r))){let e=r.childNodes[i-1];if(Y(e))return Xi(e.getBoundingClientRect(),!1)}if(a==null&&i<Zr(r)){let e=r.childNodes[i];if(Y(e))return Xi(e.getBoundingClientRect(),!0)}return Xi(r.getBoundingClientRect(),n>=0)}if(a==null&&i&&(n<0||i==Zr(r))){let e=r.childNodes[i-1],t=Qr(e)?Kr(e,Zr(e)-+!o):Y(e)&&(e.nodeName!=`BR`||!e.nextSibling)?e:null;if(t)return Yi(Ki(t,1),!1)}if(a==null&&i<Zr(r)){let e=r.childNodes[i];for(;e.pmViewDesc&&e.pmViewDesc.ignoreForCoords;)e=e.nextSibling;let t=e?Qr(e)?Kr(e,0,+!o):Y(e)?e:null:null;if(t)return Yi(Ki(t,-1),!0)}return Yi(Ki(Qr(r)?Kr(r):r,-n),n>=0)}function Yi(e,t){if(e.width==0)return e;let n=t?e.left:e.right;return{top:e.top,bottom:e.bottom,left:n,right:n}}function Xi(e,t){if(e.height==0)return e;let n=t?e.top:e.bottom;return{top:n,bottom:n,left:e.left,right:e.right}}function Zi(e,t,n){let r=e.state,i=e.root.activeElement;r!=t&&e.updateState(t),i!=e.dom&&e.focus();try{return n()}finally{r!=t&&e.updateState(r),i!=e.dom&&i&&i.focus()}}function Qi(e,t,n){let r=t.selection,i=n==`up`?r.$from:r.$to;return Zi(e,t,()=>{let{node:t}=e.docView.domFromPos(i.pos,n==`up`?-1:1);for(;;){let n=e.docView.nearestDesc(t,!0);if(!n)break;if(n.node.isBlock){t=n.contentDOM||n.dom;break}t=n.dom.parentNode}let r=Ji(e,i.pos,1);for(let e=t.firstChild;e;e=e.nextSibling){let t;if(Y(e))t=e.getClientRects();else if(Qr(e))t=Kr(e,0,e.nodeValue.length).getClientRects();else continue;for(let e=0;e<t.length;e++){let i=t[e];if(i.bottom>i.top+1&&(n==`up`?r.top-i.top>(i.bottom-r.top)*2:i.bottom-r.bottom>(r.bottom-i.top)*2))return!1}}return!0})}let $i=/[\u0590-\u08ac]/;function ea(e,t,n){let{$head:r}=t.selection;if(!r.parent.isTextblock)return!1;let i=r.parentOffset,a=!i,o=i==r.parent.content.size,s=e.domSelection();return s?!$i.test(r.parent.textContent)||!s.modify?n==`left`||n==`backward`?a:o:Zi(e,t,()=>{let t=e.domSel.readRange(),i=s.caretBidiLevel;s.modify(`move`,n,`character`);let a=r.depth?e.docView.domAfterPos(r.before()):e.dom,{focusNode:o,focusOffset:c}=e.domSel.readRange(),l=o&&!$r(a,o)||t.focusNode==o&&t.focusOffset==c;return ai(s,t),i!=null&&(s.caretBidiLevel=i),l}):r.pos==r.start()||r.pos==r.end()}let ta=null,na=null,ra=!1;function ia(e,t,n){return ta==t&&na==n?ra:(ta=t,na=n,ra=n==`up`||n==`down`?Qi(e,t,n):ea(e,t,n))}var aa=class{constructor(e,t,n,r){this.parent=e,this.children=t,this.dom=n,this.contentDOM=r,this.damage=0,n.pmViewDesc=this}matchesWidget(e){return!1}matchesMark(e){return!1}matchesNode(e,t,n){return!1}matchesHack(e){return!1}parseRule(e){return null}stopEvent(e){return!1}get size(){let e=0;for(let t=0;t<this.children.length;t++)e+=this.children[t].size;return e}get border(){return 0}destroy(){this.parent=void 0,this.dom.pmViewDesc==this&&(this.dom.pmViewDesc=void 0);for(let e=0;e<this.children.length;e++)this.children[e].destroy()}posBeforeChild(e){for(let t=0,n=this.posAtStart;;t++){let r=this.children[t];if(r==e)return n;n+=r.size}}get posBefore(){return this.parent.posBeforeChild(this)}get posAtStart(){return this.parent?this.parent.posBeforeChild(this)+this.border:0}get posAfter(){return this.posBefore+this.size}get posAtEnd(){return this.posAtStart+this.size-2*this.border}localPosFromDOM(e,t,n){if(this.contentDOM&&$r(this.contentDOM,e)){if(n<0){let n,r;if(e==this.contentDOM)n=e.childNodes[t-1];else{for(;e.parentNode!=this.contentDOM;)e=e.parentNode;n=e.previousSibling}for(;n&&!((r=n.pmViewDesc)&&r.parent==this);)n=n.previousSibling;return n?this.posBeforeChild(r)+r.size:this.posAtStart}{let n,r;if(e==this.contentDOM)n=e.childNodes[t];else{for(;e.parentNode!=this.contentDOM;)e=e.parentNode;n=e.nextSibling}for(;n&&!((r=n.pmViewDesc)&&r.parent==this);)n=n.nextSibling;return n?this.posBeforeChild(r):this.posAtEnd}}let r;if(e==this.dom&&this.contentDOM)r=t>Ur(this.contentDOM);else if(this.contentDOM&&this.contentDOM!=this.dom&&this.dom.contains(this.contentDOM)){let n=e.compareDocumentPosition(this.contentDOM);r=n&16?t>Array.from(e.childNodes).findIndex(e=>e.contains(this.contentDOM)):!(n&4)}else if(this.dom.firstChild){if(t==0)for(let t=e;;t=t.parentNode){if(t==this.dom){r=!1;break}if(t.previousSibling)break}if(r==null&&t==e.childNodes.length)for(let t=e;;t=t.parentNode){if(t==this.dom){r=!0;break}if(t.nextSibling)break}}return r??n>0?this.posAtEnd:this.posAtStart}nearestDesc(e,t=!1){for(let n=!0,r=e;r;r=r.parentNode){let i=this.getDesc(r),a;if(i&&(!t||i.node)){if(n&&(a=i.nodeDOM)&&!(Y(a)?$r(a,e):a==e))n=!1;else return i}}}getDesc(e){let t=e.pmViewDesc;for(let e=t;e;e=e.parent)if(e==this)return t}posFromDOM(e,t,n){for(let r=e;r;r=r.parentNode){let i=this.getDesc(r);if(i)return i.localPosFromDOM(e,t,n)}return-1}descAt(e){for(let t=0,n=0;t<this.children.length;t++){let r=this.children[t],i=n+r.size;if(n==e&&i!=n){for(;!r.border&&r.children.length;)for(let e=0;e<r.children.length;e++){let t=r.children[e];if(t.size){r=t;break}}return r}if(e<i)return r.descAt(e-n-r.border);n=i}}domFromPos(e,t){if(!this.contentDOM)return{node:this.dom,offset:0,atom:e+1};let n=0,r=0;for(let t=0;n<this.children.length;n++){let i=this.children[n],a=t+i.size;if(a>e){r=e-t;break}t=a}if(r)return this.children[n].domFromPos(r-this.children[n].border,t);for(;n>0;n--){let e=this.children[n-1];if(e.size||!(e instanceof fa||e instanceof oa&&e.side>=0))break}if(t<=0){let e,r=!0;for(;e=n?this.children[n-1]:null,e&&e.dom.parentNode!=this.contentDOM;n--,r=!1);return e&&t&&r&&!e.border&&!e.domAtom?e.domFromPos(e.size,t):{node:this.contentDOM,offset:e?Ur(e.dom)+1:0}}{let e,r=!0;for(;e=n<this.children.length?this.children[n]:null,e&&e.dom.parentNode!=this.contentDOM;n++,r=!1);return e&&r&&!e.border&&!e.domAtom?e.domFromPos(0,t):{node:this.contentDOM,offset:e?Ur(e.dom):this.contentDOM.childNodes.length}}}parseRange(e,t,n=0){if(this.children.length==0)return{node:this.contentDOM,from:e,to:t,fromOffset:0,toOffset:this.contentDOM.childNodes.length};let r=-1,i=-1;for(let a=n,o=0;;o++){let n=this.children[o],s=a+n.size;if(r==-1&&e<=s){let i=a+n.border;if(e>=i&&t<=s-n.border&&n.node&&n.contentDOM&&this.contentDOM.contains(n.contentDOM))return n.parseRange(e,t,i);e=a;for(let t=o;t>0;t--){let n=this.children[t-1];if(n.size&&n.dom.parentNode==this.contentDOM&&!n.emptyChildAt(1)){r=Ur(n.dom)+1;break}e-=n.size}r==-1&&(r=0)}if(r>-1&&(s>t||o==this.children.length-1)){t=s;for(let e=o+1;e<this.children.length;e++){let n=this.children[e];if(n.size&&n.dom.parentNode==this.contentDOM&&!n.emptyChildAt(-1)){i=Ur(n.dom);break}t+=n.size}i==-1&&(i=this.contentDOM.childNodes.length);break}a=s}return{node:this.contentDOM,from:e,to:t,fromOffset:r,toOffset:i}}emptyChildAt(e){if(this.border||!this.contentDOM||!this.children.length)return!1;let t=this.children[e<0?0:this.children.length-1];return t.size==0||t.emptyChildAt(e)}domAfterPos(e){let{node:t,offset:n}=this.domFromPos(e,0);if(!Y(t)||n==t.childNodes.length)throw RangeError(`No node after pos `+e);return t.childNodes[n]}ignoreMutation(e){return!this.contentDOM&&e.type!=`selection`}get contentLost(){return this.contentDOM&&this.contentDOM!=this.dom&&!this.dom.contains(this.contentDOM)}markDamage(e){e&&(this.damage|=e,this.markParentDamage())}markParentDamage(){for(let e=this;;){let{parent:t}=e;if(!t||t.damage&1)break;t.damage|=1,e=t}}get domAtom(){return!1}get ignoreForCoords(){return!1}get ignoreForSelection(){return!1}isText(e){return!1}},oa=class extends aa{constructor(e,t,n,r){let i,a=t.type.toDOM;if(typeof a==`function`&&(a=a(n,()=>{if(!i)return r;if(i.parent)return i.parent.posBeforeChild(i)})),!t.type.spec.raw){let e=Y(a)?a:document.createElement(`span`);e!=a&&(e.appendChild(a),a=e),e.hasAttribute(`contenteditable`)||(e.contentEditable=`false`),e.classList.add(`ProseMirror-widget`)}super(e,[],a,null),this.widget=t,this.widget=t,i=this}matchesWidget(e){return!this.damage&&e.type.eq(this.widget.type)}parseRule(){return{ignore:!0}}stopEvent(e){let t=this.widget.spec.stopEvent;return t?t(e):!1}ignoreMutation(e){return e.type!=`selection`||this.widget.spec.ignoreSelection}destroy(){this.widget.type.destroy(this.dom),super.destroy()}get domAtom(){return!0}get ignoreForSelection(){return!!this.widget.type.spec.relaxedSide}get side(){return this.widget.type.side}},sa=class extends aa{constructor(e,t,n,r){super(e,[],t,null),this.textDOM=n,this.text=r}get size(){return this.text.length}localPosFromDOM(e,t){return e==this.textDOM?this.posAtStart+t:this.posAtStart+(t?this.size:0)}domFromPos(e){return{node:this.textDOM,offset:e}}ignoreMutation(e){return e.type===`characterData`&&e.target.nodeValue==e.oldValue}},ca=class e extends aa{constructor(e,t,n,r,i){super(e,[],n,r),this.mark=t,this.spec=i}static create(t,n,r,i){let a=i.nodeViews[n.type.name],o=a&&a(n,i,r);return o&&o.dom||(o=tn.renderSpec(document,n.type.spec.toDOM(n,r),null,n.attrs)),new e(t,n,o.dom,o.contentDOM||o.dom,o)}parseRule(){return this.damage&4||this.mark.type.spec.reparseInView?null:{mark:this.mark.type.name,attrs:this.mark.attrs,contentElement:this.contentDOM}}matchesMark(e){return!(this.damage&4)&&this.mark.eq(e)}markDamage(e){var t;this.damage|=e,(t=this.parent)==null||t.markDamage(2)}slice(t,n,r){let i=e.create(this.parent,this.mark,!0,r),a=this.children,o=this.size;n<o&&(a=ka(a,n,o,r)),t>0&&(a=ka(a,0,t,r));for(let e=0;e<a.length;e++)a[e].parent=i;return i.children=a,i}ignoreMutation(e){return this.spec.ignoreMutation?this.spec.ignoreMutation(e):super.ignoreMutation(e)}destroy(){this.spec.destroy&&this.spec.destroy(),super.destroy()}},la=class e extends aa{constructor(e,t,n,r,i,a,o){super(e,[],i,a),this.node=t,this.outerDeco=n,this.innerDeco=r,this.nodeDOM=o}static create(t,n,r,i,a,o){let s=a.nodeViews[n.type.name],c,l=s&&s(n,a,()=>{if(!c)return o;if(c.parent)return c.parent.posBeforeChild(c)},r,i),u=l&&l.dom,d=l&&l.contentDOM;if(n.isText){if(!u)u=document.createTextNode(n.text);else if(!Qr(u))throw RangeError(`Text must be rendered as a DOM text node`)}else if(!u){let e=tn.renderSpec(document,n.type.spec.toDOM(n),null,n.attrs);({dom:u,contentDOM:d}=e)}!d&&!n.isText&&u.nodeName!=`BR`&&(u.hasAttribute(`contenteditable`)||(u.contentEditable=`false`),n.type.spec.draggable&&(u.draggable=!0));let f=u;return u=ba(u,r,n),l?c=new pa(t,n,r,i,u,d||null,f,l):n.isText?new da(t,n,r,i,u,f):new e(t,n,r,i,u,d||null,f)}parseRule(e){if(this.node.type.spec.reparseInView)return null;let t={node:this.node.type.name,attrs:this.node.attrs};if(this.node.type.whitespace==`pre`&&(t.preserveWhitespace=`full`),!this.contentDOM)t.getContent=()=>this.node.content;else if(!this.contentLost)t.contentElement=this.contentDOM;else{for(let e=this.children.length-1;e>=0;e--){let n=this.children[e];if(this.dom.contains(n.dom.parentNode)){t.contentElement=n.dom.parentNode;break}}if(!t.contentElement){let n=e&&e.find(t=>Y(t)&&e.indexOf(t.parentNode)<0&&this.dom.contains(t));n?t.contentElement=n:t.getContent=()=>H.empty}}return t}matchesNode(e,t,n){return!this.damage&&e.eq(this.node)&&xa(t,this.outerDeco)&&n.eq(this.innerDeco)}get size(){return this.node.nodeSize}get border(){return+!this.node.isLeaf}updateChildren(e,t){let n=this.node.inlineContent,r=t,i=e.composing?this.localCompositionInfo(e,t):null,a=i&&i.pos>-1?i:null,o=i&&i.pos<0,s=new Ca(this,a&&a.node,e),c=this.node.inlineContent,l=c&&this.node.isBlock;Ea(this.node,this.innerDeco,(t,i,a)=>{t.spec.marks?s.syncToMarks(t.spec.marks,n,e,i):t.type.side>=0&&!a&&s.syncToMarks(i==this.node.childCount?U.none:this.node.child(i).marks,n,e,i),s.placeWidget(t,e,r)},(t,a,u,d)=>{s.syncToMarks(t.marks,n,e,d),l&&t.isAtom&&!t.isText&&s.addHackNode(`IMG`,s.top);let f;s.findNodeMatch(t,a,u,d)||o&&e.state.selection.from>r&&e.state.selection.to<r+t.nodeSize&&(f=s.findIndexWithChild(i.node))>-1&&s.updateNodeAt(t,a,u,f,e,r)||s.updateNextNode(t,a,u,e,d,r)||s.addNode(t,a,u,e,r),r+=t.nodeSize,c&&(l=t.isAtom&&!t.isText)}),s.syncToMarks([],n,e,0),this.node.isTextblock&&s.addTextblockHacks(),s.destroyRest(),(s.changed||this.damage&2)&&(a&&this.protectLocalComposition(e,a),ma(this.contentDOM,this.children,e),vi&&Da(this.dom))}localCompositionInfo(e,t){let{from:n,to:r}=e.state.selection;if(!(e.state.selection instanceof q)||n<t||r>t+this.node.content.size)return null;let i=e.input.compositionNode;if(!i||!this.dom.contains(i.parentNode))return null;if(this.node.inlineContent){let e=i.nodeValue,a=Oa(this.node.content,e,n-t,r-t);return a<0?null:{node:i,pos:a,text:e}}return{node:i,pos:-1,text:``}}protectLocalComposition(e,{node:t,pos:n,text:r}){if(this.getDesc(t))return;let i=t;for(;i.parentNode!=this.contentDOM;i=i.parentNode){for(;i.previousSibling;)i.parentNode.removeChild(i.previousSibling);for(;i.nextSibling;)i.parentNode.removeChild(i.nextSibling);i.pmViewDesc&&(i.pmViewDesc=void 0)}let a=new sa(this,i,t,r);e.input.compositionNodes.push(a),this.children=ka(this.children,n,n+r.length,e,a)}update(e,t,n,r,i){return this.damage&4||!e.sameMarkup(this.node)?!1:(this.updateInner(e,t,n,r,i),!0)}updateInner(e,t,n,r,i){this.updateOuterDeco(t),this.node=e,this.innerDeco=n,this.contentDOM&&this.updateChildren(r,i+1),this.damage=0}updateOuterDeco(e){if(xa(e,this.outerDeco))return;let t=!Y(this.nodeDOM),n=this.dom;this.dom=va(this.dom,this.nodeDOM,_a(this.outerDeco,this.node,t),_a(e,this.node,t)),this.dom!=n&&(n.pmViewDesc=void 0,this.dom.pmViewDesc=this),this.outerDeco=e}selectNode(){Y(this.nodeDOM)&&(this.nodeDOM.classList.add(`ProseMirror-selectednode`),(this.contentDOM||!this.node.type.spec.draggable)&&(this.nodeDOM.draggable=!0))}deselectNode(){Y(this.nodeDOM)&&(this.nodeDOM.classList.remove(`ProseMirror-selectednode`),(this.contentDOM||!this.node.type.spec.draggable)&&this.nodeDOM.removeAttribute(`draggable`))}get domAtom(){return this.node.isAtom}};function ua(e,t,n,r,i,a){a?va(r,r,_a(a,e,!1),_a(t,e,!1)):ba(r,t,e);let o=new la(void 0,e,t,n,r,r,r);return o.contentDOM&&o.updateChildren(i,0),o}var da=class e extends la{constructor(e,t,n,r,i,a){super(e,t,n,r,i,null,a)}parseRule(){let e=this.nodeDOM.parentNode;for(;e&&e!=this.dom&&!e.pmIsDeco;)e=e.parentNode;return{skip:e||!0}}update(e,t,n,r){return this.damage&4||this.damage&&!this.inParent()||!e.sameMarkup(this.node)?!1:(this.updateOuterDeco(t),(this.damage&8||e.text!=this.node.text)&&e.text!=this.nodeDOM.nodeValue&&(this.nodeDOM.nodeValue=e.text,r.trackWrites==this.nodeDOM&&(r.trackWrites=null)),this.node=e,this.damage=0,!0)}inParent(){let e=this.parent.contentDOM;for(let t=this.nodeDOM;t;t=t.parentNode)if(t==e)return!0;return!1}domFromPos(e){return{node:this.nodeDOM,offset:e}}localPosFromDOM(e,t,n){return e==this.nodeDOM?this.posAtStart+Math.min(t,this.node.text.length):super.localPosFromDOM(e,t,n)}ignoreMutation(e){return!1}slice(t,n,r){let i=this.node.cut(t,n),a=document.createTextNode(i.text);return new e(this.parent,i,this.outerDeco,this.innerDeco,a,a)}get domAtom(){return!1}isText(e){return this.node.text==e}},fa=class extends aa{parseRule(){return{ignore:!0}}matchesHack(e){return!this.damage&&this.dom.nodeName==e}get domAtom(){return!0}get ignoreForCoords(){return this.dom.nodeName==`IMG`}},pa=class extends la{constructor(e,t,n,r,i,a,o,s){super(e,t,n,r,i,a,o),this.spec=s}update(e,t,n,r,i){if(this.damage&4)return!1;if(this.spec.update&&(this.node.type==e.type||this.spec.multiType)){let a=this.spec.update(e,t,n);return a&&this.updateInner(e,t,n,r,i),a}return!this.contentDOM&&!e.isLeaf?!1:super.update(e,t,n,r,i)}selectNode(){this.spec.selectNode?this.spec.selectNode():super.selectNode()}deselectNode(){this.spec.deselectNode?this.spec.deselectNode():super.deselectNode()}destroy(){this.spec.destroy&&this.spec.destroy(),super.destroy()}stopEvent(e){return this.spec.stopEvent?this.spec.stopEvent(e):!1}ignoreMutation(e){return this.spec.ignoreMutation?this.spec.ignoreMutation(e):super.ignoreMutation(e)}};function ma(e,t,n){let r=e.firstChild,i=!1;for(let a=0;a<t.length;a++){let o=t[a],s=o.dom;if(s.parentNode==e){for(;s!=r;)r=Sa(r),i=!0;r=r.nextSibling}else i=!0,e.insertBefore(s,r);if(o instanceof ca){let t=r?r.previousSibling:e.lastChild;ma(o.contentDOM,o.children,n),r=t?t.nextSibling:e.firstChild}}for(;r;)r=Sa(r),i=!0;i&&n.trackWrites==e&&(n.trackWrites=null)}let ha=function(e){e&&(this.nodeName=e)};ha.prototype=Object.create(null);let ga=[new ha];function _a(e,t,n){if(e.length==0)return ga;let r=n?ga[0]:new ha,i=[r];for(let a=0;a<e.length;a++){let o=e[a].type.attrs;if(o){o.nodeName&&i.push(r=new ha(o.nodeName));for(let e in o){let a=o[e];a!=null&&(n&&i.length==1&&i.push(r=new ha(t.isInline?`span`:`div`)),e==`class`?r.class=(r.class?r.class+` `:``)+a:e==`style`?r.style=(r.style?r.style+`;`:``)+a:e!=`nodeName`&&(r[e]=a))}}}return i}function va(e,t,n,r){if(n==ga&&r==ga)return t;let i=t;for(let t=0;t<r.length;t++){let a=r[t],o=n[t];if(t){let t;o&&o.nodeName==a.nodeName&&i!=e&&(t=i.parentNode)&&t.nodeName.toLowerCase()==a.nodeName||(t=document.createElement(a.nodeName),t.pmIsDeco=!0,t.appendChild(i),o=ga[0]),i=t}ya(i,o||ga[0],a)}return i}function ya(e,t,n){for(let r in t)r!=`class`&&r!=`style`&&r!=`nodeName`&&!(r in n)&&e.removeAttribute(r);for(let r in n)r!=`class`&&r!=`style`&&r!=`nodeName`&&n[r]!=t[r]&&e.setAttribute(r,n[r]);if(t.class!=n.class){let r=t.class?t.class.split(` `).filter(Boolean):[],i=n.class?n.class.split(` `).filter(Boolean):[];for(let t=0;t<r.length;t++)i.indexOf(r[t])==-1&&e.classList.remove(r[t]);for(let t=0;t<i.length;t++)r.indexOf(i[t])==-1&&e.classList.add(i[t]);e.classList.length==0&&e.removeAttribute(`class`)}if(t.style!=n.style){if(t.style){let n=/\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g,r;for(;r=n.exec(t.style);)e.style.removeProperty(r[1])}n.style&&(e.style.cssText+=n.style)}}function ba(e,t,n){return va(e,e,ga,_a(t,n,!Y(e)))}function xa(e,t){if(e.length!=t.length)return!1;for(let n=0;n<e.length;n++)if(!e[n].type.eq(t[n].type))return!1;return!0}function Sa(e){let t=e.nextSibling;return e.parentNode.removeChild(e),t}var Ca=class{constructor(e,t,n){this.lock=t,this.view=n,this.index=0,this.stack=[],this.changed=!1,this.top=e,this.preMatch=wa(e.node.content,e)}destroyBetween(e,t){if(e!=t){for(let n=e;n<t;n++)this.top.children[n].destroy();this.top.children.splice(e,t-e),this.changed=!0}}destroyRest(){this.destroyBetween(this.index,this.top.children.length)}syncToMarks(e,t,n,r){let i=0,a=this.stack.length>>1,o=Math.min(a,e.length);for(;i<o&&(i==a-1?this.top:this.stack[i+1<<1]).matchesMark(e[i])&&e[i].type.spec.spanning!==!1;)i++;for(;i<a;)this.destroyRest(),this.top.damage=0,this.index=this.stack.pop(),this.top=this.stack.pop(),a--;for(;a<e.length;){this.stack.push(this.top,this.index+1);let i=-1,o=this.top.children.length;r<this.preMatch.index&&(o=Math.min(this.index+3,o));for(let t=this.index;t<o;t++){let n=this.top.children[t];if(n.matchesMark(e[a])&&!this.isLocked(n.dom)){i=t;break}}if(i<0&&this.index<this.top.children.length){let t=this.top.children[this.index];t instanceof ca&&!(t.damage&4)&&t.mark.type==e[a].type&&t.spec.update&&!this.isLocked(t.dom)&&t.spec.update(e[a])&&(t.mark=e[a],i=this.index,this.changed=!0)}if(i>-1)i>this.index&&(this.changed=!0,this.destroyBetween(this.index,i)),this.top=this.top.children[this.index];else{let r=ca.create(this.top,e[a],t,n);this.top.children.splice(this.index,0,r),this.top=r,this.changed=!0}this.index=0,a++}}findNodeMatch(e,t,n,r){let i=-1,a;if(r>=this.preMatch.index&&(a=this.preMatch.matches[r-this.preMatch.index]).parent==this.top&&a.matchesNode(e,t,n))i=this.top.children.indexOf(a,this.index);else for(let r=this.index,a=Math.min(this.top.children.length,r+5);r<a;r++){let a=this.top.children[r];if(a.matchesNode(e,t,n)&&!this.preMatch.matched.has(a)){i=r;break}}return i<0?!1:(this.destroyBetween(this.index,i),this.index++,!0)}updateNodeAt(e,t,n,r,i,a){let o=this.top.children[r];return o.damage&4&&o.dom==o.contentDOM&&(o.damage=2),o.update(e,t,n,i,a)?(this.destroyBetween(this.index,r),this.index++,!0):!1}findIndexWithChild(e){for(;;){let t=e.parentNode;if(!t)return-1;if(t==this.top.contentDOM){let t=e.pmViewDesc;if(t){for(let e=this.index;e<this.top.children.length;e++)if(this.top.children[e]==t)return e}return-1}e=t}}updateNextNode(e,t,n,r,i,a){for(let o=this.index;o<this.top.children.length;o++){let s=this.top.children[o];if(s instanceof la){let c=this.preMatch.matched.get(s);if(c!=null&&c!=i)return!1;let l=s.dom,u,d=this.isLocked(l)&&!(e.isText&&s.node&&s.node.isText&&s.nodeDOM.nodeValue==e.text&&!(s.damage&4)&&xa(t,s.outerDeco));if(!d&&s.update(e,t,n,r,a))return this.destroyBetween(this.index,o),s.dom!=l&&(this.changed=!0),this.index++,!0;if(!d&&(u=this.recreateWrapper(s,e,t,n,r,a)))return this.destroyBetween(this.index,o),this.top.children[this.index]=u,u.contentDOM&&(u.damage|=2,u.updateChildren(r,a+1),u.damage=0),this.changed=!0,this.index++,!0;break}}return!1}recreateWrapper(e,t,n,r,i,a){if(e.damage&3||t.isAtom||!e.children.length||!e.node.content.eq(t.content)||!xa(n,e.outerDeco)||!r.eq(e.innerDeco))return null;let o=la.create(this.top,t,n,r,i,a);if(o.contentDOM){o.children=e.children,e.children=[];for(let e of o.children)e.parent=o}return e.destroy(),o}addNode(e,t,n,r,i){let a=la.create(this.top,e,t,n,r,i);a.contentDOM&&a.updateChildren(r,i+1),this.top.children.splice(this.index++,0,a),this.changed=!0}placeWidget(e,t,n){let r=this.index<this.top.children.length?this.top.children[this.index]:null;if(r&&r.matchesWidget(e)&&(e==r.widget||!r.widget.type.toDOM.parentNode))this.index++;else{let r=new oa(this.top,e,t,n);this.top.children.splice(this.index++,0,r),this.changed=!0}}addTextblockHacks(){let e=this.top.children[this.index-1],t=this.top;for(;e instanceof ca;)t=e,e=t.children[t.children.length-1];(!e||!(e instanceof da)||/\n$/.test(e.node.text)||this.view.requiresGeckoHackNode&&/\s$/.test(e.node.text))&&((gi||mi)&&e&&e.dom.contentEditable==`false`&&this.addHackNode(`IMG`,t),this.addHackNode(`BR`,this.top))}addHackNode(e,t){if(t==this.top&&this.index<t.children.length&&t.children[this.index].matchesHack(e))this.index++;else{let n=document.createElement(e);e==`IMG`&&(n.className=`ProseMirror-separator`,n.alt=``),e==`BR`&&(n.className=`ProseMirror-trailingBreak`);let r=new fa(this.top,[],n,null);t==this.top?t.children.splice(this.index++,0,r):t.children.push(r),this.changed=!0}}isLocked(e){return this.lock&&(e==this.lock||Y(e)&&e.contains(this.lock.parentNode))}};function wa(e,t){let n=t,r=n.children.length,i=[],a=e.childCount,o=new Map,s=[];e:for(;a>0;){let c;for(;;)if(r){let e=n.children[r-1];if(e instanceof ca)i.push(r-1),n=e,r=e.children.length;else{c=e,r--;break}}else if(n==t)break e;else r=i.pop(),n=n.parent;let l=c.node;if(l){if(l!=e.child(a-1))break;--a,o.set(c,a),s.push(c)}}return{index:a,matched:o,matches:s.reverse()}}function Ta(e,t){return e.type.side-t.type.side}function Ea(e,t,n,r){let i=t.locals(e),a=0;if(i.length==0){for(let n=0;n<e.childCount;n++){let o=e.child(n);r(o,i,t.forChild(a,o),n),a+=o.nodeSize}return}let o=0,s=[],c=null;for(let l=0;;){let u,d;for(;o<i.length&&i[o].to==a;){let e=i[o++];e.widget&&(u?(d||=[u]).push(e):u=e)}if(u){if(d){d.sort(Ta);for(let e=0;e<d.length;e++)n(d[e],l,!!c)}else n(u,l,!!c)}let f,p;if(c)p=-1,f=c,c=null;else if(l<e.childCount)p=l,f=e.child(l++);else break;for(let e=0;e<s.length;e++)s[e].to<=a&&s.splice(e--,1);for(;o<i.length&&i[o].from<=a&&i[o].to>a;)s.push(i[o++]);let m=a+f.nodeSize;if(f.isText){let e=m;o<i.length&&i[o].from<e&&(e=i[o].from);for(let t=0;t<s.length;t++)s[t].to<e&&(e=s[t].to);e<m&&(c=f.cut(e-a),f=f.cut(0,e-a),m=e,p=-1)}else for(;o<i.length&&i[o].to<m;)o++;let h=f.isInline&&!f.isLeaf?s.filter(e=>!e.inline):s.slice();r(f,h,t.forChild(a,f),p),a=m}}function Da(e){if(e.nodeName==`UL`||e.nodeName==`OL`){let t=e.style.cssText;e.style.cssText=t+`; list-style: square !important`,window.getComputedStyle(e).listStyle,e.style.cssText=t}}function Oa(e,t,n,r){for(let i=0,a=0;i<e.childCount&&a<=r;){let o=e.child(i++),s=a;if(a+=o.nodeSize,!o.isText)continue;let c=o.text;for(;i<e.childCount;){let t=e.child(i++);if(a+=t.nodeSize,!t.isText)break;c+=t.text}if(a>=n){if(a>=r&&c.slice(r-t.length-s,r-s)==t)return r-t.length;let e=s<r?c.lastIndexOf(t,r-s-1):-1;if(e>=0&&e+t.length+s>=n)return s+e;if(n==r&&c.length>=r+t.length-s&&c.slice(r-s,r-s+t.length)==t)return r}}return-1}function ka(e,t,n,r,i){let a=[];for(let o=0,s=0;o<e.length;o++){let c=e[o],l=s,u=s+=c.size;l>=n||u<=t?a.push(c):(l<t&&a.push(c.slice(0,t-l,r)),i&&=(a.push(i),void 0),u>n&&a.push(c.slice(n-l,c.size,r)))}return a}function Aa(e,t){let{$anchor:n,$head:r}=e.selection,i=t>0?n.max(r):n.min(r),a=i.parent.inlineContent?i.depth?e.doc.resolve(t>0?i.after():i.before()):null:i;return a&&K.findFrom(a,t)}function ja(e,t){return e.dispatch(e.state.tr.setSelection(t).scrollIntoView()),!0}function Ma(e,t,n){let r=e.state.selection;if(r instanceof q){if(n.indexOf(`s`)>-1){let{$head:n}=r,i=n.textOffset?null:t<0?n.nodeBefore:n.nodeAfter;if(!i||i.isText||!i.isLeaf)return!1;let a=e.state.doc.resolve(n.pos+i.nodeSize*(t<0?-1:1));return ja(e,new q(r.$anchor,a))}if(!r.empty)return!1;if(e.endOfTextblock(t>0?`forward`:`backward`)){let n=Aa(e.state,t);return n&&n instanceof J?ja(e,n):!1}if(!yi||n.indexOf(`m`)<0){let n=r.$head,i=n.textOffset?null:t<0?n.nodeBefore:n.nodeAfter,a;if(!i||i.isText)return!1;let o=t<0?n.pos-i.nodeSize:n.pos;return i.isAtom||(a=e.docView.descAt(o))&&!a.contentDOM?J.isSelectable(i)?ja(e,new J(t<0?e.state.doc.resolve(n.pos-i.nodeSize):n)):ja(e,new q(e.state.doc.resolve(t<0?o:o+i.nodeSize))):!1}}else if(r instanceof J&&r.node.isInline)return ja(e,new q(t>0?r.$to:r.$from));else{let n=Aa(e.state,t);return n?ja(e,n):!1}}function Na(e,t){let n=e.pmViewDesc;return n?n.size==0&&(t<0||e.nextSibling||e.nodeName!=`BR`):Y(e)&&e.contentEditable==`false`}function Pa(e,t){return t<0?Fa(e):Ia(e)}function Fa(e){let t=e.domSel.readRange(),n=t.focusNode,r=t.focusOffset;if(!n)return;let i,a,o=!1;for(fi&&Y(n)&&r<Zr(n)&&Na(n.childNodes[r],-1)&&(o=!0);;)if(r>0){if(!Y(n))break;let e=n.childNodes[r-1];if(Na(e,-1))i=n,a=--r;else if(Qr(e))n=e,r=n.nodeValue.length;else break}else if(La(n))break;else{let t=n.previousSibling;for(;t&&Na(t,-1);)i=n.parentNode,a=Ur(t),t=t.previousSibling;if(t)n=t,r=Zr(n);else{if(n=n.parentNode,n==e.dom)break;r=0}}o?Ra(e,n,r):i&&Ra(e,i,a)}function Ia(e){let t=e.domSel.readRange(),n=t.focusNode,r=t.focusOffset;if(!n)return;let i=Zr(n),a,o;for(;;)if(r<i){if(!Y(n))break;if(Na(n.childNodes[r],1))a=n,o=++r;else break}else if(La(n))break;else{let t=n.nextSibling;for(;t&&Na(t,1);)a=t.parentNode,o=Ur(t)+1,t=t.nextSibling;if(t)n=t,r=0,i=Zr(n);else{if(n=n.parentNode,n==e.dom)break;r=i=0}}a&&Ra(e,a,o)}function La(e){for(let t=e;t;t=t.parentNode){let e=t.pmViewDesc;if(e)return e.node?e.node.isBlock:!1}return!1}function Ra(e,t,n){if(!Qr(t)){let e,r;(r=ti(t,n))?(t=r,n=0):(e=ei(t,n))&&(t=e,n=e.nodeValue.length)}let r=e.domSelection(),i=e.domSel.readRange();if(!r)return;ii(i)?r.collapse(t,n):r.extend&&(r.collapse(i.anchorNode,i.anchorOffset),r.extend(t,n)),e.domSel.ignore();let{state:a}=e;setTimeout(()=>{e.state==a&&e.domSel.sync()},50)}function za(e,t){let n=e.state.doc.resolve(t);if(!(mi||bi)&&n.parent.inlineContent){let r=e.coordsAtPos(t);if(t>n.start()){let n=e.coordsAtPos(t-1),i=(n.top+n.bottom)/2;if(i>r.top&&i<r.bottom&&Math.abs(n.left-r.left)>1)return n.left<r.left?`ltr`:`rtl`}if(t<n.end()){let n=e.coordsAtPos(t+1),i=(n.top+n.bottom)/2;if(i>r.top&&i<r.bottom&&Math.abs(n.left-r.left)>1)return n.left>r.left?`ltr`:`rtl`}}let r=e.dom;for(let t=n.depth;t>0;t--)if(n.node(t).isBlock){r=e.nodeDOM(n.before(t))||r;break}return getComputedStyle(r).direction==`rtl`?`rtl`:`ltr`}function Ba(e,t,n){let r=e.state.selection;if(r instanceof q&&!r.empty||n.indexOf(`s`)>-1||yi&&n.indexOf(`m`)>-1)return!1;let{$from:i,$to:a}=r;if(!i.parent.inlineContent||e.endOfTextblock(t<0?`up`:`down`)){let n=Aa(e.state,t);if(n&&n instanceof J)return ja(e,n)}if(!i.parent.inlineContent){let n=t<0?i:a,o=r instanceof Or?K.near(n,t):K.findFrom(n,t);return o?ja(e,o):!1}return!1}function Va(e,t){if(!(e.state.selection instanceof q))return!0;let{$head:n,$anchor:r,empty:i}=e.state.selection;if(!n.sameParent(r))return!0;if(!i)return!1;if(e.endOfTextblock(t>0?`forward`:`backward`))return!0;let a=!n.textOffset&&(t<0?n.nodeBefore:n.nodeAfter);if(a&&!a.isText){let r=e.state.tr;return t<0?r.delete(n.pos-a.nodeSize,n.pos):r.delete(n.pos,n.pos+a.nodeSize),e.dispatch(r),!0}return!1}function Ha(e,t,n){e.domObserver.stopped(()=>t.contentEditable=n)}function Ua(e){if(!gi||e.state.selection.$head.parentOffset>0)return!1;let{focusNode:t,focusOffset:n}=e.domSel.readRange();if(t&&Y(t)&&n==0&&t.firstChild&&Y(t.firstChild)&&t.firstChild.contentEditable==`false`){let n=t.firstChild;Ha(e,n,`true`),setTimeout(()=>Ha(e,n,`false`),20)}return!1}function Wa(e){let t=``;return e.ctrlKey&&(t+=`c`),e.metaKey&&(t+=`m`),e.altKey&&(t+=`a`),e.shiftKey&&(t+=`s`),t}function Ga(e,t){let n=t.keyCode,r=Wa(t);if(n==8||yi&&n==72&&r==`c`)return Va(e,-1)||Pa(e,-1);if(n==46&&!t.shiftKey||yi&&n==68&&r==`c`)return Va(e,1)||Pa(e,1);if(n==13||n==27)return!0;if(n==37||yi&&n==66&&r==`c`){let t=n==37?za(e,e.state.selection.from)==`ltr`?-1:1:-1;return Ma(e,t,r)||Pa(e,t)}if(n==39||yi&&n==70&&r==`c`){let t=n==39?za(e,e.state.selection.from)==`ltr`?1:-1:1;return Ma(e,t,r)||Pa(e,t)}return n==38||yi&&n==80&&r==`c`?Ba(e,-1,r)||Pa(e,-1):n==40||yi&&n==78&&r==`c`?Ua(e)||Ba(e,1,r)||Pa(e,1):!(r!=(yi?`m`:`c`)||n!=66&&n!=73&&n!=89&&n!=90)}function Ka(e,t){e.someProp(`transformCopied`,n=>{t=n(t,e)});let n=[],{content:r,openStart:i,openEnd:a}=t;for(;i>1&&a>1&&r.childCount==1&&r.firstChild.childCount==1;){i--,a--;let e=r.firstChild;n.push(e.type.name,e.attrs==e.type.defaultAttrs?null:e.attrs),r=e.content}let o=e.someProp(`clipboardSerializer`)||tn.fromSchema(e.state.schema),s=no(),c=s.createElement(`div`);c.appendChild(o.serializeFragment(r,{document:s}));let l=c.firstChild,u,d=0;for(;l&&Y(l)&&(u=to[l.nodeName.toLowerCase()]);){for(let e=u.length-1;e>=0;e--){let t=s.createElement(u[e]);for(;c.firstChild;)t.appendChild(c.firstChild);c.appendChild(t),d++}l=c.firstChild}return l&&Y(l)&&l.setAttribute(`data-pm-slice`,`${i} ${a}${d?` -${d}`:``} ${JSON.stringify(n)}`),{dom:c,text:e.someProp(`clipboardTextSerializer`,n=>n(t,e))||t.content.textBetween(0,t.content.size,`

`),slice:t}}function qa(e,t,n,r,i){let a=i.parent.type.spec.code,o,s;if(!n&&!t)return null;let c=!!t&&(r||a||!n);if(c){if(e.someProp(`transformPastedText`,n=>{t=n(t,a||r,e)}),a)return s=new W(H.from(e.state.schema.text(t.replace(/\r\n?/g,`
`))),0,0),e.someProp(`transformPasted`,t=>{s=t(s,e,!0)}),s;let n=e.someProp(`clipboardTextParser`,n=>n(t,i,r,e));if(n)s=n;else{let n=i.marks(),{schema:r}=e.state,a=tn.fromSchema(r);o=document.createElement(`div`),t.split(/(?:\r\n?|\n)+/).forEach(e=>{let t=o.appendChild(document.createElement(`p`));e&&t.appendChild(a.serializeNode(r.text(e,n)))})}}else e.someProp(`transformPastedHTML`,t=>{n=t(n,e)}),o=ao(n),Si&&oo(o);let l=o&&o.querySelector(`[data-pm-slice]`),u=l&&/^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(l.getAttribute(`data-pm-slice`)||``);if(u&&u[3])for(let e=+u[3];e>0;e--){let e=o.firstChild;for(;e&&!Y(e);)e=e.nextSibling;if(!e)break;o=e}if(s||=(e.someProp(`clipboardParser`)||e.someProp(`domParser`)||Wt.fromSchema(e.state.schema)).parseSlice(o,{preserveWhitespace:!!(c||u),context:i,ruleFromNode(e){return e.nodeName==`BR`&&!e.nextSibling&&e.parentNode&&!Ja.test(e.parentNode.nodeName)?{ignore:!0}:null}}),u)s=so(eo(s,+u[1],+u[2]),u[4]);else if(s=W.maxOpen(Ya(s.content,i),!0),s.openStart||s.openEnd){let e=0,t=0;for(let t=s.content.firstChild;e<s.openStart&&!t.type.spec.isolating;e++,t=t.firstChild);for(let e=s.content.lastChild;t<s.openEnd&&!e.type.spec.isolating;t++,e=e.lastChild);s=eo(s,e,t)}return e.someProp(`transformPasted`,t=>{s=t(s,e,r)}),s}let Ja=/^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;function Ya(e,t){if(e.childCount<2)return e;for(let n=t.depth;n>=0;n--){let r=t.node(n).contentMatchAt(t.index(n)),i,a=[];if(e.forEach(e=>{if(!a)return;let t=r.findWrapping(e.type),n;if(!t)return a=null;if(n=a.length&&i.length&&Za(t,i,e,a[a.length-1],0))a[a.length-1]=n;else{a.length&&(a[a.length-1]=Qa(a[a.length-1],i.length));let n=Xa(e,t);a.push(n),r=r.matchType(n.type),i=t}}),a)return H.from(a)}return e}function Xa(e,t,n=0){for(let r=t.length-1;r>=n;r--)e=t[r].create(null,H.from(e));return e}function Za(e,t,n,r,i){if(i<e.length&&i<t.length&&e[i]==t[i]){let a=Za(e,t,n,r.lastChild,i+1);if(a)return r.copy(r.content.replaceChild(r.childCount-1,a));if(r.contentMatchAt(r.childCount).matchType(i==e.length-1?n.type:e[i+1]))return r.copy(r.content.append(H.from(Xa(n,e,i+1))))}}function Qa(e,t){if(t==0)return e;let n=e.content.replaceChild(e.childCount-1,Qa(e.lastChild,t-1)),r=e.contentMatchAt(e.childCount).fillBefore(H.empty,!0);return e.copy(n.append(r))}function $a(e,t,n,r,i,a){let o=t<0?e.firstChild:e.lastChild,s=o.content;return e.childCount>1&&(a=0),i<r-1&&(s=$a(s,t,n,r,i+1,a)),i>=n&&(s=t<0?o.contentMatchAt(0).fillBefore(s,a<=i).append(s):s.append(o.contentMatchAt(o.childCount).fillBefore(H.empty,!0))),e.replaceChild(t<0?0:e.childCount-1,o.copy(s))}function eo(e,t,n){return t<e.openStart&&(e=new W($a(e.content,-1,t,e.openStart,0,e.openEnd),t,e.openEnd)),n<e.openEnd&&(e=new W($a(e.content,1,n,e.openEnd,0,0),e.openStart,n)),e}let to={thead:[`table`],tbody:[`table`],tfoot:[`table`],caption:[`table`],colgroup:[`table`],col:[`table`,`colgroup`],tr:[`table`,`tbody`],td:[`table`,`tbody`,`tr`],th:[`table`,`tbody`,`tr`]};function no(){return document.implementation.createHTMLDocument(`title`)}let ro=null;function io(e){let t=window.trustedTypes;if(!t)return e;if(!ro){if(ro=t.defaultPolicy)try{return ro.createHTML(e)}catch{}ro=t.createPolicy(`ProseMirrorClipboard`,{createHTML:e=>e})}return ro.createHTML(e)}function ao(e){let t=/^(\s*<meta [^>]*>)*/.exec(e);t&&(e=e.slice(t[0].length));let n=no(),r=n.body,i=/<([a-z][^>\s]+)/i.exec(e),a=i&&i[1].toLowerCase(),o=a&&Object.prototype.hasOwnProperty.call(to,a)&&to[a];if(o&&(e=o.map(e=>`<`+e+`>`).join(``)+e+o.map(e=>`</`+e+`>`).reverse().join(``)),r.innerHTML=io(e),o)for(let e=0;e<o.length;e++)r=r.querySelector(o[e])||r;for(let e=0;e<n.styleSheets.length;e++){let t=n.styleSheets[e];for(let e=0;e<t.rules.length;e++){let n=t.rules[e];if(n instanceof CSSStyleRule){let e=r.querySelectorAll(n.selectorText);for(let t=0;t<e.length;t++)e[t].style.cssText+=n.style.cssText}}}return r}function oo(e){let t=e.querySelectorAll(mi?`span:not([class]):not([style])`:`span.Apple-converted-space`);for(let n=0;n<t.length;n++){let r=t[n];r.childNodes.length==1&&r.textContent==`\xA0`&&r.parentNode&&r.parentNode.replaceChild(e.ownerDocument.createTextNode(` `),r)}}function so(e,t){if(!e.size)return e;let n=e.content.firstChild.type.schema,r;try{r=JSON.parse(t)}catch{return e}let{content:i,openStart:a,openEnd:o}=e;for(let e=r.length-2;e>=0;e-=2){let t=n.nodes[r[e]];if(!t||t.hasRequiredAttrs()||!t.createAndFill(null,i))break;try{i=H.from(t.create(r[e+1],i))}catch{break}a++,o++}return new W(i,a,o)}var co=class e{constructor(e,t,n,r){this.anchorNode=e,this.anchorOffset=t,this.focusNode=n,this.focusOffset=r}static from(t){return t instanceof e?t:new e(t.anchorNode,t.anchorOffset,t.focusNode,t.focusOffset)}eq(e){return e.anchorNode==this.anchorNode&&e.anchorOffset==this.anchorOffset&&e.focusNode==this.focusNode&&e.focusOffset==this.focusOffset}};co.null=new co(null,0,null,0);var lo=class{constructor(e){this.view=e,this.range=co.null,this.active=!1,this.synced=!1,this.suppress=!1,this.currentDocument=null,this.onSelectionChange=this.onSelectionChange.bind(this)}ensureListener(){let e=this.view.dom.ownerDocument;e!=this.currentDocument&&(this.currentDocument&&this.currentDocument.removeEventListener(`selectionchange`,this.onSelectionChange),this.currentDocument=e,e.addEventListener(`selectionchange`,this.onSelectionChange))}destroy(){this.currentDocument&&=(this.currentDocument.removeEventListener(`selectionchange`,this.onSelectionChange),null),this.active=!1,this.range=co.null}suppressChanges(){this.suppress=!0,setTimeout(()=>this.suppress=!1,50)}onSelectionChange(){if(this.suppress&&this.view.hasFocus())return this.sync();this.read()&&this.view.domObserver.flush(!1)}readRange(){let{view:e}=this,t=e.dom.isConnected!==!1&&e.domSelection();return t?gi&&e.root.nodeType===11&&si(e.dom.ownerDocument)==e.dom?co.from(fo(e,t)||t):co.from(t):co.null}read(){this.ensureListener();let e=Oo(this.view);return e?this.range.eq(e)&&this.active&&this.synced?!1:(this.active=!0,this.range=e,this.synced=!1,!0):(this.active=!1,this.range=co.null,!1)}sync(e=!1){let{view:t}=this;t.docView&&(this.ensureListener(),t.domObserver.stopped(()=>{To(t,t.state.selection);let n=t.state.selection;if(t.input.mouseSelecting||ho(t)){let{desc:r,start:i}=_o(t.docView,n.from,n.to,0);t.cursorWrapper?wo(t):r instanceof pa&&r.spec.setSelection?r.spec.setSelection(n.anchor-i,n.head-i,t.root):go(t,e,r,i),this.synced=this.active=!0}n.visible==t.dom.classList.contains(`ProseMirror-hideselection`)&&(n.visible?t.dom.classList.remove(`ProseMirror-hideselection`):(t.dom.classList.add(`ProseMirror-hideselection`),Co(t))),this.range=this.readRange()}))}ignore(e=this.readRange()){this.range=co.from(e),this.synced=!0}deactivate(){this.range=co.null,this.active=this.synced=!1}};function uo(e,t){if(!t.getComposedRanges)return null;let n=t.getComposedRanges(_i<19?e.root:{shadowRoots:[e.root]});return n.length?n[0]:null}function fo(e,t){let n=uo(e,t);if(n)return po(e,n);let r;function i(e){e.preventDefault(),e.stopImmediatePropagation(),r=e.getTargetRanges()[0]}return e.dom.addEventListener(`beforeinput`,i,!0),document.execCommand(`indent`),e.dom.removeEventListener(`beforeinput`,i,!0),r?po(e,r):null}function po(e,t){let n=t.startContainer,r=t.startOffset,i=t.endContainer,a=t.endOffset,o=e.domAtPos(e.state.selection.anchor);return Jr(o.node,o.offset,i,a)&&([n,r,i,a]=[i,a,n,r]),new co(n,r,i,a)}function mo(e,t,n=null){let r=e.state.doc;if(!t.focusNode)return null;let i=e.docView.nearestDesc(t.focusNode),a=i&&i.size==0,o=e.docView.posFromDOM(t.focusNode,t.focusOffset,1);if(o<0)return null;let s=r.resolve(o),c,l;if(ii(t)){for(c=o;i&&!i.node;)i=i.parent;if(i&&i.node.isAtom&&J.isSelectable(i.node)&&i.parent&&!(i.node.isInline&&ni(t.focusNode,t.focusOffset,i.dom))){let e=i.posBefore;l=new J(o==e?s:r.resolve(e))}else if(fi&&n==`key`&&o>e.state.selection.to&&Y(t.focusNode)&&t.focusOffset==t.focusNode.childNodes.length&&i&&i.posAtStart>e.state.selection.to)for(let e=t.focusNode;;e=e.parentNode){if(getComputedStyle(e).overflow!=`visible`){l=K.findFrom(r.resolve(i.posAtStart),1);break}if(e==i.dom||e.nextSibling||!e.parentNode||!Y(e.parentNode))break}}else{if(t instanceof e.dom.ownerDocument.defaultView.Selection&&t.rangeCount>1){let n=o,i=o;for(let r=0;r<t.rangeCount;r++){let a=t.getRangeAt(r);n=Math.min(n,e.docView.posFromDOM(a.startContainer,a.startOffset,1)),i=Math.max(i,e.docView.posFromDOM(a.endContainer,a.endOffset,-1))}if(n<0)return null;[c,o]=i==e.state.selection.anchor?[i,n]:[n,i],s=r.resolve(o)}else c=e.docView.posFromDOM(t.anchorNode,t.anchorOffset,1);if(c<0)return null}let u=r.resolve(c);if(!l){let t=n==`pointer`||e.state.selection.head<s.pos&&!a?1:-1;l=Do(e,u,s,t)}return l}function ho(e){return e.editable?e.hasFocus():ko(e,e.domSel.readRange())&&(!document.activeElement||document.activeElement.contains(e.dom))}function go(e,t,n,r){let i=e.state.selection,{anchor:a,head:o}=i,s,c;yo&&!(i instanceof q)&&(i.$from.parent.inlineContent||(s=bo(e,i.from)),!i.empty&&!i.$from.parent.inlineContent&&(c=bo(e,i.to)));let l=n.domFromPos(a-r,a>r?-1:1);vo(a,o,l,o==a?l:n.domFromPos(o-r,o>r?-1:1),e,t),yo&&(s&&So(s),c&&So(c))}function _o(e,t,n,r=0){for(let i=0,a=r;i<e.children.length;i++){let r=e.children[i],o=a+r.size;if(t>a&&n<o)return _o(r,t,n,a+r.border);a=o}return{desc:e,start:r}}function vo(e,t,n,r,i,a){let o=!1;if((fi||gi)&&e==t){let{node:e,offset:t}=n;if(Qr(e)){if(o=!!(t&&e.nodeValue[t-1]==`
`),o&&t==e.nodeValue.length)for(let t=e,i;t;t=t.parentNode){if(i=t.nextSibling){i.nodeName==`BR`&&(n=r={node:i.parentNode,offset:Ur(i)+1});break}let e=t.pmViewDesc;if(e&&e.node&&e.node.isBlock)break}}else{let n=e.childNodes[t-1];o=n&&(n.nodeName==`BR`||n.contentEditable==`false`)}}let s=i.domSel.readRange();if(fi&&s.focusNode&&s.focusNode!=r.node&&Y(s.focusNode)){let e=s.focusNode.childNodes[s.focusOffset];e&&e.contentEditable==`false`&&(a=!0)}if(!(a||o&&gi)&&Jr(n.node,n.offset,s.anchorNode,s.anchorOffset)&&Jr(r.node,r.offset,s.focusNode,s.focusOffset))return;let c=i.domSelection(),l=i.input.mouseSelecting;if(l&&l.affinity&&e==t&&l.pos==e){let{affinity:e}=l,{node:t,offset:n}=r,a,o=0;if(Qr(t)&&(e>0?n<Zr(t):n>0)?(a=t,o=n+e):(a=(e>0?ti:ei)(t,n),a&&(o=e>0?1:a.nodeValue.length-1)),a){c.collapse(a,o),c.modify(`move`,e>0?`backward`:`forward`,`lineboundary`);let{focusNode:r,focusOffset:s}=c;if(gi&&i.root.nodeType==11){let e=uo(i,c);e&&(r=e.startContainer,s=e.startOffset)}if(Jr(t,n,r,s))return}}ai(c,{focusNode:r.node,focusOffset:r.offset,anchorNode:n.node,anchorOffset:n.offset})}let yo=gi||mi&&hi<63;function bo(e,t){let{node:n,offset:r}=e.docView.domFromPos(t,0),i=r<n.childNodes.length?n.childNodes[r]:null,a=r?n.childNodes[r-1]:null;if(gi&&i&&i.contentEditable==`false`)return xo(i);if((!i||i.contentEditable==`false`)&&(!a||a.contentEditable==`false`)){if(i)return xo(i);if(a)return xo(a)}}function xo(e){return e.contentEditable=`true`,gi&&e.draggable&&(e.draggable=!1,e.wasDraggable=!0),e}function So(e){e.contentEditable=`false`,e.wasDraggable&&=(e.draggable=!0,null)}function Co(e){let t=e.dom.ownerDocument;t.removeEventListener(`selectionchange`,e.input.hideSelectionGuard);let n=e.domSel.readRange(),r=n.anchorNode,i=n.anchorOffset;t.addEventListener(`selectionchange`,e.input.hideSelectionGuard=()=>{(n.anchorNode!=r||n.anchorOffset!=i)&&(t.removeEventListener(`selectionchange`,e.input.hideSelectionGuard),setTimeout(()=>{(!ho(e)||e.state.selection.visible)&&e.dom.classList.remove(`ProseMirror-hideselection`)},20))})}function wo(e){let t=e.domSelection();if(!t)return;let n=e.cursorWrapper.dom;n.nodeName==`IMG`?t.collapse(n.parentNode,Ur(n)+1):t.collapse(n,0)}function To(e,t){if(t instanceof J){let n=e.docView.descAt(t.from);n!=e.lastSelectedViewDesc&&(Eo(e),n&&n.selectNode(),e.lastSelectedViewDesc=n)}else Eo(e)}function Eo(e){e.lastSelectedViewDesc&&=(e.lastSelectedViewDesc.parent&&e.lastSelectedViewDesc.deselectNode(),void 0)}function Do(e,t,n,r){let i=e.someProp(`createSelectionBetween`,r=>r(e,t,n))||q.between(t,n,r);return e.someProp(`adjustSelectionFromDOM`,t=>{i=t(e,i)}),i}function Oo(e){if(e.editable&&!e.hasFocus())return null;let t=e.domSel.readRange();return t&&ko(e,t)?t:null}function ko(e,t){if(!t.anchorNode)return!1;try{return $r(e.dom,t.anchorNode)&&(e.editable||$r(e.dom,t.focusNode))}catch{return!1}}let Ao={},jo={},Mo={touchstart:!0,touchmove:!0,touchend:!0,touchcancel:!0};var No=class{constructor(){this.shiftKey=!1,this.mouseDown=null,this.lastKeyCode=null,this.lastKeyCodeTime=0,this.lastKeyDispatched=!1,this.lastSelectionOrigin=null,this.lastSelectionTime=0,this.lastIOSEnter=0,this.lastIOSEnterFallbackTimeout=-1,this.lastFocus=0,this.lastTouch=0,this.activeTouch=null,this.lastChromeDelete=0,this.composing=!1,this.compositionNode=null,this.composingTimeout=-1,this.compositionNodes=[],this.compositionEndedAt=0,this.compositionID=1,this.mouseSelecting=null,this.badSafariComposition=!1,this.compositionPendingChanges=0,this.domChangeCount=0,this.eventHandlers=Object.create(null),this.hideSelectionGuard=null}};function Po(e){for(let t in Ao){let n=Ao[t];e.dom.addEventListener(t,e.input.eventHandlers[t]=t=>{if(!zo(e,t))return;let{type:r}=t;gi&&(r==`keydown`||r==`keypress`)&&t.key==`Enter`&&e.input.compositionEndedAt>Date.now()-200||(e.input.composing&&(t.type==`keydown`||t.type==`beforeinput`)&&t.isComposing===!1&&ls(e,!0),Ro(e,t)||!e.editable&&t.type in jo||n(e,t))},Mo[t]?{passive:!0}:void 0)}gi&&e.dom.addEventListener(`input`,()=>null),Lo(e)}function Fo(e,t){e.input.lastSelectionOrigin=t,e.input.lastSelectionTime=Date.now()}function Io(e){e.input.mouseDown&&e.input.mouseDown.done(),e.domObserver.stop();for(let t in e.input.eventHandlers)e.dom.removeEventListener(t,e.input.eventHandlers[t]);clearTimeout(e.input.composingTimeout),clearTimeout(e.input.lastIOSEnterFallbackTimeout)}function Lo(e){e.someProp(`handleDOMEvents`,t=>{for(let n in t)e.input.eventHandlers[n]||e.dom.addEventListener(n,e.input.eventHandlers[n]=t=>Ro(e,t))})}function Ro(e,t){return e.someProp(`handleDOMEvents`,n=>{let r=n[t.type];return r?r(e,t)||t.defaultPrevented:!1})}function zo(e,t){if(!t.bubbles)return!0;if(t.defaultPrevented)return!1;for(let n=t.target;n!=e.dom;n=n.parentNode)if(!n||n.nodeType==11||n.pmViewDesc&&n.pmViewDesc.stopEvent(t))return!1;return!0}function Bo(e,t){!Ro(e,t)&&Ao[t.type]&&(e.editable||!(t.type in jo))&&Ao[t.type](e,t)}function Vo(e,t){let{input:n}=e;return n.lastKeyDispatched||e.composing?!1:(n.lastKeyDispatched=!0,typeof t==`string`&&(t=oi(t==`Backspace`?8:13,t)),e.someProp(`handleKeyDown`,n=>n(e,t)))}jo.keydown=(e,t)=>{let n=t;if(e.input.shiftKey=n.keyCode==16||n.shiftKey,e.input.lastKeyCode=n.keyCode,e.input.lastKeyCodeTime=Date.now(),e.input.lastKeyDispatched=!1,!(xi&&mi&&n.keyCode==13)){if(vi&&n.keyCode==13&&!n.ctrlKey&&!n.altKey&&!n.metaKey){let t=Date.now();e.input.lastIOSEnter=t,e.input.lastIOSEnterFallbackTimeout=setTimeout(()=>{e.input.lastIOSEnter==t&&(Vo(e,`Enter`),e.input.lastIOSEnter=0)},200)}else n.keyCode!=229&&e.domObserver.forceFlush(!0),Vo(e,n)||Ga(e,n)?n.preventDefault():Fo(e,`key`)}},jo.keyup=(e,t)=>{t.keyCode==16&&(e.input.shiftKey=!1)},jo.keypress=(e,t)=>{let n=t;if(!n.charCode||n.ctrlKey&&!n.altKey||yi&&n.metaKey)return;if(e.someProp(`handleKeyPress`,t=>t(e,n))){n.preventDefault();return}let r=e.state.selection;if(!(r instanceof q)||!r.$from.sameParent(r.$to)){let t=String.fromCharCode(n.charCode),i=()=>e.state.tr.insertText(t).scrollIntoView();!/[\r\n]/.test(t)&&!e.someProp(`handleTextInput`,n=>n(e,r.$from.pos,r.$to.pos,t,i))&&e.dispatch(i()),n.preventDefault()}};function Ho(e){return{left:e.clientX,top:e.clientY}}function Uo(e){if(e.touches.length!=1)return null;let t=e.touches[0];return{left:t.clientX,top:t.clientY}}function Wo(e,t,n,r,i){if(r==-1)return!1;let a=e.state.doc.resolve(r);for(let r=a.depth+1;r>0;r--)if(e.someProp(t,t=>r>a.depth?t(e,n,a.nodeAfter,a.before(r),i,!0):t(e,n,a.node(r),a.before(r),i,!1)))return!0;return!1}function Go(e,t,n){if(e.focused||e.focus(),e.state.selection.eq(t))return;let r=e.state.tr.setSelection(t);r.setMeta(`pointer`,!0),e.dispatch(r)}function Ko(e,t){if(t==-1)return!1;let n=e.state.doc.resolve(t),r=n.nodeAfter;return r&&r.isAtom&&J.isSelectable(r)?(Go(e,new J(n)),!0):!1}function qo(e,t){if(t==-1)return!1;let n=e.state.selection,r,i;n instanceof J&&(r=n.node);let a=e.state.doc.resolve(t);for(let e=a.depth+1;e>0;e--){let t=e>a.depth?a.nodeAfter:a.node(e);if(J.isSelectable(t)){i=r&&n.$from.depth>0&&e>=n.$from.depth&&a.before(n.$from.depth+1)==n.$from.pos?a.before(n.$from.depth):a.before(e);break}}return i!=null&&(Go(e,J.create(e.state.doc,i)),!0)}function Jo(e,t,n,r,i){return Wo(e,`handleClickOn`,t,n,r)||e.someProp(`handleClick`,n=>n(e,t,r))||(i?qo(e,n):Ko(e,n))}function Yo(e,t,n,r){return Wo(e,`handleDoubleClickOn`,t,n,r)||e.someProp(`handleDoubleClick`,n=>n(e,t,r))}function Xo(e,t,n,r){return Wo(e,`handleTripleClickOn`,t,n,r)||e.someProp(`handleTripleClick`,n=>n(e,t,r))}function Zo(e,t,n){if(t==-1)return e.inlineContent?q.create(e,0,e.content.size):null;let r=e.resolve(t);for(let t=r.depth+1;t>0;t--){let i=t>r.depth?r.nodeAfter:r.node(t),a=r.before(t);if(i.inlineContent)return q.create(e,a+1,a+1+i.content.size);if(n&&J.isSelectable(i))return J.create(e,a)}return null}let Qo=/[\w_\u00a1-\uffff]+/g;try{Qo=RegExp(`[\\p{L}\\p{N}_]+`,`gu`)}catch{}function $o(e,t){let n=e.resolve(t),r=n.node();if(!r.inlineContent)return null;let i=``,a=t,o=t;for(let e=n.indexAfter(),o=!1;e>0;e--){let s=r.child(e-1);if(!s.text)break;let c=a==t?t-n.posAtIndex(e-1):s.text.length,l=c;for(;l>0;l--)if(/\S/.test(s.text[l-1]))o=!0;else if(o)break;if(i=s.text.slice(l,c)+i,a-=c-l,l||a<t-50)break}for(let e=n.index(),a=!1;e<r.childCount;e++){let s=r.child(e);if(!s.text)break;let c=o==t?t-n.posAtIndex(e):0,l=c;for(;l<s.text.length;l++)if(/\S/.test(s.text[l]))a=!0;else if(a)break;if(i+=s.text.slice(c,l),o+=l-c,l<s.text.length||o>t+50)break}let s=a,c=o;if(Intl.Segmenter){for(let n of new Intl.Segmenter(void 0,{granularity:`word`}).segment(i))if(n.isWordLike){let r=n.index+a,i=r+n.segment.length;if(i<t)s=i;else if(r>t){c=r;break}else return q.create(e,r,i)}}else{Qo.lastIndex=0;for(let n;n=Qo.exec(i);){let r=n.index+a,i=r+n[0].length;if(i<t)s=i;else if(r>t){c=r;break}else return q.create(e,r,i)}}let l=i.slice(s-a,t-a),u=i.slice(t-a,c-a),d=/\S*$/.exec(l)[0].length,f=/^\S*/.exec(u)[0].length;if(d||f)return q.create(e,t-d,t+f);let p=/\s*$/.exec(l)[0].length,m=/^\s*/.exec(u)[0].length;return q.create(e,t-p,t+m)}let es=yi?`metaKey`:`ctrlKey`;function ts(e){return(typeof e.detail==`number`?e.detail:1)>=3?`tripleClick`:e.detail==2?`doubleClick`:`singleClick`}Ao.mousedown=(e,t)=>{let n=t,r=Date.now(),i=Ho(n);if(e.input.shiftKey=n.shiftKey,ps(e),e.input.lastTouch>r-300){let t=e.input.activeTouch;if(e.input.activeTouch=null,t&&t.start>r-400&&Math.max(Math.abs(t.left-i.left),Math.abs(t.top-i.top))<10){let t=e.posAtCoords(i);t!=null&&Jo(e,t.pos,t.inside,n,!1)&&n.preventDefault()}return}e.input.mouseDown&&e.input.mouseDown.done();let a=ts(n),o=e.posAtCoords(i);if(o){if(n.button==0&&e.editable){if(!e.hasFocus()){Pi(e.dom);let t=e.root.activeElement;t&&!t.contains(e.dom)&&t.blur()}(e.input.mouseDown=new ns(e,o,n,a)).mightDrag||n.preventDefault()}else Fo(e,`pointer`)}},Ao.click=(e,t)=>{if(!e.editable){let n=t,r=ts(n),i=e.posAtCoords(Ho(n));i&&(r==`singleClick`?Jo:r==`doubleClick`?Yo:Xo)(e,i.pos,i.inside,n,!1)&&n.preventDefault()}};var ns=class{constructor(e,t,n,r){this.view=e,this.startPos=t,this.event=n,this.type=r,this.didMove=!1,this.lastPos=-1,this.anchorRange=null,this.startDoc=e.state.doc,this.selectNode=!!n[es],this.extend=n.shiftKey,this.anchorDoc=this.startDoc;let i=rs(e);if(this.extend){let t=e.state.selection;this.anchorRange=t instanceof J?{from:t.from,to:t.to}:{from:t.anchor,to:t.anchor};let n=t instanceof J?e.nodeDOM(t.from).getBoundingClientRect():e.coordsAtPos(t.anchor);this.anchorOffset={x:(n.left+n.right)/2-i.x,y:(n.top+n.bottom)/2-i.y}}else this.anchorOffset={x:n.clientX-i.x,y:n.clientY-i.y};if(r==`singleClick`){let{selection:r}=e.state,i,a,o=!1;if(r instanceof J&&r.from<=t.pos&&r.to>=t.pos)a=r.from,i=r.node,o=!0;else if(t.inside>-1)i=e.state.doc.nodeAt(t.inside),a=t.inside;else{let n=e.state.doc.resolve(t.pos);i=n.parent,a=n.depth?n.before():-1}if(o||a>-1&&i.type.spec.draggable&&i.type.spec.selectable!==!1){let t=e.docView.descAt(a)?.nodeDOM;this.mightDrag={node:i,elt:t,pos:a,addAttr:!1},t&&!t.draggable&&(this.mightDrag.addAttr=!0,e.domObserver.stopped(()=>t.draggable=!0))}else this.mightDrag=as(e,n)}else this.mightDrag=!1;e.root.addEventListener(`mouseup`,this.up=this.up.bind(this)),e.root.addEventListener(`mousemove`,this.move=this.move.bind(this)),this.mightDrag||this.select(this.startPos)}done(){this.view.root.removeEventListener(`mouseup`,this.up),this.view.root.removeEventListener(`mousemove`,this.move),this.view.input.mouseDown==this&&(this.view.input.mouseDown=null),typeof this.mightDrag==`object`&&this.mightDrag.addAttr&&this.view.domObserver.stopped(()=>this.mightDrag.elt.removeAttribute(`draggable`))}maybeRunHandler(e,t){return!!(this.type==`singleClick`?Jo:this.type==`doubleClick`?Yo:Xo)(this.view,e.pos,e.inside,t,this.selectNode)}up(e){if(this.done(),!this.view.dom.contains(e.target))return;let t=this.startPos;if(this.view.state.doc!=this.startDoc&&(t=this.view.posAtCoords(Ho(e))),!t)return;let n=!1;this.didMove||(n=this.maybeRunHandler(t,e)),!n&&this.lastPos<0&&this.select(t),e.preventDefault()}move(e){if(e.buttons==0)this.done();else{if(!this.didMove&&(Math.abs(this.event.x-e.clientX)>8||Math.abs(this.event.y-e.clientY)>8)&&(this.didMove=!0,this.mightDrag=!1),!this.mightDrag){let t=this.view.posAtCoords(Ho(e));t&&this.select(t)}e.preventDefault()}}select(e){if(e.pos==this.lastPos)return;let t=this.lastPos<0;t||(this.didMove=!0),this.lastPos=e.pos;let{view:n}=this,{doc:r}=n.state,i=this.type==`singleClick`?is(n,r,e):this.type==`doubleClick`?$o(r,e.pos):Zo(r,e.inside,t);i&&(t&&!this.extend?this.anchorRange=i:(!t||this.extend)&&(r.eq(this.anchorDoc)||this.restoreAnchor(),this.anchorRange&&this.anchorRange.from<i.from?i=Do(n,r.resolve(this.anchorRange.from),r.resolve(i.to)):this.anchorRange&&this.anchorRange.to>i.to&&(i=Do(n,r.resolve(this.anchorRange.to),r.resolve(i.from)))),(t||!i.eq(n.state.selection))&&(n.input.mouseSelecting=e,n.dispatch(n.state.tr.setSelection(i).setMeta(`pointer`,!0).scrollIntoView()),n.input.mouseSelecting=null))}restoreAnchor(){let e=this.anchorRange;if(!e)return;let t=this.anchorDoc,n=this.view.state.doc,r=t.content.findDiffStart(n.content),i;if(!(r!=null&&r>=e.to)){if((i=t.content.findDiffEnd(n.content))&&i.a<=e.from){let r=n.content.size-t.content.size;this.anchorRange={from:e.from+r,to:e.to+r}}else{let e=rs(this.view),t=this.view.posAtCoords({left:this.anchorOffset.x+e.x,top:this.anchorOffset.y+e.y});this.anchorRange=t?this.type==`singleClick`?is(this.view,n,t):this.type==`doubleClick`?$o(n,t.pos):Zo(n,t.inside,!1):null}}this.anchorDoc=n}};function rs(e){let t=e.dom.getBoundingClientRect();return{x:t.left-e.dom.scrollLeft,y:t.top-e.dom.scrollTop}}function is(e,t,n){if(n.inside>-1){let e=t.nodeAt(n.inside);if(e.isAtom&&J.isSelectable(e))return J.create(t,n.inside)}let r=t.resolve(n.pos);return Do(e,r,r,n.affinity)}function as(e,t){let{selection:n}=e.state;if(n.empty)return!1;let r=e.domSelection();if(!r||r.rangeCount==0)return!0;let i=r.getRangeAt(0).getClientRects();for(let e=0;e<i.length;e++){let n=i[e];if(n.left<=t.clientX&&n.right>=t.clientX&&n.top<=t.clientY&&n.bottom>=t.clientY)return!0}return!1}Ao.touchstart=(e,t)=>{e.input.lastTouch=Date.now(),ps(e),Fo(e,`pointer`);let n=Uo(t);n&&(e.input.activeTouch=Object.assign({start:Date.now()},n))},Ao.touchmove=e=>{e.input.lastTouch=Date.now(),Fo(e,`pointer`)},Ao.touchend=e=>{e.input.lastTouch=Date.now()},Ao.touchcancel=e=>{e.input.lastTouch=Date.now(),e.input.activeTouch=null},Ao.contextmenu=e=>ps(e);let ss=xi?5e3:-1;jo.compositionstart=jo.compositionupdate=e=>{if(!e.composing){e.domObserver.flush();let{state:t}=e,n=t.selection.$to;if(t.selection instanceof q&&t.selection.empty&&(t.storedMarks||!n.textOffset&&n.parentOffset&&n.nodeBefore.marks.some(e=>e.type.spec.inclusive===!1)||mi&&bi&&cs(e)))e.markCursor=e.state.storedMarks||n.marks(),ps(e,!0),e.markCursor=null;else if(ps(e,!t.selection.empty),fi&&e.domSel.active&&t.selection.empty&&n.parentOffset&&!n.textOffset&&n.nodeBefore.marks.length)for(let{focusNode:t,focusOffset:n}=e.domSel.range;t&&Y(t)&&n!=0;){let r=n<0?t.lastChild:t.childNodes[n-1];if(!r)break;if(Qr(r)){let t=e.domSelection();t&&t.collapse(r,r.nodeValue.length);break}t=r,n=-1}e.input.composing=!0}us(e,ss)};function cs(e){let{focusNode:t,focusOffset:n}=e.domSel.range;if(!t||!Y(t)||n>=t.childNodes.length)return!1;let r=t.childNodes[n];return Y(r)&&r.contentEditable==`false`}jo.compositionend=(e,t)=>{e.composing&&ls(e)};function ls(e,t=!1){e.input.composing=!1,e.input.compositionEndedAt=Date.now(),e.input.compositionPendingChanges=e.domObserver.pendingRecords().length?e.input.compositionID:0,e.input.compositionNode=null,e.input.badSafariComposition?e.domObserver.forceFlush():e.input.compositionPendingChanges&&Promise.resolve().then(()=>e.domObserver.flush()),e.input.compositionID++,t?ps(e):us(e,20)}function us(e,t){clearTimeout(e.input.composingTimeout),t>-1&&(e.input.composingTimeout=setTimeout(()=>ps(e),t))}function ds(e){e.composing&&(e.input.composing=!1,e.input.compositionEndedAt=Date.now());for(let t;t=e.input.compositionNodes.pop();)t.markParentDamage()}function fs(e){let t=e.domSel.range;if(!e.domSel.active||!t.focusNode)return null;let n=ei(t.focusNode,t.focusOffset),r=ti(t.focusNode,t.focusOffset);if(n&&r&&n!=r){let t=r.pmViewDesc,i=e.domObserver.lastChangedTextNode;if(n==i||r==i)return i;if(!t||!t.isText(r.nodeValue))return r;if(e.input.compositionNode==r){let e=n.pmViewDesc;if(e&&e.isText(n.nodeValue))return r}}return n||r}function ps(e,t=!1){if(!(xi&&e.domObserver.flushingSoon>=0)&&(e.domObserver.forceFlush(),ds(e),t||e.docView&&e.docView.damage)){let n=mo(e,e.domSel.readRange()),r=e.state.selection;n&&!n.eq(r)?e.dispatch(e.state.tr.setSelection(n)):(e.markCursor||t)&&!r.$from.node(r.$from.sharedDepth(r.to)).inlineContent?e.dispatch(e.state.tr.deleteSelection()):e.updateState(e.state)}}function ms(e,t){if(!e.dom.parentNode)return;let n=e.dom.parentNode.appendChild(document.createElement(`div`));n.appendChild(t),n.style.cssText=`position: fixed; left: -10000px; top: 10px`;let r=getSelection(),i=document.createRange();i.selectNodeContents(t),e.dom.blur(),r.removeAllRanges(),r.addRange(i),setTimeout(()=>{n.parentNode&&n.parentNode.removeChild(n),e.focus()},50)}let hs=vi&&Ci<604;Ao.copy=jo.cut=(e,t)=>{let n=t,r=e.state.selection,i=n.type==`cut`;if(r.empty)return;let a=hs?null:n.clipboardData,{dom:o,text:s}=Ka(e,r.content());a?(n.preventDefault(),a.clearData(),a.setData(`text/html`,o.innerHTML),a.setData(`text/plain`,s)):ms(e,o),i&&e.dispatch(e.state.tr.deleteSelection().scrollIntoView().setMeta(`uiEvent`,`cut`))};function gs(e){return e.openStart==0&&e.openEnd==0&&e.content.childCount==1?e.content.firstChild:null}function _s(e,t){if(!e.dom.parentNode)return;let n=e.input.shiftKey||e.state.selection.$from.parent.type.spec.code,r=e.dom.parentNode.appendChild(document.createElement(n?`textarea`:`div`));n||(r.contentEditable=`true`),r.style.cssText=`position: fixed; left: -10000px; top: 10px`,r.focus();let i=e.input.shiftKey&&e.input.lastKeyCode!=45;setTimeout(()=>{e.focus(),r.parentNode&&r.parentNode.removeChild(r),n?vs(e,r.value,null,i,t):vs(e,r.textContent,r.innerHTML,i,t)},50)}function vs(e,t,n,r,i){let a=qa(e,t,n,r,e.state.selection.$from);if(e.someProp(`handlePaste`,t=>t(e,i,a||W.empty,r)))return!0;if(!a)return!1;let o=gs(a),s=o?e.state.tr.replaceSelectionWith(o,r):e.state.tr.replaceSelection(a);return e.dispatch(s.scrollIntoView().setMeta(`paste`,!0).setMeta(`uiEvent`,`paste`)),!0}function ys(e){let t=e.getData(`text/plain`)||e.getData(`Text`);if(t)return t;let n=e.getData(`text/uri-list`);return n?n.replace(/\r?\n/g,` `):``}jo.paste=(e,t)=>{let n=t;if(e.composing&&!xi)return;let r=hs?null:n.clipboardData,i=e.input.shiftKey&&e.input.lastKeyCode!=45;r&&vs(e,ys(r),r.getData(`text/html`),i,n)?n.preventDefault():_s(e,n)};var bs=class{constructor(e,t,n){this.slice=e,this.move=t,this.node=n}};let xs=yi?`altKey`:`ctrlKey`;function Ss(e,t){let n;return e.someProp(`dragCopies`,e=>{n||=e(t)}),n==null?!t[xs]:!n}Ao.dragstart=(e,t)=>{let n=t,r=e.input.mouseDown;if(r&&r.done(),!n.dataTransfer)return;let i=e.state.selection,a=i.empty?null:e.posAtCoords(Ho(n)),o;if(!(a&&a.pos>=i.from&&a.pos<=(i instanceof J?i.to-1:i.to))){if(r&&typeof r.mightDrag==`object`)o=J.create(e.state.doc,r.mightDrag.pos);else if(n.target&&Y(n.target)){let t=e.docView.nearestDesc(n.target,!0);t&&t.node.type.spec.draggable&&t!=e.docView&&(o=J.create(e.state.doc,t.posBefore))}}let{dom:s,text:c,slice:l}=Ka(e,(o||e.state.selection).content());(!n.dataTransfer.files.length||!mi||hi>120)&&n.dataTransfer.clearData(),n.dataTransfer.setData(hs?`Text`:`text/html`,s.innerHTML),n.dataTransfer.effectAllowed=`copyMove`,hs||n.dataTransfer.setData(`text/plain`,c),e.dragging=new bs(l,Ss(e,n),o)},Ao.dragend=e=>{let t=e.dragging;window.setTimeout(()=>{e.dragging==t&&(e.dragging=null)},50)},jo.dragover=jo.dragenter=(e,t)=>t.preventDefault(),jo.drop=(e,t)=>{try{Cs(e,t,e.dragging)}finally{e.dragging=null}};function Cs(e,t,n){if(!t.dataTransfer)return;let r=e.posAtCoords(Ho(t));if(!r)return;let i=e.state.doc.resolve(r.pos),a=n&&n.slice;a?e.someProp(`transformPasted`,t=>{a=t(a,e,!1)}):a=qa(e,ys(t.dataTransfer),hs?null:t.dataTransfer.getData(`text/html`),!1,i);let o=!!(n&&Ss(e,t));if(e.someProp(`handleDrop`,n=>n(e,t,a||W.empty,o))){t.preventDefault();return}if(!a)return;t.preventDefault();let s=a?tr(e.state.doc,i.pos,a):i.pos;s??=i.pos;let c=e.state.tr;if(o){let{node:e}=n;e?e.replace(c):c.deleteSelection()}let l=c.mapping.map(s),u=a.openStart==0&&a.openEnd==0&&a.content.childCount==1,d=c.doc;if(u?c.replaceRangeWith(l,l,a.content.firstChild):c.replaceRange(l,l,a),c.doc.eq(d))return;let f=c.doc.resolve(l);if(u&&J.isSelectable(a.content.firstChild)&&f.nodeAfter&&f.nodeAfter.sameMarkup(a.content.firstChild))c.setSelection(new J(f));else{let t=c.mapping.map(s);c.mapping.maps[c.mapping.maps.length-1].forEach((e,n,r,i)=>t=i),c.setSelection(Do(e,f,c.doc.resolve(t)))}e.focus(),e.dispatch(c.setMeta(`uiEvent`,`drop`))}Ao.focus=e=>{if(e.input.lastFocus=Date.now(),!e.focused&&(e.domObserver.stopped(()=>e.dom.classList.add(`ProseMirror-focused`)),e.focused=!0,e.domSel.read(),!e.domSel.synced)){let t=e.domSel.range;setTimeout(()=>{let n=e.domSel.readRange();n&&t.eq(n)&&e.domSel.sync()},20)}},Ao.blur=(e,t)=>{let n=t;e.focused&&=(e.domObserver.stopped(()=>e.dom.classList.remove(`ProseMirror-focused`)),n.relatedTarget&&e.dom.contains(n.relatedTarget)&&e.domSel.deactivate(),!1)},Ao.beforeinput=(e,t)=>{if(xi&&t.inputType==`deleteContentBackward`){e.domObserver.flushSoon();let{domChangeCount:t}=e.input;setTimeout(()=>{if(e.input.domChangeCount!=t||e.domObserver.pendingRecords().length||(e.dom.blur(),e.focus(),Vo(e,`Backspace`)))return;let{$cursor:n}=e.state.selection;n&&n.pos>0&&e.dispatch(e.state.tr.delete(n.pos-1,n.pos).scrollIntoView())},50)}};for(let e in jo)Ao[e]=jo[e];function ws(e,t){if(e==t)return!0;for(let n in e)if(e[n]!==t[n])return!1;for(let n in t)if(!(n in e))return!1;return!0}var Ts=class{constructor(e){this.frag=e,this.index=0,this.off=0}nodeAt(e){for(;this.off<=e&&this.index<this.frag.childCount;){let t=this.frag.child(this.index);if(this.off==e)return t;this.off+=t.nodeSize,this.index++}return null}},Es=class e{constructor(e,t){this.toDOM=e,this.spec=t||js,this.side=this.spec.side||0}map(e,t,n,r){let{pos:i,deleted:a}=e.mapResult(t.from+r,this.side<0?-1:1);return a?null:new ks(i-n,i-n,this)}valid(){return!0}eq(t){return this==t||t instanceof e&&(this.spec.key&&this.spec.key==t.spec.key||this.toDOM==t.toDOM&&ws(this.spec,t.spec))}destroy(e){this.spec.destroy&&this.spec.destroy(e)}},Ds=class e{constructor(e,t){this.attrs=e,this.spec=t||js}map(e,t,n,r){let i=e.map(t.from+r,this.spec.inclusiveStart?-1:1)-n,a=e.map(t.to+r,this.spec.inclusiveEnd?1:-1)-n;return i>=a?null:new ks(i,a,this)}valid(e,t){return t.from<t.to}eq(t){return this==t||t instanceof e&&ws(this.attrs,t.attrs)&&ws(this.spec,t.spec)}static is(t){return t.type instanceof e}destroy(){}},Os=class e{constructor(e,t){this.attrs=e,this.spec=t||js}map(e,t,n,r){let i=e.mapResult(t.from+r,1);if(i.deleted)return null;let a=e.mapResult(t.to+r,-1);return a.deleted||a.pos<=i.pos?null:new ks(i.pos-n,a.pos-n,this)}valid(e,t,n){let r=n.nodeAt(t.from);return!!r&&!r.isText&&t.from+r.nodeSize==t.to}eq(t){return this==t||t instanceof e&&ws(this.attrs,t.attrs)&&ws(this.spec,t.spec)}destroy(){}},ks=class e{constructor(e,t,n){this.from=e,this.to=t,this.type=n}copy(t,n){return new e(t,n,this.type)}eq(e,t=0){return this.type.eq(e.type)&&this.from+t==e.from&&this.to+t==e.to}map(e,t,n){return this.type.map(e,this,t,n)}static widget(t,n,r){return new e(t,t,new Es(n,r))}static inline(t,n,r,i){return new e(t,n,new Ds(r,i))}static node(t,n,r,i){return new e(t,n,new Os(r,i))}get spec(){return this.type.spec}get inline(){return this.type instanceof Ds}get widget(){return this.type instanceof Es}};let As=[],js={};var Ms=class e{constructor(e,t){this.local=e.length?e:As,this.children=t.length?t:As}static create(e,t){return t.length?Bs(t,e,0,js):Ns}find(e,t,n){let r=[];return this.findInner(e??0,t??1e9,r,0,n),r}findInner(e,t,n,r,i){for(let a=0;a<this.local.length;a++){let o=this.local[a];if(o.from>t)break;o.to>=e&&(!i||i(o.spec))&&n.push(o.copy(o.from+r,o.to+r))}for(let a=0;a<this.children.length&&!(this.children[a]>=t);a+=3)if(this.children[a+1]>e){let o=this.children[a]+1;this.children[a+2].findInner(e-o,t-o,n,r+o,i)}}map(e,t,n){if(this==Ns||e.maps.length==0)return this;let r=hn.empty;for(let t=e.from;t<e.to;t++)r=r.compose(e.maps[t]);return this.mapInner(t,0,0,{mapping:e,composed:r,onRemove:n?.onRemove??(()=>{})})}mapInner(t,n,r,i){let a;if(this.local.length){let e=new Ts(t.content);for(let o=0;o<this.local.length;o++){let s=this.local[o].map(i.mapping,n,r);s&&s.type.valid(t,s,e)?(a||=[]).push(s):i.onRemove&&i.onRemove(this.local[o].spec)}}return this.children.length?Fs(this.children,a||[],t,n,r,i):a?new e(a.sort(Vs),As):Ns}add(t,n){return n.length?this==Ns?e.create(t,n):this.addInner(t,n,0):this}addInner(t,n,r){let i,a=0;t.forEach((e,t)=>{let o=t+r,s;if(s=Rs(n,e,o)){for(i||=this.children.slice();a<i.length&&i[a]<t;)a+=3;i[a]==t?i[a+2]=i[a+2].addInner(e,s,o+1):i.splice(a,0,t,t+e.nodeSize,Bs(s,e,o+1,js)),a+=3}});let o=Is(a?zs(n):n,-r).sort(Vs);if(o.length){let e=new Ts(t.content);for(let n=0;n<o.length;n++)o[n].type.valid(t,o[n],e)||o.splice(n--,1)}return new e(o.length?this.local.concat(o).sort(Vs):this.local,i||this.children)}remove(e){return e.length==0||this==Ns?this:this.removeInner(e,0)}removeInner(t,n){let r=this.children,i=this.local;for(let e=0;e<r.length;e+=3){let i,a=r[e]+n,o=r[e+1]+n;for(let e=0,n;e<t.length;e++)(n=t[e])&&n.from>a&&n.to<o&&(t[e]=null,(i||=[]).push(n));if(!i)continue;r==this.children&&(r=this.children.slice());let s=r[e+2].removeInner(i,a+1);s==Ns?(r.splice(e,3),e-=3):r[e+2]=s}if(i.length){for(let e=0,r;e<t.length;e++)if(r=t[e])for(let e=0;e<i.length;e++)i[e].eq(r,n)&&(i==this.local&&(i=this.local.slice()),i.splice(e--,1))}return r==this.children&&i==this.local?this:i.length||r.length?new e(i,r):Ns}forChild(t,n){if(this==Ns)return this;if(n.isLeaf)return e.empty;let r,i,a=0,o=this.children.length/3;for(;a<o;){let e=a+o>>>1,n=e*3,i=this.children[n];if(i<t)a=e+1;else if(i>t)o=e;else{r=this.children[n+2];break}}let s=t+1,c=s+n.content.size;for(let e=0;e<this.local.length;e++){let t=this.local[e];if(t.from<c&&t.to>s&&t.type instanceof Ds){let e=Math.max(s,t.from)-s,n=Math.min(c,t.to)-s;e<n&&(i||=[]).push(t.copy(e,n))}}if(i){let t=new e(i.sort(Vs),As);return r?new Ps([t,r]):t}return r||Ns}eq(t){if(this==t)return!0;if(!(t instanceof e)||this.local.length!=t.local.length||this.children.length!=t.children.length)return!1;for(let e=0;e<this.local.length;e++)if(!this.local[e].eq(t.local[e]))return!1;for(let e=0;e<this.children.length;e+=3)if(this.children[e]!=t.children[e]||this.children[e+1]!=t.children[e+1]||!this.children[e+2].eq(t.children[e+2]))return!1;return!0}locals(e){return Hs(this.localsInner(e))}localsInner(e){if(this==Ns)return As;if(e.inlineContent||!this.local.some(Ds.is))return this.local;let t=[];for(let e=0;e<this.local.length;e++)this.local[e].type instanceof Ds||t.push(this.local[e]);return t}forEachSet(e){e(this)}};Ms.empty=new Ms([],[]),Ms.removeOverlap=Hs;let Ns=Ms.empty;var Ps=class e{constructor(e){this.members=e}map(t,n){let r=this.members.map(e=>e.map(t,n,js));return e.from(r)}forChild(t,n){if(n.isLeaf)return Ms.empty;let r=[];for(let i=0;i<this.members.length;i++){let a=this.members[i].forChild(t,n);a!=Ns&&(a instanceof e?r=r.concat(a.members):r.push(a))}return e.from(r)}eq(t){if(!(t instanceof e)||t.members.length!=this.members.length)return!1;for(let e=0;e<this.members.length;e++)if(!this.members[e].eq(t.members[e]))return!1;return!0}locals(e){let t,n=!0;for(let r=0;r<this.members.length;r++){let i=this.members[r].localsInner(e);if(i.length){if(!t)t=i;else{n&&=(t=t.slice(),!1);for(let e=0;e<i.length;e++)t.push(i[e])}}}return t?Hs(n?t:t.sort(Vs)):As}static from(t){switch(t.length){case 0:return Ns;case 1:return t[0];default:return new e(t.every(e=>e instanceof Ms)?t:t.reduce((e,t)=>e.concat(t instanceof Ms?t:t.members),[]))}}forEachSet(e){for(let t=0;t<this.members.length;t++)this.members[t].forEachSet(e)}};function Fs(e,t,n,r,i,a){let o=e.slice(),s=a.composed.ranges;for(let e=0;e<o.length;e+=3){let t=o[e],n=o[e+1],r=t+i,a=n+i;for(let e=0;e<s.length;){let o=s[e++],c=s[e++],l=s[e++],u=o+c;if(o>a)break;u>=r?n=Math.min(n,o<=r?-2:-1):o>=i&&l!=c&&(t+=l-c,n>-1&&(n+=l-c))}o[e]=t,o[e+1]=n}let c=!1;for(let t=0;t<o.length;t+=3)if(o[t+1]<0){if(o[t+1]==-2){c=!0,o[t+1]=-1;continue}let s=a.mapping.map(e[t]+i),l=s-r;if(l<0||l>=n.content.size){c=!0;continue}let u=a.mapping.map(e[t+1]+i,-1)-r,{index:d,offset:f}=n.content.findIndex(l),p=n.maybeChild(d);if(p&&f==l&&f+p.nodeSize==u){let n=o[t+2].mapInner(p,s+1,e[t]+i+1,a);n==Ns?(o[t+1]=-2,c=!0):(o[t]=l,o[t+1]=u,o[t+2]=n)}else c=!0}if(c){let s=Bs(Ls(o,e,t,r,i,a),n,0,a);t=s.local;for(let e=0;e<o.length;e+=3)o[e+1]<0&&(o.splice(e,3),e-=3);for(let e=0,t=0;e<s.children.length;e+=3){let n=s.children[e];for(;t<o.length&&o[t]<n;)t+=3;o.splice(t,0,s.children[e],s.children[e+1],s.children[e+2])}}return new Ms(t.sort(Vs),o)}function Is(e,t){if(!t||!e.length)return e;let n=[];for(let r=0;r<e.length;r++){let i=e[r];n.push(new ks(i.from+t,i.to+t,i.type))}return n}function Ls(e,t,n,r,i,a){function o(e,t){for(let i=0;i<e.local.length;i++){let o=e.local[i].map(a.mapping,r,t);o?n.push(o):a.onRemove&&a.onRemove(e.local[i].spec)}for(let n=0;n<e.children.length;n+=3)o(e.children[n+2],e.children[n]+t+1)}for(let n=0;n<e.length;n+=3)e[n+1]==-1&&o(e[n+2],t[n]+i+1);return n}function Rs(e,t,n){if(t.isLeaf)return null;let r=n+t.nodeSize,i=null;for(let t=0,a;t<e.length;t++)(a=e[t])&&a.from>n&&a.to<r&&((i||=[]).push(a),e[t]=null);return i}function zs(e){let t=[];for(let n=0;n<e.length;n++)e[n]!=null&&t.push(e[n]);return t}function Bs(e,t,n,r){let i=[],a=!1;t.forEach((t,o)=>{let s=Rs(e,t,o+n);if(s){a=!0;let e=Bs(s,t,n+o+1,r);e!=Ns&&i.push(o,o+t.nodeSize,e)}});let o=Is(a?zs(e):e,-n).sort(Vs);if(o.length){let e=new Ts(t.content);for(let n=0;n<o.length;n++)o[n].type.valid(t,o[n],e)||(r.onRemove&&r.onRemove(o[n].spec),o.splice(n--,1))}return o.length||i.length?new Ms(o,i):Ns}function Vs(e,t){return e.from-t.from||e.to-t.to}function Hs(e){let t=e;for(let n=0;n<t.length-1;n++){let r=t[n];if(r.from!=r.to)for(let i=n+1;i<t.length;i++){let a=t[i];if(a.from==r.from)a.to!=r.to&&(t==e&&(t=e.slice()),t[i]=a.copy(a.from,r.to),Us(t,i+1,a.copy(r.to,a.to)));else{a.from<r.to&&(t==e&&(t=e.slice()),t[n]=r.copy(r.from,a.from),Us(t,i,r.copy(a.from,r.to)));break}}}return t}function Us(e,t,n){for(;t<e.length&&Vs(n,e[t])>0;)t++;e.splice(t,0,n)}function Ws(e){let t=[];return e.someProp(`decorations`,n=>{let r=n(e.state);r&&r!=Ns&&t.push(r)}),e.cursorWrapper&&t.push(Ms.create(e.state.doc,[e.cursorWrapper.deco])),Ps.from(t)}function Gs(e,t,n,r){let{node:i,fromOffset:a,toOffset:o,from:s,to:c}=e.docView.parseRange(t,n),l=e.domSel.range,u,d=l.anchorNode;if(d&&$r(e.dom,d)&&(u=[{node:d,offset:l.anchorOffset}],ii(l)||u.push({node:l.focusNode,offset:l.focusOffset})),mi&&e.input.lastKeyCode===8)for(let e=o;e>a;e--){let t=i.childNodes[e-1],n=t.pmViewDesc;if(t.nodeName==`BR`&&!n){o=e;break}if(!n||n.size)break}let f=e.state.doc,p=e.someProp(`domParser`)||Wt.fromSchema(e.state.schema),m=f.resolve(s),h=null,g=p.parse(i,{topNode:m.parent,topMatch:m.parent.contentMatchAt(m.index()),topOpen:!0,from:a,to:o,preserveWhitespace:m.parent.type.whitespace!=`pre`||`full`,findPositions:u,ruleFromNode:Ks(r),context:m});if(u&&u[0].pos!=null){let e=u[0].pos,t=u[1]&&u[1].pos;t??=e,h={anchor:e+s,head:t+s}}return{doc:g,sel:h,from:s,to:c}}let Ks=e=>t=>{let n=t.pmViewDesc;if(n)return n.parseRule(e);if(t.nodeName==`BR`&&t.parentNode){if(gi&&/^(ul|ol)$/i.test(t.parentNode.nodeName)){let e=document.createElement(`div`);return e.appendChild(document.createElement(`li`)),{skip:e}}if(t.parentNode.lastChild==t||gi&&/^(tr|table)$/i.test(t.parentNode.nodeName))return{ignore:!0}}else if(t.nodeName==`IMG`&&t.getAttribute(`mark-placeholder`))return{ignore:!0};return null},qs=/^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;function Js(e,t,n,r,i,a){let o=e.input.compositionPendingChanges||(e.composing?e.input.compositionID:0);if(e.input.compositionPendingChanges=0,t<0){let t=e.input.lastSelectionTime>Date.now()-50?e.input.lastSelectionOrigin:null,n=mo(e,e.domSel.range,t);if(n&&!e.state.selection.eq(n)&&e.domSel.active){if(mi&&xi&&e.input.lastKeyCode===13&&Date.now()-100<e.input.lastKeyCodeTime&&Vo(e,`Enter`))return;let r=e.state.tr.setSelection(n);t==`pointer`?r.setMeta(`pointer`,!0):t==`key`&&r.scrollIntoView(),o&&r.setMeta(`composition`,o),e.dispatch(r)}return}let s=e.state.doc.resolve(t),c=s.sharedDepth(n);t=s.before(c+1),n=e.state.doc.resolve(n).after(c+1);let l=e.state.selection,u=Gs(e,t,n,a),d=e.state.doc,f=d.slice(u.from,u.to),p,m;e.input.lastKeyCode===8&&Date.now()-100<e.input.lastKeyCodeTime?(p=e.state.selection.to,m=`end`):(p=e.state.selection.from,m=`start`),e.input.lastKeyCode=null;let h=ec(f.content,u.doc.content,u.from,p,m);if(h&&e.input.domChangeCount++,(vi&&e.input.lastIOSEnter>Date.now()-225||xi)&&a.some(e=>Y(e)&&!qs.test(e.nodeName))&&(!h||h.endA>=h.endB)&&Vo(e,`Enter`)){e.input.lastIOSEnter=0;return}if(!h){if(i&&l instanceof q&&!l.empty&&l.$head.sameParent(l.$anchor)&&!e.composing&&!(u.sel&&u.sel.anchor!=u.sel.head))h={start:l.from,endA:l.to,endB:l.to};else{if(u.sel){let t=Ys(e,e.state.doc,u.sel);if(t&&!t.eq(e.state.selection)){let n=e.state.tr.setSelection(t);o&&n.setMeta(`composition`,o),e.dispatch(n)}}return}}e.state.selection.from<e.state.selection.to&&h.start==h.endB&&e.state.selection instanceof q&&(h.start>e.state.selection.from&&h.start<=e.state.selection.from+2&&e.state.selection.from>=u.from?h.start=e.state.selection.from:h.endA<e.state.selection.to&&h.endA>=e.state.selection.to-2&&e.state.selection.to<=u.to&&(h.endB+=e.state.selection.to-h.endA,h.endA=e.state.selection.to));let g=u.doc.resolveNoCache(h.start-u.from),_=u.doc.resolveNoCache(h.endB-u.from),v=d.resolve(h.start),y=g.sameParent(_)&&g.parent.inlineContent&&v.end()>=h.endA;if((vi&&e.input.lastIOSEnter>Date.now()-225&&(!y||a.some(e=>e.nodeName==`DIV`||e.nodeName==`P`))||!y&&Qs(u.doc,g.pos,_.pos))&&Vo(e,`Enter`)){e.input.lastIOSEnter=0;return}if(e.state.selection.anchor>h.start&&(y?h.endA>h.start&&h.endB==h.start:Zs(d,h.start,h.endA,g,_))&&Vo(e,`Backspace`)){xi&&mi&&e.domSel.suppressChanges();return}mi&&h.endB==h.start&&(e.input.lastChromeDelete=Date.now()),xi&&!y&&g.start()!=_.start()&&_.parentOffset==0&&g.depth==_.depth&&u.sel&&u.sel.anchor==u.sel.head&&u.sel.head==h.endA&&(h.endB-=2,_=u.doc.resolveNoCache(h.endB-u.from),setTimeout(()=>Vo(e,`Enter`),20));let b=h.start,x=h.endA,S=t=>{let n=t||e.state.tr.replace(b,x,u.doc.slice(h.start-u.from,h.endB-u.from));if(u.sel){let t=Ys(e,n.doc,u.sel);t&&!(mi&&e.composing&&t.empty&&(h.start!=h.endB||e.input.lastChromeDelete<Date.now()-100)&&(t.head==b||t.head==n.mapping.map(x)-1))&&n.setSelection(t)}return o&&n.setMeta(`composition`,o),n.scrollIntoView()},C;if(y){if(g.pos==_.pos){let t=S(e.state.tr.delete(b,x)),n=d.resolve(h.start).marksAcross(d.resolve(h.endA));n&&t.ensureMarks(n),e.dispatch(t)}else if(h.endA==h.endB&&(C=Xs(g.parent.content.cut(g.parentOffset,_.parentOffset),v.parent.content.cut(v.parentOffset,h.endA-v.start())))){let t=S(e.state.tr);C.type==`add`?t.addMark(b,x,C.mark):t.removeMark(b,x,C.mark),e.dispatch(t)}else if(g.parent.child(g.index()).isText&&g.index()==_.index()-+!_.textOffset){let t=g.parent.textBetween(g.parentOffset,_.parentOffset),n=()=>S(e.state.tr.insertText(t,b,x));e.someProp(`handleTextInput`,r=>r(e,b,x,t,n))||e.dispatch(n())}else e.dispatch(S())}else e.dispatch(S())}function Ys(e,t,n){return Math.max(n.anchor,n.head)>t.content.size?null:Do(e,t.resolve(n.anchor),t.resolve(n.head))}function Xs(e,t){let n=e.firstChild.marks,r=t.firstChild.marks,i=n,a=r,o,s,c;for(let e=0;e<r.length;e++)i=r[e].removeFromSet(i);for(let e=0;e<n.length;e++)a=n[e].removeFromSet(a);if(i.length==1&&a.length==0)s=i[0],o=`add`,c=e=>e.mark(s.addToSet(e.marks));else if(i.length==0&&a.length==1)s=a[0],o=`remove`,c=e=>e.mark(s.removeFromSet(e.marks));else return null;let l=[];for(let e=0;e<t.childCount;e++)l.push(c(t.child(e)));if(H.from(l).eq(e))return{mark:s,type:o}}function Zs(e,t,n,r,i){if(n-t<=i.pos-r.pos||$s(r,!0,!1)<i.pos)return!1;let a=e.resolve(t);if(!r.parent.inlineContent){let e=a.nodeAfter;return e!=null&&n==t+e.nodeSize}if(a.parentOffset<a.parent.content.size||!a.parent.isTextblock)return!1;let o=e.resolve($s(a,!0,!0));return!o.parent.isTextblock||o.pos>n||$s(o,!0,!1)<n?!1:r.parent.content.cut(r.parentOffset).eq(o.parent.content)}function Qs(e,t,n){let r=0,i=0;return e.nodesBetween(t,n,(e,a)=>{e.isTextblock&&a>=t&&a<n?r++:(e.isText?/\S/.test(e.text.slice(Math.max(0,t-a),Math.min(e.nodeSize,n-a))):e.isLeaf)&&i++}),i==0&&r==1}function $s(e,t,n){let r=e.depth,i=t?e.end():e.pos;for(;r>0&&(t||e.indexAfter(r)==e.node(r).childCount);)r--,i++,t=!1;if(n){let t=e.node(r).maybeChild(e.indexAfter(r));for(;t&&!t.isLeaf;)t=t.firstChild,i++}return i}function ec(e,t,n,r,i){let a=e.findDiffStart(t,n),o=n+e.size,s=n+t.size;if(a==null)return null;let{a:c,b:l}=e.findDiffEnd(t,o,s);if(i==`end`){let e=Math.max(0,a-Math.min(c,l));r-=c+e-a}if(c<a&&o<s){let e=r<=a&&r>=c?a-r:0;a-=e,l=a+(l-c),c=a}else if(l<a){let e=r<=a&&r>=l?a-r:0;a-=e,c=a+(c-l),l=a}return{start:a,endA:c,endB:l}}let tc={childList:!0,characterData:!0,characterDataOldValue:!0,attributes:!0,attributeOldValue:!0,subtree:!0};var nc=class{constructor(e){this.view=e,this.queue=[],this.flushingSoon=-1,this.suppressingSelectionUpdates=!1,this.lastChangedTextNode=null,this.started=!1,this.observer=new window.MutationObserver(t=>{for(let e=0;e<t.length;e++)this.queue.push(t[e]);gi&&e.composing&&t.some(e=>e.type==`childList`&&e.target.nodeName==`TR`)?(e.input.badSafariComposition=!0,this.flushSoon()):this.flush()})}flushSoon(){this.flushingSoon<0&&(this.flushingSoon=window.setTimeout(()=>{this.flushingSoon=-1,this.flush()},20))}forceFlush(e=!1){this.flushingSoon>-1?(window.clearTimeout(this.flushingSoon),this.flushingSoon=-1,this.flush(!0)):e&&this.flush(!0)}start(){this.observer.takeRecords(),this.observer.observe(this.view.dom,tc),this.started=!0}stop(){let e=this.observer.takeRecords();if(e.length){for(let t=0;t<e.length;t++)this.queue.push(e[t]);window.setTimeout(()=>this.flush(),20)}this.observer.disconnect(),this.started=!1}stopped(e){if(!this.started)return e();this.stop();try{return e()}finally{this.start()}}ignoreSelectionChange(e){if(!e.focusNode)return!0;let t=new Set,n;for(let n=e.focusNode;n;n=Wr(n))t.add(n);for(let r=e.anchorNode;r;r=Wr(r))if(t.has(r)){n=r;break}let r=n&&this.view.docView.nearestDesc(n);if(r&&r.ignoreMutation({type:`selection`,target:Qr(n)?n.parentNode:n}))return this.view.domSel.ignore(e),!0}pendingRecords(){for(let e of this.observer.takeRecords())this.queue.push(e);return this.queue}flush(e=!0){let{view:t}=this;if(!t.docView||this.flushingSoon>-1)return;let n=this.pendingRecords();n.length&&(this.queue=[]),e&&t.domSel.read();let r=!t.domSel.suppress&&!t.domSel.synced&&!!Oo(t)&&!this.ignoreSelectionChange(t.domSel.range),i=-1,a=-1,o=!1,s=[];if(t.editable)for(let e=0;e<n.length;e++){let t=this.registerMutation(n[e],s);t&&(i=i<0?t.from:Math.min(t.from,i),a=a<0?t.to:Math.max(t.to,a),t.typeOver&&(o=!0))}if(s.some(e=>e.nodeName==`BR`)&&(t.input.lastKeyCode==8||t.input.lastKeyCode==46||mi&&(t.composing||t.input.compositionEndedAt>Date.now()-50)&&n.some(e=>e.type==`childList`&&e.removedNodes.length))){for(let e of s)if(e.nodeName==`BR`&&e.parentNode){let t=e.nextSibling;for(;t&&Y(t);){if(t.contentEditable==`false`){e.parentNode.removeChild(e);break}t=t.firstChild}}}else if(fi&&s.length){let e=s.filter(e=>e.nodeName==`BR`);if(e.length==2){let[t,n]=e;t.parentNode&&t.parentNode.parentNode==n.parentNode?n.remove():t.remove()}else{let{focusNode:n}=t.domSel.range;for(let r of e){let e=r.parentNode;e&&e.nodeName==`LI`&&(!n||oc(t,n)!=e)&&r.remove()}}}let c=null;i<0&&r&&t.domSel.active&&t.input.lastFocus>Date.now()-200&&t.input.lastTouch<Date.now()-300&&ii(t.domSel.range)&&(c=mo(t,t.domSel.range))&&c.eq(K.near(t.state.doc.resolve(0),1))?(t.input.lastFocus=0,t.domSel.sync(),t.scrollToSelection()):(i>-1||r)&&(i>-1&&ac(t),t.input.badSafariComposition&&(t.input.badSafariComposition=!1,sc(t,s)),Js(this.view,i,a,r,o,s),t.docView&&t.docView.damage?t.updateState(t.state):r&&t.domSel.sync())}registerMutation(e,t){if(t.indexOf(e.target)>-1)return null;let n;for(let t=e.target;t&&!(n=this.view.docView.getDesc(t));t=t.parentNode);if(e.type==`attributes`&&(n==this.view.docView||e.attributeName==`contenteditable`||e.attributeName==`style`&&!e.oldValue&&!e.target.getAttribute(`style`))||!n||n.ignoreMutation(e))return null;if(e.type==`childList`){for(let n=0;n<e.addedNodes.length;n++){let r=e.addedNodes[n];t.push(r),Qr(r)&&(this.lastChangedTextNode=r)}if(n.contentDOM&&n.contentDOM!=n.dom&&!n.contentDOM.contains(e.target))return n.markDamage(4),{from:n.posBefore,to:n.posAfter};let r=e.previousSibling,i=e.nextSibling,a=r&&r.parentNode==e.target?Ur(r)+1:0,o=n.localPosFromDOM(e.target,a,-1),s=i&&i.parentNode==e.target?Ur(i):e.target.childNodes.length,c=n.localPosFromDOM(e.target,s,1);return n.markDamage(n.contentDOM?.contains(e.target)?2:4),{from:o,to:c}}return e.type==`attributes`?(n.markDamage(4),{from:n.posAtStart-n.border,to:n.posAtEnd+n.border}):(this.lastChangedTextNode=e.target,n.markDamage(n instanceof da&&e.target==n.nodeDOM?8:4),{from:n.posAtStart,to:n.posAtEnd,typeOver:e.target.nodeValue==e.oldValue})}};let rc=new WeakMap,ic=!1;function ac(e){if(!rc.has(e)&&(rc.set(e,null),[`normal`,`nowrap`,`pre-line`].indexOf(getComputedStyle(e.dom).whiteSpace)!==-1)){if(e.requiresGeckoHackNode=fi,ic)return;console.warn(`ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package.`),ic=!0}}function oc(e,t){for(let n=t.parentNode;n&&n!=e.dom;n=n.parentNode){let t=e.docView.nearestDesc(n,!0);if(t&&t.node.isBlock)return n}return null}function sc(e,t){let{focusNode:n,focusOffset:r}=e.domSel.range;for(let i of t)if(i.parentNode?.nodeName==`TR`){let t=i.nextSibling;for(;t&&t.nodeName!=`TD`&&t.nodeName!=`TH`;)t=t.nextSibling;if(t){let a=t;for(;;){let e=a.firstChild;if(!e||!Y(e)||e.contentEditable==`false`||/^(BR|IMG)$/.test(e.nodeName))break;a=e}a.insertBefore(i,a.firstChild),n==i&&e.domSelection().collapse(i,r)}else i.parentNode.removeChild(i)}}var cc=class{constructor(e,t){this._root=null,this.focused=!1,this.trackWrites=null,this.mounted=!1,this.markCursor=null,this.cursorWrapper=null,this.lastSelectedViewDesc=void 0,this.input=new No,this.prevDirectPlugins=[],this.pluginViews=[],this.requiresGeckoHackNode=!1,this.dragging=null,this._props=t,this.state=t.state,this.directPlugins=t.plugins||[],this.directPlugins.forEach(hc),this.dispatch=this.dispatch.bind(this),this.dom=e&&e.mount||document.createElement(`div`),e&&(e.appendChild?e.appendChild(this.dom):typeof e==`function`?e(this.dom):e.mount&&(this.mounted=!0)),this.editable=dc(this),uc(this),this.nodeViews=pc(this),this.docView=ua(this.state.doc,lc(this),Ws(this),this.dom,this),this.domObserver=new nc(this),this.domSel=new lo(this),this.domObserver.start(),this.domSel.read(),Po(this),this.updatePluginViews()}get composing(){return this.input.composing}get props(){if(this._props.state!=this.state){let e=this._props;this._props={};for(let t in e)this._props[t]=e[t];this._props.state=this.state}return this._props}update(e){e.handleDOMEvents!=this._props.handleDOMEvents&&Lo(this);let t=this._props;this._props=e,e.plugins&&(e.plugins.forEach(hc),this.directPlugins=e.plugins),this.updateStateInner(e.state,t)}setProps(e){let t={};for(let e in this._props)t[e]=this._props[e];t.state=this.state;for(let n in e)t[n]=e[n];this.update(t)}updateState(e){this.updateStateInner(e,this._props)}updateStateInner(e,t){let n=this.state,r=!1,i=!1;e.storedMarks&&this.composing&&(ds(this),i=!0),this.state=e;let a=n.plugins!=e.plugins||this._props.plugins!=t.plugins;if(a||this._props.plugins!=t.plugins||this._props.nodeViews!=t.nodeViews){let e=pc(this);mc(e,this.nodeViews)&&(this.nodeViews=e,r=!0)}(a||t.handleDOMEvents!=this._props.handleDOMEvents)&&Lo(this),this.editable=dc(this),uc(this);let o=Ws(this),s=lc(this),c=n.plugins!=e.plugins&&!n.doc.eq(e.doc)?`reset`:e.scrollToSelection>n.scrollToSelection?`to selection`:`preserve`,l=r||!this.docView.matchesNode(e.doc,s,o);(l||!e.selection.eq(n.selection)||!this.domSel.synced&&this.domSel.active)&&(i=!0);let u=c==`preserve`&&i&&this.dom.style.overflowAnchor==null&&ki(this);i&&this.domObserver.stopped(()=>{let t=l&&mi&&!this.composing&&!n.selection.empty&&!e.selection.empty&&fc(n.selection,e.selection);if(l){let n=mi?this.trackWrites=this.domSel.range.focusNode:null;if(this.composing&&(this.input.compositionNode=fs(this)),r||!this.docView.update(e.doc,s,o,this,-1)){let t=this.docView.outerDeco;this.docView.destroy(),this.docView=ua(e.doc,s,o,this.dom,this,t)}!n||this.trackWrites&&this.dom.contains(this.trackWrites)||(t=!0)}this.domSel.sync(t)}),this.updatePluginViews(n),this.dragging?.node&&!n.doc.eq(e.doc)&&this.updateDraggedNode(this.dragging,n),c==`reset`?this.dom.scrollTop=0:c==`to selection`?this.scrollToSelection():u&&ji(u)}scrollToSelection(){let e=this.domSel.range.focusNode;if(e&&this.domSel.active&&!this.someProp(`handleScrollToSelection`,e=>e(this))){if(this.state.selection instanceof J){let t=this.docView.domAfterPos(this.state.selection.from);Y(t)&&Oi(this,t.getBoundingClientRect(),e)}else Oi(this,this.coordsAtPos(this.state.selection.head,1),e)}}destroyPluginViews(){let e;for(;e=this.pluginViews.pop();)e.destroy&&e.destroy()}updatePluginViews(e){if(!e||e.plugins!=this.state.plugins||this.directPlugins!=this.prevDirectPlugins){this.prevDirectPlugins=this.directPlugins,this.destroyPluginViews();for(let e=0;e<this.directPlugins.length;e++){let t=this.directPlugins[e];t.spec.view&&this.pluginViews.push(t.spec.view(this))}for(let e=0;e<this.state.plugins.length;e++){let t=this.state.plugins[e];t.spec.view&&this.pluginViews.push(t.spec.view(this))}}else for(let t=0;t<this.pluginViews.length;t++){let n=this.pluginViews[t];n.update&&n.update(this,e)}}updateDraggedNode(e,t){let n=e.node,r=-1;if(n.from<this.state.doc.content.size&&this.state.doc.nodeAt(n.from)==n.node)r=n.from;else{let e=n.from+(this.state.doc.content.size-t.doc.content.size);(e>0&&e<this.state.doc.content.size&&this.state.doc.nodeAt(e))==n.node&&(r=e)}this.dragging=new bs(e.slice,e.move,r<0?void 0:J.create(this.state.doc,r))}someProp(e,t){let n=this._props&&this._props[e],r;if(n!=null&&(r=t?t(n):n))return r;for(let n=0;n<this.directPlugins.length;n++){let i=this.directPlugins[n].props[e];if(i!=null&&(r=t?t(i):i))return r}let i=this.state.plugins;if(i)for(let n=0;n<i.length;n++){let a=i[n].props[e];if(a!=null&&(r=t?t(a):a))return r}}hasFocus(){return this.root.activeElement==this.dom}focus(){this.editable&&Pi(this.dom),this.domSel.sync()}get root(){let e=this.dom.isConnected!==!1;e||(this._root=null);let t=this._root;if(t==null&&e){for(let e=this.dom.parentNode;e;e=e.parentNode)if(e.nodeType==9||e.nodeType==11&&e.host)return e.getSelection||(Object.getPrototypeOf(e).getSelection=()=>e.ownerDocument.getSelection()),this._root=e}return t||document}updateRoot(){this._root=null}posAtCoords(e){return Wi(this,e)}coordsAtPos(e,t=1){return Ji(this,e,t)}domAtPos(e,t=0){return this.docView.domFromPos(e,t)}nodeDOM(e){let t=this.docView.descAt(e);return t?t.nodeDOM:null}posAtDOM(e,t,n=-1){let r=this.docView.posFromDOM(e,t,n);if(r==null)throw RangeError(`DOM position not inside the editor`);return r}endOfTextblock(e,t){return ia(this,t||this.state,e)}pasteHTML(e,t){return vs(this,``,e,!1,t||new ClipboardEvent(`paste`))}pasteText(e,t){return vs(this,e,null,!0,t||new ClipboardEvent(`paste`))}serializeForClipboard(e){return Ka(this,e)}destroy(){this.docView&&(Io(this),this.domSel.destroy(),this.destroyPluginViews(),this.mounted?(this.docView.update(this.state.doc,[],Ws(this),this,-1),this.dom.textContent=``):this.dom.parentNode&&this.dom.parentNode.removeChild(this.dom),this.docView.destroy(),this.docView=null,qr())}get isDestroyed(){return this.docView==null}dispatchEvent(e){return Bo(this,e)}domSelection(){return this.root.getSelection()}};cc.prototype.dispatch=function(e){let t=this._props.dispatchTransaction;t?t.call(this,e):this.updateState(this.state.apply(e))};function lc(e){let t=Object.create(null);return t.class=`ProseMirror`,t.contenteditable=String(e.editable),e.someProp(`attributes`,n=>{if(typeof n==`function`&&(n=n(e.state)),n)for(let e in n)e==`class`?t.class+=` `+n[e]:e==`style`?t.style=(t.style?t.style+`;`:``)+n[e]:!t[e]&&e!=`contenteditable`&&e!=`nodeName`&&(t[e]=String(n[e]))}),t.translate||=`no`,[ks.node(0,e.state.doc.content.size,t)]}function uc(e){if(e.markCursor){let t=document.createElement(`img`);t.className=`ProseMirror-separator`,t.setAttribute(`mark-placeholder`,`true`),t.setAttribute(`alt`,``),e.cursorWrapper={dom:t,deco:ks.widget(e.state.selection.from,t,{raw:!0,marks:e.markCursor})}}else e.cursorWrapper=null}function dc(e){return!e.someProp(`editable`,t=>t(e.state)===!1)}function fc(e,t){let n=Math.min(e.$anchor.sharedDepth(e.head),t.$anchor.sharedDepth(t.head));return e.$anchor.start(n)!=t.$anchor.start(n)}function pc(e){let t=Object.create(null);function n(e){for(let n in e)Object.prototype.hasOwnProperty.call(t,n)||(t[n]=e[n])}return e.someProp(`nodeViews`,n),e.someProp(`markViews`,n),t}function mc(e,t){let n=0,r=0;for(let r in e){if(e[r]!=t[r])return!0;n++}for(let e in t)r++;return n!=r}function hc(e){if(e.spec.state||e.spec.filterTransaction||e.spec.appendTransaction)throw RangeError(`Plugins passed directly to the view must not have a state component`)}for(var gc={8:`Backspace`,9:`Tab`,10:`Enter`,12:`NumLock`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,44:`PrintScreen`,45:`Insert`,46:`Delete`,59:`;`,61:`=`,91:`Meta`,92:`Meta`,106:`*`,107:`+`,108:`,`,109:`-`,110:`.`,111:`/`,144:`NumLock`,145:`ScrollLock`,160:`Shift`,161:`Shift`,162:`Control`,163:`Control`,164:`Alt`,165:`Alt`,173:`-`,186:`;`,187:`=`,188:`,`,189:`-`,190:`.`,191:`/`,192:"`",219:`[`,220:`\\`,221:`]`,222:`'`},_c={48:`)`,49:`!`,50:`@`,51:`#`,52:`$`,53:`%`,54:`^`,55:`&`,56:`*`,57:`(`,59:`:`,61:`+`,173:`_`,186:`:`,187:`+`,188:`<`,189:`_`,190:`>`,191:`?`,192:`~`,219:`{`,220:`|`,221:`}`,222:`"`},vc=typeof navigator<`u`&&/Mac/.test(navigator.platform),yc=typeof navigator<`u`&&/MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent),bc=0;bc<10;bc++)gc[48+bc]=gc[96+bc]=String(bc);for(var bc=1;bc<=24;bc++)gc[bc+111]=`F`+bc;for(var bc=65;bc<=90;bc++)gc[bc]=String.fromCharCode(bc+32),_c[bc]=String.fromCharCode(bc);for(var xc in gc)_c.hasOwnProperty(xc)||(_c[xc]=gc[xc]);function Sc(e){var t=!(vc&&e.metaKey&&e.shiftKey&&!e.ctrlKey&&!e.altKey||yc&&e.shiftKey&&e.key&&e.key.length==1||e.key==`Unidentified`)&&e.key||(e.shiftKey?_c:gc)[e.keyCode]||e.key||`Unidentified`;return t==`Esc`&&(t=`Escape`),t==`Del`&&(t=`Delete`),t==`Left`&&(t=`ArrowLeft`),t==`Up`&&(t=`ArrowUp`),t==`Right`&&(t=`ArrowRight`),t==`Down`&&(t=`ArrowDown`),t}let Cc=typeof navigator<`u`&&/Mac|iP(hone|[oa]d)/.test(navigator.platform),wc=typeof navigator<`u`&&/Win/.test(navigator.platform);function Tc(e){let t=e.split(/-(?!$)/),n=t[t.length-1];n==`Space`&&(n=` `);let r,i,a,o;for(let e=0;e<t.length-1;e++){let n=t[e];if(/^(cmd|meta|m)$/i.test(n))o=!0;else if(/^a(lt)?$/i.test(n))r=!0;else if(/^(c|ctrl|control)$/i.test(n))i=!0;else if(/^s(hift)?$/i.test(n))a=!0;else if(/^mod$/i.test(n))Cc?o=!0:i=!0;else throw Error(`Unrecognized modifier name: `+n)}return r&&(n=`Alt-`+n),i&&(n=`Ctrl-`+n),o&&(n=`Meta-`+n),a&&(n=`Shift-`+n),n}function Ec(e){let t=Object.create(null);for(let n in e)t[Tc(n)]=e[n];return t}function Dc(e,t,n=!0){return t.altKey&&(e=`Alt-`+e),t.ctrlKey&&(e=`Ctrl-`+e),t.metaKey&&(e=`Meta-`+e),n&&t.shiftKey&&(e=`Shift-`+e),e}function Oc(e){return new zr({props:{handleKeyDown:kc(e)}})}function kc(e){let t=Ec(e);return function(e,n){let r=Sc(n),i,a=t[Dc(r,n)];if(a&&a(e.state,e.dispatch,e))return!0;if(r.length==1&&r!=` `){if(n.shiftKey){let i=t[Dc(r,n,!1)];if(i&&i(e.state,e.dispatch,e))return!0}if((n.altKey||n.metaKey||n.ctrlKey)&&!(wc&&n.ctrlKey&&n.altKey)&&(i=gc[n.keyCode])&&i!=r){let r=t[Dc(i,n)];if(r&&r(e.state,e.dispatch,e))return!0}}return!1}}let Ac=(e,t)=>!e.selection.empty&&(t&&t(e.tr.deleteSelection().scrollIntoView()),!0);function jc(e,t){let{$cursor:n}=e.selection;return!n||(t?!t.endOfTextblock(`backward`,e):n.parentOffset>0)?null:n}let Mc=(e,t,n)=>{let r=jc(e,n);if(!r)return!1;let i=Rc(r);if(!i){let n=r.blockRange(),i=n&&Fn(n);return i!=null&&(t&&t(e.tr.lift(n,i).scrollIntoView()),!0)}let a=i.nodeBefore;if(nl(e,i,t,-1))return!0;if(r.parent.content.size==0&&(Ic(a,`end`)||J.isSelectable(a)))for(let n=r.depth;;n--){let o=nr(e.doc,r.before(n),r.after(n),W.empty);if(o&&o.slice.size<o.to-o.from){if(t){let n=e.tr.step(o);n.setSelection(Ic(a,`end`)?K.findFrom(n.doc.resolve(n.mapping.map(i.pos,-1)),-1):J.create(n.doc,i.pos-a.nodeSize)),t(n.scrollIntoView())}return!0}if(n==1||r.node(n-1).childCount>1)break}return a.isAtom&&i.depth==r.depth-1?(t&&t(e.tr.delete(i.pos-a.nodeSize,i.pos).scrollIntoView()),!0):!1},Nc=(e,t,n)=>{let r=jc(e,n);if(!r)return!1;let i=Rc(r);return i?Fc(e,i,t):!1},Pc=(e,t,n)=>{let r=zc(e,n);if(!r)return!1;let i=Hc(r);return i?Fc(e,i,t):!1};function Fc(e,t,n){let r=t.nodeBefore,i=t.pos-1;for(;!r.isTextblock;i--){if(r.type.spec.isolating)return!1;let e=r.lastChild;if(!e)return!1;r=e}let a=t.nodeAfter,o=t.pos+1;for(;!a.isTextblock;o++){if(a.type.spec.isolating)return!1;let e=a.firstChild;if(!e)return!1;a=e}let s=nr(e.doc,i,o,W.empty);if(!s||s.from!=i||s instanceof On&&s.slice.size>=o-i)return!1;if(n){let t=e.tr.step(s);t.setSelection(q.create(t.doc,i)),n(t.scrollIntoView())}return!0}function Ic(e,t,n=!1){for(let r=e;r;r=t==`start`?r.firstChild:r.lastChild){if(r.isTextblock)return!0;if(r.type.spec.isolating||n&&r.childCount!=1)return!1}return!1}let Lc=(e,t,n)=>{let{$head:r,empty:i}=e.selection,a=r;if(!i)return!1;if(r.parent.isTextblock){if(n?!n.endOfTextblock(`backward`,e):r.parentOffset>0)return!1;a=Rc(r)}let o=a&&a.nodeBefore;return!o||!J.isSelectable(o)?!1:(t&&t(e.tr.setSelection(J.create(e.doc,a.pos-o.nodeSize)).scrollIntoView()),!0)};function Rc(e){if(!e.parent.type.spec.isolating)for(let t=e.depth-1;t>=0;t--){if(e.index(t)>0)return e.doc.resolve(e.before(t+1));if(e.node(t).type.spec.isolating)break}return null}function zc(e,t){let{$cursor:n}=e.selection;return!n||(t?!t.endOfTextblock(`forward`,e):n.parentOffset<n.parent.content.size)?null:n}let Bc=(e,t,n)=>{let r=zc(e,n);if(!r)return!1;let i=Hc(r);if(!i)return!1;let a=i.nodeAfter;if(nl(e,i,t,1))return!0;if(r.parent.content.size==0&&(Ic(a,`start`)||J.isSelectable(a))){let n=nr(e.doc,r.before(),r.after(),W.empty);if(n&&n.slice.size<n.to-n.from){if(t){let r=e.tr.step(n);r.setSelection(Ic(a,`start`)?K.findFrom(r.doc.resolve(r.mapping.map(i.pos)),1):J.create(r.doc,r.mapping.map(i.pos))),t(r.scrollIntoView())}return!0}}return a.isAtom&&i.depth==r.depth-1?(t&&t(e.tr.delete(i.pos,i.pos+a.nodeSize).scrollIntoView()),!0):!1},Vc=(e,t,n)=>{let{$head:r,empty:i}=e.selection,a=r;if(!i)return!1;if(r.parent.isTextblock){if(n?!n.endOfTextblock(`forward`,e):r.parentOffset<r.parent.content.size)return!1;a=Hc(r)}let o=a&&a.nodeAfter;return!o||!J.isSelectable(o)?!1:(t&&t(e.tr.setSelection(J.create(e.doc,a.pos)).scrollIntoView()),!0)};function Hc(e){if(!e.parent.type.spec.isolating)for(let t=e.depth-1;t>=0;t--){let n=e.node(t);if(e.index(t)+1<n.childCount)return e.doc.resolve(e.after(t+1));if(n.type.spec.isolating)break}return null}let Uc=(e,t)=>{let n=e.selection,r=n instanceof J,i;if(r){if(n.node.isTextblock||!Yn(e.doc,n.from))return!1;i=n.from}else if(i=Qn(e.doc,n.from,-1),i==null)return!1;if(t){let n=e.tr.join(i);r&&n.setSelection(J.create(n.doc,i-e.doc.resolve(i).nodeBefore.nodeSize)),t(n.scrollIntoView())}return!0},Wc=(e,t)=>{let n=e.selection,r;if(n instanceof J){if(n.node.isTextblock||!Yn(e.doc,n.to))return!1;r=n.to}else if(r=Qn(e.doc,n.to,1),r==null)return!1;return t&&t(e.tr.join(r).scrollIntoView()),!0},Gc=(e,t)=>{let{$from:n,$to:r}=e.selection,i=n.blockRange(r),a=i&&Fn(i);return a!=null&&(t&&t(e.tr.lift(i,a).scrollIntoView()),!0)},Kc=(e,t)=>{let{$head:n,$anchor:r}=e.selection;return!n.parent.type.spec.code||!n.sameParent(r)?!1:(t&&t(e.tr.insertText(`
`).scrollIntoView()),!0)};function qc(e){for(let t=0;t<e.edgeCount;t++){let{type:n}=e.edge(t);if(n.isTextblock&&!n.hasRequiredAttrs())return n}return null}let Jc=(e,t)=>{let{$head:n,$anchor:r}=e.selection;if(!n.parent.type.spec.code||!n.sameParent(r))return!1;let i=n.node(-1),a=n.indexAfter(-1),o=qc(i.contentMatchAt(a));if(!o||!i.canReplaceWith(a,a,o))return!1;if(t){let r=n.after(),i=e.tr.replaceWith(r,r,o.createAndFill());i.setSelection(K.near(i.doc.resolve(r),1)),t(i.scrollIntoView())}return!0},Yc=(e,t)=>{let n=e.selection,{$from:r,$to:i}=n;if(n instanceof Or||r.parent.inlineContent||i.parent.inlineContent)return!1;let a=qc(i.parent.contentMatchAt(i.indexAfter()));if(!a||!a.isTextblock)return!1;if(t){let n=(!r.parentOffset&&i.index()<i.parent.childCount?r:i).pos,o=e.tr.insert(n,a.createAndFill());o.setSelection(q.create(o.doc,n+1)),t(o.scrollIntoView())}return!0},Xc=(e,t)=>{let{$cursor:n}=e.selection;if(!n||n.parent.content.size)return!1;if(n.depth>1&&n.after()!=n.end(-1)){let r=n.before();if(qn(e.doc,r))return t&&t(e.tr.split(r).scrollIntoView()),!0}let r=n.blockRange(),i=r&&Fn(r);return i!=null&&(t&&t(e.tr.lift(r,i).scrollIntoView()),!0)};function Zc(e){return(t,n)=>{if(t.selection instanceof J&&t.selection.node.isBlock){let{$from:e}=t.selection;return!e.parentOffset||!qn(t.doc,e.pos)?!1:(n&&n(t.tr.split(e.pos).scrollIntoView()),!0)}if(!t.selection.$from.depth)return!1;let r=t.tr;!t.selection.empty&&(t.selection instanceof q||t.selection instanceof Or)&&r.deleteSelection();let{$from:i}=r.selection,a=r.steps.length,o=[],s,c,l=!1,u=!1;for(let t=i.depth;;t--)if(i.node(t).isBlock){l=i.end(t)==i.pos+(i.depth-t),u=i.start(t)==i.pos-(i.depth-t),c=qc(i.node(t-1).contentMatchAt(i.indexAfter(t-1)));let n=e&&e(i.parent,l,i);o.unshift(n||(l&&c?{type:c}:null)),s=t;break}else{if(t==1)return!1;o.unshift(null)}let d=i.pos,f=qn(r.doc,d,o.length,o);if(f||=(o[0]=c?{type:c}:null,qn(r.doc,d,o.length,o)),!f)return!1;if(r.split(d,o.length,o),!l&&u&&i.node(s).type!=c){let e=r.mapping.slice(a),t=e.map(i.before(s)),n=r.doc.resolve(t);c&&i.node(s-1).canReplaceWith(n.index(),n.index()+1,c)&&r.setNodeMarkup(e.map(i.before(s)),c)}return n&&n(r.scrollIntoView()),!0}}let Qc=Zc(),$c=(e,t)=>{let{$from:n,to:r}=e.selection,i,a=n.sharedDepth(r);return a!=0&&(i=n.before(a),t&&t(e.tr.setSelection(J.create(e.doc,i))),!0)},el=(e,t)=>(t&&t(e.tr.setSelection(new Or(e.doc))),!0);function tl(e,t,n){let r=t.nodeBefore,i=t.nodeAfter,a=t.index();return!r||!i||!r.type.compatibleContent(i.type)?!1:!r.content.size&&t.parent.canReplace(a-1,a)?(n&&n(e.tr.delete(t.pos-r.nodeSize,t.pos).scrollIntoView()),!0):!t.parent.canReplace(a,a+1)||!(i.isTextblock||Yn(e.doc,t.pos))?!1:(n&&n(e.tr.join(t.pos).scrollIntoView()),!0)}function nl(e,t,n,r){let i=t.nodeBefore,a=t.nodeAfter,o,s,c=i.type.spec.isolating||a.type.spec.isolating;if(!c&&tl(e,t,n))return!0;let l=!c&&t.parent.canReplace(t.index(),t.index()+1);if(l&&(o=(s=i.contentMatchAt(i.childCount)).findWrapping(a.type))&&s.matchType(o[0]||a.type).validEnd){if(n){let r=t.pos+a.nodeSize,s=H.empty;for(let e=o.length-1;e>=0;e--)s=H.from(o[e].create(null,s));s=H.from(i.copy(s));let c=e.tr.step(new kn(t.pos-1,r,t.pos,r,new W(s,1,0),o.length,!0)),l=c.doc.resolve(r+2*o.length);l.nodeAfter&&l.nodeAfter.type==i.type&&Yn(c.doc,l.pos)&&c.join(l.pos),n(c.scrollIntoView())}return!0}let u=a.type.spec.isolating||r>0&&c?null:K.findFrom(t,1),d=u&&u.$from.blockRange(u.$to),f=d&&Fn(d);if(f!=null&&f>=t.depth)return n&&n(e.tr.lift(d,f).scrollIntoView()),!0;if(l&&Ic(a,`start`,!0)&&Ic(i,`end`)){let r=i,o=[];for(;o.push(r),!r.isTextblock;)r=r.lastChild;let s=a,c=1;for(;!s.isTextblock;s=s.firstChild)c++;if(r.canReplace(r.childCount,r.childCount,s.content)){if(n){let r=H.empty;for(let e=o.length-1;e>=0;e--)r=H.from(o[e].copy(r));n(e.tr.step(new kn(t.pos-o.length,t.pos+a.nodeSize,t.pos+c,t.pos+a.nodeSize-c,new W(r,o.length,0),0,!0)).scrollIntoView())}return!0}}return!1}function rl(e){return function(t,n){let r=t.selection,i=e<0?r.$from:r.$to,a=i.depth;for(;i.node(a).isInline;){if(!a)return!1;a--}return i.node(a).isTextblock?(n&&n(t.tr.setSelection(q.create(t.doc,e<0?i.start(a):i.end(a)))),!0):!1}}let il=rl(-1),al=rl(1);function ol(e,t=null){return function(n,r){let{$from:i,$to:a}=n.selection,o=i.blockRange(a),s=o&&Ln(o,e,t);return s?(r&&r(n.tr.wrap(o,s).scrollIntoView()),!0):!1}}function sl(e,t=null){return function(n,r){let i=!1;for(let r=0;r<n.selection.ranges.length&&!i;r++){let{$from:{pos:a},$to:{pos:o}}=n.selection.ranges[r];n.doc.nodesBetween(a,o,(r,a)=>{if(i)return!1;if(r.isTextblock&&!r.hasMarkup(e,t)){if(r.type==e)i=!0;else{let t=n.doc.resolve(a),r=t.index();i=t.parent.canReplaceWith(r,r+1,e)}}})}if(!i)return!1;if(r){let i=n.tr;for(let r=0;r<n.selection.ranges.length;r++){let{$from:{pos:a},$to:{pos:o}}=n.selection.ranges[r];i.setBlockType(a,o,e,t)}r(i.scrollIntoView())}return!0}}function cl(...e){return function(t,n,r){for(let i=0;i<e.length;i++)if(e[i](t,n,r))return!0;return!1}}let ll=cl(Ac,Mc,Lc),ul=cl(Ac,Bc,Vc),dl={Enter:cl(Kc,Yc,Xc,Qc),"Mod-Enter":Jc,Backspace:ll,"Mod-Backspace":ll,"Shift-Backspace":ll,Delete:ul,"Mod-Delete":ul,"Mod-a":el},fl={"Ctrl-h":dl.Backspace,"Alt-Backspace":dl[`Mod-Backspace`],"Ctrl-d":dl.Delete,"Ctrl-Alt-Backspace":dl[`Mod-Delete`],"Alt-Delete":dl[`Mod-Delete`],"Alt-d":dl[`Mod-Delete`],"Ctrl-a":il,"Ctrl-e":al};for(let e in dl)fl[e]=dl[e];typeof navigator<`u`?/Mac|iP(hone|[oa]d)/.test(navigator.platform):typeof os<`u`&&os.platform&&os.platform();function pl(e,t=null){return function(n,r){let{$from:i,$to:a}=n.selection,o=i.blockRange(a);if(!o)return!1;let s=r?n.tr:null;return ml(s,o,e,t)?(r&&r(s.scrollIntoView()),!0):!1}}function ml(e,t,n,r=null){let i=!1,a=t,o=t.$from.doc;if(t.depth>=2&&t.$from.node(t.depth-1).type.compatibleContent(n)&&t.startIndex==0){if(t.$from.index(t.depth-1)==0)return!1;let e=o.resolve(t.start-2);a=new ft(e,e,t.depth),t.endIndex<t.parent.childCount&&(t=new ft(t.$from,o.resolve(t.$to.end(t.depth)),t.depth)),i=!0}let s=Ln(a,n,r,t);return s?(e&&hl(e,t,s,i,n),!0):!1}function hl(e,t,n,r,i){let a=H.empty;for(let e=n.length-1;e>=0;e--)a=H.from(n[e].type.create(n[e].attrs,a));e.step(new kn(t.start-(r?2:0),t.end,t.start,t.end,new W(a,0,0),n.length,!0));let o=0;for(let e=0;e<n.length;e++)n[e].type==i&&(o=e+1);let s=n.length-o,c=t.start+n.length-(r?2:0),l=t.parent;for(let n=t.startIndex,r=t.endIndex,i=!0;n<r;n++,i=!1)!i&&s&&qn(e.doc,c,s)&&(e.split(c,s),c+=2*s),c+=l.child(n).nodeSize;return e}function gl(e,t){return e instanceof Ft?t==e:e.indexOf(t)>-1}function _l(e){return function(t,n){let{$from:r,$to:i}=t.selection,a=r.blockRange(i,t=>t.childCount>0&&gl(e,t.firstChild.type));return a?n?gl(e,r.node(a.depth-1).type)?vl(t,n,a):yl(t,n,a):!0:!1}}function vl(e,t,n){let r=e.tr,i=n.end,a=n.$to.end(n.depth),o=n.parent.child(n.endIndex-1).type;i<a&&(r.step(new kn(i-1,a,i,a,new W(H.from(o.create(null,n.parent.copy())),1,0),1,!0)),n=new ft(r.doc.resolve(n.$from.pos),r.doc.resolve(a),n.depth));let s=Fn(n);if(s==null)return!1;r.lift(n,s);let c=r.doc.resolve(r.mapping.map(i,-1)-1);return Yn(r.doc,c.pos)&&c.nodeBefore.type==c.nodeAfter.type&&r.join(c.pos),t(r.scrollIntoView()),!0}function yl(e,t,n){let r=e.tr,i=n.parent;for(let e=n.end,t=n.endIndex-1,a=n.startIndex;t>a;t--)e-=i.child(t).nodeSize,r.delete(e-1,e+1);let a=r.doc.resolve(n.start),o=a.nodeAfter;if(r.mapping.map(n.end)!=n.start+a.nodeAfter.nodeSize)return!1;let s=n.startIndex==0,c=n.endIndex==i.childCount,l=a.node(-1),u=a.index(-1);if(!l.canReplace(u+ +!s,u+1,o.content.append(c?H.empty:H.from(i))))return!1;let d=a.pos,f=d+o.nodeSize;return r.step(new kn(d-+!!s,f+ +!!c,d+1,f-1,new W((s?H.empty:H.from(i.copy(H.empty))).append(c?H.empty:H.from(i.copy(H.empty))),+!s,+!c),+!s)),t(r.scrollIntoView()),!0}function bl(e){return function(t,n){let{$from:r,$to:i}=t.selection,a=r.blockRange(i,t=>t.childCount>0&&gl(e,t.firstChild.type));if(!a)return!1;let o=a.startIndex;if(o==0)return!1;let s=a.parent,c=s.child(o-1);if(!gl(e,c.type))return!1;if(n){let e=c.lastChild&&c.lastChild.type==s.type,r=H.from(e?c.lastChild.lastChild.type.create():null),i=new W(H.from(c.type.create(null,H.from(s.type.create(null,r)))),e?3:1,0),o=a.start,l=a.end;n(t.tr.step(new kn(o-(e?3:1),l,o,l,i,1,!0)).scrollIntoView())}return!0}}function xl(e){let{state:t,transaction:n}=e,{selection:r}=n,{doc:i}=n,{storedMarks:a}=n;return{...t,apply:t.apply.bind(t),applyTransaction:t.applyTransaction.bind(t),plugins:t.plugins,schema:t.schema,reconfigure:t.reconfigure.bind(t),toJSON:t.toJSON.bind(t),get storedMarks(){return a},get selection(){return r},get doc(){return i},get tr(){return r=n.selection,i=n.doc,a=n.storedMarks,n}}}var Sl=class{constructor(e){this.editor=e.editor,this.rawCommands=this.editor.extensionManager.commands,this.customState=e.state}get hasCustomState(){return!!this.customState}get state(){return this.customState||this.editor.state}get commands(){let{rawCommands:e,editor:t,state:n}=this,{view:r}=t,{tr:i}=n,a=this.buildProps(i);return Object.fromEntries(Object.entries(e).map(([e,t])=>[e,(...e)=>{let n=t(...e)(a);return!i.getMeta(`preventDispatch`)&&!this.hasCustomState&&r.dispatch(i),n}]))}get chain(){return()=>this.createChain()}get can(){return()=>this.createCan()}createChain(e,t=!0){let{rawCommands:n,editor:r,state:i}=this,{view:a}=r,o=[],s=!!e,c=e||i.tr,l=()=>(!s&&t&&!c.getMeta(`preventDispatch`)&&!this.hasCustomState&&a.dispatch(c),o.every(e=>e===!0)),u={...Object.fromEntries(Object.entries(n).map(([e,n])=>[e,(...e)=>{let r=this.buildProps(c,t),i=n(...e)(r);return o.push(i),u}])),run:l};return u}createCan(e){let{rawCommands:t,state:n}=this,r=e||n.tr,i=this.buildProps(r,!1);return{...Object.fromEntries(Object.entries(t).map(([e,t])=>[e,(...e)=>t(...e)({...i,dispatch:void 0})])),chain:()=>this.createChain(r,!1)}}buildProps(e,t=!0){let{rawCommands:n,editor:r,state:i}=this,{view:a}=r,o={tr:e,editor:r,view:a,state:xl({state:i,transaction:e}),dispatch:t?()=>void 0:void 0,chain:()=>this.createChain(e,t),can:()=>this.createCan(e),get commands(){return Object.fromEntries(Object.entries(n).map(([e,t])=>[e,(...e)=>t(...e)(o)]))}};return o}},Cl=class{constructor(){this.callbacks={}}on(e,t){return this.callbacks[e]||(this.callbacks[e]=[]),this.callbacks[e].push(t),this}emit(e,...t){let n=this.callbacks[e];return n&&n.forEach(e=>e.apply(this,t)),this}off(e,t){let n=this.callbacks[e];return n&&(t?this.callbacks[e]=n.filter(e=>e!==t):delete this.callbacks[e]),this}once(e,t){let n=(...r)=>{this.off(e,n),t.apply(this,r)};return this.on(e,n)}removeAllListeners(){this.callbacks={}}};function X(e,t,n){return e.config[t]===void 0&&e.parent?X(e.parent,t,n):typeof e.config[t]==`function`?e.config[t].bind({...n,parent:e.parent?X(e.parent,t,n):null}):e.config[t]}function wl(e){return{baseExtensions:e.filter(e=>e.type===`extension`),nodeExtensions:e.filter(e=>e.type===`node`),markExtensions:e.filter(e=>e.type===`mark`)}}function Tl(e){let t=[],{nodeExtensions:n,markExtensions:r}=wl(e),i=[...n,...r],a={default:null,rendered:!0,renderHTML:null,parseHTML:null,keepOnSplit:!0,isRequired:!1};return e.forEach(e=>{let n=X(e,`addGlobalAttributes`,{name:e.name,options:e.options,storage:e.storage,extensions:i});n&&n().forEach(e=>{e.types.forEach(n=>{Object.entries(e.attributes).forEach(([e,r])=>{t.push({type:n,name:e,attribute:{...a,...r}})})})})}),i.forEach(e=>{let n=X(e,`addAttributes`,{name:e.name,options:e.options,storage:e.storage});if(!n)return;let r=n();Object.entries(r).forEach(([n,r])=>{let i={...a,...r};typeof i?.default==`function`&&(i.default=i.default()),i?.isRequired&&i?.default===void 0&&delete i.default,t.push({type:e.name,name:n,attribute:i})})}),t}function El(e,t){if(typeof e==`string`){if(!t.nodes[e])throw Error(`There is no node type named '${e}'. Maybe you forgot to add the extension?`);return t.nodes[e]}return e}function Dl(...e){return e.filter(e=>!!e).reduce((e,t)=>{let n={...e};return Object.entries(t).forEach(([e,t])=>{if(e===`__proto__`)Object.defineProperty(n,e,{configurable:!0,enumerable:!0,value:t,writable:!0});else if(!n[e])n[e]=t;else if(e===`class`){let r=t?String(t).split(` `):[],i=n[e]?n[e].split(` `):[],a=r.filter(e=>!i.includes(e));n[e]=[...i,...a].join(` `)}else if(e===`style`){let r=t?t.split(`;`).map(e=>e.trim()).filter(Boolean):[],i=n[e]?n[e].split(`;`).map(e=>e.trim()).filter(Boolean):[],a=new Map;i.forEach(e=>{let[t,n]=e.split(`:`).map(e=>e.trim());a.set(t,n)}),r.forEach(e=>{let[t,n]=e.split(`:`).map(e=>e.trim());a.set(t,n)}),n[e]=Array.from(a.entries()).map(([e,t])=>`${e}: ${t}`).join(`; `)}else n[e]=t}),n},{})}function Ol(e,t){return t.filter(t=>t.type===e.type.name).filter(e=>e.attribute.rendered).map(t=>t.attribute.renderHTML?t.attribute.renderHTML(e.attrs)||{}:{[t.name]:e.attrs[t.name]}).reduce((e,t)=>Dl(e,t),{})}function kl(e){return typeof e==`function`}function Z(e,t=void 0,...n){return kl(e)?t?e.bind(t)(...n):e(...n):e}function Al(e={}){return Object.keys(e).length===0&&e.constructor===Object}function jl(e){return typeof e==`string`?e.match(/^[+-]?(?:\d*\.)?\d+$/)?Number(e):e===`true`||e!==`false`&&e:e}function Ml(e,t){return`style`in e?e:{...e,getAttrs:n=>{let r=e.getAttrs?e.getAttrs(n):e.attrs;if(r===!1)return!1;let i=t.reduce((e,t)=>{let r=t.attribute.parseHTML?t.attribute.parseHTML(n):jl(n.getAttribute(t.name));return r==null?e:{...e,[t.name]:r}},{});return{...r,...i}}}}function Nl(e){return Object.fromEntries(Object.entries(e).filter(([e,t])=>e===`attrs`&&Al(t)?!1:t!=null))}function Pl(e,t){let n=Tl(e),{nodeExtensions:r,markExtensions:i}=wl(e);return new Bt({topNode:r.find(e=>X(e,`topNode`))?.name,nodes:Object.fromEntries(r.map(r=>{let i=n.filter(e=>e.type===r.name),a={name:r.name,options:r.options,storage:r.storage,editor:t},o=Nl({...e.reduce((e,t)=>{let n=X(t,`extendNodeSchema`,a);return{...e,...n?n(r):{}}},{}),content:Z(X(r,`content`,a)),marks:Z(X(r,`marks`,a)),group:Z(X(r,`group`,a)),inline:Z(X(r,`inline`,a)),atom:Z(X(r,`atom`,a)),selectable:Z(X(r,`selectable`,a)),draggable:Z(X(r,`draggable`,a)),code:Z(X(r,`code`,a)),whitespace:Z(X(r,`whitespace`,a)),linebreakReplacement:Z(X(r,`linebreakReplacement`,a)),defining:Z(X(r,`defining`,a)),isolating:Z(X(r,`isolating`,a)),attrs:Object.fromEntries(i.map(e=>[e.name,{default:e?.attribute?.default}]))}),s=Z(X(r,`parseHTML`,a));s&&(o.parseDOM=s.map(e=>Ml(e,i)));let c=X(r,`renderHTML`,a);c&&(o.toDOM=e=>c({node:e,HTMLAttributes:Ol(e,i)}));let l=X(r,`renderText`,a);return l&&(o.toText=l),[r.name,o]})),marks:Object.fromEntries(i.map(r=>{let i=n.filter(e=>e.type===r.name),a={name:r.name,options:r.options,storage:r.storage,editor:t},o=Nl({...e.reduce((e,t)=>{let n=X(t,`extendMarkSchema`,a);return{...e,...n?n(r):{}}},{}),inclusive:Z(X(r,`inclusive`,a)),excludes:Z(X(r,`excludes`,a)),group:Z(X(r,`group`,a)),spanning:Z(X(r,`spanning`,a)),code:Z(X(r,`code`,a)),attrs:Object.fromEntries(i.map(e=>[e.name,{default:e?.attribute?.default}]))}),s=Z(X(r,`parseHTML`,a));s&&(o.parseDOM=s.map(e=>Ml(e,i)));let c=X(r,`renderHTML`,a);return c&&(o.toDOM=e=>c({mark:e,HTMLAttributes:Ol(e,i)})),[r.name,o]}))})}function Fl(e,t){return t.nodes[e]||t.marks[e]||null}function Il(e,t){return Array.isArray(t)?t.some(t=>(typeof t==`string`?t:t.name)===e.name):t}function Ll(e,t){let n=tn.fromSchema(t).serializeFragment(e),r=document.implementation.createHTMLDocument().createElement(`div`);return r.appendChild(n),r.innerHTML}let Rl=(e,t=500)=>{let n=``,r=e.parentOffset;return e.parent.nodesBetween(Math.max(0,r-t),r,(e,t,i,a)=>{var o;let s=(o=e.type.spec).toText?.call(o,{node:e,pos:t,parent:i,index:a})||e.textContent||`%leaf%`;n+=e.isAtom&&!e.isText?s:s.slice(0,Math.max(0,r-t))}),n};function zl(e){return Object.prototype.toString.call(e)===`[object RegExp]`}var Bl=class{constructor(e){this.find=e.find,this.handler=e.handler}};let Vl=(e,t)=>{if(zl(t))return t.exec(e);let n=t(e);if(!n)return null;let r=[n.text];return r.index=n.index,r.input=e,r.data=n.data,n.replaceWith&&(n.text.includes(n.replaceWith)||console.warn(`[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".`),r.push(n.replaceWith)),r};function Hl(e){let{editor:t,from:n,to:r,text:i,rules:a,plugin:o}=e,{view:s}=t;if(s.composing)return!1;let c=s.state.doc.resolve(n);if(c.parent.type.spec.code||(c.nodeBefore||c.nodeAfter)?.marks.find(e=>e.type.spec.code))return!1;let l=!1,u=Rl(c)+i;return a.forEach(e=>{if(l)return;let a=Vl(u,e.find);if(!a)return;let c=s.state.tr,d=xl({state:s.state,transaction:c}),f={from:n-(a[0].length-i.length),to:r},{commands:p,chain:m,can:h}=new Sl({editor:t,state:d});e.handler({state:d,range:f,match:a,commands:p,chain:m,can:h})!==null&&c.steps.length&&(c.setMeta(o,{transform:c,from:n,to:r,text:i}),s.dispatch(c),l=!0)}),l}function Ul(e){let{editor:t,rules:n}=e,r=new zr({state:{init(){return null},apply(e,i,a){let o=e.getMeta(r);if(o)return o;let s=e.getMeta(`applyInputRules`);return s&&setTimeout(()=>{let{text:e}=s;e=typeof e==`string`?e:Ll(H.from(e),a.schema);let{from:i}=s,o=i+e.length;Hl({editor:t,from:i,to:o,text:e,rules:n,plugin:r})}),e.selectionSet||e.docChanged?null:i}},props:{handleTextInput(e,i,a,o){return Hl({editor:t,from:i,to:a,text:o,rules:n,plugin:r})},handleDOMEvents:{compositionend:e=>(setTimeout(()=>{let{$cursor:i}=e.state.selection;i&&Hl({editor:t,from:i.pos,to:i.pos,text:``,rules:n,plugin:r})}),!1)},handleKeyDown(e,i){if(i.key!==`Enter`)return!1;let{$cursor:a}=e.state.selection;return a?Hl({editor:t,from:a.pos,to:a.pos,text:`
`,rules:n,plugin:r}):!1}},isInputRules:!0});return r}function Wl(e){return Object.prototype.toString.call(e).slice(8,-1)}function Gl(e){return Wl(e)===`Object`&&e.constructor===Object&&Object.getPrototypeOf(e)===Object.prototype}function Kl(e,t){let n={...e};return Gl(e)&&Gl(t)&&Object.keys(t).forEach(r=>{Gl(t[r])&&Gl(e[r])?n[r]=Kl(e[r],t[r]):n[r]=t[r]}),n}var ql=class e{constructor(e={}){this.type=`mark`,this.name=`mark`,this.parent=null,this.child=null,this.config={name:this.name,defaultOptions:{}},this.config={...this.config,...e},this.name=this.config.name,e.defaultOptions&&Object.keys(e.defaultOptions).length>0&&console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`),this.options=this.config.defaultOptions,this.config.addOptions&&(this.options=Z(X(this,`addOptions`,{name:this.name}))),this.storage=Z(X(this,`addStorage`,{name:this.name,options:this.options}))||{}}static create(t={}){return new e(t)}configure(e={}){let t=this.extend({...this.config,addOptions:()=>Kl(this.options,e)});return t.name=this.name,t.parent=this.parent,t}extend(t={}){let n=new e(t);return n.parent=this,this.child=n,n.name=t.name?t.name:n.parent.name,t.defaultOptions&&Object.keys(t.defaultOptions).length>0&&console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${n.name}".`),n.options=Z(X(n,`addOptions`,{name:n.name})),n.storage=Z(X(n,`addStorage`,{name:n.name,options:n.options})),n}static handleExit({editor:e,mark:t}){let{tr:n}=e.state,r=e.state.selection.$from;if(r.pos===r.end()){let i=r.marks();if(!i.find(e=>e?.type.name===t.name))return!1;let a=i.find(e=>e?.type.name===t.name);return a&&n.removeStoredMark(a),n.insertText(` `,r.pos),e.view.dispatch(n),!0}return!1}};function Jl(e){return typeof e==`number`}var Yl=class{constructor(e){this.find=e.find,this.handler=e.handler}};let Xl=(e,t,n)=>{if(zl(t))return[...e.matchAll(t)];let r=t(e,n);return r?r.map(t=>{let n=[t.text];return n.index=t.index,n.input=e,n.data=t.data,t.replaceWith&&(t.text.includes(t.replaceWith)||console.warn(`[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".`),n.push(t.replaceWith)),n}):[]};function Zl(e){let{editor:t,state:n,from:r,to:i,rule:a,pasteEvent:o,dropEvent:s}=e,{commands:c,chain:l,can:u}=new Sl({editor:t,state:n}),d=[];return n.doc.nodesBetween(r,i,(e,t)=>{if(!e.isTextblock||e.type.spec.code)return;let f=Math.max(r,t),p=Math.min(i,t+e.content.size),m=e.textBetween(f-t,p-t,void 0,`￼`);Xl(m,a.find,o).forEach(e=>{if(e.index===void 0)return;let t=f+e.index+1,r=t+e[0].length,i={from:n.tr.mapping.map(t),to:n.tr.mapping.map(r)},p=a.handler({state:n,range:i,match:e,commands:c,chain:l,can:u,pasteEvent:o,dropEvent:s});d.push(p)})}),d.every(e=>e!==null)}let Ql=null,$l=e=>{var t;let n=new ClipboardEvent(`paste`,{clipboardData:new DataTransfer});return(t=n.clipboardData)==null||t.setData(`text/html`,e),n};function eu(e){let{editor:t,rules:n}=e,r=null,i=!1,a=!1,o=typeof ClipboardEvent<`u`?new ClipboardEvent(`paste`):null,s;try{s=typeof DragEvent<`u`?new DragEvent(`drop`):null}catch{s=null}let c=({state:e,from:n,to:r,rule:i,pasteEvt:a})=>{let c=e.tr,l=xl({state:e,transaction:c});if(Zl({editor:t,state:l,from:Math.max(n-1,0),to:r.b-1,rule:i,pasteEvent:a,dropEvent:s})&&c.steps.length){try{s=typeof DragEvent<`u`?new DragEvent(`drop`):null}catch{s=null}return o=typeof ClipboardEvent<`u`?new ClipboardEvent(`paste`):null,c}};return n.map(e=>new zr({view(e){let n=n=>{r=e.dom.parentElement?.contains(n.target)?e.dom.parentElement:null,r&&(Ql=t)},i=()=>{Ql&&=null};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragend`,i),{destroy(){window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragend`,i)}}},props:{handleDOMEvents:{drop:(e,t)=>{if(a=r===e.dom.parentElement,s=t,!a){let e=Ql;e?.isEditable&&setTimeout(()=>{let t=e.state.selection;t&&e.commands.deleteRange({from:t.from,to:t.to})},10)}return!1},paste:(e,t)=>{let n=t.clipboardData?.getData(`text/html`);return o=t,i=!!n?.includes(`data-pm-slice`),!1}}},appendTransaction:(t,n,r)=>{let s=t[0],l=s.getMeta(`uiEvent`)===`paste`&&!i,u=s.getMeta(`uiEvent`)===`drop`&&!a,d=s.getMeta(`applyPasteRules`),f=!!d;if(!l&&!u&&!f)return;if(f){let{text:t}=d;t=typeof t==`string`?t:Ll(H.from(t),r.schema);let{from:n}=d,i=n+t.length,a=$l(t);return c({rule:e,state:r,from:n,to:{b:i},pasteEvt:a})}let p=n.doc.content.findDiffStart(r.doc.content),m=n.doc.content.findDiffEnd(r.doc.content);if(Jl(p)&&m&&p!==m.b)return c({rule:e,state:r,from:p,to:m,pasteEvt:o})}}))}function tu(e){let t=e.filter((t,n)=>e.indexOf(t)!==n);return Array.from(new Set(t))}var nu=class e{constructor(t,n){this.splittableMarks=[],this.editor=n,this.extensions=e.resolve(t),this.schema=Pl(this.extensions,n),this.setupExtensions()}static resolve(t){let n=e.sort(e.flatten(t)),r=tu(n.map(e=>e.name));return r.length&&console.warn(`[tiptap warn]: Duplicate extension names found: [${r.map(e=>`'${e}'`).join(`, `)}]. This can lead to issues.`),n}static flatten(e){return e.map(e=>{let t=X(e,`addExtensions`,{name:e.name,options:e.options,storage:e.storage});return t?[e,...this.flatten(t())]:e}).flat(10)}static sort(e){return e.sort((e,t)=>{let n=X(e,`priority`)||100,r=X(t,`priority`)||100;return n>r?-1:+(n<r)})}get commands(){return this.extensions.reduce((e,t)=>{let n=X(t,`addCommands`,{name:t.name,options:t.options,storage:t.storage,editor:this.editor,type:Fl(t.name,this.schema)});return n?{...e,...n()}:e},{})}get plugins(){let{editor:t}=this,n=e.sort([...this.extensions].reverse()),r=[],i=[],a=n.map(e=>{let n={name:e.name,options:e.options,storage:e.storage,editor:t,type:Fl(e.name,this.schema)},a=[],o=X(e,`addKeyboardShortcuts`,n),s={};if(e.type===`mark`&&X(e,`exitable`,n)&&(s.ArrowRight=()=>ql.handleExit({editor:t,mark:e})),o){let e=Object.fromEntries(Object.entries(o()).map(([e,n])=>[e,()=>n({editor:t})]));s={...s,...e}}let c=Oc(s);a.push(c);let l=X(e,`addInputRules`,n);Il(e,t.options.enableInputRules)&&l&&r.push(...l());let u=X(e,`addPasteRules`,n);Il(e,t.options.enablePasteRules)&&u&&i.push(...u());let d=X(e,`addProseMirrorPlugins`,n);if(d){let e=d();a.push(...e)}return a}).flat();return[Ul({editor:t,rules:r}),...eu({editor:t,rules:i}),...a]}get attributes(){return Tl(this.extensions)}get nodeViews(){let{editor:e}=this,{nodeExtensions:t}=wl(this.extensions);return Object.fromEntries(t.filter(e=>!!X(e,`addNodeView`)).map(t=>{let n=this.attributes.filter(e=>e.type===t.name),r=X(t,`addNodeView`,{name:t.name,options:t.options,storage:t.storage,editor:e,type:El(t.name,this.schema)});return r?[t.name,(i,a,o,s,c)=>{let l=Ol(i,n);return r()({node:i,view:a,getPos:o,decorations:s,innerDecorations:c,editor:e,extension:t,HTMLAttributes:l})}]:[]}))}setupExtensions(){this.extensions.forEach(e=>{this.editor.extensionStorage[e.name]=e.storage;let t={name:e.name,options:e.options,storage:e.storage,editor:this.editor,type:Fl(e.name,this.schema)};e.type===`mark`&&(Z(X(e,`keepOnSplit`,t))??!0)&&this.splittableMarks.push(e.name);let n=X(e,`onBeforeCreate`,t),r=X(e,`onCreate`,t),i=X(e,`onUpdate`,t),a=X(e,`onSelectionUpdate`,t),o=X(e,`onTransaction`,t),s=X(e,`onFocus`,t),c=X(e,`onBlur`,t),l=X(e,`onDestroy`,t);n&&this.editor.on(`beforeCreate`,n),r&&this.editor.on(`create`,r),i&&this.editor.on(`update`,i),a&&this.editor.on(`selectionUpdate`,a),o&&this.editor.on(`transaction`,o),s&&this.editor.on(`focus`,s),c&&this.editor.on(`blur`,c),l&&this.editor.on(`destroy`,l)})}},ru=class e{constructor(e={}){this.type=`extension`,this.name=`extension`,this.parent=null,this.child=null,this.config={name:this.name,defaultOptions:{}},this.config={...this.config,...e},this.name=this.config.name,e.defaultOptions&&Object.keys(e.defaultOptions).length>0&&console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`),this.options=this.config.defaultOptions,this.config.addOptions&&(this.options=Z(X(this,`addOptions`,{name:this.name}))),this.storage=Z(X(this,`addStorage`,{name:this.name,options:this.options}))||{}}static create(t={}){return new e(t)}configure(e={}){let t=this.extend({...this.config,addOptions:()=>Kl(this.options,e)});return t.name=this.name,t.parent=this.parent,t}extend(t={}){let n=new e({...this.config,...t});return n.parent=this,this.child=n,n.name=t.name?t.name:n.parent.name,t.defaultOptions&&Object.keys(t.defaultOptions).length>0&&console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${n.name}".`),n.options=Z(X(n,`addOptions`,{name:n.name})),n.storage=Z(X(n,`addStorage`,{name:n.name,options:n.options})),n}};function iu(e,t,n){let{from:r,to:i}=t,{blockSeparator:a=`

`,textSerializers:o={}}=n||{},s=``;return e.nodesBetween(r,i,(e,n,c,l)=>{e.isBlock&&n>r&&(s+=a);let u=o?.[e.type.name];if(u)return c&&(s+=u({node:e,pos:n,parent:c,index:l,range:t})),!1;e.isText&&(s+=(e?.text)?.slice(Math.max(r,n)-n,i-n))}),s}function au(e){return Object.fromEntries(Object.entries(e.nodes).filter(([,e])=>e.spec.toText).map(([e,t])=>[e,t.spec.toText]))}let ou=ru.create({name:`clipboardTextSerializer`,addOptions(){return{blockSeparator:void 0}},addProseMirrorPlugins(){return[new zr({key:new Hr(`clipboardTextSerializer`),props:{clipboardTextSerializer:()=>{let{editor:e}=this,{state:t,schema:n}=e,{doc:r,selection:i}=t,{ranges:a}=i,o=Math.min(...a.map(e=>e.$from.pos)),s=Math.max(...a.map(e=>e.$to.pos)),c=au(n);return iu(r,{from:o,to:s},{...this.options.blockSeparator===void 0?{}:{blockSeparator:this.options.blockSeparator},textSerializers:c})}}})]}}),su=()=>({editor:e,view:t})=>(requestAnimationFrame(()=>{var n;e.isDestroyed||(t.dom.blur(),(n=window==null?void 0:window.getSelection())==null||n.removeAllRanges())}),!0),cu=(e=!1)=>({commands:t})=>t.setContent(``,e),lu=()=>({state:e,tr:t,dispatch:n})=>{let{selection:r}=t,{ranges:i}=r;return n&&i.forEach(({$from:n,$to:r})=>{e.doc.nodesBetween(n.pos,r.pos,(e,n)=>{if(e.type.isText)return;let{doc:r,mapping:i}=t,a=r.resolve(i.map(n)),o=r.resolve(i.map(n+e.nodeSize)),s=a.blockRange(o);if(!s)return;let c=Fn(s);if(e.type.isTextblock){let{defaultType:e}=a.parent.contentMatchAt(a.index());t.setNodeMarkup(s.start,e)}(c||c===0)&&t.lift(s,c)})}),!0},uu=e=>t=>e(t),du=()=>({state:e,dispatch:t})=>Yc(e,t),fu=(e,t)=>({editor:n,tr:r})=>{let{state:i}=n,a=i.doc.slice(e.from,e.to);r.deleteRange(e.from,e.to);let o=r.mapping.map(t);return r.insert(o,a.content),r.setSelection(new q(r.doc.resolve(Math.max(o-1,0)))),!0},pu=()=>({tr:e,dispatch:t})=>{let{selection:n}=e,r=n.$anchor.node();if(r.content.size>0)return!1;let i=e.selection.$anchor;for(let n=i.depth;n>0;--n)if(i.node(n).type===r.type){if(t){let t=i.before(n),r=i.after(n);e.delete(t,r).scrollIntoView()}return!0}return!1},mu=e=>({tr:t,state:n,dispatch:r})=>{let i=El(e,n.schema),a=t.selection.$anchor;for(let e=a.depth;e>0;--e)if(a.node(e).type===i){if(r){let n=a.before(e),r=a.after(e);t.delete(n,r).scrollIntoView()}return!0}return!1},hu=e=>({tr:t,dispatch:n})=>{let{from:r,to:i}=e;return n&&t.delete(r,i),!0},gu=()=>({state:e,dispatch:t})=>Ac(e,t),_u=()=>({commands:e})=>e.keyboardShortcut(`Enter`),vu=()=>({state:e,dispatch:t})=>Jc(e,t);function yu(e,t,n={strict:!0}){let r=Object.keys(t);return!r.length||r.every(r=>n.strict?t[r]===e[r]:zl(t[r])?t[r].test(e[r]):t[r]===e[r])}function bu(e,t,n={}){return e.find(e=>e.type===t&&yu(Object.fromEntries(Object.keys(n).map(t=>[t,e.attrs[t]])),n))}function xu(e,t,n={}){return!!bu(e,t,n)}function Su(e,t,n){if(!e||!t)return;let r=e.parent.childAfter(e.parentOffset);if(r.node&&r.node.marks.some(e=>e.type===t)||(r=e.parent.childBefore(e.parentOffset)),!r.node||!r.node.marks.some(e=>e.type===t)||(n||=r.node.marks[0]?.attrs,!bu([...r.node.marks],t,n)))return;let i=r.index,a=e.start()+r.offset,o=i+1,s=a+r.node.nodeSize;for(;i>0&&xu([...e.parent.child(i-1).marks],t,n);)--i,a-=e.parent.child(i).nodeSize;for(;o<e.parent.childCount&&xu([...e.parent.child(o).marks],t,n);)s+=e.parent.child(o).nodeSize,o+=1;return{from:a,to:s}}function Cu(e,t){if(typeof e==`string`){if(!t.marks[e])throw Error(`There is no mark type named '${e}'. Maybe you forgot to add the extension?`);return t.marks[e]}return e}let wu=(e,t={})=>({tr:n,state:r,dispatch:i})=>{let a=Cu(e,r.schema),{doc:o,selection:s}=n,{$from:c,from:l,to:u}=s;if(i){let e=Su(c,a,t);if(e&&e.from<=l&&e.to>=u){let t=q.create(o,e.from,e.to);n.setSelection(t)}}return!0},Tu=e=>t=>{let n=typeof e==`function`?e(t):e;for(let e=0;e<n.length;e+=1)if(n[e](t))return!0;return!1};function Eu(e){return e instanceof q}function Du(e=0,t=0,n=0){return Math.min(Math.max(e,t),n)}function Ou(e,t=null){if(!t)return null;let n=K.atStart(e),r=K.atEnd(e);if(t===`start`||t===!0)return n;if(t===`end`)return r;let i=n.from,a=r.to;return t===`all`?q.create(e,Du(0,i,a),Du(e.content.size,i,a)):q.create(e,Du(t,i,a),Du(t,i,a))}function ku(){return navigator.platform===`Android`||/android/i.test(navigator.userAgent)}function Au(){return[`iPad Simulator`,`iPhone Simulator`,`iPod Simulator`,`iPad`,`iPhone`,`iPod`].includes(navigator.platform)||navigator.userAgent.includes(`Mac`)&&`ontouchend`in document}function ju(){return typeof navigator<`u`&&/^((?!chrome|android).)*safari/i.test(navigator.userAgent)}let Mu=(e=null,t={})=>({editor:n,view:r,tr:i,dispatch:a})=>{t={scrollIntoView:!0,...t};let o=()=>{(Au()||ku())&&r.dom.focus(),requestAnimationFrame(()=>{n.isDestroyed||(r.focus(),ju()&&!Au()&&!ku()&&r.dom.focus({preventScroll:!0}))})};if(r.hasFocus()&&e===null||e===!1)return!0;if(a&&e===null&&!Eu(n.state.selection))return o(),!0;let s=Ou(i.doc,e)||n.state.selection,c=n.state.selection.eq(s);return a&&(c||i.setSelection(s),c&&i.storedMarks&&i.setStoredMarks(i.storedMarks),o()),!0},Nu=(e,t)=>n=>e.every((e,r)=>t(e,{...n,index:r})),Pu=(e,t)=>({tr:n,commands:r})=>r.insertContentAt({from:n.selection.from,to:n.selection.to},e,t),Fu=e=>{let t=e.childNodes;for(let n=t.length-1;n>=0;--n){let r=t[n];r.nodeType===3&&r.nodeValue&&/^(\n\s\s|\n)$/.test(r.nodeValue)?e.removeChild(r):r.nodeType===1&&Fu(r)}return e};function Iu(e){let t=`<body>${e}</body>`,n=new window.DOMParser().parseFromString(t,`text/html`).body;return Fu(n)}function Lu(e,t,n){if(e instanceof G||e instanceof H)return e;n={slice:!0,parseOptions:{},...n};let r=typeof e==`object`&&!!e,i=typeof e==`string`;if(r)try{if(Array.isArray(e)&&e.length>0)return H.fromArray(e.map(e=>t.nodeFromJSON(e)));let r=t.nodeFromJSON(e);return n.errorOnInvalidContent&&r.check(),r}catch(r){if(n.errorOnInvalidContent)throw Error(`[tiptap error]: Invalid JSON content`,{cause:r});return console.warn(`[tiptap warn]: Invalid content.`,`Passed value:`,e,`Error:`,r),Lu(``,t,n)}if(i){if(n.errorOnInvalidContent){let r=!1,i=``,a=new Bt({topNode:t.spec.topNode,marks:t.spec.marks,nodes:t.spec.nodes.append({__tiptap__private__unknown__catch__all__node:{content:`inline*`,group:`block`,parseDOM:[{tag:`*`,getAttrs:e=>(r=!0,i=typeof e==`string`?e:e.outerHTML,null)}]}})});if(n.slice?Wt.fromSchema(a).parseSlice(Iu(e),n.parseOptions):Wt.fromSchema(a).parse(Iu(e),n.parseOptions),n.errorOnInvalidContent&&r)throw Error(`[tiptap error]: Invalid HTML content`,{cause:Error(`Invalid element found: ${i}`)})}let r=Wt.fromSchema(t);return n.slice?r.parseSlice(Iu(e),n.parseOptions).content:r.parse(Iu(e),n.parseOptions)}return Lu(``,t,n)}function Ru(e,t,n){let r=e.steps.length-1;if(r<t)return;let i=e.steps[r];if(!(i instanceof On||i instanceof kn))return;let a=e.mapping.maps[r],o=0;a.forEach((e,t,n,r)=>{o===0&&(o=r)}),e.setSelection(K.near(e.doc.resolve(o),n))}let zu=e=>!(`type`in e),Bu=(e,t,n)=>({tr:r,dispatch:i,editor:a})=>{if(i){n={parseOptions:a.options.parseOptions,updateSelection:!0,applyInputRules:!1,applyPasteRules:!1,...n};let i,o=e=>{a.emit(`contentError`,{editor:a,error:e,disableCollaboration:()=>{a.storage.collaboration&&(a.storage.collaboration.isDisabled=!0)}})},s={preserveWhitespace:`full`,...n.parseOptions};if(!n.errorOnInvalidContent&&!a.options.enableContentCheck&&a.options.emitContentError)try{Lu(t,a.schema,{parseOptions:s,errorOnInvalidContent:!0})}catch(e){o(e)}try{i=Lu(t,a.schema,{parseOptions:s,errorOnInvalidContent:n.errorOnInvalidContent??a.options.enableContentCheck})}catch(e){return o(e),!1}let{from:c,to:l}=typeof e==`number`?{from:e,to:e}:{from:e.from,to:e.to},u=!0,d=!0;if((zu(i)?i:[i]).forEach(e=>{e.check(),u=u?e.isText&&e.marks.length===0:!1,d=d?e.isBlock:!1}),c===l&&d){let{parent:e}=r.doc.resolve(c);e.isTextblock&&!e.type.spec.code&&!e.childCount&&(--c,l+=1)}let f;if(u){if(Array.isArray(t))f=t.map(e=>e.text||``).join(``);else if(t instanceof H){let e=``;t.forEach(t=>{t.text&&(e+=t.text)}),f=e}else f=typeof t==`object`&&t&&t.text?t.text:t;r.insertText(f,c,l)}else f=i,r.replaceWith(c,l,f);n.updateSelection&&Ru(r,r.steps.length-1,-1),n.applyInputRules&&r.setMeta(`applyInputRules`,{from:c,text:f}),n.applyPasteRules&&r.setMeta(`applyPasteRules`,{from:c,text:f})}return!0},Vu=()=>({state:e,dispatch:t})=>Uc(e,t),Hu=()=>({state:e,dispatch:t})=>Wc(e,t),Uu=()=>({state:e,dispatch:t})=>Mc(e,t),Wu=()=>({state:e,dispatch:t})=>Bc(e,t),Gu=()=>({state:e,dispatch:t,tr:n})=>{try{let r=Qn(e.doc,e.selection.$from.pos,-1);return r!=null&&(n.join(r,2),t&&t(n),!0)}catch{return!1}},Ku=()=>({state:e,dispatch:t,tr:n})=>{try{let r=Qn(e.doc,e.selection.$from.pos,1);return r!=null&&(n.join(r,2),t&&t(n),!0)}catch{return!1}},qu=()=>({state:e,dispatch:t})=>Nc(e,t),Ju=()=>({state:e,dispatch:t})=>Pc(e,t);function Yu(){return typeof navigator<`u`&&/Mac/.test(navigator.platform)}function Xu(e){let t=e.split(/-(?!$)/),n=t[t.length-1];n===`Space`&&(n=` `);let r,i,a,o;for(let e=0;e<t.length-1;e+=1){let n=t[e];if(/^(cmd|meta|m)$/i.test(n))o=!0;else if(/^a(lt)?$/i.test(n))r=!0;else if(/^(c|ctrl|control)$/i.test(n))i=!0;else if(/^s(hift)?$/i.test(n))a=!0;else if(/^mod$/i.test(n))Au()||Yu()?o=!0:i=!0;else throw Error(`Unrecognized modifier name: ${n}`)}return r&&(n=`Alt-${n}`),i&&(n=`Ctrl-${n}`),o&&(n=`Meta-${n}`),a&&(n=`Shift-${n}`),n}let Zu=e=>({editor:t,view:n,tr:r,dispatch:i})=>{let a=Xu(e).split(/-(?!$)/),o=a.find(e=>![`Alt`,`Ctrl`,`Meta`,`Shift`].includes(e)),s=new KeyboardEvent(`keydown`,{key:o===`Space`?` `:o,altKey:a.includes(`Alt`),ctrlKey:a.includes(`Ctrl`),metaKey:a.includes(`Meta`),shiftKey:a.includes(`Shift`),bubbles:!0,cancelable:!0});return t.captureTransaction(()=>{n.someProp(`handleKeyDown`,e=>e(n,s))})?.steps.forEach(e=>{let t=e.map(r.mapping);t&&i&&r.maybeStep(t)}),!0};function Qu(e,t,n={}){let{from:r,to:i,empty:a}=e.selection,o=t?El(t,e.schema):null,s=[];e.doc.nodesBetween(r,i,(e,t)=>{if(e.isText)return;let n=Math.max(r,t),a=Math.min(i,t+e.nodeSize);s.push({node:e,from:n,to:a})});let c=i-r,l=s.filter(e=>!o||o.name===e.node.type.name).filter(e=>yu(e.node.attrs,n,{strict:!1}));return a?!!l.length:l.reduce((e,t)=>e+t.to-t.from,0)>=c}let $u=(e,t={})=>({state:n,dispatch:r})=>Qu(n,El(e,n.schema),t)?Gc(n,r):!1,ed=()=>({state:e,dispatch:t})=>Xc(e,t),td=e=>({state:t,dispatch:n})=>_l(El(e,t.schema))(t,n),nd=()=>({state:e,dispatch:t})=>Kc(e,t);function rd(e,t){return t.nodes[e]?`node`:t.marks[e]?`mark`:null}function id(e,t){let n=typeof t==`string`?[t]:t;return Object.keys(e).reduce((t,r)=>(n.includes(r)||(t[r]=e[r]),t),{})}let ad=(e,t)=>({tr:n,state:r,dispatch:i})=>{let a=null,o=null,s=rd(typeof e==`string`?e:e.name,r.schema);return s?(s===`node`&&(a=El(e,r.schema)),s===`mark`&&(o=Cu(e,r.schema)),i&&n.selection.ranges.forEach(e=>{r.doc.nodesBetween(e.$from.pos,e.$to.pos,(e,r)=>{a&&a===e.type&&n.setNodeMarkup(r,void 0,id(e.attrs,t)),o&&e.marks.length&&e.marks.forEach(i=>{o===i.type&&n.addMark(r,r+e.nodeSize,o.create(id(i.attrs,t)))})})}),!0):!1},od=()=>({tr:e,dispatch:t})=>(t&&e.scrollIntoView(),!0),sd=()=>({tr:e,dispatch:t})=>{if(t){let t=new Or(e.doc);e.setSelection(t)}return!0},cd=()=>({state:e,dispatch:t})=>Lc(e,t),ld=()=>({state:e,dispatch:t})=>Vc(e,t),ud=()=>({state:e,dispatch:t})=>$c(e,t),dd=()=>({state:e,dispatch:t})=>al(e,t),fd=()=>({state:e,dispatch:t})=>il(e,t);function pd(e,t,n={},r={}){return Lu(e,t,{slice:!1,parseOptions:n,errorOnInvalidContent:r.errorOnInvalidContent})}let md=(e,t=!1,n={},r={})=>({editor:i,tr:a,dispatch:o,commands:s})=>{let{doc:c}=a;if(n.preserveWhitespace!==`full`){let s=pd(e,i.schema,n,{errorOnInvalidContent:r.errorOnInvalidContent??i.options.enableContentCheck});return o&&a.replaceWith(0,c.content.size,s).setMeta(`preventUpdate`,!t),!0}return o&&a.setMeta(`preventUpdate`,!t),s.insertContentAt({from:0,to:c.content.size},e,{parseOptions:n,errorOnInvalidContent:r.errorOnInvalidContent??i.options.enableContentCheck})};function hd(e,t){let n=Cu(t,e.schema),{from:r,to:i,empty:a}=e.selection,o=[];a?(e.storedMarks&&o.push(...e.storedMarks),o.push(...e.selection.$head.marks())):e.doc.nodesBetween(r,i,e=>{o.push(...e.marks)});let s=o.find(e=>e.type.name===n.name);return s?{...s.attrs}:{}}function gd(e,t){let n=new xr(e);return t.forEach(e=>{e.steps.forEach(e=>{n.step(e)})}),n}function _d(e){for(let t=0;t<e.edgeCount;t+=1){let{type:n}=e.edge(t);if(n.isTextblock&&!n.hasRequiredAttrs())return n}return null}function vd(e,t,n){let r=[];return e.nodesBetween(t.from,t.to,(e,t)=>{n(e)&&r.push({node:e,pos:t})}),r}function yd(e,t){for(let n=e.depth;n>0;--n){let r=e.node(n);if(t(r))return{pos:n>0?e.before(n):0,start:e.start(n),depth:n,node:r}}}function bd(e){return t=>yd(t.$from,e)}function xd(e,t){return iu(e,{from:0,to:e.content.size},t)}function Sd(e,t){let n=El(t,e.schema),{from:r,to:i}=e.selection,a=[];e.doc.nodesBetween(r,i,e=>{a.push(e)});let o=a.reverse().find(e=>e.type.name===n.name);return o?{...o.attrs}:{}}function Cd(e,t){let n=rd(typeof t==`string`?t:t.name,e.schema);return n===`node`?Sd(e,t):n===`mark`?hd(e,t):{}}function wd(e,t=JSON.stringify){let n={};return e.filter(e=>{let r=t(e);return Object.prototype.hasOwnProperty.call(n,r)?!1:n[r]=!0})}function Td(e){let t=wd(e);return t.length===1?t:t.filter((e,n)=>!t.filter((e,t)=>t!==n).some(t=>e.oldRange.from>=t.oldRange.from&&e.oldRange.to<=t.oldRange.to&&e.newRange.from>=t.newRange.from&&e.newRange.to<=t.newRange.to))}function Ed(e){let{mapping:t,steps:n}=e,r=[];return t.maps.forEach((e,i)=>{let a=[];if(e.ranges.length)e.forEach((e,t)=>{a.push({from:e,to:t})});else{let{from:e,to:t}=n[i];if(e===void 0||t===void 0)return;a.push({from:e,to:t})}a.forEach(({from:e,to:n})=>{let a=t.slice(i).map(e,-1),o=t.slice(i).map(n),s=t.invert().map(a,-1),c=t.invert().map(o);r.push({oldRange:{from:s,to:c},newRange:{from:a,to:o}})})}),Td(r)}function Dd(e,t,n){let r=[];return e===t?n.resolve(e).marks().forEach(t=>{let i=Su(n.resolve(e),t.type);i&&r.push({mark:t,...i})}):n.nodesBetween(e,t,(e,t)=>{e&&e?.nodeSize!==void 0&&r.push(...e.marks.map(n=>({from:t,to:t+e.nodeSize,mark:n})))}),r}function Od(e,t,n){return Object.fromEntries(Object.entries(n).filter(([n])=>{let r=e.find(e=>e.type===t&&e.name===n);return r?r.attribute.keepOnSplit:!1}))}function kd(e,t,n={}){let{empty:r,ranges:i}=e.selection,a=t?Cu(t,e.schema):null;if(r)return!!(e.storedMarks||e.selection.$from.marks()).filter(e=>!a||a.name===e.type.name).find(e=>yu(e.attrs,n,{strict:!1}));let o=0,s=[];if(i.forEach(({$from:t,$to:n})=>{let r=t.pos,i=n.pos;e.doc.nodesBetween(r,i,(e,t)=>{if(!e.isText&&!e.marks.length)return;let n=Math.max(r,t),a=Math.min(i,t+e.nodeSize),c=a-n;o+=c,s.push(...e.marks.map(e=>({mark:e,from:n,to:a})))})}),o===0)return!1;let c=s.filter(e=>!a||a.name===e.mark.type.name).filter(e=>yu(e.mark.attrs,n,{strict:!1})).reduce((e,t)=>e+t.to-t.from,0),l=s.filter(e=>!a||e.mark.type!==a&&e.mark.type.excludes(a)).reduce((e,t)=>e+t.to-t.from,0);return(c>0?c+l:c)>=o}function Ad(e,t,n={}){if(!t)return Qu(e,null,n)||kd(e,null,n);let r=rd(t,e.schema);return r===`node`?Qu(e,t,n):r===`mark`&&kd(e,t,n)}function jd(e,t){let{nodeExtensions:n}=wl(t),r=n.find(t=>t.name===e);if(!r)return!1;let i=Z(X(r,`group`,{name:r.name,options:r.options,storage:r.storage}));return typeof i==`string`&&i.split(` `).includes(`list`)}function Md(e,{checkChildren:t=!0,ignoreWhitespace:n=!1}={}){if(n){if(e.type.name===`hardBreak`)return!0;if(e.isText)return/^\s*$/m.test(e.text??``)}if(e.isText)return!e.text;if(e.isAtom||e.isLeaf)return!1;if(e.content.childCount===0)return!0;if(t){let r=!0;return e.content.forEach(e=>{r!==!1&&(Md(e,{ignoreWhitespace:n,checkChildren:t})||(r=!1))}),r}return!1}function Nd(e){return e instanceof J}function Pd(e,t,n){let{selection:r}=t,i=null;if(Eu(r)&&(i=r.$cursor),i){let t=e.storedMarks??i.marks();return!!n.isInSet(t)||!t.some(e=>e.type.excludes(n))}let{ranges:a}=r;return a.some(({$from:t,$to:r})=>{let i=t.depth===0&&e.doc.inlineContent&&e.doc.type.allowsMarkType(n);return e.doc.nodesBetween(t.pos,r.pos,(e,t,r)=>{if(i)return!1;if(e.isInline){let t=!r||r.type.allowsMarkType(n),a=!!n.isInSet(e.marks)||!e.marks.some(e=>e.type.excludes(n));i=t&&a}return!i}),i})}let Fd=(e,t={})=>({tr:n,state:r,dispatch:i})=>{let{selection:a}=n,{empty:o,ranges:s}=a,c=Cu(e,r.schema);if(i){if(o){let e=hd(r,c);n.addStoredMark(c.create({...e,...t}))}else s.forEach(e=>{let i=e.$from.pos,a=e.$to.pos;r.doc.nodesBetween(i,a,(e,r)=>{let o=Math.max(r,i),s=Math.min(r+e.nodeSize,a);e.marks.find(e=>e.type===c)?e.marks.forEach(e=>{c===e.type&&n.addMark(o,s,c.create({...e.attrs,...t}))}):n.addMark(o,s,c.create(t))})})}return Pd(r,n,c)},Id=(e,t)=>({tr:n})=>(n.setMeta(e,t),!0),Ld=(e,t={})=>({state:n,dispatch:r,chain:i})=>{let a=El(e,n.schema),o;return n.selection.$anchor.sameParent(n.selection.$head)&&(o=n.selection.$anchor.parent.attrs),a.isTextblock?i().command(({commands:e})=>sl(a,{...o,...t})(n)?!0:e.clearNodes()).command(({state:e})=>sl(a,{...o,...t})(e,r)).run():(console.warn(`[tiptap warn]: Currently "setNode()" only supports text block nodes.`),!1)},Rd=e=>({tr:t,dispatch:n})=>{if(n){let{doc:n}=t,r=Du(e,0,n.content.size),i=J.create(n,r);t.setSelection(i)}return!0},zd=e=>({tr:t,dispatch:n})=>{if(n){let{doc:n}=t,{from:r,to:i}=typeof e==`number`?{from:e,to:e}:e,a=q.atStart(n).from,o=q.atEnd(n).to,s=Du(r,a,o),c=Du(i,a,o),l=q.create(n,s,c);t.setSelection(l)}return!0},Bd=e=>({state:t,dispatch:n})=>bl(El(e,t.schema))(t,n);function Vd(e,t){let n=e.storedMarks||e.selection.$to.parentOffset&&e.selection.$from.marks();if(n){let r=n.filter(e=>t?.includes(e.type.name));e.tr.ensureMarks(r)}}let Hd=({keepMarks:e=!0}={})=>({tr:t,state:n,dispatch:r,editor:i})=>{let{selection:a,doc:o}=t,{$from:s,$to:c}=a,l=Od(i.extensionManager.attributes,s.node().type.name,s.node().attrs);if(a instanceof J&&a.node.isBlock)return!s.parentOffset||!qn(o,s.pos)?!1:(r&&(e&&Vd(n,i.extensionManager.splittableMarks),t.split(s.pos).scrollIntoView()),!0);if(!s.parent.isBlock)return!1;let u=c.parentOffset===c.parent.content.size,d=s.depth===0?void 0:_d(s.node(-1).contentMatchAt(s.indexAfter(-1))),f=u&&d?[{type:d,attrs:l}]:void 0,p=qn(t.doc,t.mapping.map(s.pos),1,f);if(!f&&!p&&qn(t.doc,t.mapping.map(s.pos),1,d?[{type:d}]:void 0)&&(p=!0,f=d?[{type:d,attrs:l}]:void 0),r){if(p&&(a instanceof q&&t.deleteSelection(),t.split(t.mapping.map(s.pos),1,f),d&&!u&&!s.parentOffset&&s.parent.type!==d)){let e=t.mapping.map(s.before()),n=t.doc.resolve(e);s.node(-1).canReplaceWith(n.index(),n.index()+1,d)&&t.setNodeMarkup(t.mapping.map(s.before()),d)}e&&Vd(n,i.extensionManager.splittableMarks),t.scrollIntoView()}return p},Ud=(e,t={})=>({tr:n,state:r,dispatch:i,editor:a})=>{let o=El(e,r.schema),{$from:s,$to:c}=r.selection,l=r.selection.node;if(l&&l.isBlock||s.depth<2||!s.sameParent(c))return!1;let u=s.node(-1);if(u.type!==o)return!1;let d=a.extensionManager.attributes;if(s.parent.content.size===0&&s.node(-1).childCount===s.indexAfter(-1)){if(s.depth===2||s.node(-3).type!==o||s.index(-2)!==s.node(-2).childCount-1)return!1;if(i){let e=H.empty,r=s.index(-1)?1:s.index(-2)?2:3;for(let t=s.depth-r;t>=s.depth-3;--t)e=H.from(s.node(t).copy(e));let i=s.indexAfter(-1)<s.node(-2).childCount?1:s.indexAfter(-2)<s.node(-3).childCount?2:3,a={...Od(d,s.node().type.name,s.node().attrs),...t},c=o.contentMatch.defaultType?.createAndFill(a)||void 0;e=e.append(H.from(o.createAndFill(null,c)||void 0));let l=s.before(s.depth-(r-1));n.replace(l,s.after(-i),new W(e,4-r,0));let u=-1;n.doc.nodesBetween(l,n.doc.content.size,(e,t)=>{if(u>-1)return!1;e.isTextblock&&e.content.size===0&&(u=t+1)}),u>-1&&n.setSelection(q.near(n.doc.resolve(u))),n.scrollIntoView()}return!0}let f=c.pos===s.end()?u.contentMatchAt(0).defaultType:null,p={...Od(d,u.type.name,u.attrs),...t},m={...Od(d,s.node().type.name,s.node().attrs),...t};n.delete(s.pos,c.pos);let h=f?[{type:o,attrs:p},{type:f,attrs:m}]:[{type:o,attrs:p}];if(!qn(n.doc,s.pos,2))return!1;if(i){let{selection:e,storedMarks:t}=r,{splittableMarks:o}=a.extensionManager,c=t||e.$to.parentOffset&&e.$from.marks();if(n.split(s.pos,2,h).scrollIntoView(),!c||!i)return!0;let l=c.filter(e=>o.includes(e.type.name));n.ensureMarks(l)}return!0},Wd=(e,t)=>{let n=bd(e=>e.type===t)(e.selection);if(!n)return!0;let r=e.doc.resolve(Math.max(0,n.pos-1)).before(n.depth);if(r===void 0)return!0;let i=e.doc.nodeAt(r);return n.node.type===i?.type&&Yn(e.doc,n.pos)&&e.join(n.pos),!0},Gd=(e,t)=>{let n=bd(e=>e.type===t)(e.selection);if(!n)return!0;let r=e.doc.resolve(n.start).after(n.depth);if(r===void 0)return!0;let i=e.doc.nodeAt(r);return n.node.type===i?.type&&Yn(e.doc,r)&&e.join(r),!0};var Kd=Object.freeze({__proto__:null,blur:su,clearContent:cu,clearNodes:lu,command:uu,createParagraphNear:du,cut:fu,deleteCurrentNode:pu,deleteNode:mu,deleteRange:hu,deleteSelection:gu,enter:_u,exitCode:vu,extendMarkRange:wu,first:Tu,focus:Mu,forEach:Nu,insertContent:Pu,insertContentAt:Bu,joinBackward:Uu,joinDown:Hu,joinForward:Wu,joinItemBackward:Gu,joinItemForward:Ku,joinTextblockBackward:qu,joinTextblockForward:Ju,joinUp:Vu,keyboardShortcut:Zu,lift:$u,liftEmptyBlock:ed,liftListItem:td,newlineInCode:nd,resetAttributes:ad,scrollIntoView:od,selectAll:sd,selectNodeBackward:cd,selectNodeForward:ld,selectParentNode:ud,selectTextblockEnd:dd,selectTextblockStart:fd,setContent:md,setMark:Fd,setMeta:Id,setNode:Ld,setNodeSelection:Rd,setTextSelection:zd,sinkListItem:Bd,splitBlock:Hd,splitListItem:Ud,toggleList:(e,t,n,r={})=>({editor:i,tr:a,state:o,dispatch:s,chain:c,commands:l,can:u})=>{let{extensions:d,splittableMarks:f}=i.extensionManager,p=El(e,o.schema),m=El(t,o.schema),{selection:h,storedMarks:g}=o,{$from:_,$to:v}=h,y=_.blockRange(v),b=g||h.$to.parentOffset&&h.$from.marks();if(!y)return!1;let x=bd(e=>jd(e.type.name,d))(h);if(y.depth>=1&&x&&y.depth-x.depth<=1){if(x.node.type===p)return l.liftListItem(m);if(jd(x.node.type.name,d)&&p.validContent(x.node.content)&&s)return c().command(()=>(a.setNodeMarkup(x.pos,p),!0)).command(()=>Wd(a,p)).command(()=>Gd(a,p)).run()}return!n||!b||!s?c().command(()=>u().wrapInList(p,r)?!0:l.clearNodes()).wrapInList(p,r).command(()=>Wd(a,p)).command(()=>Gd(a,p)).run():c().command(()=>{let e=u().wrapInList(p,r),t=b.filter(e=>f.includes(e.type.name));return a.ensureMarks(t),e?!0:l.clearNodes()}).wrapInList(p,r).command(()=>Wd(a,p)).command(()=>Gd(a,p)).run()},toggleMark:(e,t={},n={})=>({state:r,commands:i})=>{let{extendEmptyMarkRange:a=!1}=n,o=Cu(e,r.schema);return kd(r,o,t)?i.unsetMark(o,{extendEmptyMarkRange:a}):i.setMark(o,t)},toggleNode:(e,t,n={})=>({state:r,commands:i})=>{let a=El(e,r.schema),o=El(t,r.schema),s=Qu(r,a,n),c;return r.selection.$anchor.sameParent(r.selection.$head)&&(c=r.selection.$anchor.parent.attrs),s?i.setNode(o,c):i.setNode(a,{...c,...n})},toggleWrap:(e,t={})=>({state:n,commands:r})=>{let i=El(e,n.schema);return Qu(n,i,t)?r.lift(i):r.wrapIn(i,t)},undoInputRule:()=>({state:e,dispatch:t})=>{let n=e.plugins;for(let r=0;r<n.length;r+=1){let i=n[r],a;if(i.spec.isInputRules&&(a=i.getState(e))){if(t){let t=e.tr,n=a.transform;for(let e=n.steps.length-1;e>=0;--e)t.step(n.steps[e].invert(n.docs[e]));if(a.text){let n=t.doc.resolve(a.from).marks();t.replaceWith(a.from,a.to,e.schema.text(a.text,n))}else t.delete(a.from,a.to)}return!0}}return!1},unsetAllMarks:()=>({tr:e,dispatch:t})=>{let{selection:n}=e,{empty:r,ranges:i}=n;return r||t&&i.forEach(t=>{e.removeMark(t.$from.pos,t.$to.pos)}),!0},unsetMark:(e,t={})=>({tr:n,state:r,dispatch:i})=>{let{extendEmptyMarkRange:a=!1}=t,{selection:o}=n,s=Cu(e,r.schema),{$from:c,empty:l,ranges:u}=o;if(!i)return!0;if(l&&a){let{from:e,to:t}=o,r=Su(c,s,c.marks().find(e=>e.type===s)?.attrs);r&&(e=r.from,t=r.to),n.removeMark(e,t,s)}else u.forEach(e=>{n.removeMark(e.$from.pos,e.$to.pos,s)});return n.removeStoredMark(s),!0},updateAttributes:(e,t={})=>({tr:n,state:r,dispatch:i})=>{let a=null,o=null,s=rd(typeof e==`string`?e:e.name,r.schema);return s?(s===`node`&&(a=El(e,r.schema)),s===`mark`&&(o=Cu(e,r.schema)),i&&n.selection.ranges.forEach(e=>{let i=e.$from.pos,s=e.$to.pos,c,l,u,d;n.selection.empty?r.doc.nodesBetween(i,s,(e,t)=>{a&&a===e.type&&(u=Math.max(t,i),d=Math.min(t+e.nodeSize,s),c=t,l=e)}):r.doc.nodesBetween(i,s,(e,r)=>{r<i&&a&&a===e.type&&(u=Math.max(r,i),d=Math.min(r+e.nodeSize,s),c=r,l=e),r>=i&&r<=s&&(a&&a===e.type&&n.setNodeMarkup(r,void 0,{...e.attrs,...t}),o&&e.marks.length&&e.marks.forEach(a=>{if(o===a.type){let c=Math.max(r,i),l=Math.min(r+e.nodeSize,s);n.addMark(c,l,o.create({...a.attrs,...t}))}}))}),l&&(c!==void 0&&n.setNodeMarkup(c,void 0,{...l.attrs,...t}),o&&l.marks.length&&l.marks.forEach(e=>{o===e.type&&n.addMark(u,d,o.create({...e.attrs,...t}))}))}),!0):!1},wrapIn:(e,t={})=>({state:n,dispatch:r})=>ol(El(e,n.schema),t)(n,r),wrapInList:(e,t={})=>({state:n,dispatch:r})=>pl(El(e,n.schema),t)(n,r)});let qd=ru.create({name:`commands`,addCommands(){return{...Kd}}}),Jd=ru.create({name:`drop`,addProseMirrorPlugins(){return[new zr({key:new Hr(`tiptapDrop`),props:{handleDrop:(e,t,n,r)=>{this.editor.emit(`drop`,{editor:this.editor,event:t,slice:n,moved:r})}}})]}}),Yd=ru.create({name:`editable`,addProseMirrorPlugins(){return[new zr({key:new Hr(`editable`),props:{editable:()=>this.editor.options.editable}})]}}),Xd=new Hr(`focusEvents`),Zd=ru.create({name:`focusEvents`,addProseMirrorPlugins(){let{editor:e}=this;return[new zr({key:Xd,props:{handleDOMEvents:{focus:(t,n)=>{e.isFocused=!0;let r=e.state.tr.setMeta(`focus`,{event:n}).setMeta(`addToHistory`,!1);return t.dispatch(r),!1},blur:(t,n)=>{e.isFocused=!1;let r=e.state.tr.setMeta(`blur`,{event:n}).setMeta(`addToHistory`,!1);return t.dispatch(r),!1}}}})]}}),Qd=ru.create({name:`keymap`,addKeyboardShortcuts(){let e=()=>this.editor.commands.first(({commands:e})=>[()=>e.undoInputRule(),()=>e.command(({tr:t})=>{let{selection:n,doc:r}=t,{empty:i,$anchor:a}=n,{pos:o,parent:s}=a,c=a.parent.isTextblock&&o>0?t.doc.resolve(o-1):a,l=c.parent.type.spec.isolating,u=a.pos-a.parentOffset,d=l&&c.parent.childCount===1?u===a.pos:K.atStart(r).from===o;return!i||!s.type.isTextblock||s.textContent.length||!d||d&&a.parent.type.name===`paragraph`?!1:e.clearNodes()}),()=>e.deleteSelection(),()=>e.joinBackward(),()=>e.selectNodeBackward()]),t=()=>this.editor.commands.first(({commands:e})=>[()=>e.deleteSelection(),()=>e.deleteCurrentNode(),()=>e.joinForward(),()=>e.selectNodeForward()]),n={Enter:()=>this.editor.commands.first(({commands:e})=>[()=>e.newlineInCode(),()=>e.createParagraphNear(),()=>e.liftEmptyBlock(),()=>e.splitBlock()]),"Mod-Enter":()=>this.editor.commands.exitCode(),Backspace:e,"Mod-Backspace":e,"Shift-Backspace":e,Delete:t,"Mod-Delete":t,"Mod-a":()=>this.editor.commands.selectAll()},r={...n},i={...n,"Ctrl-h":e,"Alt-Backspace":e,"Ctrl-d":t,"Ctrl-Alt-Backspace":t,"Alt-Delete":t,"Alt-d":t,"Ctrl-a":()=>this.editor.commands.selectTextblockStart(),"Ctrl-e":()=>this.editor.commands.selectTextblockEnd()};return Au()||Yu()?i:r},addProseMirrorPlugins(){return[new zr({key:new Hr(`clearDocument`),appendTransaction:(e,t,n)=>{if(e.some(e=>e.getMeta(`composition`)))return;let r=e.some(e=>e.docChanged)&&!t.doc.eq(n.doc),i=e.some(e=>e.getMeta(`preventClearDocument`));if(!r||i)return;let{empty:a,from:o,to:s}=t.selection,c=K.atStart(t.doc).from,l=K.atEnd(t.doc).to;if(a||o!==c||s!==l||!Md(n.doc))return;let u=n.tr,d=xl({state:n,transaction:u}),{commands:f}=new Sl({editor:this.editor,state:d});if(f.clearNodes(),u.steps.length)return u}})]}}),$d=ru.create({name:`paste`,addProseMirrorPlugins(){return[new zr({key:new Hr(`tiptapPaste`),props:{handlePaste:(e,t,n)=>{this.editor.emit(`paste`,{editor:this.editor,event:t,slice:n})}}})]}}),ef=ru.create({name:`tabindex`,addProseMirrorPlugins(){return[new zr({key:new Hr(`tabindex`),props:{attributes:()=>this.editor.isEditable?{tabindex:`0`}:{}}})]}});var tf=class e{get name(){return this.node.type.name}constructor(e,t,n=!1,r=null){this.currentNode=null,this.actualDepth=null,this.isBlock=n,this.resolvedPos=e,this.editor=t,this.currentNode=r}get node(){return this.currentNode||this.resolvedPos.node()}get element(){return this.editor.view.domAtPos(this.pos).node}get depth(){return this.actualDepth??this.resolvedPos.depth}get pos(){return this.resolvedPos.pos}get content(){return this.node.content}set content(e){let t=this.from,n=this.to;if(this.isBlock){if(this.content.size===0){console.error(`You can’t set content on a block node. Tried to set content on ${this.name} at ${this.pos}`);return}t=this.from+1,n=this.to-1}this.editor.commands.insertContentAt({from:t,to:n},e)}get attributes(){return this.node.attrs}get textContent(){return this.node.textContent}get size(){return this.node.nodeSize}get from(){return this.isBlock?this.pos:this.resolvedPos.start(this.resolvedPos.depth)}get range(){return{from:this.from,to:this.to}}get to(){return this.isBlock?this.pos+this.size:this.resolvedPos.end(this.resolvedPos.depth)+ +!this.node.isText}get parent(){if(this.depth===0)return null;let t=this.resolvedPos.start(this.resolvedPos.depth-1),n=this.resolvedPos.doc.resolve(t);return new e(n,this.editor)}get before(){let t=this.resolvedPos.doc.resolve(this.from-(this.isBlock?1:2));return t.depth!==this.depth&&(t=this.resolvedPos.doc.resolve(this.from-3)),new e(t,this.editor)}get after(){let t=this.resolvedPos.doc.resolve(this.to+(this.isBlock?2:1));return t.depth!==this.depth&&(t=this.resolvedPos.doc.resolve(this.to+3)),new e(t,this.editor)}get children(){let t=[];return this.node.content.forEach((n,r)=>{let i=n.isBlock&&!n.isTextblock,a=n.isAtom&&!n.isText,o=this.pos+r+ +!a;if(o<0||o>this.resolvedPos.doc.nodeSize-2)return;let s=this.resolvedPos.doc.resolve(o);if(!i&&s.depth<=this.depth)return;let c=new e(s,this.editor,i,i?n:null);i&&(c.actualDepth=this.depth+1),t.push(new e(s,this.editor,i,i?n:null))}),t}get firstChild(){return this.children[0]||null}get lastChild(){let e=this.children;return e[e.length-1]||null}closest(e,t={}){let n=null,r=this.parent;for(;r&&!n;){if(r.node.type.name===e){if(Object.keys(t).length>0){let e=r.node.attrs,n=Object.keys(t);for(let r=0;r<n.length;r+=1){let i=n[r];if(e[i]!==t[i])break}}else n=r}r=r.parent}return n}querySelector(e,t={}){return this.querySelectorAll(e,t,!0)[0]||null}querySelectorAll(e,t={},n=!1){let r=[];if(!this.children||this.children.length===0)return r;let i=Object.keys(t);return this.children.forEach(a=>{n&&r.length>0||(a.node.type.name===e&&i.every(e=>t[e]===a.node.attrs[e])&&r.push(a),n&&r.length>0||(r=r.concat(a.querySelectorAll(e,t,n))))}),r}setAttribute(e){let{tr:t}=this.editor.state;t.setNodeMarkup(this.from,void 0,{...this.node.attrs,...e}),this.editor.view.dispatch(t)}};function nf(e,t,n){let r=document.querySelector(`style[data-tiptap-style${n?`-${n}`:``}]`);if(r!==null)return r;let i=document.createElement(`style`);return t&&i.setAttribute(`nonce`,t),i.setAttribute(`data-tiptap-style${n?`-${n}`:``}`,``),i.innerHTML=e,document.getElementsByTagName(`head`)[0].appendChild(i),i}var rf=class extends Cl{constructor(e={}){super(),this.isFocused=!1,this.isInitialized=!1,this.extensionStorage={},this.options={element:document.createElement(`div`),content:``,injectCSS:!0,injectNonce:void 0,extensions:[],autofocus:!1,editable:!0,editorProps:{},parseOptions:{},coreExtensionOptions:{},enableInputRules:!0,enablePasteRules:!0,enableCoreExtensions:!0,enableContentCheck:!1,emitContentError:!1,onBeforeCreate:()=>null,onCreate:()=>null,onUpdate:()=>null,onSelectionUpdate:()=>null,onTransaction:()=>null,onFocus:()=>null,onBlur:()=>null,onDestroy:()=>null,onContentError:({error:e})=>{throw e},onPaste:()=>null,onDrop:()=>null},this.isCapturingTransaction=!1,this.capturedTransaction=null,this.setOptions(e),this.createExtensionManager(),this.createCommandManager(),this.createSchema(),this.on(`beforeCreate`,this.options.onBeforeCreate),this.emit(`beforeCreate`,{editor:this}),this.on(`contentError`,this.options.onContentError),this.createView(),this.injectCSS(),this.on(`create`,this.options.onCreate),this.on(`update`,this.options.onUpdate),this.on(`selectionUpdate`,this.options.onSelectionUpdate),this.on(`transaction`,this.options.onTransaction),this.on(`focus`,this.options.onFocus),this.on(`blur`,this.options.onBlur),this.on(`destroy`,this.options.onDestroy),this.on(`drop`,({event:e,slice:t,moved:n})=>this.options.onDrop(e,t,n)),this.on(`paste`,({event:e,slice:t})=>this.options.onPaste(e,t)),window.setTimeout(()=>{this.isDestroyed||(this.commands.focus(this.options.autofocus),this.emit(`create`,{editor:this}),this.isInitialized=!0)},0)}get storage(){return this.extensionStorage}get commands(){return this.commandManager.commands}chain(){return this.commandManager.chain()}can(){return this.commandManager.can()}injectCSS(){this.options.injectCSS&&document&&(this.css=nf(`.ProseMirror {
  position: relative;
}

.ProseMirror {
  word-wrap: break-word;
  white-space: pre-wrap;
  white-space: break-spaces;
  -webkit-font-variant-ligatures: none;
  font-variant-ligatures: none;
  font-feature-settings: "liga" 0; /* the above doesn't seem to work in Edge */
}

.ProseMirror [contenteditable="false"] {
  white-space: normal;
}

.ProseMirror [contenteditable="false"] [contenteditable="true"] {
  white-space: pre-wrap;
}

.ProseMirror pre {
  white-space: pre-wrap;
}

img.ProseMirror-separator {
  display: inline !important;
  border: none !important;
  margin: 0 !important;
  width: 0 !important;
  height: 0 !important;
}

.ProseMirror-gapcursor {
  display: none;
  pointer-events: none;
  position: absolute;
  margin: 0;
}

.ProseMirror-gapcursor:after {
  content: "";
  display: block;
  position: absolute;
  top: -2px;
  width: 20px;
  border-top: 1px solid black;
  animation: ProseMirror-cursor-blink 1.1s steps(2, start) infinite;
}

@keyframes ProseMirror-cursor-blink {
  to {
    visibility: hidden;
  }
}

.ProseMirror-hideselection *::selection {
  background: transparent;
}

.ProseMirror-hideselection *::-moz-selection {
  background: transparent;
}

.ProseMirror-hideselection * {
  caret-color: transparent;
}

.ProseMirror-focused .ProseMirror-gapcursor {
  display: block;
}

.tippy-box[data-animation=fade][data-state=hidden] {
  opacity: 0
}`,this.options.injectNonce))}setOptions(e={}){this.options={...this.options,...e},this.view&&this.state&&!this.isDestroyed&&(this.options.editorProps&&this.view.setProps(this.options.editorProps),this.view.updateState(this.state))}setEditable(e,t=!0){this.setOptions({editable:e}),t&&this.emit(`update`,{editor:this,transaction:this.state.tr})}get isEditable(){return this.options.editable&&this.view&&this.view.editable}get state(){return this.view.state}registerPlugin(e,t){let n=kl(t)?t(e,[...this.state.plugins]):[...this.state.plugins,e],r=this.state.reconfigure({plugins:n});return this.view.updateState(r),r}unregisterPlugin(e){if(this.isDestroyed)return;let t=this.state.plugins,n=t;if([].concat(e).forEach(e=>{let t=typeof e==`string`?`${e}$`:e.key;n=n.filter(e=>!e.key.startsWith(t))}),t.length===n.length)return;let r=this.state.reconfigure({plugins:n});return this.view.updateState(r),r}createExtensionManager(){let e=[...this.options.enableCoreExtensions?[Yd,ou.configure({blockSeparator:this.options.coreExtensionOptions?.clipboardTextSerializer?.blockSeparator}),qd,Zd,Qd,ef,Jd,$d].filter(e=>typeof this.options.enableCoreExtensions!=`object`||this.options.enableCoreExtensions[e.name]!==!1):[],...this.options.extensions].filter(e=>[`extension`,`node`,`mark`].includes(e?.type));this.extensionManager=new nu(e,this)}createCommandManager(){this.commandManager=new Sl({editor:this})}createSchema(){this.schema=this.extensionManager.schema}createView(){let e;try{e=pd(this.options.content,this.schema,this.options.parseOptions,{errorOnInvalidContent:this.options.enableContentCheck})}catch(t){if(!(t instanceof Error)||![`[tiptap error]: Invalid JSON content`,`[tiptap error]: Invalid HTML content`].includes(t.message))throw t;this.emit(`contentError`,{editor:this,error:t,disableCollaboration:()=>{this.storage.collaboration&&(this.storage.collaboration.isDisabled=!0),this.options.extensions=this.options.extensions.filter(e=>e.name!==`collaboration`),this.createExtensionManager()}}),e=pd(this.options.content,this.schema,this.options.parseOptions,{errorOnInvalidContent:!1})}let t=Ou(e,this.options.autofocus);this.view=new cc(this.options.element,{...this.options.editorProps,attributes:{role:`textbox`,...this.options.editorProps?.attributes},dispatchTransaction:this.dispatchTransaction.bind(this),state:Lr.create({doc:e,selection:t||void 0})});let n=this.state.reconfigure({plugins:this.extensionManager.plugins});this.view.updateState(n),this.createNodeViews(),this.prependClass();let r=this.view.dom;r.editor=this}createNodeViews(){this.view.isDestroyed||this.view.setProps({nodeViews:this.extensionManager.nodeViews})}prependClass(){this.view.dom.className=`tiptap ${this.view.dom.className}`}captureTransaction(e){this.isCapturingTransaction=!0,e(),this.isCapturingTransaction=!1;let t=this.capturedTransaction;return this.capturedTransaction=null,t}dispatchTransaction(e){if(this.view.isDestroyed)return;if(this.isCapturingTransaction){if(!this.capturedTransaction){this.capturedTransaction=e;return}e.steps.forEach(e=>this.capturedTransaction?.step(e));return}let t=this.state.apply(e),n=!this.state.selection.eq(t.selection);this.emit(`beforeTransaction`,{editor:this,transaction:e,nextState:t}),this.view.updateState(t),this.emit(`transaction`,{editor:this,transaction:e}),n&&this.emit(`selectionUpdate`,{editor:this,transaction:e});let r=e.getMeta(`focus`),i=e.getMeta(`blur`);r&&this.emit(`focus`,{editor:this,event:r.event,transaction:e}),i&&this.emit(`blur`,{editor:this,event:i.event,transaction:e}),e.docChanged&&!e.getMeta(`preventUpdate`)&&this.emit(`update`,{editor:this,transaction:e})}getAttributes(e){return Cd(this.state,e)}isActive(e,t){let n=typeof e==`string`?e:null,r=typeof e==`string`?t:e;return Ad(this.state,n,r)}getJSON(){return this.state.doc.toJSON()}getHTML(){return Ll(this.state.doc.content,this.schema)}getText(e){let{blockSeparator:t=`

`,textSerializers:n={}}=e||{};return xd(this.state.doc,{blockSeparator:t,textSerializers:{...au(this.schema),...n}})}get isEmpty(){return Md(this.state.doc)}getCharacterCount(){return console.warn(`[tiptap warn]: "editor.getCharacterCount()" is deprecated. Please use "editor.storage.characterCount.characters()" instead.`),this.state.doc.content.size-2}destroy(){if(this.emit(`destroy`),this.view){let e=this.view.dom;e&&e.editor&&delete e.editor,this.view.destroy()}this.removeAllListeners()}get isDestroyed(){return!this.view?.docView}$node(e,t){return this.$doc?.querySelector(e,t)||null}$nodes(e,t){return this.$doc?.querySelectorAll(e,t)||null}$pos(e){return new tf(this.state.doc.resolve(e),this)}get $doc(){return this.$pos(0)}};function af(e){return new Bl({find:e.find,handler:({state:t,range:n,match:r})=>{let i=Z(e.getAttributes,void 0,r);if(i===!1||i===null)return null;let{tr:a}=t,o=r[r.length-1],s=r[0];if(o){let r=s.search(/\S/),c=n.from+s.indexOf(o),l=c+o.length;if(Dd(n.from,n.to,t.doc).filter(t=>t.mark.type.excluded.find(n=>n===e.type&&n!==t.mark.type)).filter(e=>e.to>c).length)return null;l<n.to&&a.delete(l,n.to),c>n.from&&a.delete(n.from+r,c);let u=n.from+r+o.length;a.addMark(n.from+r,u,e.type.create(i||{})),a.removeStoredMark(e.type)}}})}function of(e){return new Bl({find:e.find,handler:({state:t,range:n,match:r})=>{let i=Z(e.getAttributes,void 0,r)||{},{tr:a}=t,o=n.from,s=n.to,c=e.type.create(i);if(r[1]){let e=o+r[0].lastIndexOf(r[1]);e>s?e=s:s=e+r[1].length;let t=r[0][r[0].length-1];a.insertText(t,o+r[0].length-1),a.replaceWith(e,s,c)}else if(r[0]){let t=e.type.isInline?o:o-1;a.insert(t,e.type.create(i)).delete(a.mapping.map(o),a.mapping.map(s))}a.scrollIntoView()}})}function sf(e){return new Bl({find:e.find,handler:({state:t,range:n,match:r})=>{let i=t.doc.resolve(n.from),a=Z(e.getAttributes,void 0,r)||{};if(!i.node(-1).canReplaceWith(i.index(-1),i.indexAfter(-1),e.type))return null;t.tr.delete(n.from,n.to).setBlockType(n.from,n.from,e.type,a)}})}function cf(e){return new Bl({find:e.find,handler:({state:t,range:n,match:r,chain:i})=>{let a=Z(e.getAttributes,void 0,r)||{},o=t.tr.delete(n.from,n.to),s=o.doc.resolve(n.from).blockRange(),c=s&&Ln(s,e.type,a);if(!c)return null;if(o.wrap(s,c),e.keepMarks&&e.editor){let{selection:n,storedMarks:r}=t,{splittableMarks:i}=e.editor.extensionManager,a=r||n.$to.parentOffset&&n.$from.marks();if(a){let e=a.filter(e=>i.includes(e.type.name));o.ensureMarks(e)}}if(e.keepAttributes){let t=e.type.name===`bulletList`||e.type.name===`orderedList`?`listItem`:`taskList`;i().updateAttributes(t,a).run()}let l=o.doc.resolve(n.from-1).nodeBefore;l&&l.type===e.type&&Yn(o.doc,n.from-1)&&(!e.joinPredicate||e.joinPredicate(r,l))&&o.join(n.from-1)}})}var lf=class e{constructor(e={}){this.type=`node`,this.name=`node`,this.parent=null,this.child=null,this.config={name:this.name,defaultOptions:{}},this.config={...this.config,...e},this.name=this.config.name,e.defaultOptions&&Object.keys(e.defaultOptions).length>0&&console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`),this.options=this.config.defaultOptions,this.config.addOptions&&(this.options=Z(X(this,`addOptions`,{name:this.name}))),this.storage=Z(X(this,`addStorage`,{name:this.name,options:this.options}))||{}}static create(t={}){return new e(t)}configure(e={}){let t=this.extend({...this.config,addOptions:()=>Kl(this.options,e)});return t.name=this.name,t.parent=this.parent,t}extend(t={}){let n=new e(t);return n.parent=this,this.child=n,n.name=t.name?t.name:n.parent.name,t.defaultOptions&&Object.keys(t.defaultOptions).length>0&&console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${n.name}".`),n.options=Z(X(n,`addOptions`,{name:n.name})),n.storage=Z(X(n,`addStorage`,{name:n.name,options:n.options})),n}},uf=class{constructor(e,t,n){this.isDragging=!1,this.component=e,this.editor=t.editor,this.options={stopEvent:null,ignoreMutation:null,...n},this.extension=t.extension,this.node=t.node,this.decorations=t.decorations,this.innerDecorations=t.innerDecorations,this.view=t.view,this.HTMLAttributes=t.HTMLAttributes,this.getPos=t.getPos,this.mount()}mount(){}get dom(){return this.editor.view.dom}get contentDOM(){return null}onDragStart(e){var t;let{view:n}=this.editor,r=e.target,i=r.nodeType===3?r.parentElement?.closest(`[data-drag-handle]`):r.closest(`[data-drag-handle]`);if(!this.dom||this.contentDOM?.contains(r)||!i)return;let a=0,o=0;if(this.dom!==i){let t=this.dom.getBoundingClientRect(),n=i.getBoundingClientRect(),r=e.offsetX??e.nativeEvent?.offsetX,s=e.offsetY??e.nativeEvent?.offsetY;a=n.x-t.x+r,o=n.y-t.y+s}let s=this.dom.cloneNode(!0);(t=e.dataTransfer)==null||t.setDragImage(s,a,o);let c=this.getPos();if(typeof c!=`number`)return;let l=J.create(n.state.doc,c),u=n.state.tr.setSelection(l);n.dispatch(u)}stopEvent(e){if(!this.dom)return!1;if(typeof this.options.stopEvent==`function`)return this.options.stopEvent({event:e});let t=e.target;if(!this.dom.contains(t)||this.contentDOM?.contains(t))return!1;let n=e.type.startsWith(`drag`),r=e.type===`drop`;if(([`INPUT`,`BUTTON`,`SELECT`,`TEXTAREA`].includes(t.tagName)||t.isContentEditable)&&!r&&!n)return!0;let{isEditable:i}=this.editor,{isDragging:a}=this,o=!!this.node.type.spec.draggable,s=J.isSelectable(this.node),c=e.type===`copy`,l=e.type===`paste`,u=e.type===`cut`,d=e.type===`mousedown`;if(!o&&s&&n&&e.target===this.dom&&e.preventDefault(),o&&n&&!a&&e.target===this.dom)return e.preventDefault(),!1;if(o&&i&&!a&&d){let e=t.closest(`[data-drag-handle]`);e&&(this.dom===e||this.dom.contains(e))&&(this.isDragging=!0,document.addEventListener(`dragend`,()=>{this.isDragging=!1},{once:!0}),document.addEventListener(`drop`,()=>{this.isDragging=!1},{once:!0}),document.addEventListener(`mouseup`,()=>{this.isDragging=!1},{once:!0}))}return!(a||r||c||l||u||d&&s)}ignoreMutation(e){return!this.dom||!this.contentDOM?!0:typeof this.options.ignoreMutation==`function`?this.options.ignoreMutation({mutation:e}):this.node.isLeaf||this.node.isAtom?!0:e.type===`selection`||this.dom.contains(e.target)&&e.type===`childList`&&(Au()||ku())&&this.editor.isFocused&&[...Array.from(e.addedNodes),...Array.from(e.removedNodes)].every(e=>e.isContentEditable)?!1:this.contentDOM===e.target&&e.type===`attributes`||!this.contentDOM.contains(e.target)}updateAttributes(e){this.editor.commands.command(({tr:t})=>{let n=this.getPos();return typeof n==`number`&&(t.setNodeMarkup(n,void 0,{...this.node.attrs,...e}),!0)})}deleteNode(){let e=this.getPos();if(typeof e!=`number`)return;let t=e+this.node.nodeSize;this.editor.commands.deleteRange({from:e,to:t})}};function df(e){return new Yl({find:e.find,handler:({state:t,range:n,match:r,pasteEvent:i})=>{let a=Z(e.getAttributes,void 0,r,i);if(a===!1||a===null)return null;let{tr:o}=t,s=r[r.length-1],c=r[0],l=n.to;if(s){let r=c.search(/\S/),i=n.from+c.indexOf(s),u=i+s.length;if(Dd(n.from,n.to,t.doc).filter(t=>t.mark.type.excluded.find(n=>n===e.type&&n!==t.mark.type)).filter(e=>e.to>i).length)return null;u<n.to&&o.delete(u,n.to),i>n.from&&o.delete(n.from+r,i),l=n.from+r+s.length,o.addMark(n.from+r,l,e.type.create(a||{})),o.removeStoredMark(e.type)}}})}function ff(e,t){let{selection:n}=e,{$from:r}=n;if(n instanceof J){let e=r.index();return r.parent.canReplaceWith(e,e+1,t)}let i=r.depth;for(;i>=0;){let e=r.index(i);if(r.node(i).contentMatchAt(e).matchType(t))return!0;--i}return!1}function pf(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,`default`)?e.default:e}var mf={exports:{}},hf={},gf
/**
* @license React
* use-sync-external-store-shim.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
;function _f(){if(gf)return hf;gf=1;var e=d.default;function t(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var n=typeof Object.is==`function`?Object.is:t,r=e.useState,i=e.useEffect,a=e.useLayoutEffect,o=e.useDebugValue;function s(e,t){var n=t(),s=r({inst:{value:n,getSnapshot:t}}),l=s[0].inst,u=s[1];return a(function(){l.value=n,l.getSnapshot=t,c(l)&&u({inst:l})},[e,n,t]),i(function(){return c(l)&&u({inst:l}),e(function(){c(l)&&u({inst:l})})},[e]),o(n),n}function c(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!n(e,r)}catch{return!0}}function l(e,t){return t()}var u=typeof window>`u`||window.document===void 0||window.document.createElement===void 0?l:s;return hf.useSyncExternalStore=e.useSyncExternalStore===void 0?u:e.useSyncExternalStore,hf}
/**
* @license React
* use-sync-external-store-shim.development.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
mf.exports=_f();var vf=mf.exports;let yf=(...e)=>t=>{e.forEach(e=>{typeof e==`function`?e(t):e&&(e.current=t)})},bf=({contentComponent:e})=>{let t=vf.useSyncExternalStore(e.subscribe,e.getSnapshot,e.getServerSnapshot);return d.default.createElement(d.default.Fragment,null,Object.values(t))};function xf(){let e=new Set,t={};return{subscribe(t){return e.add(t),()=>{e.delete(t)}},getSnapshot(){return t},getServerSnapshot(){return t},setRenderer(n,r){t={...t,[n]:f.default.createPortal(r.reactElement,r.element,n)},e.forEach(e=>e())},removeRenderer(n){let r={...t};delete r[n],t=r,e.forEach(e=>e())}}}var Sf=class extends d.default.Component{constructor(e){super(e),this.editorContentRef=d.default.createRef(),this.initialized=!1,this.state={hasContentComponentInitialized:!!e.editor?.contentComponent}}componentDidMount(){this.init()}componentDidUpdate(){this.init()}init(){let e=this.props.editor;if(e&&!e.isDestroyed&&e.options.element){if(e.contentComponent)return;let t=this.editorContentRef.current;t.append(...e.options.element.childNodes),e.setOptions({element:t}),e.contentComponent=xf(),this.state.hasContentComponentInitialized||(this.unsubscribeToContentComponent=e.contentComponent.subscribe(()=>{this.setState(e=>e.hasContentComponentInitialized?e:{hasContentComponentInitialized:!0}),this.unsubscribeToContentComponent&&this.unsubscribeToContentComponent()})),e.createNodeViews(),this.initialized=!0}}componentWillUnmount(){let e=this.props.editor;if(!e||(this.initialized=!1,e.isDestroyed||e.view.setProps({nodeViews:{}}),this.unsubscribeToContentComponent&&this.unsubscribeToContentComponent(),e.contentComponent=null,!e.options.element.firstChild))return;let t=document.createElement(`div`);t.append(...e.options.element.childNodes),e.setOptions({element:t})}render(){let{editor:e,innerRef:t,...n}=this.props;return d.default.createElement(d.default.Fragment,null,d.default.createElement(`div`,{ref:yf(t,this.editorContentRef),...n}),e?.contentComponent&&d.default.createElement(bf,{contentComponent:e.contentComponent}))}};let Cf=(0,d.forwardRef)((e,t)=>{let n=d.default.useMemo(()=>Math.floor(Math.random()*0xffffffff).toString(),[e.editor]);return d.default.createElement(Sf,{key:n,innerRef:t,...e})}),wf=d.default.memo(Cf);var Tf=pf(function e(t,n){if(t===n)return!0;if(t&&n&&typeof t==`object`&&typeof n==`object`){if(t.constructor!==n.constructor)return!1;var r,i,a;if(Array.isArray(t)){if(r=t.length,r!=n.length)return!1;for(i=r;i--!==0;)if(!e(t[i],n[i]))return!1;return!0}if(t instanceof Map&&n instanceof Map){if(t.size!==n.size)return!1;for(i of t.entries())if(!n.has(i[0]))return!1;for(i of t.entries())if(!e(i[1],n.get(i[0])))return!1;return!0}if(t instanceof Set&&n instanceof Set){if(t.size!==n.size)return!1;for(i of t.entries())if(!n.has(i[0]))return!1;return!0}if(ArrayBuffer.isView(t)&&ArrayBuffer.isView(n)){if(r=t.length,r!=n.length)return!1;for(i=r;i--!==0;)if(t[i]!==n[i])return!1;return!0}if(t.constructor===RegExp)return t.source===n.source&&t.flags===n.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===n.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===n.toString();if(a=Object.keys(t),r=a.length,r!==Object.keys(n).length)return!1;for(i=r;i--!==0;)if(!Object.prototype.hasOwnProperty.call(n,a[i]))return!1;for(i=r;i--!==0;){var o=a[i];if(!(o===`_owner`&&t.$$typeof)&&!e(t[o],n[o]))return!1}return!0}return t!==t&&n!==n}),Ef={exports:{}},Df={},Of
/**
* @license React
* use-sync-external-store-shim/with-selector.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
;function kf(){if(Of)return Df;Of=1;var e=d.default,t=vf;function n(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var r=typeof Object.is==`function`?Object.is:n,i=t.useSyncExternalStore,a=e.useRef,o=e.useEffect,s=e.useMemo,c=e.useDebugValue;return Df.useSyncExternalStoreWithSelector=function(e,t,n,l,u){var d=a(null);if(d.current===null){var f={hasValue:!1,value:null};d.current=f}else f=d.current;d=s(function(){function e(e){if(!i){if(i=!0,a=e,e=l(e),u!==void 0&&f.hasValue){var t=f.value;if(u(t,e))return o=t}return o=e}if(t=o,r(a,e))return t;var n=l(e);return u!==void 0&&u(t,n)?t:(a=e,o=n)}var i=!1,a,o,s=n===void 0?null:n;return[function(){return e(t())},s===null?void 0:function(){return e(s())}]},[t,n,l,u]);var p=i(e,d[0],d[1]);return o(function(){f.hasValue=!0,f.value=p},[p]),c(p),p},Df}
/**
* @license React
* use-sync-external-store-shim/with-selector.development.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
Ef.exports=kf();var Af=Ef.exports;let jf=typeof window<`u`?d.useLayoutEffect:d.useEffect;var Mf=class{constructor(e){this.transactionNumber=0,this.lastTransactionNumber=0,this.subscribers=new Set,this.editor=e,this.lastSnapshot={editor:e,transactionNumber:0},this.getSnapshot=this.getSnapshot.bind(this),this.getServerSnapshot=this.getServerSnapshot.bind(this),this.watch=this.watch.bind(this),this.subscribe=this.subscribe.bind(this)}getSnapshot(){return this.transactionNumber===this.lastTransactionNumber||(this.lastTransactionNumber=this.transactionNumber,this.lastSnapshot={editor:this.editor,transactionNumber:this.transactionNumber}),this.lastSnapshot}getServerSnapshot(){return{editor:null,transactionNumber:0}}subscribe(e){return this.subscribers.add(e),()=>{this.subscribers.delete(e)}}watch(e){if(this.editor=e,this.editor){let e=()=>{this.transactionNumber+=1,this.subscribers.forEach(e=>e())},t=this.editor;return t.on(`transaction`,e),()=>{t.off(`transaction`,e)}}}};function Nf(e){let[t]=(0,d.useState)(()=>new Mf(e.editor)),n=Af.useSyncExternalStoreWithSelector(t.subscribe,t.getSnapshot,t.getServerSnapshot,e.selector,e.equalityFn??Tf);return jf(()=>t.watch(e.editor),[e.editor,t]),(0,d.useDebugValue)(n),n}let Pf=typeof window>`u`,Ff=Pf||!!(typeof window<`u`&&window.next);var If=class e{constructor(e){this.editor=null,this.subscriptions=new Set,this.isComponentMounted=!1,this.previousDeps=null,this.instanceId=``,this.options=e,this.subscriptions=new Set,this.setEditor(this.getInitialEditor()),this.scheduleDestroy(),this.getEditor=this.getEditor.bind(this),this.getServerSnapshot=this.getServerSnapshot.bind(this),this.subscribe=this.subscribe.bind(this),this.refreshEditorInstance=this.refreshEditorInstance.bind(this),this.scheduleDestroy=this.scheduleDestroy.bind(this),this.onRender=this.onRender.bind(this),this.createEditor=this.createEditor.bind(this)}setEditor(e){this.editor=e,this.instanceId=Math.random().toString(36).slice(2,9),this.subscriptions.forEach(e=>e())}getInitialEditor(){return this.options.current.immediatelyRender===void 0?Pf||Ff?null:this.createEditor():(this.options.current.immediatelyRender,this.options.current.immediatelyRender?this.createEditor():null)}createEditor(){return new rf({...this.options.current,onBeforeCreate:(...e)=>{var t;return(t=this.options.current).onBeforeCreate?.call(t,...e)},onBlur:(...e)=>{var t;return(t=this.options.current).onBlur?.call(t,...e)},onCreate:(...e)=>{var t;return(t=this.options.current).onCreate?.call(t,...e)},onDestroy:(...e)=>{var t;return(t=this.options.current).onDestroy?.call(t,...e)},onFocus:(...e)=>{var t;return(t=this.options.current).onFocus?.call(t,...e)},onSelectionUpdate:(...e)=>{var t;return(t=this.options.current).onSelectionUpdate?.call(t,...e)},onTransaction:(...e)=>{var t;return(t=this.options.current).onTransaction?.call(t,...e)},onUpdate:(...e)=>{var t;return(t=this.options.current).onUpdate?.call(t,...e)},onContentError:(...e)=>{var t;return(t=this.options.current).onContentError?.call(t,...e)},onDrop:(...e)=>{var t;return(t=this.options.current).onDrop?.call(t,...e)},onPaste:(...e)=>{var t;return(t=this.options.current).onPaste?.call(t,...e)}})}getEditor(){return this.editor}getServerSnapshot(){return null}subscribe(e){return this.subscriptions.add(e),()=>{this.subscriptions.delete(e)}}static compareOptions(e,t){return Object.keys(e).every(n=>[`onCreate`,`onBeforeCreate`,`onDestroy`,`onUpdate`,`onTransaction`,`onFocus`,`onBlur`,`onSelectionUpdate`,`onContentError`,`onDrop`,`onPaste`].includes(n)?!0:n===`extensions`&&e.extensions&&t.extensions?e.extensions.length===t.extensions.length&&e.extensions.every((e,n)=>e===t.extensions?.[n]):e[n]===t[n])}onRender(t){return()=>(this.isComponentMounted=!0,clearTimeout(this.scheduledDestructionTimeout),this.editor&&!this.editor.isDestroyed&&t.length===0?e.compareOptions(this.options.current,this.editor.options)||this.editor.setOptions({...this.options.current,editable:this.editor.isEditable}):this.refreshEditorInstance(t),()=>{this.isComponentMounted=!1,this.scheduleDestroy()})}refreshEditorInstance(e){if(this.editor&&!this.editor.isDestroyed){if(this.previousDeps===null){this.previousDeps=e;return}if(this.previousDeps.length===e.length&&this.previousDeps.every((t,n)=>t===e[n]))return}this.editor&&!this.editor.isDestroyed&&this.editor.destroy(),this.setEditor(this.createEditor()),this.previousDeps=e}scheduleDestroy(){let e=this.instanceId,t=this.editor;this.scheduledDestructionTimeout=setTimeout(()=>{this.isComponentMounted&&this.instanceId===e?t&&t.setOptions(this.options.current):t&&!t.isDestroyed&&(t.destroy(),this.instanceId===e&&this.setEditor(null))},1)}};function Lf(e={},t=[]){let n=(0,d.useRef)(e);n.current=e;let[r]=(0,d.useState)(()=>new If(n)),i=vf.useSyncExternalStore(r.subscribe,r.getEditor,r.getServerSnapshot);return(0,d.useDebugValue)(i),(0,d.useEffect)(r.onRender(t)),Nf({editor:i,selector:({transactionNumber:t})=>e.shouldRerenderOnTransaction===!1?null:e.immediatelyRender&&t===0?0:t+1}),i}(0,d.createContext)({editor:null}).Consumer;let Rf=(0,d.createContext)({onDragStart:void 0}),zf=()=>(0,d.useContext)(Rf),Bf=d.default.forwardRef((e,t)=>{let{onDragStart:n}=zf(),r=e.as||`div`;return d.default.createElement(r,{...e,ref:t,"data-node-view-wrapper":``,onDragStart:n,style:{whiteSpace:`normal`,...e.style}})});function Vf(e){return!!(typeof e==`function`&&e.prototype&&e.prototype.isReactComponent)}function Hf(e){return!(typeof e!=`object`||!e.$$typeof||e.$$typeof.toString()!==`Symbol(react.forward_ref)`&&e.$$typeof.description!==`react.forward_ref`)}function Uf(e){return!(typeof e!=`object`||!e.$$typeof||e.$$typeof.toString()!==`Symbol(react.memo)`&&e.$$typeof.description!==`react.memo`)}function Wf(e){if(Vf(e)||Hf(e))return!0;if(Uf(e)){let t=e.type;if(t)return Vf(t)||Hf(t)}return!1}function Gf(){try{if(d.version)return parseInt(d.version.split(`.`)[0],10)>=19}catch{}return!1}var Kf=class{constructor(e,{editor:t,props:n={},as:r=`div`,className:i=``}){this.ref=null,this.id=Math.floor(Math.random()*0xffffffff).toString(),this.component=e,this.editor=t,this.props=n,this.element=document.createElement(r),this.element.classList.add(`react-renderer`),i&&this.element.classList.add(...i.split(` `)),this.editor.isInitialized?(0,f.flushSync)(()=>{this.render()}):queueMicrotask(()=>{this.render()})}render(){var e;let t=this.component,n=this.props,r=this.editor,i=Gf(),a=Wf(t),o={...n};o.ref&&!(i||a)&&delete o.ref,!o.ref&&(i||a)&&(o.ref=e=>{this.ref=e}),this.reactElement=d.default.createElement(t,{...o}),(e=r?.contentComponent)==null||e.setRenderer(this.id,this)}updateProps(e={}){this.props={...this.props,...e},this.render()}destroy(){var e;(e=this.editor?.contentComponent)==null||e.removeRenderer(this.id)}updateAttributes(e){Object.keys(e).forEach(t=>{this.element.setAttribute(t,e[t])})}},qf=class extends uf{constructor(e,t,n){if(super(e,t,n),!this.node.isLeaf){this.contentDOMElement=this.options.contentDOMElementTag?document.createElement(this.options.contentDOMElementTag):document.createElement(this.node.isInline?`span`:`div`),this.contentDOMElement.dataset.nodeViewContentReact=``,this.contentDOMElement.dataset.nodeViewWrapper=``,this.contentDOMElement.style.whiteSpace=`inherit`;let e=this.dom.querySelector(`[data-node-view-content]`);if(!e)return;e.appendChild(this.contentDOMElement)}}mount(){let e={editor:this.editor,node:this.node,decorations:this.decorations,innerDecorations:this.innerDecorations,view:this.view,selected:!1,extension:this.extension,HTMLAttributes:this.HTMLAttributes,getPos:()=>this.getPos(),updateAttributes:(e={})=>this.updateAttributes(e),deleteNode:()=>this.deleteNode(),ref:(0,d.createRef)()};if(!this.component.displayName){let e=e=>e.charAt(0).toUpperCase()+e.substring(1);this.component.displayName=e(this.extension.name)}let t={onDragStart:this.onDragStart.bind(this),nodeViewContentRef:e=>{e&&this.contentDOMElement&&e.firstChild!==this.contentDOMElement&&(e.hasAttribute(`data-node-view-wrapper`)&&e.removeAttribute(`data-node-view-wrapper`),e.appendChild(this.contentDOMElement))}},n=this.component,r=(0,d.memo)(e=>d.default.createElement(Rf.Provider,{value:t},(0,d.createElement)(n,e)));r.displayName=`ReactNodeView`;let i=this.node.isInline?`span`:`div`;this.options.as&&(i=this.options.as);let{className:a=``}=this.options;this.handleSelectionUpdate=this.handleSelectionUpdate.bind(this),this.renderer=new Kf(r,{editor:this.editor,props:e,as:i,className:`node-${this.node.type.name} ${a}`.trim()}),this.editor.on(`selectionUpdate`,this.handleSelectionUpdate),this.updateElementAttributes()}get dom(){if(this.renderer.element.firstElementChild&&!this.renderer.element.firstElementChild?.hasAttribute(`data-node-view-wrapper`))throw Error(`Please use the NodeViewWrapper component for your node view.`);return this.renderer.element}get contentDOM(){return this.node.isLeaf?null:this.contentDOMElement}handleSelectionUpdate(){let{from:e,to:t}=this.editor.state.selection,n=this.getPos();if(typeof n==`number`){if(e<=n&&t>=n+this.node.nodeSize){if(this.renderer.props.selected)return;this.selectNode()}else{if(!this.renderer.props.selected)return;this.deselectNode()}}}update(e,t,n){let r=e=>{this.renderer.updateProps(e),typeof this.options.attrs==`function`&&this.updateElementAttributes()};if(e.type!==this.node.type)return!1;if(typeof this.options.update==`function`){let i=this.node,a=this.decorations,o=this.innerDecorations;return this.node=e,this.decorations=t,this.innerDecorations=n,this.options.update({oldNode:i,oldDecorations:a,newNode:e,newDecorations:t,oldInnerDecorations:o,innerDecorations:n,updateProps:()=>r({node:e,decorations:t,innerDecorations:n})})}return e===this.node&&this.decorations===t&&this.innerDecorations===n||(this.node=e,this.decorations=t,this.innerDecorations=n,r({node:e,decorations:t,innerDecorations:n})),!0}selectNode(){this.renderer.updateProps({selected:!0}),this.renderer.element.classList.add(`ProseMirror-selectednode`)}deselectNode(){this.renderer.updateProps({selected:!1}),this.renderer.element.classList.remove(`ProseMirror-selectednode`)}destroy(){this.renderer.destroy(),this.editor.off(`selectionUpdate`,this.handleSelectionUpdate),this.contentDOMElement=null}updateElementAttributes(){if(this.options.attrs){let e={};if(typeof this.options.attrs==`function`){let t=this.editor.extensionManager.attributes,n=Ol(this.node,t);e=this.options.attrs({node:this.node,HTMLAttributes:n})}else e=this.options.attrs;this.renderer.updateAttributes(e)}}};function Jf(e,t){return n=>n.editor.contentComponent?new qf(e,n,t):{}}let Yf=e=>{if(!e.children.length)return;let t=e.querySelectorAll(`span`);t&&t.forEach(e=>{let t=e.getAttribute(`style`),n=(e.parentElement?.closest(`span`))?.getAttribute(`style`);e.setAttribute(`style`,`${n};${t}`)})},Xf=ql.create({name:`textStyle`,priority:101,addOptions(){return{HTMLAttributes:{},mergeNestedSpanStyles:!1}},parseHTML(){return[{tag:`span`,getAttrs:e=>e.hasAttribute(`style`)?(this.options.mergeNestedSpanStyles&&Yf(e),{}):!1}]},renderHTML({HTMLAttributes:e}){return[`span`,Dl(this.options.HTMLAttributes,e),0]},addCommands(){return{removeEmptyTextStyle:()=>({tr:e})=>{let{selection:t}=e;return e.doc.nodesBetween(t.from,t.to,(t,n)=>{if(t.isTextblock)return!0;t.marks.filter(e=>e.type===this.type).some(e=>Object.values(e.attrs).some(e=>!!e))||e.removeMark(n,n+t.nodeSize,this.type)}),!0}}}}),Zf=ru.create({name:`color`,addOptions(){return{types:[`textStyle`]}},addGlobalAttributes(){return[{types:this.options.types,attributes:{color:{default:null,parseHTML:e=>e.style.color?.replace(/['"]+/g,``),renderHTML:e=>e.color?{style:`color: ${e.color}`}:{}}}}]},addCommands(){return{setColor:e=>({chain:t})=>t().setMark(`textStyle`,{color:e}).run(),unsetColor:()=>({chain:e})=>e().setMark(`textStyle`,{color:null}).removeEmptyTextStyle().run()}}}),Qf=/(?:^|\s)(==(?!\s+==)((?:[^=]+))==(?!\s+==))$/,$f=/(?:^|\s)(==(?!\s+==)((?:[^=]+))==(?!\s+==))/g,ep=ql.create({name:`highlight`,addOptions(){return{multicolor:!1,HTMLAttributes:{}}},addAttributes(){return this.options.multicolor?{color:{default:null,parseHTML:e=>e.getAttribute(`data-color`)||e.style.backgroundColor,renderHTML:e=>e.color?{"data-color":e.color,style:`background-color: ${e.color}; color: inherit`}:{}}}:{}},parseHTML(){return[{tag:`mark`}]},renderHTML({HTMLAttributes:e}){return[`mark`,Dl(this.options.HTMLAttributes,e),0]},addCommands(){return{setHighlight:e=>({commands:t})=>t.setMark(this.name,e),toggleHighlight:e=>({commands:t})=>t.toggleMark(this.name,e),unsetHighlight:()=>({commands:e})=>e.unsetMark(this.name)}},addKeyboardShortcuts(){return{"Mod-Shift-h":()=>this.editor.commands.toggleHighlight()}},addInputRules(){return[af({find:Qf,type:this.type})]},addPasteRules(){return[df({find:$f,type:this.type})]}}),tp=`numeric`,np=`ascii`,rp=`alpha`,ip=`asciinumeric`,ap=`alphanumeric`,op=`domain`,sp=`emoji`,cp=`whitespace`;function lp(e,t){return e in t||(t[e]=[]),t[e]}function up(e,t,n){t[tp]&&(t[ip]=!0,t[ap]=!0),t[np]&&(t[ip]=!0,t[rp]=!0),t[ip]&&(t[ap]=!0),t[rp]&&(t[ap]=!0),t[ap]&&(t[op]=!0),t[sp]&&(t[op]=!0);for(let r in t){let t=lp(r,n);t.indexOf(e)<0&&t.push(e)}}function dp(e,t){let n={};for(let r in t)t[r].indexOf(e)>=0&&(n[r]=!0);return n}function fp(e=null){this.j={},this.jr=[],this.jd=null,this.t=e}fp.groups={},fp.prototype={accepts(){return!!this.t},go(e){let t=this,n=t.j[e];if(n)return n;for(let n=0;n<t.jr.length;n++){let r=t.jr[n][0],i=t.jr[n][1];if(i&&r.test(e))return i}return t.jd},has(e,t=!1){return t?e in this.j:!!this.go(e)},ta(e,t,n,r){for(let i=0;i<e.length;i++)this.tt(e[i],t,n,r)},tr(e,t,n,r){r||=fp.groups;let i;return t&&t.j?i=t:(i=new fp(t),n&&r&&up(t,n,r)),this.jr.push([e,i]),i},ts(e,t,n,r){let i=this,a=e.length;if(!a)return i;for(let t=0;t<a-1;t++)i=i.tt(e[t]);return i.tt(e[a-1],t,n,r)},tt(e,t,n,r){r||=fp.groups;let i=this;if(t&&t.j)return i.j[e]=t,t;let a=t,o,s=i.go(e);return s?(o=new fp,Object.assign(o.j,s.j),o.jr.push.apply(o.jr,s.jr),o.jd=s.jd,o.t=s.t):o=new fp,a&&(r&&(o.t&&typeof o.t==`string`?up(a,Object.assign(dp(o.t,r),n),r):n&&up(a,n,r)),o.t=a),i.j[e]=o,o}};let Q=(e,t,n,r,i)=>e.ta(t,n,r,i),pp=(e,t,n,r,i)=>e.tr(t,n,r,i),mp=(e,t,n,r,i)=>e.ts(t,n,r,i),$=(e,t,n,r,i)=>e.tt(t,n,r,i),hp=`WORD`,gp=`UWORD`,_p=`ASCIINUMERICAL`,vp=`ALPHANUMERICAL`,yp=`LOCALHOST`,bp=`UTLD`,xp=`SCHEME`,Sp=`SLASH_SCHEME`,Cp=`OPENBRACE`,wp=`CLOSEBRACE`,Tp=`OPENBRACKET`,Ep=`CLOSEBRACKET`,Dp=`OPENPAREN`,Op=`CLOSEPAREN`,kp=`OPENANGLEBRACKET`,Ap=`CLOSEANGLEBRACKET`,jp=`FULLWIDTHLEFTPAREN`,Mp=`FULLWIDTHRIGHTPAREN`,Np=`LEFTCORNERBRACKET`,Pp=`RIGHTCORNERBRACKET`,Fp=`LEFTWHITECORNERBRACKET`,Ip=`RIGHTWHITECORNERBRACKET`,Lp=`FULLWIDTHLESSTHAN`,Rp=`FULLWIDTHGREATERTHAN`,zp=`AMPERSAND`,Bp=`APOSTROPHE`,Vp=`ASTERISK`,Hp=`BACKSLASH`,Up=`BACKTICK`,Wp=`CARET`,Gp=`COLON`,Kp=`COMMA`,qp=`DOLLAR`,Jp=`EQUALS`,Yp=`EXCLAMATION`,Xp=`HYPHEN`,Zp=`PERCENT`,Qp=`PIPE`,$p=`PLUS`,em=`POUND`,tm=`QUERY`,nm=`QUOTE`,rm=`FULLWIDTHMIDDLEDOT`,im=`SEMI`,am=`SLASH`,om=`TILDE`,sm=`UNDERSCORE`,cm=`EMOJI`;var lm=Object.freeze({__proto__:null,ALPHANUMERICAL:vp,AMPERSAND:zp,APOSTROPHE:Bp,ASCIINUMERICAL:_p,ASTERISK:Vp,AT:`AT`,BACKSLASH:Hp,BACKTICK:Up,CARET:Wp,CLOSEANGLEBRACKET:Ap,CLOSEBRACE:wp,CLOSEBRACKET:Ep,CLOSEPAREN:Op,COLON:Gp,COMMA:Kp,DOLLAR:qp,DOT:`DOT`,EMOJI:cm,EQUALS:Jp,EXCLAMATION:Yp,FULLWIDTHGREATERTHAN:Rp,FULLWIDTHLEFTPAREN:jp,FULLWIDTHLESSTHAN:Lp,FULLWIDTHMIDDLEDOT:rm,FULLWIDTHRIGHTPAREN:Mp,HYPHEN:Xp,LEFTCORNERBRACKET:Np,LEFTWHITECORNERBRACKET:Fp,LOCALHOST:yp,NL:`NL`,NUM:`NUM`,OPENANGLEBRACKET:kp,OPENBRACE:Cp,OPENBRACKET:Tp,OPENPAREN:Dp,PERCENT:Zp,PIPE:Qp,PLUS:$p,POUND:em,QUERY:tm,QUOTE:nm,RIGHTCORNERBRACKET:Pp,RIGHTWHITECORNERBRACKET:Ip,SCHEME:xp,SEMI:im,SLASH:am,SLASH_SCHEME:Sp,SYM:`SYM`,TILDE:om,TLD:`TLD`,UNDERSCORE:sm,UTLD:bp,UWORD:gp,WORD:hp,WS:`WS`});let um=/[a-z]/,dm=/[a-z]/i,fm=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]|\u{FE0F}/u;try{dm=RegExp(`\\p{L}`,`u`),fm=RegExp(`\\p{Emoji}`,`u`)}catch{}let pm=/\d/,mm=/\s/,hm=null,gm=null;function _m(e=[]){let t={};fp.groups=t;let n=new fp;hm??=xm(`aaa1rp3bb0ott3vie4c1le2ogado5udhabi7c0ademy5centure6ountant0s9o1tor4d0s1ult4e0g1ro2tna4f0l1rica5g0akhan5ency5i0g1rbus3force5tel5kdn3l0ibaba4pay4lfinanz6state5y2sace3tom5m0azon4ericanexpress7family11x2fam3ica3sterdam8nalytics7droid5quan4z2o0l2partments8p0le4q0uarelle8r0ab1mco4chi3my2pa2t0e3s0da2ia2sociates9t0hleta5torney7u0ction5di0ble3o3spost5thor3o0s4w0s2x0a2z0ure5ba0by2idu3namex4d1k2r0celona5laycard4s5efoot5gains6seball5ketball8uhaus5yern5b0c1t1va3cg1n2d1e0ats2uty4er2rlin4st0buy5t2f1g1h0arti5i0ble3d1ke2ng0o3o1z2j1lack0friday9ockbuster8g1omberg7ue3m0s1w2n0pparibas9o0ats3ehringer8fa2m1nd2o0k0ing5sch2tik2on4t1utique6x2r0adesco6idgestone9oadway5ker3ther5ussels7s1t1uild0ers6siness6y1zz3v1w1y1z0h3ca0b1fe2l0l1vinklein9m0era3p2non3petown5ital0one8r0avan4ds2e0er0s4s2sa1e1h1ino4t0ering5holic7ba1n1re3c1d1enter4o1rn3f0a1d2g1h0anel2nel4rity4se2t2eap3intai5ristmas6ome4urch5i0priani6rcle4sco3tadel4i0c2y3k1l0aims4eaning6ick2nic1que6othing5ud3ub0med6m1n1o0ach3des3ffee4llege4ogne5m0mbank4unity6pany2re3uter5sec4ndos3struction8ulting7tact3ractors9oking4l1p2rsica5untry4pon0s4rses6pa2r0edit0card4union9icket5own3s1uise0s6u0isinella9v1w1x1y0mru3ou3z2dad1nce3ta1e1ing3sun4y2clk3ds2e0al0er2s3gree4livery5l1oitte5ta3mocrat6ntal2ist5si0gn4v2hl2iamonds6et2gital5rect0ory7scount3ver5h2y2j1k1m1np2o0cs1tor4g1mains5t1wnload7rive4tv2ubai3pont4rban5vag2r2z2earth3t2c0o2deka3u0cation8e1g1mail3erck5nergy4gineer0ing9terprises10pson4quipment8r0icsson6ni3s0q1tate5t1u0rovision8s2vents5xchange6pert3osed4ress5traspace10fage2il1rwinds6th3mily4n0s2rm0ers5shion4t3edex3edback6rrari3ero6i0delity5o2lm2nal1nce1ial7re0stone6mdale6sh0ing5t0ness6j1k1lickr3ghts4r2orist4wers5y2m1o0o0d1tball6rd1ex2sale4um3undation8x2r0ee1senius7l1ogans4ntier7tr2ujitsu5n0d2rniture7tbol5yi3ga0l0lery3o1up4me0s3p1rden4y2b0iz3d0n2e0a1nt0ing5orge5f1g0ee3h1i0ft0s3ves2ing5l0ass3e1obal2o4m0ail3bh2o1x2n1odaddy5ld0point6f2odyear5g0le4p1t1v2p1q1r0ainger5phics5tis4een3ipe3ocery4up4s1t1u0cci3ge2ide2tars5ru3w1y2hair2mburg5ngout5us3bo2dfc0bank7ealth0care8lp1sinki6re1mes5iphop4samitsu7tachi5v2k0t2m1n1ockey4ldings5iday5medepot5goods5s0ense7nda3rse3spital5t0ing5t0els3mail5use3w2r1sbc3t1u0ghes5yatt3undai7ibm2cbc2e1u2d1e0ee3fm2kano4l1m0amat4db2mo0bilien9n0c1dustries8finiti5o2g1k1stitute6urance4e4t0ernational10uit4vestments10o1piranga7q1r0ish4s0maili5t0anbul7t0au2v3jaguar4va3cb2e0ep2tzt3welry6io2ll2m0p2nj2o0bs1urg4t1y2p0morgan6rs3uegos6kaufen5ddi3e0rryhotels6properties14fh2g1h1i0a1ds2m1ndle4tchen5wi3m1n1oeln3matsu5sher5p0mg2n2r0d1ed3uokgroup8w1y0oto4z2la0caixa5mborghini8er3nd0rover6xess5salle5t0ino3robe5w0yer5b1c1ds2ease3clerc5frak4gal2o2xus4gbt3i0dl2fe0insurance9style7ghting6ke2lly3mited4o2ncoln4k2ve1ing5k1lc1p2oan0s3cker3us3l1ndon4tte1o3ve3pl0financial11r1s1t0d0a3u0ndbeck6xe1ury5v1y2ma0drid4if1son4keup4n0agement7go3p1rket0ing3s4riott5shalls7ttel5ba2c0kinsey7d1e0d0ia3et2lbourne7me1orial6n0u2rck0msd7g1h1iami3crosoft7l1ni1t2t0subishi9k1l0b1s2m0a2n1o0bi0le4da2e1i1m1nash3ey2ster5rmon3tgage6scow4to0rcycles9v0ie4p1q1r1s0d2t0n1r2u0seum3ic4v1w1x1y1z2na0b1goya4me2vy3ba2c1e0c1t0bank4flix4work5ustar5w0s2xt0direct7us4f0l2g0o2hk2i0co2ke1on3nja3ssan1y5l1o0kia3rton4w0ruz3tv4p1r0a1w2tt2u1yc2z2obi1server7ffice5kinawa6layan0group9lo3m0ega4ne1g1l0ine5oo2pen3racle3nge4g0anic5igins6saka4tsuka4t2vh3pa0ge2nasonic7ris2s1tners4s1y3y2ccw3e0t2f0izer5g1h0armacy6d1ilips5one2to0graphy6s4ysio5ics1tet2ures6d1n0g1k2oneer5zza4k1l0ace2y0station9umbing5s3m1n0c2ohl2ker3litie5rn2st3r0axi3ess3ime3o0d0uctions8f1gressive8mo2perties3y5tection8u0dential9s1t1ub2w0c2y2qa1pon3uebec3st5racing4dio4e0ad1lestate6tor2y4cipes5d0umbrella9hab3ise0n3t2liance6n0t0als5pair3ort3ublican8st0aurant8view0s5xroth6ich0ardli6oh3l1o1p2o0cks3deo3gers4om3s0vp3u0gby3hr2n2w0e2yukyu6sa0arland6fe0ty4kura4le1on3msclub4ung5ndvik0coromant12ofi4p1rl2s1ve2xo3b0i1s2c0b1haeffler7midt4olarships8ol3ule3warz5ience5ot3d1e0arch3t2cure1ity6ek2lect4ner3rvices6ven3w1x0y3fr2g1h0angrila6rp3ell3ia1ksha5oes2p0ping5uji3w3i0lk2na1gles5te3j1k0i0n2y0pe4l0ing4m0art3ile4n0cf3o0ccer3ial4ftbank4ware6hu2lar2utions7ng1y2y2pa0ce3ort2t3r0l2s1t0ada2ples4r1tebank4farm7c0group6ockholm6rage3e3ream4udio2y3yle4u0cks3pplies3y2ort5rf1gery5zuki5v1watch4iss4x1y0dney4stems6z2tab1ipei4lk2obao4rget4tamotors6r2too4x0i3c0i2d0k2eam2ch0nology8l1masek5nnis4va3f1g1h0d1eater2re6iaa2ckets5enda4ps2res2ol4j0maxx4x2k0maxx5l1m0all4n1o0day3kyo3ols3p1ray3shiba5tal3urs3wn2yota3s3r0ade1ing4ining5vel0ers0insurance16ust3v2t1ube2i1nes3shu4v0s2w1z2ua1bank3s2g1k1nicom3versity8o2ol2ps2s1y1z2va0cations7na1guard7c1e0gas3ntures6risign5mögensberater2ung14sicherung10t2g1i0ajes4deo3g1king4llas4n1p1rgin4sa1ion4va1o3laanderen9n1odka3lvo3te1ing3o2yage5u2wales2mart4ter4ng0gou5tch0es6eather0channel12b0cam3er2site5d0ding5ibo2r3f1hoswho6ien2ki2lliamhill9n0dows4e1ners6me2oodside6rk0s2ld3w2s1tc1f3xbox3erox4ihuan4n2xx2yz3yachts4hoo3maxun5ndex5e1odobashi7ga2kohama6u0tube6t1un3za0ppos4ra3ero3ip2m1one3uerich6w2`),gm??=xm(`ελ1υ2бг1ел3дети4ею2католик6ом3мкд2он1сква6онлайн5рг3рус2ф2сайт3рб3укр3қаз3հայ3ישראל5קום3ابوظبي5رامكو5لاردن4بحرين5جزائر5سعودية6عليان5مغرب5مارات5یران5بارت2زار4يتك3ھارت5تونس4سودان3رية5شبكة4عراق2ب2مان4فلسطين6قطر3كاثوليك6وم3مصر2ليسيا5وريتانيا7قع4همراه5پاکستان7ڀارت4कॉम3नेट3भारत0म्3ोत5संगठन5বাংলা5ভারত2ৰত4ਭਾਰਤ4ભારત4ଭାରତ4இந்தியா6லங்கை6சிங்கப்பூர்11భారత్5ಭಾರತ4ഭാരതം5ලංකා4คอม3ไทย3ລາວ3გე2みんな3アマゾン4クラウド4グーグル4コム2ストア3セール3ファッション6ポイント4世界2中信1国1國1文网3亚马逊3企业2佛山2信息2健康2八卦2公司1益2台湾1灣2商城1店1标2嘉里0大酒店5在线2大拿2天主教3娱乐2家電2广东2微博2慈善2我爱你3手机2招聘2政务1府2新加坡2闻2时尚2書籍2机构2淡马锡3游戏2澳門2点看2移动2组织机构4网址1店1站1络2联通2谷歌2购物2通販2集团2電訊盈科4飞利浦3食品2餐厅2香格里拉3港2닷넷1컴2삼성2한국2`),$(n,`'`,Bp),$(n,`{`,Cp),$(n,`}`,wp),$(n,`[`,Tp),$(n,`]`,Ep),$(n,`(`,Dp),$(n,`)`,Op),$(n,`<`,kp),$(n,`>`,Ap),$(n,`（`,jp),$(n,`）`,Mp),$(n,`「`,Np),$(n,`」`,Pp),$(n,`『`,Fp),$(n,`』`,Ip),$(n,`＜`,Lp),$(n,`＞`,Rp),$(n,`&`,zp),$(n,`*`,Vp),$(n,`@`,`AT`),$(n,"`",Up),$(n,`^`,Wp),$(n,`:`,Gp),$(n,`,`,Kp),$(n,`$`,qp),$(n,`.`,`DOT`),$(n,`=`,Jp),$(n,`!`,Yp),$(n,`-`,Xp),$(n,`%`,Zp),$(n,`|`,Qp),$(n,`+`,$p),$(n,`#`,em),$(n,`?`,tm),$(n,`"`,nm),$(n,`/`,am),$(n,`;`,im),$(n,`~`,om),$(n,`_`,sm),$(n,`\\`,Hp),$(n,`・`,rm);let r=pp(n,pm,`NUM`,{[tp]:!0});pp(r,pm,r);let i=pp(r,um,_p,{[ip]:!0}),a=pp(r,dm,vp,{[ap]:!0}),o=pp(n,um,hp,{[np]:!0});pp(o,pm,i),pp(o,um,o),pp(i,pm,i),pp(i,um,i);let s=pp(n,dm,gp,{[rp]:!0});pp(s,um),pp(s,pm,a),pp(s,dm,s),pp(a,pm,a),pp(a,um),pp(a,dm,a);let c=$(n,`
`,`NL`,{[cp]:!0}),l=$(n,`\r`,`WS`,{[cp]:!0}),u=pp(n,mm,`WS`,{[cp]:!0});$(n,`￼`,u),$(l,`
`,c),$(l,`￼`,u),pp(l,mm,u),$(u,`\r`),$(u,`
`),pp(u,mm,u),$(u,`￼`,u);let d=pp(n,fm,cm,{[sp]:!0});$(d,`#`),pp(d,fm,d),$(d,`️`,d);let f=$(d,`‍`);$(f,`#`),pp(f,fm,d);let p=[[um,o],[pm,i]],m=[[um,null],[dm,s],[pm,a]];for(let e=0;e<hm.length;e++)bm(n,hm[e],`TLD`,hp,p);for(let e=0;e<gm.length;e++)bm(n,gm[e],bp,gp,m);up(`TLD`,{tld:!0,ascii:!0},t),up(bp,{utld:!0,alpha:!0},t),bm(n,`file`,xp,hp,p),bm(n,`mailto`,xp,hp,p),bm(n,`http`,Sp,hp,p),bm(n,`https`,Sp,hp,p),bm(n,`ftp`,Sp,hp,p),bm(n,`ftps`,Sp,hp,p),up(xp,{scheme:!0,ascii:!0},t),up(Sp,{slashscheme:!0,ascii:!0},t),e=e.sort((e,t)=>e[0]>t[0]?1:-1);for(let t=0;t<e.length;t++){let r=e[t][0],i=e[t][1]?{scheme:!0}:{slashscheme:!0};r.indexOf(`-`)>=0?i[op]=!0:um.test(r)?pm.test(r)?i[ip]=!0:i[np]=!0:i[tp]=!0,mp(n,r,r,i)}return mp(n,`localhost`,yp,{ascii:!0}),n.jd=new fp(`SYM`),{start:n,tokens:Object.assign({groups:t},lm)}}function vm(e,t){let n=ym(t.replace(/[A-Z]/g,e=>e.toLowerCase())),r=n.length,i=[],a=0,o=0;for(;o<r;){let s=e,c=null,l=0,u=null,d=-1,f=-1;for(;o<r&&(c=s.go(n[o]));)s=c,s.accepts()?(d=0,f=0,u=s):d>=0&&(d+=n[o].length,f++),l+=n[o].length,a+=n[o].length,o++;a-=d,o-=f,l-=d,i.push({t:u.t,v:t.slice(a-l,a),s:a-l,e:a})}return i}function ym(e){let t=[],n=e.length,r=0;for(;r<n;){let i=e.charCodeAt(r),a,o=i<55296||i>56319||r+1===n||(a=e.charCodeAt(r+1))<56320||a>57343?e[r]:e.slice(r,r+2);t.push(o),r+=o.length}return t}function bm(e,t,n,r,i){let a,o=t.length;for(let n=0;n<o-1;n++){let o=t[n];e.j[o]?a=e.j[o]:(a=new fp(r),a.jr=i.slice(),e.j[o]=a),e=a}return a=new fp(n),a.jr=i.slice(),e.j[t[o-1]]=a,a}function xm(e){let t=[],n=[],r=0;for(;r<e.length;){let i=0;for(;`0123456789`.indexOf(e[r+i])>=0;)i++;if(i>0){t.push(n.join(``));for(let t=parseInt(e.substring(r,r+i),10);t>0;t--)n.pop();r+=i}else n.push(e[r]),r++}return t}let Sm={defaultProtocol:`http`,events:null,format:wm,formatHref:wm,nl2br:!1,tagName:`a`,target:null,rel:null,validate:!0,truncate:1/0,className:null,attributes:null,ignoreTags:[],ignoreClasses:[],render:null};function Cm(e,t=null){let n=Object.assign({},Sm);e&&(n=Object.assign(n,e instanceof Cm?e.o:e));let r=n.ignoreTags,i=[];for(let e=0;e<r.length;e++)i.push(r[e].toUpperCase());this.o=n,t&&(this.defaultRender=t),this.ignoreTags=i,this.ignoreClasses=n.ignoreClasses.slice()}Cm.prototype={o:Sm,ignoreTags:[],ignoreClasses:[],isIgnoredClass(e){if(typeof e!=`string`||this.ignoreClasses.length===0)return!1;let t=e.split(/\s+/);for(let e=0;e<t.length;e++)if(this.ignoreClasses.indexOf(t[e])>=0)return!0;return!1},defaultRender(e){return e},check(e){return this.get(`validate`,e.toString(),e)},get(e,t,n){let r=t!=null,i=this.o[e];return i&&(typeof i==`object`?(i=n.t in i?i[n.t]:Sm[e],typeof i==`function`&&r&&(i=i(t,n))):typeof i==`function`&&r&&(i=i(t,n.t,n)),i)},getObj(e,t,n){let r=this.o[e];return typeof r==`function`&&t!=null&&(r=r(t,n.t,n)),r},render(e){let t=e.render(this);return(this.get(`render`,null,e)||this.defaultRender)(t,e.t,e)}};function wm(e){return e}function Tm(e,t){this.t=`token`,this.v=e,this.tk=t}Tm.prototype={isLink:!1,toString(){return this.v},toHref(e){return this.toString()},toFormattedString(e){let t=this.toString(),n=e.get(`truncate`,t,this),r=e.get(`format`,t,this);return n&&r.length>n?r.substring(0,n)+`…`:r},toFormattedHref(e){return e.get(`formatHref`,this.toHref(e.get(`defaultProtocol`)),this)},startIndex(){return this.tk[0].s},endIndex(){return this.tk[this.tk.length-1].e},toObject(e=Sm.defaultProtocol){return{type:this.t,value:this.toString(),isLink:this.isLink,href:this.toHref(e),start:this.startIndex(),end:this.endIndex()}},toFormattedObject(e){return{type:this.t,value:this.toFormattedString(e),isLink:this.isLink,href:this.toFormattedHref(e),start:this.startIndex(),end:this.endIndex()}},validate(e){return e.get(`validate`,this.toString(),this)},render(e){let t=this,n=this.toHref(e.get(`defaultProtocol`)),r=e.get(`formatHref`,n,this),i=e.get(`tagName`,n,t),a=this.toFormattedString(e),o={},s=e.get(`className`,n,t),c=e.get(`target`,n,t),l=e.get(`rel`,n,t),u=e.getObj(`attributes`,n,t),d=e.getObj(`events`,n,t);return o.href=r,s&&(o.class=s),c&&(o.target=c),l&&(o.rel=l),u&&Object.assign(o,u),{tagName:i,attributes:o,content:a,eventListeners:d}}};function Em(e,t){class n extends Tm{constructor(t,n){super(t,n),this.t=e}}for(let e in t)n.prototype[e]=t[e];return n.t=e,n}let Dm=Em(`email`,{isLink:!0,toHref(){return`mailto:`+this.toString()}}),Om=Em(`text`),km=Em(`nl`),Am=Em(`url`,{isLink:!0,toHref(e=Sm.defaultProtocol){return this.hasProtocol()?this.v:`${e}://${this.v}`},hasProtocol(){let e=this.tk;return e.length>=2&&e[0].t!==yp&&e[1].t===Gp}}),jm=e=>new fp(e);function Mm({groups:e}){let t=e.domain.concat([zp,Vp,`AT`,Hp,Up,Wp,qp,Jp,Xp,`NUM`,Zp,Qp,$p,em,am,`SYM`,om,sm]),n=[Bp,Gp,Kp,`DOT`,Yp,Zp,tm,nm,im,kp,Ap,Cp,wp,Ep,Tp,Dp,Op,jp,Mp,Np,Pp,Fp,Ip,Lp,Rp],r=[zp,Bp,Vp,Hp,Up,Wp,qp,Jp,Xp,Cp,wp,Zp,Qp,$p,em,tm,am,`SYM`,om,sm],i=jm(),a=$(i,om);Q(a,r,a),Q(a,e.domain,a);let o=jm(),s=jm(),c=jm();Q(i,e.domain,o),Q(i,e.scheme,s),Q(i,e.slashscheme,c),Q(o,r,a),Q(o,e.domain,o);let l=$(o,`AT`);$(a,`AT`,l),$(s,`AT`,l),$(c,`AT`,l);let u=$(a,`DOT`);Q(u,r,a),Q(u,e.domain,a);let d=jm();Q(l,e.domain,d),Q(d,e.domain,d);let f=$(d,`DOT`);Q(f,e.domain,d);let p=jm(Dm);Q(f,e.tld,p),Q(f,e.utld,p),$(l,yp,p);let m=$(d,Xp);$(m,Xp,m),Q(m,e.domain,d),Q(p,e.domain,d),$(p,`DOT`,f),$(p,Xp,m);let h=$(o,Xp),g=$(o,`DOT`);$(h,Xp,h),Q(h,e.domain,o),Q(g,r,a),Q(g,e.domain,o);let _=jm(Am);Q(g,e.tld,_),Q(g,e.utld,_),Q(_,e.domain,o),Q(_,r,a),$(_,`DOT`,g),$(_,Xp,h),$(_,`AT`,l);let v=$(_,Gp),y=jm(Am);Q(v,e.numeric,y);let b=jm(Am),x=jm();Q(b,t,b),Q(b,n,x),Q(x,t,b),Q(x,n,x),$(_,am,b),$(y,am,b),$(_,tm,x),$(_,em,b),$(y,tm,x),$(y,em,b);let S=$(s,Gp),C=$(c,Gp),ee=$(C,am),w=$(ee,am);Q(s,e.domain,o),$(s,`DOT`,g),$(s,Xp,h),Q(c,e.domain,o),$(c,`DOT`,g),$(c,Xp,h),Q(S,e.domain,b),$(S,am,b),$(S,tm,b),Q(w,e.domain,b),Q(w,t,b),$(w,am,b);let T=[[Cp,wp],[Tp,Ep],[Dp,Op],[kp,Ap],[jp,Mp],[Np,Pp],[Fp,Ip],[Lp,Rp]];for(let e=0;e<T.length;e++){let[r,i]=T[e],a=$(b,r);$(x,r,a);let o=jm(Am);Q(a,t,o);let s=jm();Q(a,n,s),$(a,i,b),Q(o,t,o),Q(o,n,s),Q(s,t,o),Q(s,n,s),$(o,i,b),$(s,i,b)}return $(i,yp,_),$(i,`NL`,km),{start:i,tokens:lm}}function Nm(e,t,n){let r=n.length,i=0,a=[],o=[],s=[];for(;i<r;){let c=e,l=null,u=null,d=0,f=null,p=-1,m=[];for(;i<r&&!(l=c.go(n[i].t));)o.push(n[i++]);for(;i<r&&(u=l||c.go(n[i].t));)if(l=null,c=u,i++,d++,c.accepts())p=0,f=c,m=[];else if(p>=0&&p++,m.push(c),s[i]&&s[i].has(c))break;for(let e=0,t=i-m.length+1;e<m.length;e++,t++)(s[t]||(s[t]=new Set)).add(m[e]);if(p<0)i-=d,i<r&&(o.push(n[i]),i++);else{o.length>0&&(a.push(Pm(Om,t,o)),o=[]),i-=p,d-=p;let e=f.t,r=n.slice(i-d,i);a.push(Pm(e,t,r))}}return o.length>0&&a.push(Pm(Om,t,o)),a}function Pm(e,t,n){let r=n[0].s,i=n[n.length-1].e;return new e(t.slice(r,i),n)}let Fm=typeof console<`u`&&console&&console.warn||(()=>{}),Im={scanner:null,parser:null,tokenQueue:[],pluginQueue:[],customSchemes:[],initialized:!1};function Lm(){return fp.groups={},Im.scanner=null,Im.parser=null,Im.tokenQueue=[],Im.pluginQueue=[],Im.customSchemes=[],Im.initialized=!1,Im}function Rm(e,t=!1){if(Im.initialized&&Fm(`linkifyjs: already initialized - will not register custom scheme "${e}" until manual call of linkify.init(). Register all schemes and plugins before invoking linkify the first time.`),!/^[0-9a-z]+(-[0-9a-z]+)*$/.test(e))throw Error(`linkifyjs: incorrect scheme format.
1. Must only contain digits, lowercase ASCII letters or "-"
2. Cannot start or end with "-"
3. "-" cannot repeat`);Im.customSchemes.push([e,t])}function zm(){Im.scanner=_m(Im.customSchemes);for(let e=0;e<Im.tokenQueue.length;e++)Im.tokenQueue[e][1]({scanner:Im.scanner});Im.parser=Mm(Im.scanner.tokens);for(let e=0;e<Im.pluginQueue.length;e++)Im.pluginQueue[e][1]({scanner:Im.scanner,parser:Im.parser});return Im.initialized=!0,Im}function Bm(e){return Im.initialized||zm(),Nm(Im.parser.start,e,vm(Im.scanner.start,e))}Bm.scan=vm;function Vm(e,t=null,n=null){if(t&&typeof t==`object`){if(n)throw Error(`linkifyjs: Invalid link type ${t}; must be a string`);n=t,t=null}let r=new Cm(n),i=Bm(e),a=[];for(let e=0;e<i.length;e++){let n=i[e];n.isLink&&(!t||n.t===t)&&r.check(n)&&a.push(n.toFormattedObject(r))}return a}let Hm=`[\0- \xA0 ᠎ -\u2029 　]`,Um=RegExp(Hm),Wm=RegExp(`${Hm}$`),Gm=RegExp(Hm,`g`);function Km(e){return e.length===1?e[0].isLink:e.length===3&&e[1].isLink?[`()`,`[]`].includes(e[0].value+e[2].value):!1}function qm(e){return new zr({key:new Hr(`autolink`),appendTransaction:(t,n,r)=>{let i=t.some(e=>e.docChanged)&&!n.doc.eq(r.doc),a=t.some(e=>e.getMeta(`preventAutolink`));if(!i||a)return;let{tr:o}=r;if(Ed(gd(n.doc,[...t])).forEach(({newRange:t})=>{let n=vd(r.doc,t,e=>e.isTextblock),i,a;if(n.length>1)i=n[0],a=r.doc.textBetween(i.pos,i.pos+i.node.nodeSize,void 0,` `);else if(n.length){let e=r.doc.textBetween(t.from,t.to,` `,` `);if(!Wm.test(e))return;i=n[0],a=r.doc.textBetween(i.pos,t.to,void 0,` `)}if(i&&a){let t=a.split(Um).filter(Boolean);if(t.length<=0)return!1;let n=t[t.length-1],s=i.pos+a.lastIndexOf(n);if(!n)return!1;let c=Bm(n).map(t=>t.toObject(e.defaultProtocol));if(!Km(c))return!1;c.filter(e=>e.isLink).map(e=>({...e,from:s+e.start+1,to:s+e.end+1})).filter(e=>!r.schema.marks.code||!r.doc.rangeHasMark(e.from,e.to,r.schema.marks.code)).filter(t=>e.validate(t.value)).filter(t=>e.shouldAutoLink(t.value)).forEach(t=>{Dd(t.from,t.to,r.doc).some(t=>t.mark.type===e.type)||o.addMark(t.from,t.to,e.type.create({href:t.href}))})}}),o.steps.length)return o}})}function Jm(e){return new zr({key:new Hr(`handleClickLink`),props:{handleClick:(t,n,r)=>{if(r.button!==0||!t.editable)return!1;let i=r.target,a=[];for(;i.nodeName!==`DIV`;)a.push(i),i=i.parentNode;if(!a.find(e=>e.nodeName===`A`))return!1;let o=Cd(t.state,e.type.name),s=r.target,c=s?.href??o.href,l=s?.target??o.target;return s&&c?(window.open(c,l),!0):!1}}})}function Ym(e){return new zr({key:new Hr(`handlePasteLink`),props:{handlePaste:(t,n,r)=>{let{state:i}=t,{selection:a}=i,{empty:o}=a;if(o)return!1;let s=``;r.content.forEach(e=>{s+=e.textContent});let c=Vm(s,{defaultProtocol:e.defaultProtocol}).find(e=>e.isLink&&e.value===s);return!s||!c?!1:e.editor.commands.setMark(e.type,{href:c.href})}}})}function Xm(e,t){let n=[`http`,`https`,`ftp`,`ftps`,`mailto`,`tel`,`callto`,`sms`,`cid`,`xmpp`];return t&&t.forEach(e=>{let t=typeof e==`string`?e:e.scheme;t&&n.push(t)}),!e||e.replace(Gm,``).match(RegExp(`^(?:(?:${n.join(`|`)}):|[^a-z]|[a-z0-9+.\-]+(?:[^a-z+.\-:]|$))`,`i`))}let Zm=ql.create({name:`link`,priority:1e3,keepOnSplit:!1,exitable:!0,onCreate(){this.options.validate&&!this.options.shouldAutoLink&&(this.options.shouldAutoLink=this.options.validate,console.warn("The `validate` option is deprecated. Rename to the `shouldAutoLink` option instead.")),this.options.protocols.forEach(e=>{typeof e==`string`?Rm(e):Rm(e.scheme,e.optionalSlashes)})},onDestroy(){Lm()},inclusive(){return this.options.autolink},addOptions(){return{openOnClick:!0,linkOnPaste:!0,autolink:!0,protocols:[],defaultProtocol:`http`,HTMLAttributes:{target:`_blank`,rel:`noopener noreferrer nofollow`,class:null},isAllowedUri:(e,t)=>!!Xm(e,t.protocols),validate:e=>!!e,shouldAutoLink:e=>!!e}},addAttributes(){return{href:{default:null,parseHTML(e){return e.getAttribute(`href`)}},target:{default:this.options.HTMLAttributes.target},rel:{default:this.options.HTMLAttributes.rel},class:{default:this.options.HTMLAttributes.class}}},parseHTML(){return[{tag:`a[href]`,getAttrs:e=>{let t=e.getAttribute(`href`);return!t||!this.options.isAllowedUri(t,{defaultValidate:e=>!!Xm(e,this.options.protocols),protocols:this.options.protocols,defaultProtocol:this.options.defaultProtocol})?!1:null}}]},renderHTML({HTMLAttributes:e}){return this.options.isAllowedUri(e.href,{defaultValidate:e=>!!Xm(e,this.options.protocols),protocols:this.options.protocols,defaultProtocol:this.options.defaultProtocol})?[`a`,Dl(this.options.HTMLAttributes,e),0]:[`a`,Dl(this.options.HTMLAttributes,{...e,href:``}),0]},addCommands(){return{setLink:e=>({chain:t})=>{let{href:n}=e;return this.options.isAllowedUri(n,{defaultValidate:e=>!!Xm(e,this.options.protocols),protocols:this.options.protocols,defaultProtocol:this.options.defaultProtocol})?t().setMark(this.name,e).setMeta(`preventAutolink`,!0).run():!1},toggleLink:e=>({chain:t})=>{let{href:n}=e;return this.options.isAllowedUri(n,{defaultValidate:e=>!!Xm(e,this.options.protocols),protocols:this.options.protocols,defaultProtocol:this.options.defaultProtocol})?t().toggleMark(this.name,e,{extendEmptyMarkRange:!0}).setMeta(`preventAutolink`,!0).run():!1},unsetLink:()=>({chain:e})=>e().unsetMark(this.name,{extendEmptyMarkRange:!0}).setMeta(`preventAutolink`,!0).run()}},addPasteRules(){return[df({find:e=>{let t=[];if(e){let{protocols:n,defaultProtocol:r}=this.options,i=Vm(e).filter(e=>e.isLink&&this.options.isAllowedUri(e.value,{defaultValidate:e=>!!Xm(e,n),protocols:n,defaultProtocol:r}));i.length&&i.forEach(e=>t.push({text:e.value,data:{href:e.href},index:e.start}))}return t},type:this.type,getAttributes:e=>({href:e.data?.href})})]},addProseMirrorPlugins(){let e=[],{protocols:t,defaultProtocol:n}=this.options;return this.options.autolink&&e.push(qm({type:this.type,defaultProtocol:this.options.defaultProtocol,validate:e=>this.options.isAllowedUri(e,{defaultValidate:e=>!!Xm(e,t),protocols:t,defaultProtocol:n}),shouldAutoLink:this.options.shouldAutoLink})),this.options.openOnClick===!0&&e.push(Jm({type:this.type})),this.options.linkOnPaste&&e.push(Ym({editor:this.editor,defaultProtocol:this.options.defaultProtocol,type:this.type})),e}}),Qm=ru.create({name:`placeholder`,addOptions(){return{emptyEditorClass:`is-editor-empty`,emptyNodeClass:`is-empty`,placeholder:`Write something …`,showOnlyWhenEditable:!0,showOnlyCurrent:!0,includeChildren:!1}},addProseMirrorPlugins(){return[new zr({key:new Hr(`placeholder`),props:{decorations:({doc:e,selection:t})=>{let n=this.editor.isEditable||!this.options.showOnlyWhenEditable,{anchor:r}=t,i=[];if(!n)return null;let a=this.editor.isEmpty;return e.descendants((e,t)=>{let n=r>=t&&r<=t+e.nodeSize,o=!e.isLeaf&&Md(e);if((n||!this.options.showOnlyCurrent)&&o){let r=[this.options.emptyNodeClass];a&&r.push(this.options.emptyEditorClass);let o=ks.node(t,t+e.nodeSize,{class:r.join(` `),"data-placeholder":typeof this.options.placeholder==`function`?this.options.placeholder({editor:this.editor,node:e,pos:t,hasAnchor:n}):this.options.placeholder});i.push(o)}return this.options.includeChildren}),Ms.create(e,i)}}})]}}),$m=lf.create({name:`taskList`,addOptions(){return{itemTypeName:`taskItem`,HTMLAttributes:{}}},group:`block list`,content(){return`${this.options.itemTypeName}+`},parseHTML(){return[{tag:`ul[data-type="${this.name}"]`,priority:51}]},renderHTML({HTMLAttributes:e}){return[`ul`,Dl(this.options.HTMLAttributes,e,{"data-type":this.name}),0]},addCommands(){return{toggleTaskList:()=>({commands:e})=>e.toggleList(this.name,this.options.itemTypeName)}},addKeyboardShortcuts(){return{"Mod-Shift-9":()=>this.editor.commands.toggleTaskList()}}}),eh=ql.create({name:`underline`,addOptions(){return{HTMLAttributes:{}}},parseHTML(){return[{tag:`u`},{style:`text-decoration`,consuming:!1,getAttrs:e=>e.includes(`underline`)?{}:!1}]},renderHTML({HTMLAttributes:e}){return[`u`,Dl(this.options.HTMLAttributes,e),0]},addCommands(){return{setUnderline:()=>({commands:e})=>e.setMark(this.name),toggleUnderline:()=>({commands:e})=>e.toggleMark(this.name),unsetUnderline:()=>({commands:e})=>e.unsetMark(this.name)}},addKeyboardShortcuts(){return{"Mod-u":()=>this.editor.commands.toggleUnderline(),"Mod-U":()=>this.editor.commands.toggleUnderline()}}}),th=/^\s*>\s$/,nh=lf.create({name:`blockquote`,addOptions(){return{HTMLAttributes:{}}},content:`block+`,group:`block`,defining:!0,parseHTML(){return[{tag:`blockquote`}]},renderHTML({HTMLAttributes:e}){return[`blockquote`,Dl(this.options.HTMLAttributes,e),0]},addCommands(){return{setBlockquote:()=>({commands:e})=>e.wrapIn(this.name),toggleBlockquote:()=>({commands:e})=>e.toggleWrap(this.name),unsetBlockquote:()=>({commands:e})=>e.lift(this.name)}},addKeyboardShortcuts(){return{"Mod-Shift-b":()=>this.editor.commands.toggleBlockquote()}},addInputRules(){return[cf({find:th,type:this.type})]}}),rh=/(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))$/,ih=/(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))/g,ah=/(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))$/,oh=/(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))/g,sh=ql.create({name:`bold`,addOptions(){return{HTMLAttributes:{}}},parseHTML(){return[{tag:`strong`},{tag:`b`,getAttrs:e=>e.style.fontWeight!==`normal`&&null},{style:`font-weight=400`,clearMark:e=>e.type.name===this.name},{style:`font-weight`,getAttrs:e=>/^(bold(er)?|[5-9]\d{2,})$/.test(e)&&null}]},renderHTML({HTMLAttributes:e}){return[`strong`,Dl(this.options.HTMLAttributes,e),0]},addCommands(){return{setBold:()=>({commands:e})=>e.setMark(this.name),toggleBold:()=>({commands:e})=>e.toggleMark(this.name),unsetBold:()=>({commands:e})=>e.unsetMark(this.name)}},addKeyboardShortcuts(){return{"Mod-b":()=>this.editor.commands.toggleBold(),"Mod-B":()=>this.editor.commands.toggleBold()}},addInputRules(){return[af({find:rh,type:this.type}),af({find:ah,type:this.type})]},addPasteRules(){return[df({find:ih,type:this.type}),df({find:oh,type:this.type})]}}),ch=`textStyle`,lh=/^\s*([-+*])\s$/,uh=lf.create({name:`bulletList`,addOptions(){return{itemTypeName:`listItem`,HTMLAttributes:{},keepMarks:!1,keepAttributes:!1}},group:`block list`,content(){return`${this.options.itemTypeName}+`},parseHTML(){return[{tag:`ul`}]},renderHTML({HTMLAttributes:e}){return[`ul`,Dl(this.options.HTMLAttributes,e),0]},addCommands(){return{toggleBulletList:()=>({commands:e,chain:t})=>this.options.keepAttributes?t().toggleList(this.name,this.options.itemTypeName,this.options.keepMarks).updateAttributes(`listItem`,this.editor.getAttributes(ch)).run():e.toggleList(this.name,this.options.itemTypeName,this.options.keepMarks)}},addKeyboardShortcuts(){return{"Mod-Shift-8":()=>this.editor.commands.toggleBulletList()}},addInputRules(){let e=cf({find:lh,type:this.type});return(this.options.keepMarks||this.options.keepAttributes)&&(e=cf({find:lh,type:this.type,keepMarks:this.options.keepMarks,keepAttributes:this.options.keepAttributes,getAttributes:()=>this.editor.getAttributes(ch),editor:this.editor})),[e]}}),dh=/(^|[^`])`([^`]+)`(?!`)/,fh=/(^|[^`])`([^`]+)`(?!`)/g,ph=ql.create({name:`code`,addOptions(){return{HTMLAttributes:{}}},excludes:`_`,code:!0,exitable:!0,parseHTML(){return[{tag:`code`}]},renderHTML({HTMLAttributes:e}){return[`code`,Dl(this.options.HTMLAttributes,e),0]},addCommands(){return{setCode:()=>({commands:e})=>e.setMark(this.name),toggleCode:()=>({commands:e})=>e.toggleMark(this.name),unsetCode:()=>({commands:e})=>e.unsetMark(this.name)}},addKeyboardShortcuts(){return{"Mod-e":()=>this.editor.commands.toggleCode()}},addInputRules(){return[af({find:dh,type:this.type})]},addPasteRules(){return[df({find:fh,type:this.type})]}}),mh=/^```([a-z]+)?[\s\n]$/,hh=/^~~~([a-z]+)?[\s\n]$/,gh=lf.create({name:`codeBlock`,addOptions(){return{languageClassPrefix:`language-`,exitOnTripleEnter:!0,exitOnArrowDown:!0,defaultLanguage:null,HTMLAttributes:{}}},content:`text*`,marks:``,group:`block`,code:!0,defining:!0,addAttributes(){return{language:{default:this.options.defaultLanguage,parseHTML:e=>{let{languageClassPrefix:t}=this.options;return[...e.firstElementChild?.classList||[]].filter(e=>e.startsWith(t)).map(e=>e.replace(t,``))[0]||null},rendered:!1}}},parseHTML(){return[{tag:`pre`,preserveWhitespace:`full`}]},renderHTML({node:e,HTMLAttributes:t}){return[`pre`,Dl(this.options.HTMLAttributes,t),[`code`,{class:e.attrs.language?this.options.languageClassPrefix+e.attrs.language:null},0]]},addCommands(){return{setCodeBlock:e=>({commands:t})=>t.setNode(this.name,e),toggleCodeBlock:e=>({commands:t})=>t.toggleNode(this.name,`paragraph`,e)}},addKeyboardShortcuts(){return{"Mod-Alt-c":()=>this.editor.commands.toggleCodeBlock(),Backspace:()=>{let{empty:e,$anchor:t}=this.editor.state.selection,n=t.pos===1;return!e||t.parent.type.name!==this.name?!1:n||!t.parent.textContent.length?this.editor.commands.clearNodes():!1},Enter:({editor:e})=>{if(!this.options.exitOnTripleEnter)return!1;let{state:t}=e,{selection:n}=t,{$from:r,empty:i}=n;if(!i||r.parent.type!==this.type)return!1;let a=r.parentOffset===r.parent.nodeSize-2,o=r.parent.textContent.endsWith(`

`);return!a||!o?!1:e.chain().command(({tr:e})=>(e.delete(r.pos-2,r.pos),!0)).exitCode().run()},ArrowDown:({editor:e})=>{if(!this.options.exitOnArrowDown)return!1;let{state:t}=e,{selection:n,doc:r}=t,{$from:i,empty:a}=n;if(!a||i.parent.type!==this.type||i.parentOffset!==i.parent.nodeSize-2)return!1;let o=i.after();return o===void 0?!1:r.nodeAt(o)?e.commands.command(({tr:e})=>(e.setSelection(K.near(r.resolve(o))),!0)):e.commands.exitCode()}}},addInputRules(){return[sf({find:mh,type:this.type,getAttributes:e=>({language:e[1]})}),sf({find:hh,type:this.type,getAttributes:e=>({language:e[1]})})]},addProseMirrorPlugins(){return[new zr({key:new Hr(`codeBlockVSCodeHandler`),props:{handlePaste:(e,t)=>{if(!t.clipboardData||this.editor.isActive(this.type.name))return!1;let n=t.clipboardData.getData(`text/plain`),r=t.clipboardData.getData(`vscode-editor-data`),i=(r?JSON.parse(r):void 0)?.mode;if(!n||!i)return!1;let{tr:a,schema:o}=e.state,s=o.text(n.replace(/\r\n?/g,`
`));return a.replaceSelectionWith(this.type.create({language:i},s)),a.selection.$from.parent.type!==this.type&&a.setSelection(q.near(a.doc.resolve(Math.max(0,a.selection.from-2)))),a.setMeta(`paste`,!0),e.dispatch(a),!0}}})]}}),_h=lf.create({name:`doc`,topNode:!0,content:`block+`});function vh(e={}){return new zr({view(t){return new yh(t,e)}})}var yh=class{constructor(e,t){this.editorView=e,this.cursorPos=null,this.element=null,this.timeout=-1,this.lastDragEvent=null,this.width=t.width??1,this.color=t.color===!1?void 0:t.color||`black`,this.class=t.class,this.handlers=[`dragover`,`dragend`,`drop`,`dragleave`].map(t=>{let n=e=>{this[t](e)};return e.dom.addEventListener(t,n),{name:t,handler:n}})}destroy(){this.setCursor(null),this.handlers.forEach(({name:e,handler:t})=>this.editorView.dom.removeEventListener(e,t))}update(e,t){if(this.cursorPos!=null&&t.doc!=e.state.doc){if(this.lastDragEvent){let e=this.computeTarget(this.lastDragEvent);e==this.cursorPos?this.updateOverlay():this.setCursor(e)}else this.updateOverlay()}}setCursor(e){e!=this.cursorPos&&(this.cursorPos=e,e==null?(this.element.parentNode.removeChild(this.element),this.element=null):this.updateOverlay())}updateOverlay(){let e=this.editorView.state.doc.resolve(this.cursorPos),t=!e.parent.inlineContent,n,r=this.editorView.dom,i=r.getBoundingClientRect(),a=i.width/r.offsetWidth,o=i.height/r.offsetHeight;if(t){let t=e.nodeBefore,r=e.nodeAfter;if(t||r){let e=this.editorView.nodeDOM(this.cursorPos-(t?t.nodeSize:0));if(e){let i=e.getBoundingClientRect(),a=t?i.bottom:i.top;t&&r&&(a=(a+this.editorView.nodeDOM(this.cursorPos).getBoundingClientRect().top)/2);let s=this.width/2*o;n={left:i.left,right:i.right,top:a-s,bottom:a+s}}}}if(!n){let e=this.editorView.coordsAtPos(this.cursorPos),t=this.width/2*a;n={left:e.left-t,right:e.left+t,top:e.top,bottom:e.bottom}}let s=this.editorView.dom.offsetParent;this.element||(this.element=s.appendChild(document.createElement(`div`)),this.class&&(this.element.className=this.class),this.element.style.cssText=`position: absolute; z-index: 50; pointer-events: none;`,this.color&&(this.element.style.backgroundColor=this.color)),this.element.classList.toggle(`prosemirror-dropcursor-block`,t),this.element.classList.toggle(`prosemirror-dropcursor-inline`,!t);let c,l;if(!s||s==document.body&&getComputedStyle(s).position==`static`)c=-pageXOffset,l=-pageYOffset;else{let e=s.getBoundingClientRect(),t=e.width/s.offsetWidth,n=e.height/s.offsetHeight;c=e.left-s.scrollLeft*t,l=e.top-s.scrollTop*n}this.element.style.left=(n.left-c)/a+`px`,this.element.style.top=(n.top-l)/o+`px`,this.element.style.width=(n.right-n.left)/a+`px`,this.element.style.height=(n.bottom-n.top)/o+`px`}scheduleRemoval(e){clearTimeout(this.timeout),this.timeout=setTimeout(()=>this.setCursor(null),e)}computeTarget(e){let t=this.editorView.posAtCoords({left:e.clientX,top:e.clientY}),n=t&&t.inside>=0&&this.editorView.state.doc.nodeAt(t.inside),r=n&&n.type.spec.disableDropCursor,i=typeof r==`function`?r(this.editorView,t,e):r;if(!t||i)return null;let a=t.pos;if(this.editorView.dragging&&this.editorView.dragging.slice){let e=tr(this.editorView.state.doc,a,this.editorView.dragging.slice);e!=null&&(a=e)}return a}dragover(e){if(!this.editorView.editable)return;this.lastDragEvent=e;let t=this.computeTarget(e);t!=null&&(this.setCursor(t),this.scheduleRemoval(5e3))}dragend(){this.scheduleRemoval(20)}drop(){this.scheduleRemoval(20)}dragleave(e){this.editorView.dom.contains(e.relatedTarget)||this.setCursor(null)}};let bh=ru.create({name:`dropCursor`,addOptions(){return{color:`currentColor`,width:1,class:void 0}},addProseMirrorPlugins(){return[vh(this.options)]}});var xh=class e extends K{constructor(e){super(e,e)}map(t,n){let r=t.resolve(n.map(this.head));return e.valid(r)?new e(r):K.near(r)}content(){return W.empty}eq(t){return t instanceof e&&t.head==this.head}toJSON(){return{type:`gapcursor`,pos:this.head}}static fromJSON(t,n){if(typeof n.pos!=`number`)throw RangeError(`Invalid input for GapCursor.fromJSON`);return new e(t.resolve(n.pos))}getBookmark(){return new Sh(this.anchor)}static valid(e){let t=e.parent;if(t.inlineContent||!wh(e)||!Th(e))return!1;let n=t.type.spec.allowGapCursor;if(n!=null)return n;let r=t.contentMatchAt(e.index()).defaultType;return r&&r.isTextblock}static findGapCursorFrom(t,n,r=!1){e:for(;;){if(!r&&e.valid(t))return t;let i=t.pos,a=null;for(let r=t.depth;;r--){let o=t.node(r);if(n>0?t.indexAfter(r)<o.childCount:t.index(r)>0){a=o.child(n>0?t.indexAfter(r):t.index(r)-1);break}if(r==0)return null;i+=n;let s=t.doc.resolve(i);if(e.valid(s))return s}for(;;){let o=n>0?a.firstChild:a.lastChild;if(!o){if(a.isAtom&&!a.isText&&!J.isSelectable(a)){t=t.doc.resolve(i+a.nodeSize*n),r=!1;continue e}break}a=o,i+=n;let s=t.doc.resolve(i);if(e.valid(s))return s}return null}}};xh.prototype.visible=!1,xh.findFrom=xh.findGapCursorFrom,K.jsonID(`gapcursor`,xh);var Sh=class e{constructor(e){this.pos=e}map(t){return new e(t.map(this.pos))}resolve(e){let t=e.resolve(this.pos);return xh.valid(t)?new xh(t):K.near(t)}};function Ch(e){return e.isAtom||e.spec.isolating||e.spec.createGapCursor}function wh(e){for(let t=e.depth;t>=0;t--){let n=e.index(t),r=e.node(t);if(n==0){if(r.type.spec.isolating)return!0}else for(let e=r.child(n-1);;e=e.lastChild){if(e.childCount==0&&!e.inlineContent||Ch(e.type))return!0;if(e.inlineContent)return!1}}return!0}function Th(e){for(let t=e.depth;t>=0;t--){let n=e.indexAfter(t),r=e.node(t);if(n==r.childCount){if(r.type.spec.isolating)return!0}else for(let e=r.child(n);;e=e.firstChild){if(e.childCount==0&&!e.inlineContent||Ch(e.type))return!0;if(e.inlineContent)return!1}}return!0}function Eh(){return new zr({props:{decorations:jh,createSelectionBetween(e,t,n){return t.pos==n.pos&&xh.valid(n)?new xh(n):null},handleClick:kh,handleKeyDown:Dh,handleDOMEvents:{beforeinput:Ah}}})}let Dh=kc({ArrowLeft:Oh(`horiz`,-1),ArrowRight:Oh(`horiz`,1),ArrowUp:Oh(`vert`,-1),ArrowDown:Oh(`vert`,1)});function Oh(e,t){let n=e==`vert`?t>0?`down`:`up`:t>0?`right`:`left`;return function(e,r,i){let a=e.selection,o=t>0?a.$to:a.$from,s=a.empty;if(a instanceof q){if(!i.endOfTextblock(n)||o.depth==0)return!1;s=!1,o=e.doc.resolve(t>0?o.after():o.before())}let c=xh.findGapCursorFrom(o,t,s);return c?(r&&r(e.tr.setSelection(new xh(c))),!0):!1}}function kh(e,t,n){if(!e||!e.editable)return!1;let r=e.state.doc.resolve(t);if(!xh.valid(r))return!1;let i=e.posAtCoords({left:n.clientX,top:n.clientY});return i&&i.inside>-1&&J.isSelectable(e.state.doc.nodeAt(i.inside))?!1:(e.dispatch(e.state.tr.setSelection(new xh(r))),!0)}function Ah(e,t){if(t.inputType!=`insertCompositionText`||!(e.state.selection instanceof xh))return!1;let{$from:n}=e.state.selection,r=n.parent.contentMatchAt(n.index()).findWrapping(e.state.schema.nodes.text);if(!r)return!1;let i=H.empty;for(let e=r.length-1;e>=0;e--)i=H.from(r[e].createAndFill(null,i));let a=e.state.tr.replace(n.pos,n.pos,new W(i,0,0));return a.setSelection(q.near(a.doc.resolve(n.pos+1))),e.dispatch(a),!1}function jh(e){if(!(e.selection instanceof xh))return null;let t=document.createElement(`div`);return t.className=`ProseMirror-gapcursor`,Ms.create(e.doc,[ks.widget(e.selection.head,t,{key:`gapcursor`})])}let Mh=ru.create({name:`gapCursor`,addProseMirrorPlugins(){return[Eh()]},extendNodeSchema(e){return{allowGapCursor:Z(X(e,`allowGapCursor`,{name:e.name,options:e.options,storage:e.storage}))??null}}}),Nh=lf.create({name:`hardBreak`,addOptions(){return{keepMarks:!0,HTMLAttributes:{}}},inline:!0,group:`inline`,selectable:!1,linebreakReplacement:!0,parseHTML(){return[{tag:`br`}]},renderHTML({HTMLAttributes:e}){return[`br`,Dl(this.options.HTMLAttributes,e)]},renderText(){return`
`},addCommands(){return{setHardBreak:()=>({commands:e,chain:t,state:n,editor:r})=>e.first([()=>e.exitCode(),()=>e.command(()=>{let{selection:e,storedMarks:i}=n;if(e.$from.parent.type.spec.isolating)return!1;let{keepMarks:a}=this.options,{splittableMarks:o}=r.extensionManager,s=i||e.$to.parentOffset&&e.$from.marks();return t().insertContent({type:this.name}).command(({tr:e,dispatch:t})=>{if(t&&s&&a){let t=s.filter(e=>o.includes(e.type.name));e.ensureMarks(t)}return!0}).run()})])}},addKeyboardShortcuts(){return{"Mod-Enter":()=>this.editor.commands.setHardBreak(),"Shift-Enter":()=>this.editor.commands.setHardBreak()}}}),Ph=lf.create({name:`heading`,addOptions(){return{levels:[1,2,3,4,5,6],HTMLAttributes:{}}},content:`inline*`,group:`block`,defining:!0,addAttributes(){return{level:{default:1,rendered:!1}}},parseHTML(){return this.options.levels.map(e=>({tag:`h${e}`,attrs:{level:e}}))},renderHTML({node:e,HTMLAttributes:t}){return[`h${this.options.levels.includes(e.attrs.level)?e.attrs.level:this.options.levels[0]}`,Dl(this.options.HTMLAttributes,t),0]},addCommands(){return{setHeading:e=>({commands:t})=>this.options.levels.includes(e.level)?t.setNode(this.name,e):!1,toggleHeading:e=>({commands:t})=>this.options.levels.includes(e.level)?t.toggleNode(this.name,`paragraph`,e):!1}},addKeyboardShortcuts(){return this.options.levels.reduce((e,t)=>({...e,[`Mod-Alt-${t}`]:()=>this.editor.commands.toggleHeading({level:t})}),{})},addInputRules(){return this.options.levels.map(e=>sf({find:RegExp(`^(#{${Math.min(...this.options.levels)},${e}})\\s$`),type:this.type,getAttributes:{level:e}}))}});var Fh=200,Ih=function(){};Ih.prototype.append=function(e){return e.length?(e=Ih.from(e),!this.length&&e||e.length<Fh&&this.leafAppend(e)||this.length<Fh&&e.leafPrepend(this)||this.appendInner(e)):this},Ih.prototype.prepend=function(e){return e.length?Ih.from(e).append(this):this},Ih.prototype.appendInner=function(e){return new Rh(this,e)},Ih.prototype.slice=function(e,t){return e===void 0&&(e=0),t===void 0&&(t=this.length),e>=t?Ih.empty:this.sliceInner(Math.max(0,e),Math.min(this.length,t))},Ih.prototype.get=function(e){if(!(e<0||e>=this.length))return this.getInner(e)},Ih.prototype.forEach=function(e,t,n){t===void 0&&(t=0),n===void 0&&(n=this.length),t<=n?this.forEachInner(e,t,n,0):this.forEachInvertedInner(e,t,n,0)},Ih.prototype.map=function(e,t,n){t===void 0&&(t=0),n===void 0&&(n=this.length);var r=[];return this.forEach(function(t,n){return r.push(e(t,n))},t,n),r},Ih.from=function(e){return e instanceof Ih?e:e&&e.length?new Lh(e):Ih.empty};var Lh=function(e){function t(t){e.call(this),this.values=t}e&&(t.__proto__=e),t.prototype=Object.create(e&&e.prototype),t.prototype.constructor=t;var n={length:{configurable:!0},depth:{configurable:!0}};return t.prototype.flatten=function(){return this.values},t.prototype.sliceInner=function(e,n){return e==0&&n==this.length?this:new t(this.values.slice(e,n))},t.prototype.getInner=function(e){return this.values[e]},t.prototype.forEachInner=function(e,t,n,r){for(var i=t;i<n;i++)if(e(this.values[i],r+i)===!1)return!1},t.prototype.forEachInvertedInner=function(e,t,n,r){for(var i=t-1;i>=n;i--)if(e(this.values[i],r+i)===!1)return!1},t.prototype.leafAppend=function(e){if(this.length+e.length<=Fh)return new t(this.values.concat(e.flatten()))},t.prototype.leafPrepend=function(e){if(this.length+e.length<=Fh)return new t(e.flatten().concat(this.values))},n.length.get=function(){return this.values.length},n.depth.get=function(){return 0},Object.defineProperties(t.prototype,n),t}(Ih);Ih.empty=new Lh([]);var Rh=function(e){function t(t,n){e.call(this),this.left=t,this.right=n,this.length=t.length+n.length,this.depth=Math.max(t.depth,n.depth)+1}return e&&(t.__proto__=e),t.prototype=Object.create(e&&e.prototype),t.prototype.constructor=t,t.prototype.flatten=function(){return this.left.flatten().concat(this.right.flatten())},t.prototype.getInner=function(e){return e<this.left.length?this.left.get(e):this.right.get(e-this.left.length)},t.prototype.forEachInner=function(e,t,n,r){var i=this.left.length;if(t<i&&this.left.forEachInner(e,t,Math.min(n,i),r)===!1||n>i&&this.right.forEachInner(e,Math.max(t-i,0),Math.min(this.length,n)-i,r+i)===!1)return!1},t.prototype.forEachInvertedInner=function(e,t,n,r){var i=this.left.length;if(t>i&&this.right.forEachInvertedInner(e,t-i,Math.max(n,i)-i,r+i)===!1||n<i&&this.left.forEachInvertedInner(e,Math.min(t,i),n,r)===!1)return!1},t.prototype.sliceInner=function(e,t){if(e==0&&t==this.length)return this;var n=this.left.length;return t<=n?this.left.slice(e,t):e>=n?this.right.slice(e-n,t-n):this.left.slice(e,n).append(this.right.slice(0,t-n))},t.prototype.leafAppend=function(e){var n=this.right.leafAppend(e);if(n)return new t(this.left,n)},t.prototype.leafPrepend=function(e){var n=this.left.leafPrepend(e);if(n)return new t(n,this.right)},t.prototype.appendInner=function(e){return this.left.depth>=Math.max(this.right.depth,e.depth)+1?new t(this.left,new t(this.right,e)):new t(this,e)},t}(Ih),zh=class e{constructor(e,t){this.items=e,this.eventCount=t}popEvent(t,n){if(this.eventCount==0)return null;let r=this.items.length;for(;;r--)if(this.items.get(r-1).selection){--r;break}let i,a;n&&(i=this.remapping(r,this.items.length),a=i.maps.length);let o=t.tr,s,c,l=[],u=[];return this.items.forEach((t,n)=>{if(!t.step)i||(i=this.remapping(r,n+1),a=i.maps.length),a--,u.push(t);else{if(i){u.push(new Vh(t.map));let e=t.step.map(i.slice(a)),n;e&&o.maybeStep(e).doc&&(n=o.mapping.maps[o.mapping.maps.length-1],l.push(new Vh(n,void 0,void 0,l.length+u.length))),a--,n&&i.appendMap(n,a)}else o.maybeStep(t.step);if(t.selection)return s=i?t.selection.map(i.slice(a)):t.selection,c=new e(this.items.slice(0,r).append(u.reverse().concat(l)),this.eventCount-1),!1}},this.items.length,0),{remaining:c,transform:o,selection:s}}addTransform(t,n,r,i){let a=[],o=this.eventCount,s=this.items,c=!i&&s.length?s.get(s.length-1):null;for(let e=0;e<t.steps.length;e++){let r=t.steps[e].invert(t.docs[e]),l=new Vh(t.mapping.maps[e],r,n),u;(u=c&&c.merge(l))&&(l=u,e?a.pop():s=s.slice(0,s.length-1)),a.push(l),n&&=(o++,void 0),i||(c=l)}let l=o-r.depth;return l>Uh&&(s=Bh(s,l),o-=l),new e(s.append(a),o)}remapping(e,t){let n=new _n;return this.items.forEach((t,r)=>{let i=t.mirrorOffset!=null&&r-t.mirrorOffset>=e?n.maps.length-t.mirrorOffset:void 0;n.appendMap(t.map,i)},e,t),n}addMaps(t){return this.eventCount==0?this:new e(this.items.append(t.map(e=>new Vh(e))),this.eventCount)}rebased(t,n){if(!this.eventCount)return this;n=Math.min(this.items.length,n);let r=[],i=this.items.length-n,a=t.mapping,o=t.steps.length,s=this.eventCount;this.items.forEach(e=>{e.selection&&s--},i);let c=n;this.items.forEach(e=>{let n=a.getMirror(--c);if(n==null)return;o=Math.min(o,n);let i=a.maps[n];if(e.step){let o=t.steps[n].invert(t.docs[n]),l=e.selection&&e.selection.map(a.slice(c+1,n));l&&s++,r.push(new Vh(i,o,l))}else r.push(new Vh(i))},i);let l=[];for(let e=n;e<o;e++)l.push(new Vh(a.maps[e]));let u=this.items.slice(0,i).append(l).append(r),d=new e(u,s);return d.emptyItemCount()>500&&(d=d.compress(this.items.length-r.length)),d}emptyItemCount(){let e=0;return this.items.forEach(t=>{t.step||e++}),e}compress(t=this.items.length){let n=this.remapping(0,t),r=n.maps.length,i=[],a=0;return this.items.forEach((e,o)=>{if(o>=t)i.push(e),e.selection&&a++;else if(e.step){let t=e.step.map(n.slice(r)),o=t&&t.getMap();if(r--,o&&n.appendMap(o,r),t){let s=e.selection&&e.selection.map(n.slice(r));s&&a++;let c=new Vh(o.invert(),t,s),l,u=i.length-1;(l=i.length&&i[u].merge(c))?i[u]=l:i.push(c)}}else e.map&&r--},this.items.length,0),new e(Ih.from(i.reverse()),a)}};zh.empty=new zh(Ih.empty,0);function Bh(e,t){let n;return e.forEach((e,r)=>{if(e.selection&&t--==0)return n=r,!1}),e.slice(n)}var Vh=class e{constructor(e,t,n,r){this.map=e,this.step=t,this.selection=n,this.mirrorOffset=r}merge(t){if(this.step&&t.step&&!t.selection){let n=t.step.merge(this.step);if(n)return new e(n.getMap().invert(),n,this.selection)}}},Hh=class{constructor(e,t,n,r,i,a){this.done=e,this.undone=t,this.prevRanges=n,this.prevTime=r,this.prevComposition=i,this.selectionMoved=a}};let Uh=20;function Wh(e,t,n,r){let i=n.getMeta($h),a;if(i)return i.historyState;n.getMeta(eg)&&(e=new Hh(e.done,e.undone,null,0,-1,e.selectionMoved));let o=n.getMeta(`appendedTransaction`);if(n.steps.length==0)return e.selectionMoved||!n.selectionSet?e:new Hh(e.done,e.undone,e.prevRanges,e.prevTime,e.prevComposition,!0);if(o&&o.getMeta($h))return o.getMeta($h).redo?new Hh(e.done.addTransform(n,void 0,r,Qh(t)),e.undone,Kh(n.mapping.maps),e.prevTime,e.prevComposition,e.selectionMoved):new Hh(e.done,e.undone.addTransform(n,void 0,r,Qh(t)),null,e.prevTime,e.prevComposition,e.selectionMoved);if(n.getMeta(`addToHistory`)!==!1&&!(o&&o.getMeta(`addToHistory`)===!1)){let i=n.getMeta(`composition`),a=e.prevTime==0||!o&&e.prevComposition!=i&&(e.prevTime<(n.time||0)-r.newGroupDelay||!Gh(n,e.prevRanges)),s=o?qh(e.prevRanges,n.mapping):Kh(n.mapping.maps);return new Hh(e.done.addTransform(n,a?t.selection.getBookmark():void 0,r,Qh(t)),zh.empty,s,n.time,i??e.prevComposition,!1)}return(a=n.getMeta(`rebased`))?new Hh(e.done.rebased(n,a),e.undone.rebased(n,a),qh(e.prevRanges,n.mapping),e.prevTime,e.prevComposition,e.selectionMoved):new Hh(e.done.addMaps(n.mapping.maps),e.undone.addMaps(n.mapping.maps),qh(e.prevRanges,n.mapping),e.prevTime,e.prevComposition,e.selectionMoved)}function Gh(e,t){if(!t)return!1;if(!e.docChanged)return!0;let n=!1;return e.mapping.maps[0].forEach((e,r)=>{for(let i=0;i<t.length;i+=2)e<=t[i+1]&&r>=t[i]&&(n=!0)}),n}function Kh(e){let t=[];for(let n=e.length-1;n>=0&&t.length==0;n--)e[n].forEach((e,n,r,i)=>t.push(r,i));return t}function qh(e,t){if(!e)return null;let n=[];for(let r=0;r<e.length;r+=2){let i=t.map(e[r],1),a=t.map(e[r+1],-1);i<=a&&n.push(i,a)}return n}function Jh(e,t){for(let n=0;n<t.steps.length;n++){let r=t.mapping.maps[n],i=-1;if(r.forEach((e,t)=>i=t),i<0){let e=t.steps[n];(e instanceof Sn||e instanceof Cn)&&(i=e.to)}if(i>-1)return K.near(e.doc.resolve(i))}return e.selection}function Yh(e,t,n){let r=Qh(t),i=$h.get(t).spec.config,a=(n?e.undone:e.done).popEvent(t,r);if(!a)return null;let o=a.selection.resolve(a.transform.doc),s=(n?e.done:e.undone).addTransform(a.transform,(e.selectionMoved?Jh(t,a.transform):t.selection).getBookmark(),i,r),c=new Hh(n?s:a.remaining,n?a.remaining:s,null,0,-1,!0);return a.transform.setSelection(o).setMeta($h,{redo:n,historyState:c})}let Xh=!1,Zh=null;function Qh(e){let t=e.plugins;if(Zh!=t){Xh=!1,Zh=t;for(let e=0;e<t.length;e++)if(t[e].spec.historyPreserveItems){Xh=!0;break}}return Xh}let $h=new Hr(`history`),eg=new Hr(`closeHistory`);function tg(e={}){return e={depth:e.depth||100,newGroupDelay:e.newGroupDelay||500},new zr({key:$h,state:{init(){return new Hh(zh.empty,zh.empty,null,0,-1,!1)},apply(t,n,r){return Wh(n,r,t,e)}},config:e,props:{handleDOMEvents:{beforeinput(e,t){let n=t.inputType,r=n==`historyUndo`?rg:n==`historyRedo`?ig:null;return!r||!e.editable?!1:(t.preventDefault(),r(e.state,e.dispatch))}}}})}function ng(e,t){return(n,r)=>{let i=$h.getState(n);if(!i||(e?i.undone:i.done).eventCount==0)return!1;if(r){let a=Yh(i,n,e);a&&r(t?a.scrollIntoView():a)}return!0}}let rg=ng(!1,!0),ig=ng(!0,!0),ag=ru.create({name:`history`,addOptions(){return{depth:100,newGroupDelay:500}},addCommands(){return{undo:()=>({state:e,dispatch:t})=>rg(e,t),redo:()=>({state:e,dispatch:t})=>ig(e,t)}},addProseMirrorPlugins(){return[tg(this.options)]},addKeyboardShortcuts(){return{"Mod-z":()=>this.editor.commands.undo(),"Shift-Mod-z":()=>this.editor.commands.redo(),"Mod-y":()=>this.editor.commands.redo(),"Mod-я":()=>this.editor.commands.undo(),"Shift-Mod-я":()=>this.editor.commands.redo()}}}),og=lf.create({name:`horizontalRule`,addOptions(){return{HTMLAttributes:{}}},group:`block`,parseHTML(){return[{tag:`hr`}]},renderHTML({HTMLAttributes:e}){return[`hr`,Dl(this.options.HTMLAttributes,e)]},addCommands(){return{setHorizontalRule:()=>({chain:e,state:t})=>{if(!ff(t,t.schema.nodes[this.name]))return!1;let{selection:n}=t,{$from:r,$to:i}=n,a=e();return r.parentOffset===0?a.insertContentAt({from:Math.max(r.pos-1,0),to:i.pos},{type:this.name}):Nd(n)?a.insertContentAt(i.pos,{type:this.name}):a.insertContent({type:this.name}),a.command(({tr:e,dispatch:t})=>{if(t){let{$to:t}=e.selection,n=t.end();if(t.nodeAfter)t.nodeAfter.isTextblock?e.setSelection(q.create(e.doc,t.pos+1)):t.nodeAfter.isBlock?e.setSelection(J.create(e.doc,t.pos)):e.setSelection(q.create(e.doc,t.pos));else{let r=t.parent.type.contentMatch.defaultType?.create();r&&(e.insert(n,r),e.setSelection(q.create(e.doc,n+1)))}e.scrollIntoView()}return!0}).run()}}},addInputRules(){return[of({find:/^(?:---|—-|___\s|\*\*\*\s)$/,type:this.type})]}}),sg=/(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))$/,cg=/(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))/g,lg=/(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))$/,ug=/(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))/g,dg=ql.create({name:`italic`,addOptions(){return{HTMLAttributes:{}}},parseHTML(){return[{tag:`em`},{tag:`i`,getAttrs:e=>e.style.fontStyle!==`normal`&&null},{style:`font-style=normal`,clearMark:e=>e.type.name===this.name},{style:`font-style=italic`}]},renderHTML({HTMLAttributes:e}){return[`em`,Dl(this.options.HTMLAttributes,e),0]},addCommands(){return{setItalic:()=>({commands:e})=>e.setMark(this.name),toggleItalic:()=>({commands:e})=>e.toggleMark(this.name),unsetItalic:()=>({commands:e})=>e.unsetMark(this.name)}},addKeyboardShortcuts(){return{"Mod-i":()=>this.editor.commands.toggleItalic(),"Mod-I":()=>this.editor.commands.toggleItalic()}},addInputRules(){return[af({find:sg,type:this.type}),af({find:lg,type:this.type})]},addPasteRules(){return[df({find:cg,type:this.type}),df({find:ug,type:this.type})]}}),fg=lf.create({name:`listItem`,addOptions(){return{HTMLAttributes:{},bulletListTypeName:`bulletList`,orderedListTypeName:`orderedList`}},content:`paragraph block*`,defining:!0,parseHTML(){return[{tag:`li`}]},renderHTML({HTMLAttributes:e}){return[`li`,Dl(this.options.HTMLAttributes,e),0]},addKeyboardShortcuts(){return{Enter:()=>this.editor.commands.splitListItem(this.name),Tab:()=>this.editor.commands.sinkListItem(this.name),"Shift-Tab":()=>this.editor.commands.liftListItem(this.name)}}}),pg=`textStyle`,mg=/^(\d+)\.\s$/,hg=lf.create({name:`orderedList`,addOptions(){return{itemTypeName:`listItem`,HTMLAttributes:{},keepMarks:!1,keepAttributes:!1}},group:`block list`,content(){return`${this.options.itemTypeName}+`},addAttributes(){return{start:{default:1,parseHTML:e=>e.hasAttribute(`start`)?parseInt(e.getAttribute(`start`)||``,10):1},type:{default:null,parseHTML:e=>e.getAttribute(`type`)}}},parseHTML(){return[{tag:`ol`}]},renderHTML({HTMLAttributes:e}){let{start:t,...n}=e;return t===1?[`ol`,Dl(this.options.HTMLAttributes,n),0]:[`ol`,Dl(this.options.HTMLAttributes,e),0]},addCommands(){return{toggleOrderedList:()=>({commands:e,chain:t})=>this.options.keepAttributes?t().toggleList(this.name,this.options.itemTypeName,this.options.keepMarks).updateAttributes(`listItem`,this.editor.getAttributes(pg)).run():e.toggleList(this.name,this.options.itemTypeName,this.options.keepMarks)}},addKeyboardShortcuts(){return{"Mod-Shift-7":()=>this.editor.commands.toggleOrderedList()}},addInputRules(){let e=cf({find:mg,type:this.type,getAttributes:e=>({start:+e[1]}),joinPredicate:(e,t)=>t.childCount+t.attrs.start===+e[1]});return(this.options.keepMarks||this.options.keepAttributes)&&(e=cf({find:mg,type:this.type,keepMarks:this.options.keepMarks,keepAttributes:this.options.keepAttributes,getAttributes:e=>({start:+e[1],...this.editor.getAttributes(pg)}),joinPredicate:(e,t)=>t.childCount+t.attrs.start===+e[1],editor:this.editor})),[e]}}),gg=lf.create({name:`paragraph`,priority:1e3,addOptions(){return{HTMLAttributes:{}}},group:`block`,content:`inline*`,parseHTML(){return[{tag:`p`}]},renderHTML({HTMLAttributes:e}){return[`p`,Dl(this.options.HTMLAttributes,e),0]},addCommands(){return{setParagraph:()=>({commands:e})=>e.setNode(this.name)}},addKeyboardShortcuts(){return{"Mod-Alt-0":()=>this.editor.commands.setParagraph()}}}),_g=/(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))$/,vg=/(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))/g,yg=ql.create({name:`strike`,addOptions(){return{HTMLAttributes:{}}},parseHTML(){return[{tag:`s`},{tag:`del`},{tag:`strike`},{style:`text-decoration`,consuming:!1,getAttrs:e=>e.includes(`line-through`)?{}:!1}]},renderHTML({HTMLAttributes:e}){return[`s`,Dl(this.options.HTMLAttributes,e),0]},addCommands(){return{setStrike:()=>({commands:e})=>e.setMark(this.name),toggleStrike:()=>({commands:e})=>e.toggleMark(this.name),unsetStrike:()=>({commands:e})=>e.unsetMark(this.name)}},addKeyboardShortcuts(){return{"Mod-Shift-s":()=>this.editor.commands.toggleStrike()}},addInputRules(){return[af({find:_g,type:this.type})]},addPasteRules(){return[df({find:vg,type:this.type})]}}),bg=lf.create({name:`text`,group:`inline`}),xg=ru.create({name:`starterKit`,addExtensions(){let e=[];return this.options.bold!==!1&&e.push(sh.configure(this.options.bold)),this.options.blockquote!==!1&&e.push(nh.configure(this.options.blockquote)),this.options.bulletList!==!1&&e.push(uh.configure(this.options.bulletList)),this.options.code!==!1&&e.push(ph.configure(this.options.code)),this.options.codeBlock!==!1&&e.push(gh.configure(this.options.codeBlock)),this.options.document!==!1&&e.push(_h.configure(this.options.document)),this.options.dropcursor!==!1&&e.push(bh.configure(this.options.dropcursor)),this.options.gapcursor!==!1&&e.push(Mh.configure(this.options.gapcursor)),this.options.hardBreak!==!1&&e.push(Nh.configure(this.options.hardBreak)),this.options.heading!==!1&&e.push(Ph.configure(this.options.heading)),this.options.history!==!1&&e.push(ag.configure(this.options.history)),this.options.horizontalRule!==!1&&e.push(og.configure(this.options.horizontalRule)),this.options.italic!==!1&&e.push(dg.configure(this.options.italic)),this.options.listItem!==!1&&e.push(fg.configure(this.options.listItem)),this.options.orderedList!==!1&&e.push(hg.configure(this.options.orderedList)),this.options.paragraph!==!1&&e.push(gg.configure(this.options.paragraph)),this.options.strike!==!1&&e.push(yg.configure(this.options.strike)),this.options.text!==!1&&e.push(bg.configure(this.options.text)),e}}),Sg=/(?:^|\s)(!\[(.+|:?)]\((\S+)(?:(?:\s+)["'](\S+)["'])?\))$/,Cg=lf.create({name:`image`,addOptions(){return{inline:!1,allowBase64:!1,HTMLAttributes:{}}},inline(){return this.options.inline},group(){return this.options.inline?`inline`:`block`},draggable:!0,addAttributes(){return{src:{default:null},alt:{default:null},title:{default:null}}},parseHTML(){return[{tag:this.options.allowBase64?`img[src]`:`img[src]:not([src^="data:"])`}]},renderHTML({HTMLAttributes:e}){return[`img`,Dl(this.options.HTMLAttributes,e)]},addCommands(){return{setImage:e=>({commands:t})=>t.insertContent({type:this.name,attrs:e})}},addInputRules(){return[of({find:Sg,type:this.type,getAttributes:e=>{let[,,t,n,r]=e;return{src:n,alt:t,title:r}}})]}}),wg=/^\s*(\[([( |x])?\])\s$/,Tg=lf.create({name:`taskItem`,addOptions(){return{nested:!1,HTMLAttributes:{},taskListTypeName:`taskList`,a11y:void 0}},content(){return this.options.nested?`paragraph block*`:`paragraph+`},defining:!0,addAttributes(){return{checked:{default:!1,keepOnSplit:!1,parseHTML:e=>{let t=e.getAttribute(`data-checked`);return t===``||t===`true`},renderHTML:e=>({"data-checked":e.checked})}}},parseHTML(){return[{tag:`li[data-type="${this.name}"]`,priority:51}]},renderHTML({node:e,HTMLAttributes:t}){return[`li`,Dl(this.options.HTMLAttributes,t,{"data-type":this.name}),[`label`,[`input`,{type:`checkbox`,checked:e.attrs.checked?`checked`:null}],[`span`]],[`div`,0]]},addKeyboardShortcuts(){let e={Enter:()=>this.editor.commands.splitListItem(this.name),"Shift-Tab":()=>this.editor.commands.liftListItem(this.name)};return this.options.nested?{...e,Tab:()=>this.editor.commands.sinkListItem(this.name)}:e},addNodeView(){return({node:e,HTMLAttributes:t,getPos:n,editor:r})=>{let i=document.createElement(`li`),a=document.createElement(`label`),o=document.createElement(`span`),s=document.createElement(`input`),c=document.createElement(`div`),l=()=>{var t;s.ariaLabel=((t=this.options.a11y)?.checkboxLabel)?.call(t,e,s.checked)||`Task item checkbox for ${e.textContent||`empty task item`}`};return l(),a.contentEditable=`false`,s.type=`checkbox`,s.addEventListener(`mousedown`,e=>e.preventDefault()),s.addEventListener(`change`,t=>{if(!r.isEditable&&!this.options.onReadOnlyChecked){s.checked=!s.checked;return}let{checked:i}=t.target;r.isEditable&&typeof n==`function`&&r.chain().focus(void 0,{scrollIntoView:!1}).command(({tr:e})=>{let t=n();if(typeof t!=`number`)return!1;let r=e.doc.nodeAt(t);return e.setNodeMarkup(t,void 0,{...r?.attrs,checked:i}),!0}).run(),!r.isEditable&&this.options.onReadOnlyChecked&&(this.options.onReadOnlyChecked(e,i)||(s.checked=!s.checked))}),Object.entries(this.options.HTMLAttributes).forEach(([e,t])=>{i.setAttribute(e,t)}),i.dataset.checked=e.attrs.checked,s.checked=e.attrs.checked,a.append(s,o),i.append(a,c),Object.entries(t).forEach(([e,t])=>{i.setAttribute(e,t)}),{dom:i,contentDOM:c,update:e=>e.type===this.type&&(i.dataset.checked=e.attrs.checked,s.checked=e.attrs.checked,l(),!0)}}},addInputRules(){return[cf({find:wg,type:this.type,getAttributes:e=>({checked:e[e.length-1]===`x`})})]}}),Eg=ru.create({name:`blockBackground`,addGlobalAttributes(){return[{types:[`paragraph`,`heading`,`blockquote`,`callout`,`toggle`,`bulletList`,`orderedList`,`taskList`,`codeBlock`],attributes:{bgColor:{default:null,parseHTML:e=>e.getAttribute(`data-bg-color`)||null,renderHTML:e=>e.bgColor?{"data-bg-color":e.bgColor}:{}}}}]}}),Dg=Tg.extend({addInputRules(){return[...this.parent?.()??[],cf({find:/^\s*\[\]\s$/,type:this.type,getAttributes:()=>({checked:!1})})]}}),Og=lf.create({name:`callout`,group:`block`,content:`block+`,defining:!0,addAttributes(){return{emoji:{default:`💡`,parseHTML:e=>e.getAttribute(`data-emoji`)||`💡`,renderHTML:e=>({"data-emoji":e.emoji||`💡`})},color:{default:`blue`,parseHTML:e=>e.getAttribute(`data-color`)||`blue`,renderHTML:e=>({"data-color":e.color||`blue`})}}},parseHTML(){return[{tag:`div[data-type="callout"]`}]},renderHTML({HTMLAttributes:e}){return[`div`,Dl(e,{"data-type":`callout`,class:`mn-callout`}),0]},addNodeView(){return({node:e,editor:t,getPos:n})=>{let r=document.createElement(`div`);r.dataset.type=`callout`,r.className=`mn-callout`,r.dataset.color=String(e.attrs.color||`blue`),r.dataset.emoji=String(e.attrs.emoji||`💡`),e.attrs.bgColor&&(r.dataset.bgColor=String(e.attrs.bgColor));let i=document.createElement(`button`);i.type=`button`,i.className=`mn-callout-emoji`,i.contentEditable=`false`,i.textContent=String(e.attrs.emoji||`💡`),i.title=`Click to change icon (Shift+click for color)`,i.addEventListener(`mousedown`,e=>{e.preventDefault(),e.stopPropagation()}),i.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation();let r=typeof n==`function`?n():void 0;if(typeof r!=`number`)return;let i=t.state.doc.nodeAt(r);if(i){if(e.shiftKey){let e=C.findIndex(e=>e.id===i.attrs.color),n=C[(e+1)%C.length].id;t.view.dispatch(t.state.tr.setNodeMarkup(r,void 0,{...i.attrs,color:n}))}else{let e=[`💡`,`⚠️`,`✅`,`🔥`,`📌`,`❓`,`🧠`,...y.slice(0,6)],n=e[(e.indexOf(String(i.attrs.emoji||`💡`))+1)%e.length];t.view.dispatch(t.state.tr.setNodeMarkup(r,void 0,{...i.attrs,emoji:n}))}}});let a=document.createElement(`div`);return a.className=`mn-callout-body`,r.appendChild(i),r.appendChild(a),{dom:r,contentDOM:a,update(e){if(e.type.name!==`callout`)return!1;let t=String(e.attrs.emoji||`💡`),n=String(e.attrs.color||`blue`);return i.textContent=t,r.dataset.emoji=t,r.dataset.color=n,e.attrs.bgColor?r.dataset.bgColor=String(e.attrs.bgColor):delete r.dataset.bgColor,!0},ignoreMutation(e){return e.target===i||i.contains(e.target)}}}}}),kg=lf.create({name:`toggle`,group:`block`,content:`block+`,defining:!0,addAttributes(){return{title:{default:``,parseHTML:e=>e.getAttribute(`data-title`)||``,renderHTML:e=>({"data-title":e.title||``})},open:{default:!0,parseHTML:e=>e.getAttribute(`data-open`)!==`false`,renderHTML:e=>({"data-open":e.open?`true`:`false`})}}},parseHTML(){return[{tag:`div[data-type="toggle"]`}]},renderHTML({HTMLAttributes:e}){return[`div`,Dl(e,{"data-type":`toggle`,class:`mn-toggle`}),0]},addNodeView(){return({node:e,editor:t,getPos:n})=>{let r=document.createElement(`div`);r.dataset.type=`toggle`,r.className=`mn-toggle`,r.dataset.open=e.attrs.open?`true`:`false`,e.attrs.bgColor&&(r.dataset.bgColor=String(e.attrs.bgColor));let i=document.createElement(`div`);i.className=`mn-toggle-head`,i.contentEditable=`false`;let a=document.createElement(`button`);a.type=`button`,a.className=`mn-toggle-btn${e.attrs.open?` open`:``}`,a.textContent=`▶`,a.setAttribute(`aria-label`,`Toggle section`);let o=document.createElement(`input`);o.type=`text`,o.className=`mn-toggle-title`,o.placeholder=`Toggle heading`,o.value=String(e.attrs.title||``);let s=document.createElement(`div`);return s.className=`mn-toggle-body${e.attrs.open?``:` collapsed`}`,a.addEventListener(`mousedown`,e=>{e.preventDefault(),e.stopPropagation()}),a.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation();let r=typeof n==`function`?n():void 0;if(typeof r!=`number`)return;let i=t.state.doc.nodeAt(r);i&&t.view.dispatch(t.state.tr.setNodeMarkup(r,void 0,{...i.attrs,open:!i.attrs.open}))}),o.addEventListener(`input`,()=>{let e=typeof n==`function`?n():void 0;if(typeof e!=`number`)return;let r=t.state.doc.nodeAt(e);r&&t.view.dispatch(t.state.tr.setNodeMarkup(e,void 0,{...r.attrs,title:o.value}))}),o.addEventListener(`keydown`,e=>{if(e.stopPropagation(),e.key===`Enter`){e.preventDefault();let r=typeof n==`function`?n():void 0;if(typeof r!=`number`)return;let i=t.state.doc.nodeAt(r);if(!i)return;i.attrs.open||t.view.dispatch(t.state.tr.setNodeMarkup(r,void 0,{...i.attrs,open:!0})),t.commands.focus(r+2)}}),i.appendChild(a),i.appendChild(o),r.appendChild(i),r.appendChild(s),{dom:r,contentDOM:s,update(e){if(e.type.name!==`toggle`)return!1;let t=e.attrs.open!==!1;r.dataset.open=t?`true`:`false`,a.className=`mn-toggle-btn${t?` open`:``}`,s.className=`mn-toggle-body${t?``:` collapsed`}`;let n=String(e.attrs.title||``);return document.activeElement!==o&&o.value!==n&&(o.value=n),e.attrs.bgColor?r.dataset.bgColor=String(e.attrs.bgColor):delete r.dataset.bgColor,!0},stopEvent(e){return e.target===o||e.target===a},ignoreMutation(e){return i.contains(e.target)}}}}}),Ag=lf.create({name:`column`,content:`block+`,isolating:!0,defining:!0,parseHTML(){return[{tag:`div[data-type="column"]`}]},renderHTML({HTMLAttributes:e}){return[`div`,Dl(e,{"data-type":`column`,class:`mn-column`}),0]}}),jg=lf.create({name:`columns`,group:`block`,content:`column+`,defining:!0,addAttributes(){return{count:{default:2,parseHTML:e=>Number(e.getAttribute(`data-count`))||2,renderHTML:e=>({"data-count":String(e.count||2)})}}},parseHTML(){return[{tag:`div[data-type="columns"]`}]},renderHTML({HTMLAttributes:e}){return[`div`,Dl(e,{"data-type":`columns`,class:`mn-columns`}),0]}});function Mg(e){return lf.create({name:`pageLink`,group:`inline`,inline:!0,atom:!0,selectable:!0,addAttributes(){return{pageId:{default:``,parseHTML:e=>e.getAttribute(`data-page-id`)||``,renderHTML:e=>({"data-page-id":e.pageId||``})},title:{default:`Untitled`,parseHTML:e=>e.getAttribute(`data-title`)||e.textContent||`Untitled`,renderHTML:e=>({"data-title":e.title||`Untitled`})}}},parseHTML(){return[{tag:`span[data-type="page-link"]`}]},renderHTML({HTMLAttributes:e}){return[`span`,Dl(e,{"data-type":`page-link`,class:`mn-page-link`}),`📄 ${e[`data-title`]||`Untitled`}`]},addNodeView(){return({node:t})=>{let n=document.createElement(`span`);return n.dataset.type=`page-link`,n.dataset.pageId=String(t.attrs.pageId||``),n.dataset.title=String(t.attrs.title||`Untitled`),n.className=`mn-page-link`,n.contentEditable=`false`,n.textContent=`📄 ${t.attrs.title||`Untitled`}`,n.addEventListener(`click`,n=>{n.preventDefault(),n.stopPropagation();let r=String(t.attrs.pageId||``);r&&e(r)}),{dom:n,update(e){return e.type.name===`pageLink`&&(n.dataset.pageId=String(e.attrs.pageId||``),n.dataset.title=String(e.attrs.title||`Untitled`),n.textContent=`📄 ${e.attrs.title||`Untitled`}`,!0)}}}}})}let Ng=Cg.extend({name:`image`,group:`block`,inline:!1,draggable:!0,addAttributes(){return{...this.parent?.(),width:{default:`100%`,parseHTML:e=>e.getAttribute(`data-width`)||`100%`,renderHTML:e=>({"data-width":e.width||`100%`})}}},addNodeView(){let e=[{label:`S`,value:`35%`},{label:`M`,value:`60%`},{label:`L`,value:`82%`},{label:`Full`,value:`100%`}];return({node:t,editor:n,getPos:r})=>{let i=document.createElement(`div`);i.className=`mn-image-block`,i.contentEditable=`false`;let a=document.createElement(`div`);a.className=`mn-image-frame`,a.style.width=String(t.attrs.width||`100%`);let o=document.createElement(`img`);o.src=String(t.attrs.src||``),o.alt=String(t.attrs.alt||``),o.loading=`lazy`;let s=document.createElement(`div`);s.className=`mn-image-controls`;let c=e.map(({label:e,value:i})=>{let a=document.createElement(`button`);return a.type=`button`,a.textContent=e,(t.attrs.width||`100%`)===i&&a.classList.add(`active`),a.addEventListener(`mousedown`,e=>{e.preventDefault(),e.stopPropagation()}),a.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation();let t=typeof r==`function`?r():void 0;if(typeof t!=`number`)return;let a=n.state.doc.nodeAt(t);a&&n.view.dispatch(n.state.tr.setNodeMarkup(t,void 0,{...a.attrs,width:i}))}),s.appendChild(a),{b:a,value:i}});return a.appendChild(o),a.appendChild(s),i.appendChild(a),{dom:i,update(e){if(e.type.name!==`image`)return!1;o.src=String(e.attrs.src||``),o.alt=String(e.attrs.alt||``);let t=String(e.attrs.width||`100%`);a.style.width=t;for(let{b:e,value:n}of c)e.classList.toggle(`active`,n===t);return!0},selectNode(){i.classList.add(`selected`)},deselectNode(){i.classList.remove(`selected`)}}}}}),Pg=e=>e,Fg=(0,d.createContext)(null);function Ig(e){let{children:t,t:n,onOpenRow:r,onOpenDatabasePage:i,availableDatabases:a,refreshKey:o}=e;return(0,d.createElement)(Fg.Provider,{value:{t:n,onOpenRow:r,onOpenDatabasePage:i,availableDatabases:a,refreshKey:o}},t)}function Lg(e){let{node:t,selected:n,extension:r}=e,i=(0,d.useContext)(Fg),a=r.options??{},o=String(t.attrs.databaseId||``),s=t.attrs.viewId?String(t.attrs.viewId):null,c=!!t.attrs.isLinked,l=i?.t??a.t??Pg,u=i?.onOpenRow??a.onOpenRow??(()=>{}),f=i?.onOpenDatabasePage??a.onOpenDatabasePage,p=i?.availableDatabases??a.availableDatabases;return te(),o?(0,d.createElement)(Bf,{className:`mn-db-embed-node${n?` selected`:``}`,"data-type":`database-embed`,"data-database-id":o,"data-view-id":s||``,"data-is-linked":c?`true`:`false`,contentEditable:!1},(0,d.createElement)(Le,{databaseId:o,t:l,embedded:!0,isLinked:c,initialViewId:s,availableDatabases:p,refreshKey:i?.refreshKey,onOpenRow:u,onOpenDatabasePage:f})):(0,d.createElement)(Bf,{className:`mn-db-embed-node${n?` selected`:``}`,"data-type":`database-embed`,contentEditable:!1},(0,d.createElement)(`div`,{className:`mn-db-root embedded`},(0,d.createElement)(`div`,{className:`mn-db-empty`},`Missing database ID for embedded block.`)))}function Rg(e={}){return lf.create({name:`databaseEmbed`,group:`block`,atom:!0,selectable:!0,draggable:!0,addOptions(){return e},addAttributes(){return{databaseId:{default:``,parseHTML:e=>e.getAttribute(`data-database-id`)||``,renderHTML:e=>({"data-database-id":e.databaseId||``})},viewId:{default:null,parseHTML:e=>e.getAttribute(`data-view-id`)||null,renderHTML:e=>e.viewId?{"data-view-id":String(e.viewId)}:{}},isLinked:{default:!1,parseHTML:e=>e.getAttribute(`data-is-linked`)===`true`,renderHTML:e=>({"data-is-linked":e.isLinked?`true`:`false`})}}},parseHTML(){return[{tag:`div[data-type="database-embed"]`}]},renderHTML({HTMLAttributes:e}){return[`div`,Dl(e,{"data-type":`database-embed`,class:`mn-db-embed-node`})]},addNodeView(){return Jf(Lg)}})}Rg();function zg(e,t,n){let r={type:`databaseEmbed`,attrs:{databaseId:t.databaseId,viewId:t.viewId??null,isLinked:!!t.isLinked}};return n?e.chain().focus().deleteRange(n).insertContent(r).run():e.chain().focus().insertContent(r).run()}let Bg=[{type:`table`,icon:`⊞`,labelKey:`db.view.table`,fallback:`Table`},{type:`board`,icon:`◫`,labelKey:`db.view.board`,fallback:`Board`},{type:`gallery`,icon:`▦`,labelKey:`db.view.gallery`,fallback:`Gallery`},{type:`list`,icon:`☰`,labelKey:`db.view.list`,fallback:`List`}];function Vg(e){let{spaceId:t,parentId:n=null,mode:r=`linked`,availableDatabases:i,t:a=Pg,onSelect:o,onDatabaseCreated:s,onCancel:c}=e;te();let l=(e,t)=>{let n=a(e);return n&&n!==e?n:t},[u,f]=(0,d.useState)(()=>i??[]),[p,m]=(0,d.useState)(()=>!i),[h,g]=(0,d.useState)(!1),[_,v]=(0,d.useState)(`table`),[y,b]=(0,d.useState)(null);(0,d.useEffect)(()=>{let e=new AbortController;return m(!0),D.list({},e.signal).then(t=>{e.signal.aborted||f(t)}).catch(t=>{e.signal.aborted||b(t instanceof Error?t.message:String(t))}).finally(()=>{e.signal.aborted||m(!1)}),()=>e.abort()},[]);let x=async(e,i)=>{if(!h){g(!0),b(null);try{let a=await D.create({spaceId:t,parentId:n,title:i,isInline:r===`inline`,template:e});s?.(),o({databaseId:a.database.id,viewId:a.view?.id??a.database.views[0]?.id??null,isLinked:!1})}catch(e){b(e instanceof Error?e.message:String(e))}finally{g(!1)}}},S=async e=>{if(!h){g(!0),b(null);try{let t=await D.createView({databaseId:e.id,type:_,isLinked:!0});o({databaseId:e.id,viewId:t.id,isLinked:!0})}catch(e){b(e instanceof Error?e.message:String(e))}finally{g(!1)}}};return(0,d.createElement)(`div`,{className:`mn-db-embed-picker`},(0,d.createElement)(`div`,{className:`mn-db-embed-picker-title`,style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`}},(0,d.createElement)(`span`,null,r===`inline`?l(`db.embed.createInline`,`Create inline database`):l(`db.embed.linkTitle`,`Insert linked database view`)),c?(0,d.createElement)(`button`,{type:`button`,className:`mn-db-btn sm icon`,onClick:c},`✕`):null),y?(0,d.createElement)(`div`,{className:`mn-db-error-banner`,style:{marginBottom:8}},y):null,r===`inline`?(0,d.createElement)(`div`,{className:`mn-db-embed-picker-grid`},(0,d.createElement)(`button`,{type:`button`,className:`mn-db-btn outline sm`,disabled:h,onClick:()=>void x(`blank`,l(`db.template.blankTitle`,`Untitled database`))},`⊞ ${l(`db.template.blank`,`Blank`)}`),(0,d.createElement)(`button`,{type:`button`,className:`mn-db-btn outline sm`,disabled:h,onClick:()=>void x(`tasks`,l(`db.template.tasksTitle`,`Tasks`))},`◫ ${l(`db.template.tasks`,`Tasks`)}`),(0,d.createElement)(`button`,{type:`button`,className:`mn-db-btn outline sm`,disabled:h,onClick:()=>void x(`notes`,l(`db.template.notesTitle`,`Notes`))},`▦ ${l(`db.template.notes`,`Notes`)}`)):null,p?(0,d.createElement)(`div`,{style:{fontSize:12,opacity:.65}},l(`db.embed.loading`,`Loading existing databases…`)):u.length>0?(0,d.createElement)(`div`,null,(0,d.createElement)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0,display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:8,marginBottom:4}},(0,d.createElement)(`span`,null,l(`db.embed.linkExisting`,`Link existing database`)),(0,d.createElement)(`select`,{className:`mn-db-select`,style:{fontSize:11.5,padding:`2px 6px`,height:24},value:_,disabled:h,onChange:e=>v(e.target.value)},...Bg.map(e=>(0,d.createElement)(`option`,{key:e.type,value:e.type},`${e.icon} ${l(e.labelKey,e.fallback)}`)))),(0,d.createElement)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:2,maxHeight:180,overflowY:`auto`}},...u.map(e=>(0,d.createElement)(`button`,{key:e.id,type:`button`,className:`mn-db-menu-item`,disabled:h,onClick:()=>void S(e)},(0,d.createElement)(`span`,null,e.icon||`📊`),(0,d.createElement)(`span`,{style:{flex:1}},e.title||l(`db.untitled`,`Untitled database`)),typeof e.rowCount==`number`?(0,d.createElement)(`span`,{style:{fontSize:11,opacity:.6}},`${e.rowCount}`):null)))):r===`linked`?(0,d.createElement)(`div`,{style:{fontSize:12,opacity:.65,padding:`4px 0`}},l(`db.embed.none`,`No existing databases yet. Create one first.`)):null)}let Hg=[{id:`paragraph`,icon:`¶`,labelKey:`block.paragraph`,desc:`Plain text block`,keywords:[`text`,`paragraph`,`p`,`正文`,`文本`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).setParagraph().run()}},{id:`h1`,icon:`H1`,labelKey:`block.h1`,desc:`Large section heading`,keywords:[`h1`,`heading1`,`title`,`标题`,`一级标题`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).setHeading({level:1}).run()}},{id:`h2`,icon:`H2`,labelKey:`block.h2`,desc:`Medium section heading`,keywords:[`h2`,`heading2`,`subtitle`,`标题`,`二级标题`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).setHeading({level:2}).run()}},{id:`h3`,icon:`H3`,labelKey:`block.h3`,desc:`Small section heading`,keywords:[`h3`,`heading3`,`标题`,`三级标题`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).setHeading({level:3}).run()}},{id:`taskList`,icon:`☑`,labelKey:`block.taskList`,desc:`Track tasks with checkboxes`,keywords:[`todo`,`task`,`check`,`checkbox`,`待办`,`清单`,`任务`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).toggleTaskList().run()}},{id:`bulletList`,icon:`•`,labelKey:`block.bulletList`,desc:`Simple bulleted list`,keywords:[`bullet`,`list`,`ul`,`无序`,`列表`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).toggleBulletList().run()}},{id:`orderedList`,icon:`1.`,labelKey:`block.orderedList`,desc:`Numbered list`,keywords:[`ordered`,`number`,`ol`,`有序`,`编号`,`列表`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).toggleOrderedList().run()}},{id:`callout`,icon:`💡`,labelKey:`block.callout`,desc:`Highlight important context`,keywords:[`callout`,`note`,`tip`,`info`,`alert`,`提示`,`提示框`,`高亮`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).insertContent({type:`callout`,attrs:{emoji:`💡`,color:`blue`},content:[{type:`paragraph`}]}).run()}},{id:`toggle`,icon:`▶`,labelKey:`block.toggle`,desc:`Collapsible section`,keywords:[`toggle`,`collapse`,`details`,`accordion`,`折叠`,`展开`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).insertContent({type:`toggle`,attrs:{title:``,open:!0},content:[{type:`paragraph`}]}).run()}},{id:`quote`,icon:`❝`,labelKey:`block.quote`,desc:`Capture a quote`,keywords:[`quote`,`blockquote`,`引用`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).toggleBlockquote().run()}},{id:`code`,icon:`</>`,labelKey:`block.code`,desc:`Code snippet with monospace font`,keywords:[`code`,`pre`,`snippet`,`代码`,`代码块`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).toggleCodeBlock().run()}},{id:`divider`,icon:`—`,labelKey:`block.divider`,desc:`Visual horizontal divider`,keywords:[`divider`,`hr`,`line`,`rule`,`分割线`,`分隔`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).setHorizontalRule().run()}},{id:`image`,icon:`🖼`,labelKey:`block.image`,desc:`Upload a local image`,keywords:[`image`,`img`,`photo`,`picture`,`upload`,`图片`,`上传`],run:({editor:e,range:t,triggerImageUpload:n})=>{e.chain().focus().deleteRange(t).run(),n()}},{id:`2col`,icon:`▥`,labelKey:`block.cols2`,desc:`Two side-by-side columns`,keywords:[`2col`,`col2`,`columns`,`two`,`双栏`,`两栏`,`分栏`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).insertContent({type:`columns`,attrs:{count:2},content:[{type:`column`,content:[{type:`paragraph`}]},{type:`column`,content:[{type:`paragraph`}]}]}).run()}},{id:`3col`,icon:`▦`,labelKey:`block.cols3`,desc:`Three side-by-side columns`,keywords:[`3col`,`col3`,`three`,`三栏`,`分栏`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).insertContent({type:`columns`,attrs:{count:3},content:[{type:`column`,content:[{type:`paragraph`}]},{type:`column`,content:[{type:`paragraph`}]},{type:`column`,content:[{type:`paragraph`}]}]}).run()}},{id:`subpage`,icon:`📄`,labelKey:`block.subpage`,desc:`Create a nested child page`,keywords:[`subpage`,`page`,`child`,`子页面`,`新建页面`],run:({editor:e,range:t,createSubpage:n})=>{e.chain().focus().deleteRange(t).run(),n()}},{id:`pageLink`,icon:`🔗`,labelKey:`block.pageLink`,desc:`Insert an inline [[page]] link`,keywords:[`link`,`page`,`mention`,`backlink`,`链接`,`双链`],run:({editor:e,range:t,openPageLinkPicker:n})=>{e.chain().focus().deleteRange(t).run(),n()}},{id:`database`,icon:`📊`,labelKey:`block.database`,desc:`Embed a multi-view inline database`,keywords:[`database`,`db`,`table`,`board`,`gallery`,`多维表`,`数据库`,`表格`,`看板`],run:({editor:e,range:t,insertInlineDatabase:n})=>{e.chain().focus().deleteRange(t).run(),n?.()}},{id:`linkedDatabase`,icon:`🔗`,labelKey:`block.linkedDatabase`,desc:`Insert a linked view of an existing database`,keywords:[`linked`,`linkdb`,`view`,`关联视图`,`引用数据库`,`链接数据库`],run:({editor:e,range:t,insertLinkedDatabase:n})=>{e.chain().focus().deleteRange(t).run(),n?.()}}];function Ug(e,t){let n=e.trim().toLowerCase();return n?Hg.filter(e=>t(e.labelKey).toLowerCase().includes(n)||e.id.toLowerCase().includes(n)||e.desc.toLowerCase().includes(n)?!0:e.keywords.some(e=>e.toLowerCase().includes(n))):Hg}function Wg(e){let{selection:t}=e.state;if(!t.empty)return null;let{$from:n}=t;if(!n.parent.isTextblock)return null;let r=n.start(),i=n.parent.textBetween(0,n.parentOffset,void 0,`￼`),a=/\[\[([^\[\]\n]{0,40})$/.exec(i);if(a){let e=i.length-a[0].length;return{kind:`pageLink`,query:a[1],range:{from:r+e,to:t.from}}}let o=/(?:^|\s)\/([^\s\/]{0,30})$/.exec(i);if(o){let e=o[0],n=+!e.startsWith(`/`),a=i.length-e.length+n;return{kind:`slash`,query:o[1],range:{from:r+a,to:t.from}}}return null}function Gg(e,t,n){let r=e.view.dom,i=t.getBoundingClientRect(),a=Array.from(r.children),o=Math.min(e.state.doc.childCount,a.length);if(o===0)return null;let s=[],c=0;for(let t=0;t<o;t++){let n=e.state.doc.child(t),r=a[t];if(!r)break;s.push({pos:c,nodeSize:n.nodeSize,el:r,rect:r.getBoundingClientRect()}),c+=n.nodeSize}if(s.length===0)return null;let l=s[0];if(n<s[0].rect.top-28||n>s[s.length-1].rect.bottom+28)return null;for(let e=0;e<s.length;e++){let t=s[e],r=e===0?-1/0:(s[e-1].rect.bottom+t.rect.top)/2,i=e===s.length-1?1/0:(t.rect.bottom+s[e+1].rect.top)/2;if(n>=r&&n<=i){l=t;break}}let u=Math.max(2,Math.round(l.rect.left-i.left-30)),d=Math.min(4,Math.max(0,(Math.min(l.rect.height,34)-24)/2));return{pos:l.pos,nodeSize:l.nodeSize,top:Math.round(l.rect.top-i.top+d),left:u,el:l.el}}function Kg(e){let{t,bundle:n,allPages:r,sidebarCollapsed:i,hideTopbar:a=!1,topbarLeading:o=null,topbarExtra:s=null,availableDatabases:c,dbRefreshKey:l=0,onExpandSidebar:u,onNavigatePage:m,onCreateChildPage:h,onTrashPage:g,onCopyLink:_,onPageSaved:C,onOpenRow:T,onOpenDatabasePage:E,onDatabasesChanged:O,onRowPropsUpdated:k,onToast:te}=e,A=n.page,[M,N]=(0,d.useState)(A.title),[P,re]=(0,d.useState)(A.icon),[ie,F]=(0,d.useState)(A.cover),[ae,oe]=(0,d.useState)(A.isFavorite),[se,ce]=(0,d.useState)(A.isFullWidth),[le,ue]=(0,d.useState)(n.backlinks),[de,pe]=(0,d.useState)(n.breadcrumbs),[I,me]=(0,d.useState)(`saved`),[L,R]=(0,d.useState)(!1),[he,ge]=(0,d.useState)(!1),[_e,ve]=(0,d.useState)(!1),[ye,be]=(0,d.useState)(!0),[xe,Se]=(0,d.useState)(null),[Ce,z]=(0,d.useState)(null),[we,Te]=(0,d.useState)({}),[B,Ee]=(0,d.useState)(()=>n.rowProperties??{}),[De,V]=(0,d.useState)(null),[Oe,ke]=(0,d.useState)(0),[Ae,je]=(0,d.useState)(null),[,Me]=(0,d.useState)(0),[Ne,Pe]=(0,d.useState)(null),[Fe,Ie]=(0,d.useState)(null),[Le,Re]=(0,d.useState)(null),[ze,Be]=(0,d.useState)(null),Ve=(0,d.useRef)(null),He=(0,d.useRef)(!1),Ue=(0,d.useRef)(null),We=(0,d.useRef)(null),Ge=(0,d.useRef)(null),H=(0,d.useRef)(null),Ke=(0,d.useRef)(null),qe=(0,d.useRef)(A.id),Je=(0,d.useRef)(!1),U=(0,d.useRef)(null),Ye=(0,d.useRef)({}),W=(0,d.useRef)(m),Xe=(0,d.useRef)(C),Ze=(0,d.useRef)(T),Qe=(0,d.useRef)(E),$e=(0,d.useRef)(te),et=(0,d.useRef)(t);W.current=m,Xe.current=C,Ze.current=T,Qe.current=E,$e.current=te,et.current=t;let tt=(0,d.useRef)(null),nt=(0,d.useRef)(0);tt.current=De,nt.current=Oe;let rt=(0,d.useMemo)(()=>De?.kind===`slash`?Ug(De.query,t):[],[De,t]),it=(0,d.useMemo)(()=>{if(De?.kind!==`pageLink`)return[];let e=De.query.trim().toLowerCase(),t=r.filter(e=>e.id!==A.id&&!e.isTrashed);return e?t.filter(t=>(t.title||``).toLowerCase().includes(e)).slice(0,12):t.slice(0,12)},[De,r,A.id]),at=(0,d.useRef)(rt),ot=(0,d.useRef)(it);at.current=rt,ot.current=it;let st=(0,d.useCallback)(async e=>{U.current!==null&&(window.clearTimeout(U.current),U.current=null);let t=e||qe.current,n={...Ye.current};if(Object.keys(n).length!==0){Ye.current={},me(`saving`);try{let e=await v.savePage({id:t,...n});qe.current===t&&(ue(e.backlinks),me(Object.keys(Ye.current).length>0?`dirty`:`saved`)),Xe.current(e.page,e.backlinks)}catch{Ye.current={...n,...Ye.current},qe.current===t&&me(`error`)}}},[]),ct=(0,d.useCallback)((e,t=!1)=>{Ye.current={...Ye.current,...e},t?st():(me(`dirty`),Je.current||(U.current!==null&&window.clearTimeout(U.current),U.current=window.setTimeout(()=>{U.current=null,st()},400)))},[st]),lt=(0,d.useCallback)(async(e,t)=>{try{let n=await v.uploadImage(t,t.name);e.chain().focus().setImage({src:n.url,alt:t.name||``}).run(),ct({contentJson:e.getJSON()})}catch(e){$e.current(e instanceof Error?e.message:et.current(`block.imageUploadFailed`))}},[ct]),ut=(0,d.useCallback)(e=>{let t=e.state.selection.from;e.chain().focus().insertContent(`[[`).run();let n=e.view.coordsAtPos(t);V({kind:`pageLink`,query:``,range:{from:t,to:t+2},left:Math.min(n.left,window.innerWidth-280),top:Math.min(n.bottom+6,window.innerHeight-320)}),ke(0)},[]),dt=(0,d.useMemo)(()=>[xg.configure({heading:{levels:[1,2,3]}}),Qm.configure({placeholder:()=>et.current(`page.bodyPlaceholder`)}),$m,Dg.configure({nested:!0}),Zm.configure({openOnClick:!0,autolink:!0,HTMLAttributes:{rel:`noopener noreferrer nofollow`,target:`_blank`}}),eh,Xf,Zf,ep.configure({multicolor:!0}),Ng,Og,kg,jg,Ag,Eg,Mg(e=>W.current(e)),Rg({t:(e,t)=>et.current(e,t),onOpenRow:(e,t)=>{Ze.current?Ze.current(e,t):W.current(e)},onOpenDatabasePage:e=>{Qe.current?Qe.current(e):W.current(e)}})],[]),ft=(0,d.useCallback)((e,t,n)=>{V(null),t.run({editor:e,range:n,triggerImageUpload:()=>H.current?.click(),createSubpage:()=>h(A.spaceId,A.id),openPageLinkPicker:()=>ut(e),insertInlineDatabase:()=>Se(`inline`),insertLinkedDatabase:()=>Se(`linked`)})},[ut,h,A.id,A.spaceId]),pt=(0,d.useCallback)((e,t,n)=>{V(null),e.chain().focus().deleteRange(n).insertContent([{type:`pageLink`,attrs:{pageId:t.id,title:t.title||et.current(`page.untitled`)}},{type:`text`,text:` `}]).run(),ct({contentJson:e.getJSON()},!0)},[ct]),G=Lf({extensions:dt,content:A.contentJson,editorProps:{attributes:{spellcheck:`false`},handleDOMEvents:{compositionstart:()=>(Je.current=!0,U.current!==null&&(window.clearTimeout(U.current),U.current=null),!1),compositionend:e=>(Je.current=!1,G&&ct({contentJson:G.getJSON()}),!1)},handleKeyDown:(e,t)=>{let n=tt.current;if(!n)return!1;let r=n.kind===`slash`?at.current.length:ot.current.length;if(t.key===`ArrowDown`)return t.preventDefault(),r>0&&ke(e=>(e+1)%r),!0;if(t.key===`ArrowUp`)return t.preventDefault(),r>0&&ke(e=>(e-1+r)%r),!0;if(t.key===`Enter`&&r>0&&G){t.preventDefault();let e=Math.min(nt.current,r-1);return n.kind===`slash`?ft(G,at.current[e],n.range):pt(G,ot.current[e],n.range),!0}return t.key===`Escape`&&(t.preventDefault(),V(null),!0)},handlePaste:(e,t)=>{let n=Array.from(t.clipboardData?.files??[]).filter(e=>e.type.startsWith(`image/`));if(n.length===0||!G)return!1;t.preventDefault();for(let e of n)lt(G,e);return!0},handleDrop:(e,t)=>{let n=Array.from(t.dataTransfer?.files??[]).filter(e=>e.type.startsWith(`image/`));if(n.length===0||!G)return!1;t.preventDefault();for(let e of n)lt(G,e);return!0}},onUpdate:({editor:e})=>{ct({contentJson:e.getJSON()});let t=Wg(e);if(t)try{let n=e.view.coordsAtPos(t.range.from);V({...t,left:Math.min(Math.max(12,n.left),window.innerWidth-280),top:Math.min(n.bottom+6,window.innerHeight-320)}),ke(0)}catch{V(null)}else V(null)},onSelectionUpdate:({editor:e})=>{let{selection:t}=e.state;if(t.empty||t instanceof J)je(null);else try{let n=e.view.coordsAtPos(t.from),r=e.view.coordsAtPos(t.to),i=(n.left+r.right)/2,a=Math.min(n.top,r.top)-48,o=a<64?Math.min(window.innerHeight-52,Math.max(n.bottom,r.bottom)+8):a;je({left:Math.min(Math.max(12,i-180),Math.max(12,window.innerWidth-380)),top:o})}catch{je(null)}},onTransaction:({editor:e})=>{let{selection:t}=e.state;t.empty||t instanceof J?je(null):Me(e=>e+1&0x3fffffff)}});(0,d.useEffect)(()=>{let e=()=>{Object.keys(Ye.current).length>0&&st(qe.current)};return window.addEventListener(`beforeunload`,e),()=>{window.removeEventListener(`beforeunload`,e),st(qe.current)}},[st]),(0,d.useEffect)(()=>{qe.current===A.id?(pe(n.breadcrumbs),ue(n.backlinks)):(st(qe.current),qe.current=A.id,Ye.current={},N(A.title),re(A.icon),F(A.cover),oe(A.isFavorite),ce(A.isFullWidth),ue(n.backlinks),pe(n.breadcrumbs),me(`saved`),V(null),je(null),Ie(null),Pe(null),G&&G.commands.setContent(A.contentJson,!1))},[n,A,G,st]),(0,d.useEffect)(()=>{if(!a&&!A.title&&(!A.plainText||!A.plainText.trim())){let e=window.requestAnimationFrame(()=>{Ge.current?.focus()});return()=>{window.cancelAnimationFrame(e)}}},[A.id,A.title,A.plainText,a]),(0,d.useEffect)(()=>{if(!n.databaseId||a){z(null),Te({});return}let e=new AbortController;return D.get({databaseId:n.databaseId,limit:1},e.signal).then(t=>{e.signal.aborted||(z(t.database),Te(t.relationTargets??{}))}).catch(()=>{e.signal.aborted||z(null)}),()=>e.abort()},[n.databaseId,a,l]),(0,d.useEffect)(()=>{Ee(n.rowProperties??{})},[n.page.id,n.rowProperties]),(0,d.useEffect)(()=>{let e=()=>{R(!1),ge(!1),ve(!1),Ie(null)};return window.addEventListener(`click`,e),()=>{window.removeEventListener(`click`,e),Ue.current!==null&&(window.clearTimeout(Ue.current),Ue.current=null)}},[]),(0,d.useEffect)(()=>{if(!xe)return;let e=e=>{e.key===`Escape`&&(e.preventDefault(),Se(null))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[xe]);let mt=(0,d.useCallback)(e=>{Se(null),G&&(zg(G,e),ct({contentJson:G.getJSON()},!0),e.isLinked||O?.())},[G,ct,O]),ht=(0,d.useCallback)(async(e,t)=>{let n=B,r={...B,[e.id]:t};Ee(r),e.type===`title`&&N(String(t??``));try{let n=await D.updateRowProps({pageId:A.id,properties:{[e.id]:t}});Ee(n.properties),k?.(A.id,n.properties)}catch(e){Ee(n),$e.current(e instanceof Error?e.message:et.current(`common.error`))}},[A.id,B,k]),gt=(0,d.useCallback)(async(e,t,n)=>{if(!Ce||!Ce.properties.find(t=>t.id===e))return null;let r={id:ne(`opt`),label:t,color:n},i=Ce.properties.map(t=>{if(t.id!==e)return t;let n={...t,options:[...t.options??[],r]};return t.type===`status`&&t.statusGroups&&t.statusGroups.length>0&&(n.statusGroups=t.statusGroups.map((e,t)=>t===0?{...e,optionIds:[...e.optionIds,r.id]}:e)),n}),a=Ce;z({...Ce,properties:i});try{let e=await D.update({databaseId:Ce.id,properties:i});return z(e),r}catch(e){return z(a),$e.current(e instanceof Error?e.message:et.current(`common.error`)),null}},[Ce]),_t=(0,d.useCallback)((e,t)=>{Ze.current?Ze.current(e,t):W.current(e)},[]),vt=(0,d.useCallback)(e=>{Qe.current?Qe.current(e):W.current(e)},[]),yt=(0,d.useMemo)(()=>({pageId:A.id,databaseId:n.databaseId||``,spaceId:A.spaceId,title:M,icon:P,cover:ie,firstImageUrl:null,sortOrder:A.sortOrder,createdAt:A.createdAt,updatedAt:A.updatedAt,properties:B}),[A,n.databaseId,M,P,ie,B]),bt=(0,d.useMemo)(()=>[...Ce?.properties??n.databaseProperties??[]].filter(e=>e.type!==`title`).sort((e,t)=>e.sortOrder-t.sortOrder),[Ce?.properties,n.databaseProperties]);(0,d.useEffect)(()=>{if(!Le||!G||!We.current)return;let e=We.current,t=G.view.dom,n=n=>{let r=e.getBoundingClientRect(),i=Array.from(t.children),a=i.length,o=0;for(let e=0;e<i.length;e++){let t=i[e].getBoundingClientRect(),s=t.top+t.height/2;if(n.clientY<s){a=e,o=t.top-r.top;break}o=t.bottom-r.top}Ve.current=a,Be(o)},r=()=>{let e=Ve.current,t=Le;if(Re(null),Be(null),Ve.current=null,e===null)return;let n=G.state.doc,r=0,i=-1,a=n.content.size;for(let o=0;o<n.childCount;o++){let s=n.child(o);r===t.pos&&(i=o),o===e&&(a=r),r+=s.nodeSize}if(i===-1||e===i||e===i+1)return;let o=n.child(i),s=G.state.tr;a>t.pos?(s=s.insert(a,o),s=s.delete(t.pos,t.pos+t.nodeSize)):(s=s.delete(t.pos,t.pos+t.nodeSize),s=s.insert(a,o)),G.view.dispatch(s),ct({contentJson:G.getJSON()})};return window.addEventListener(`mousemove`,n),window.addEventListener(`mouseup`,r),()=>{window.removeEventListener(`mousemove`,n),window.removeEventListener(`mouseup`,r)}},[Le,G,ct]);let xt=async()=>{ve(!1),await st();try{let e=await v.exportMarkdown(A.id);await navigator.clipboard.writeText(e.markdown),te(t(`page.copiedMarkdown`))}catch{te(t(`common.error`))}},St=async e=>{try{let t=await v.uploadImage(e,e.name);F(t.url),ge(!1),ct({cover:t.url},!0)}catch{te(t(`block.imageUploadFailed`))}},Ct=(e,t,n)=>{if(!G)return;Ie(null);let r=G.state.doc.nodeAt(t.pos);if(r){if(e===`delete`)G.view.dispatch(G.state.tr.delete(t.pos,t.pos+t.nodeSize)),ct({contentJson:G.getJSON()});else if(e===`duplicate`){let e=r.copy(r.content);G.view.dispatch(G.state.tr.insert(t.pos+t.nodeSize,e)),ct({contentJson:G.getJSON()})}else if(e===`bg`)try{G.view.dispatch(G.state.tr.setNodeMarkup(t.pos,void 0,{...r.attrs,bgColor:n||null})),ct({contentJson:G.getJSON()})}catch{}else if(e===`turn`){let e=Math.min(t.pos+1,G.state.doc.content.size);if(!r.isTextblock){let n=null;r.descendants((e,r)=>n===null&&e.isTextblock?(n=t.pos+1+r+1,!1):!0),n!==null&&(e=n)}G.chain().focus(e).run(),n===`paragraph`?G.chain().focus().setParagraph().run():n===`h1`?G.chain().focus().setHeading({level:1}).run():n===`h2`?G.chain().focus().setHeading({level:2}).run():n===`h3`?G.chain().focus().setHeading({level:3}).run():n===`bulletList`?G.chain().focus().toggleBulletList().run():n===`orderedList`?G.chain().focus().toggleOrderedList().run():n===`taskList`?G.chain().focus().toggleTaskList().run():n===`quote`?G.chain().focus().toggleBlockquote().run():n===`code`&&G.chain().focus().toggleCodeBlock().run(),ct({contentJson:G.getJSON()})}}},wt=x(ie),Tt=t(I===`saving`?`page.save.saving`:I===`dirty`?`page.save.dirty`:I===`error`?`page.save.error`:`page.save.saved`);return(0,p.jsxs)(`div`,{className:`mn-main${a?` mn-embedded-peek`:``}`,children:[!a&&(0,p.jsxs)(`header`,{className:`mn-topbar`,children:[(0,p.jsxs)(`div`,{className:`mn-topbar-left`,children:[o,!o&&i&&(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn`,title:t(`sidebar.expand`),onClick:u,children:`»`}),(0,p.jsxs)(`nav`,{className:`mn-breadcrumbs`,"aria-label":`Breadcrumb`,children:[n.databaseId&&(0,p.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:4,minWidth:0},children:[(0,p.jsxs)(`button`,{type:`button`,className:`mn-crumb-btn`,onClick:()=>{Ce?.pageId&&vt(Ce.pageId)},children:[(0,p.jsx)(`span`,{children:Ce?.icon||`📊`}),(0,p.jsx)(`span`,{children:Ce?.title||n.databaseTitle||t(`db.untitled`)})]}),(0,p.jsx)(`span`,{className:`mn-crumb-sep`,children:`/`})]}),de.map((e,n)=>(0,p.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:4,minWidth:0},children:[n>0&&(0,p.jsx)(`span`,{className:`mn-crumb-sep`,children:`/`}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-crumb-btn${n===de.length-1?` current`:``}`,onClick:()=>{e.id!==A.id&&m(e.id)},children:[e.icon&&(0,p.jsx)(`span`,{children:e.icon}),(0,p.jsx)(`span`,{children:e.id===A.id?M||t(`page.untitled`):e.title||t(`page.untitled`)})]})]},e.id))]})]}),(0,p.jsxs)(`div`,{className:`mn-topbar-right`,children:[(0,p.jsx)(`span`,{className:`mn-save-status${I===`error`?` error`:``}`,children:Tt}),s,(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn${ae?` fav-active`:``}`,title:t(ae?`page.unfavorite`:`page.favorite`),"aria-label":t(ae?`page.unfavorite`:`page.favorite`),onClick:()=>{let e=!ae;oe(e),ct({isFavorite:e},!0)},children:(0,p.jsx)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 16 16`,fill:ae?`currentColor`:`none`,stroke:`currentColor`,strokeWidth:`1.45`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,p.jsx)(`path`,{d:`M8 2.1l1.78 3.6 3.98.58-2.88 2.8.68 3.96L8 11.17l-3.56 1.87.68-3.96-2.88-2.8 3.98-.58L8 2.1z`})})}),(0,p.jsxs)(`div`,{style:{position:`relative`},onClick:e=>e.stopPropagation(),children:[(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn`,title:t(`sidebar.more`),"aria-label":t(`sidebar.more`),onClick:()=>ve(e=>!e),children:(0,p.jsxs)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 16 16`,fill:`currentColor`,"aria-hidden":`true`,children:[(0,p.jsx)(`circle`,{cx:`3.5`,cy:`8`,r:`1.25`}),(0,p.jsx)(`circle`,{cx:`8`,cy:`8`,r:`1.25`}),(0,p.jsx)(`circle`,{cx:`12.5`,cy:`8`,r:`1.25`})]})}),_e&&(0,p.jsxs)(`div`,{className:`mn-popover abs`,style:{right:0,top:34},children:[(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=!se;ce(e),ct({isFullWidth:e},!0),ve(!1)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`↔`}),(0,p.jsx)(`span`,{style:{flex:1},children:t(`page.fullWidth`)}),se&&(0,p.jsx)(`span`,{style:{fontWeight:700,color:`var(--dsw-alias-state-business-primary, #4f46e5)`},children:`✓`})]}),(0,p.jsx)(`div`,{className:`mn-menu-sep`}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>void xt(),children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`↓`}),(0,p.jsx)(`span`,{children:t(`page.copyMarkdown`)})]}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{ve(!1),h(A.spaceId,A.id)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`+`}),(0,p.jsx)(`span`,{children:t(`sidebar.addChild`)})]}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{ve(!1),_({...A,title:M})},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`🔗`}),(0,p.jsx)(`span`,{children:t(`page.copyLink`)})]}),(0,p.jsx)(`div`,{className:`mn-menu-sep`}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item danger`,onClick:()=>{ve(!1),g({...A,title:M})},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`🗑️`}),(0,p.jsx)(`span`,{children:t(`page.moveToTrash`)})]})]})]})]})]}),(0,p.jsxs)(`div`,{className:`mn-scroll-area`,children:[wt&&(0,p.jsxs)(`div`,{className:`mn-cover`,style:{background:wt},children:[(0,p.jsxs)(`div`,{className:`mn-cover-actions${he?` open`:``}`,onClick:e=>e.stopPropagation(),children:[(0,p.jsx)(`button`,{type:`button`,className:`mn-cover-btn`,onClick:()=>ge(e=>!e),children:t(`page.changeCover`)}),(0,p.jsx)(`button`,{type:`button`,className:`mn-cover-btn`,onClick:()=>Ke.current?.click(),children:t(`page.uploadCover`)}),(0,p.jsx)(`button`,{type:`button`,className:`mn-cover-btn`,onClick:()=>{F(null),ge(!1),ct({cover:null},!0)},children:t(`page.removeCover`)})]}),he&&(0,p.jsx)(`div`,{className:`mn-popover abs`,style:{right:20,bottom:48},onClick:e=>e.stopPropagation(),children:(0,p.jsx)(`div`,{className:`mn-cover-grid`,children:b.map(e=>(0,p.jsx)(`button`,{type:`button`,className:`mn-cover-swatch`,title:e.label,style:{background:e.style},onClick:()=>{F(e.id),ge(!1),ct({cover:e.id},!0)}},e.id))})})]}),(0,p.jsxs)(`div`,{className:`mn-page-container${se?` full-width`:``}`,children:[(0,p.jsxs)(`div`,{className:`mn-page-header`,onClick:e=>e.stopPropagation(),children:[(0,p.jsxs)(`div`,{className:`mn-header-controls${!P||!ie||L||he?` visible`:``}`,children:[(0,p.jsxs)(`div`,{style:{position:`relative`},children:[(0,p.jsx)(`button`,{type:`button`,className:`mn-subtle-btn`,onClick:()=>{ge(!1),R(e=>!e)},children:P?t(`page.changeIcon`):`☺ ${t(`page.addIcon`)}`}),L&&!P&&(0,p.jsx)(`div`,{className:`mn-popover abs`,style:{left:0,top:28,width:272},children:(0,p.jsx)(`div`,{className:`mn-emoji-grid`,children:y.map(e=>(0,p.jsx)(`button`,{type:`button`,className:`mn-emoji-btn`,onClick:()=>{re(e),R(!1),ct({icon:e},!0)},children:e},e))})})]}),!ie&&(0,p.jsxs)(`div`,{style:{position:`relative`},children:[(0,p.jsxs)(`button`,{type:`button`,className:`mn-subtle-btn`,onClick:()=>{R(!1),ge(e=>!e)},children:[`🖼 `,t(`page.addCover`)]}),he&&(0,p.jsxs)(`div`,{className:`mn-popover abs`,style:{left:0,top:28},children:[(0,p.jsx)(`div`,{className:`mn-cover-grid`,children:b.map(e=>(0,p.jsx)(`button`,{type:`button`,className:`mn-cover-swatch`,title:e.label,style:{background:e.style},onClick:()=>{F(e.id),ge(!1),ct({cover:e.id},!0)}},e.id))}),(0,p.jsx)(`div`,{className:`mn-menu-sep`}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>Ke.current?.click(),children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`↑`}),(0,p.jsx)(`span`,{children:t(`page.uploadCover`)})]})]})]})]}),P&&(0,p.jsxs)(`div`,{className:`mn-page-icon-row`,children:[(0,p.jsx)(`button`,{type:`button`,className:`mn-page-icon-btn`,onClick:()=>{ge(!1),R(e=>!e)},children:P}),L&&(0,p.jsxs)(`div`,{className:`mn-popover abs`,style:{left:0,top:62,width:272},children:[(0,p.jsx)(`div`,{className:`mn-emoji-grid`,children:y.map(e=>(0,p.jsx)(`button`,{type:`button`,className:`mn-emoji-btn`,onClick:()=>{re(e),R(!1),ct({icon:e},!0)},children:e},e))}),(0,p.jsx)(`div`,{className:`mn-menu-sep`}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item danger`,onClick:()=>{re(null),R(!1),ct({icon:null},!0)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`✕`}),(0,p.jsx)(`span`,{children:t(`page.removeIcon`)})]})]})]}),(0,p.jsx)(`input`,{ref:Ge,type:`text`,className:`mn-title-input`,value:M,placeholder:t(`page.titlePlaceholder`),onCompositionStart:()=>{Je.current=!0},onCompositionEnd:e=>{Je.current=!1,ct({title:e.currentTarget.value})},onChange:e=>{let t=e.target.value;N(t),ct({title:t})},onKeyDown:e=>{e.key===`Enter`&&!e.nativeEvent.isComposing&&(e.preventDefault(),G?.commands.focus(`start`))}})]}),n.databaseId&&!a&&bt.length>0&&(0,p.jsx)(`div`,{className:`mn-db-peek-props`,style:{padding:`10px 0 14px`,marginBottom:14,borderTop:`1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08))`,borderBottom:`1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08))`},children:bt.map(e=>{let n=j[e.type];return(0,p.jsxs)(`div`,{className:`mn-db-peek-prop-row`,children:[(0,p.jsxs)(`div`,{className:`mn-db-peek-prop-label`,title:e.name,children:[(0,p.jsx)(`span`,{style:{fontSize:12,opacity:.72,width:16,textAlign:`center`,flexShrink:0},children:n.icon}),(0,p.jsx)(`span`,{style:{overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`},children:e.name})]}),(0,p.jsx)(`div`,{className:`mn-db-peek-prop-value`,children:(0,p.jsx)(fe,{property:e,row:yt,value:B[e.id],relationTargets:e.type===`relation`?we[e.id]:void 0,onChange:t=>void ht(e,t),onCreateOption:Ce?gt:void 0,onOpenRow:_t,t})})]},e.id)})}),(0,p.jsxs)(`div`,{ref:We,className:`mn-editor-wrap`,onMouseEnter:()=>{Ue.current!==null&&(window.clearTimeout(Ue.current),Ue.current=null)},onMouseMove:e=>{if(Ue.current!==null&&(window.clearTimeout(Ue.current),Ue.current=null),!G||!We.current||Le||e.target?.closest(`.mn-block-handle`))return;let t=Gg(G,We.current,e.clientY);Pe(t)},onMouseLeave:()=>{Fe||Le||(Ue.current!==null&&window.clearTimeout(Ue.current),Ue.current=window.setTimeout(()=>{Ue.current=null,Pe(null)},180))},children:[Ne&&(0,p.jsx)(`button`,{type:`button`,className:`mn-block-handle`,style:{top:Ne.top,left:Ne.left},title:`Drag to move · Click for options`,onMouseEnter:()=>{Ue.current!==null&&(window.clearTimeout(Ue.current),Ue.current=null)},onMouseMove:()=>{Ue.current!==null&&(window.clearTimeout(Ue.current),Ue.current=null)},onMouseDown:e=>{if(e.button!==0)return;e.preventDefault(),He.current=!1;let t=e.clientY,n=Ne,r=e=>{Math.abs(e.clientY-t)>4&&(He.current=!0,a(),Re(n))},i=()=>{a()},a=()=>{window.removeEventListener(`mousemove`,r),window.removeEventListener(`mouseup`,i)};window.addEventListener(`mousemove`,r),window.addEventListener(`mouseup`,i)},onClick:e=>{if(e.stopPropagation(),He.current){He.current=!1;return}let t=e.currentTarget.getBoundingClientRect();Ie({x:t.left,y:t.bottom+4,block:Ne})},"aria-label":`Block menu`,children:(0,p.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 14 14`,fill:`currentColor`,"aria-hidden":`true`,children:[(0,p.jsx)(`circle`,{cx:`4.5`,cy:`3`,r:`1.2`}),(0,p.jsx)(`circle`,{cx:`9.5`,cy:`3`,r:`1.2`}),(0,p.jsx)(`circle`,{cx:`4.5`,cy:`7`,r:`1.2`}),(0,p.jsx)(`circle`,{cx:`9.5`,cy:`7`,r:`1.2`}),(0,p.jsx)(`circle`,{cx:`4.5`,cy:`11`,r:`1.2`}),(0,p.jsx)(`circle`,{cx:`9.5`,cy:`11`,r:`1.2`})]})}),ze!==null&&(0,p.jsx)(`div`,{className:`mn-drop-indicator`,style:{top:ze}}),(0,p.jsx)(Ig,{t,onOpenRow:_t,onOpenDatabasePage:vt,availableDatabases:c,refreshKey:l,children:(0,p.jsx)(wf,{editor:G})})]}),(0,p.jsxs)(`section`,{className:`mn-backlinks`,children:[(0,p.jsxs)(`button`,{type:`button`,className:`mn-backlinks-toggle`,onClick:()=>be(e=>!e),children:[(0,p.jsx)(`span`,{children:ye?`▾`:`▸`}),(0,p.jsx)(`span`,{children:t(`page.backlinks`,{count:le.length})})]}),ye&&(0,p.jsx)(`div`,{className:`mn-backlinks-list`,children:le.length===0?(0,p.jsx)(`div`,{className:`mn-tree-empty`,style:{paddingLeft:4},children:t(`page.noBacklinks`)}):le.map(e=>(0,p.jsxs)(`button`,{type:`button`,className:`mn-backlink-item`,onClick:()=>m(e.id),children:[(0,p.jsx)(`span`,{children:e.icon||`📄`}),(0,p.jsx)(`span`,{children:e.title||t(`page.untitled`)})]},e.id))})]})]})]}),(0,p.jsx)(`input`,{ref:H,type:`file`,accept:`image/png,image/jpeg,image/webp,image/gif,image/svg+xml`,style:{display:`none`},onChange:e=>{let t=e.target.files?.[0];e.target.value=``,t&&G&&lt(G,t)}}),(0,p.jsx)(`input`,{ref:Ke,type:`file`,accept:`image/png,image/jpeg,image/webp,image/gif,image/svg+xml`,style:{display:`none`},onChange:e=>{let t=e.target.files?.[0];e.target.value=``,t&&St(t)}}),De&&G&&typeof document<`u`&&(0,f.createPortal)((0,p.jsx)(`div`,{className:`mn-popover`,style:{left:Math.max(8,Math.min(De.left,window.innerWidth-280)),top:Math.max(8,Math.min(De.top,window.innerHeight-320)),width:268,zIndex:9100},onMouseDown:e=>e.preventDefault(),children:De.kind===`slash`?rt.length===0?(0,p.jsx)(`div`,{className:`mn-tree-empty`,style:{paddingLeft:8},children:t(`slash.noResults`)}):rt.map((e,n)=>(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item${n===Oe?` active`:``}`,onMouseEnter:()=>ke(n),onClick:()=>ft(G,e,De.range),children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:e.icon}),(0,p.jsxs)(`span`,{className:`mn-menu-meta`,children:[(0,p.jsx)(`span`,{children:t(e.labelKey)}),(0,p.jsx)(`span`,{className:`mn-menu-desc`,children:e.desc})]})]},e.id)):it.length===0?(0,p.jsx)(`div`,{className:`mn-tree-empty`,style:{paddingLeft:8},children:t(`link.noPages`)}):it.map((e,n)=>(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item${n===Oe?` active`:``}`,onMouseEnter:()=>ke(n),onClick:()=>pt(G,e,De.range),children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:e.icon||`📄`}),(0,p.jsx)(`span`,{className:`mn-tree-label`,children:e.title||t(`page.untitled`)})]},e.id))}),document.body),Ae&&G&&typeof document<`u`&&(0,f.createPortal)((0,p.jsxs)(`div`,{className:`mn-bubble`,style:{left:Ae.left,top:Ae.top},onClick:e=>e.stopPropagation(),children:[(0,p.jsx)(`button`,{type:`button`,className:`mn-bubble-btn${G.isActive(`bold`)?` active`:``}`,title:t(`bubble.bold`),onMouseDown:e=>e.preventDefault(),onClick:()=>G.chain().focus().toggleBold().run(),children:(0,p.jsx)(`b`,{children:`B`})}),(0,p.jsx)(`button`,{type:`button`,className:`mn-bubble-btn${G.isActive(`italic`)?` active`:``}`,title:t(`bubble.italic`),onMouseDown:e=>e.preventDefault(),onClick:()=>G.chain().focus().toggleItalic().run(),children:(0,p.jsx)(`i`,{children:`I`})}),(0,p.jsx)(`button`,{type:`button`,className:`mn-bubble-btn${G.isActive(`underline`)?` active`:``}`,title:t(`bubble.underline`),onMouseDown:e=>e.preventDefault(),onClick:()=>G.chain().focus().toggleUnderline().run(),children:(0,p.jsx)(`u`,{children:`U`})}),(0,p.jsx)(`button`,{type:`button`,className:`mn-bubble-btn${G.isActive(`strike`)?` active`:``}`,title:t(`bubble.strike`),onMouseDown:e=>e.preventDefault(),onClick:()=>G.chain().focus().toggleStrike().run(),children:(0,p.jsx)(`s`,{children:`S`})}),(0,p.jsx)(`button`,{type:`button`,className:`mn-bubble-btn${G.isActive(`code`)?` active`:``}`,title:t(`bubble.code`),onMouseDown:e=>e.preventDefault(),onClick:()=>G.chain().focus().toggleCode().run(),children:`</>`}),(0,p.jsx)(`div`,{className:`mn-bubble-sep`}),(0,p.jsx)(`button`,{type:`button`,className:`mn-bubble-btn${G.isActive(`link`)?` active`:``}`,title:t(`bubble.link`),onMouseDown:e=>e.preventDefault(),onClick:()=>{let e=G.getAttributes(`link`).href||``,n=window.prompt(t(`bubble.linkPrompt`),e);n!==null&&(n.trim()===``?G.chain().focus().unsetLink().run():G.chain().focus().extendMarkRange(`link`).setLink({href:n.trim()}).run())},children:`🔗`}),(0,p.jsx)(`div`,{className:`mn-bubble-sep`}),ee.slice(0,5).map(e=>(0,p.jsx)(`button`,{type:`button`,className:`mn-bubble-btn`,title:`${t(`bubble.textColor`)}: ${e.label}`,style:{color:e.value||void 0},onMouseDown:e=>e.preventDefault(),onClick:()=>{e.value?G.chain().focus().setColor(e.value).run():G.chain().focus().unsetColor().run()},children:`A`},`tc_${e.id}`)),(0,p.jsx)(`div`,{className:`mn-bubble-sep`}),w.slice(1,4).map(e=>(0,p.jsx)(`button`,{type:`button`,className:`mn-bubble-btn`,title:`${t(`bubble.highlight`)}: ${e.label}`,style:{background:e.value},onMouseDown:e=>e.preventDefault(),onClick:()=>G.chain().focus().toggleHighlight({color:e.value}).run(),children:`H`},`hl_${e.id}`)),(0,p.jsx)(`div`,{className:`mn-bubble-sep`}),(0,p.jsxs)(`select`,{className:`mn-bubble-btn`,style:{fontSize:12,paddingRight:2},value:G.isActive(`heading`,{level:1})?`h1`:G.isActive(`heading`,{level:2})?`h2`:G.isActive(`heading`,{level:3})?`h3`:`paragraph`,onChange:e=>{let t=e.target.value;t===`paragraph`?G.chain().focus().setParagraph().run():t===`h1`?G.chain().focus().setHeading({level:1}).run():t===`h2`?G.chain().focus().setHeading({level:2}).run():t===`h3`&&G.chain().focus().setHeading({level:3}).run()},children:[(0,p.jsx)(`option`,{value:`paragraph`,children:t(`block.paragraph`)}),(0,p.jsx)(`option`,{value:`h1`,children:t(`block.h1`)}),(0,p.jsx)(`option`,{value:`h2`,children:t(`block.h2`)}),(0,p.jsx)(`option`,{value:`h3`,children:t(`block.h3`)})]})]}),document.body),xe&&(0,p.jsx)(`div`,{className:`mn-modal-backdrop`,style:{zIndex:8700},onClick:()=>Se(null),children:(0,p.jsx)(`div`,{style:{width:`min(440px, calc(100vw - 32px))`},onClick:e=>e.stopPropagation(),children:(0,p.jsx)(Vg,{spaceId:A.spaceId,parentId:A.id,mode:xe,availableDatabases:c,t,onDatabaseCreated:()=>O?.(),onSelect:mt,onCancel:()=>Se(null)})})}),Fe&&typeof document<`u`&&(0,f.createPortal)((0,p.jsxs)(`div`,{className:`mn-popover`,style:{left:Math.max(8,Math.min(Fe.x,window.innerWidth-230)),top:Math.max(8,Math.min(Fe.y,window.innerHeight-360)),width:215,zIndex:9200},onClick:e=>e.stopPropagation(),children:[(0,p.jsx)(`div`,{className:`mn-menu-label`,children:t(`block.turnInto`)}),[[`paragraph`,`block.paragraph`,`¶`],[`h1`,`block.h1`,`H1`],[`h2`,`block.h2`,`H2`],[`h3`,`block.h3`,`H3`],[`taskList`,`block.taskList`,`☑`],[`bulletList`,`block.bulletList`,`•`],[`quote`,`block.quote`,`❝`],[`code`,`block.code`,`</>`]].map(([e,n,r])=>(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>Ct(`turn`,Fe.block,e),children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:r}),(0,p.jsx)(`span`,{children:t(n)})]},e)),(0,p.jsx)(`div`,{className:`mn-menu-sep`}),(0,p.jsx)(`div`,{className:`mn-menu-label`,children:t(`block.bgColor`)}),(0,p.jsx)(`div`,{className:`mn-color-row`,children:S.map(e=>(0,p.jsx)(`button`,{type:`button`,className:`mn-swatch`,title:e.label,style:{background:e.color},onClick:()=>Ct(`bg`,Fe.block,e.id),children:e.id?``:`∅`},e.id||`none`))}),(0,p.jsx)(`div`,{className:`mn-menu-sep`}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>Ct(`duplicate`,Fe.block),children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`⧉`}),(0,p.jsx)(`span`,{children:t(`block.duplicate`)})]}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item danger`,onClick:()=>Ct(`delete`,Fe.block),children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`🗑️`}),(0,p.jsx)(`span`,{children:t(`block.delete`)})]})]}),document.body)]})}function qg(e){return!e.segments||e.segments.length===0?(0,p.jsx)(p.Fragment,{children:e.fallback}):(0,p.jsx)(p.Fragment,{children:e.segments.map((e,t)=>e.match?(0,p.jsx)(`mark`,{children:e.text},t):(0,p.jsx)(`span`,{children:e.text},t))})}function Jg(e){let{t,onClose:n,onSelect:r}=e,[i,a]=(0,d.useState)(``),[o,s]=(0,d.useState)([]),[c,l]=(0,d.useState)(0),[u,f]=(0,d.useState)(!1),m=(0,d.useRef)(null);return(0,d.useEffect)(()=>{m.current?.focus()},[]),(0,d.useEffect)(()=>{let e=new AbortController,t=window.setTimeout(()=>{f(!0),v.search(i,{limit:20},e.signal).then(e=>{s(e),l(0)}).catch(()=>{}).finally(()=>f(!1))},i?120:0);return()=>{window.clearTimeout(t),e.abort()}},[i]),(0,p.jsx)(`div`,{className:`mn-modal-backdrop`,onClick:n,children:(0,p.jsxs)(`div`,{className:`mn-modal`,onClick:e=>e.stopPropagation(),role:`dialog`,"aria-modal":`true`,children:[(0,p.jsx)(`input`,{ref:m,className:`mn-switcher-input`,type:`text`,value:i,onChange:e=>a(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`)e.preventDefault(),l(e=>o.length===0?0:(e+1)%o.length);else if(e.key===`ArrowUp`)e.preventDefault(),l(e=>o.length===0?0:(e-1+o.length)%o.length);else if(e.key===`Enter`){e.preventDefault();let t=o[c];t&&r(t.id)}else e.key===`Escape`&&(e.preventDefault(),n())},placeholder:t(`search.placeholder`)}),(0,p.jsxs)(`div`,{className:`mn-switcher-list`,children:[(0,p.jsx)(`div`,{className:`mn-menu-label`,children:i.trim()?t(`search.results`):t(`search.recent`)}),u&&o.length===0&&(0,p.jsx)(`div`,{className:`mn-tree-empty`,children:t(`common.loading`)}),!u&&o.length===0&&(0,p.jsx)(`div`,{className:`mn-tree-empty`,children:t(`search.empty`)}),o.map((e,n)=>(0,p.jsxs)(`button`,{type:`button`,className:`mn-switcher-item${n===c?` active`:``}`,onMouseEnter:()=>l(n),onClick:()=>r(e.id),children:[(0,p.jsxs)(`div`,{className:`mn-switcher-item-top`,children:[(0,p.jsxs)(`span`,{style:{overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`},children:[(0,p.jsx)(`span`,{style:{marginRight:6},children:e.icon||`📄`}),(0,p.jsx)(qg,{segments:e.titleSegments,fallback:e.title||t(`page.untitled`)})]}),(0,p.jsxs)(`span`,{className:`mn-switcher-space`,children:[e.spaceIcon,` `,e.spaceName]})]}),e.snippet&&(0,p.jsx)(`div`,{className:`mn-switcher-snippet`,children:(0,p.jsx)(qg,{segments:e.snippetSegments,fallback:e.snippet})})]},e.id))]}),(0,p.jsx)(`div`,{className:`mn-switcher-foot`,children:t(`search.hint`)})]})})}function Yg({pageId:e,database:t=null,row:n=null,relationTargets:r={},initialWidth:i=620,onClose:a,onOpenFullPage:o,onUpdateProperty:s,onCreateOption:c,renderPageEditor:l,t:u}){te();let f=(e,t)=>u?u(e):t,[m,h]=(0,d.useState)(()=>Math.min(960,Math.max(400,i))),[g,_]=(0,d.useState)(!1),v=(0,d.useRef)(null),y=(0,d.useMemo)(()=>t?[...t.properties].filter(e=>e.type!==`title`).sort((e,t)=>e.sortOrder-t.sortOrder):[],[t]);(0,d.useEffect)(()=>{let e=e=>{e.key===`Escape`&&!e.defaultPrevented&&a()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[a]);let b=(0,d.useCallback)(e=>{e.preventDefault(),v.current={x:e.clientX,w:m},_(!0);let t=e=>{if(!v.current)return;let t=v.current.x-e.clientX,n=Math.min(960,Math.max(400,v.current.w+t));h(n)},n=()=>{v.current=null,_(!1),window.removeEventListener(`mousemove`,t),window.removeEventListener(`mouseup`,n)};window.addEventListener(`mousemove`,t),window.addEventListener(`mouseup`,n)},[m]);return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`div`,{className:`mn-db-peek-backdrop`,onClick:a}),(0,p.jsxs)(`aside`,{className:`mn-db-peek-drawer`,style:{width:m},role:`dialog`,"aria-label":n?.title||f(`db.peek.previewAria`,`Page preview`),onClick:e=>e.stopPropagation(),children:[(0,p.jsx)(`div`,{className:`mn-db-peek-resizer${g?` dragging`:``}`,onMouseDown:b,title:f(`db.peek.dragToResize`,`Drag to resize`)}),(0,p.jsxs)(`div`,{className:`mn-db-peek-head`,children:[(0,p.jsxs)(`div`,{className:`mn-db-peek-head-left`,children:[t&&(0,p.jsxs)(`span`,{className:`mn-db-peek-head-title`,children:[t.icon?`${t.icon} `:``,t.title||f(`db.peek.database`,`Database`)]}),t&&(0,p.jsx)(`span`,{style:{opacity:.4},children:`/`}),(0,p.jsxs)(`span`,{className:`mn-db-peek-head-title`,style:{color:`var(--dsw-alias-label-primary, #1f2329)`},children:[n?.icon?`${n.icon} `:``,n?.title||f(`page.untitled`,`Untitled`)]})]}),(0,p.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:4,flexShrink:0},children:[(0,p.jsxs)(`button`,{type:`button`,className:`mn-db-btn sm outline`,onClick:()=>o(e),children:[`⤢ `,f(`db.peek.openFullPage`,`Open full page`)]}),(0,p.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,"aria-label":f(`db.peek.closeAria`,`Close side peek`),title:f(`db.peek.closeTitle`,`Close (Esc)`),onClick:a,children:`✕`})]})]}),(0,p.jsxs)(`div`,{className:`mn-db-peek-body`,children:[t&&n&&y.length>0&&(0,p.jsx)(`div`,{className:`mn-db-peek-props`,children:y.map(t=>{let i=j[t.type],a=n.properties[t.id];return(0,p.jsxs)(`div`,{className:`mn-db-peek-prop-row`,children:[(0,p.jsxs)(`div`,{className:`mn-db-peek-prop-label`,title:t.name,children:[(0,p.jsx)(`span`,{style:{fontSize:12,opacity:.72,width:16,textAlign:`center`,flexShrink:0},children:i.icon}),(0,p.jsx)(`span`,{style:{overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`},children:t.name})]}),(0,p.jsx)(`div`,{className:`mn-db-peek-prop-value`,children:(0,p.jsx)(fe,{property:t,row:n,value:a,readOnly:!s,relationTargets:t.type===`relation`?r[t.id]:void 0,onChange:n=>s?.(e,t,n),onCreateOption:c,onOpenRow:e=>o(e),t:u})})]},t.id)})}),(0,p.jsx)(`div`,{className:`mn-db-peek-editor`,children:l(e)})]})]})]})}function Xg(e){let{t,mode:n=`pinned`,pinned:r=n===`pinned`,width:i,onWidthChange:a,onCollapse:o,onTogglePin:s,spaces:c,pages:l,activeWorkspaceHints:u,selectedPageId:f,onSelectPage:m,onOpenSearch:h,onOpenTrash:g,onCreateSpace:_,onEditSpace:v,onDeleteSpace:y,onCreatePage:b,onCreateDatabase:x,onMovePage:S,onToggleFavorite:C,onCopyLink:ee,onDuplicatePage:w,onTrashPage:T}=e,E=(0,d.useMemo)(()=>new Set(u.map(e=>e.spaceId)),[u]),[D,O]=(0,d.useState)(()=>{let e=new Set;for(let t of c)(e.size===0||E.has(t.id))&&e.add(t.id);return e}),[k,te]=(0,d.useState)(()=>new Set),[A,j]=(0,d.useState)(null),[M,ne]=(0,d.useState)(null),[N,P]=(0,d.useState)(null),[re,ie]=(0,d.useState)(null),[F,ae]=(0,d.useState)(!1),oe=(0,d.useRef)(null),se=e=>e.icon||(e.kind===`database`?`📊`:`📄`);(0,d.useEffect)(()=>{O(e=>{let t=!1,n=new Set(e);for(let e of c)n.size!==0&&!E.has(e.id)||n.has(e.id)||(n.add(e.id),t=!0);return t?n:e})},[c,E]),(0,d.useEffect)(()=>{if(!N&&!re)return;let e=()=>{P(null),ie(null)},t=t=>{t.key===`Escape`&&e()};return window.addEventListener(`click`,e),window.addEventListener(`keydown`,t),()=>{window.removeEventListener(`click`,e),window.removeEventListener(`keydown`,t)}},[N,re]),(0,d.useEffect)(()=>{if(!F)return;let e=e=>{let t=oe.current?.getBoundingClientRect().left??0,n=Math.min(440,Math.max(200,e.clientX-t));a(n)},t=()=>ae(!1);return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t)}},[F,a]);let ce=(0,d.useMemo)(()=>new Map(l.map(e=>[e.id,e])),[l]),le=(0,d.useMemo)(()=>l.filter(e=>e.isFavorite),[l]),ue=(0,d.useMemo)(()=>{let e=new Map;for(let t of l){let n=`${t.spaceId}::${t.parentId??`__root__`}`,r=e.get(n);r?r.push(t):e.set(n,[t])}for(let t of e.values())t.sort((e,t)=>e.sortOrder-t.sortOrder||e.createdAt-t.createdAt);return e},[l]),de=(e,t)=>{let n=new Set,r=ce.get(t);for(;r&&r.parentId&&!n.has(r.id);){if(n.add(r.id),r.parentId===e)return!0;r=ce.get(r.parentId)}return!1},fe=e=>{O(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},pe=e=>{te(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},I=(e,t)=>{let n=A;if(j(null),ne(null),!n||n===e.id||de(n,e.id))return;if(t===`into`){te(t=>new Set(t).add(e.id)),S(n,e.spaceId,e.id);return}let r=(ue.get(`${e.spaceId}::${e.parentId??`__root__`}`)??[]).filter(e=>e.id!==n),i=r.findIndex(t=>t.id===e.id),a;if(t===`before`)a=((i>0?r[i-1].sortOrder:e.sortOrder-1e3)+e.sortOrder)/2;else{let t=i<r.length-1?r[i+1].sortOrder:e.sortOrder+1e3;a=(e.sortOrder+t)/2}S(n,e.spaceId,e.parentId,a)},me=(e,n)=>{let r=ue.get(`${e.spaceId}::${e.id}`)??[],i=k.has(e.id),a=f===e.id,o=M?.kind===`page`&&M.id===e.id?` drop-${M.zone}`:``;return(0,p.jsxs)(`div`,{children:[(0,p.jsxs)(`div`,{className:`mn-tree-row${a?` selected`:``}${o}`,style:{paddingLeft:8+n*16},draggable:!0,onDragStart:t=>{j(e.id),t.dataTransfer.effectAllowed=`move`,t.dataTransfer.setData(`text/plain`,e.id)},onDragEnd:()=>{j(null),ne(null)},onDragOver:t=>{if(!A||A===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=(t.clientY-n.top)/n.height,i=r<.25?`before`:r>.75?`after`:`into`;ne({kind:`page`,id:e.id,zone:i})},onDragLeave:()=>{ne(t=>t?.kind===`page`&&t.id===e.id?null:t)},onDrop:t=>{t.preventDefault();let n=M?.kind===`page`&&M.id===e.id?M.zone:`into`;I(e,n)},onClick:()=>m(e.id),onContextMenu:t=>{t.preventDefault(),P({kind:`page`,page:e,x:t.clientX,y:t.clientY})},children:[(0,p.jsx)(`button`,{type:`button`,className:`mn-tree-toggle`,style:{visibility:r.length>0?`visible`:`hidden`},onClick:t=>{t.stopPropagation(),pe(e.id)},"aria-label":`Toggle children`,children:i?`▾`:`▸`}),(0,p.jsx)(`span`,{style:{flexShrink:0,fontSize:13},children:se(e)}),(0,p.jsx)(`span`,{className:`mn-tree-label`,children:e.title||t(`page.untitled`)}),(0,p.jsxs)(`div`,{className:`mn-row-actions`,children:[(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn sm`,title:t(`sidebar.addChild`),onClick:t=>{t.stopPropagation(),te(t=>new Set(t).add(e.id)),b(e.spaceId,e.id)},children:`+`}),(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn sm`,title:t(`sidebar.more`),onClick:t=>{t.stopPropagation();let n=t.currentTarget.getBoundingClientRect();P({kind:`page`,page:e,x:n.left,y:n.bottom+4})},children:`⋯`})]})]}),i&&r.map(e=>me(e,n+1))]},e.id)};return(0,p.jsxs)(`aside`,{ref:oe,className:`mn-sidebar${n===`drawer`?` drawer`:``}`,style:{width:i},children:[(0,p.jsxs)(`div`,{className:`mn-sidebar-top`,children:[(0,p.jsxs)(`button`,{type:`button`,className:`mn-search-btn`,onClick:h,children:[(0,p.jsxs)(`span`,{children:[`🔍 `,t(`sidebar.search`)]}),(0,p.jsx)(`kbd`,{children:t(`sidebar.searchShortcut`)})]}),s&&(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn${r?` active`:``}`,title:t(r?`drawer.unpin`:`drawer.pin`),"aria-label":t(r?`drawer.unpin`:`drawer.pin`),"aria-pressed":r,onClick:s,children:`📌`}),(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn`,title:t(r?`sidebar.collapse`:`drawer.close`),onClick:o,"aria-label":t(r?`sidebar.collapse`:`drawer.close`),children:r?`«`:`✕`})]}),(0,p.jsxs)(`div`,{className:`mn-sidebar-scroll`,children:[le.length>0&&(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{className:`mn-section-header`,children:(0,p.jsx)(`span`,{children:t(`sidebar.favorites`)})}),le.map(e=>(0,p.jsxs)(`div`,{className:`mn-tree-row${f===e.id?` selected`:``}`,style:{paddingLeft:10},onClick:()=>m(e.id),children:[(0,p.jsx)(`span`,{style:{flexShrink:0,fontSize:13},children:se(e)}),(0,p.jsx)(`span`,{className:`mn-tree-label`,children:e.title||t(`page.untitled`)})]},`fav_${e.id}`))]}),(0,p.jsxs)(`div`,{children:[(0,p.jsxs)(`div`,{className:`mn-section-header`,children:[(0,p.jsx)(`span`,{children:t(`sidebar.spaces`)}),(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn sm`,title:t(`sidebar.newSpace`),onClick:_,children:`+`})]}),c.map(e=>{let n=ue.get(`${e.id}::__root__`)??[],r=D.has(e.id),i=E.has(e.id),a=M?.kind===`space`&&M.id===e.id;return(0,p.jsxs)(`div`,{className:`mn-space-group`,children:[(0,p.jsxs)(`div`,{className:`mn-space-row${a?` drop-into`:``}`,onClick:()=>fe(e.id),onContextMenu:t=>{t.preventDefault(),P({kind:`space`,space:e,x:t.clientX,y:t.clientY})},onDragOver:t=>{A&&(t.preventDefault(),ne({kind:`space`,id:e.id}))},onDragLeave:()=>{ne(t=>t?.kind===`space`&&t.id===e.id?null:t)},onDrop:t=>{t.preventDefault();let n=A;j(null),ne(null),n&&(O(t=>new Set(t).add(e.id)),S(n,e.id,null))},children:[(0,p.jsx)(`span`,{style:{fontSize:10,opacity:.65,width:12,textAlign:`center`},children:r?`▾`:`▸`}),(0,p.jsx)(`span`,{style:{fontSize:14},children:e.icon}),(0,p.jsx)(`span`,{className:`mn-tree-label`,children:e.name}),(e.boundWorkspacePath||i)&&(0,p.jsx)(`span`,{className:`mn-space-badge`,title:e.boundWorkspacePath||void 0,children:t(`sidebar.workspaceBound`)}),(0,p.jsxs)(`div`,{className:`mn-row-actions`,children:[x&&(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn sm`,title:t(`sidebar.newDatabase`),onClick:t=>{t.stopPropagation(),O(t=>new Set(t).add(e.id));let n=t.currentTarget.getBoundingClientRect();ie({spaceId:e.id,parentId:null,x:n.left,y:n.bottom+4})},children:`📊`}),(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn sm`,title:t(`sidebar.newPage`),onClick:t=>{t.stopPropagation(),O(t=>new Set(t).add(e.id)),b(e.id,null)},children:`+`}),(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn sm`,title:t(`sidebar.more`),onClick:t=>{t.stopPropagation();let n=t.currentTarget.getBoundingClientRect();P({kind:`space`,space:e,x:n.left,y:n.bottom+4})},children:`⋯`})]})]}),r&&(n.length>0?n.map(e=>me(e,0)):(0,p.jsx)(`div`,{className:`mn-tree-empty`,children:t(`sidebar.emptySpace`)}))]},e.id)})]})]}),(0,p.jsxs)(`div`,{className:`mn-sidebar-footer`,children:[(0,p.jsxs)(`button`,{type:`button`,className:`mn-trash-btn`,onClick:g,children:[(0,p.jsx)(`span`,{children:`🗑️`}),(0,p.jsx)(`span`,{children:t(`sidebar.trash`)})]}),(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn`,title:t(`sidebar.newSpace`),onClick:_,children:`+`})]}),(0,p.jsx)(`div`,{className:`mn-sidebar-resize${F?` dragging`:``}`,onMouseDown:e=>{e.preventDefault(),ae(!0)}}),N&&(0,p.jsx)(`div`,{className:`mn-popover`,style:{left:Math.min(N.x,window.innerWidth-220),top:Math.min(N.y,window.innerHeight-240)},onClick:e=>e.stopPropagation(),children:N.kind===`page`?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=N.page;P(null),te(t=>new Set(t).add(e.id)),b(e.spaceId,e.id)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`+`}),(0,p.jsx)(`span`,{children:t(`sidebar.addChild`)})]}),x&&(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=N.page,{x:t,y:n}=N;P(null),te(t=>new Set(t).add(e.id)),ie({spaceId:e.spaceId,parentId:e.id,x:t,y:n})},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`📊`}),(0,p.jsx)(`span`,{children:t(`sidebar.addChildDatabase`)})]}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=N.page;P(null),C(e)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:N.page.isFavorite?`★`:`☆`}),(0,p.jsx)(`span`,{children:N.page.isFavorite?t(`page.unfavorite`):t(`page.favorite`)})]}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=N.page;P(null),w(e)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`⧉`}),(0,p.jsx)(`span`,{children:t(`page.duplicate`)})]}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=N.page;P(null),ee(e)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`🔗`}),(0,p.jsx)(`span`,{children:t(`page.copyLink`)})]}),(0,p.jsx)(`div`,{className:`mn-menu-sep`}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item danger`,onClick:()=>{let e=N.page;P(null),T(e)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`🗑️`}),(0,p.jsx)(`span`,{children:t(`page.moveToTrash`)})]})]}):(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=N.space;P(null),b(e.id,null)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`+`}),(0,p.jsx)(`span`,{children:t(`sidebar.newPage`)})]}),x&&(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=N.space,{x:t,y:n}=N;P(null),O(t=>new Set(t).add(e.id)),ie({spaceId:e.id,parentId:null,x:t,y:n})},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`📊`}),(0,p.jsx)(`span`,{children:t(`sidebar.newDatabase`)})]}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=N.space;P(null),v(e)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`✎`}),(0,p.jsx)(`span`,{children:t(`sidebar.renameSpace`)})]}),(0,p.jsx)(`div`,{className:`mn-menu-sep`}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item danger`,onClick:()=>{let e=N.space;P(null),window.confirm(t(`sidebar.deleteSpaceConfirm`))&&y(e)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`🗑️`}),(0,p.jsx)(`span`,{children:t(`sidebar.deleteSpace`)})]})]})}),re&&x&&(0,p.jsxs)(`div`,{className:`mn-popover`,style:{left:Math.min(re.x,window.innerWidth-220),top:Math.min(re.y,window.innerHeight-200),width:205},onClick:e=>e.stopPropagation(),children:[(0,p.jsx)(`div`,{className:`mn-menu-label`,children:t(`db.template.title`)}),[[`blank`,`⊞`,`db.template.blank`],[`tasks`,`◫`,`db.template.tasks`],[`notes`,`▦`,`db.template.notes`]].map(([e,n,r])=>(0,p.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let{spaceId:t,parentId:n}=re;ie(null),x(t,n,e)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:n}),(0,p.jsx)(`span`,{children:t(r)})]},e))]})]})}function Zg(e){let{t,mode:n,initial:r,workspaces:i,onClose:a,onSubmit:o}=e,[s,c]=(0,d.useState)(r?.name??``),[l,u]=(0,d.useState)(r?.icon??`📁`),[f,m]=(0,d.useState)(r?.boundWorkspacePath??``);return(0,p.jsx)(`div`,{className:`mn-modal-backdrop`,onClick:a,children:(0,p.jsxs)(`form`,{className:`mn-modal`,onSubmit:e=>{e.preventDefault();let t=s.trim();t&&o({name:t,icon:l||`📁`,boundWorkspacePath:f||null})},onClick:e=>e.stopPropagation(),style:{maxWidth:440},children:[(0,p.jsxs)(`div`,{className:`mn-modal-head`,children:[(0,p.jsx)(`h3`,{children:t(n===`create`?`space.modalTitle`:`space.editTitle`)}),(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn`,onClick:a,"aria-label":t(`common.close`),children:`✕`})]}),(0,p.jsxs)(`div`,{className:`mn-modal-body`,children:[(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`label`,{className:`mn-field-label`,children:t(`space.nameLabel`)}),(0,p.jsx)(`input`,{className:`mn-input`,type:`text`,value:s,autoFocus:!0,placeholder:t(`sidebar.spaceNamePlaceholder`),onChange:e=>c(e.target.value)})]}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`label`,{className:`mn-field-label`,children:t(`space.iconLabel`)}),(0,p.jsx)(`div`,{className:`mn-emoji-grid`,style:{border:`1px solid var(--dsw-alias-line-l1, rgba(0,0,0,0.1))`,borderRadius:8},children:y.slice(0,16).map(e=>(0,p.jsx)(`button`,{type:`button`,className:`mn-emoji-btn`,style:l===e?{background:`var(--dsw-alias-bg-layer-2, rgba(0,0,0,0.1))`}:void 0,onClick:()=>u(e),children:e},e))})]}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`label`,{className:`mn-field-label`,children:t(`space.bindingLabel`)}),(0,p.jsxs)(`select`,{className:`mn-select`,value:f,onChange:e=>m(e.target.value),children:[(0,p.jsx)(`option`,{value:``,children:t(`sidebar.workspaceNone`)}),i.map(e=>(0,p.jsxs)(`option`,{value:e.path,children:[e.name,` (`,e.path,`)`]},e.path)),f&&!i.some(e=>e.path===f)&&(0,p.jsx)(`option`,{value:f,children:f})]})]})]}),(0,p.jsxs)(`div`,{className:`mn-modal-foot`,children:[(0,p.jsx)(`button`,{type:`button`,className:`mn-shell-btn`,onClick:a,children:t(`common.cancel`)}),(0,p.jsx)(`button`,{type:`submit`,className:`mn-shell-btn primary`,disabled:!s.trim(),children:t(n===`create`?`common.create`:`common.save`)})]})]})})}function Qg(e){let{t,items:n,loading:r,onClose:i,onRestore:a,onPurge:o}=e;return(0,p.jsx)(`div`,{className:`mn-modal-backdrop`,onClick:i,children:(0,p.jsxs)(`div`,{className:`mn-modal`,onClick:e=>e.stopPropagation(),style:{maxWidth:520},children:[(0,p.jsxs)(`div`,{className:`mn-modal-head`,children:[(0,p.jsxs)(`h3`,{children:[`🗑️ `,t(`trash.title`)]}),(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn`,onClick:i,"aria-label":t(`trash.close`),children:`✕`})]}),(0,p.jsxs)(`div`,{className:`mn-modal-body`,children:[r&&(0,p.jsx)(`div`,{className:`mn-tree-empty`,children:t(`common.loading`)}),!r&&n.length===0&&(0,p.jsx)(`div`,{className:`mn-tree-empty`,style:{paddingLeft:4},children:t(`trash.empty`)}),n.map(e=>(0,p.jsxs)(`div`,{className:`mn-trash-row`,children:[(0,p.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:8,minWidth:0},children:[(0,p.jsx)(`span`,{children:e.icon||`📄`}),(0,p.jsx)(`span`,{style:{overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`,fontSize:13.5},children:e.title||t(`page.untitled`)})]}),(0,p.jsxs)(`div`,{className:`mn-trash-row-actions`,children:[(0,p.jsx)(`button`,{type:`button`,className:`mn-shell-btn`,onClick:()=>a(e.id),children:t(`trash.restore`)}),(0,p.jsx)(`button`,{type:`button`,className:`mn-shell-btn`,style:{color:`#dc2626`},onClick:()=>{window.confirm(t(`trash.purgeConfirm`))&&o(e.id)},children:t(`trash.purge`)})]})]},e.id))]}),(0,p.jsx)(`div`,{className:`mn-modal-foot`,children:(0,p.jsx)(`button`,{type:`button`,className:`mn-shell-btn`,onClick:i,children:t(`trash.close`)})})]})})}let $g=`
.mn-workspace {
  display: flex;
  flex: 1 1 auto;
  height: 100%;
  width: 100%;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
  position: relative;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  font-size: 14px;
}

.mn-workspace *, .mn-modal-backdrop * {
  box-sizing: border-box;
}

/* ---- Sidebar ------------------------------------------------------------ */

.mn-sidebar {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  flex-shrink: 0;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  user-select: none;
}

.mn-sidebar-resize {
  position: absolute;
  top: 0;
  right: -3px;
  bottom: 0;
  width: 6px;
  cursor: col-resize;
  z-index: 20;
}

.mn-sidebar-resize:hover,
.mn-sidebar-resize.dragging {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 45%, transparent);
}

.mn-sidebar-top {
  padding: 10px 10px 6px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.mn-search-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  height: 30px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.09));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12.5px;
  cursor: pointer;
  transition: border-color 120ms ease, color 120ms ease;
}

.mn-search-btn:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.18));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-search-btn kbd {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  flex-shrink: 0;
  font-size: 13px;
  transition: background 110ms ease, color 110ms ease;
}

.mn-icon-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-icon-btn.active {
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
}

.mn-icon-btn.fav-active {
  color: #f59e0b;
  background: transparent;
}

.mn-icon-btn.fav-active:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: #d97706;
}

.mn-icon-btn.sm {
  width: 22px;
  height: 22px;
  font-size: 12px;
}

.mn-sidebar-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 4px 6px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mn-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 8px 2px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-space-group {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.mn-space-row {
  display: flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 6px;
  border-radius: 6px;
  cursor: pointer;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 600;
  font-size: 13px;
  position: relative;
}

.mn-space-row:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
}

.mn-space-row.drop-into {
  outline: 2px solid var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 10%, transparent);
}

.mn-space-badge {
  font-size: 10px;
  font-weight: 500;
  padding: 1px 5px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  flex-shrink: 0;
}

.mn-row-actions {
  display: flex;
  align-items: center;
  gap: 1px;
  opacity: 0;
  transition: opacity 100ms ease;
  margin-left: auto;
}

.mn-space-row:hover .mn-row-actions,
.mn-tree-row:hover .mn-row-actions,
.mn-tree-row.selected .mn-row-actions {
  opacity: 1;
}

.mn-tree-row {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  padding-right: 6px;
  border-radius: 6px;
  cursor: pointer;
  color: var(--dsw-alias-label-secondary, #525866);
  font-size: 13px;
  position: relative;
  border-top: 2px solid transparent;
  border-bottom: 2px solid transparent;
}

.mn-tree-row:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-tree-row.selected {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 11%, transparent);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 500;
}

.mn-tree-row.drop-before {
  border-top-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-tree-row.drop-after {
  border-bottom-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-tree-row.drop-into {
  outline: 2px solid var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
}

.mn-tree-toggle {
  width: 18px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  cursor: pointer;
  border-radius: 4px;
  padding: 0;
  flex-shrink: 0;
  font-size: 10px;
}

.mn-tree-toggle:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.08));
}

.mn-tree-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-tree-empty {
  padding: 3px 8px 3px 28px;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-sidebar-footer {
  padding: 8px 10px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.mn-trash-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  flex: 1;
  height: 30px;
  padding: 0 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12.5px;
  cursor: pointer;
  text-align: left;
}

.mn-trash-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

/* ---- Main Pane & Top Bar ------------------------------------------------ */

.mn-main {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--dsw-alias-bg-base, #ffffff);
  position: relative;
}

.mn-topbar {
  height: 44px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 0 14px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  background: var(--dsw-alias-bg-base, #ffffff);
}

.mn-topbar-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.mn-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  overflow: hidden;
  font-size: 13px;
}

.mn-crumb-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 13px;
  padding: 3px 6px;
  border-radius: 5px;
  cursor: pointer;
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-crumb-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-crumb-btn.current {
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 500;
}

.mn-crumb-sep {
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 12px;
}

.mn-topbar-right {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.mn-save-status {
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  margin-right: 6px;
  white-space: nowrap;
}

.mn-save-status.error {
  color: #dc2626;
}

.mn-scroll-area {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  position: relative;
}

/* ---- Cover & Page Header ------------------------------------------------ */

.mn-cover {
  position: relative;
  width: 100%;
  height: 180px;
}

.mn-cover-actions {
  position: absolute;
  right: 20px;
  bottom: 12px;
  display: flex;
  gap: 6px;
  opacity: 0;
  transition: opacity 120ms ease;
}

.mn-cover:hover .mn-cover-actions,
.mn-cover-actions.open {
  opacity: 1;
}

.mn-cover-btn {
  appearance: none;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(15, 23, 42, 0.62);
  color: #ffffff;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 6px;
  cursor: pointer;
  backdrop-filter: blur(6px);
}

.mn-cover-btn:hover {
  background: rgba(15, 23, 42, 0.8);
}

.mn-page-container {
  max-width: 780px;
  margin: 0 auto;
  padding: 28px 64px 96px;
  position: relative;
  transition: max-width 150ms ease;
}

.mn-page-container.full-width {
  max-width: 100%;
  padding: 28px 72px 96px;
}

.mn-header-controls {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  min-height: 24px;
  opacity: 0;
  transition: opacity 120ms ease;
}

.mn-page-header:hover .mn-header-controls,
.mn-header-controls.visible {
  opacity: 1;
}

.mn-subtle-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 12px;
  padding: 3px 7px;
  border-radius: 5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.mn-subtle-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-page-icon-row {
  position: relative;
  margin-bottom: 8px;
}

.mn-page-icon-btn {
  border: none;
  background: transparent;
  font-size: 46px;
  line-height: 1.1;
  padding: 2px 6px;
  border-radius: 8px;
  cursor: pointer;
  margin-left: -6px;
}

.mn-page-icon-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
}

.mn-title-input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 36px;
  font-weight: 700;
  line-height: 1.25;
  padding: 2px 0;
  margin: 0 0 14px;
  font-family: inherit;
}

.mn-title-input::placeholder {
  color: var(--dsw-alias-label-tertiary, #a1a7b3);
}

/* ---- TipTap / ProseMirror Editor ---------------------------------------- */

.mn-editor-wrap {
  position: relative;
  min-height: 280px;
  padding-left: 38px;
  margin-left: -38px;
}

.mn-editor-wrap .ProseMirror {
  outline: none;
  font-size: 15px;
  line-height: 1.65;
  color: var(--dsw-alias-label-primary, #1f2329);
  word-break: break-word;
}

.mn-editor-wrap .ProseMirror > * {
  margin: 4px 0;
  border-radius: 5px;
  padding-inline: 2px;
}

.mn-editor-wrap .ProseMirror p.is-editor-empty:first-child::before,
.mn-editor-wrap .ProseMirror p.is-empty::before {
  content: attr(data-placeholder);
  float: left;
  color: var(--dsw-alias-label-tertiary, #a1a7b3);
  pointer-events: none;
  height: 0;
}

.mn-editor-wrap .ProseMirror h1 {
  font-size: 26px;
  font-weight: 700;
  margin: 22px 0 8px;
  line-height: 1.3;
}

.mn-editor-wrap .ProseMirror h2 {
  font-size: 21px;
  font-weight: 650;
  margin: 18px 0 6px;
  line-height: 1.35;
}

.mn-editor-wrap .ProseMirror h3 {
  font-size: 17px;
  font-weight: 600;
  margin: 14px 0 4px;
  line-height: 1.4;
}

.mn-editor-wrap .ProseMirror strong,
.mn-editor-wrap .ProseMirror b {
  font-weight: 700;
}

.mn-editor-wrap .ProseMirror em,
.mn-editor-wrap .ProseMirror i {
  font-style: italic;
}

.mn-editor-wrap .ProseMirror u {
  text-decoration: underline;
}

.mn-editor-wrap .ProseMirror s,
.mn-editor-wrap .ProseMirror del {
  text-decoration: line-through;
}

.mn-editor-wrap .ProseMirror a {
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.mn-editor-wrap .ProseMirror code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.88em;
  padding: 2px 5px;
  border-radius: 4px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-editor-wrap .ProseMirror pre {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.55;
  padding: 14px 16px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  overflow-x: auto;
  margin: 10px 0;
}

.mn-editor-wrap .ProseMirror pre code {
  background: transparent;
  padding: 0;
  font-size: inherit;
}

.mn-editor-wrap .ProseMirror blockquote {
  margin: 8px 0;
  padding: 4px 0 4px 14px;
  border-left: 3px solid var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.25));
  color: var(--dsw-alias-label-secondary, #4b5563);
}

.mn-editor-wrap .ProseMirror hr {
  border: none;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  margin: 18px 0;
}

.mn-editor-wrap .ProseMirror ul,
.mn-editor-wrap .ProseMirror ol {
  padding-left: 22px;
  margin: 4px 0;
}

.mn-editor-wrap .ProseMirror li {
  margin: 2px 0;
}

.mn-editor-wrap .ProseMirror li > p {
  margin: 2px 0;
}

.mn-editor-wrap .ProseMirror p {
  margin: 4px 0;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] {
  list-style: none !important;
  padding-left: 4px !important;
  margin: 6px 0 !important;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li,
.mn-editor-wrap .ProseMirror li[data-checked] {
  display: flex !important;
  flex-direction: row !important;
  align-items: flex-start !important;
  gap: 8px !important;
  margin: 4px 0 !important;
  padding: 0 !important;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li > label,
.mn-editor-wrap .ProseMirror li[data-checked] > label {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  flex: 0 0 auto !important;
  height: 24px !important;
  line-height: 24px !important;
  margin: 0 !important;
  padding: 0 !important;
  user-select: none;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li > label > span,
.mn-editor-wrap .ProseMirror li[data-checked] > label > span {
  display: none !important;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li > label input[type="checkbox"],
.mn-editor-wrap .ProseMirror li[data-checked] > label input[type="checkbox"] {
  margin: 0 !important;
  width: 15px;
  height: 15px;
  accent-color: var(--dsw-alias-state-business-primary, #4f46e5);
  cursor: pointer;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li > div,
.mn-editor-wrap .ProseMirror li[data-checked] > div {
  flex: 1 1 auto !important;
  min-width: 0 !important;
  margin: 0 !important;
  padding: 0 !important;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li > div p,
.mn-editor-wrap .ProseMirror li[data-checked] > div p {
  margin: 0 !important;
  padding: 0 !important;
  line-height: 24px !important;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] li[data-checked="true"] > div {
  text-decoration: line-through;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

/* Block background tint attribute */
.mn-editor-wrap .ProseMirror [data-bg-color="gray"] { background: rgba(148, 163, 184, 0.16); padding: 3px 6px; }
.mn-editor-wrap .ProseMirror [data-bg-color="blue"] { background: rgba(59, 130, 246, 0.14); padding: 3px 6px; }
.mn-editor-wrap .ProseMirror [data-bg-color="green"] { background: rgba(16, 185, 129, 0.14); padding: 3px 6px; }
.mn-editor-wrap .ProseMirror [data-bg-color="amber"] { background: rgba(245, 158, 11, 0.15); padding: 3px 6px; }
.mn-editor-wrap .ProseMirror [data-bg-color="red"] { background: rgba(239, 68, 68, 0.13); padding: 3px 6px; }
.mn-editor-wrap .ProseMirror [data-bg-color="purple"] { background: rgba(139, 92, 246, 0.14); padding: 3px 6px; }

/* Callout block */
.mn-callout {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  margin: 10px 0;
  border-radius: 8px;
  border: 1px solid rgba(59, 130, 246, 0.25);
  background: rgba(59, 130, 246, 0.08);
}
.mn-callout[data-color="gray"] { background: rgba(148, 163, 184, 0.12); border-color: rgba(148, 163, 184, 0.28); }
.mn-callout[data-color="green"] { background: rgba(16, 185, 129, 0.1); border-color: rgba(16, 185, 129, 0.28); }
.mn-callout[data-color="amber"] { background: rgba(245, 158, 11, 0.11); border-color: rgba(245, 158, 11, 0.3); }
.mn-callout[data-color="red"] { background: rgba(239, 68, 68, 0.09); border-color: rgba(239, 68, 68, 0.28); }
.mn-callout[data-color="purple"] { background: rgba(139, 92, 246, 0.1); border-color: rgba(139, 92, 246, 0.28); }

.mn-callout-emoji {
  border: none;
  background: transparent;
  font-size: 18px;
  line-height: 1.3;
  cursor: pointer;
  padding: 0 2px;
  border-radius: 4px;
  user-select: none;
  flex-shrink: 0;
}

.mn-callout-emoji:hover {
  background: rgba(0, 0, 0, 0.06);
}

.mn-callout-body {
  flex: 1;
  min-width: 0;
}

.mn-callout-body > p:first-child { margin-top: 0; }
.mn-callout-body > p:last-child { margin-bottom: 0; }

/* Toggle block */
.mn-toggle {
  margin: 8px 0;
  padding: 6px 8px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.015));
}

.mn-toggle-head {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mn-toggle-btn {
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  width: 22px;
  height: 22px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  flex-shrink: 0;
  transition: transform 140ms ease, background 100ms ease;
}

.mn-toggle-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.07));
}

.mn-toggle-btn.open {
  transform: rotate(90deg);
}

.mn-toggle-title {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 15px;
  font-weight: 550;
  padding: 2px 4px;
  font-family: inherit;
}

.mn-toggle-body {
  padding: 4px 6px 4px 28px;
}

.mn-toggle-body.collapsed {
  display: none;
}

/* Columns block */
.mn-columns {
  display: flex;
  gap: 16px;
  margin: 12px 0;
  align-items: stretch;
}

.mn-column {
  flex: 1;
  min-width: 0;
  padding: 8px 10px;
  border-radius: 7px;
  border: 1px dashed var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
}

.mn-column:focus-within {
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 45%, transparent);
}

/* Inline page link */
.mn-page-link {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 0 5px;
  margin: 0 1px;
  border-radius: 5px;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 11%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  user-select: none;
  transition: background 100ms ease;
}

.mn-page-link:hover {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 20%, transparent);
}

/* Resizable image block */
.mn-image-block {
  margin: 12px 0;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}

.mn-image-frame {
  position: relative;
  max-width: 100%;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-image-frame img {
  display: block;
  width: 100%;
  height: auto;
}

.mn-image-controls {
  position: absolute;
  top: 8px;
  right: 8px;
  display: flex;
  gap: 3px;
  padding: 3px;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.72);
  opacity: 0;
  transition: opacity 120ms ease;
}

.mn-image-frame:hover .mn-image-controls,
.mn-image-block.selected .mn-image-controls {
  opacity: 1;
}

.mn-image-controls button {
  border: none;
  background: transparent;
  color: #f8fafc;
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 4px;
  cursor: pointer;
}

.mn-image-controls button.active,
.mn-image-controls button:hover {
  background: rgba(255, 255, 255, 0.22);
}

/* ---- 6-dot Block Handle ------------------------------------------------- */

.mn-block-handle {
  position: absolute;
  left: 4px;
  width: 28px;
  height: 26px;
  padding: 0 4px 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  cursor: grab;
  z-index: 15;
  -webkit-app-region: no-drag;
  app-region: no-drag;
  pointer-events: auto;
  transition: background 100ms ease, color 100ms ease;
}

.mn-block-handle:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.08));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-block-handle:active {
  cursor: grabbing;
}

/* ---- Floating Popovers & Menus ----------------------------------------- */

.mn-popover {
  position: fixed;
  z-index: 8000;
  min-width: 210px;
  max-height: 340px;
  overflow-y: auto;
  padding: 6px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
  color: var(--dsw-alias-label-primary, #1f2329);
  -webkit-app-region: no-drag;
  app-region: no-drag;
  pointer-events: auto;
}

.mn-popover.abs {
  position: absolute;
  z-index: 40;
}

.mn-menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  cursor: pointer;
  text-align: left;
}

.mn-menu-item:hover,
.mn-menu-item.active {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-menu-item.danger {
  color: #dc2626;
}

.mn-menu-icon {
  width: 22px;
  text-align: center;
  flex-shrink: 0;
  font-size: 13px;
}

.mn-menu-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}

.mn-menu-desc {
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-menu-sep {
  height: 1px;
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  margin: 4px 2px;
}

.mn-menu-label {
  padding: 4px 8px 2px;
  font-size: 11px;
  font-weight: 600;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-color-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px 8px;
}

.mn-swatch {
  width: 20px;
  height: 20px;
  border-radius: 5px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  cursor: pointer;
  padding: 0;
  font-size: 11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-emoji-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 2px;
  padding: 4px;
}

.mn-emoji-btn {
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 6px;
  background: transparent;
  font-size: 18px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.mn-emoji-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.07));
}

.mn-cover-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  padding: 6px;
  width: 280px;
}

.mn-cover-swatch {
  height: 34px;
  border-radius: 6px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  cursor: pointer;
}

/* ---- Selection Bubble Toolbar ------------------------------------------ */

.mn-bubble {
  position: fixed;
  z-index: 8200;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.18);
  -webkit-app-region: no-drag;
  app-region: no-drag;
  pointer-events: auto;
}

.mn-bubble-btn {
  height: 26px;
  min-width: 26px;
  padding: 0 6px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.mn-bubble-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.07));
}

.mn-bubble-btn.active {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-bubble-sep {
  width: 1px;
  height: 16px;
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  margin: 0 3px;
}

/* ---- Backlinks Footer --------------------------------------------------- */

.mn-backlinks {
  margin-top: 48px;
  padding-top: 14px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-backlinks-toggle {
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12.5px;
  font-weight: 600;
  padding: 4px 6px;
  border-radius: 6px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.mn-backlinks-toggle:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
}

.mn-backlinks-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 6px 0;
}

.mn-backlink-item {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  color: var(--dsw-alias-label-primary, #1f2329);
  border-radius: 7px;
  padding: 7px 10px;
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 7px;
  text-align: left;
}

.mn-backlink-item:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

/* ---- Modals & Quick Switcher ------------------------------------------- */

.mn-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9100;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 12vh;
  background: rgba(0, 0, 0, 0.38);
  backdrop-filter: blur(2px);
}

.mn-modal {
  width: min(560px, calc(100vw - 32px));
  max-height: 76vh;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 22px 56px rgba(0, 0, 0, 0.25);
  color: var(--dsw-alias-label-primary, #1f2329);
  overflow: hidden;
}

.mn-modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-modal-head h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.mn-modal-body {
  padding: 14px 16px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mn-modal-foot {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

/* ---- Data Portability Modal -------------------------------------------- */

.mn-port-backdrop,
.mn-port-backdrop * {
  box-sizing: border-box;
}

.mn-port-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(15, 23, 42, 0.42);
  backdrop-filter: blur(3px);
}

.mn-port-modal {
  width: min(640px, 100%);
  max-height: min(760px, calc(100vh - 48px));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 16px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.12));
  background: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base, #ffffff));
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.24);
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-port-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 22px 14px;
}

.mn-port-head h2 {
  margin: 2px 0 0;
  font-size: 19px;
  line-height: 1.3;
  font-weight: 650;
}

.mn-port-eyebrow {
  font-size: 10px;
  letter-spacing: 0.16em;
  font-weight: 700;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-port-icon {
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  font-size: 15px;
  line-height: 1;
}

.mn-port-icon:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-port-tabs {
  display: flex;
  gap: 4px;
  padding: 0 18px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
  overflow-x: auto;
}

.mn-port-tab {
  position: relative;
  flex: 0 0 auto;
  padding: 10px 12px 11px;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}

.mn-port-tab:hover:not(:disabled):not(.mn-port-tab-active) {
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-port-tab-active {
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 650;
}

.mn-port-tab-active::after {
  content: '';
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: -1px;
  height: 2px;
  border-radius: 2px 2px 0 0;
  background: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-port-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 18px 22px 20px;
  overflow-y: auto;
}

.mn-port-section {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.mn-port-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-port-input {
  width: 100%;
  min-height: 36px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-base, #ffffff));
  color: var(--dsw-alias-label-primary, #1f2329);
  font: inherit;
  font-size: 13px;
  outline: none;
}

.mn-port-input:focus {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 14%, transparent);
}

.mn-port-scopes {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mn-port-scope {
  padding: 7px 11px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
}

.mn-port-scope:hover:not(:disabled):not(.mn-port-scope-active) {
  background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-port-scope-active {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 10%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  font-weight: 600;
}

.mn-port-check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--dsw-alias-label-primary, #1f2329);
  cursor: pointer;
}

.mn-port-check input {
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-port-hint {
  font-size: 12px;
  line-height: 1.55;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-port-result {
  padding: 11px 12px;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
  background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.03));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.mn-port-result-success {
  background: rgba(22, 163, 74, 0.08);
  border-color: rgba(22, 163, 74, 0.28);
}

.mn-port-result-error {
  background: rgba(220, 38, 38, 0.07);
  border-color: rgba(220, 38, 38, 0.26);
}

.mn-port-result-title {
  display: flex;
  align-items: center;
  gap: 7px;
  font-weight: 650;
}

.mn-port-result-title span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  color: #ffffff;
  background: #16a34a;
  font-size: 11px;
  font-weight: 800;
}

.mn-port-result-error .mn-port-result-title span {
  background: #dc2626;
}

.mn-port-result-line {
  margin-top: 3px;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-port-foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 22px 16px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
}

.mn-port-secondary,
.mn-port-primary {
  min-height: 34px;
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.mn-port-secondary {
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-port-secondary:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
}

.mn-port-primary {
  min-width: 112px;
  border-color: transparent;
  background: var(--dsw-alias-state-business-primary, #4f46e5);
  color: #ffffff;
}

.mn-port-primary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 86%, #000000);
}

.mn-port-icon:disabled,
.mn-port-tab:disabled,
.mn-port-scope:disabled,
.mn-port-secondary:disabled,
.mn-port-primary:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}

@media (max-width: 560px) {
  .mn-port-backdrop {
    padding: 10px;
  }

  .mn-port-modal {
    max-height: calc(100vh - 20px);
    border-radius: 12px;
  }

  .mn-port-head,
  .mn-port-body {
    padding-left: 16px;
    padding-right: 16px;
  }

  .mn-port-foot {
    padding-left: 16px;
    padding-right: 16px;
  }
}

.mn-input, .mn-select {
  width: 100%;
  height: 34px;
  padding: 0 10px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13.5px;
  outline: none;
  font-family: inherit;
}

.mn-input:focus, .mn-select:focus {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-field-label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #646a73);
  margin-bottom: 5px;
}

.mn-switcher-input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 15px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  font-family: inherit;
}

.mn-switcher-list {
  flex: 1;
  min-height: 0;
  max-height: 380px;
  overflow-y: auto;
  padding: 6px;
}

.mn-switcher-item {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 10px;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  text-align: left;
  cursor: pointer;
}

.mn-switcher-item.active,
.mn-switcher-item:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-switcher-item-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 500;
}

.mn-switcher-space {
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  flex-shrink: 0;
}

.mn-switcher-snippet {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, #646a73);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-switcher-list mark {
  background: rgba(250, 204, 21, 0.42);
  color: inherit;
  border-radius: 2px;
  padding: 0 1px;
}

.mn-switcher-foot {
  padding: 8px 14px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 36px;
  text-align: center;
  gap: 10px;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-empty-state h2 {
  margin: 0;
  font-size: 18px;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-trash-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-trash-row-actions {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}

.mn-toast {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9500;
  padding: 8px 14px;
  border-radius: 8px;
  background: var(--dsw-alias-label-primary, #1f2329);
  color: var(--dsw-alias-bg-base, #ffffff);
  font-size: 12.5px;
  font-weight: 500;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.22);
}

/* ---- Drag Handle Drop Indicator ---------------------------------------- */
.mn-drop-indicator {
  position: absolute;
  left: 38px;
  right: 0;
  height: 2px;
  background: var(--dsw-alias-state-business-primary, #4f46e5);
  border-radius: 2px;
  pointer-events: none;
  z-index: 18;
}

/* ---- Route A: Floating Drawer, Space Switcher & Portal Menus ----------- */
.mn-drawer-backdrop {
  position: absolute;
  inset: 0;
  z-index: 40;
  background: rgba(15, 23, 42, 0.22);
  backdrop-filter: blur(1px);
  -webkit-app-region: no-drag;
}

.mn-sidebar.drawer {
  position: absolute;
  inset: 0 auto 0 0;
  z-index: 45;
  background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base, #ffffff));
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.2);
  border-right: 1px solid var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.12));
  -webkit-app-region: no-drag;
}

.mn-no-drag {
  -webkit-app-region: no-drag;
}

.mn-topbar-leading {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex-shrink: 0;
}

.mn-space-switcher-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  max-width: 220px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  -webkit-app-region: no-drag;
  transition: background 110ms ease, border-color 110ms ease;
}

.mn-space-switcher-btn:hover,
.mn-space-switcher-btn.open {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  border-color: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-space-switcher-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-space-switcher-caret {
  font-size: 11px;
  opacity: 0.65;
  flex-shrink: 0;
}

.mn-topbar-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-right: 4px;
  -webkit-app-region: no-drag;
}

.mn-topbar-new-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  -webkit-app-region: no-drag;
  transition: background 110ms ease, border-color 110ms ease;
}

.mn-topbar-new-btn:hover,
.mn-topbar-new-btn.active {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
}

.mn-topbar-new-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.mn-portal-menu {
  position: fixed;
  z-index: 1200;
  padding: 6px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base, #ffffff));
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: min(440px, calc(100vh - 24px));
  overflow-y: auto;
  -webkit-app-region: no-drag;
}

.mn-portal-menu .mn-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  text-align: left;
}

.mn-portal-menu .mn-menu-item.active {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 10%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  font-weight: 500;
}

.mn-menu-item-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-menu-check {
  margin-left: auto;
  font-size: 12px;
  font-weight: 700;
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  flex-shrink: 0;
}

.mn-menu-hint {
  margin-left: auto;
  font-size: 10.5px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  flex-shrink: 0;
}
`,e_={en:m,zh:h},t_=`dsh-my-notion.drawer-pinned`,n_=`dsh-my-notion.last-page-id`,r_=`dsh-my-notion.last-space-id`,i_=null,a_=null;function o_(){try{if(typeof localStorage<`u`)return localStorage.getItem(n_)||i_}catch{}return i_}function s_(e){i_=e;try{typeof localStorage<`u`&&(e?localStorage.setItem(n_,e):localStorage.removeItem(n_))}catch{}}function c_(){try{if(typeof localStorage<`u`)return localStorage.getItem(r_)||a_}catch{}return a_}function l_(e){a_=e;try{typeof localStorage<`u`&&(e?localStorage.setItem(r_,e):localStorage.removeItem(r_))}catch{}}function u_(){try{return typeof localStorage<`u`&&localStorage.getItem(t_)===`1`}catch{return!1}}function d_(e){try{typeof localStorage<`u`&&localStorage.setItem(t_,e?`1`:`0`)}catch{}}function f_(e){return e?e.trim().replace(/[\\/]+$/,``).toLowerCase():``}let p_=`dsh-my-notion-editor`;function m_(){if(typeof document>`u`)return;let e=document.querySelector(`style[data-plugin="${p_}"]`);if(e){e.textContent!==`
.mn-workspace {
  display: flex;
  flex: 1 1 auto;
  height: 100%;
  width: 100%;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
  position: relative;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  font-size: 14px;
}

.mn-workspace *, .mn-modal-backdrop * {
  box-sizing: border-box;
}

/* ---- Sidebar ------------------------------------------------------------ */

.mn-sidebar {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  flex-shrink: 0;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  user-select: none;
}

.mn-sidebar-resize {
  position: absolute;
  top: 0;
  right: -3px;
  bottom: 0;
  width: 6px;
  cursor: col-resize;
  z-index: 20;
}

.mn-sidebar-resize:hover,
.mn-sidebar-resize.dragging {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 45%, transparent);
}

.mn-sidebar-top {
  padding: 10px 10px 6px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.mn-search-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  height: 30px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.09));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12.5px;
  cursor: pointer;
  transition: border-color 120ms ease, color 120ms ease;
}

.mn-search-btn:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.18));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-search-btn kbd {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  flex-shrink: 0;
  font-size: 13px;
  transition: background 110ms ease, color 110ms ease;
}

.mn-icon-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-icon-btn.active {
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
}

.mn-icon-btn.fav-active {
  color: #f59e0b;
  background: transparent;
}

.mn-icon-btn.fav-active:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: #d97706;
}

.mn-icon-btn.sm {
  width: 22px;
  height: 22px;
  font-size: 12px;
}

.mn-sidebar-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 4px 6px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mn-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 8px 2px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-space-group {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.mn-space-row {
  display: flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 6px;
  border-radius: 6px;
  cursor: pointer;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 600;
  font-size: 13px;
  position: relative;
}

.mn-space-row:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
}

.mn-space-row.drop-into {
  outline: 2px solid var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 10%, transparent);
}

.mn-space-badge {
  font-size: 10px;
  font-weight: 500;
  padding: 1px 5px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  flex-shrink: 0;
}

.mn-row-actions {
  display: flex;
  align-items: center;
  gap: 1px;
  opacity: 0;
  transition: opacity 100ms ease;
  margin-left: auto;
}

.mn-space-row:hover .mn-row-actions,
.mn-tree-row:hover .mn-row-actions,
.mn-tree-row.selected .mn-row-actions {
  opacity: 1;
}

.mn-tree-row {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  padding-right: 6px;
  border-radius: 6px;
  cursor: pointer;
  color: var(--dsw-alias-label-secondary, #525866);
  font-size: 13px;
  position: relative;
  border-top: 2px solid transparent;
  border-bottom: 2px solid transparent;
}

.mn-tree-row:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-tree-row.selected {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 11%, transparent);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 500;
}

.mn-tree-row.drop-before {
  border-top-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-tree-row.drop-after {
  border-bottom-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-tree-row.drop-into {
  outline: 2px solid var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
}

.mn-tree-toggle {
  width: 18px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  cursor: pointer;
  border-radius: 4px;
  padding: 0;
  flex-shrink: 0;
  font-size: 10px;
}

.mn-tree-toggle:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.08));
}

.mn-tree-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-tree-empty {
  padding: 3px 8px 3px 28px;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-sidebar-footer {
  padding: 8px 10px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.mn-trash-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  flex: 1;
  height: 30px;
  padding: 0 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12.5px;
  cursor: pointer;
  text-align: left;
}

.mn-trash-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

/* ---- Main Pane & Top Bar ------------------------------------------------ */

.mn-main {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--dsw-alias-bg-base, #ffffff);
  position: relative;
}

.mn-topbar {
  height: 44px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 0 14px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  background: var(--dsw-alias-bg-base, #ffffff);
}

.mn-topbar-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.mn-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  overflow: hidden;
  font-size: 13px;
}

.mn-crumb-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 13px;
  padding: 3px 6px;
  border-radius: 5px;
  cursor: pointer;
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-crumb-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-crumb-btn.current {
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 500;
}

.mn-crumb-sep {
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 12px;
}

.mn-topbar-right {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.mn-save-status {
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  margin-right: 6px;
  white-space: nowrap;
}

.mn-save-status.error {
  color: #dc2626;
}

.mn-scroll-area {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  position: relative;
}

/* ---- Cover & Page Header ------------------------------------------------ */

.mn-cover {
  position: relative;
  width: 100%;
  height: 180px;
}

.mn-cover-actions {
  position: absolute;
  right: 20px;
  bottom: 12px;
  display: flex;
  gap: 6px;
  opacity: 0;
  transition: opacity 120ms ease;
}

.mn-cover:hover .mn-cover-actions,
.mn-cover-actions.open {
  opacity: 1;
}

.mn-cover-btn {
  appearance: none;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(15, 23, 42, 0.62);
  color: #ffffff;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 6px;
  cursor: pointer;
  backdrop-filter: blur(6px);
}

.mn-cover-btn:hover {
  background: rgba(15, 23, 42, 0.8);
}

.mn-page-container {
  max-width: 780px;
  margin: 0 auto;
  padding: 28px 64px 96px;
  position: relative;
  transition: max-width 150ms ease;
}

.mn-page-container.full-width {
  max-width: 100%;
  padding: 28px 72px 96px;
}

.mn-header-controls {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  min-height: 24px;
  opacity: 0;
  transition: opacity 120ms ease;
}

.mn-page-header:hover .mn-header-controls,
.mn-header-controls.visible {
  opacity: 1;
}

.mn-subtle-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 12px;
  padding: 3px 7px;
  border-radius: 5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.mn-subtle-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-page-icon-row {
  position: relative;
  margin-bottom: 8px;
}

.mn-page-icon-btn {
  border: none;
  background: transparent;
  font-size: 46px;
  line-height: 1.1;
  padding: 2px 6px;
  border-radius: 8px;
  cursor: pointer;
  margin-left: -6px;
}

.mn-page-icon-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
}

.mn-title-input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 36px;
  font-weight: 700;
  line-height: 1.25;
  padding: 2px 0;
  margin: 0 0 14px;
  font-family: inherit;
}

.mn-title-input::placeholder {
  color: var(--dsw-alias-label-tertiary, #a1a7b3);
}

/* ---- TipTap / ProseMirror Editor ---------------------------------------- */

.mn-editor-wrap {
  position: relative;
  min-height: 280px;
  padding-left: 38px;
  margin-left: -38px;
}

.mn-editor-wrap .ProseMirror {
  outline: none;
  font-size: 15px;
  line-height: 1.65;
  color: var(--dsw-alias-label-primary, #1f2329);
  word-break: break-word;
}

.mn-editor-wrap .ProseMirror > * {
  margin: 4px 0;
  border-radius: 5px;
  padding-inline: 2px;
}

.mn-editor-wrap .ProseMirror p.is-editor-empty:first-child::before,
.mn-editor-wrap .ProseMirror p.is-empty::before {
  content: attr(data-placeholder);
  float: left;
  color: var(--dsw-alias-label-tertiary, #a1a7b3);
  pointer-events: none;
  height: 0;
}

.mn-editor-wrap .ProseMirror h1 {
  font-size: 26px;
  font-weight: 700;
  margin: 22px 0 8px;
  line-height: 1.3;
}

.mn-editor-wrap .ProseMirror h2 {
  font-size: 21px;
  font-weight: 650;
  margin: 18px 0 6px;
  line-height: 1.35;
}

.mn-editor-wrap .ProseMirror h3 {
  font-size: 17px;
  font-weight: 600;
  margin: 14px 0 4px;
  line-height: 1.4;
}

.mn-editor-wrap .ProseMirror strong,
.mn-editor-wrap .ProseMirror b {
  font-weight: 700;
}

.mn-editor-wrap .ProseMirror em,
.mn-editor-wrap .ProseMirror i {
  font-style: italic;
}

.mn-editor-wrap .ProseMirror u {
  text-decoration: underline;
}

.mn-editor-wrap .ProseMirror s,
.mn-editor-wrap .ProseMirror del {
  text-decoration: line-through;
}

.mn-editor-wrap .ProseMirror a {
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.mn-editor-wrap .ProseMirror code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.88em;
  padding: 2px 5px;
  border-radius: 4px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-editor-wrap .ProseMirror pre {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.55;
  padding: 14px 16px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  overflow-x: auto;
  margin: 10px 0;
}

.mn-editor-wrap .ProseMirror pre code {
  background: transparent;
  padding: 0;
  font-size: inherit;
}

.mn-editor-wrap .ProseMirror blockquote {
  margin: 8px 0;
  padding: 4px 0 4px 14px;
  border-left: 3px solid var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.25));
  color: var(--dsw-alias-label-secondary, #4b5563);
}

.mn-editor-wrap .ProseMirror hr {
  border: none;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  margin: 18px 0;
}

.mn-editor-wrap .ProseMirror ul,
.mn-editor-wrap .ProseMirror ol {
  padding-left: 22px;
  margin: 4px 0;
}

.mn-editor-wrap .ProseMirror li {
  margin: 2px 0;
}

.mn-editor-wrap .ProseMirror li > p {
  margin: 2px 0;
}

.mn-editor-wrap .ProseMirror p {
  margin: 4px 0;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] {
  list-style: none !important;
  padding-left: 4px !important;
  margin: 6px 0 !important;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li,
.mn-editor-wrap .ProseMirror li[data-checked] {
  display: flex !important;
  flex-direction: row !important;
  align-items: flex-start !important;
  gap: 8px !important;
  margin: 4px 0 !important;
  padding: 0 !important;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li > label,
.mn-editor-wrap .ProseMirror li[data-checked] > label {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  flex: 0 0 auto !important;
  height: 24px !important;
  line-height: 24px !important;
  margin: 0 !important;
  padding: 0 !important;
  user-select: none;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li > label > span,
.mn-editor-wrap .ProseMirror li[data-checked] > label > span {
  display: none !important;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li > label input[type="checkbox"],
.mn-editor-wrap .ProseMirror li[data-checked] > label input[type="checkbox"] {
  margin: 0 !important;
  width: 15px;
  height: 15px;
  accent-color: var(--dsw-alias-state-business-primary, #4f46e5);
  cursor: pointer;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li > div,
.mn-editor-wrap .ProseMirror li[data-checked] > div {
  flex: 1 1 auto !important;
  min-width: 0 !important;
  margin: 0 !important;
  padding: 0 !important;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li > div p,
.mn-editor-wrap .ProseMirror li[data-checked] > div p {
  margin: 0 !important;
  padding: 0 !important;
  line-height: 24px !important;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] li[data-checked="true"] > div {
  text-decoration: line-through;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

/* Block background tint attribute */
.mn-editor-wrap .ProseMirror [data-bg-color="gray"] { background: rgba(148, 163, 184, 0.16); padding: 3px 6px; }
.mn-editor-wrap .ProseMirror [data-bg-color="blue"] { background: rgba(59, 130, 246, 0.14); padding: 3px 6px; }
.mn-editor-wrap .ProseMirror [data-bg-color="green"] { background: rgba(16, 185, 129, 0.14); padding: 3px 6px; }
.mn-editor-wrap .ProseMirror [data-bg-color="amber"] { background: rgba(245, 158, 11, 0.15); padding: 3px 6px; }
.mn-editor-wrap .ProseMirror [data-bg-color="red"] { background: rgba(239, 68, 68, 0.13); padding: 3px 6px; }
.mn-editor-wrap .ProseMirror [data-bg-color="purple"] { background: rgba(139, 92, 246, 0.14); padding: 3px 6px; }

/* Callout block */
.mn-callout {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  margin: 10px 0;
  border-radius: 8px;
  border: 1px solid rgba(59, 130, 246, 0.25);
  background: rgba(59, 130, 246, 0.08);
}
.mn-callout[data-color="gray"] { background: rgba(148, 163, 184, 0.12); border-color: rgba(148, 163, 184, 0.28); }
.mn-callout[data-color="green"] { background: rgba(16, 185, 129, 0.1); border-color: rgba(16, 185, 129, 0.28); }
.mn-callout[data-color="amber"] { background: rgba(245, 158, 11, 0.11); border-color: rgba(245, 158, 11, 0.3); }
.mn-callout[data-color="red"] { background: rgba(239, 68, 68, 0.09); border-color: rgba(239, 68, 68, 0.28); }
.mn-callout[data-color="purple"] { background: rgba(139, 92, 246, 0.1); border-color: rgba(139, 92, 246, 0.28); }

.mn-callout-emoji {
  border: none;
  background: transparent;
  font-size: 18px;
  line-height: 1.3;
  cursor: pointer;
  padding: 0 2px;
  border-radius: 4px;
  user-select: none;
  flex-shrink: 0;
}

.mn-callout-emoji:hover {
  background: rgba(0, 0, 0, 0.06);
}

.mn-callout-body {
  flex: 1;
  min-width: 0;
}

.mn-callout-body > p:first-child { margin-top: 0; }
.mn-callout-body > p:last-child { margin-bottom: 0; }

/* Toggle block */
.mn-toggle {
  margin: 8px 0;
  padding: 6px 8px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.015));
}

.mn-toggle-head {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mn-toggle-btn {
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  width: 22px;
  height: 22px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  flex-shrink: 0;
  transition: transform 140ms ease, background 100ms ease;
}

.mn-toggle-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.07));
}

.mn-toggle-btn.open {
  transform: rotate(90deg);
}

.mn-toggle-title {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 15px;
  font-weight: 550;
  padding: 2px 4px;
  font-family: inherit;
}

.mn-toggle-body {
  padding: 4px 6px 4px 28px;
}

.mn-toggle-body.collapsed {
  display: none;
}

/* Columns block */
.mn-columns {
  display: flex;
  gap: 16px;
  margin: 12px 0;
  align-items: stretch;
}

.mn-column {
  flex: 1;
  min-width: 0;
  padding: 8px 10px;
  border-radius: 7px;
  border: 1px dashed var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
}

.mn-column:focus-within {
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 45%, transparent);
}

/* Inline page link */
.mn-page-link {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 0 5px;
  margin: 0 1px;
  border-radius: 5px;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 11%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  user-select: none;
  transition: background 100ms ease;
}

.mn-page-link:hover {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 20%, transparent);
}

/* Resizable image block */
.mn-image-block {
  margin: 12px 0;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}

.mn-image-frame {
  position: relative;
  max-width: 100%;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-image-frame img {
  display: block;
  width: 100%;
  height: auto;
}

.mn-image-controls {
  position: absolute;
  top: 8px;
  right: 8px;
  display: flex;
  gap: 3px;
  padding: 3px;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.72);
  opacity: 0;
  transition: opacity 120ms ease;
}

.mn-image-frame:hover .mn-image-controls,
.mn-image-block.selected .mn-image-controls {
  opacity: 1;
}

.mn-image-controls button {
  border: none;
  background: transparent;
  color: #f8fafc;
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 4px;
  cursor: pointer;
}

.mn-image-controls button.active,
.mn-image-controls button:hover {
  background: rgba(255, 255, 255, 0.22);
}

/* ---- 6-dot Block Handle ------------------------------------------------- */

.mn-block-handle {
  position: absolute;
  left: 4px;
  width: 28px;
  height: 26px;
  padding: 0 4px 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  cursor: grab;
  z-index: 15;
  -webkit-app-region: no-drag;
  app-region: no-drag;
  pointer-events: auto;
  transition: background 100ms ease, color 100ms ease;
}

.mn-block-handle:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.08));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-block-handle:active {
  cursor: grabbing;
}

/* ---- Floating Popovers & Menus ----------------------------------------- */

.mn-popover {
  position: fixed;
  z-index: 8000;
  min-width: 210px;
  max-height: 340px;
  overflow-y: auto;
  padding: 6px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
  color: var(--dsw-alias-label-primary, #1f2329);
  -webkit-app-region: no-drag;
  app-region: no-drag;
  pointer-events: auto;
}

.mn-popover.abs {
  position: absolute;
  z-index: 40;
}

.mn-menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  cursor: pointer;
  text-align: left;
}

.mn-menu-item:hover,
.mn-menu-item.active {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-menu-item.danger {
  color: #dc2626;
}

.mn-menu-icon {
  width: 22px;
  text-align: center;
  flex-shrink: 0;
  font-size: 13px;
}

.mn-menu-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}

.mn-menu-desc {
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-menu-sep {
  height: 1px;
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  margin: 4px 2px;
}

.mn-menu-label {
  padding: 4px 8px 2px;
  font-size: 11px;
  font-weight: 600;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-color-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px 8px;
}

.mn-swatch {
  width: 20px;
  height: 20px;
  border-radius: 5px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  cursor: pointer;
  padding: 0;
  font-size: 11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-emoji-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 2px;
  padding: 4px;
}

.mn-emoji-btn {
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 6px;
  background: transparent;
  font-size: 18px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.mn-emoji-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.07));
}

.mn-cover-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  padding: 6px;
  width: 280px;
}

.mn-cover-swatch {
  height: 34px;
  border-radius: 6px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  cursor: pointer;
}

/* ---- Selection Bubble Toolbar ------------------------------------------ */

.mn-bubble {
  position: fixed;
  z-index: 8200;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.18);
  -webkit-app-region: no-drag;
  app-region: no-drag;
  pointer-events: auto;
}

.mn-bubble-btn {
  height: 26px;
  min-width: 26px;
  padding: 0 6px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.mn-bubble-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.07));
}

.mn-bubble-btn.active {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-bubble-sep {
  width: 1px;
  height: 16px;
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  margin: 0 3px;
}

/* ---- Backlinks Footer --------------------------------------------------- */

.mn-backlinks {
  margin-top: 48px;
  padding-top: 14px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-backlinks-toggle {
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12.5px;
  font-weight: 600;
  padding: 4px 6px;
  border-radius: 6px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.mn-backlinks-toggle:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
}

.mn-backlinks-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 6px 0;
}

.mn-backlink-item {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  color: var(--dsw-alias-label-primary, #1f2329);
  border-radius: 7px;
  padding: 7px 10px;
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 7px;
  text-align: left;
}

.mn-backlink-item:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

/* ---- Modals & Quick Switcher ------------------------------------------- */

.mn-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9100;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 12vh;
  background: rgba(0, 0, 0, 0.38);
  backdrop-filter: blur(2px);
}

.mn-modal {
  width: min(560px, calc(100vw - 32px));
  max-height: 76vh;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 22px 56px rgba(0, 0, 0, 0.25);
  color: var(--dsw-alias-label-primary, #1f2329);
  overflow: hidden;
}

.mn-modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-modal-head h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.mn-modal-body {
  padding: 14px 16px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mn-modal-foot {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

/* ---- Data Portability Modal -------------------------------------------- */

.mn-port-backdrop,
.mn-port-backdrop * {
  box-sizing: border-box;
}

.mn-port-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(15, 23, 42, 0.42);
  backdrop-filter: blur(3px);
}

.mn-port-modal {
  width: min(640px, 100%);
  max-height: min(760px, calc(100vh - 48px));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 16px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.12));
  background: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base, #ffffff));
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.24);
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-port-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 22px 14px;
}

.mn-port-head h2 {
  margin: 2px 0 0;
  font-size: 19px;
  line-height: 1.3;
  font-weight: 650;
}

.mn-port-eyebrow {
  font-size: 10px;
  letter-spacing: 0.16em;
  font-weight: 700;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-port-icon {
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  font-size: 15px;
  line-height: 1;
}

.mn-port-icon:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-port-tabs {
  display: flex;
  gap: 4px;
  padding: 0 18px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
  overflow-x: auto;
}

.mn-port-tab {
  position: relative;
  flex: 0 0 auto;
  padding: 10px 12px 11px;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}

.mn-port-tab:hover:not(:disabled):not(.mn-port-tab-active) {
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-port-tab-active {
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 650;
}

.mn-port-tab-active::after {
  content: '';
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: -1px;
  height: 2px;
  border-radius: 2px 2px 0 0;
  background: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-port-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 18px 22px 20px;
  overflow-y: auto;
}

.mn-port-section {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.mn-port-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-port-input {
  width: 100%;
  min-height: 36px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-base, #ffffff));
  color: var(--dsw-alias-label-primary, #1f2329);
  font: inherit;
  font-size: 13px;
  outline: none;
}

.mn-port-input:focus {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 14%, transparent);
}

.mn-port-scopes {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mn-port-scope {
  padding: 7px 11px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
}

.mn-port-scope:hover:not(:disabled):not(.mn-port-scope-active) {
  background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-port-scope-active {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 10%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  font-weight: 600;
}

.mn-port-check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--dsw-alias-label-primary, #1f2329);
  cursor: pointer;
}

.mn-port-check input {
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-port-hint {
  font-size: 12px;
  line-height: 1.55;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-port-result {
  padding: 11px 12px;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
  background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.03));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.mn-port-result-success {
  background: rgba(22, 163, 74, 0.08);
  border-color: rgba(22, 163, 74, 0.28);
}

.mn-port-result-error {
  background: rgba(220, 38, 38, 0.07);
  border-color: rgba(220, 38, 38, 0.26);
}

.mn-port-result-title {
  display: flex;
  align-items: center;
  gap: 7px;
  font-weight: 650;
}

.mn-port-result-title span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  color: #ffffff;
  background: #16a34a;
  font-size: 11px;
  font-weight: 800;
}

.mn-port-result-error .mn-port-result-title span {
  background: #dc2626;
}

.mn-port-result-line {
  margin-top: 3px;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-port-foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 22px 16px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
}

.mn-port-secondary,
.mn-port-primary {
  min-height: 34px;
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.mn-port-secondary {
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-port-secondary:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
}

.mn-port-primary {
  min-width: 112px;
  border-color: transparent;
  background: var(--dsw-alias-state-business-primary, #4f46e5);
  color: #ffffff;
}

.mn-port-primary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 86%, #000000);
}

.mn-port-icon:disabled,
.mn-port-tab:disabled,
.mn-port-scope:disabled,
.mn-port-secondary:disabled,
.mn-port-primary:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}

@media (max-width: 560px) {
  .mn-port-backdrop {
    padding: 10px;
  }

  .mn-port-modal {
    max-height: calc(100vh - 20px);
    border-radius: 12px;
  }

  .mn-port-head,
  .mn-port-body {
    padding-left: 16px;
    padding-right: 16px;
  }

  .mn-port-foot {
    padding-left: 16px;
    padding-right: 16px;
  }
}

.mn-input, .mn-select {
  width: 100%;
  height: 34px;
  padding: 0 10px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13.5px;
  outline: none;
  font-family: inherit;
}

.mn-input:focus, .mn-select:focus {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-field-label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #646a73);
  margin-bottom: 5px;
}

.mn-switcher-input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 15px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  font-family: inherit;
}

.mn-switcher-list {
  flex: 1;
  min-height: 0;
  max-height: 380px;
  overflow-y: auto;
  padding: 6px;
}

.mn-switcher-item {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 10px;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  text-align: left;
  cursor: pointer;
}

.mn-switcher-item.active,
.mn-switcher-item:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-switcher-item-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 500;
}

.mn-switcher-space {
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  flex-shrink: 0;
}

.mn-switcher-snippet {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, #646a73);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-switcher-list mark {
  background: rgba(250, 204, 21, 0.42);
  color: inherit;
  border-radius: 2px;
  padding: 0 1px;
}

.mn-switcher-foot {
  padding: 8px 14px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 36px;
  text-align: center;
  gap: 10px;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-empty-state h2 {
  margin: 0;
  font-size: 18px;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-trash-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-trash-row-actions {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}

.mn-toast {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9500;
  padding: 8px 14px;
  border-radius: 8px;
  background: var(--dsw-alias-label-primary, #1f2329);
  color: var(--dsw-alias-bg-base, #ffffff);
  font-size: 12.5px;
  font-weight: 500;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.22);
}

/* ---- Drag Handle Drop Indicator ---------------------------------------- */
.mn-drop-indicator {
  position: absolute;
  left: 38px;
  right: 0;
  height: 2px;
  background: var(--dsw-alias-state-business-primary, #4f46e5);
  border-radius: 2px;
  pointer-events: none;
  z-index: 18;
}

/* ---- Route A: Floating Drawer, Space Switcher & Portal Menus ----------- */
.mn-drawer-backdrop {
  position: absolute;
  inset: 0;
  z-index: 40;
  background: rgba(15, 23, 42, 0.22);
  backdrop-filter: blur(1px);
  -webkit-app-region: no-drag;
}

.mn-sidebar.drawer {
  position: absolute;
  inset: 0 auto 0 0;
  z-index: 45;
  background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base, #ffffff));
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.2);
  border-right: 1px solid var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.12));
  -webkit-app-region: no-drag;
}

.mn-no-drag {
  -webkit-app-region: no-drag;
}

.mn-topbar-leading {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex-shrink: 0;
}

.mn-space-switcher-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  max-width: 220px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  -webkit-app-region: no-drag;
  transition: background 110ms ease, border-color 110ms ease;
}

.mn-space-switcher-btn:hover,
.mn-space-switcher-btn.open {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  border-color: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-space-switcher-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-space-switcher-caret {
  font-size: 11px;
  opacity: 0.65;
  flex-shrink: 0;
}

.mn-topbar-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-right: 4px;
  -webkit-app-region: no-drag;
}

.mn-topbar-new-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  -webkit-app-region: no-drag;
  transition: background 110ms ease, border-color 110ms ease;
}

.mn-topbar-new-btn:hover,
.mn-topbar-new-btn.active {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
}

.mn-topbar-new-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.mn-portal-menu {
  position: fixed;
  z-index: 1200;
  padding: 6px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base, #ffffff));
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: min(440px, calc(100vh - 24px));
  overflow-y: auto;
  -webkit-app-region: no-drag;
}

.mn-portal-menu .mn-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  text-align: left;
}

.mn-portal-menu .mn-menu-item.active {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 10%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  font-weight: 500;
}

.mn-menu-item-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-menu-check {
  margin-left: auto;
  font-size: 12px;
  font-weight: 700;
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  flex-shrink: 0;
}

.mn-menu-hint {
  margin-left: auto;
  font-size: 10.5px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  flex-shrink: 0;
}
`&&(e.textContent=$g);return}let t=document.createElement(`style`);t.dataset.plugin=p_,t.textContent=$g,document.head.appendChild(t)}function h_(e){let{t,drawerPinned:n,drawerOpen:r,onToggleDrawer:i,spaces:a,activeSpace:o,unboundWorkspaces:s,showCrumbSep:c=!1,onSelectSpace:l,onBindWorkspace:u,onCreateSpace:m,onOpenTrash:h,onOpenPortability:g}=e,[_,v]=(0,d.useState)(!1),[y,b]=(0,d.useState)({top:44,left:14}),x=(0,d.useRef)(null),S=(0,d.useRef)(null);return(0,d.useEffect)(()=>{if(!_)return;let e=e=>{let t=e.target;x.current?.contains(t)||S.current?.contains(t)||v(!1)},t=e=>{e.key===`Escape`&&(e.stopPropagation(),v(!1))};return document.addEventListener(`mousedown`,e,!0),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`mousedown`,e,!0),document.removeEventListener(`keydown`,t,!0)}},[_]),(0,p.jsxs)(`div`,{className:`mn-topbar-leading`,children:[(0,p.jsxs)(`button`,{ref:x,type:`button`,className:`mn-space-switcher-btn mn-no-drag${_?` open`:``}`,title:t(`spaceSwitcher.title`),"aria-haspopup":`menu`,"aria-expanded":_,onClick:()=>{v(e=>{if(!e&&x.current){let e=x.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-280)),n=Math.min(e.bottom+6,window.innerHeight-160);b({top:n,left:t})}return!e})},children:[(0,p.jsx)(`span`,{"aria-hidden":`true`,children:o?.icon||`🏠`}),(0,p.jsx)(`span`,{className:`mn-space-switcher-name`,children:o?.name||t(`panel.title`)}),(0,p.jsx)(`span`,{className:`mn-space-switcher-caret`,"aria-hidden":`true`,children:`▾`})]}),c&&(0,p.jsx)(`span`,{className:`mn-crumb-sep`,children:`/`}),_&&typeof document<`u`&&(0,f.createPortal)((0,p.jsxs)(`div`,{ref:S,className:`mn-portal-menu`,role:`menu`,style:{top:y.top,left:y.left,minWidth:256,maxWidth:320},children:[(0,p.jsx)(`div`,{className:`mn-menu-label`,children:t(`spaceSwitcher.title`)}),a.map(e=>{let n=o?.id===e.id;return(0,p.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item${n?` active`:``}`,onClick:()=>{v(!1),l(e)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:e.icon}),(0,p.jsx)(`span`,{className:`mn-menu-item-label`,children:e.name}),e.boundWorkspacePath&&(0,p.jsx)(`span`,{className:`mn-space-badge`,title:e.boundWorkspacePath,children:t(`sidebar.workspaceBound`)}),n&&(0,p.jsx)(`span`,{className:`mn-menu-check`,"aria-hidden":`true`,children:`✓`})]},e.id)}),s.length>0&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`div`,{className:`mn-menu-sep`}),(0,p.jsx)(`div`,{className:`mn-menu-label`,children:t(`spaceSwitcher.unboundWorkspaces`)}),s.map(e=>(0,p.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,title:e.path,onClick:()=>{v(!1),u(e)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`📁`}),(0,p.jsx)(`span`,{className:`mn-menu-item-label`,children:e.name}),(0,p.jsx)(`span`,{className:`mn-menu-hint`,children:t(`spaceSwitcher.bindAndOpen`)})]},e.path))]}),(0,p.jsx)(`div`,{className:`mn-menu-sep`}),!n&&(0,p.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{v(!1),i()},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`☰`}),(0,p.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`spaceSwitcher.manageTree`)})]}),(0,p.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{v(!1),m()},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`+`}),(0,p.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`sidebar.newSpace`)})]}),(0,p.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{v(!1),h()},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`🗑️`}),(0,p.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`sidebar.trash`)})]}),(0,p.jsx)(`div`,{className:`mn-menu-sep`}),(0,p.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{v(!1),g()},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`💾`}),(0,p.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`port.menuEntry`)})]})]}),document.body)]})}function g_(e){let{t,disabled:n=!1,onOpenSearch:r,onCreatePage:i,onCreateDatabase:a,onOpenPortability:o}=e,[s,c]=(0,d.useState)(!1),[l,u]=(0,d.useState)({top:44,left:0}),m=(0,d.useRef)(null),h=(0,d.useRef)(null);return(0,d.useEffect)(()=>{if(!s)return;let e=e=>{let t=e.target;m.current?.contains(t)||h.current?.contains(t)||c(!1)},t=e=>{e.key===`Escape`&&(e.stopPropagation(),c(!1))};return document.addEventListener(`mousedown`,e,!0),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`mousedown`,e,!0),document.removeEventListener(`keydown`,t,!0)}},[s]),(0,p.jsxs)(`div`,{className:`mn-topbar-actions`,children:[(0,p.jsxs)(`button`,{ref:m,type:`button`,className:`mn-topbar-new-btn mn-no-drag${s?` active`:``}`,title:t(`topbar.newDoc`),"aria-label":t(`topbar.newDoc`),"aria-haspopup":`menu`,"aria-expanded":s,disabled:n,onClick:()=>{n||c(e=>{if(!e&&m.current){let e=m.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.right-204,window.innerWidth-204-8)),n=Math.min(e.bottom+6,window.innerHeight-160);u({top:n,left:t})}return!e})},children:[(0,p.jsx)(`svg`,{width:`13`,height:`13`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,"aria-hidden":`true`,children:(0,p.jsx)(`path`,{d:`M8 3.2v9.6M3.2 8h9.6`})}),(0,p.jsx)(`span`,{children:t(`topbar.newBtn`)})]}),(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn mn-no-drag`,title:`${t(`sidebar.search`)} (Ctrl+Shift+K)`,"aria-label":t(`sidebar.search`),onClick:r,children:(0,p.jsxs)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.55`,strokeLinecap:`round`,"aria-hidden":`true`,children:[(0,p.jsx)(`circle`,{cx:`7`,cy:`7`,r:`4.5`}),(0,p.jsx)(`path`,{d:`M10.5 10.5L13.5 13.5`})]})}),s&&typeof document<`u`&&(0,f.createPortal)((0,p.jsxs)(`div`,{ref:h,className:`mn-portal-menu`,role:`menu`,style:{top:l.top,left:l.left,width:204},children:[(0,p.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{c(!1),i()},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`📄`}),(0,p.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`topbar.newPage`)})]}),(0,p.jsx)(`div`,{className:`mn-menu-sep`}),(0,p.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{c(!1),a(`blank`)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`⊞`}),(0,p.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`topbar.newBlankDb`)})]}),(0,p.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{c(!1),a(`tasks`)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`◫`}),(0,p.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`topbar.newTasksDb`)})]}),(0,p.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{c(!1),a(`notes`)},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`▦`}),(0,p.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`topbar.newNotesDb`)})]}),(0,p.jsx)(`div`,{className:`mn-menu-sep`}),(0,p.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{c(!1),o()},children:[(0,p.jsx)(`span`,{className:`mn-menu-icon`,children:`💾`}),(0,p.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`port.menuEntry`)})]})]}),document.body)]})}return n.QuickSwitcher=function(e){return m_(),(0,p.jsx)(Jg,{...e})},n.Workspace=function(e){let{t,switcher:n,pendingPageId:r,onClearPendingPage:i,pendingWorkspaceIntent:a,onClearPendingWorkspaceIntent:o,onTreeSync:s,subscribeExternalTrash:c}=e;m_(),te();let[l,u]=(0,d.useState)(!0),[f,m]=(0,d.useState)(null),[h,g]=(0,d.useState)([]),[_,y]=(0,d.useState)([]),[b,x]=(0,d.useState)([]),[S,C]=(0,d.useState)([]),[ee,w]=(0,d.useState)([]),[T,E]=(0,d.useState)(0),[O,k]=(0,d.useState)(null),[A,j]=(0,d.useState)(null),[M,N]=(0,d.useState)(null),[P,re]=(0,d.useState)(null),[ie,F]=(0,d.useState)(null),[ae,oe]=(0,d.useState)(null),[se,ce]=(0,d.useState)(null),[le,ue]=(0,d.useState)({}),[de,fe]=(0,d.useState)(258),[pe,I]=(0,d.useState)(()=>u_()),[me,L]=(0,d.useState)(!1),[R,he]=(0,d.useState)(null),[ge,_e]=(0,d.useState)(!1),[ve,ye]=(0,d.useState)(!1),[be,xe]=(0,d.useState)([]),[Se,Ce]=(0,d.useState)(!1),[z,we]=(0,d.useState)(null),Te=(0,d.useRef)(!1),B=(0,d.useCallback)(e=>{we(e),window.setTimeout(()=>{we(t=>t===e?null:t)},2200)},[]),Ee=(0,d.useCallback)(()=>{I(e=>{let t=!e;return d_(t),t&&L(!1),t})},[]),De=(0,d.useCallback)(async()=>{try{let e=await D.list();w(e)}catch{}},[]),V=(0,d.useCallback)(async e=>{j(e);try{let t=await v.getPage(e);y(e=>e.some(e=>e.id===t.page.id)?e.map(e=>e.id===t.page.id?{...e,...t.page}:e):[...e,{...t.page}]),N(t),k(t.page.spaceId)}catch(e){B(e instanceof Error?e.message:t(`common.error`))}},[B,t]),Oe=(0,d.useCallback)((e,t)=>{let n=null;for(let r of e)r.spaceId!==t||r.isTrashed||(!n||r.updatedAt>n.updatedAt)&&(n=r);return n},[]),ke=(0,d.useCallback)(e=>{g(t=>t.some(t=>t.id===e.id)?t.map(t=>t.id===e.id?e:t):[...t,e]),e.boundWorkspacePath&&C(t=>t.some(t=>t.spaceId===e.id)?t:[...t,{spaceId:e.id,workspacePath:e.boundWorkspacePath}])},[]),Ae=(0,d.useCallback)(async e=>{try{let t=await v.getPage(e);if(F(t),t.databaseId){let n=t.databaseId;re(t=>t&&t.pageId===e?{pageId:e,databaseId:n}:t),ce({pageId:t.page.id,databaseId:n,spaceId:t.page.spaceId,title:t.page.title,icon:t.page.icon,cover:t.page.cover,firstImageUrl:null,sortOrder:t.page.sortOrder,createdAt:t.page.createdAt,updatedAt:t.page.updatedAt,properties:t.rowProperties??{}});try{let e=await D.get({databaseId:n,limit:1});oe(e.database),ue(e.relationTargets??{})}catch{oe(null),ue({})}}else oe(null),ce({pageId:t.page.id,databaseId:``,spaceId:t.page.spaceId,title:t.page.title,icon:t.page.icon,cover:t.page.cover,firstImageUrl:null,sortOrder:t.page.sortOrder,createdAt:t.page.createdAt,updatedAt:t.page.updatedAt,properties:{}}),ue({})}catch(e){B(e instanceof Error?e.message:t(`common.error`)),re(null)}},[B,t]),je=(0,d.useCallback)((e,t)=>{t===`full`?(re(null),F(null),oe(null),ce(null),ue({}),V(e)):(re({pageId:e}),F(null),oe(null),ce(null),ue({}),Ae(e))},[V,Ae]),Me=(0,d.useCallback)(()=>{re(null),F(null),oe(null),ce(null),ue({})},[]),Ne=(0,d.useCallback)(async(e,n,r)=>{let i=se;se&&se.pageId===e&&ce({...se,title:n.type===`title`?String(r??``):se.title,properties:{...se.properties,[n.id]:r},updatedAt:Date.now()});try{let t=await D.updateRowProps({pageId:e,properties:{[n.id]:r}});ce(n=>n&&n.pageId===e?{...n,...t}:n),n.type===`title`&&F(n=>n&&n.page.id===e?{...n,page:{...n.page,title:t.title}}:n),E(e=>e+1)}catch(e){i&&ce(i),B(e instanceof Error?e.message:t(`common.error`))}},[se,B,t]),Pe=(0,d.useCallback)(async(e,n,r)=>{if(!ae||!ae.properties.find(t=>t.id===e))return null;let i={id:ne(`opt`),label:n,color:r},a=ae.properties.map(t=>{if(t.id!==e)return t;let n={...t,options:[...t.options??[],i]};return t.type===`status`&&t.statusGroups&&t.statusGroups.length>0&&(n.statusGroups=t.statusGroups.map((e,t)=>t===0?{...e,optionIds:[...e.optionIds,i.id]}:e)),n}),o=ae;oe({...ae,properties:a});try{let e=await D.update({databaseId:ae.id,properties:a});return oe(e),E(e=>e+1),i}catch(e){return oe(o),B(e instanceof Error?e.message:t(`common.error`)),null}},[ae,B,t]),Fe=(0,d.useCallback)(async e=>{u(!0),m(null);try{let[t,n]=await Promise.all([v.bootstrap(),D.list().catch(()=>[])]);g(t.spaces),y(t.pages),x(t.workspaces),C(t.activeWorkspaceHints),w(n);let r=o_(),i=c_(),a=e&&t.pages.some(t=>t.id===e)?e:r&&t.pages.some(e=>e.id===r)?r:(i?Oe(t.pages,i)?.id:null)??t.pages[0]?.id??null;a?await V(a):(k(i&&t.spaces.some(e=>e.id===i)?i:t.spaces[0]?.id??null),j(null),N(null))}catch(e){m(e instanceof Error?e.message:String(e))}finally{u(!1)}},[V,Oe]);(0,d.useEffect)(()=>{Fe(r),r&&i&&i()},[]),(0,d.useEffect)(()=>{if(pe||!me)return;let e=e=>{e.key!==`Escape`||n.isOpen()||R||ge||P||L(!1)};return window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`keydown`,e)}},[pe,me,n,R,ge,P]),(0,d.useEffect)(()=>{l||(s_(A),l_(O))},[l,A,O]),(0,d.useEffect)(()=>{!l&&s&&s({spaces:h,pages:_,selectedPageId:A,activeSpaceId:O})},[l,h,_,A,O,s]),(0,d.useEffect)(()=>n.onSelectPage(e=>{L(!1),V(e)}),[n,V]),(0,d.useEffect)(()=>{r&&!l&&(L(!1),V(r),i?.())},[r,l,V,i]);let Ie=(0,d.useCallback)(async()=>{Ce(!0);try{xe(await v.listTrash())}finally{Ce(!1)}},[]);(0,d.useEffect)(()=>{if(c)return c(e=>{let t=new Set(e);y(e=>{let n=e.filter(e=>!t.has(e.id));if(A&&t.has(A)){let e=(O?Oe(n,O):null)??n[0]??null;e?V(e.id):(j(null),N(null))}return n}),P&&t.has(P.pageId)&&Me(),De(),ge&&Ie()})},[c,A,O,Oe,V,P,Me,De,ge,Ie]);let Re=(0,d.useCallback)(()=>{L(!1),_e(!0),Ie()},[Ie]),ze=(0,d.useCallback)(async(e,n)=>{try{let t=await v.createPage({spaceId:e,parentId:n,title:``});y(e=>[...e,t.page]),k(e),j(t.page.id),N(t),pe||L(!1)}catch(e){B(e instanceof Error?e.message:t(`common.error`))}},[pe,B,t]),Ve=(0,d.useCallback)(async(e,n,r)=>{let i={blank:t(`db.template.blankTitle`),tasks:t(`db.template.tasksTitle`),notes:t(`db.template.notesTitle`)};try{let t=await D.create({spaceId:e,parentId:n,title:i[r],template:r,isInline:!1});y(e=>[...e,t.page]),k(e),De(),pe||L(!1),await V(t.page.id)}catch(e){B(e instanceof Error?e.message:t(`common.error`))}},[pe,V,De,B,t]);(0,d.useEffect)(()=>{if(!a||l||Te.current)return;Te.current=!0;let e=a;o?.(),(async()=>{try{let t=await v.ensureWorkspaceSpace({workspacePath:e.workspacePath,workspaceName:e.workspaceName??void 0});if(ke(t.space),k(t.space.id),pe||L(!1),e.action===`create-page`)await ze(t.space.id,null);else{let e=Oe(_,t.space.id);e?await V(e.id):(j(null),N(null))}}catch(e){B(e instanceof Error?e.message:t(`common.error`))}finally{Te.current=!1}})()},[a,l,o,ke,pe,ze,Oe,_,V,B,t]);let He=(0,d.useCallback)(e=>{k(e.id);let t=Oe(_,e.id);t?V(t.id):(j(null),N(null))},[Oe,V,_]),Ue=(0,d.useCallback)(async e=>{try{let t=await v.ensureWorkspaceSpace({workspacePath:e.path,workspaceName:e.name});ke(t.space),k(t.space.id);let n=Oe(_,t.space.id);n?await V(n.id):(j(null),N(null))}catch(e){B(e instanceof Error?e.message:t(`common.error`))}},[Oe,ke,V,_,B,t]),We=async e=>{try{let n=await v.getPage(e.id),r=await v.createPage({spaceId:e.spaceId,parentId:e.parentId,title:`${e.title||t(`page.untitled`)} (copy)`,icon:e.icon,cover:e.cover,contentJson:n.page.contentJson});y(e=>[...e,r.page]),k(e.spaceId),j(r.page.id),N(r)}catch(e){B(e instanceof Error?e.message:t(`common.error`))}},Ge=async(e,n,r,i)=>{try{await v.movePage({id:e,targetSpaceId:n,targetParentId:r,sortOrder:i});let t=await v.bootstrap();if(y(t.pages),A===e){let t=await v.getPage(e);N(t),k(t.page.spaceId)}}catch(e){B(e instanceof Error?e.message:t(`common.error`))}},H=async e=>{let n=!e.isFavorite;try{let t=await v.savePage({id:e.id,isFavorite:n});y(n=>n.map(n=>n.id===e.id?t.page:n)),M?.page.id===e.id&&N({...M,page:t.page,backlinks:t.backlinks})}catch(e){B(e instanceof Error?e.message:t(`common.error`))}},Ke=async e=>{try{let t=await v.trashPage(e.id),n=new Set(t.trashedIds),r=_.filter(e=>!n.has(e.id));if(y(r),P&&n.has(P.pageId)&&Me(),A&&n.has(A)){let t=Oe(r,e.spaceId)??r[0]??null;t?await V(t.id):(j(null),N(null))}De(),ge&&Ie()}catch(e){B(e instanceof Error?e.message:t(`common.error`))}},qe=e=>{let n=`[[${e.title||t(`page.untitled`)}]]`;navigator.clipboard?.writeText(n).then(()=>B(t(`page.copiedLink`)),()=>B(t(`common.error`)))},Je=(0,d.useCallback)((e,t)=>{y(t=>t.some(t=>t.id===e.id)?t.map(t=>t.id===e.id?{...t,...e}:t):[...t,{...e}]),N(n=>!n||n.page.id!==e.id?n:{...n,page:e,backlinks:t}),F(n=>!n||n.page.id!==e.id?n:{...n,page:e,backlinks:t}),e.databaseId&&(ce(t=>t&&t.pageId===e.id?{...t,title:e.title,icon:e.icon,cover:e.cover}:t),E(e=>e+1))},[]),U=async e=>{let n=R;if(he(null),n)try{if(n.mode===`create`){let t=await v.createSpace(e);g(e=>[...e,t]),k(t.id)}else if(n.space){let t=await v.updateSpace({id:n.space.id,...e});g(e=>e.map(e=>e.id===t.id?t:e))}let t=await v.bootstrap();C(t.activeWorkspaceHints)}catch(e){B(e instanceof Error?e.message:t(`common.error`))}},Ye=(0,d.useCallback)(async e=>{let t=await v.importMarkdown(e);if(t.ok)try{let[e,t]=await Promise.all([v.bootstrap(),D.list().catch(()=>[])]);g(e.spaces),y(e.pages),x(e.workspaces),C(e.activeWorkspaceHints),w(t)}catch{}return t},[]),W=async e=>{try{await v.deleteSpace(e.id);let t=h.filter(t=>t.id!==e.id),n=_.filter(t=>t.spaceId!==e.id);g(t),y(n),De(),M?.page.spaceId===e.id?n[0]?await V(n[0].id):(k(t[0]?.id??null),j(null),N(null)):O===e.id&&k(t[0]?.id??null)}catch(e){B(e instanceof Error?e.message:t(`common.error`))}},Xe=(0,d.useMemo)(()=>h.find(e=>e.id===O)??h[0]??null,[h,O]),Ze=(0,d.useMemo)(()=>{let e=new Set(h.map(e=>f_(e.boundWorkspacePath)).filter(Boolean));return b.filter(t=>t.path&&!e.has(f_(t.path)))},[h,b]),Qe=Xe?.id??h[0]?.id??null,$e=e=>(0,p.jsx)(h_,{t,drawerPinned:pe,drawerOpen:me,onToggleDrawer:()=>L(e=>!e),spaces:h,activeSpace:Xe,unboundWorkspaces:Ze,showCrumbSep:e,onSelectSpace:He,onBindWorkspace:e=>void Ue(e),onCreateSpace:()=>he({mode:`create`}),onOpenTrash:Re,onOpenPortability:()=>ye(!0)}),et=(0,p.jsx)(g_,{t,disabled:!Qe,onOpenSearch:()=>n.open(),onCreatePage:()=>{Qe&&ze(Qe,null)},onCreateDatabase:e=>{Qe&&Ve(Qe,null,e)},onOpenPortability:()=>ye(!0)}),tt={t,width:de,onWidthChange:fe,pinned:pe,onTogglePin:Ee,onCollapse:()=>{pe&&(d_(!1),I(!1)),L(!1)},spaces:h,pages:_,activeWorkspaceHints:S,selectedPageId:A,onSelectPage:e=>{pe||L(!1),V(e)},onOpenSearch:()=>{pe||L(!1),n.open()},onOpenTrash:Re,onCreateSpace:()=>he({mode:`create`}),onEditSpace:e=>he({mode:`edit`,space:e}),onDeleteSpace:e=>void W(e),onCreatePage:(e,t)=>void ze(e,t),onCreateDatabase:(e,t,n)=>void Ve(e,t,n),onMovePage:(e,t,n,r)=>void Ge(e,t,n,r),onToggleFavorite:e=>void H(e),onCopyLink:qe,onDuplicatePage:e=>void We(e),onTrashPage:e=>void Ke(e)};return l?(0,p.jsx)(`div`,{className:`mn-workspace`,style:{alignItems:`center`,justifyContent:`center`},children:(0,p.jsx)(`span`,{style:{color:`var(--dsw-alias-label-secondary, #646a73)`},children:t(`common.loading`)})}):f?(0,p.jsx)(`div`,{className:`mn-workspace`,children:(0,p.jsxs)(`div`,{className:`mn-empty-state`,style:{width:`100%`},children:[(0,p.jsx)(`h2`,{children:t(`shell.errorTitle`)}),(0,p.jsx)(`p`,{children:f}),(0,p.jsx)(`button`,{type:`button`,className:`mn-shell-btn primary`,onClick:()=>void Fe(A),children:t(`shell.retry`)})]})}):(0,p.jsxs)(`div`,{className:`mn-workspace`,children:[pe&&(0,p.jsx)(Xg,{mode:`pinned`,...tt}),!pe&&me&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`div`,{className:`mn-drawer-backdrop`,onClick:()=>L(!1)}),(0,p.jsx)(Xg,{mode:`drawer`,...tt})]}),M?M.page.kind===`database`&&M.page.ownedDatabaseId?(0,p.jsxs)(`div`,{className:`mn-main`,children:[(0,p.jsxs)(`header`,{className:`mn-topbar`,children:[(0,p.jsxs)(`div`,{className:`mn-topbar-left`,children:[$e(!0),(0,p.jsx)(`nav`,{className:`mn-breadcrumbs`,"aria-label":`Breadcrumb`,children:M.breadcrumbs.map((e,n)=>(0,p.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:4,minWidth:0},children:[n>0&&(0,p.jsx)(`span`,{className:`mn-crumb-sep`,children:`/`}),(0,p.jsxs)(`button`,{type:`button`,className:`mn-crumb-btn${n===M.breadcrumbs.length-1?` current`:``}`,onClick:()=>{e.id!==M.page.id&&V(e.id)},children:[e.icon&&(0,p.jsx)(`span`,{children:e.icon}),(0,p.jsx)(`span`,{children:e.id===M.page.id?M.page.title||t(`db.untitled`):e.title||t(`page.untitled`)})]})]},e.id))})]}),(0,p.jsxs)(`div`,{className:`mn-topbar-right`,children:[et,(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn${M.page.isFavorite?` fav-active`:``}`,title:M.page.isFavorite?t(`page.unfavorite`):t(`page.favorite`),"aria-label":M.page.isFavorite?t(`page.unfavorite`):t(`page.favorite`),onClick:()=>void H(M.page),children:(0,p.jsx)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 16 16`,fill:M.page.isFavorite?`currentColor`:`none`,stroke:`currentColor`,strokeWidth:`1.45`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,p.jsx)(`path`,{d:`M8 2.1l1.78 3.6 3.98.58-2.88 2.8.68 3.96L8 11.17l-3.56 1.87.68-3.96-2.88-2.8 3.98-.58L8 2.1z`})})}),(0,p.jsx)(`button`,{type:`button`,className:`mn-icon-btn`,title:t(`page.moveToTrash`),"aria-label":t(`page.moveToTrash`),onClick:()=>void Ke(M.page),children:(0,p.jsx)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.45`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,p.jsx)(`path`,{d:`M2.8 4.2h10.4M6 4.2V3a.8.8 0 0 1 .8-.8h2.4a.8.8 0 0 1 .8.8v1.2M4.4 4.2l.6 8.2a1 1 0 0 0 1 .9h4a1 1 0 0 0 1-.9l.6-8.2`})})})]})]}),(0,p.jsx)(`div`,{style:{flex:1,minHeight:0,overflow:`hidden`},children:(0,p.jsx)(Le,{databaseId:M.page.ownedDatabaseId,t,availableDatabases:ee,refreshKey:T,onOpenRow:je,onOpenDatabasePage:e=>void V(e),onTitleChange:e=>{y(t=>t.map(t=>t.id===M.page.id?{...t,title:e}:t)),N(t=>t&&{...t,page:{...t.page,title:e}}),w(t=>t.map(t=>t.id===M.page.ownedDatabaseId?{...t,title:e}:t))},onSchemaChange:e=>{y(t=>{let n=t.find(t=>t.id===e.pageId);return!n||n.title===e.title&&n.icon===e.icon?t:t.map(t=>t.id===e.pageId?{...t,title:e.title,icon:e.icon}:t)}),N(t=>!t||t.page.id!==e.pageId||t.page.title===e.title&&t.page.icon===e.icon?t:{...t,page:{...t.page,title:e.title,icon:e.icon}}),w(t=>{let n=t.find(t=>t.id===e.id);return!n||n.title===e.title&&n.icon===e.icon?t:t.map(t=>t.id===e.id?{...t,title:e.title,icon:e.icon}:t)})}})})]}):(0,p.jsx)(Kg,{t,bundle:M,allPages:_,sidebarCollapsed:!pe,topbarLeading:$e(!0),topbarExtra:et,availableDatabases:ee,dbRefreshKey:T,onExpandSidebar:()=>L(!0),onNavigatePage:e=>void V(e),onCreateChildPage:(e,t)=>void ze(e,t),onTrashPage:e=>void Ke(e),onCopyLink:qe,onPageSaved:Je,onOpenRow:je,onOpenDatabasePage:e=>void V(e),onDatabasesChanged:()=>void De(),onRowPropsUpdated:()=>E(e=>e+1),onToast:B}):(0,p.jsxs)(`div`,{className:`mn-main`,children:[(0,p.jsxs)(`header`,{className:`mn-topbar`,children:[(0,p.jsx)(`div`,{className:`mn-topbar-left`,children:$e(!1)}),(0,p.jsx)(`div`,{className:`mn-topbar-right`,children:et})]}),(0,p.jsxs)(`div`,{className:`mn-empty-state`,children:[(0,p.jsx)(`h2`,{children:Xe?`${Xe.icon} ${Xe.name}`:t(`page.empty.title`)}),(0,p.jsx)(`p`,{children:t(`page.empty.body`)}),Qe&&(0,p.jsx)(`button`,{type:`button`,className:`mn-shell-btn primary`,onClick:()=>void ze(Qe,null),children:t(`sidebar.newPage`)})]})]}),R&&(0,p.jsx)(Zg,{t,mode:R.mode,initial:R.space,workspaces:b,onClose:()=>he(null),onSubmit:e=>void U(e)}),ve&&(0,p.jsx)(Be,{spaces:h,activeSpaceId:O,activePageId:A,t,onClose:()=>ye(!1),onExport:e=>v.exportFolder(e),onSyncMirror:e=>v.syncMirror(e),onImportMarkdown:Ye,onCreateBackup:e=>v.createBackup(e)}),P&&(0,p.jsx)(Yg,{pageId:P.pageId,database:ae,row:se,relationTargets:le,onClose:Me,onOpenFullPage:e=>je(e,`full`),onUpdateProperty:ae?(e,t,n)=>void Ne(e,t,n):void 0,onCreateOption:ae?Pe:void 0,renderPageEditor:e=>ie&&ie.page.id===e?(0,p.jsx)(Kg,{t,bundle:ie,allPages:_,sidebarCollapsed:!1,hideTopbar:!0,availableDatabases:ee,dbRefreshKey:T,onExpandSidebar:()=>{},onNavigatePage:e=>je(e,`full`),onCreateChildPage:(e,t)=>void ze(e,t),onTrashPage:e=>void Ke(e),onCopyLink:qe,onPageSaved:Je,onOpenRow:je,onOpenDatabasePage:e=>je(e,`full`),onDatabasesChanged:()=>void De(),onRowPropsUpdated:()=>E(e=>e+1),onToast:B}):(0,p.jsx)(`div`,{className:`mn-db-loading`,children:t(`common.loading`)}),t}),ge&&(0,p.jsx)(Qg,{t,items:be,loading:Se,onClose:()=>_e(!1),onRestore:async e=>{await v.restorePage(e);let t=await v.bootstrap();y(t.pages),De(),Ie()},onPurge:async e=>{await v.purgePage(e),De(),Ie()}}),z&&(0,p.jsx)(`div`,{className:`mn-toast`,role:`status`,children:z})]})},n.registerFullLocales=function(e,t=`dsh-my-notion.editor`){let n=()=>{};try{n=e.register(t,e_)}catch{}return{t:e.bind(t),dispose:n}},t.exports})})();