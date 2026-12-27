(function(){(window.__DSH_MY_NOTION_CHUNKS__=window.__DSH_MY_NOTION_CHUNKS__||{factories:{},register:function(e,t){this.factories[e]=t}}).register(`0.2.0`,function(e){var t={exports:{}},n=t.exports;Object.defineProperty(n,Symbol.toStringTag,{value:`Module`});var r=Object.create,i=Object.defineProperty,a=Object.getOwnPropertyDescriptor,o=Object.getOwnPropertyNames,s=Object.getPrototypeOf,c=Object.prototype.hasOwnProperty,l=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),u=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let s of o(t))!c.call(e,s)&&s!==n&&(r=a(t,s),i(e,s,{get:r&&r.get&&!r.configurable?r.get:()=>t[s],enumerable:!r||r.enumerable}));return e},d=(e,t,n)=>(n=e==null?{}:r(s(e)),u(t||!e||!e.__esModule||!c.call(e,`default`)?i(n,`default`,{value:e,enumerable:!0}):n,e));let f=e("react"),p=e("react-dom"),m=e("react/jsx-runtime");f=d(f,1),p=d(p,1);var h={"panel.title":`My Notion`,"mini.open":`Open workspace`,"mini.spaces":`{count} spaces`,"mini.pages":`{count} pages`,"mini.empty":`Local workspace ready. Open to start writing.`,"mini.error":`Could not reach workspace service.`,"mini.loading":`Loading workspace summary…`,"shell.loading":`Loading editor…`,"shell.errorTitle":`Could not load editor`,"shell.errorBody":`Check that the dsh-my-notion Host routes are running and retry.`,"shell.retry":`Retry`,"sidebar.search":`Quick search`,"sidebar.searchShortcut":`⇧⌘K`,"sidebar.favorites":`Favorites`,"sidebar.spaces":`Spaces`,"sidebar.newSpace":`New space`,"sidebar.newPage":`New page`,"sidebar.addChild":`Add child page`,"sidebar.newDatabase":`New database`,"sidebar.addChildDatabase":`Add child database`,"sidebar.trash":`Trash`,"sidebar.collapse":`Collapse sidebar`,"sidebar.expand":`Expand sidebar`,"sidebar.workspaceBound":`Project`,"sidebar.workspaceBind":`Bind project workspace`,"sidebar.workspaceNone":`No workspace binding`,"sidebar.emptySpace":`No pages yet`,"sidebar.spaceNamePlaceholder":`Space name`,"sidebar.renameSpace":`Rename space`,"sidebar.deleteSpace":`Delete space`,"sidebar.deleteSpaceConfirm":`Delete this space and all its pages? This cannot be undone.`,"sidebar.more":`More actions`,"page.untitled":`Untitled`,"page.favorite":`Favorite`,"page.unfavorite":`Remove from favorites`,"page.fullWidth":`Full width`,"page.normalWidth":`Standard width`,"page.copyMarkdown":`Copy as Markdown`,"page.copiedMarkdown":`Markdown copied`,"page.exportMarkdown":`Export Markdown`,"page.exportedMarkdown":`Markdown exported`,"page.duplicate":`Duplicate page`,"page.moveToTrash":`Move to trash`,"page.addIcon":`Add icon`,"page.changeIcon":`Change icon`,"page.removeIcon":`Remove icon`,"page.addCover":`Add cover`,"page.changeCover":`Change cover`,"page.removeCover":`Remove cover`,"page.uploadCover":`Upload image`,"page.titlePlaceholder":`Untitled`,"page.bodyPlaceholder":`Type '/' for commands, or '[[' to link a page…`,"page.save.saved":`Saved`,"page.save.saving":`Saving…`,"page.save.dirty":`Unsaved changes`,"page.save.error":`Save failed`,"page.empty.title":`Select or create a page`,"page.empty.body":`Pick a page from the sidebar or create a new one to start writing.`,"page.backlinks":`Backlinks ({count})`,"page.noBacklinks":`No pages link here yet.`,"trash.title":`Trash`,"trash.subtitle":`Deleted pages stay here until you permanently remove them.`,"trash.count":`{count} items`,"trash.searchPlaceholder":`Filter trashed pages…`,"trash.noMatches":`No matching items in Trash.`,"trash.empty":`Trash is empty.`,"trash.emptyAll":`Empty trash`,"trash.confirmEmptyAll":`Confirm empty ({count})`,"trash.restore":`Restore`,"trash.purge":`Delete forever`,"trash.confirmPurge":`Confirm delete`,"trash.purgeConfirm":`Permanently delete this page and its content?`,"trash.restored":`Page restored`,"trash.purged":`Permanently deleted`,"trash.emptied":`Trash emptied`,"trash.back":`Back`,"trash.deletedAt":`Deleted {time}`,"trash.withChildren":`+{count} subpages`,"trash.databaseBadge":`Database`,"trash.close":`Close`,"search.placeholder":`Search pages across all spaces…`,"search.recent":`Recent pages`,"search.results":`Results`,"search.empty":`No matching pages found.`,"search.hint":`↑↓ navigate · Enter open · Esc close`,"block.turnInto":`Turn into`,"block.duplicate":`Duplicate`,"block.delete":`Delete`,"block.bgColor":`Background`,"block.bgNone":`Default`,"block.paragraph":`Text`,"block.h1":`Heading 1`,"block.h2":`Heading 2`,"block.h3":`Heading 3`,"block.bulletList":`Bulleted list`,"block.orderedList":`Numbered list`,"block.taskList":`To-do list`,"block.quote":`Quote`,"block.callout":`Callout`,"block.toggle":`Toggle list`,"block.code":`Code block`,"block.divider":`Divider`,"block.image":`Image`,"block.cols2":`2 columns`,"block.cols3":`3 columns`,"block.subpage":`Child page`,"block.pageLink":`Link to page`,"block.database":`Inline database`,"block.linkedDatabase":`Linked database view`,"block.calloutPlaceholder":`Write a callout…`,"block.togglePlaceholder":`Toggle heading`,"block.imageUploadFailed":`Image upload failed`,"block.imageAlt":`Page image`,"block.imageWidthSmall":`S`,"block.imageWidthMedium":`M`,"block.imageWidthLarge":`L`,"block.imageWidthFull":`Full`,"bubble.bold":`Bold`,"bubble.italic":`Italic`,"bubble.underline":`Underline`,"bubble.strike":`Strikethrough`,"bubble.code":`Code`,"bubble.clearFormat":`Clear formatting`,"bubble.color":`Color`,"bubble.recentColors":`Recently used`,"bubble.bgColor":`Background color`,"bubble.link":`Link`,"bubble.linkPrompt":`Enter URL`,"bubble.linkPlaceholder":`Paste or type a URL…`,"bubble.linkApply":`Apply`,"bubble.linkOpen":`Open link`,"bubble.linkRemove":`Remove link`,"bubble.linkInvalid":`Enter a valid URL`,"bubble.textColor":`Text color`,"bubble.highlight":`Highlight`,"codeBlock.plainText":`Plain text`,"codeBlock.language":`Code language`,"codeBlock.copy":`Copy`,"codeBlock.copied":`Copied`,"breadcrumb.siblings":`Sibling pages ({count})`,"breadcrumb.switchSibling":`Switch sibling page`,"breadcrumb.newSibling":`New sibling page`,"slash.noResults":`No matching blocks`,"link.noPages":`No pages found`,"common.cancel":`Cancel`,"common.confirm":`Confirm`,"common.create":`Create`,"common.save":`Save`,"common.close":`Close`,"common.loading":`Loading…`,"common.error":`Something went wrong`,"space.modalTitle":`Create space`,"space.editTitle":`Space settings`,"space.iconLabel":`Icon`,"space.nameLabel":`Name`,"space.bindingLabel":`Project workspace binding`,"db.untitled":`Untitled database`,"db.template.title":`Choose template`,"db.template.blank":`Blank`,"db.template.tasks":`Tasks`,"db.template.notes":`Notes`,"db.template.blankTitle":`Untitled database`,"db.template.tasksTitle":`Tasks`,"db.template.notesTitle":`Notes`,"db.view.table":`Table`,"db.view.board":`Board`,"db.view.gallery":`Gallery`,"db.view.list":`List`,"db.view.calendar":`Calendar`,"db.embed.createInline":`Create inline database`,"db.embed.linkTitle":`Insert linked database view`,"db.embed.linkExisting":`Link existing database`,"db.embed.loading":`Loading existing databases…`,"db.embed.none":`No existing databases yet. Create one first.`,"db.toolbar.addView":`Add view`,"db.toolbar.viewBtn":`+ View`,"db.toolbar.filter":`Filter`,"db.toolbar.filters":`Filters`,"db.toolbar.sort":`Sort`,"db.toolbar.properties":`Properties`,"db.toolbar.viewOptions":`View options`,"db.toolbar.searchPlaceholder":`Search…`,"db.toolbar.clearSearch":`Clear search`,"db.toolbar.new":`New`,"db.toolbar.renameView":`Rename view`,"db.toolbar.duplicateView":`Duplicate view`,"db.toolbar.deleteView":`Delete view`,"db.toolbar.viewCopySuffix":`{name} copy`,"db.toolbar.and":`AND`,"db.toolbar.or":`OR`,"db.toolbar.clear":`Clear`,"db.toolbar.noFilters":`No active filters. Add a rule to narrow rows.`,"db.toolbar.checked":`Checked`,"db.toolbar.unchecked":`Unchecked`,"db.toolbar.selectOption":`Select…`,"db.toolbar.valuePlaceholder":`Value…`,"db.toolbar.removeRule":`Remove rule`,"db.toolbar.addFilterRule":`+ Add filter rule`,"db.toolbar.noSorts":`No active sorts. Add a sort rule to order rows.`,"db.toolbar.ascending":`Ascending`,"db.toolbar.descending":`Descending`,"db.toolbar.moveUp":`Move up`,"db.toolbar.moveDown":`Move down`,"db.toolbar.removeSort":`Remove sort`,"db.toolbar.addSort":`+ Add sort`,"db.toolbar.titleAlwaysVisible":`Title is always visible`,"db.toolbar.toggleVisibility":`Toggle visibility`,"db.toolbar.editProperty":`Edit property`,"db.toolbar.addProperty":`Add property`,"db.toolbar.propertyNamePlaceholder":`Property name…`,"db.toolbar.add":`Add`,"db.toolbar.deleteProperty":`Delete property`,"db.toolbar.options":`Options`,"db.toolbar.changeColor":`Change color`,"db.toolbar.deleteOption":`Delete option`,"db.toolbar.newOptionPlaceholder":`New option…`,"db.toolbar.numberPlain":`Plain number`,"db.toolbar.numberPercent":`Percent (%)`,"db.toolbar.numberCurrency":`Currency ($)`,"db.toolbar.selectTargetDb":`Select target database…`,"db.toolbar.groupBy":`Group by`,"db.toolbar.noGroupableProps":`No status or select properties`,"db.toolbar.cardCover":`Card cover`,"db.toolbar.coverPage":`Page cover`,"db.toolbar.coverFirstImage":`First image in page`,"db.toolbar.coverNone":`None`,"db.toolbar.cardRowProps":`Card / row properties`,"db.toolbar.tableHint":`Click column headers to sort, drag the right edge of headers to resize, and toggle visibility in the Properties tab.`,"db.toolbar.defaultOption1":`Option 1`,"db.toolbar.defaultOption2":`Option 2`,"db.toolbar.statusNotStarted":`Not started`,"db.toolbar.statusInProgress":`In progress`,"db.toolbar.statusDone":`Done`,"db.toolbar.statusGroupTodo":`To-do`,"db.toolbar.statusGroupInProgress":`In progress`,"db.toolbar.statusGroupComplete":`Complete`,"db.loading":`Loading database…`,"db.loadError":`Database could not be loaded.`,"db.linked":`Linked`,"db.open":`Open`,"db.openAsFullPage":`Open as full page`,"db.descPlaceholder":`Add a description…`,"db.rowsShowing":`Showing {shown} of {total} rows`,"db.rowCountOne":`{total} row`,"db.rowCountMany":`{total} rows`,"db.loadMore":`Load more`,"db.noRows":`No rows yet. Click "+ New" to create your first item.`,"db.noItems":`No items yet. Click "+ New" to add one.`,"db.sortColumnHint":`{name} ({type}) — click to sort`,"db.board.noStatus":`No status`,"db.board.noValue":`No value`,"db.board.requiresGroupProp":`Board view requires a status or select property to group columns.`,"db.board.addStatusProp":`+ Add status property`,"db.board.newInGroup":`New in {group}`,"db.board.statusPropName":`Status`,"db.peek.previewAria":`Page preview`,"db.peek.dragToResize":`Drag to resize`,"db.peek.database":`Database`,"db.peek.openFullPage":`Open full page`,"db.peek.closeAria":`Close side peek`,"db.peek.closeTitle":`Close (Esc)`,"db.cell.openLink":`Open link`,"db.cell.searchOrCreateOption":`Search or create option…`,"db.cell.searchOrCreateTag":`Search or create tag…`,"db.cell.clearSelection":`Clear selection`,"db.cell.clearAll":`Clear all`,"db.cell.createOption":`Create "{label}"`,"db.cell.noOptions":`No options`,"db.cell.noRelationTarget":`No target database configured. Open Properties to link a database.`,"db.cell.searchTargetPages":`Search target pages…`,"db.cell.searching":`Searching…`,"db.cell.noMatchingRows":`No matching rows`,"db.cell.aiAutofillSoon":`AI autofill coming soon`,"db.propType.title":`Title`,"db.propType.text":`Text`,"db.propType.number":`Number`,"db.propType.select":`Select`,"db.propType.multi_select":`Multi-select`,"db.propType.status":`Status`,"db.propType.date":`Date`,"db.propType.checkbox":`Checkbox`,"db.propType.url":`URL`,"db.propType.relation":`Relation`,"db.propType.created_time":`Created time`,"db.propType.updated_time":`Updated time`,"db.propType.ai_autofill":`AI autofill`,"db.propType.formula":`Formula`,"db.propType.rollup":`Rollup`,"db.calendar.noDateProperty":`Add a date property to use Calendar view.`,"db.calendar.noDateProperties":`No date properties`,"db.calendar.previousMonth":`Previous month`,"db.calendar.nextMonth":`Next month`,"db.calendar.today":`Today`,"db.calendar.dateProperty":`Date property`,"db.calendar.addOnDay":`Add on {date}`,"db.formula.expression":`Formula expression`,"db.formula.placeholder":`prop("Price") * prop("Qty")`,"db.formula.hint":`Reference properties with prop("Property name").`,"db.formula.empty":`Empty formula returns no value.`,"db.formula.error":`Formula error`,"db.rollup.relationProperty":`Relation property`,"db.rollup.selectRelation":`Select a relation property…`,"db.rollup.targetProperty":`Target property`,"db.rollup.targetPlaceholder":`Select a target property…`,"db.rollup.function":`Rollup function`,"db.rollup.noRelationProperty":`Add a relation property first.`,"db.rollup.fn.count_all":`Count all`,"db.rollup.fn.count_values":`Count values`,"db.rollup.fn.count_unique":`Count unique`,"db.rollup.fn.count_empty":`Count empty`,"db.rollup.fn.count_not_empty":`Count not empty`,"db.rollup.fn.percent_empty":`Percent empty`,"db.rollup.fn.percent_not_empty":`Percent not empty`,"db.rollup.fn.sum":`Sum`,"db.rollup.fn.average":`Average`,"db.rollup.fn.min":`Min`,"db.rollup.fn.max":`Max`,"db.rollup.fn.show_original":`Show original`,"db.rollup.fn.show_unique":`Show unique`,"db.agg.summary":`Column summary`,"db.agg.none":`None`,"db.agg.count_all":`Count all`,"db.agg.count_values":`Count values`,"db.agg.count_unique":`Count unique`,"db.agg.count_empty":`Count empty`,"db.agg.count_not_empty":`Count not empty`,"db.agg.percent_empty":`Percent empty`,"db.agg.percent_not_empty":`Percent not empty`,"db.agg.sum":`Sum`,"db.agg.average":`Average`,"db.agg.median":`Median`,"db.agg.min":`Min`,"db.agg.max":`Max`,"db.agg.range":`Range`,"db.agg.checked":`Checked`,"db.agg.unchecked":`Unchecked`,"db.agg.percent_checked":`Percent checked`,"db.agg.earliest":`Earliest`,"db.agg.latest":`Latest`,"db.filterOp.eq":`is`,"db.filterOp.neq":`is not`,"db.filterOp.contains":`contains`,"db.filterOp.not_contains":`does not contain`,"db.filterOp.gt":`>`,"db.filterOp.gte":`≥`,"db.filterOp.lt":`<`,"db.filterOp.lte":`≤`,"db.filterOp.is_empty":`is empty`,"db.filterOp.is_not_empty":`is not empty`,"db.filterOp.has":`has`,"db.filterOp.not_has":`does not have`,"contextMenu.openWorkspace":`Open in My Notion`,"contextMenu.newPage":`New page in My Notion`,"drawer.open":`Open page list`,"drawer.close":`Close page list`,"drawer.pin":`Pin sidebar`,"drawer.unpin":`Unpin sidebar`,"spaceSwitcher.title":`Spaces`,"spaceSwitcher.unboundWorkspaces":`DSH Workspaces`,"spaceSwitcher.bindAndOpen":`Open`,"spaceSwitcher.manageTree":`Manage pages & order`,"topbar.newBtn":`New`,"topbar.newDoc":`New document`,"topbar.newPage":`New page`,"topbar.newBlankDb":`Blank database`,"topbar.newTasksDb":`Tasks board (template)`,"topbar.newNotesDb":`Notes library (template)`,"port.menuEntry":`Data & backup`,"port.title":`Data & backup`,"port.eyebrow":`MY NOTION`,"port.tabs":`Data tools`,"port.tabExport":`Export Markdown`,"port.tabMirror":`Folder mirror`,"port.tabImport":`Import Markdown`,"port.tabBackup":`Create backup`,"port.scope":`Scope`,"port.scopePage":`Current page`,"port.scopeSpace":`Current space`,"port.scopeAll":`All spaces`,"port.scopeMissing":`Open a page or space first.`,"port.exportSuccess":`Export complete`,"port.mirrorSuccess":`Mirror synchronized`,"port.importSuccess":`Markdown imported`,"port.backupSuccess":`Backup created`,"port.pagesExported":`Pages exported`,"port.databasesExported":`Databases exported`,"port.assetsCopied":`Assets copied`,"port.filesWritten":`Files written`,"port.mirrorWritten":`Written`,"port.mirrorUnchanged":`Unchanged`,"port.mirrorPruned":`Pruned`,"port.pagesImported":`Pages imported`,"port.databasesImported":`Databases imported`,"port.assetsImported":`Assets imported`,"port.skipped":`Skipped`,"port.backupPages":`Pages`,"port.backupAssets":`Assets`,"port.failed":`Operation failed`,"port.emptyResponse":`The host returned an empty response.`,"port.working":`Working…`,"port.exportAction":`Start export`,"port.mirrorAction":`Sync mirror`,"port.importAction":`Start import`,"port.backupAction":`Create backup`,"port.exportFormat":`Export format`,"port.formatZip":`ZIP archive (recommended)`,"port.formatFolder":`Subfolder bundle`,"port.exportHintZip":`Creates a single self-contained .zip file inside the target folder containing Markdown, database CSVs, and image assets.`,"port.exportHintFolder":`Creates a dedicated named subfolder inside the target folder instead of placing loose files directly there.`,"port.bundleSize":`Archive size`,"port.importHint":`Supports a single .md file, a folder, or a .zip archive (including Notion exports with automatic page nesting and image import).`,"port.done":`Done`,"port.exportAgain":`Export again`,"port.mirrorAgain":`Sync again`,"port.importAgain":`Import again`,"port.backupAgain":`Backup again`,"port.targetSpace":`Import into space`,"port.noSpaces":`No spaces yet`,"port.targetDir":`Target folder`,"port.targetDirPlaceholder":`Click "Choose folder" or paste a path`,"port.sourceDir":`Markdown folder`,"port.sourceDirPlaceholder":`Click "Choose folder" or paste a path`,"port.sourceAny":`Markdown source (file / folder / ZIP)`,"port.sourceAnyPlaceholder":`Choose a .md file, .zip archive, or folder, or paste a path`,"port.chooseFolder":`Choose folder`,"port.chooseSource":`Choose file or folder`,"port.pickerTitleTarget":`Choose target folder`,"port.pickerTitleSource":`Choose Markdown folder`,"port.pickerTitleImport":`Choose Markdown file, ZIP, or folder`,"port.pickerUp":`Up one level`,"port.pickerNewFolder":`New folder`,"port.pickerNewFolderPlaceholder":`New folder name…`,"port.pickerCreate":`Create`,"port.pickerSelectCurrent":`Select this folder`,"port.pickerSelectFolder":`Select current folder`,"port.pickerSelectFile":`Select this file`,"port.pickerFilterPlaceholder":`Filter folders…`,"port.pickerShowHidden":`Show hidden folders`,"port.pickerEmpty":`No subfolders here`,"port.pickerEmptyImport":`No importable files or subfolders here`,"port.pickerRootBlocked":`Cannot select a filesystem root directly. Enter or create a subfolder.`,"port.shortcutHome":`Home`,"port.shortcutDesktop":`Desktop`,"port.shortcutDocuments":`Documents`,"port.shortcutDownloads":`Downloads`,"port.includeAssets":`Include image assets`,"port.dropTitle":`Drop a .zip archive, folder, or .md / .csv file here`,"port.dropSubtitle":`Or click to choose files (imports CSV as basic tables, Notion exports supported)`,"port.dropActive":`Release to load`,"port.dropReading":`Reading files…`,"port.dropUnsupported":`No importable .md / .csv files or .zip archive found.`,"port.dropOrPath":`Or choose from local path`,"port.dropFolderMeta":`Folder · {md} notes, {img} images`,"port.dropClear":`Remove selected item`,"port.mirrorHint":`Only files recorded in the My Notion manifest are overwritten or pruned; other files in the mirror folder stay untouched.`,"port.backupHint":`The backup contains the current SQLite database, image assets, and an integrity manifest.`,"ai.askDsh":`Ask AI`,"ai.askDshTooltip":`Start a DSH Chat session with this page/database context`,"ai.askDshCopied":`Context copied to clipboard. Switched to DSH Chat.`,"ai.askDshOpened":`Added @ reference to DSH Chat.`,"block.ai":`Ask AI`,"ai.titleSlash":`AI Assistant`,"ai.titleSelection":`Edit with AI`,"ai.bubbleLabel":`AI`,"ai.bubbleTooltip":`Rewrite, summarize, expand, or translate with AI`,"ai.placeholderSlash":`Ask AI to write anything…`,"ai.placeholderSelection":`Tell AI how to edit the selection…`,"ai.send":`Generate`,"ai.stop":`Stop`,"ai.insert":`Insert`,"ai.insertBelow":`Insert below`,"ai.replaceSelection":`Replace selection`,"ai.regenerate":`Regenerate`,"ai.copy":`Copy`,"ai.copied":`Copied AI output to clipboard.`,"ai.discard":`Discard`,"ai.errorGeneric":`AI generation failed.`,"ai.unavailableTitle":`No AI model available`,"ai.unavailableBody":`Configure a default model in DeepSeek Harness Settings to enable in-editor AI features.`,"ai.preset.continue":`Continue writing`,"ai.preset.summarizePage":`Summarize page`,"ai.preset.actionItems":`Action items`,"ai.preset.outline":`Generate outline`,"ai.preset.improve":`Improve`,"ai.preset.shorter":`Shorter`,"ai.preset.longer":`Longer`,"ai.preset.summarize":`Summarize`,"ai.preset.translate":`Translate`,"db.aiAutofill.generating":`Generating…`,"db.aiAutofill.generate":`Generate with AI`,"db.aiAutofill.generateShort":`Generate`,"db.aiAutofill.regenerate":`Regenerate with AI`,"db.aiAutofill.mode":`Generation mode`,"db.aiAutofill.mode.summary":`Summary`,"db.aiAutofill.mode.extract":`Extract keywords`,"db.aiAutofill.mode.translate":`Translate (ZH ↔ EN)`,"db.aiAutofill.mode.action_items":`Action items`,"db.aiAutofill.mode.custom":`Custom instruction`,"db.aiAutofill.prompt":`Custom prompt`,"db.aiAutofill.promptPlaceholder":`Optional guidance for AI output…`,"db.aiAutofill.sources":`Source fields (none = all)`,"db.aiAutofill.includeBody":`Include page body content`,"db.aiAutofill.fillEmpty":`Fill empty`,"db.aiAutofill.regenAll":`Regenerate all`,"db.aiAutofill.failed":`AI autofill failed.`,"ai.modelSelectAria":`Select AI model`,"ai.modelFollowDefault":`Default ({model})`,"ai.modelFollowDefaultShort":`Follow DSH default`,"db.aiAutofill.model":`Model`,"db.aiAutofill.modelFollowDefault":`Follow DSH default`,"footerTree.replaceOn":`Replace Workspaces in My Notion`,"footerTree.replaceOff":`Restore Workspaces in My Notion`,"settings.sidebarMode.title":`Sidebar layout in My Notion`,"settings.sidebarMode.desc":`Choose how the left sidebar behaves when My Notion is open.`,"settings.sidebarMode.keepTitle":`Keep Workspaces (Default)`,"settings.sidebarMode.keepDesc":`Keep DSH Workspaces visible in the sidebar while My Notion stays collapsible at the bottom.`,"settings.sidebarMode.replaceTitle":`Replace Workspaces with My Notion tree`,"settings.sidebarMode.replaceDesc":`Hide DSH Workspaces while viewing My Notion and expand the My Notion page tree to fill the sidebar. Restores Workspaces automatically when returning to Chat.`},g={"panel.title":`My Notion`,"mini.open":`打开工作区`,"mini.spaces":`{count} 个空间`,"mini.pages":`{count} 个页面`,"mini.empty":`本地工作区已就绪，点击打开开始记录。`,"mini.error":`无法连接工作区服务。`,"mini.loading":`正在读取工作区摘要…`,"shell.loading":`正在加载编辑器…`,"shell.errorTitle":`无法加载编辑器`,"shell.errorBody":`请确认 dsh-my-notion 宿主路由已启动后重试。`,"shell.retry":`重试`,"sidebar.search":`快速搜索`,"sidebar.searchShortcut":`⇧⌘K`,"sidebar.favorites":`收藏夹`,"sidebar.spaces":`空间`,"sidebar.newSpace":`新建空间`,"sidebar.newPage":`新建页面`,"sidebar.addChild":`新建子页面`,"sidebar.newDatabase":`新建数据库`,"sidebar.addChildDatabase":`新建子数据库`,"sidebar.trash":`回收站`,"sidebar.collapse":`收起侧栏`,"sidebar.expand":`展开侧栏`,"sidebar.workspaceBound":`项目`,"sidebar.workspaceBind":`绑定项目工作区`,"sidebar.workspaceNone":`不绑定工作区`,"sidebar.emptySpace":`暂无页面`,"sidebar.spaceNamePlaceholder":`空间名称`,"sidebar.renameSpace":`重命名空间`,"sidebar.deleteSpace":`删除空间`,"sidebar.deleteSpaceConfirm":`确定删除该空间及其所有页面吗？此操作无法撤销。`,"sidebar.more":`更多操作`,"page.untitled":`无标题`,"page.favorite":`收藏`,"page.unfavorite":`取消收藏`,"page.fullWidth":`全宽显示`,"page.normalWidth":`标准宽度`,"page.copyMarkdown":`复制为 Markdown`,"page.copiedMarkdown":`已复制 Markdown`,"page.exportMarkdown":`导出 Markdown`,"page.exportedMarkdown":`已导出 Markdown`,"page.duplicate":`创建副本`,"page.moveToTrash":`移至回收站`,"page.addIcon":`添加图标`,"page.changeIcon":`更换图标`,"page.removeIcon":`移除图标`,"page.addCover":`添加封面`,"page.changeCover":`更换封面`,"page.removeCover":`移除封面`,"page.uploadCover":`上传图片`,"page.titlePlaceholder":`无标题`,"page.bodyPlaceholder":`输入 '/' 插入块，或输入 '[[' 链接页面…`,"page.save.saved":`已保存`,"page.save.saving":`保存中…`,"page.save.dirty":`未保存更改`,"page.save.error":`保存失败`,"page.empty.title":`选择或创建页面`,"page.empty.body":`从左侧边栏选择一个页面，或新建页面开始书写。`,"page.backlinks":`反向链接（{count}）`,"page.noBacklinks":`暂无其他页面链接到此页。`,"trash.title":`回收站`,"trash.subtitle":`已删除的页面会一直保留在此，直到你手动永久删除。`,"trash.count":`共 {count} 项`,"trash.searchPlaceholder":`搜索回收站中的页面…`,"trash.noMatches":`回收站中没有匹配的页面。`,"trash.empty":`回收站为空。`,"trash.emptyAll":`清空回收站`,"trash.confirmEmptyAll":`确认清空（{count}）`,"trash.restore":`恢复`,"trash.purge":`永久删除`,"trash.confirmPurge":`确认删除`,"trash.purgeConfirm":`确定永久删除此页面及其内容吗？`,"trash.restored":`已恢复页面`,"trash.purged":`已永久删除`,"trash.emptied":`已清空回收站`,"trash.back":`返回`,"trash.deletedAt":`删除于 {time}`,"trash.withChildren":`含 {count} 个子页面`,"trash.databaseBadge":`数据库`,"trash.close":`关闭`,"search.placeholder":`跨空间搜索页面…`,"search.recent":`最近页面`,"search.results":`搜索结果`,"search.empty":`未找到匹配页面。`,"search.hint":`↑↓ 选择 · Enter 打开 · Esc 关闭`,"block.turnInto":`转换为`,"block.duplicate":`复制块`,"block.delete":`删除块`,"block.bgColor":`背景色`,"block.bgNone":`默认`,"block.paragraph":`正文`,"block.h1":`标题 1`,"block.h2":`标题 2`,"block.h3":`标题 3`,"block.bulletList":`无序列表`,"block.orderedList":`有序列表`,"block.taskList":`待办清单`,"block.quote":`引用`,"block.callout":`提示框`,"block.toggle":`折叠列表`,"block.code":`代码块`,"block.divider":`分割线`,"block.image":`图片`,"block.cols2":`双栏布局`,"block.cols3":`三栏布局`,"block.subpage":`子页面`,"block.pageLink":`链接页面`,"block.database":`内嵌数据库`,"block.linkedDatabase":`关联数据库视图`,"block.calloutPlaceholder":`输入提示内容…`,"block.togglePlaceholder":`折叠标题`,"block.imageUploadFailed":`图片上传失败`,"block.imageAlt":`页面图片`,"block.imageWidthSmall":`小`,"block.imageWidthMedium":`中`,"block.imageWidthLarge":`大`,"block.imageWidthFull":`全宽`,"bubble.bold":`加粗`,"bubble.italic":`斜体`,"bubble.underline":`下划线`,"bubble.strike":`删除线`,"bubble.code":`代码`,"bubble.clearFormat":`清除格式`,"bubble.color":`颜色`,"bubble.recentColors":`最近使用`,"bubble.bgColor":`背景颜色`,"bubble.link":`链接`,"bubble.linkPrompt":`输入链接地址`,"bubble.linkPlaceholder":`粘贴或输入链接地址…`,"bubble.linkApply":`应用`,"bubble.linkOpen":`打开链接`,"bubble.linkRemove":`移除链接`,"bubble.linkInvalid":`请输入有效的链接地址`,"bubble.textColor":`文字颜色`,"bubble.highlight":`高亮背景`,"codeBlock.plainText":`纯文本`,"codeBlock.language":`代码语言`,"codeBlock.copy":`复制`,"codeBlock.copied":`已复制`,"breadcrumb.siblings":`同级页面（{count}）`,"breadcrumb.switchSibling":`切换同级页面`,"breadcrumb.newSibling":`新建同级页面`,"slash.noResults":`没有匹配的块`,"link.noPages":`没有找到页面`,"common.cancel":`取消`,"common.confirm":`确定`,"common.create":`创建`,"common.save":`保存`,"common.close":`关闭`,"common.loading":`加载中…`,"common.error":`操作失败`,"space.modalTitle":`新建空间`,"space.editTitle":`空间设置`,"space.iconLabel":`图标`,"space.nameLabel":`名称`,"space.bindingLabel":`绑定项目工作区`,"db.untitled":`无标题数据库`,"db.template.title":`选择模板`,"db.template.blank":`空白表格`,"db.template.tasks":`任务看板`,"db.template.notes":`笔记库`,"db.template.blankTitle":`无标题数据库`,"db.template.tasksTitle":`任务`,"db.template.notesTitle":`笔记`,"db.view.table":`表格`,"db.view.board":`看板`,"db.view.gallery":`画廊`,"db.view.list":`列表`,"db.view.calendar":`日历`,"db.embed.createInline":`创建内嵌数据库`,"db.embed.linkTitle":`插入关联数据库视图`,"db.embed.linkExisting":`关联已有数据库`,"db.embed.loading":`正在加载数据库列表…`,"db.embed.none":`暂无已有数据库，请先创建一个。`,"db.toolbar.addView":`添加视图`,"db.toolbar.viewBtn":`+ 视图`,"db.toolbar.filter":`筛选`,"db.toolbar.filters":`筛选条件`,"db.toolbar.sort":`排序`,"db.toolbar.properties":`属性`,"db.toolbar.viewOptions":`视图选项`,"db.toolbar.searchPlaceholder":`搜索…`,"db.toolbar.clearSearch":`清空搜索`,"db.toolbar.new":`新建`,"db.toolbar.renameView":`重命名视图`,"db.toolbar.duplicateView":`复制视图`,"db.toolbar.deleteView":`删除视图`,"db.toolbar.viewCopySuffix":`{name} 副本`,"db.toolbar.and":`且`,"db.toolbar.or":`或`,"db.toolbar.clear":`清空`,"db.toolbar.noFilters":`暂无筛选条件，添加规则以筛选数据。`,"db.toolbar.checked":`已勾选`,"db.toolbar.unchecked":`未勾选`,"db.toolbar.selectOption":`请选择…`,"db.toolbar.valuePlaceholder":`输入值…`,"db.toolbar.removeRule":`移除规则`,"db.toolbar.addFilterRule":`+ 添加筛选条件`,"db.toolbar.noSorts":`暂无排序规则，添加规则以排列数据。`,"db.toolbar.ascending":`升序`,"db.toolbar.descending":`降序`,"db.toolbar.moveUp":`上移`,"db.toolbar.moveDown":`下移`,"db.toolbar.removeSort":`移除排序`,"db.toolbar.addSort":`+ 添加排序`,"db.toolbar.titleAlwaysVisible":`标题列始终显示`,"db.toolbar.toggleVisibility":`切换显示`,"db.toolbar.editProperty":`编辑属性`,"db.toolbar.addProperty":`添加属性`,"db.toolbar.propertyNamePlaceholder":`属性名称…`,"db.toolbar.add":`添加`,"db.toolbar.deleteProperty":`删除属性`,"db.toolbar.options":`选项`,"db.toolbar.changeColor":`更改颜色`,"db.toolbar.deleteOption":`删除选项`,"db.toolbar.newOptionPlaceholder":`新选项…`,"db.toolbar.numberPlain":`普通数字`,"db.toolbar.numberPercent":`百分比（%）`,"db.toolbar.numberCurrency":`货币（$）`,"db.toolbar.selectTargetDb":`选择目标数据库…`,"db.toolbar.groupBy":`分组依据`,"db.toolbar.noGroupableProps":`暂无状态或单选属性`,"db.toolbar.cardCover":`卡片封面`,"db.toolbar.coverPage":`页面封面`,"db.toolbar.coverFirstImage":`页面首图`,"db.toolbar.coverNone":`无`,"db.toolbar.cardRowProps":`卡片 / 行属性`,"db.toolbar.tableHint":`点击表头排序，拖拽表头右侧边缘调整列宽，在“属性”标签中切换列显示。`,"db.toolbar.defaultOption1":`选项 1`,"db.toolbar.defaultOption2":`选项 2`,"db.toolbar.statusNotStarted":`未开始`,"db.toolbar.statusInProgress":`进行中`,"db.toolbar.statusDone":`已完成`,"db.toolbar.statusGroupTodo":`待办`,"db.toolbar.statusGroupInProgress":`进行中`,"db.toolbar.statusGroupComplete":`已完成`,"db.loading":`正在加载数据库…`,"db.loadError":`无法加载数据库。`,"db.linked":`关联`,"db.open":`打开`,"db.openAsFullPage":`全屏打开`,"db.descPlaceholder":`添加描述…`,"db.rowsShowing":`显示 {shown} / {total} 行`,"db.rowCountOne":`共 {total} 行`,"db.rowCountMany":`共 {total} 行`,"db.loadMore":`加载更多`,"db.noRows":`暂无记录，点击“+ 新建”创建第一条。`,"db.noItems":`暂无条目，点击“+ 新建”添加。`,"db.sortColumnHint":`{name}（{type}）— 点击排序`,"db.board.noStatus":`无状态`,"db.board.noValue":`无值`,"db.board.requiresGroupProp":`看板视图需要一个状态或单选属性来分组。`,"db.board.addStatusProp":`+ 添加状态属性`,"db.board.newInGroup":`在“{group}”中新建`,"db.board.statusPropName":`状态`,"db.peek.previewAria":`页面预览`,"db.peek.dragToResize":`拖拽调整宽度`,"db.peek.database":`数据库`,"db.peek.openFullPage":`打开完整页面`,"db.peek.closeAria":`关闭侧边预览`,"db.peek.closeTitle":`关闭（Esc）`,"db.cell.openLink":`打开链接`,"db.cell.searchOrCreateOption":`搜索或创建选项…`,"db.cell.searchOrCreateTag":`搜索或创建标签…`,"db.cell.clearSelection":`清除选择`,"db.cell.clearAll":`全部清除`,"db.cell.createOption":`创建“{label}”`,"db.cell.noOptions":`暂无选项`,"db.cell.noRelationTarget":`未配置目标数据库，请在“属性”中选择要关联的数据库。`,"db.cell.searchTargetPages":`搜索目标页面…`,"db.cell.searching":`搜索中…`,"db.cell.noMatchingRows":`没有匹配的记录`,"db.cell.aiAutofillSoon":`AI 自动填充即将推出`,"db.propType.title":`标题`,"db.propType.text":`文本`,"db.propType.number":`数字`,"db.propType.select":`单选`,"db.propType.multi_select":`多选`,"db.propType.status":`状态`,"db.propType.date":`日期`,"db.propType.checkbox":`复选框`,"db.propType.url":`网址`,"db.propType.relation":`关联`,"db.propType.created_time":`创建时间`,"db.propType.updated_time":`更新时间`,"db.propType.ai_autofill":`AI 自动填充`,"db.propType.formula":`公式`,"db.propType.rollup":`汇总`,"db.calendar.noDateProperty":`请添加一个日期属性以使用日历视图。`,"db.calendar.noDateProperties":`没有日期属性`,"db.calendar.previousMonth":`上个月`,"db.calendar.nextMonth":`下个月`,"db.calendar.today":`今天`,"db.calendar.dateProperty":`日期属性`,"db.calendar.addOnDay":`添加到 {date}`,"db.formula.expression":`公式表达式`,"db.formula.placeholder":`prop("价格") * prop("数量")`,"db.formula.hint":`使用 prop("属性名称") 引用属性。`,"db.formula.empty":`空公式不返回任何值。`,"db.formula.error":`公式错误`,"db.rollup.relationProperty":`关联属性`,"db.rollup.selectRelation":`选择关联属性…`,"db.rollup.targetProperty":`目标属性`,"db.rollup.targetPlaceholder":`选择目标属性…`,"db.rollup.function":`汇总函数`,"db.rollup.noRelationProperty":`请先添加一个关联属性。`,"db.rollup.fn.count_all":`全部计数`,"db.rollup.fn.count_values":`值计数`,"db.rollup.fn.count_unique":`唯一值计数`,"db.rollup.fn.count_empty":`空值计数`,"db.rollup.fn.count_not_empty":`非空值计数`,"db.rollup.fn.percent_empty":`空值百分比`,"db.rollup.fn.percent_not_empty":`非空值百分比`,"db.rollup.fn.sum":`求和`,"db.rollup.fn.average":`平均值`,"db.rollup.fn.min":`最小值`,"db.rollup.fn.max":`最大值`,"db.rollup.fn.show_original":`显示原始值`,"db.rollup.fn.show_unique":`显示唯一值`,"db.agg.summary":`列汇总`,"db.agg.none":`无`,"db.agg.count_all":`全部计数`,"db.agg.count_values":`值计数`,"db.agg.count_unique":`唯一值计数`,"db.agg.count_empty":`空值计数`,"db.agg.count_not_empty":`非空值计数`,"db.agg.percent_empty":`空值百分比`,"db.agg.percent_not_empty":`非空值百分比`,"db.agg.sum":`求和`,"db.agg.average":`平均值`,"db.agg.median":`中位数`,"db.agg.min":`最小值`,"db.agg.max":`最大值`,"db.agg.range":`极差`,"db.agg.checked":`已勾选`,"db.agg.unchecked":`未勾选`,"db.agg.percent_checked":`勾选百分比`,"db.agg.earliest":`最早`,"db.agg.latest":`最晚`,"db.filterOp.eq":`等于`,"db.filterOp.neq":`不等于`,"db.filterOp.contains":`包含`,"db.filterOp.not_contains":`不包含`,"db.filterOp.gt":`大于`,"db.filterOp.gte":`大于等于`,"db.filterOp.lt":`小于`,"db.filterOp.lte":`小于等于`,"db.filterOp.is_empty":`为空`,"db.filterOp.is_not_empty":`不为空`,"db.filterOp.has":`包含`,"db.filterOp.not_has":`不包含`,"contextMenu.openWorkspace":`在 My Notion 中打开`,"contextMenu.newPage":`在 My Notion 中新建页面`,"drawer.open":`打开页面列表`,"drawer.close":`关闭页面列表`,"drawer.pin":`固定侧栏`,"drawer.unpin":`取消固定侧栏`,"spaceSwitcher.title":`空间`,"spaceSwitcher.unboundWorkspaces":`DSH 工作区`,"spaceSwitcher.bindAndOpen":`打开`,"spaceSwitcher.manageTree":`管理目录与排序`,"topbar.newBtn":`新建`,"topbar.newDoc":`新建文档`,"topbar.newPage":`新建页面`,"topbar.newBlankDb":`空白数据库`,"topbar.newTasksDb":`任务看板（模板）`,"topbar.newNotesDb":`笔记库（模板）`,"port.menuEntry":`数据与备份`,"port.title":`数据与备份`,"port.eyebrow":`MY NOTION`,"port.tabs":`数据工具`,"port.tabExport":`导出 Markdown`,"port.tabMirror":`本地镜像`,"port.tabImport":`导入 Markdown`,"port.tabBackup":`创建备份`,"port.scope":`范围`,"port.scopePage":`当前页面`,"port.scopeSpace":`当前空间`,"port.scopeAll":`全部空间`,"port.scopeMissing":`请先打开一个页面或空间。`,"port.exportSuccess":`导出完成`,"port.mirrorSuccess":`镜像已同步`,"port.importSuccess":`Markdown 已导入`,"port.backupSuccess":`备份已创建`,"port.pagesExported":`导出页面`,"port.databasesExported":`导出数据库`,"port.assetsCopied":`复制图片`,"port.filesWritten":`写入文件`,"port.mirrorWritten":`已写入`,"port.mirrorUnchanged":`未变化`,"port.mirrorPruned":`已清理`,"port.pagesImported":`导入页面`,"port.databasesImported":`导入数据库`,"port.assetsImported":`导入图片`,"port.skipped":`已跳过`,"port.backupPages":`页面`,"port.backupAssets":`图片`,"port.failed":`操作失败`,"port.emptyResponse":`宿主返回了空响应。`,"port.working":`处理中…`,"port.exportAction":`开始导出`,"port.mirrorAction":`同步镜像`,"port.importAction":`开始导入`,"port.backupAction":`创建备份`,"port.exportFormat":`导出格式`,"port.formatZip":`ZIP 压缩包（推荐）`,"port.formatFolder":`独立文件夹`,"port.exportHintZip":`在目标目录下生成单个 .zip 压缩包，内含 Markdown、数据库 CSV 与图片资源，便于分享与重新导入。`,"port.exportHintFolder":`在目标目录下自动创建独立同名子文件夹，不会把散落的文件直接放到目标目录中。`,"port.bundleSize":`压缩包大小`,"port.importHint":`支持单个 .md 文件、本地文件夹及 .zip 压缩包（兼容 Notion 导出包，自动还原父子页面与本地图片）。`,"port.done":`完成`,"port.exportAgain":`再次导出`,"port.mirrorAgain":`再次同步`,"port.importAgain":`继续导入`,"port.backupAgain":`再次备份`,"port.targetSpace":`导入到空间`,"port.noSpaces":`暂无空间`,"port.targetDir":`目标文件夹`,"port.targetDirPlaceholder":`点击左侧「选择文件夹」或粘贴路径`,"port.sourceDir":`Markdown 文件夹`,"port.sourceDirPlaceholder":`点击左侧「选择文件夹」或粘贴路径`,"port.sourceAny":`Markdown 来源（文件 / 文件夹 / ZIP）`,"port.sourceAnyPlaceholder":`选择 .md 文件、.zip 压缩包或文件夹，或粘贴路径`,"port.chooseFolder":`选择文件夹`,"port.chooseSource":`选择文件或文件夹`,"port.pickerTitleTarget":`选择目标文件夹`,"port.pickerTitleSource":`选择 Markdown 文件夹`,"port.pickerTitleImport":`选择 Markdown 文件、ZIP 或文件夹`,"port.pickerUp":`上一级`,"port.pickerNewFolder":`新建文件夹`,"port.pickerNewFolderPlaceholder":`输入新文件夹名称…`,"port.pickerCreate":`创建`,"port.pickerSelectCurrent":`选择此文件夹`,"port.pickerSelectFolder":`选择当前文件夹`,"port.pickerSelectFile":`选择此文件`,"port.pickerFilterPlaceholder":`筛选当前文件夹…`,"port.pickerShowHidden":`显示隐藏文件夹`,"port.pickerEmpty":`此目录下没有子文件夹`,"port.pickerEmptyImport":`此目录下没有可导入的文件或子文件夹`,"port.pickerRootBlocked":`不能直接选择磁盘根目录，请进入或新建一个子文件夹。`,"port.shortcutHome":`主目录`,"port.shortcutDesktop":`桌面`,"port.shortcutDocuments":`文档`,"port.shortcutDownloads":`下载`,"port.includeAssets":`同时导出图片资源`,"port.dropTitle":`将 .zip 压缩包、文件夹或 .md / .csv 文件拖到这里`,"port.dropSubtitle":`或点击选择文件（支持 CSV 导入基础表格，兼容 Notion 导出包）`,"port.dropActive":`松开即可载入`,"port.dropReading":`正在读取文件…`,"port.dropUnsupported":`未找到可导入的 .md / .csv 文件或 .zip 压缩包。`,"port.dropOrPath":`或从本机路径选择`,"port.dropFolderMeta":`文件夹 · {md} 篇文档，{img} 张图片`,"port.dropClear":`移除已选文件`,"port.mirrorHint":`只会删除或覆盖由 My Notion 清单记录的文件；镜像目录中的其他文件不会被动。`,"port.backupHint":`备份包含当前 SQLite 数据库、图片资源及完整性清单。`,"ai.askDsh":`问 AI`,"ai.askDshTooltip":`携带当前页面/数据库上下文发起 DSH 新对话`,"ai.askDshCopied":`已复制上下文到剪贴板并切换回 DSH 对话。`,"ai.askDshOpened":`已在 DSH 对话中插入 @ 引用。`,"block.ai":`AI 写作助手`,"ai.titleSlash":`AI 助手`,"ai.titleSelection":`AI 编辑选区`,"ai.bubbleLabel":`AI`,"ai.bubbleTooltip":`使用 AI 改写、精简、扩写、总结或翻译`,"ai.placeholderSlash":`输入指令让 AI 帮你写作…`,"ai.placeholderSelection":`告诉 AI 如何修改选中的文字…`,"ai.send":`生成`,"ai.stop":`停止`,"ai.insert":`插入内容`,"ai.insertBelow":`插入到下方`,"ai.replaceSelection":`替换选区`,"ai.regenerate":`重新生成`,"ai.copy":`复制`,"ai.copied":`已复制 AI 生成内容。`,"ai.discard":`放弃`,"ai.errorGeneric":`AI 生成失败。`,"ai.unavailableTitle":`暂无可用的 AI 模型`,"ai.unavailableBody":`请先在 DeepSeek Harness 设置中配置默认模型，即可启用编辑器内 AI 功能。`,"ai.preset.continue":`续写`,"ai.preset.summarizePage":`总结本页`,"ai.preset.actionItems":`提炼待办`,"ai.preset.outline":`生成大纲`,"ai.preset.improve":`改写润色`,"ai.preset.shorter":`精简`,"ai.preset.longer":`扩写`,"ai.preset.summarize":`总结`,"ai.preset.translate":`中英互译`,"db.aiAutofill.generating":`生成中…`,"db.aiAutofill.generate":`使用 AI 生成`,"db.aiAutofill.generateShort":`生成`,"db.aiAutofill.regenerate":`使用 AI 重新生成`,"db.aiAutofill.mode":`生成模式`,"db.aiAutofill.mode.summary":`页面摘要`,"db.aiAutofill.mode.extract":`提取关键词`,"db.aiAutofill.mode.translate":`自动翻译（中 ↔ 英）`,"db.aiAutofill.mode.action_items":`提取待办项`,"db.aiAutofill.mode.custom":`自定义指令`,"db.aiAutofill.prompt":`自定义提示词`,"db.aiAutofill.promptPlaceholder":`可选：补充 AI 输出要求…`,"db.aiAutofill.sources":`参考字段（不选则自动全部参考）`,"db.aiAutofill.includeBody":`包含页面正文内容`,"db.aiAutofill.fillEmpty":`填充空白行`,"db.aiAutofill.regenAll":`重新生成全部`,"db.aiAutofill.failed":`AI 自动填充失败。`,"ai.modelSelectAria":`选择 AI 模型`,"ai.modelFollowDefault":`默认 ({model})`,"ai.modelFollowDefaultShort":`跟随 DSH 默认`,"db.aiAutofill.model":`模型`,"db.aiAutofill.modelFollowDefault":`跟随 DSH 默认`,"footerTree.replaceOn":`文档模式下用目录树替换工作区`,"footerTree.replaceOff":`文档模式下恢复显示工作区`,"settings.sidebarMode.title":`文档模式下的左侧栏布局`,"settings.sidebarMode.desc":`选择切换到 My Notion 文档模式时左侧边栏的显示方式。`,"settings.sidebarMode.keepTitle":`保留工作区（默认）`,"settings.sidebarMode.keepDesc":`保持现状：工作区继续显示，My Notion 目录树位于左下角可折叠区。`,"settings.sidebarMode.replaceTitle":`用 My Notion 目录树替换工作区`,"settings.sidebarMode.replaceDesc":`切换到 My Notion 时彻底隐藏工作区，由 My Notion 目录树自动展开并撑满左侧栏；切回对话后立即恢复工作区。`};async function _(e,t={},n){let r=await fetch(e,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(t),signal:n}),i=await r.json().catch(()=>null);if(!i||typeof i!=`object`)throw Error(`HTTP ${r.status}`);if(!i.ok)throw Error(i.error?.message||i.error?.code||`HTTP ${r.status}`);return i.value}async function v(e,t={},n){try{let r=await fetch(e,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(t),signal:n}),i=await r.json().catch(()=>null);if(!i||typeof i!=`object`)return{ok:!1,error:{code:`invalid-response`,message:`HTTP ${r.status}`}};if(i.ok)return{ok:!0,value:i.value};let a=i.error;return{ok:!1,error:{code:typeof a?.code==`string`?a.code:`request-failed`,message:typeof a?.message==`string`?a.message:`HTTP ${r.status}`}}}catch(e){return{ok:!1,error:{code:`network-error`,message:e instanceof Error?e.message:String(e)}}}}let y={bootstrap(e){return _(`/api/dsh-my-notion/bootstrap`,{},e)},createSpace(e){return _(`/api/dsh-my-notion/spaces/create`,e)},updateSpace(e){return _(`/api/dsh-my-notion/spaces/update`,e)},deleteSpace(e){return _(`/api/dsh-my-notion/spaces/delete`,{id:e})},ensureWorkspaceSpace(e){return _(`/api/dsh-my-notion/spaces/ensure-workspace`,e)},getPage(e,t){return _(`/api/dsh-my-notion/pages/get`,{id:e},t)},createPage(e){return _(`/api/dsh-my-notion/pages/create`,e)},savePage(e){return _(`/api/dsh-my-notion/pages/save`,e)},movePage(e){return _(`/api/dsh-my-notion/pages/move`,e)},trashPage(e){return _(`/api/dsh-my-notion/pages/trash`,{id:e})},restorePage(e){return _(`/api/dsh-my-notion/pages/restore`,{id:e})},purgePage(e){return _(`/api/dsh-my-notion/pages/purge`,{id:e})},listTrash(){return _(`/api/dsh-my-notion/pages/trash-list`,{})},emptyTrash(){return _(`/api/dsh-my-notion/pages/trash-empty`,{})},exportMarkdown(e){return _(`/api/dsh-my-notion/pages/markdown`,{id:e})},search(e,t={},n){return _(`/api/dsh-my-notion/search`,{query:e,...t},n)},async uploadImage(e,t){let n=e.type||`image/png`,r=await fetch(`/api/dsh-my-notion/upload`,{method:`POST`,headers:{"content-type":n,"x-filename":encodeURIComponent(t||(e instanceof File?e.name:`image`))},body:e}),i=await r.json().catch(()=>null);if(!i?.ok)throw Error(i?.error?.message||`Upload failed (${r.status})`);return i.value},exportFolder(e){return v(`/api/dsh-my-notion/portability/export`,e)},syncMirror(e){return v(`/api/dsh-my-notion/portability/mirror`,e)},importMarkdown(e){return v(`/api/dsh-my-notion/portability/import`,e)},async importMarkdownUpload(e){try{let t=new URLSearchParams({spaceId:e.spaceId,filename:e.filename,kind:e.kind});e.parentId&&t.set(`parentId`,e.parentId);let n=new Uint8Array(e.bytes.byteLength);n.set(e.bytes);let r=await fetch(`/api/dsh-my-notion/portability/import-upload?${t.toString()}`,{method:`POST`,headers:{"content-type":`application/octet-stream`},body:new Blob([n],{type:`application/octet-stream`})}),i=await r.json().catch(()=>null);if(!i||typeof i!=`object`)return{ok:!1,error:{code:`invalid-response`,message:`HTTP ${r.status}`}};if(i.ok)return{ok:!0,value:i.value};let a=i.error;return{ok:!1,error:{code:typeof a?.code==`string`?a.code:`request-failed`,message:typeof a?.message==`string`?a.message:`HTTP ${r.status}`}}}catch(e){return{ok:!1,error:{code:`network-error`,message:e instanceof Error?e.message:String(e)}}}},createBackup(e){return v(`/api/dsh-my-notion/portability/backup`,e)},listDirectories(e={}){return v(`/api/dsh-my-notion/fs/list-dirs`,e)},createDirectory(e){return v(`/api/dsh-my-notion/fs/mkdir`,e)},aiStatus(e){return _(`/api/dsh-my-notion/ai/status`,{},e)},runAiAutofill(e,t){return v(`/api/dsh-my-notion/ai/autofill`,e,t)},async streamAi(e,t){let{onDelta:n,onReasoning:r,onDone:i,onError:a,signal:o}=t,s;try{s=await fetch(`/api/dsh-my-notion/ai/stream`,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(e),signal:o})}catch(e){if(o?.aborted)return;a?.({code:`network-error`,message:e instanceof Error?e.message:String(e)});return}let c=s.headers.get(`content-type`)||``;if(!s.ok||!c.includes(`text/event-stream`)){let e=(await s.json().catch(()=>null))?.error;a?.({code:typeof e?.code==`string`?e.code:`http-${s.status}`,message:typeof e?.message==`string`?e.message:`HTTP ${s.status}`});return}if(!s.body){a?.({code:`empty-stream`,message:`Empty AI response stream`});return}let l=s.body.getReader(),u=new TextDecoder,d=``,f=``,p=!1,m=e=>{for(let t of e.split(/\r?\n/)){if(!t.startsWith(`data:`))continue;let e=t.slice(5).trim();if(!e)continue;let o;try{o=JSON.parse(e)}catch{continue}o.type===`delta`&&typeof o.text==`string`?(f+=o.text,n(o.text)):o.type===`reasoning`&&typeof o.text==`string`?r?.(o.text):o.type===`done`?(p=!0,i?.({text:typeof o.text==`string`?o.text:f,finishReason:o.finishReason,route:o.route??null})):o.type===`error`&&(p=!0,a?.({code:typeof o.code==`string`?o.code:`ai-failed`,message:typeof o.message==`string`?o.message:`AI generation failed`}))}};try{for(;!o?.aborted;){let{value:e,done:t}=await l.read();if(t)break;d+=u.decode(e,{stream:!0});let n=d.split(/\r?\n\r?\n/);d=n.pop()??``;for(let e of n)m(e)}d+=u.decode(),d.trim()&&m(d),!p&&!o?.aborted&&i?.({text:f})}catch(e){o?.aborted||a?.({code:`stream-error`,message:e instanceof Error?e.message:String(e)})}finally{try{l.releaseLock()}catch{}}}},b=null;function x(e){return!e||!e.provider||!e.model?``:`${e.provider}::${e.model}`}function S(e){if(!e)return null;let t=e.indexOf(`::`);if(t<=0)return null;let n=e.slice(0,t).trim(),r=e.slice(t+2).trim();return!n||!r?null:{provider:n,model:r}}async function C(e){if(b&&Date.now()-b.at<3e4)return b.value;let t=await y.aiStatus(e);return b={value:t,at:Date.now()},t}function w(e){return String(e??``).replace(/[\[\]()\r\n]+/g,` `).replace(/\s+/g,` `).trim()||`Untitled`}function T(e){if(typeof e!=`string`)return null;if(e.startsWith(`page:`)){let t=e.slice(5);return t?{kind:`page`,id:t,pageId:t}:null}if(e.startsWith(`database:`)){let t=e.slice(9),n=t.lastIndexOf(`:`);if(n<=0)return t?{kind:`database`,id:t,pageId:``}:null;let r=t.slice(0,n),i=t.slice(n+1);return r?{kind:`database`,id:r,pageId:i}:null}return null}function E(e){let t=w(e.title);return{source:`my-notion`,ref:`page:${e.id}`,label:t,appearance:`file`,clipboardText:`@[My Notion: ${t}](my-notion://page/${e.id})`}}function D(e){let t=w(e.title),n=e.pageId??``,r=n?`?page=${n}`:``;return{source:`my-notion`,ref:`database:${e.id}:${n}`,label:t,appearance:`folder`,clipboardText:`@[My Notion DB: ${t}](my-notion://database/${e.id}${r})`}}async function O(e,t={},n){let r=await fetch(e,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(t),signal:n}),i=await r.json().catch(()=>null);if(!i||typeof i!=`object`)throw Error(`HTTP ${r.status}`);if(!i.ok)throw Error(i.error?.message||i.error?.code||`HTTP ${r.status}`);return i.value}function k(e,t){let n={};if(!t||typeof t!=`object`)return n;let r=Object.values(t);if(r.some(Array.isArray)){for(let[e,r]of Object.entries(t))Array.isArray(r)&&(n[e]=r);return n}let i=r.filter(e=>!!e&&typeof e==`object`&&`pageId`in e);for(let t of e)t.type===`relation`&&(n[t.id]=t.relationDatabaseId?i.filter(e=>e.databaseId===t.relationDatabaseId):i);return n}let A={async list(e={},t){let n=await O(`/api/dsh-my-notion/databases/list`,e,t);return Array.isArray(n?.databases)?n.databases:[]},create(e){return O(`/api/dsh-my-notion/databases/create`,e)},async get(e,t){let n=await O(`/api/dsh-my-notion/databases/get`,e,t);return{database:n.database,view:n.view??null,rows:Array.isArray(n.rows)?n.rows:[],totalCount:Number(n.totalCount??0),offset:typeof n.offset==`number`?n.offset:e.offset??0,limit:typeof n.limit==`number`?n.limit:e.limit??200,hasMore:!!n.hasMore,groupCounts:n.groupCounts,relationTargets:k(n.database?.properties??[],n.relationTargets)}},async update(e){return(await O(`/api/dsh-my-notion/databases/update`,e)).database},delete(e){return O(`/api/dsh-my-notion/databases/delete`,{databaseId:e})},async createView(e){return(await O(`/api/dsh-my-notion/databases/views/create`,e)).view},async updateView(e){return(await O(`/api/dsh-my-notion/databases/views/update`,e)).view},deleteView(e){return O(`/api/dsh-my-notion/databases/views/delete`,{viewId:e})},async createRow(e){return(await O(`/api/dsh-my-notion/databases/rows/create`,e)).row},async updateRowProps(e){return(await O(`/api/dsh-my-notion/databases/rows/update-props`,e)).row},async reorderRow(e){return(await O(`/api/dsh-my-notion/databases/rows/reorder`,e)).row}},j=new Map,M=null;function N(e){let t=E(e);return j.set(t.ref,t.label),t}function P(e){let t=D(e);return j.set(t.ref,t.label),t}function F(e,t){let n=T(e);if(!n)return`@[My Notion](my-notion://page/${e})`;if(n.kind===`database`){let r=w(t??j.get(e)??`Database`),i=n.pageId?`?page=${n.pageId}`:``;return`@[My Notion DB: ${r}](my-notion://database/${n.id}${i})`}return`@[My Notion: ${w(t??j.get(e)??`My Notion`)}](my-notion://page/${n.id})`}async function I(e){if(M&&Date.now()-M.at<15e3)return M;let[t,n]=await Promise.all([y.bootstrap(e),A.list({},e).catch(()=>[])]);return M={at:Date.now(),spaces:t.spaces??[],pages:(t.pages??[]).filter(e=>!e.isTrashed),databases:n},M}let L={async candidates(e,t){let n=(t?.query??``).trim(),r=n.toLowerCase(),i=await I(t?.signal),a=new Map;for(let e of i.spaces)a.set(e.id,e.name);let o=[],s=new Set;for(let e of i.databases)e.pageId&&s.add(e.pageId);let c=e=>{if(o.length>=8)return;let t=w(e.title||`Untitled database`),n=a.get(e.spaceId),r=n?`Database · ${n}`:`Database`,i={kind:`database`,id:e.id,pageId:e.pageId,title:t};o.push({name:t,description:r,icon:`folder`,section:`My Notion`,value:JSON.stringify(i)})};if(!n){for(let e of i.databases){if(o.length>=8)break;c(e)}let e=[...i.pages].filter(e=>e.kind!==`database`&&!s.has(e.id)).sort((e,t)=>!!e.isFavorite==!!t.isFavorite?(t.updatedAt??0)-(e.updatedAt??0):e.isFavorite?-1:1);for(let t of e){if(o.length>=8)break;let e=w(t.title),n=a.get(t.spaceId),r={kind:`page`,id:t.id,pageId:t.id,title:e};o.push({name:e,description:n||void 0,icon:`file`,section:`My Notion`,value:JSON.stringify(r)})}return o}for(let e of i.databases){if(o.length>=8)break;(e.title||``).toLowerCase().includes(r)&&c(e)}if(o.length<8){let e=await y.search(n,{limit:8},t?.signal),r=new Map;for(let e of i.databases)e.pageId&&r.set(e.pageId,e);let a=new Set(o.map(e=>{try{let t=JSON.parse(e.value||`{}`);return t.kind===`database`?t.id:``}catch{return``}}).filter(Boolean));for(let t of e){if(o.length>=8)break;let e=r.get(t.id);if(e){a.has(e.id)||(a.add(e.id),c(e));continue}let n=w(t.title),i={kind:`page`,id:t.id,pageId:t.id,title:n};o.push({name:n,description:t.snippet||t.spaceName||void 0,icon:`file`,section:`My Notion`,value:JSON.stringify(i)})}}return o},onPick(e){let t=e?.candidate?.value;if(!t)return;let n;try{n=JSON.parse(t)}catch{return}if(n.id)return n.kind===`database`?{insert:P({id:n.id,pageId:n.pageId??``,title:n.title||e.candidate.name})}:{insert:N({id:n.id,title:n.title||e.candidate.name})}},clipboardText(e){return F(e)},async serialize(e,t){if(j.has(e))return F(e,j.get(e));let n=T(e);if(n?.pageId)try{let r=w((await y.getPage(n.pageId,t)).page?.title);return j.set(e,r),F(e,r)}catch(e){if(t?.aborted)throw e}return F(e)}};function R(e,t){if(!e||typeof e!=`object`)return;let n=e;try{if(typeof n.get==`function`){let e=n.get(t);if(e!==void 0)return e}}catch{}try{return n[t]}catch{return}}function z(){return typeof requestAnimationFrame==`function`?new Promise(e=>requestAnimationFrame(()=>e())):Promise.resolve()}function B(e,t){if(t)return t;let n=R(e,`workspaces`);try{let e=n?.list?.getSnapshot?.()?.items;if(Array.isArray(e)&&e.length>0&&typeof e[0]?.workspaceId==`string`)return e[0].workspaceId}catch{}}async function V(e,t){let{workspaceId:n,reference:r}=t,i=R(e,`uiWorkspace`),a=R(e,`sessions`),o=R(e,`conversation`),s=R(e,`layout`),c=B(e,n);if(c&&typeof i?.openWorkspace==`function`){let e=null,t=!1,n=e=>{try{let t=a?.scope?.(e),n=t?o?.input?.for?.(t):void 0;if(n&&typeof n.addReferences==`function`){let e=!!n.addReferences([r]);return e&&requestAnimationFrame(()=>{try{n.focus?.()}catch{}}),e}}catch{}return!1};try{if(await i.openWorkspace(c,r=>{e=r,t=n(r)}),!t&&e&&(await z(),t=n(e)),t)return{ok:!0,mode:`chip`}}catch{}}if(typeof i?.startSession==`function`)return i.startSession(c||void 0,{prompt:`${r.clipboardText} `,whenDraftExists:`append`}),{ok:!0,mode:`session`};try{typeof navigator<`u`&&navigator.clipboard?.writeText&&await navigator.clipboard.writeText(r.clipboardText)}catch{}try{s?.selectPanel?.(null)}catch{}return{ok:!0,mode:`clipboard`}}function ee(e){let{t,breadcrumbs:n,allPages:r,currentPageId:i,currentTitle:a,onNavigatePage:o,onCreateSibling:s,leadingPrefix:c}=e,[l,u]=(0,f.useState)(null),[d,h]=(0,f.useState)({top:44,left:120}),g=(0,f.useRef)(new Map),_=(0,f.useRef)(null),v=(0,f.useMemo)(()=>{let e=new Map;for(let t of r)e.set(t.id,t);return e},[r]),y=(0,f.useCallback)((e,t)=>{let o=v.get(e.id),s=!!o?.databaseId,c=o?o.spaceId:e.spaceId,l=o?o.parentId:t>0?n[t-1].id:null,u=s?r.filter(e=>!e.isTrashed&&e.databaseId===o.databaseId):r.filter(e=>!e.isTrashed&&!e.isInline&&!e.databaseId&&e.spaceId===c&&e.parentId===l);return u.sort((e,t)=>e.sortOrder-t.sortOrder||e.createdAt-t.createdAt),u.some(t=>t.id===e.id)||u.unshift(o??{id:e.id,spaceId:e.spaceId,parentId:l,sortOrder:0,title:e.id===i?a:e.title,icon:e.icon,cover:null,isFavorite:!1,isFullWidth:!1,isTrashed:e.isTrashed,trashedAt:null,kind:`page`,createdAt:0,updatedAt:0}),{siblings:u,spaceId:c,parentId:l,isDbRowGroup:s}},[r,n,i,a,v]),b=(0,f.useCallback)(e=>{let t=g.current.get(e);if(!t)return;let n=t.getBoundingClientRect(),r=Math.max(8,Math.min(n.left,window.innerWidth-280)),i=Math.min(n.bottom+6,Math.max(8,window.innerHeight-160));h({top:i,left:r})},[]);(0,f.useEffect)(()=>{u(null)},[i]),(0,f.useEffect)(()=>{if(!l)return;let e=e=>{let t=e.target;if(!_.current?.contains(t)){for(let e of g.current.values())if(e.contains(t))return;u(null)}},t=e=>{e.key===`Escape`&&(e.stopPropagation(),u(null))};return document.addEventListener(`mousedown`,e,!0),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`mousedown`,e,!0),document.removeEventListener(`keydown`,t,!0)}},[l]);let x=l?n.findIndex(e=>e.id===l):-1,S=x>=0?n[x]:null,C=S?y(S,x):null;return(0,m.jsxs)(`nav`,{className:`mn-breadcrumbs`,"aria-label":`Breadcrumb`,children:[c,n.map((e,r)=>{let o=r===n.length-1,s=l===e.id,c=e.id===i?a:e.title||t(`page.untitled`);return(0,m.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:4,minWidth:0},children:[r>0&&(0,m.jsx)(`span`,{className:`mn-crumb-sep`,children:`/`}),(0,m.jsxs)(`button`,{ref:t=>{t?g.current.set(e.id,t):g.current.delete(e.id)},type:`button`,className:`mn-crumb-btn${o?` current`:``}${s?` open`:``}`,title:t(`breadcrumb.switchSibling`),"aria-haspopup":`menu`,"aria-expanded":s,onClick:()=>{s?u(null):(b(e.id),u(e.id))},onMouseEnter:()=>{l&&l!==e.id&&(b(e.id),u(e.id))},children:[e.icon&&(0,m.jsx)(`span`,{children:e.icon}),(0,m.jsx)(`span`,{className:`mn-crumb-label`,children:c}),(0,m.jsx)(`span`,{className:`mn-crumb-caret`,"aria-hidden":`true`,children:`▾`})]})]},e.id)}),S&&C&&typeof document<`u`&&(0,p.createPortal)((0,m.jsxs)(`div`,{ref:_,className:`mn-portal-menu`,role:`menu`,style:{top:d.top,left:d.left,minWidth:220,maxWidth:300,maxHeight:320,overflowY:`auto`},children:[(0,m.jsx)(`div`,{className:`mn-menu-label`,children:t(`breadcrumb.siblings`,{count:C.siblings.length})}),C.siblings.map(e=>{let n=e.id===S.id,r=e.id===i?a:e.title||(e.kind===`database`?t(`db.untitled`):t(`page.untitled`)),s=e.icon||(e.kind===`database`?`📊`:`📄`);return(0,m.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item${n?` active`:``}`,title:r,onClick:()=>{u(null),e.id!==i&&o(e.id)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:s}),(0,m.jsx)(`span`,{className:`mn-menu-item-label`,children:r}),n&&(0,m.jsx)(`span`,{className:`mn-menu-check`,"aria-hidden":`true`,children:`✓`})]},e.id)}),s&&!C.isDbRowGroup&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`mn-menu-sep`}),(0,m.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{u(null),s(C.spaceId,C.parentId)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`+`}),(0,m.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`breadcrumb.newSibling`)})]})]})]}),document.body)]})}let te=`📄.📝.✨.💡.🚀.📌.📚.🧠.🗂️.🏠.🛠️.🎯.🔥.🌿.⭐.⚡.🧩.🔬.🎨.📊.💬.🔒.🧭.📦.🌍.🧪.📅.✅.🏆.🎵.☕.🌙`.split(`.`),ne=[{id:`gradient:aurora`,label:`Aurora`,style:`linear-gradient(120deg, #4f46e5 0%, #0ea5e9 52%, #14b8a6 100%)`},{id:`gradient:sunset`,label:`Sunset`,style:`linear-gradient(120deg, #fb7185 0%, #f97316 50%, #facc15 100%)`},{id:`gradient:forest`,label:`Forest`,style:`linear-gradient(120deg, #065f46 0%, #10b981 55%, #6ee7b7 100%)`},{id:`gradient:graphite`,label:`Graphite`,style:`linear-gradient(120deg, #0f172a 0%, #334155 55%, #64748b 100%)`},{id:`gradient:lavender`,label:`Lavender`,style:`linear-gradient(120deg, #7c3aed 0%, #c084fc 50%, #f472b6 100%)`},{id:`gradient:sand`,label:`Sand`,style:`linear-gradient(120deg, #e7e5e4 0%, #fcd34d 60%, #fb923c 100%)`},{id:`gradient:ocean`,label:`Ocean`,style:`linear-gradient(120deg, #1d4ed8 0%, #2563eb 45%, #38bdf8 100%)`},{id:`gradient:rose`,label:`Rose`,style:`linear-gradient(120deg, #9f1239 0%, #e11d48 55%, #fda4af 100%)`}];function re(e){if(!e)return null;let t=ne.find(t=>t.id===e);return t?t.style:e.startsWith(`/api/dsh-my-notion/asset?id=`)?`center / cover no-repeat url("${e.replace(/"/g,`%22`)}")`:null}let H=[{id:``,label:`Default`,color:`transparent`},{id:`gray`,label:`Gray`,color:`rgba(148, 163, 184, 0.16)`},{id:`blue`,label:`Blue`,color:`rgba(59, 130, 246, 0.14)`},{id:`green`,label:`Green`,color:`rgba(16, 185, 129, 0.14)`},{id:`amber`,label:`Amber`,color:`rgba(245, 158, 11, 0.15)`},{id:`red`,label:`Red`,color:`rgba(239, 68, 68, 0.13)`},{id:`purple`,label:`Purple`,color:`rgba(139, 92, 246, 0.14)`}],ie=[{id:`blue`,swatch:`#3b82f6`},{id:`gray`,swatch:`#64748b`},{id:`green`,swatch:`#10b981`},{id:`amber`,swatch:`#f59e0b`},{id:`red`,swatch:`#ef4444`},{id:`purple`,swatch:`#8b5cf6`}],ae=[{id:``,label:`Default`,value:``},{id:`gray`,label:`Gray`,value:`#787774`},{id:`brown`,label:`Brown`,value:`#9F6B53`},{id:`orange`,label:`Orange`,value:`#D9730D`},{id:`yellow`,label:`Yellow`,value:`#CB912F`},{id:`green`,label:`Green`,value:`#448361`},{id:`blue`,label:`Blue`,value:`#337EA9`},{id:`purple`,label:`Purple`,value:`#9065B0`},{id:`pink`,label:`Pink`,value:`#C14C8A`},{id:`red`,label:`Red`,value:`#D44C47`}],oe=[{id:``,label:`Default`,value:``},{id:`gray`,label:`Gray`,value:`rgba(155, 154, 151, 0.22)`},{id:`brown`,label:`Brown`,value:`rgba(159, 107, 83, 0.22)`},{id:`orange`,label:`Orange`,value:`rgba(217, 115, 13, 0.22)`},{id:`yellow`,label:`Yellow`,value:`rgba(250, 204, 21, 0.30)`},{id:`green`,label:`Green`,value:`rgba(68, 131, 97, 0.22)`},{id:`blue`,label:`Blue`,value:`rgba(51, 126, 169, 0.22)`},{id:`purple`,label:`Purple`,value:`rgba(144, 101, 176, 0.22)`},{id:`pink`,label:`Pink`,value:`rgba(193, 76, 138, 0.22)`},{id:`red`,label:`Red`,value:`rgba(212, 76, 71, 0.22)`}];function se(e){let t=e.trim();return!t||/\s/.test(t)||/^(javascript|data|vbscript):/i.test(t)?null:/^(https?:\/\/|mailto:|#|\/)/i.test(t)?t:`https://${t}`}let ce=`
:root {
  --mn-accent: var(--dsw-alias-state-business-primary, #4f46e5);
  --mn-accent-soft: color-mix(in srgb, var(--mn-accent) 12%, transparent);
  --mn-ring: 0 0 0 3px color-mix(in srgb, var(--mn-accent) 22%, transparent);
  --mn-ease: cubic-bezier(0.2, 0, 0, 1);
  --mn-ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --mn-dur-1: 120ms;
  --mn-dur-2: 180ms;
  --mn-dur-3: 240ms;
  --mn-radius-sm: 6px;
  --mn-radius-md: 8px;
  --mn-radius-lg: 12px;
  --mn-radius-xl: 16px;
  --mn-shadow-card: 0 1px 2px rgba(15, 23, 42, 0.05), 0 1px 3px rgba(15, 23, 42, 0.04);
  --mn-shadow-card-hover: 0 2px 4px rgba(15, 23, 42, 0.06), 0 10px 24px -8px rgba(15, 23, 42, 0.16);
  --mn-shadow-pop: 0 0 0 0.5px rgba(15, 23, 42, 0.06), 0 4px 12px -2px rgba(15, 23, 42, 0.10), 0 16px 40px -8px rgba(15, 23, 42, 0.22);
  --mn-shadow-modal: 0 0 0 0.5px rgba(15, 23, 42, 0.08), 0 12px 28px -6px rgba(15, 23, 42, 0.18), 0 32px 80px -12px rgba(15, 23, 42, 0.34);
  --mn-scrim: rgba(15, 23, 42, 0.32);
}

@keyframes mn-fade-in { from { opacity: 0; } }
@keyframes mn-pop-in { from { opacity: 0; transform: translateY(-4px); } }
@keyframes mn-modal-in { from { opacity: 0; transform: translateY(8px) scale(0.98); } }
@keyframes mn-slide-in-right { from { opacity: 0; transform: translateX(24px); } }
@keyframes mn-slide-in-left { from { opacity: 0; transform: translateX(-16px); } }
@keyframes mn-toast-in { from { opacity: 0; transform: translate(-50%, 8px); } }

@media (prefers-reduced-motion: reduce) {
  [class^="mn-"], [class*=" mn-"] {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
}
`,le=`
${ce}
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
  -webkit-font-smoothing: antialiased;
}

.mn-db-root * {
  box-sizing: border-box;
}

:where(.mn-db-root, .mn-db-popover, .mn-db-peek-drawer) :is(button, select, a[href], [role="button"]):focus-visible {
  outline: 2px solid color-mix(in srgb, var(--mn-accent) 55%, transparent);
  outline-offset: 1px;
}

:where(.mn-db-table-scroll, .mn-db-board-scroll, .mn-db-gallery-scroll, .mn-db-list-scroll, .mn-db-peek-body, .mn-db-popover) {
  scrollbar-width: thin;
  scrollbar-color: var(--dsh-scrollbar-thumb, rgba(127, 127, 127, 0.35)) transparent;
}

.mn-db-root.fullpage {
  height: 100%;
  padding: 20px 32px 24px;
  background: var(--dsw-alias-bg-base, #ffffff);
}

.mn-db-root.embedded {
  margin: 12px 0;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.09));
  border-radius: var(--mn-radius-lg);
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
  border-radius: var(--mn-radius-sm);
  font-size: 26px;
  line-height: 1.1;
  cursor: pointer;
  flex-shrink: 0;
  color: var(--dsw-alias-label-primary, #1f2329);
  transition: background-color var(--mn-dur-1) var(--mn-ease);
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
  border-radius: var(--mn-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  font-family: inherit;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease), transform var(--mn-dur-1) var(--mn-ease);
}

.mn-db-btn:active:not(:disabled) {
  transform: scale(0.97);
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
  border-radius: var(--mn-radius-sm);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  outline: none;
  font-family: inherit;
  transition: border-color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-db-input:focus,
.mn-db-select:focus {
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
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
  transition: color var(--mn-dur-1) var(--mn-ease), background-color var(--mn-dur-1) var(--mn-ease);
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
  background: var(--mn-accent);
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
  transition: opacity var(--mn-dur-1) var(--mn-ease), background-color var(--mn-dur-1) var(--mn-ease);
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
  border-radius: var(--mn-radius-sm);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  outline: none;
  font-family: inherit;
  transition: width var(--mn-dur-2) var(--mn-ease-out), border-color var(--mn-dur-1) var(--mn-ease), background-color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-db-search-input:focus {
  width: 210px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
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
  border-radius: var(--mn-radius-lg);
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: var(--mn-shadow-pop);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  -webkit-app-region: no-drag;
  app-region: no-drag;
  pointer-events: auto;
  animation: mn-pop-in var(--mn-dur-2) var(--mn-ease-out) backwards;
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
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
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
  border-radius: var(--mn-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  transition: background-color 80ms var(--mn-ease), color 80ms var(--mn-ease);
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
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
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
  color: var(--dsw-alias-label-tertiary, #8f959e);
  cursor: pointer;
  user-select: none;
  flex-shrink: 0;
  overflow: hidden;
  transition: background-color 80ms var(--mn-ease), color 80ms var(--mn-ease);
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
  transition: background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-db-col-resizer:hover,
.mn-db-col-resizer.dragging {
  background: color-mix(in srgb, var(--mn-accent) 45%, transparent);
}

.mn-db-table-row {
  display: flex;
  align-items: stretch;
  height: 36px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  background: var(--dsw-alias-bg-base, #ffffff);
  transition: background-color 80ms var(--mn-ease);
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
  transition: background-color 80ms var(--mn-ease);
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
  transition: background-color 80ms var(--mn-ease), color 80ms var(--mn-ease);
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
  background: color-mix(in srgb, var(--dsw-alias-bg-base, #ffffff) 96%, transparent);
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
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
  flex: 0 1 auto;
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
  flex-shrink: 0;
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
  transition: background-color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease);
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
  border-radius: var(--mn-radius-sm);
  padding: 3px 6px;
  background: color-mix(in srgb, var(--mn-accent) 7%, transparent);
  box-shadow: inset 2px 0 0 var(--mn-accent);
  color: var(--dsw-alias-label-primary, #1f2329);
  text-align: left;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-cal-chip:hover {
  background: color-mix(in srgb, var(--mn-accent) 14%, transparent);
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
  align-items: stretch;
  gap: 12px;
  min-height: 100%;
}

.mn-db-board-col {
  width: 268px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-height: 160px;
  padding: 8px;
  border-radius: var(--mn-radius-lg);
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
  border: 1px solid transparent;
  transition: border-color var(--mn-dur-2) var(--mn-ease), background-color var(--mn-dur-2) var(--mn-ease);
}

.mn-db-board-col.drag-over {
  border-color: var(--mn-accent);
  background: color-mix(in srgb, var(--mn-accent) 5%, var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025)));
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
  font-size: 11.5px;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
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
  border-radius: var(--mn-radius-md);
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: var(--mn-shadow-card);
  cursor: pointer;
  transition: border-color var(--mn-dur-2) var(--mn-ease), box-shadow var(--mn-dur-2) var(--mn-ease), opacity var(--mn-dur-1) var(--mn-ease);
}

@media (hover: hover) {
  .mn-db-board-card:hover {
    border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
    box-shadow: var(--mn-shadow-card-hover);
  }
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
  border-radius: var(--mn-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 12.5px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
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
  box-shadow: var(--mn-shadow-card);
  overflow: hidden;
  cursor: pointer;
  transition: border-color var(--mn-dur-2) var(--mn-ease), box-shadow var(--mn-dur-2) var(--mn-ease), transform var(--mn-dur-2) var(--mn-ease-out);
}

@media (hover: hover) {
  .mn-db-gallery-card:hover {
    border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.18));
    box-shadow: var(--mn-shadow-card-hover);
    transform: translateY(-2px);
  }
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
  transition: border-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-db-gallery-new:hover {
  border-color: var(--mn-accent);
  color: var(--mn-accent);
  background: color-mix(in srgb, var(--mn-accent) 5%, transparent);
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
  transition: background-color 80ms var(--mn-ease);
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
  background: rgba(15, 23, 42, 0.18);
  animation: mn-fade-in var(--mn-dur-2) var(--mn-ease) backwards;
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
  border-left: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  box-shadow: -16px 0 48px -12px rgba(15, 23, 42, 0.24);
  color: var(--dsw-alias-label-primary, #1f2329);
  max-width: 100vw;
  animation: mn-slide-in-right var(--mn-dur-3) var(--mn-ease-out) backwards;
}

.mn-db-peek-resizer {
  position: absolute;
  top: 0;
  left: -3px;
  bottom: 0;
  width: 6px;
  cursor: col-resize;
  z-index: 20;
  transition: background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-db-peek-resizer:hover,
.mn-db-peek-resizer.dragging {
  background: color-mix(in srgb, var(--mn-accent) 45%, transparent);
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
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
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

.mn-main.mn-embedded-peek .mn-title-input {
  font-size: 26px;
}

/* ---- Phase 4: AI Autofill Column ---------------------------------------- */

.mn-db-ai-cell {
  gap: 6px;
  justify-content: space-between;
}

.mn-db-ai-busy {
  opacity: 0.78;
  animation: mn-pulse 1.2s ease-in-out infinite;
}

.mn-db-ai-trigger-btn {
  appearance: none;
  border: 1px solid color-mix(in srgb, var(--mn-accent, #4f46e5) 35%, transparent);
  cursor: pointer;
  font-size: 11.5px;
  transition: background-color 120ms, opacity 120ms;
}

.mn-db-ai-trigger-btn:hover {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 18%, transparent);
}

.mn-db-ai-regen-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--mn-accent, #4f46e5);
  width: 22px;
  height: 22px;
  border-radius: 5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  cursor: pointer;
  opacity: 0;
  flex-shrink: 0;
  transition: opacity 120ms, background-color 120ms;
}

.mn-db-ai-cell:hover .mn-db-ai-regen-btn,
.mn-db-ai-regen-btn:focus-visible {
  opacity: 0.9;
}

.mn-db-ai-regen-btn:hover {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 12%, transparent);
  opacity: 1;
}

.mn-db-th-ai-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--mn-accent, #4f46e5);
  width: 20px;
  height: 20px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  cursor: pointer;
  margin-left: auto;
  opacity: 0.72;
  flex-shrink: 0;
}

.mn-db-th-ai-btn:hover:not(:disabled) {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 12%, transparent);
  opacity: 1;
}

.mn-db-ai-config {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mn-db-ai-sources {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 110px;
  overflow-y: auto;
  padding: 2px 0;
}

.mn-db-ai-check {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  cursor: pointer;
}

.mn-db-ai-batch-row {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  padding-top: 2px;
}
`,ue=`dsh-my-notion-database`;function de(){if(typeof document>`u`)return;let e=document.querySelector(`style[data-plugin="${ue}"]`);if(e){e.textContent!==le&&(e.textContent=le);return}let t=document.createElement(`style`);t.dataset.plugin=ue,t.textContent=le,document.head.appendChild(t)}let fe=[`default`,`gray`,`brown`,`orange`,`yellow`,`green`,`blue`,`purple`,`pink`,`red`],pe={title:{icon:`Aa`,label:`Title`,editable:!0},text:{icon:`≡`,label:`Text`,editable:!0},number:{icon:`#`,label:`Number`,editable:!0},select:{icon:`▾`,label:`Select`,editable:!0},multi_select:{icon:`⋮`,label:`Multi-select`,editable:!0},status:{icon:`◔`,label:`Status`,editable:!0},date:{icon:`📅`,label:`Date`,editable:!0},checkbox:{icon:`☑`,label:`Checkbox`,editable:!0},url:{icon:`🔗`,label:`URL`,editable:!0},relation:{icon:`↗`,label:`Relation`,editable:!0},created_time:{icon:`◷`,label:`Created time`,editable:!1},updated_time:{icon:`↻`,label:`Updated time`,editable:!1},ai_autofill:{icon:`✦`,label:`AI autofill`,editable:!1},formula:{icon:`ƒx`,label:`Formula`,editable:!1},rollup:{icon:`∑`,label:`Rollup`,editable:!1}};function me(e,t){let n=pe[e].label;return t?t(`db.propType.${e}`):n}function he(e=`id`){let t=Math.random().toString(36).slice(2,9);return`${e}_${Date.now().toString(36)}_${t}`}function ge(e){let t=e.trim();if(!t)return null;try{let e=new URL(t,`https://example.invalid`);return e.protocol===`http:`||e.protocol===`https:`||e.protocol===`mailto:`?t.startsWith(`http://`)||t.startsWith(`https://`)||t.startsWith(`mailto:`)?t:`https://${t}`:null}catch{return null}}function _e(e){if(typeof e==`number`&&Number.isFinite(e)){let t=new Date(e);return Number.isNaN(t.getTime())?``:t.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})}if(typeof e==`string`&&e.trim()){let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})}return``}function ve(e){let t=e&&typeof e==`object`&&!Array.isArray(e)&&`start`in e?e.start:e;if(typeof t!=`string`||!t.trim())return``;let n=t.trim(),r=/^(\d{4})-(\d{2})-(\d{2})/.exec(n);if(r)return`${r[1]}-${r[2]}-${r[3]}`;let i=new Date(n);return Number.isNaN(i.getTime())?n:i.toISOString().slice(0,10)}function ye(e){if(e&&typeof e==`object`&&!Array.isArray(e)&&`start`in e){let t=ve(e.start);if(!t)return``;let n=`end`in e?ve(e.end):``;return n?`${t} → ${n}`:t}return ve(e)}function be(e,t=`plain`){if(e==null||e===``)return``;let n=typeof e==`number`?e:Number(e);if(!Number.isFinite(n))return String(e);if(t===`percent`)return`${Number((n*100).toFixed(2))}%`;if(t===`currency`)try{return new Intl.NumberFormat(void 0,{style:`currency`,currency:`USD`,maximumFractionDigits:2}).format(n)}catch{return`$${n.toLocaleString()}`}return n.toLocaleString()}function xe(e){switch(e){case`formula`:case`rollup`:case`number`:return[`eq`,`neq`,`gt`,`gte`,`lt`,`lte`,`is_empty`,`is_not_empty`];case`checkbox`:return[`eq`,`neq`];case`select`:case`status`:return[`eq`,`neq`,`is_empty`,`is_not_empty`];case`multi_select`:case`relation`:return[`has`,`not_has`,`is_empty`,`is_not_empty`];case`date`:case`created_time`:case`updated_time`:return[`eq`,`neq`,`gt`,`gte`,`lt`,`lte`,`is_empty`,`is_not_empty`];default:return[`contains`,`not_contains`,`eq`,`neq`,`is_empty`,`is_not_empty`]}}function Se(e,t){if(e==null||e===``)return{text:`—`,empty:!0,error:!1};if(typeof e==`string`&&e.startsWith(`#ERR:`))return{text:e,empty:!1,error:!0};if(typeof e==`number`)return{text:be(e,t),empty:!1,error:!1};if(typeof e==`boolean`)return{text:e?`✓`:`✗`,empty:!1,error:!1};if(e instanceof Date){let t=Number.isNaN(e.getTime())?``:e.toISOString();return t?{text:ye(t),empty:!1,error:!1}:{text:`—`,empty:!0,error:!1}}if(Array.isArray(e)){let n=e.map(e=>Se(e,t)).filter(e=>!e.empty).map(e=>e.text);return n.length>0?{text:n.join(`, `),empty:!1,error:!1}:{text:`—`,empty:!0,error:!1}}if(typeof e==`object`){if(`start`in e){let t=e.start;if(typeof t==`string`&&t.trim())return{text:ye(t),empty:!1,error:!1}}try{return{text:JSON.stringify(e),empty:!1,error:!1}}catch{return{text:String(e),empty:!1,error:!1}}}let n=String(e);return/^\d{4}-\d{2}-\d{2}/.test(n)?{text:ye(n),empty:!1,error:!1}:{text:n,empty:!1,error:!1}}function Ce(e,t){if(t)return t(`db.filterOp.${e}`);switch(e){case`eq`:return`is`;case`neq`:return`is not`;case`contains`:return`contains`;case`not_contains`:return`does not contain`;case`gt`:return`>`;case`gte`:return`≥`;case`lt`:return`<`;case`lte`:return`≤`;case`is_empty`:return`is empty`;case`is_not_empty`:return`is not empty`;case`has`:return`has`;case`not_has`:return`does not have`}}function we(e){return e?.color??`default`}function Te(e){return Array.isArray(e)?e.filter(e=>typeof e==`string`&&e.trim().length>0):typeof e==`string`&&e.trim()?[e.trim()]:[]}function U(e){return Array.isArray(e)?e.filter(e=>typeof e==`string`&&e.trim().length>0):typeof e==`string`&&e.trim()?[e.trim()]:[]}function Ee(e){let t=[`blue`,`green`,`yellow`,`orange`,`purple`,`pink`,`red`,`gray`,`brown`];return t[e%t.length]}function De({anchorEl:e,minWidth:t=220,maxWidth:n=340,onClose:r,children:i}){let a=(0,f.useRef)(null),[o,s]=(0,f.useState)({left:0,top:0}),c=(0,f.useCallback)(()=>{if(!e)return;let n=e.getBoundingClientRect(),r=a.current,i=r?.offsetWidth??t,o=r?.offsetHeight??260,c=window.innerWidth,l=window.innerHeight,u=n.left,d=n.bottom+4;u+i>c-12&&(u=Math.max(12,c-i-12)),u<12&&(u=12),d+o>l-12&&n.top-o-4>12?d=n.top-o-4:d+o>l-12&&(d=Math.max(12,l-o-12)),s({left:u,top:d})},[e,t]);return(0,f.useLayoutEffect)(()=>{c()},[c]),(0,f.useEffect)(()=>{let t=t=>{let n=t.target;n&&(a.current?.contains(n)||e?.contains(n)||r())},n=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),r())},i=()=>c();return document.addEventListener(`mousedown`,t),document.addEventListener(`keydown`,n,!0),window.addEventListener(`resize`,i),()=>{document.removeEventListener(`mousedown`,t),document.removeEventListener(`keydown`,n,!0),window.removeEventListener(`resize`,i)}},[e,r,c]),!e||typeof document>`u`?null:(0,p.createPortal)((0,m.jsx)(`div`,{ref:a,className:`mn-db-popover`,style:{left:o.left,top:o.top,minWidth:t,maxWidth:n},onMouseDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:i}),document.body)}function Oe({property:e,row:t,value:n,compact:r=!1,readOnly:i=!1,showOpenButton:a=!1,relationTargets:o=[],onChange:s,onCreateOption:c,onOpenRow:l,onTriggerAiAutofill:u,aiGenerating:d=!1,t:p}){let h=(e,t,n)=>p?p(e,n):t,g=(0,f.useRef)(null),[_,v]=(0,f.useState)(!1),[y,b]=(0,f.useState)(!1),[x,S]=(0,f.useState)(``),[C,w]=(0,f.useState)(``),[T,E]=(0,f.useState)(!1),[D,O]=(0,f.useState)(``),[k,j]=(0,f.useState)([]),[M,N]=(0,f.useState)(!1),P=i||e.type===`created_time`||e.type===`updated_time`||e.type===`formula`||e.type===`rollup`,F=(0,f.useCallback)(()=>{b(!1),w(``),O(``)},[]);(0,f.useEffect)(()=>{if(!y||e.type!==`relation`||!e.relationDatabaseId)return;let t=new AbortController,n=window.setTimeout(async()=>{N(!0);try{let n=(await A.get({databaseId:e.relationDatabaseId,search:D.trim()||void 0,limit:30},t.signal)).rows.map(e=>({pageId:e.pageId,title:e.title||h(`page.untitled`,`Untitled`),icon:e.icon,databaseId:e.databaseId}));j(n)}catch{}finally{t.signal.aborted||N(!1)}},180);return()=>{window.clearTimeout(n),t.abort()}},[y,e.type,e.relationDatabaseId,D]);let I=(0,f.useMemo)(()=>{let e=new Map;for(let t of o)e.set(t.pageId,t);for(let t of k)e.set(t.pageId,t);return Array.from(e.values())},[o,k]),L=(0,f.useMemo)(()=>{let e=D.trim().toLowerCase();return e?I.filter(t=>(t.title||``).toLowerCase().includes(e)):I},[I,D]),R=e.options??[],z=(0,f.useMemo)(()=>{let e=C.trim().toLowerCase();return e?R.filter(t=>t.label.toLowerCase().includes(e)):R},[R,C]),B=(0,f.useMemo)(()=>{let e=C.trim();return!e||!c?!1:!R.some(t=>t.label.toLowerCase()===e.toLowerCase())},[C,c,R]),V=()=>{if(v(!1),e.type===`number`){let e=x.trim();if(!e){n!=null&&n!==``&&s(null);return}let t=Number(e);Number.isFinite(t)&&t!==n&&s(t)}else if(e.type===`title`){let e=x.trim();e!==(t.title||``)&&s(e)}else x!==(typeof n==`string`?n:``)&&s(x)},ee=async t=>{let r=C.trim();if(r&&c&&!T){E(!0);try{let i=Ee(R.length),a=await c(e.id,r,i);if(a){if(t===`single`)s(a.id),F();else{let e=U(n);e.includes(a.id)||s([...e,a.id]),w(``)}}}finally{E(!1)}}};if(_&&!P)return e.type===`date`?(0,m.jsx)(`div`,{ref:g,className:`mn-db-cell${r?` compact`:``}`,onClick:e=>e.stopPropagation(),children:(0,m.jsx)(`input`,{type:`date`,className:`mn-db-cell-input`,autoFocus:!0,value:ve(n),onChange:e=>{s(e.target.value||null),v(!1)},onBlur:()=>v(!1),onKeyDown:e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),v(!1))}})}):(0,m.jsx)(`div`,{ref:g,className:`mn-db-cell${r?` compact`:``}`,onClick:e=>e.stopPropagation(),children:(0,m.jsx)(`input`,{type:e.type===`number`?`number`:e.type===`url`?`url`:`text`,step:e.type===`number`?`any`:void 0,className:`mn-db-cell-input${e.type===`number`?` num`:``}`,autoFocus:!0,value:x,onChange:e=>S(e.target.value),onBlur:V,onKeyDown:e=>{e.key===`Enter`&&!e.nativeEvent.isComposing?(e.preventDefault(),V()):e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),v(!1))}})});if(e.type===`title`){let e=typeof n==`string`?n:t.title;return(0,m.jsxs)(`div`,{ref:g,className:`mn-db-cell${r?` compact`:``}${P?` readonly`:``}`,onClick:t=>{r||P||(t.stopPropagation(),S(e||``),v(!0))},children:[t.icon&&(0,m.jsx)(`span`,{style:{fontSize:r?13:14,flexShrink:0},children:t.icon}),(0,m.jsx)(`span`,{className:`mn-db-cell-text title${e?``:` muted`}`,children:e||h(`page.untitled`,`Untitled`)}),a&&l&&(0,m.jsx)(`button`,{type:`button`,className:`mn-db-cell-open-btn`,onClick:e=>{e.stopPropagation(),l(t.pageId,`peek`)},children:h(`db.open`,`Open`)})]})}if(e.type===`formula`||e.type===`rollup`){let t=e.type===`rollup`&&(e.rollupFunction===`percent_empty`||e.rollupFunction===`percent_not_empty`)&&typeof n==`number`&&Number.isFinite(n)?{text:`${n}%`,empty:!1,error:!1}:Se(n,e.numberFormat);return(0,m.jsx)(`div`,{ref:g,className:`mn-db-cell readonly${r?` compact`:``}`,title:t.error?t.text:void 0,children:(0,m.jsx)(`span`,{className:`mn-db-cell-text${t.empty?` muted`:``}`,style:t.error?{color:`#dc2626`,fontSize:12.5}:{fontSize:12.5},children:t.text})})}if(e.type===`checkbox`){let e=!!n;return(0,m.jsx)(`div`,{ref:g,className:`mn-db-cell${r?` compact`:``}${P?` readonly`:``}`,onClick:t=>{t.stopPropagation(),P||s(!e)},children:(0,m.jsx)(`input`,{type:`checkbox`,className:`mn-db-checkbox`,checked:e,disabled:P,onChange:e=>{e.stopPropagation(),P||s(e.target.checked)}})})}if(e.type===`number`){let t=be(n,e.numberFormat);return(0,m.jsx)(`div`,{ref:g,className:`mn-db-cell${r?` compact`:``}${P?` readonly`:``}`,onClick:e=>{P||r||(e.stopPropagation(),S(n==null?``:String(n)),v(!0))},children:(0,m.jsx)(`span`,{className:`mn-db-cell-text num${t?``:` muted`}`,children:t})})}if(e.type===`url`){let e=typeof n==`string`?n.trim():``,t=e?ge(e):null;return(0,m.jsx)(`div`,{ref:g,className:`mn-db-cell${r?` compact`:``}${P?` readonly`:``}`,onClick:t=>{P||r||(t.stopPropagation(),S(e),v(!0))},children:e?(0,m.jsx)(`div`,{className:`mn-db-url-wrap`,children:t?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`a`,{href:t,target:`_blank`,rel:`noopener noreferrer`,className:`mn-db-url-link`,onClick:e=>e.stopPropagation(),children:e.replace(/^https?:\/\//,``)}),(0,m.jsx)(`a`,{href:t,target:`_blank`,rel:`noopener noreferrer`,className:`mn-db-url-ext`,title:h(`db.cell.openLink`,`Open link`),onClick:e=>e.stopPropagation(),children:`↗`})]}):(0,m.jsx)(`span`,{className:`mn-db-cell-text`,children:e})}):(0,m.jsx)(`span`,{className:`mn-db-cell-text muted`})})}if(e.type===`date`){let e=ye(n);return(0,m.jsx)(`div`,{ref:g,className:`mn-db-cell${r?` compact`:``}${P?` readonly`:``}`,onClick:e=>{P||r||(e.stopPropagation(),v(!0))},children:(0,m.jsx)(`span`,{className:`mn-db-cell-text${e?``:` muted`}`,children:e})})}if(e.type===`select`||e.type===`status`){let t=e.type===`status`,i=typeof n==`string`?n:``,a=R.find(e=>e.id===i||e.label===i)??null,o=e.statusGroups??[],c=new Set(o.flatMap(e=>e.optionIds)),l=z.filter(e=>!c.has(e.id));return(0,m.jsxs)(`div`,{ref:g,className:`mn-db-cell${r?` compact`:``}${P?` readonly`:``}`,onClick:e=>{P||r||(e.stopPropagation(),b(!0))},children:[a?(0,m.jsxs)(`span`,{className:`mn-db-pill${t?` status`:``}`,"data-db-color":we(a),children:[t&&(0,m.jsx)(`span`,{className:`mn-db-status-dot`,"data-db-color":we(a)}),(0,m.jsx)(`span`,{children:a.label})]}):i?(0,m.jsx)(`span`,{className:`mn-db-pill${t?` status`:``}`,"data-db-color":`default`,children:i}):null,y&&(0,m.jsxs)(De,{anchorEl:g.current,minWidth:210,maxWidth:280,onClose:F,children:[(0,m.jsx)(`input`,{type:`text`,className:`mn-db-input`,style:{width:`100%`,marginBottom:6},placeholder:h(`db.cell.searchOrCreateOption`,`Search or create option…`),autoFocus:!0,value:C,onChange:e=>w(e.target.value),onKeyDown:e=>{e.key===`Enter`&&B&&(e.preventDefault(),ee(`single`))}}),i&&(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-menu-item`,onClick:()=>{s(null),F()},children:[(0,m.jsx)(`span`,{style:{opacity:.6},children:`✕`}),` `,h(`db.cell.clearSelection`,`Clear selection`)]}),t&&o.length>0&&!C.trim()?o.map(e=>{let t=e.optionIds.map(e=>R.find(t=>t.id===e)).filter(e=>!!e);return t.length===0?null:(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-label`,children:e.label}),t.map(e=>(0,m.jsx)(`button`,{type:`button`,className:`mn-db-menu-item${a?.id===e.id?` active`:``}`,onClick:()=>{s(e.id),F()},children:(0,m.jsxs)(`span`,{className:`mn-db-pill status`,"data-db-color":e.color,children:[(0,m.jsx)(`span`,{className:`mn-db-status-dot`,"data-db-color":e.color}),e.label]})},e.id))]},e.id)}):null,(t&&o.length>0&&!C.trim()?l:z).map(e=>(0,m.jsx)(`button`,{type:`button`,className:`mn-db-menu-item${a?.id===e.id?` active`:``}`,onClick:()=>{s(e.id),F()},children:(0,m.jsxs)(`span`,{className:`mn-db-pill${t?` status`:``}`,"data-db-color":e.color,children:[t&&(0,m.jsx)(`span`,{className:`mn-db-status-dot`,"data-db-color":e.color}),e.label]})},e.id)),B&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-sep`}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-menu-item`,disabled:T,onClick:()=>void ee(`single`),children:[(0,m.jsx)(`span`,{children:`+`}),(0,m.jsx)(`span`,{children:h(`db.cell.createOption`,`Create "${C.trim()}"`,{label:C.trim()})})]})]}),z.length===0&&!B&&(0,m.jsx)(`div`,{style:{padding:`6px 8px`,opacity:.6,fontSize:12},children:h(`db.cell.noOptions`,`No options`)})]})]})}if(e.type===`multi_select`){let e=U(n),t=t=>{e.includes(t)?s(e.filter(e=>e!==t)):s([...e,t])};return(0,m.jsxs)(`div`,{ref:g,className:`mn-db-cell${r?` compact`:``}${P?` readonly`:``}`,onClick:e=>{P||r||(e.stopPropagation(),b(!0))},children:[(0,m.jsx)(`div`,{className:`mn-db-pill-group`,children:e.map(e=>{let t=R.find(t=>t.id===e||t.label===e);return(0,m.jsx)(`span`,{className:`mn-db-pill`,"data-db-color":we(t),children:t?t.label:e},e)})}),y&&(0,m.jsxs)(De,{anchorEl:g.current,minWidth:220,maxWidth:300,onClose:F,children:[(0,m.jsx)(`input`,{type:`text`,className:`mn-db-input`,style:{width:`100%`,marginBottom:6},placeholder:h(`db.cell.searchOrCreateTag`,`Search or create tag…`),autoFocus:!0,value:C,onChange:e=>w(e.target.value),onKeyDown:e=>{e.key===`Enter`&&B&&(e.preventDefault(),ee(`multi`))}}),z.map(n=>{let r=e.includes(n.id)||e.includes(n.label);return(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-menu-item${r?` active`:``}`,onClick:()=>t(n.id),children:[(0,m.jsx)(`span`,{style:{width:14,textAlign:`center`,fontSize:11},children:r?`✓`:``}),(0,m.jsx)(`span`,{className:`mn-db-pill`,"data-db-color":n.color,children:n.label})]},n.id)}),B&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-sep`}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-menu-item`,disabled:T,onClick:()=>void ee(`multi`),children:[(0,m.jsx)(`span`,{children:`+`}),(0,m.jsx)(`span`,{children:h(`db.cell.createOption`,`Create "${C.trim()}"`,{label:C.trim()})})]})]}),e.length>0&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-sep`}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-menu-item`,onClick:()=>s([]),children:h(`db.cell.clearAll`,`Clear all`)})]})]})]})}if(e.type===`relation`){let t=Te(n),i=e=>{t.includes(e)?s(t.filter(t=>t!==e)):s([...t,e])};return(0,m.jsxs)(`div`,{ref:g,className:`mn-db-cell${r?` compact`:``}${P?` readonly`:``}`,onClick:e=>{P||r||(e.stopPropagation(),b(!0))},children:[(0,m.jsx)(`div`,{className:`mn-db-pill-group`,children:t.map(e=>{let t=I.find(t=>t.pageId===e);return(0,m.jsxs)(`span`,{className:`mn-db-pill relation`,title:t?.title||e,onClick:t=>{r&&l&&(t.stopPropagation(),l(e,`peek`))},children:[(0,m.jsx)(`span`,{children:t?.icon||`📄`}),(0,m.jsx)(`span`,{children:t?.title||e.slice(0,8)})]},e)})}),y&&(0,m.jsx)(De,{anchorEl:g.current,minWidth:250,maxWidth:320,onClose:F,children:e.relationDatabaseId?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`input`,{type:`text`,className:`mn-db-input`,style:{width:`100%`,marginBottom:6},placeholder:h(`db.cell.searchTargetPages`,`Search target pages…`),autoFocus:!0,value:D,onChange:e=>O(e.target.value)}),M&&(0,m.jsx)(`div`,{style:{padding:`4px 8px`,opacity:.6,fontSize:11.5},children:h(`db.cell.searching`,`Searching…`)}),(0,m.jsxs)(`div`,{style:{maxHeight:220,overflowY:`auto`},children:[L.map(e=>{let n=t.includes(e.pageId);return(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-menu-item${n?` active`:``}`,onClick:()=>i(e.pageId),children:[(0,m.jsx)(`span`,{style:{width:14,textAlign:`center`,fontSize:11},children:n?`✓`:``}),(0,m.jsx)(`span`,{children:e.icon||`📄`}),(0,m.jsx)(`span`,{style:{flex:1,overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`},children:e.title||h(`page.untitled`,`Untitled`)})]},e.pageId)}),!M&&L.length===0&&(0,m.jsx)(`div`,{style:{padding:`6px 8px`,opacity:.6,fontSize:12},children:h(`db.cell.noMatchingRows`,`No matching rows`)})]})]}):(0,m.jsx)(`div`,{style:{padding:`6px 8px`,opacity:.7,fontSize:12},children:h(`db.cell.noRelationTarget`,`No target database configured. Open Properties to link a database.`)})})]})}if(e.type===`created_time`||e.type===`updated_time`){let i=_e(n??(e.type===`created_time`?t.createdAt:t.updatedAt));return(0,m.jsx)(`div`,{ref:g,className:`mn-db-cell readonly${r?` compact`:``}`,children:(0,m.jsx)(`span`,{className:`mn-db-cell-text muted`,style:{fontSize:12},children:i})})}if(e.type===`ai_autofill`){let a=typeof n==`string`&&n.trim()?n:null;return d?(0,m.jsx)(`div`,{ref:g,className:`mn-db-cell readonly${r?` compact`:``}`,children:(0,m.jsxs)(`span`,{className:`mn-db-pill ai mn-db-ai-busy`,children:[`✦ `,h(`db.aiAutofill.generating`,`Generating…`)]})}):_&&!i&&!r?(0,m.jsx)(`div`,{ref:g,className:`mn-db-cell editing`,onClick:e=>e.stopPropagation(),children:(0,m.jsx)(`input`,{type:`text`,className:`mn-db-cell-input`,autoFocus:!0,value:x,onChange:e=>S(e.target.value),onBlur:()=>{v(!1),x!==(a??``)&&s(x)},onKeyDown:e=>{e.key===`Enter`&&!e.nativeEvent.isComposing?(e.preventDefault(),v(!1),x!==(a??``)&&s(x)):e.key===`Escape`&&v(!1)}})}):(0,m.jsx)(`div`,{ref:g,className:`mn-db-cell mn-db-ai-cell${r?` compact`:``}${i?` readonly`:``}`,onClick:e=>{i||r||!a||(e.stopPropagation(),S(a),v(!0))},children:a?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`span`,{className:`mn-db-cell-text`,style:{fontSize:12.5},title:a,children:a}),u&&!i&&!r&&(0,m.jsx)(`button`,{type:`button`,className:`mn-db-ai-regen-btn`,title:h(`db.aiAutofill.regenerate`,`Regenerate with AI`),onClick:n=>{n.stopPropagation(),u(t,e)},children:`✦`})]}):u&&!i&&!r?(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-pill ai mn-db-ai-trigger-btn`,title:h(`db.aiAutofill.generate`,`Generate with AI`),onClick:n=>{n.stopPropagation(),u(t,e)},children:[`✦ `,h(`db.aiAutofill.generateShort`,`Generate`)]}):(0,m.jsxs)(`span`,{className:`mn-db-pill ai`,children:[`✦ `,h(`db.propType.ai_autofill`,`AI autofill`)]})})}let te=typeof n==`string`?n:n==null?``:String(n);return(0,m.jsx)(`div`,{ref:g,className:`mn-db-cell${r?` compact`:``}${P?` readonly`:``}`,onClick:e=>{P||r||(e.stopPropagation(),S(te),v(!0))},children:(0,m.jsx)(`span`,{className:`mn-db-cell-text${te?``:` muted`}`,children:te})})}let ke=`__none__`;function Ae({schema:e,view:t,rows:n,totalCount:r,hasMore:i,loadingMore:a,groupCounts:o={},relationTargets:s={},onLoadMore:c,onMoveCard:l,onCreateRowInGroup:u,onUpdateCell:d,onCreateOption:p,onOpenRow:h,onAddStatusProperty:g,t:_}){let v=(e,t,n)=>_?_(e,n):t,[y,b]=(0,f.useState)(null),[x,S]=(0,f.useState)(null),[C,w]=(0,f.useState)(null),T=(0,f.useMemo)(()=>[...e.properties].sort((e,t)=>e.sortOrder-t.sortOrder),[e.properties]),E=(0,f.useMemo)(()=>{let e=t?.config?.groupByPropertyId;if(e){let t=T.find(t=>t.id===e&&(t.type===`status`||t.type===`select`));if(t)return t}return T.find(e=>e.type===`status`)??T.find(e=>e.type===`select`)??null},[T,t?.config?.groupByPropertyId]),D=(0,f.useMemo)(()=>{let e=t?.config?.cardPropertyIds;return e&&e.length>0?e.map(e=>T.find(t=>t.id===e)).filter(e=>!!e&&e.type!==`title`):T.filter(e=>e.type!==`title`&&e.id!==E?.id).slice(0,3)},[T,t?.config?.cardPropertyIds,E?.id]),O=(0,f.useMemo)(()=>{if(!E)return[];let e=E.type===`status`,t=E.options??[],n=t;if(e&&E.statusGroups&&E.statusGroups.length>0){let e=new Set,r=[];for(let n of E.statusGroups)for(let i of n.optionIds){let n=t.find(e=>e.id===i);n&&!e.has(n.id)&&(e.add(n.id),r.push(n))}for(let n of t)e.has(n.id)||r.push(n);n=r}let r=n.map(t=>({key:t.id,label:t.label,color:we(t),value:t.id,isStatus:e}));return r.push({key:ke,label:e?v(`db.board.noStatus`,`No status`):v(`db.board.noValue`,`No value`),color:`gray`,value:null,isStatus:e}),r},[E,_]),k=(0,f.useMemo)(()=>{let e=new Map;for(let t of O)e.set(t.key,[]);if(!E)return e;let t=E.options??[];for(let r of n){let n=r.properties[E.id],i=typeof n==`string`?n:``,a=t.find(e=>e.id===i||e.label===i),o=a?a.id:ke;(e.get(o)??e.get(ke)).push(r)}return e},[O,E,n]);if(!E)return(0,m.jsxs)(`div`,{className:`mn-db-empty`,children:[(0,m.jsx)(`div`,{children:v(`db.board.requiresGroupProp`,`Board view requires a status or select property to group columns.`)}),g&&(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn primary sm`,onClick:g,children:v(`db.board.addStatusProp`,`+ Add status property`)})]});let A=(e,t)=>{if(e.value!==null&&typeof o[e.value]==`number`)return o[e.value];if(e.value===null){if(typeof o[ke]==`number`)return o[ke];if(typeof o[``]==`number`)return o[``];if(typeof o.null==`number`)return o.null}return t},j=()=>{b(null),S(null),w(null)},M=(e,t,n)=>{e.preventDefault(),e.stopPropagation();let r=e.dataTransfer.getData(`text/plain`)||y,i=C?.pageId===n.pageId?C.position:`after`;if(j(),!r||r===n.pageId)return;let a=(k.get(t.key)??[]).filter(e=>e.pageId!==r),o=a.findIndex(e=>e.pageId===n.pageId),s=i===`before`?o>0?a[o-1].pageId:null:n.pageId;l(r,{beforePageId:i===`before`?n.pageId:o>=0&&o<a.length-1?a[o+1].pageId:null,afterPageId:s,groupPropertyId:E.id,groupValue:t.value})},N=(e,t)=>{e.preventDefault();let n=e.dataTransfer.getData(`text/plain`)||y;if(j(),!n)return;let r=(k.get(t.key)??[]).filter(e=>e.pageId!==n),i=r[r.length-1]??null;l(n,{beforePageId:null,afterPageId:i?i.pageId:null,groupPropertyId:E.id,groupValue:t.value})};return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`mn-db-board-scroll`,children:(0,m.jsx)(`div`,{className:`mn-db-board`,children:O.map(e=>{let t=k.get(e.key)??[],n=A(e,t.length),r=x===e.key;return(0,m.jsxs)(`div`,{className:`mn-db-board-col${r?` drag-over`:``}`,onDragOver:t=>{t.preventDefault(),t.dataTransfer.dropEffect=`move`,S(e.key),w(null)},onDragLeave:t=>{t.currentTarget.contains(t.relatedTarget)||S(t=>t===e.key?null:t)},onDrop:t=>N(t,e),children:[(0,m.jsxs)(`div`,{className:`mn-db-board-col-head`,children:[(0,m.jsxs)(`div`,{className:`mn-db-board-col-title`,children:[(0,m.jsxs)(`span`,{className:`mn-db-pill${e.isStatus?` status`:``}`,"data-db-color":e.color,children:[e.isStatus&&(0,m.jsx)(`span`,{className:`mn-db-status-dot`,"data-db-color":e.color}),(0,m.jsx)(`span`,{children:e.label})]}),(0,m.jsx)(`span`,{className:`mn-db-board-count`,children:n})]}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,title:v(`db.board.newInGroup`,`New in ${e.label}`,{group:e.label}),onClick:()=>u(E.id,e.value),children:`+`})]}),(0,m.jsx)(`div`,{className:`mn-db-board-cards`,children:t.map(t=>{let n=y===t.pageId,r=C?.pageId===t.pageId?C.position===`before`?` drop-before`:` drop-after`:``;return(0,m.jsxs)(`div`,{className:`mn-db-board-card${n?` dragging`:``}${r}`,draggable:!0,onDragStart:e=>{e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t.pageId),b(t.pageId)},onDragEnd:j,onDragOver:n=>{n.preventDefault(),n.stopPropagation(),n.dataTransfer.dropEffect=`move`,S(e.key);let r=n.currentTarget.getBoundingClientRect(),i=n.clientY<r.top+r.height/2?`before`:`after`;w({pageId:t.pageId,position:i})},onDrop:n=>M(n,e,t),onClick:()=>h(t.pageId,`peek`),children:[(0,m.jsxs)(`div`,{className:`mn-db-card-title`,children:[t.icon&&(0,m.jsx)(`span`,{style:{flexShrink:0},children:t.icon}),(0,m.jsx)(`span`,{children:t.title||v(`page.untitled`,`Untitled`)})]}),D.length>0&&(0,m.jsx)(`div`,{className:`mn-db-card-props`,children:D.map(e=>{let n=t.properties[e.id];return(n==null||n===``||Array.isArray(n)&&n.length===0)&&e.type!==`checkbox`?null:(0,m.jsx)(`div`,{className:`mn-db-card-prop-item`,children:(0,m.jsx)(Oe,{property:e,row:t,value:n,compact:!0,readOnly:e.type!==`checkbox`,relationTargets:e.type===`relation`?s[e.id]:void 0,onChange:n=>d(t,e,n),onCreateOption:p,onOpenRow:h,t:_})},e.id)})})]},t.pageId)})}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-board-new-btn`,onClick:()=>u(E.id,e.value),children:[(0,m.jsx)(`span`,{children:`+`}),(0,m.jsx)(`span`,{children:v(`db.toolbar.new`,`New`)})]})]},e.key)})})}),(0,m.jsxs)(`div`,{className:`mn-db-status-bar`,children:[(0,m.jsx)(`span`,{children:n.length<r?v(`db.rowsShowing`,`Showing ${n.length.toLocaleString()} of ${r.toLocaleString()} rows`,{shown:n.length.toLocaleString(),total:r.toLocaleString()}):v(r===1?`db.rowCountOne`:`db.rowCountMany`,`${r.toLocaleString()} ${r===1?`row`:`rows`}`,{total:r.toLocaleString()})}),i&&(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm outline`,disabled:a,onClick:c,children:a?v(`common.loading`,`Loading…`):v(`db.loadMore`,`Load more`)})]})]})}let W=[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`];function je(e){return`${String(e.getFullYear()).padStart(4,`0`)}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function Me(e){if(e==null)return null;if(Array.isArray(e))return Me(e[0]);if(e instanceof Date)return Number.isNaN(e.getTime())?null:je(e);if(typeof e==`number`){if(!Number.isFinite(e))return null;let t=new Date(e);return Number.isNaN(t.getTime())?null:je(t)}if(typeof e==`object`&&`start`in e)return Me(e.start);if(typeof e==`string`){let t=e.trim();if(!t)return null;let n=/^(\d{4})-(\d{2})-(\d{2})/.exec(t);if(n){let e=Number(n[1]),t=Number(n[2]),r=Number(n[3]);if(t>=1&&t<=12&&r>=1&&r<=31)return`${String(e).padStart(4,`0`)}-${String(t).padStart(2,`0`)}-${String(r).padStart(2,`0`)}`}if(/^-?\d+(?:\.\d+)?$/.test(t))return Me(Number(t));let r=new Date(t);return Number.isNaN(r.getTime())?null:je(r)}return null}function Ne(e){let t=e.getFullYear(),n=e.getMonth(),r=new Date(t,n,1),i=new Date(t,n+1,0).getDate(),a=r.getDay(),o=Math.ceil((a+i)/7)*7,s=Math.max(35,Math.min(42,o)),c=new Date(t,n,1-a),l=[];for(let e=0;e<s;e+=1){let r=new Date(c.getFullYear(),c.getMonth(),c.getDate()+e);l.push({key:je(r),date:r,inMonth:r.getFullYear()===t&&r.getMonth()===n})}return l}function Pe({database:e,view:t,rows:n,t:r,onOpenRow:i,onCreateRow:a,onUpdateRowProps:o,onUpdateViewConfig:s}){let[c,l]=(0,f.useState)(()=>{let e=new Date;return new Date(e.getFullYear(),e.getMonth(),1)}),[u,d]=(0,f.useState)(null),[p,h]=(0,f.useState)(null),[g,_]=(0,f.useState)(null),v=(0,f.useMemo)(()=>[...e.properties].filter(e=>e.type===`date`).sort((e,t)=>e.sortOrder-t.sortOrder),[e.properties]),y=t.config.datePropertyId,b=typeof y==`string`?v.find(e=>e.id===y)??null:null,x=u?v.find(e=>e.id===u)??null:null,S=b??x??v[0]??null,C=S?.id??null,w=(0,f.useMemo)(()=>Ne(c),[c]),T=je(new Date),E=(0,f.useMemo)(()=>{let e=new Map;if(!C)return e;for(let t of n){let n=Me(t.properties?.[C]);if(!n)continue;let r=e.get(n);r?r.push(t):e.set(n,[t])}return e},[C,n]),D=(0,f.useMemo)(()=>new Intl.DateTimeFormat(void 0,{month:`long`,year:`numeric`}).format(c),[c]),O=r(`page.untitled`)||`Untitled`,k=e=>{l(t=>new Date(t.getFullYear(),t.getMonth()+e,1))},A=()=>{let e=new Date;l(new Date(e.getFullYear(),e.getMonth(),1))},j=e=>{if(d(e),s){let t={};t.datePropertyId=e,s(t)}},M=e=>{C&&a({[C]:e})},N=(e,t)=>{h(t.pageId),e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,t.pageId)},P=()=>{h(null),_(null)},F=(e,t)=>{e.preventDefault();let n=e.dataTransfer.getData(`text/plain`)||p;P(),n&&C&&o(n,{[C]:t})};return S?(0,m.jsxs)(`div`,{className:`mn-cal-root`,children:[(0,m.jsxs)(`div`,{className:`mn-cal-header`,children:[(0,m.jsxs)(`div`,{className:`mn-cal-nav`,children:[(0,m.jsx)(`button`,{type:`button`,onClick:()=>k(-1),"aria-label":r(`db.calendar.previousMonth`)||`Previous month`,children:`‹`}),(0,m.jsx)(`button`,{type:`button`,onClick:A,children:r(`db.calendar.today`)||`Today`}),(0,m.jsx)(`button`,{type:`button`,onClick:()=>k(1),"aria-label":r(`db.calendar.nextMonth`)||`Next month`,children:`›`})]}),(0,m.jsx)(`div`,{className:`mn-cal-title`,children:D}),(0,m.jsx)(`select`,{className:`mn-cal-date-property`,value:C,onChange:e=>j(e.target.value),"aria-label":r(`db.calendar.dateProperty`)||`Date property`,children:v.map(e=>(0,m.jsx)(`option`,{value:e.id,children:e.name},e.id))})]}),(0,m.jsx)(`div`,{className:`mn-cal-weekdays`,role:`row`,children:W.map(e=>(0,m.jsx)(`div`,{className:`mn-cal-weekday`,role:`columnheader`,children:e},e))}),(0,m.jsx)(`div`,{className:`mn-cal-grid`,role:`grid`,children:w.map(e=>{let t=E.get(e.key)??[],n=[`mn-cal-cell`,e.inMonth?``:`mn-cal-cell-outside`,e.key===T?`mn-cal-cell-today`:``,e.key===g?`mn-cal-cell-dragover`:``].filter(Boolean).join(` `);return(0,m.jsxs)(`div`,{className:n,role:`gridcell`,onDragOver:t=>{t.preventDefault(),t.dataTransfer.dropEffect=`move`,g!==e.key&&_(e.key)},onDragLeave:()=>{_(t=>t===e.key?null:t)},onDrop:t=>F(t,e.key),children:[(0,m.jsxs)(`div`,{className:`mn-cal-cell-head`,children:[(0,m.jsx)(`span`,{className:`mn-cal-day-num`,children:e.date.getDate()}),(0,m.jsx)(`button`,{type:`button`,className:`mn-cal-add-btn`,onClick:t=>{t.stopPropagation(),M(e.key)},"aria-label":r(`db.calendar.addOnDay`,{date:e.key})||`Add on ${e.key}`,children:`+`})]}),(0,m.jsx)(`div`,{className:`mn-cal-events`,children:t.map(e=>(0,m.jsxs)(`button`,{type:`button`,className:`mn-cal-chip`,draggable:!0,onClick:t=>{t.stopPropagation(),i(e.pageId)},onDragStart:t=>N(t,e),onDragEnd:P,title:e.title||O,children:[e.icon&&(0,m.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),(0,m.jsx)(`span`,{className:`mn-cal-chip-title`,children:e.title||O})]},e.pageId))})]},e.key)})})]}):(0,m.jsx)(`div`,{className:`mn-cal-root mn-cal-empty`,children:r(`db.calendar.noDateProperty`)||`Add a date property to use Calendar view.`})}function Fe({schema:e,view:t,rows:n,totalCount:r,hasMore:i,loadingMore:a,relationTargets:o={},onLoadMore:s,onUpdateCell:c,onCreateOption:l,onOpenRow:u,onCreateRow:d,t:p}){let h=(e,t,n)=>p?p(e,n):t,g=t?.config?.cardCoverSource??`page_cover`,_=(0,f.useMemo)(()=>[...e.properties].sort((e,t)=>e.sortOrder-t.sortOrder),[e.properties]),v=(0,f.useMemo)(()=>{let e=t?.config?.cardPropertyIds;return e&&e.length>0?e.map(e=>_.find(t=>t.id===e)).filter(e=>!!e&&e.type!==`title`):_.filter(e=>e.type!==`title`).slice(0,4)},[_,t?.config?.cardPropertyIds]),y=e=>{if(g===`none`)return null;if(g===`first_image`){if(e.firstImageUrl)return(0,m.jsx)(`div`,{className:`mn-db-gallery-cover`,children:(0,m.jsx)(`img`,{src:e.firstImageUrl,alt:e.title||``,loading:`lazy`})});let t=re(e.cover);return(0,m.jsx)(`div`,{className:`mn-db-gallery-cover`,style:t?{background:t}:void 0,children:!t&&(0,m.jsx)(`span`,{children:e.icon||`📄`})})}let t=re(e.cover);return(0,m.jsx)(`div`,{className:`mn-db-gallery-cover`,style:t?{background:t}:void 0,children:!t&&(e.firstImageUrl?(0,m.jsx)(`img`,{src:e.firstImageUrl,alt:e.title||``,loading:`lazy`}):(0,m.jsx)(`span`,{children:e.icon||`📄`}))})};return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(`div`,{className:`mn-db-gallery-scroll`,children:[(0,m.jsxs)(`div`,{className:`mn-db-gallery-grid`,children:[n.map(e=>(0,m.jsxs)(`div`,{className:`mn-db-gallery-card`,onClick:()=>u(e.pageId,`peek`),children:[y(e),(0,m.jsxs)(`div`,{className:`mn-db-gallery-body`,children:[(0,m.jsxs)(`div`,{className:`mn-db-card-title`,children:[e.icon&&(0,m.jsx)(`span`,{style:{flexShrink:0},children:e.icon}),(0,m.jsx)(`span`,{children:e.title||h(`page.untitled`,`Untitled`)})]}),v.length>0&&(0,m.jsx)(`div`,{className:`mn-db-card-props`,children:v.map(t=>{let n=e.properties[t.id];return(n==null||n===``||Array.isArray(n)&&n.length===0)&&t.type!==`checkbox`?null:(0,m.jsx)(`div`,{className:`mn-db-card-prop-item`,children:(0,m.jsx)(Oe,{property:t,row:e,value:n,compact:!0,readOnly:t.type!==`checkbox`,relationTargets:t.type===`relation`?o[t.id]:void 0,onChange:n=>c(e,t,n),onCreateOption:l,onOpenRow:u,t:p})},t.id)})})]})]},e.pageId)),(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-gallery-new`,onClick:d,children:[(0,m.jsx)(`span`,{style:{fontSize:20},children:`+`}),(0,m.jsx)(`span`,{children:h(`db.toolbar.new`,`New`)})]})]}),i&&(0,m.jsx)(`div`,{className:`mn-db-load-more-wrap`,children:(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn outline`,disabled:a,onClick:s,children:a?h(`common.loading`,`Loading…`):h(`db.loadMore`,`Load more`)})})]}),(0,m.jsx)(`div`,{className:`mn-db-status-bar`,children:(0,m.jsx)(`span`,{children:n.length<r?h(`db.rowsShowing`,`Showing ${n.length.toLocaleString()} of ${r.toLocaleString()} rows`,{shown:n.length.toLocaleString(),total:r.toLocaleString()}):h(r===1?`db.rowCountOne`:`db.rowCountMany`,`${r.toLocaleString()} ${r===1?`row`:`rows`}`,{total:r.toLocaleString()})})})]})}function Ie({schema:e,view:t,rows:n,totalCount:r,hasMore:i,loadingMore:a,relationTargets:o={},onLoadMore:s,onUpdateCell:c,onCreateOption:l,onOpenRow:u,onCreateRow:d,t:p}){let h=(e,t,n)=>p?p(e,n):t,g=(0,f.useMemo)(()=>[...e.properties].sort((e,t)=>e.sortOrder-t.sortOrder),[e.properties]),_=(0,f.useMemo)(()=>{let e=t?.config?.cardPropertyIds;return e&&e.length>0?e.map(e=>g.find(t=>t.id===e)).filter(e=>!!e&&e.type!==`title`):g.filter(e=>e.type!==`title`).slice(0,4)},[g,t?.config?.cardPropertyIds]);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(`div`,{className:`mn-db-list-scroll`,children:[n.length===0?(0,m.jsx)(`div`,{className:`mn-db-empty`,children:h(`db.noItems`,`No items yet. Click "+ New" to add one.`)}):n.map(e=>(0,m.jsxs)(`div`,{className:`mn-db-list-row`,onClick:()=>u(e.pageId,`peek`),children:[(0,m.jsxs)(`div`,{className:`mn-db-list-left`,children:[(0,m.jsx)(`span`,{style:{fontSize:15,flexShrink:0},children:e.icon||`📄`}),(0,m.jsx)(`span`,{className:`mn-db-list-title`,children:e.title||h(`page.untitled`,`Untitled`)})]}),(0,m.jsxs)(`div`,{className:`mn-db-list-right`,children:[_.map(t=>{let n=e.properties[t.id];return(n==null||n===``||Array.isArray(n)&&n.length===0)&&t.type!==`checkbox`?null:(0,m.jsx)(Oe,{property:t,row:e,value:n,compact:!0,readOnly:t.type!==`checkbox`,relationTargets:t.type===`relation`?o[t.id]:void 0,onChange:n=>c(e,t,n),onCreateOption:l,onOpenRow:u,t:p},t.id)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-cell-open-btn`,onClick:t=>{t.stopPropagation(),u(e.pageId,`peek`)},children:h(`db.open`,`Open`)})]})]},e.pageId)),(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-table-new-row`,style:{borderBottom:`none`,marginTop:4,borderRadius:6},onClick:d,children:[(0,m.jsx)(`span`,{children:`+`}),(0,m.jsx)(`span`,{children:h(`db.toolbar.new`,`New`)})]}),i&&(0,m.jsx)(`div`,{className:`mn-db-load-more-wrap`,children:(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn outline`,disabled:a,onClick:s,children:a?h(`common.loading`,`Loading…`):h(`db.loadMore`,`Load more`)})})]}),(0,m.jsx)(`div`,{className:`mn-db-status-bar`,children:(0,m.jsx)(`span`,{children:n.length<r?h(`db.rowsShowing`,`Showing ${n.length.toLocaleString()} of ${r.toLocaleString()} rows`,{shown:n.length.toLocaleString(),total:r.toLocaleString()}):h(r===1?`db.rowCountOne`:`db.rowCountMany`,`${r.toLocaleString()} ${r===1?`row`:`rows`}`,{total:r.toLocaleString()})})})]})}let Le=Object.freeze([`none`,`count_all`,`count_values`,`count_unique`,`count_empty`,`count_not_empty`,`percent_empty`,`percent_not_empty`,`sum`,`average`,`median`,`min`,`max`,`range`,`checked`,`unchecked`,`percent_checked`,`earliest`,`latest`]),Re=new Set(Le);function ze(e,t){let n=String(e?.type??``);if(n===`title`)return t?.title;if(n===`created_time`)return t?.createdAt;if(n===`updated_time`)return t?.updatedAt;let r=t?.properties;if(r&&typeof r==`object`)return r[String(e?.id??``)]}function Be(e){return e==null?!0:typeof e==`string`?e.trim()===``:typeof e==`number`?Number.isNaN(e):Array.isArray(e)?e.every(e=>Be(e)):e instanceof Date?Number.isNaN(e.getTime()):typeof e==`object`?`start`in e?Be(e.start):Object.keys(e).length===0:!1}function Ve(e,t=[]){if(Array.isArray(e))for(let n of e)Ve(n,t);else t.push(e);return t}function He(e){if(e==null)return`null`;if(e instanceof Date)return`date:${e.toISOString()}`;switch(typeof e){case`string`:return`string:${e}`;case`number`:return`number:${Object.is(e,-0)?`0`:String(e)}`;case`boolean`:return`boolean:${e}`;case`object`:return Array.isArray(e)?`array:[${e.map(He).join(`,`)}]`:`object:{${Object.keys(e).sort().map(t=>`${JSON.stringify(t)}:${He(e[t])}`).join(`,`)}}`;default:return`${typeof e}:${String(e)}`}}function Ue(e){if(typeof e==`number`)return Number.isFinite(e)?e:null;if(typeof e==`boolean`)return+!!e;if(typeof e==`string`){let t=e.trim();if(!t)return null;let n=Number(t);return Number.isFinite(n)?n:null}return null}function We(e){if(e==null||e===``)return null;if(typeof e==`number`)return Number.isFinite(e)?e:null;if(e instanceof Date){let t=e.getTime();return Number.isFinite(t)?t:null}if(typeof e==`string`){let t=e.trim();if(!t)return null;if(/^-?\d+(?:\.\d+)?$/.test(t)){let e=Number(t);return Number.isFinite(e)?e:null}let n=Date.parse(t);return Number.isFinite(n)?n:null}return typeof e==`object`&&!Array.isArray(e)&&`start`in e?We(e.start):null}function Ge(e,t){return typeof e==`string`&&/^\d{4}-\d{2}-\d{2}$/.test(e.trim())?e.trim():e&&typeof e==`object`&&!Array.isArray(e)&&`start`in e?Ge(e.start,t):new Date(t).toISOString()}function Ke(e,t){return!Number.isFinite(t)||t<=0?0:Math.round(e/t*100)}function qe(e,t){if(Array.isArray(e))return e.map(e=>qe(e,t));if(e==null)return e;if(typeof e==`object`)return typeof e.label==`string`?e.label:typeof e.id==`string`?qe(e.id,t):e;if(!Array.isArray(t)||t.length===0)return e;let n=t.find(t=>t&&(t.id===e||t.label===e));return n&&typeof n.label==`string`?n.label:e}function Je(e,t){if(!Number.isFinite(e))return``;if(t===`percent`)return`${Number((e*100).toFixed(2))}%`;if(t===`currency`)try{return new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`,maximumFractionDigits:2}).format(e)}catch{return`$${e.toFixed(2)}`}return new Intl.NumberFormat(`en-US`,{maximumFractionDigits:2}).format(e)}function Ye(e,t,n){if(n===`none`||!Re.has(n))return{value:null,formatted:``};let r=Array.isArray(t)?t:[],i=String(e?.type??``),a=Array.isArray(e?.options)?e.options:[],o=r.map(t=>ze(e??{},t));if(n===`count_all`)return{value:r.length,formatted:String(r.length)};let s=o.filter(e=>!Be(e)),c=[];for(let e of o)if(!Be(e))for(let t of Ve(e))Be(t)||c.push(t);if(n===`count_values`)return{value:s.length,formatted:String(s.length)};if(n===`count_empty`){let e=r.length-s.length;return{value:e,formatted:String(e)}}if(n===`count_not_empty`)return{value:s.length,formatted:String(s.length)};if(n===`count_unique`){let e=c.map(e=>i===`select`||i===`multi_select`||i===`status`?qe(e,a):e),t=new Set(e.map(He)).size;return{value:t,formatted:String(t)}}if(n===`percent_empty`){let e=Ke(r.length-s.length,r.length);return{value:e,formatted:`${e}%`}}if(n===`percent_not_empty`){let e=Ke(s.length,r.length);return{value:e,formatted:`${e}%`}}if(n===`checked`||n===`unchecked`||n===`percent_checked`){let e=o.filter(e=>e===!0||e===1||e===`true`).length,t=r.length-e;if(n===`checked`)return{value:e,formatted:String(e)};if(n===`unchecked`)return{value:t,formatted:String(t)};let i=Ke(e,r.length);return{value:i,formatted:`${i}%`}}if(n===`earliest`||n===`latest`){let e=null;for(let t of c){let r=We(t);r!==null&&(!e||(n===`earliest`?r<e.timestamp:r>e.timestamp))&&(e={raw:t,timestamp:r})}if(!e)return{value:null,formatted:``};let t=Ge(e.raw,e.timestamp);return{value:t,formatted:t}}if(n===`sum`||n===`average`||n===`median`||n===`min`||n===`max`||n===`range`){let t=[];for(let e of c){let n=Ue(e);n!==null&&t.push(n)}if(n===`sum`){let n=t.reduce((e,t)=>e+t,0);return{value:n,formatted:Je(n,e?.numberFormat)}}if(t.length===0)return{value:null,formatted:``};if(n===`average`){let n=t.reduce((e,t)=>e+t,0)/t.length;return{value:n,formatted:Je(n,e?.numberFormat)}}if(n===`median`){let n=[...t].sort((e,t)=>e-t),r=Math.floor(n.length/2),i=n.length%2==1?n[r]:(n[r-1]+n[r])/2;return{value:i,formatted:Je(i,e?.numberFormat)}}if(n===`min`){let n=Math.min(...t);return{value:n,formatted:Je(n,e?.numberFormat)}}if(n===`max`){let n=Math.max(...t);return{value:n,formatted:Je(n,e?.numberFormat)}}let r=Math.max(...t)-Math.min(...t);return{value:r,formatted:Je(r,e?.numberFormat)}}return{value:null,formatted:``}}let Xe={none:`None`,count_all:`Count all`,count_values:`Count values`,count_unique:`Count unique`,count_empty:`Count empty`,count_not_empty:`Count not empty`,percent_empty:`Percent empty`,percent_not_empty:`Percent not empty`,sum:`Sum`,average:`Average`,median:`Median`,min:`Min`,max:`Max`,range:`Range`,checked:`Checked`,unchecked:`Unchecked`,percent_checked:`Percent checked`,earliest:`Earliest`,latest:`Latest`};function Ze(e){if(e.width&&e.width>=84)return e.width;switch(e.type){case`title`:return 280;case`checkbox`:return 92;case`number`:return 120;case`date`:return 138;case`created_time`:case`updated_time`:return 164;case`select`:case`status`:return 148;default:return 172}}function Qe({schema:e,view:t,rows:n,totalCount:r,hasMore:i,loadingMore:a,relationTargets:o={},onLoadMore:s,onUpdateCell:c,onCreateOption:l,onOpenRow:u,onCreateRow:d,onSortColumn:p,onResizeColumn:h,onChangeAggregation:g,onTriggerAiAutofill:_,onRunAiAutofillBatch:v,aiBusyKeys:y,aiBusyColumnId:b=null,t:x}){let S=(e,t,n)=>x?x(e,n):t,C=(0,f.useRef)(null),[w,T]=(0,f.useState)(0),[E,D]=(0,f.useState)(480),[O,k]=(0,f.useState)({}),[A,j]=(0,f.useState)(null),M=(0,f.useRef)(!1),N=(0,f.useRef)(null),P=(0,f.useMemo)(()=>{let n=[...e.properties].sort((e,t)=>e.sortOrder-t.sortOrder),r=t?.config?.visiblePropertyIds;if(!r||r.length===0)return n;let i=new Set(r);return n.filter(e=>e.type===`title`||i.has(e.id))},[e.properties,t?.config?.visiblePropertyIds]),F=(0,f.useCallback)(e=>{if(O[e.id]!==void 0)return O[e.id];let n=t?.config?.columnWidths?.[e.id];return typeof n==`number`&&n>=84?n:Ze(e)},[O,t?.config?.columnWidths]),I=(0,f.useMemo)(()=>{let e=new Map;for(let n of t?.config?.sorts??[])e.set(n.propertyId,n.direction);return e},[t?.config?.sorts]);(0,f.useEffect)(()=>{let e=C.current;if(!e)return;let t=()=>D(e.clientHeight||480);if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,f.useEffect)(()=>{a||(M.current=!1)},[a,n.length]);let L=(0,f.useCallback)(()=>{let e=C.current;e&&N.current===null&&(N.current=window.requestAnimationFrame(()=>{N.current=null;let t=e.scrollTop;T(t),i&&!a&&!M.current&&e.scrollHeight-(t+e.clientHeight)<432&&(M.current=!0,s())}))},[i,a,s]);(0,f.useEffect)(()=>()=>{N.current!==null&&window.cancelAnimationFrame(N.current)},[]);let R=(0,f.useCallback)((e,t)=>{e.preventDefault(),e.stopPropagation();let n=e.clientX,r=F(t);j(t.id);let i=e=>{let i=Math.max(84,Math.round(r+(e.clientX-n)));k(e=>({...e,[t.id]:i}))},a=e=>{window.removeEventListener(`mousemove`,i),window.removeEventListener(`mouseup`,a),j(null);let o=Math.max(84,Math.round(r+(e.clientX-n)));k(e=>{let n={...e};return delete n[t.id],n}),h(t.id,o)};window.addEventListener(`mousemove`,i),window.addEventListener(`mouseup`,a)},[F,h]),z=P.reduce((e,t)=>e+F(t),0),B=Math.max(0,Math.floor(w/36)-12),V=Math.ceil(E/36)+24,ee=Math.min(n.length,B+V),te=B*36,ne=Math.max(0,(n.length-ee)*36),re=n.slice(B,ee);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{ref:C,className:`mn-db-table-scroll`,onScroll:L,children:(0,m.jsxs)(`div`,{className:`mn-db-table-inner`,style:{minWidth:Math.max(z,1)},children:[(0,m.jsx)(`div`,{className:`mn-db-table-head`,children:P.map(e=>{let t=F(e),n=e.type===`formula`||e.type===`rollup`,r=n?void 0:I.get(e.id),i=pe[e.type];return(0,m.jsxs)(`div`,{className:`mn-db-th`,style:{width:t,cursor:n?`default`:void 0},onClick:n?void 0:()=>p(e.id),title:n?`${e.name} (${me(e.type,x)})`:S(`db.sortColumnHint`,`${e.name} (${me(e.type,x)}) — click to sort`,{name:e.name,type:me(e.type,x)}),children:[(0,m.jsx)(`span`,{style:{fontSize:11.5,opacity:.72,flexShrink:0},children:i.icon}),(0,m.jsx)(`span`,{className:`mn-db-th-label`,children:e.name}),e.type===`ai_autofill`&&v&&(0,m.jsx)(`button`,{type:`button`,className:`mn-db-th-ai-btn`,disabled:b===e.id,title:S(`db.aiAutofill.fillEmpty`,`Fill empty`),onClick:t=>{t.stopPropagation(),v(e.id,{onlyEmpty:!0,overwrite:!1})},children:b===e.id?`…`:`✦`}),r&&(0,m.jsx)(`span`,{className:`mn-db-th-sort`,children:r===`asc`?`↑`:`↓`}),(0,m.jsx)(`div`,{className:`mn-db-col-resizer${A===e.id?` dragging`:``}`,onMouseDown:t=>R(t,e),onClick:e=>e.stopPropagation()})]},e.id)})}),te>0&&(0,m.jsx)(`div`,{style:{height:te,flexShrink:0}}),re.map(e=>(0,m.jsx)(`div`,{className:`mn-db-table-row`,children:P.map(t=>{let n=F(t),r=t.type===`title`?e.title:e.properties[t.id];return(0,m.jsx)(`div`,{className:`mn-db-td`,style:{width:n},children:(0,m.jsx)(Oe,{property:t,row:e,value:r,showOpenButton:t.type===`title`,relationTargets:t.type===`relation`?o[t.id]:void 0,onChange:n=>c(e,t,n),onCreateOption:l,onOpenRow:u,onTriggerAiAutofill:t.type===`ai_autofill`?_:void 0,aiGenerating:t.type===`ai_autofill`&&(b===t.id||!!y?.has(`${e.pageId}:${t.id}`)),t:x})},t.id)})},e.pageId)),ne>0&&(0,m.jsx)(`div`,{style:{height:ne,flexShrink:0}}),(0,m.jsx)(`div`,{className:`mn-db-table-footer`,role:`row`,children:P.map(e=>{let r=F(e),i=t?.config?.columnAggregations?.[e.id]??`none`,a=Ye(e,n,i);return(0,m.jsxs)(`div`,{className:`mn-db-agg-cell`,style:{width:r},children:[(0,m.jsx)(`select`,{className:`mn-db-agg-select`,value:i,title:S(`db.agg.summary`,`Column summary`),"aria-label":`${e.name} — ${S(`db.agg.summary`,`Column summary`)}`,onChange:t=>g?.(e.id,t.target.value),children:Le.map(e=>(0,m.jsx)(`option`,{value:e,children:S(`db.agg.${e}`,Xe[e]??e)},e))}),(0,m.jsx)(`span`,{className:`mn-db-agg-value`,title:a.formatted,children:a.formatted})]},e.id)})}),n.length===0&&(0,m.jsx)(`div`,{className:`mn-db-empty`,style:{padding:`28px 16px`},children:S(`db.noRows`,`No rows yet. Click "+ New" to create your first item.`)}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-table-new-row`,onClick:d,children:[(0,m.jsx)(`span`,{children:`+`}),(0,m.jsx)(`span`,{children:S(`db.toolbar.new`,`New`)})]})]})}),(0,m.jsxs)(`div`,{className:`mn-db-status-bar`,children:[(0,m.jsx)(`span`,{children:n.length<r?S(`db.rowsShowing`,`Showing ${n.length.toLocaleString()} of ${r.toLocaleString()} rows`,{shown:n.length.toLocaleString(),total:r.toLocaleString()}):S(r===1?`db.rowCountOne`:`db.rowCountMany`,`${r.toLocaleString()} ${r===1?`row`:`rows`}`,{total:r.toLocaleString()})}),i&&(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm outline`,disabled:a,onClick:s,children:a?S(`common.loading`,`Loading…`):S(`db.loadMore`,`Load more`)})]})]})}let $e=Object.freeze([`count_all`,`count_values`,`count_unique`,`count_empty`,`count_not_empty`,`percent_empty`,`percent_not_empty`,`sum`,`average`,`min`,`max`,`show_original`,`show_unique`]);new Set($e);let et={table:{icon:`⊞`,label:`Table`},board:{icon:`◫`,label:`Board`},gallery:{icon:`▦`,label:`Gallery`},list:{icon:`☰`,label:`List`},calendar:{icon:`📅`,label:`Calendar`}},tt=[`text`,`number`,`select`,`multi_select`,`status`,`date`,`checkbox`,`url`,`relation`,`created_time`,`updated_time`,`ai_autofill`,`formula`,`rollup`],nt={count_all:`Count all`,count_values:`Count values`,count_unique:`Count unique`,count_empty:`Count empty`,count_not_empty:`Count not empty`,percent_empty:`Percent empty`,percent_not_empty:`Percent not empty`,sum:`Sum`,average:`Average`,min:`Min`,max:`Max`,show_original:`Show original`,show_unique:`Show unique`};function rt({schema:e,activeView:t,search:n,availableDatabases:r,onSearchChange:i,onSelectView:a,onCreateView:o,onRenameView:s,onDeleteView:c,onUpdateViewConfig:l,onUpdateProperties:u,onCreateRow:d,onOpenDatabasesPicker:p,aiBusyColumnId:h=null,onRunAiAutofill:g,t:_}){let v=(e,t,n)=>_?_(e,n):t,y=e=>v(`db.view.${e}`,et[e].label),b=(0,f.useRef)(null),w=(0,f.useRef)(null),T=(0,f.useRef)(null),E=(0,f.useRef)(null),[D,O]=(0,f.useState)(null),[k,j]=(0,f.useState)(null),[M,N]=(0,f.useState)(null),[P,F]=(0,f.useState)(``),[I,L]=(0,f.useState)(`props`),[R,z]=(0,f.useState)(null),[B,V]=(0,f.useState)(null),[ee,te]=(0,f.useState)(``),[ne,re]=(0,f.useState)(`text`),[H,ie]=(0,f.useState)(``),[ae,oe]=(0,f.useState)({}),[se,ce]=(0,f.useState)(null),[le,ue]=(0,f.useState)(null),[de,ge]=(0,f.useState)({}),[_e,ve]=(0,f.useState)({}),[ye,be]=(0,f.useState)({}),Se=[...e.views].sort((e,t)=>e.sortOrder-t.sortOrder),we=[...e.properties].sort((e,t)=>e.sortOrder-t.sortOrder),Te=we.filter(e=>e.type!==`formula`&&e.type!==`rollup`),U=(0,f.useRef)(we);U.current=we;let Ee=R?we.find(e=>e.id===R)?.type:void 0;(0,f.useEffect)(()=>{if(D!==`props`||Ee!==`ai_autofill`)return;let e=!0,t=new AbortController;return C(t.signal).then(t=>{e&&ue(t)}).catch(()=>{e&&ue(null)}),()=>{e=!1,t.abort()}},[D,Ee]);let Oe=(0,f.useRef)(new Map),ke=(0,f.useRef)(new Map),Ae=(e,t,n=380)=>{let r=Oe.current.get(e);r!==void 0&&window.clearTimeout(r),ke.current.set(e,t);let i=window.setTimeout(()=>{Oe.current.delete(e);let t=ke.current.get(e);ke.current.delete(e),t?.()},n);Oe.current.set(e,i)},W=e=>{let t=Oe.current.get(e);t!==void 0&&(window.clearTimeout(t),Oe.current.delete(e));let n=ke.current.get(e);n&&(ke.current.delete(e),n())},je=()=>{for(let e of Oe.current.values())window.clearTimeout(e);Oe.current.clear();let e=[...ke.current.values()];ke.current.clear();for(let t of e)t()};(0,f.useEffect)(()=>()=>{for(let e of Oe.current.values())window.clearTimeout(e);Oe.current.clear(),ke.current.clear()},[]);let Me=R?we.find(e=>e.id===R)??null:null,Ne=Me?.type===`rollup`&&Me.relationPropertyId?we.find(e=>e.id===Me.relationPropertyId)?.relationDatabaseId??null:null;(0,f.useEffect)(()=>{if(D!==`props`||!Ne||Ne in ae)return;let e=new AbortController;return ce(Ne),A.get({databaseId:Ne,limit:1},e.signal).then(t=>{if(e.signal.aborted)return;let n=[...t.database.properties].sort((e,t)=>e.sortOrder-t.sortOrder);oe(e=>({...e,[Ne]:n}))}).catch(()=>{e.signal.aborted||oe(e=>({...e,[Ne]:[]}))}).finally(()=>{e.signal.aborted||ce(e=>e===Ne?null:e)}),()=>{e.abort()}},[D,Ne,ae]);let Pe=t?.config??{filters:[],filterCombinator:`and`,sorts:[]},Fe=Pe.filters??[],Ie=Pe.sorts??[],Le=Pe.visiblePropertyIds??we.map(e=>e.id),Re=Pe.cardPropertyIds??we.filter(e=>e.type!==`title`).slice(0,4).map(e=>e.id),ze=we.filter(e=>e.type===`status`||e.type===`select`),Be=we.filter(e=>e.type===`relation`),Ve=we.filter(e=>e.type===`date`),He=e=>{e===`props`&&p?.(),O(t=>t===e?null:e)},Ue=()=>{let e=Te.find(e=>e.type!==`title`)??Te[0];if(!e)return;let t=xe(e.type),n={id:he(`flt`),propertyId:e.id,op:t[0],value:e.type===`checkbox`||``};l({filters:[...Fe,n]})},We=(e,t)=>{l({filters:Fe.map(n=>n.id===e?{...n,...t}:n)})},Ge=e=>{l({filters:Fe.filter(t=>t.id!==e)})},Ke=()=>{let e=Te.find(e=>!Ie.some(t=>t.propertyId===e.id))??Te[0];e&&l({sorts:[...Ie,{propertyId:e.id,direction:`asc`}]})},qe=(e,t)=>{l({sorts:Ie.map((n,r)=>r===e?{...n,...t}:n)})},Je=(e,t)=>{let n=e+t;if(n<0||n>=Ie.length)return;let r=[...Ie],[i]=r.splice(e,1);r.splice(n,0,i),l({sorts:r})},Ye=e=>{l({sorts:Ie.filter((t,n)=>n!==e)})},Xe=e=>{let t=we.find(t=>t.id===e);t&&t.type!==`title`&&l({visiblePropertyIds:Le.includes(e)?Le.filter(t=>t!==e):[...Le,e]})},Ze=e=>{l({cardPropertyIds:Re.includes(e)?Re.filter(t=>t!==e):[...Re,e]})},Qe=(e,t)=>{let n=we.findIndex(t=>t.id===e),r=n+t;if(n<0||r<0||r>=we.length)return;let i=[...we],[a]=i.splice(n,1);i.splice(r,0,a),u(i.map((e,t)=>({...e,sortOrder:t})))},rt=(e,t)=>{let n=U.current.map(n=>n.id===e?{...n,...t}:n);U.current=n,u(n)},it=e=>{let t=we.find(t=>t.id===e);t&&t.type!==`title`&&(u(we.filter(t=>t.id!==e).map((e,t)=>({...e,sortOrder:t}))),R===e&&z(null))},at=()=>{let t=ee.trim()||me(ne,_),n={id:he(`prop`),name:t,type:ne,sortOrder:we.length,width:ne===`checkbox`?96:ne===`number`?120:168};if(ne===`select`||ne===`multi_select`)n.options=[{id:he(`opt`),label:v(`db.toolbar.defaultOption1`,`Option 1`),color:`blue`},{id:he(`opt`),label:v(`db.toolbar.defaultOption2`,`Option 2`),color:`green`}];else if(ne===`status`){let e={id:he(`opt`),label:v(`db.toolbar.statusNotStarted`,`Not started`),color:`gray`},t={id:he(`opt`),label:v(`db.toolbar.statusInProgress`,`In progress`),color:`blue`},r={id:he(`opt`),label:v(`db.toolbar.statusDone`,`Done`),color:`green`};n.options=[e,t,r],n.statusGroups=[{id:`todo`,label:v(`db.toolbar.statusGroupTodo`,`To-do`),optionIds:[e.id]},{id:`in_progress`,label:v(`db.toolbar.statusGroupInProgress`,`In progress`),optionIds:[t.id]},{id:`complete`,label:v(`db.toolbar.statusGroupComplete`,`Complete`),optionIds:[r.id]}]}else ne===`number`?n.numberFormat=`plain`:ne===`relation`?n.relationDatabaseId=r.find(t=>t.id!==e.id)?.id??null:ne===`formula`?n.formulaExpression=``:ne===`rollup`?(n.relationPropertyId=we.find(e=>e.type===`relation`)?.id??null,n.targetPropertyId=null,n.rollupFunction=`count_all`):ne===`ai_autofill`&&(n.aiAutofill={mode:`summary`,prompt:``,sourcePropertyIds:[],includePageBody:!0,model:null});u([...we,n]),Le.includes(n.id)||l({visiblePropertyIds:[...Le,n.id]}),te(``),z(n.id)},ot=e=>{let t=H.trim();if(!t)return;let n=e.options??[],r=fe[(n.length+1)%fe.length],i={id:he(`opt`),label:t,color:r},a={options:[...n,i]};e.type===`status`&&e.statusGroups&&e.statusGroups.length>0&&(a.statusGroups=e.statusGroups.map((e,t)=>t===0?{...e,optionIds:[...e.optionIds,i.id]}:e)),rt(e.id,a),ie(``)},st=(e,t,n)=>{let r=U.current.find(t=>t.id===e);if(!r)return;let i=(r.options??[]).map(e=>e.id===t?{...e,...n}:e);rt(e,{options:i})},ct=(e,t)=>{let n=U.current.find(t=>t.id===e);if(!n)return;let r={options:(n.options??[]).filter(e=>e.id!==t)};n.statusGroups&&(r.statusGroups=n.statusGroups.map(e=>({...e,optionIds:e.optionIds.filter(e=>e!==t)}))),rt(e,r)},lt=()=>{if(M){let e=P.trim();e&&s(M,e)}N(null)};return(0,m.jsxs)(`div`,{className:`mn-db-toolbar`,children:[(0,m.jsxs)(`div`,{className:`mn-db-view-tabs`,children:[Se.map(e=>{let n=t?.id===e.id,r=et[e.type];return M===e.id?(0,m.jsx)(`input`,{type:`text`,className:`mn-db-input`,style:{width:120,height:26,margin:`4px 2px`},autoFocus:!0,value:P,onChange:e=>F(e.target.value),onBlur:lt,onKeyDown:e=>{e.key===`Enter`&&lt(),e.key===`Escape`&&N(null)}},e.id):(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-view-tab${n?` active`:``}`,onClick:()=>a(e.id),onDoubleClick:()=>{N(e.id),F(e.name)},children:[(0,m.jsx)(`span`,{style:{fontSize:12,opacity:.8},children:r.icon}),(0,m.jsx)(`span`,{children:e.name}),(0,m.jsx)(`span`,{className:`mn-db-view-tab-more`,onClick:t=>{t.stopPropagation(),j({view:e,el:t.currentTarget})},children:`⋯`})]},e.id)}),(0,m.jsx)(`button`,{ref:b,type:`button`,className:`mn-db-btn sm`,style:{marginLeft:2},title:v(`db.toolbar.addView`,`Add view`),onClick:()=>He(`addView`),children:v(`db.toolbar.viewBtn`,`+ View`)})]}),(0,m.jsxs)(`div`,{className:`mn-db-toolbar-controls`,children:[(0,m.jsxs)(`button`,{ref:w,type:`button`,className:`mn-db-btn sm${Fe.length>0?` active`:``}`,onClick:()=>He(`filter`),children:[(0,m.jsx)(`span`,{children:v(`db.toolbar.filter`,`Filter`)}),Fe.length>0&&(0,m.jsx)(`span`,{className:`mn-db-badge`,children:Fe.length})]}),(0,m.jsxs)(`button`,{ref:T,type:`button`,className:`mn-db-btn sm${Ie.length>0?` active`:``}`,onClick:()=>He(`sort`),children:[(0,m.jsx)(`span`,{children:v(`db.toolbar.sort`,`Sort`)}),Ie.length>0&&(0,m.jsx)(`span`,{className:`mn-db-badge`,children:Ie.length})]}),(0,m.jsx)(`button`,{ref:E,type:`button`,className:`mn-db-btn sm${D===`props`?` active`:``}`,onClick:()=>He(`props`),children:(0,m.jsx)(`span`,{children:v(`db.toolbar.properties`,`Properties`)})}),(0,m.jsxs)(`div`,{className:`mn-db-search-wrap`,children:[(0,m.jsx)(`span`,{className:`mn-db-search-icon`,children:`⌕`}),(0,m.jsx)(`input`,{type:`text`,className:`mn-db-search-input`,placeholder:v(`db.toolbar.searchPlaceholder`,`Search…`),value:n,onChange:e=>i(e.target.value)}),n&&(0,m.jsx)(`button`,{type:`button`,className:`mn-db-search-clear`,"aria-label":v(`db.toolbar.clearSearch`,`Clear search`),onClick:()=>i(``),children:`✕`})]}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-btn primary sm`,onClick:d,children:[`+ `,v(`db.toolbar.new`,`New`)]})]}),k&&(0,m.jsxs)(De,{anchorEl:k.el,minWidth:160,maxWidth:220,onClose:()=>j(null),children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-db-menu-item`,onClick:()=>{N(k.view.id),F(k.view.name),j(null)},children:v(`db.toolbar.renameView`,`Rename view`)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-menu-item`,onClick:()=>{o(k.view.type,v(`db.toolbar.viewCopySuffix`,`${k.view.name} copy`,{name:k.view.name})),j(null)},children:v(`db.toolbar.duplicateView`,`Duplicate view`)}),Se.length>1&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-sep`}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-menu-item danger`,onClick:()=>{c(k.view.id),j(null)},children:v(`db.toolbar.deleteView`,`Delete view`)})]})]}),D===`addView`&&(0,m.jsxs)(De,{anchorEl:b.current,minWidth:170,maxWidth:220,onClose:()=>O(null),children:[(0,m.jsx)(`div`,{className:`mn-db-menu-label`,children:v(`db.toolbar.addView`,`Add view`)}),[`table`,`board`,`gallery`,`list`,`calendar`].map(e=>(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-menu-item`,onClick:()=>{o(e,y(e)),O(null)},children:[(0,m.jsx)(`span`,{style:{width:18,textAlign:`center`},children:et[e].icon}),(0,m.jsx)(`span`,{children:y(e)})]},e))]}),D===`filter`&&(0,m.jsxs)(De,{anchorEl:w.current,minWidth:360,maxWidth:460,onClose:()=>O(null),children:[(0,m.jsxs)(`div`,{className:`mn-db-popover-head`,children:[(0,m.jsx)(`span`,{children:v(`db.toolbar.filters`,`Filters`)}),(0,m.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:6},children:[(0,m.jsxs)(`div`,{className:`mn-db-combinator`,children:[(0,m.jsx)(`button`,{type:`button`,className:Pe.filterCombinator===`or`?``:`active`,onClick:()=>l({filterCombinator:`and`}),children:v(`db.toolbar.and`,`AND`)}),(0,m.jsx)(`button`,{type:`button`,className:Pe.filterCombinator===`or`?`active`:``,onClick:()=>l({filterCombinator:`or`}),children:v(`db.toolbar.or`,`OR`)})]}),Fe.length>0&&(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm danger`,onClick:()=>l({filters:[]}),children:v(`db.toolbar.clear`,`Clear`)})]})]}),Fe.length===0?(0,m.jsx)(`div`,{style:{padding:`8px 4px`,opacity:.65,fontSize:12},children:v(`db.toolbar.noFilters`,`No active filters. Add a rule to narrow rows.`)}):Fe.map(e=>{let t=we.find(t=>t.id===e.propertyId)??we[0];if(!t)return null;let n=xe(t.type),r=e.op===`is_empty`||e.op===`is_not_empty`;return(0,m.jsxs)(`div`,{className:`mn-db-rule-row`,children:[(0,m.jsxs)(`select`,{className:`mn-db-select`,value:t.id,onChange:t=>{let n=we.find(e=>e.id===t.target.value);if(!n)return;let r=xe(n.type);We(e.id,{propertyId:n.id,op:r[0],value:n.type===`checkbox`||``})},children:[Te.some(e=>e.id===t.id)?null:(0,m.jsx)(`option`,{value:t.id,children:t.name},t.id),Te.map(e=>(0,m.jsx)(`option`,{value:e.id,children:e.name},e.id))]}),(0,m.jsx)(`select`,{className:`mn-db-select`,style:{maxWidth:122},value:e.op,onChange:t=>We(e.id,{op:t.target.value}),children:n.map(e=>(0,m.jsx)(`option`,{value:e,children:Ce(e,_)},e))}),!r&&(t.type===`checkbox`?(0,m.jsxs)(`select`,{className:`mn-db-select`,style:{maxWidth:92},value:String(!!e.value),onChange:t=>We(e.id,{value:t.target.value===`true`}),children:[(0,m.jsx)(`option`,{value:`true`,children:v(`db.toolbar.checked`,`Checked`)}),(0,m.jsx)(`option`,{value:`false`,children:v(`db.toolbar.unchecked`,`Unchecked`)})]}):t.type===`select`||t.type===`status`||t.type===`multi_select`?(0,m.jsxs)(`select`,{className:`mn-db-select`,value:typeof e.value==`string`?e.value:``,onChange:t=>We(e.id,{value:t.target.value}),children:[(0,m.jsx)(`option`,{value:``,children:v(`db.toolbar.selectOption`,`Select…`)}),(t.options??[]).map(e=>(0,m.jsx)(`option`,{value:e.id,children:e.label},e.id))]}):(0,m.jsx)(`input`,{type:t.type===`number`?`number`:t.type===`date`?`date`:`text`,className:`mn-db-input`,placeholder:v(`db.toolbar.valuePlaceholder`,`Value…`),value:e.value===null||e.value===void 0?``:String(e.value),onChange:n=>We(e.id,{value:t.type===`number`?n.target.value===``?``:Number(n.target.value):n.target.value})})),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,title:v(`db.toolbar.removeRule`,`Remove rule`),onClick:()=>Ge(e.id),children:`✕`})]},e.id)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm`,style:{marginTop:4},onClick:Ue,children:v(`db.toolbar.addFilterRule`,`+ Add filter rule`)})]}),D===`sort`&&(0,m.jsxs)(De,{anchorEl:T.current,minWidth:310,maxWidth:380,onClose:()=>O(null),children:[(0,m.jsxs)(`div`,{className:`mn-db-popover-head`,children:[(0,m.jsx)(`span`,{children:v(`db.toolbar.sort`,`Sort`)}),Ie.length>0&&(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm danger`,onClick:()=>l({sorts:[]}),children:v(`db.toolbar.clear`,`Clear`)})]}),Ie.length===0?(0,m.jsx)(`div`,{style:{padding:`8px 4px`,opacity:.65,fontSize:12},children:v(`db.toolbar.noSorts`,`No active sorts. Add a sort rule to order rows.`)}):Ie.map((e,t)=>(0,m.jsxs)(`div`,{className:`mn-db-rule-row`,children:[(0,m.jsxs)(`select`,{className:`mn-db-select`,value:e.propertyId,onChange:e=>qe(t,{propertyId:e.target.value}),children:[Te.some(t=>t.id===e.propertyId)?null:(()=>{let t=we.find(t=>t.id===e.propertyId);return t?(0,m.jsx)(`option`,{value:t.id,children:t.name},t.id):null})(),Te.map(e=>(0,m.jsx)(`option`,{value:e.id,children:e.name},e.id))]}),(0,m.jsxs)(`select`,{className:`mn-db-select`,style:{maxWidth:112},value:e.direction,onChange:e=>qe(t,{direction:e.target.value}),children:[(0,m.jsx)(`option`,{value:`asc`,children:v(`db.toolbar.ascending`,`Ascending`)}),(0,m.jsx)(`option`,{value:`desc`,children:v(`db.toolbar.descending`,`Descending`)})]}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,disabled:t===0,title:v(`db.toolbar.moveUp`,`Move up`),onClick:()=>Je(t,-1),children:`↑`}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,disabled:t===Ie.length-1,title:v(`db.toolbar.moveDown`,`Move down`),onClick:()=>Je(t,1),children:`↓`}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,title:v(`db.toolbar.removeSort`,`Remove sort`),onClick:()=>Ye(t),children:`✕`})]},`${e.propertyId}-${t}`)),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm`,style:{marginTop:4},onClick:Ke,children:v(`db.toolbar.addSort`,`+ Add sort`)})]}),D===`props`&&(0,m.jsxs)(De,{anchorEl:E.current,minWidth:310,maxWidth:370,onClose:()=>{je(),ge({}),ve({}),be({}),O(null),V(null)},children:[(0,m.jsxs)(`div`,{className:`mn-db-popover-tabs`,children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-db-popover-tab${I===`props`?` active`:``}`,onClick:()=>L(`props`),children:v(`db.toolbar.properties`,`Properties`)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-popover-tab${I===`view`?` active`:``}`,onClick:()=>L(`view`),children:v(`db.toolbar.viewOptions`,`View options`)})]}),I===`props`?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`mn-db-prop-list`,children:we.map((e,t)=>{let n=e.type===`title`||Le.includes(e.id),i=R===e.id,a=pe[e.type];return(0,m.jsxs)(`div`,{children:[(0,m.jsxs)(`div`,{className:`mn-db-prop-row`,children:[(0,m.jsx)(`input`,{type:`checkbox`,className:`mn-db-checkbox`,checked:n,disabled:e.type===`title`,title:e.type===`title`?v(`db.toolbar.titleAlwaysVisible`,`Title is always visible`):v(`db.toolbar.toggleVisibility`,`Toggle visibility`),onChange:()=>Xe(e.id)}),(0,m.jsx)(`span`,{style:{fontSize:12,opacity:.7,width:16,textAlign:`center`},children:a.icon}),(0,m.jsx)(`span`,{className:`mn-db-prop-name`,style:{cursor:`pointer`},onClick:()=>z(i?null:e.id),children:e.name}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,disabled:t===0,onClick:()=>Qe(e.id,-1),title:v(`db.toolbar.moveUp`,`Move up`),children:`↑`}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,disabled:t===we.length-1,onClick:()=>Qe(e.id,1),title:v(`db.toolbar.moveDown`,`Move down`),children:`↓`}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon${i?` active`:``}`,onClick:()=>z(i?null:e.id),title:v(`db.toolbar.editProperty`,`Edit property`),children:`✎`})]}),i&&(0,m.jsxs)(`div`,{style:{padding:`8px 10px`,margin:`2px 0 6px 8px`,borderLeft:`2px solid var(--dsw-alias-line-l1, rgba(0,0,0,0.1))`,display:`flex`,flexDirection:`column`,gap:6},children:[(0,m.jsxs)(`div`,{style:{display:`flex`,gap:6,alignItems:`center`},children:[(0,m.jsx)(`input`,{type:`text`,className:`mn-db-input`,style:{flex:1},value:de[e.id]??e.name,onChange:t=>{let n=t.target.value;ge(t=>({...t,[e.id]:n})),Ae(`name:${e.id}`,()=>rt(e.id,{name:n}),380)},onBlur:()=>{W(`name:${e.id}`),ge(t=>{if(!(e.id in t))return t;let n={...t};return delete n[e.id],n})},onKeyDown:t=>{t.key===`Enter`&&!t.nativeEvent.isComposing&&(t.preventDefault(),W(`name:${e.id}`),t.currentTarget.blur())}}),(0,m.jsx)(`span`,{className:`mn-db-prop-type-badge`,children:me(e.type,_)})]}),e.type===`number`&&(0,m.jsxs)(`select`,{className:`mn-db-select`,value:e.numberFormat??`plain`,onChange:t=>rt(e.id,{numberFormat:t.target.value}),children:[(0,m.jsx)(`option`,{value:`plain`,children:v(`db.toolbar.numberPlain`,`Plain number`)}),(0,m.jsx)(`option`,{value:`percent`,children:v(`db.toolbar.numberPercent`,`Percent (%)`)}),(0,m.jsx)(`option`,{value:`currency`,children:v(`db.toolbar.numberCurrency`,`Currency ($)`)})]}),e.type===`relation`&&(0,m.jsxs)(`select`,{className:`mn-db-select`,value:e.relationDatabaseId??``,onChange:t=>rt(e.id,{relationDatabaseId:t.target.value||null}),children:[(0,m.jsx)(`option`,{value:``,children:v(`db.toolbar.selectTargetDb`,`Select target database…`)}),r.map(e=>(0,m.jsxs)(`option`,{value:e.id,children:[e.icon?`${e.icon} `:``,e.title||v(`db.untitled`,`Untitled database`)]},e.id))]}),e.type===`formula`&&(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:v(`db.formula.expression`,`Formula expression`)}),(0,m.jsx)(`textarea`,{className:`mn-db-input`,rows:2,style:{width:`100%`,minHeight:48,resize:`vertical`,fontFamily:`ui-monospace, SFMono-Regular, Menlo, monospace`,fontSize:12},placeholder:v(`db.formula.placeholder`,`prop("Price") * prop("Qty")`),value:_e[e.id]??e.formulaExpression??``,onChange:t=>{let n=t.target.value;ve(t=>({...t,[e.id]:n})),Ae(`formula:${e.id}`,()=>rt(e.id,{formulaExpression:n}),450)},onBlur:()=>{W(`formula:${e.id}`),ve(t=>{if(!(e.id in t))return t;let n={...t};return delete n[e.id],n})}}),(0,m.jsx)(`div`,{style:{marginTop:3,fontSize:11.5,opacity:.6},children:v(`db.formula.hint`,`Reference properties with prop("Property name").`)})]}),e.type===`rollup`&&(()=>{let t=Be.find(t=>t.id===e.relationPropertyId)?.relationDatabaseId??null,n=(t?ae[t]:void 0)?.filter(e=>e.type!==`formula`&&e.type!==`rollup`)??[],r=!!(e.targetPropertyId&&n.some(t=>t.id===e.targetPropertyId));return(0,m.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:6},children:[(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:v(`db.rollup.relationProperty`,`Relation property`)}),(0,m.jsxs)(`select`,{className:`mn-db-select`,style:{width:`100%`},value:e.relationPropertyId??``,onChange:t=>rt(e.id,{relationPropertyId:t.target.value||null,targetPropertyId:null}),children:[(0,m.jsx)(`option`,{value:``,children:v(`db.rollup.selectRelation`,`Select a relation property…`)}),Be.map(e=>(0,m.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:v(`db.rollup.targetProperty`,`Target property`)}),(0,m.jsxs)(`select`,{className:`mn-db-select`,style:{width:`100%`},disabled:!t,value:e.targetPropertyId??``,onChange:t=>rt(e.id,{targetPropertyId:t.target.value||null}),children:[(0,m.jsx)(`option`,{value:``,children:t?se===t?v(`common.loading`,`Loading…`):v(`db.rollup.targetPlaceholder`,`Select a target property…`):v(`db.rollup.selectRelation`,`Select a relation property…`)}),e.targetPropertyId&&!r&&(0,m.jsx)(`option`,{value:e.targetPropertyId,children:e.targetPropertyId}),n.map(e=>(0,m.jsxs)(`option`,{value:e.id,children:[pe[e.type].icon,` `,e.name]},e.id))]})]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:v(`db.rollup.function`,`Rollup function`)}),(0,m.jsx)(`select`,{className:`mn-db-select`,style:{width:`100%`},value:e.rollupFunction??`count_all`,onChange:t=>rt(e.id,{rollupFunction:t.target.value}),children:$e.map(e=>(0,m.jsx)(`option`,{value:e,children:v(`db.rollup.fn.${e}`,nt[e]??e)},e))})]}),Be.length===0&&(0,m.jsx)(`div`,{style:{fontSize:11.5,opacity:.65},children:v(`db.rollup.noRelationProperty`,`Add a relation property first.`)})]})})(),e.type===`ai_autofill`&&(()=>{let t=e.aiAutofill??{mode:`summary`,prompt:``,sourcePropertyIds:[],includePageBody:!0,model:null},n=new Set(t.sourcePropertyIds??[]),r=we.filter(t=>t.id!==e.id&&t.type!==`ai_autofill`&&t.type!==`title`),i=h===e.id,a=n=>{rt(e.id,{aiAutofill:{...t,...n}})};return(0,m.jsxs)(`div`,{className:`mn-db-ai-config`,children:[(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:v(`db.aiAutofill.mode`,`Generation mode`)}),(0,m.jsxs)(`select`,{className:`mn-db-select`,style:{width:`100%`},value:t.mode,onChange:e=>a({mode:e.target.value}),children:[(0,m.jsx)(`option`,{value:`summary`,children:v(`db.aiAutofill.mode.summary`,`Summary`)}),(0,m.jsx)(`option`,{value:`extract`,children:v(`db.aiAutofill.mode.extract`,`Extract keywords`)}),(0,m.jsx)(`option`,{value:`translate`,children:v(`db.aiAutofill.mode.translate`,`Translate (ZH ↔ EN)`)}),(0,m.jsx)(`option`,{value:`action_items`,children:v(`db.aiAutofill.mode.action_items`,`Action items`)}),(0,m.jsx)(`option`,{value:`custom`,children:v(`db.aiAutofill.mode.custom`,`Custom instruction`)})]})]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:v(`db.aiAutofill.model`,`Model`)}),(()=>{let e=le?.models??[],n=new Set(e.map(e=>e.provider)).size,r=x(t.model),i=!r||e.some(e=>x({provider:e.provider,model:e.id})===r),o=le?.defaultModel?.model?`${v(`db.aiAutofill.modelFollowDefault`,`Follow DSH default`)} (${le.defaultModel.model})`:v(`db.aiAutofill.modelFollowDefault`,`Follow DSH default`);return(0,m.jsxs)(`select`,{className:`mn-db-select`,style:{width:`100%`},value:r,onChange:e=>a({model:S(e.target.value)}),children:[(0,m.jsx)(`option`,{value:``,children:o}),r&&!i&&t.model&&(0,m.jsx)(`option`,{value:r,children:t.model.model}),e.map(e=>{let t=x({provider:e.provider,model:e.id}),r=n>1?`${e.providerName} · ${e.name}`:e.name;return(0,m.jsx)(`option`,{value:t,children:r},t)})]})})()]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:v(`db.aiAutofill.prompt`,`Custom prompt`)}),(0,m.jsx)(`textarea`,{className:`mn-db-input`,rows:2,style:{width:`100%`,minHeight:48,resize:`vertical`,fontSize:12},placeholder:v(`db.aiAutofill.promptPlaceholder`,`Optional guidance for AI output…`),value:t.prompt,onChange:e=>a({prompt:e.target.value})})]}),r.length>0&&(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:v(`db.aiAutofill.sources`,`Source fields (none = all)`)}),(0,m.jsx)(`div`,{className:`mn-db-ai-sources`,children:r.map(e=>{let t=n.has(e.id);return(0,m.jsxs)(`label`,{className:`mn-db-ai-check`,children:[(0,m.jsx)(`input`,{type:`checkbox`,checked:t,onChange:()=>{let r=new Set(n);t?r.delete(e.id):r.add(e.id),a({sourcePropertyIds:Array.from(r)})}}),(0,m.jsx)(`span`,{children:e.name})]},e.id)})})]}),(0,m.jsxs)(`label`,{className:`mn-db-ai-check`,children:[(0,m.jsx)(`input`,{type:`checkbox`,checked:t.includePageBody!==!1,onChange:e=>a({includePageBody:e.target.checked})}),(0,m.jsx)(`span`,{children:v(`db.aiAutofill.includeBody`,`Include page body content`)})]}),g&&(0,m.jsxs)(`div`,{className:`mn-db-ai-batch-row`,children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm outline`,disabled:i,onClick:()=>g(e.id,{onlyEmpty:!0,overwrite:!1}),children:i?v(`db.aiAutofill.generating`,`Generating…`):`✦ ${v(`db.aiAutofill.fillEmpty`,`Fill empty`)}`}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-btn sm`,disabled:i,onClick:()=>g(e.id,{onlyEmpty:!1,overwrite:!0}),children:[`↻ `,v(`db.aiAutofill.regenAll`,`Regenerate all`)]})]})]})})(),(e.type===`select`||e.type===`multi_select`||e.type===`status`)&&(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:v(`db.toolbar.options`,`Options`)}),(e.options??[]).map(t=>{let n=`${e.id}:${t.id}`;return(0,m.jsxs)(`div`,{children:[(0,m.jsxs)(`div`,{className:`mn-db-option-edit-row`,children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-db-option-dot-btn`,title:v(`db.toolbar.changeColor`,`Change color`),onClick:()=>V(B===t.id?null:t.id),children:(0,m.jsx)(`span`,{className:`mn-db-option-dot`,"data-db-color":t.color})}),(0,m.jsx)(`input`,{type:`text`,className:`mn-db-input`,style:{flex:1,height:24},value:ye[n]??t.label,onChange:r=>{let i=r.target.value;be(e=>({...e,[n]:i})),Ae(`opt:${n}`,()=>st(e.id,t.id,{label:i}),380)},onBlur:()=>{W(`opt:${n}`),be(e=>{if(!(n in e))return e;let t={...e};return delete t[n],t})},onKeyDown:e=>{e.key===`Enter`&&!e.nativeEvent.isComposing&&(e.preventDefault(),W(`opt:${n}`),e.currentTarget.blur())}}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,onClick:()=>ct(e.id,t.id),title:v(`db.toolbar.deleteOption`,`Delete option`),children:`✕`})]}),B===t.id&&(0,m.jsx)(`div`,{className:`mn-db-swatch-grid`,children:fe.map(n=>(0,m.jsx)(`button`,{type:`button`,className:`mn-db-swatch${t.color===n?` selected`:``}`,"data-db-color":n,title:n,onClick:()=>{st(e.id,t.id,{color:n}),V(null)}},n))})]},t.id)}),(0,m.jsxs)(`div`,{style:{display:`flex`,gap:4,marginTop:4},children:[(0,m.jsx)(`input`,{type:`text`,className:`mn-db-input`,style:{flex:1,height:25},placeholder:v(`db.toolbar.newOptionPlaceholder`,`New option…`),value:H,onChange:e=>ie(e.target.value),onKeyDown:t=>{t.key===`Enter`&&(t.preventDefault(),ot(e))}}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm outline`,onClick:()=>ot(e),children:v(`db.toolbar.add`,`Add`)})]})]}),e.type!==`title`&&(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm danger`,style:{alignSelf:`flex-start`},onClick:()=>it(e.id),children:v(`db.toolbar.deleteProperty`,`Delete property`)})]})]},e.id)})}),(0,m.jsx)(`div`,{className:`mn-db-menu-sep`}),(0,m.jsx)(`div`,{className:`mn-db-menu-label`,children:v(`db.toolbar.addProperty`,`Add property`)}),(0,m.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:6,padding:`2px 4px`},children:[(0,m.jsx)(`input`,{type:`text`,className:`mn-db-input`,placeholder:v(`db.toolbar.propertyNamePlaceholder`,`Property name…`),value:ee,onChange:e=>te(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),at())}}),(0,m.jsxs)(`div`,{style:{display:`flex`,gap:6},children:[(0,m.jsx)(`select`,{className:`mn-db-select`,style:{flex:1},value:ne,onChange:e=>re(e.target.value),children:tt.map(e=>(0,m.jsxs)(`option`,{value:e,children:[pe[e].icon,` `,me(e,_)]},e))}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn primary sm`,onClick:at,children:v(`db.toolbar.add`,`Add`)})]})]})]}):(0,m.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:10,padding:`2px 4px`},children:[t?.type===`board`&&(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:v(`db.toolbar.groupBy`,`Group by`)}),(0,m.jsxs)(`select`,{className:`mn-db-select`,style:{width:`100%`},value:Pe.groupByPropertyId??ze[0]?.id??``,onChange:e=>l({groupByPropertyId:e.target.value||null}),children:[ze.length===0&&(0,m.jsx)(`option`,{value:``,children:v(`db.toolbar.noGroupableProps`,`No status or select properties`)}),ze.map(e=>(0,m.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),t?.type===`gallery`&&(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:v(`db.toolbar.cardCover`,`Card cover`)}),(0,m.jsxs)(`select`,{className:`mn-db-select`,style:{width:`100%`},value:Pe.cardCoverSource??`page_cover`,onChange:e=>l({cardCoverSource:e.target.value}),children:[(0,m.jsx)(`option`,{value:`page_cover`,children:v(`db.toolbar.coverPage`,`Page cover`)}),(0,m.jsx)(`option`,{value:`first_image`,children:v(`db.toolbar.coverFirstImage`,`First image in page`)}),(0,m.jsx)(`option`,{value:`none`,children:v(`db.toolbar.coverNone`,`None`)})]})]}),t?.type===`calendar`&&(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:v(`db.calendar.dateProperty`,`Date property`)}),(0,m.jsxs)(`select`,{className:`mn-db-select`,style:{width:`100%`},value:Pe.datePropertyId??Ve[0]?.id??``,onChange:e=>l({datePropertyId:e.target.value||null}),children:[Ve.length===0&&(0,m.jsx)(`option`,{value:``,children:v(`db.calendar.noDateProperties`,`No date properties`)}),Ve.map(e=>(0,m.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),(t?.type===`board`||t?.type===`gallery`||t?.type===`list`)&&(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0},children:v(`db.toolbar.cardRowProps`,`Card / row properties`)}),(0,m.jsx)(`div`,{className:`mn-db-prop-list`,children:we.filter(e=>e.type!==`title`).map(e=>{let t=Re.includes(e.id);return(0,m.jsxs)(`label`,{className:`mn-db-prop-row`,style:{cursor:`pointer`},children:[(0,m.jsx)(`input`,{type:`checkbox`,className:`mn-db-checkbox`,checked:t,onChange:()=>Ze(e.id)}),(0,m.jsx)(`span`,{style:{fontSize:12,opacity:.7},children:pe[e.type].icon}),(0,m.jsx)(`span`,{className:`mn-db-prop-name`,children:e.name})]},e.id)})})]}),t?.type===`table`&&(0,m.jsx)(`div`,{style:{opacity:.7,fontSize:12},children:v(`db.toolbar.tableHint`,`Click column headers to sort, drag the right edge of headers to resize, and toggle visibility in the Properties tab.`)})]})]})]})}function it({databaseId:e,t,embedded:n=!1,isLinked:r=!1,initialViewId:i=null,availableDatabases:a,refreshKey:o=0,className:s,onOpenRow:c,onOpenDatabasePage:l,onTitleChange:u,onSchemaChange:d,onAskDshAi:p}){de();let[h,g]=(0,f.useState)(null),[_,v]=(0,f.useState)({dbId:e,viewId:i}),b=_.dbId===e?_.viewId:i,x=(0,f.useCallback)(t=>v({dbId:e,viewId:t}),[e]),[S,C]=(0,f.useState)([]),[w,T]=(0,f.useState)(0),[E,D]=(0,f.useState)(!1),[O,k]=(0,f.useState)({}),[j,M]=(0,f.useState)({}),[N,P]=(0,f.useState)(!0),[F,I]=(0,f.useState)(!1),[L,R]=(0,f.useState)(null),[z,B]=(0,f.useState)(()=>new Set),[V,ee]=(0,f.useState)(null),[ne,re]=(0,f.useState)(``),[H,ie]=(0,f.useState)(``),[ae,oe]=(0,f.useState)(``),[se,ce]=(0,f.useState)(``),[le,ue]=(0,f.useState)(!1),fe=(0,f.useRef)(null),[pe,me]=(0,f.useState)([]),ge=a??pe,_e=(0,f.useRef)(null),ve=(0,f.useRef)(null),ye=(0,f.useRef)(null),be=(0,f.useRef)(0),xe=(0,f.useRef)([]);xe.current=S,(0,f.useEffect)(()=>{v({dbId:e,viewId:i}),g(null),C([]),re(``),ie(``),R(null)},[e,i]),(0,f.useEffect)(()=>{let e=window.setTimeout(()=>{ie(ne.trim())},250);return()=>window.clearTimeout(e)},[ne]);let Se=(0,f.useCallback)(async()=>{if(!a)try{let e=await A.list();me(e)}catch{}},[a]),Ce=(0,f.useCallback)(async(t={})=>{let{viewId:n=b,offset:r=0,append:i=!1,search:a=H}=t;i?I(!0):(_e.current?.abort(),P(e=>e||!h));let o=new AbortController;i||(_e.current=o);try{let t=await A.get({databaseId:e,viewId:n||void 0,search:a||void 0,offset:r,limit:100},o.signal);if(o.signal.aborted)return;g(t.database),oe(t.database.title),ce(t.database.description??``),d?.(t.database);let s=t.view?.id??t.database.views[0]?.id??null;!n&&s&&x(s),C(i?e=>{let n=new Set(e.map(e=>e.pageId)),r=[...e];for(let e of t.rows)n.has(e.pageId)||(n.add(e.pageId),r.push(e));return r}:t.rows),T(t.totalCount),D(t.hasMore),t.groupCounts&&k(t.groupCounts),t.relationTargets&&M(t.relationTargets),R(null)}catch(e){if(o.signal.aborted)return;R(e instanceof Error?e.message:String(e))}finally{o.signal.aborted||(P(!1),I(!1))}},[b,e,H,d,h]);(0,f.useEffect)(()=>(Ce({viewId:b,offset:0,append:!1,search:H}),()=>{_e.current?.abort()}),[e,b,H,o]),(0,f.useEffect)(()=>()=>{ve.current!==null&&window.clearTimeout(ve.current),ye.current!==null&&window.clearTimeout(ye.current)},[]);let we=(0,f.useCallback)(async(n,r)=>{let i=`${n.pageId}:${r.id}`;B(e=>{let t=new Set(e);return t.add(i),t}),R(null);try{let i=await y.runAiAutofill({databaseId:e,propertyId:r.id,pageIds:[n.pageId],onlyEmpty:!1,overwrite:!0});if(!i.ok){R(i.error?.message||t(`db.aiAutofill.failed`));return}let a=i.value.results.find(e=>e.pageId===n.pageId);a?.status===`updated`&&a.value!==void 0?C(e=>e.map(e=>e.pageId===n.pageId?{...e,properties:{...e.properties,[r.id]:a.value}}:e)):a?.status===`failed`&&R(a.error||t(`db.aiAutofill.failed`))}catch(e){R(e instanceof Error?e.message:t(`db.aiAutofill.failed`))}finally{B(e=>{let t=new Set(e);return t.delete(i),t})}},[e,t]),Te=(0,f.useCallback)(async(n,r)=>{ee(n),R(null);try{let i=await y.runAiAutofill({databaseId:e,propertyId:n,onlyEmpty:r.onlyEmpty,overwrite:r.overwrite,maxRows:100});if(!i.ok){R(i.error?.message||t(`db.aiAutofill.failed`));return}let a=new Map;for(let e of i.value.results)e.status===`updated`&&e.value!==void 0&&a.set(e.pageId,e.value);if(a.size>0&&C(e=>e.map(e=>a.has(e.pageId)?{...e,properties:{...e.properties,[n]:a.get(e.pageId)}}:e)),i.value.failed>0&&i.value.updated===0){let e=i.value.results.find(e=>e.status===`failed`)?.error;R(e||t(`db.aiAutofill.failed`))}}catch(e){R(e instanceof Error?e.message:t(`db.aiAutofill.failed`))}finally{ee(null)}},[e,t]),U=(0,f.useMemo)(()=>{if(!h)return null;if(b){let e=h.views.find(e=>e.id===b);if(e)return e}return h.views[0]??null},[h,b]),Ee=(0,f.useCallback)(()=>{!F&&E&&Ce({viewId:U?.id??b,offset:xe.current.length,append:!0,search:H})},[U?.id,b,H,Ce,E,F]),Oe=t=>{oe(t),g(e=>e&&{...e,title:t}),u?.(t),ve.current!==null&&window.clearTimeout(ve.current),ve.current=window.setTimeout(async()=>{try{await A.update({databaseId:e,title:t})}catch(e){R(e instanceof Error?e.message:String(e))}},350)},ke=t=>{ce(t),g(e=>e&&{...e,description:t}),ye.current!==null&&window.clearTimeout(ye.current),ye.current=window.setTimeout(async()=>{try{await A.update({databaseId:e,description:t})}catch(e){R(e instanceof Error?e.message:String(e))}},400)},W=async t=>{if(ue(!1),!h)return;let n=h.icon;g({...h,icon:t});try{await A.update({databaseId:e,icon:t})}catch(e){g(e=>e&&{...e,icon:n}),R(e instanceof Error?e.message:String(e))}},je=async(t,n)=>{if(h)try{let i=await A.createView({databaseId:e,type:t,name:n,isLinked:r,config:U?{visiblePropertyIds:U.config.visiblePropertyIds}:void 0});g(e=>e&&{...e,views:[...e.views,i]}),x(i.id)}catch(e){R(e instanceof Error?e.message:String(e))}},Me=async(e,t)=>{if(!h)return;let n=h.views;g({...h,views:h.views.map(n=>n.id===e?{...n,name:t}:n)});try{await A.updateView({viewId:e,name:t})}catch(e){g(e=>e&&{...e,views:n}),R(e instanceof Error?e.message:String(e))}},Ne=async e=>{if(!h||h.views.length<=1)return;let t=h.views,n=t.filter(t=>t.id!==e);g({...h,views:n}),b===e&&x(n[0]?.id??null);try{await A.deleteView(e)}catch(e){g(e=>e&&{...e,views:t}),R(e instanceof Error?e.message:String(e))}},Le=(0,f.useCallback)(async e=>{if(!h||!U)return;let t=U,n={...U.config,...e},r={...U,config:n};g(e=>e&&{...e,views:e.views.map(e=>e.id===U.id?r:e)});try{let t=await A.updateView({viewId:U.id,config:e});g(e=>e&&{...e,views:e.views.map(e=>e.id===U.id?t:e)}),(`filters`in e||`filterCombinator`in e||`sorts`in e||`groupByPropertyId`in e)&&Ce({viewId:U.id,offset:0,append:!1,search:H})}catch(e){g(e=>e&&{...e,views:e.views.map(e=>e.id===t.id?t:e)}),R(e instanceof Error?e.message:String(e))}},[U,H,Ce,h]),Re=(0,f.useCallback)(e=>{if(!U)return;let t=h?.properties.find(t=>t.id===e);if(t?.type===`formula`||t?.type===`rollup`)return;let n=(U.config.sorts??[])[0];!n||n.propertyId!==e?Le({sorts:[{propertyId:e,direction:`asc`}]}):n.direction===`asc`?Le({sorts:[{propertyId:e,direction:`desc`}]}):Le({sorts:[]})},[U,Le,h?.properties]),ze=(0,f.useCallback)((e,t)=>{if(!U)return;let n={...U.config.columnWidths??{},[e]:t};Le({columnWidths:n})},[U,Le]),Be=(0,f.useCallback)((e,t)=>{if(!U)return;let n={...U.config.columnAggregations??{}};t===`none`?delete n[e]:n[e]=t,Le({columnAggregations:n})},[U,Le]),Ve=(0,f.useCallback)(async t=>{if(!h)return;let n=++be.current,r=h,i={...h,properties:t};g(i),d?.(i);try{let i=await A.update({databaseId:e,properties:t});if(n!==be.current)return;g(i),d?.(i),(r.properties.length!==i.properties.length||r.properties.some(e=>e.type===`formula`||e.type===`rollup`)||i.properties.some(e=>e.type===`formula`||e.type===`rollup`))&&Ce({viewId:U?.id??b,offset:0,append:!1,search:H})}catch(e){if(n!==be.current)return;g(r),d?.(r),R(e instanceof Error?e.message:String(e))}},[U?.id,b,e,H,Ce,d,h]),He=(0,f.useCallback)(async(t,n,r)=>{if(!h||!h.properties.find(e=>e.id===t))return null;let i={id:he(`opt`),label:n,color:r},a=h.properties.map(e=>{if(e.id!==t)return e;let n={...e,options:[...e.options??[],i]};return e.type===`status`&&e.statusGroups&&e.statusGroups.length>0&&(n.statusGroups=e.statusGroups.map((e,t)=>t===0?{...e,optionIds:[...e.optionIds,i.id]}:e)),n}),o=h;g({...h,properties:a});try{let t=await A.update({databaseId:e,properties:a});return g(t),d?.(t),i}catch(e){return g(o),R(e instanceof Error?e.message:String(e)),null}},[e,d,h]),Ue=(0,f.useCallback)(async()=>{if(!h)return;let e={id:he(`opt`),label:t(`db.toolbar.statusNotStarted`),color:`gray`},n={id:he(`opt`),label:t(`db.toolbar.statusInProgress`),color:`blue`},r={id:he(`opt`),label:t(`db.toolbar.statusDone`),color:`green`},i={id:he(`prop`),name:t(`db.board.statusPropName`),type:`status`,sortOrder:h.properties.length,options:[e,n,r],statusGroups:[{id:`todo`,label:t(`db.toolbar.statusGroupTodo`),optionIds:[e.id]},{id:`in_progress`,label:t(`db.toolbar.statusGroupInProgress`),optionIds:[n.id]},{id:`complete`,label:t(`db.toolbar.statusGroupComplete`),optionIds:[r.id]}],width:148};await Ve([...h.properties,i]),Le({groupByPropertyId:i.id})},[Ve,Le,h,t]),We=(0,f.useCallback)(async(e,t,n)=>{let r=xe.current,i=O;C(r=>r.map(r=>{if(r.pageId!==e.pageId)return r;let i={...r.properties,[t.id]:n};return{...r,title:t.type===`title`?String(n??``):r.title,properties:i,updatedAt:Date.now()}}));try{let r=await A.updateRowProps({pageId:e.pageId,properties:{[t.id]:n}});r&&C(t=>t.map(t=>t.pageId===e.pageId?{...t,...r}:t)),t.type===`relation`&&Ce({viewId:U?.id??b,offset:0,append:!1,search:H})}catch(e){C(r),k(i),R(e instanceof Error?e.message:String(e))}},[U?.id,b,H,Ce,O]),Ge=(0,f.useCallback)(async t=>{if(h)try{let n=await A.createRow({databaseId:e,title:``,properties:t});if(C(e=>[...e,n]),T(e=>e+1),t&&U?.config?.groupByPropertyId){let e=t[U.config.groupByPropertyId],n=e?String(e):``;k(e=>({...e,[n]:(e[n]??0)+1}))}t||c(n.pageId,`peek`)}catch(e){R(e instanceof Error?e.message:String(e))}},[U?.config?.groupByPropertyId,e,c,h]),Ke=(0,f.useCallback)((e,t)=>{Ge({[e]:t})},[Ge]),qe=(0,f.useCallback)(async t=>{try{await A.createRow({databaseId:e,title:``,properties:t}),await Ce({viewId:U?.id??b,offset:0,append:!1,search:H})}catch(e){R(e instanceof Error?e.message:String(e))}},[U?.id,b,e,H,Ce]),Je=(0,f.useCallback)(async(e,t)=>{let n=xe.current;C(n=>n.map(n=>n.pageId===e?{...n,properties:{...n.properties,...t},updatedAt:Date.now()}:n));try{await A.updateRowProps({pageId:e,properties:t}),h?.properties.some(e=>e.type===`formula`||e.type===`rollup`)&&Ce({viewId:U?.id??b,offset:0,append:!1,search:H})}catch(e){C(n),R(e instanceof Error?e.message:String(e))}},[U?.id,b,H,Ce,h]),Ye=(0,f.useCallback)(async(t,n)=>{let r=xe.current,i=O,a=r.find(e=>e.pageId===t);if(!a)return;let o=n.groupPropertyId,s=o?a.properties[o]??null:null,c=o?n.groupValue??null:null,l={...a,properties:o?{...a.properties,[o]:n.groupValue??null}:a.properties},u=r.filter(e=>e.pageId!==t),d=u.length;if(n.beforePageId){let e=u.findIndex(e=>e.pageId===n.beforePageId);e>=0&&(d=e)}else if(n.afterPageId){let e=u.findIndex(e=>e.pageId===n.afterPageId);e>=0&&(d=e+1)}let f=[...u];if(f.splice(d,0,l),C(f),o&&s!==c){let e=s?String(s):``,t=c?String(c):``;k(n=>({...n,[e]:Math.max(0,(n[e]??1)-1),[t]:(n[t]??0)+1}))}try{let r=await A.reorderRow({databaseId:e,pageId:t,beforePageId:n.beforePageId??null,afterPageId:n.afterPageId??null,groupPropertyId:n.groupPropertyId??null,groupValue:n.groupValue});r&&C(e=>e.map(e=>e.pageId===t?{...e,...r}:e))}catch(e){C(r),k(i),R(e instanceof Error?e.message:String(e))}},[e,O]),Xe=[`mn-db-root`,n?`embedded`:`fullpage`,s||``].filter(Boolean).join(` `);return N&&!h?(0,m.jsx)(`div`,{className:Xe,children:(0,m.jsx)(`div`,{className:`mn-db-loading`,children:t(`db.loading`)})}):h?(0,m.jsxs)(`div`,{className:Xe,children:[n?(0,m.jsxs)(`div`,{className:`mn-db-embed-head`,children:[(0,m.jsxs)(`div`,{className:`mn-db-embed-title-group`,children:[(0,m.jsx)(`span`,{children:h.icon||`🗂️`}),(0,m.jsx)(`span`,{className:`mn-db-embed-title`,children:h.title||t(`db.untitled`)}),r&&(0,m.jsx)(`span`,{className:`mn-db-linked-badge`,children:t(`db.linked`)})]}),(0,m.jsxs)(`div`,{className:`mn-db-embed-actions`,children:[p&&(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-btn sm`,title:t(`ai.askDshTooltip`),onClick:()=>p(h,S,w),children:[`✦ `,t(`ai.askDsh`)]}),l&&(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-btn sm`,title:t(`db.openAsFullPage`),onClick:()=>l(h.pageId),children:[`⤢ `,t(`db.open`)]})]})]}):(0,m.jsxs)(`div`,{className:`mn-db-header`,children:[(0,m.jsxs)(`div`,{className:`mn-db-header-row`,children:[(0,m.jsx)(`button`,{ref:fe,type:`button`,className:`mn-db-icon-btn`,title:t(`page.changeIcon`),onClick:()=>ue(e=>!e),children:h.icon||`🗂️`}),(0,m.jsx)(`input`,{type:`text`,className:`mn-db-title-input`,placeholder:t(`db.untitled`),value:ae,onChange:e=>Oe(e.target.value)}),p&&(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-btn sm outline`,style:{marginLeft:`auto`,flexShrink:0},title:t(`ai.askDshTooltip`),onClick:()=>p(h,S,w),children:[`✦ `,t(`ai.askDsh`)]})]}),(0,m.jsx)(`input`,{type:`text`,className:`mn-db-desc-input`,placeholder:t(`db.descPlaceholder`),value:se,onChange:e=>ke(e.target.value)}),le&&(0,m.jsxs)(De,{anchorEl:fe.current,minWidth:260,maxWidth:290,onClose:()=>ue(!1),children:[(0,m.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(8, 1fr)`,gap:2},children:te.map(e=>(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn icon`,style:{fontSize:18,width:30,height:30},onClick:()=>void W(e),children:e},e))}),h.icon&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`mn-db-menu-sep`}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-menu-item`,onClick:()=>void W(null),children:t(`page.removeIcon`)})]})]})]}),L&&(0,m.jsxs)(`div`,{className:`mn-db-error-banner`,children:[(0,m.jsx)(`span`,{children:L}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,style:{color:`inherit`},onClick:()=>R(null),children:`✕`})]}),(0,m.jsx)(rt,{schema:h,activeView:U,search:ne,availableDatabases:ge,onSearchChange:re,onSelectView:x,onCreateView:je,onRenameView:Me,onDeleteView:Ne,onUpdateViewConfig:Le,onUpdateProperties:Ve,onCreateRow:()=>void Ge(),onOpenDatabasesPicker:()=>void Se(),aiBusyColumnId:V,onRunAiAutofill:(e,t)=>void Te(e,t),t}),(0,m.jsx)(`div`,{className:`mn-db-content`,children:U?.type===`board`?(0,m.jsx)(Ae,{schema:h,view:U,rows:S,totalCount:w,hasMore:E,loadingMore:F,groupCounts:O,relationTargets:j,onLoadMore:Ee,onMoveCard:Ye,onCreateRowInGroup:Ke,onUpdateCell:We,onCreateOption:He,onOpenRow:c,onAddStatusProperty:()=>void Ue(),t}):U?.type===`gallery`?(0,m.jsx)(Fe,{schema:h,view:U,rows:S,totalCount:w,hasMore:E,loadingMore:F,relationTargets:j,onLoadMore:Ee,onUpdateCell:We,onCreateOption:He,onOpenRow:c,onCreateRow:()=>void Ge(),t}):U?.type===`list`?(0,m.jsx)(Ie,{schema:h,view:U,rows:S,totalCount:w,hasMore:E,loadingMore:F,relationTargets:j,onLoadMore:Ee,onUpdateCell:We,onCreateOption:He,onOpenRow:c,onCreateRow:()=>void Ge(),t}):U?.type===`calendar`?(0,m.jsx)(Pe,{database:h,view:U,rows:S,t,onOpenRow:e=>c(e,`peek`),onCreateRow:qe,onUpdateRowProps:Je,onUpdateViewConfig:Le}):(0,m.jsx)(Qe,{schema:h,view:U,rows:S,totalCount:w,hasMore:E,loadingMore:F,relationTargets:j,onLoadMore:Ee,onUpdateCell:We,onCreateOption:He,onOpenRow:c,onCreateRow:()=>void Ge(),onSortColumn:Re,onResizeColumn:ze,onChangeAggregation:Be,onTriggerAiAutofill:(e,t)=>void we(e,t),onRunAiAutofillBatch:(e,t)=>void Te(e,t),aiBusyKeys:z,aiBusyColumnId:V,t})})]}):(0,m.jsx)(`div`,{className:Xe,children:(0,m.jsxs)(`div`,{className:`mn-db-empty`,children:[(0,m.jsx)(`div`,{children:L||t(`db.loadError`)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn outline sm`,onClick:()=>void Ce({viewId:b,offset:0,append:!1}),children:t(`shell.retry`)})]})})}let at=2048,ot=/\.(?:md|markdown)$/i,st=/\.csv$/i,ct=/\.(?:png|jpe?g|webp|gif|svg)$/i,lt=/\.zip$/i,ut=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t+=1){let n=t;for(let e=0;e<8;e+=1)n=n&1?0xedb88320^n>>>1:n>>>1;e[t]=n>>>0}return e})();function dt(e){let t=0xffffffff;for(let n=0;n<e.length;n+=1)t=ut[(t^e[n])&255]^t>>>8;return(t^0xffffffff)>>>0}function ft(e=new Date){let t=Math.min(2107,Math.max(1980,e.getUTCFullYear())),n=e.getUTCMonth()+1,r=e.getUTCDate(),i=e.getUTCHours(),a=e.getUTCMinutes(),o=Math.floor(e.getUTCSeconds()/2);return{dosDate:t-1980<<9|n<<5|r,dosTime:i<<11|a<<5|o}}function pt(e){let t=new TextEncoder,{dosDate:n,dosTime:r}=ft(),i=[],a=[],o=0,s=0;for(let c of e){let e=c.name.replace(/\\/g,`/`).replace(/^\.?\//,``);if(!e||e.includes(`..`)||e.includes(`\0`))continue;let l=t.encode(e),u=c.data,d=dt(u),f=new Uint8Array(30),p=new DataView(f.buffer);p.setUint32(0,67324752,!0),p.setUint16(4,20,!0),p.setUint16(6,at,!0),p.setUint16(8,0,!0),p.setUint16(10,r,!0),p.setUint16(12,n,!0),p.setUint32(14,d,!0),p.setUint32(18,u.length,!0),p.setUint32(22,u.length,!0),p.setUint16(26,l.length,!0),p.setUint16(28,0,!0),i.push(f,l,u);let m=new Uint8Array(46),h=new DataView(m.buffer);h.setUint32(0,33639248,!0),h.setUint16(4,20,!0),h.setUint16(6,20,!0),h.setUint16(8,at,!0),h.setUint16(10,0,!0),h.setUint16(12,r,!0),h.setUint16(14,n,!0),h.setUint32(16,d,!0),h.setUint32(20,u.length,!0),h.setUint32(24,u.length,!0),h.setUint16(28,l.length,!0),h.setUint32(42,o,!0),a.push(m,l),o+=f.length+l.length+u.length,s+=1}let c=0;for(let e of a)c+=e.length;let l=new Uint8Array(22),u=new DataView(l.buffer);u.setUint32(0,0x6054b50,!0),u.setUint16(8,s,!0),u.setUint16(10,s,!0),u.setUint32(12,c,!0),u.setUint32(16,o,!0);let d=o+c+l.length,f=new Uint8Array(d),p=0;for(let e of i)f.set(e,p),p+=e.length;for(let e of a)f.set(e,p),p+=e.length;return f.set(l,p),f}function mt(e){return new Promise(t=>{e.file?e.file(e=>t(e),()=>t(null)):t(null)})}async function ht(e){if(!e.createReader)return[];let t=e.createReader(),n=[];for(;;){let e=await new Promise(e=>{t.readEntries(t=>e(t),()=>e([]))});if(e.length===0)break;n.push(...e)}return n}async function gt(e,t,n){if(!e.name||e.name.startsWith(`.`))return;let r=t?`${t}/${e.name}`:e.name;if(e.isFile){if(!ot.test(e.name)&&!st.test(e.name)&&!ct.test(e.name))return;let t=await mt(e);t&&n.push({path:r,file:t})}else if(e.isDirectory){let t=await ht(e);for(let e of t)await gt(e,r,n)}}async function _t(e,t){let n=[],r=0,i=0,a=0;for(let e of t){if(ot.test(e.path))r+=1;else if(st.test(e.path))i+=1;else if(ct.test(e.path))a+=1;else continue;let t=await e.file.arrayBuffer();n.push({name:e.path,data:new Uint8Array(t)})}if(r+i===0)return null;let o=pt(n);return{kind:`folder`,label:e,filename:`${e}.zip`,bytes:o,markdownCount:r+i,assetCount:a,sizeBytes:o.byteLength}}async function vt(e){if(lt.test(e.name)){let t=await e.arrayBuffer();return{kind:`zip`,label:e.name,filename:e.name,bytes:new Uint8Array(t),sizeBytes:e.size}}if(ot.test(e.name)||st.test(e.name)){let t=await e.arrayBuffer();return{kind:`file`,label:e.name,filename:e.name,bytes:new Uint8Array(t),markdownCount:1,assetCount:0,sizeBytes:e.size}}return null}async function yt(e){let t=e.items?Array.from(e.items):[],n=[];for(let e of t){if(e.kind!==`file`)continue;let t=e.webkitGetAsEntry,r=typeof t==`function`?t.call(e):null;r&&n.push(r)}if(n.length===0)return bt(e.files);if(n.length===1&&n[0].isFile){let e=await mt(n[0]);return e?vt(e):null}if(n.length===1&&n[0].isDirectory){let e=n[0],t=[],r=await ht(e);for(let e of r)await gt(e,``,t);return _t(e.name||`Imported`,t)}let r=[];for(let e of n)await gt(e,``,r);return _t(`imported-bundle`,r)}async function bt(e){let t=e?Array.from(e):[];return t.length===0?null:t.length===1?vt(t[0]):_t(`imported-bundle`,t.filter(e=>ot.test(e.name)||st.test(e.name)||ct.test(e.name)).map(e=>({path:e.webkitRelativePath||e.name,file:e})))}let xt=[`.md`,`.markdown`,`.csv`,`.zip`],St=/\.(?:md|markdown|csv|zip)$/i;function Ct(e,t){let n=e?.trim();if(n){if(t===`import`&&St.test(n)){let e=Math.max(n.lastIndexOf(`\\`),n.lastIndexOf(`/`));if(e>0){let t=n.slice(0,e);return/^[A-Za-z]:$/.test(t)?`${t}\\`:t}if(e===0)return`/`}return n}}function wt(e){return typeof e!=`number`||!Number.isFinite(e)||e<0?``:e<1024?`${e} B`:e<1048576?`${(e/1024).toFixed(1)} KB`:`${(e/1048576).toFixed(1)} MB`}function Tt(e){if(!e)return[];let t=/^([A-Za-z]:[\\/])(.*)$/.exec(e);if(t){let e=t[1].replace(/\//g,`\\`),n=t[2].split(/[\\/]+/).filter(Boolean),r=[{label:e,path:e}],i=e;for(let e of n)i=i.endsWith(`\\`)?`${i}${e}`:`${i}\\${e}`,r.push({label:e,path:i});return r}let n=e.split(`/`).filter(Boolean),r=[{label:`/`,path:`/`}],i=``;for(let e of n)i=`${i}/${e}`,r.push({label:e,path:i});return r}function Et(){return(0,m.jsx)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.4`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,m.jsx)(`path`,{d:`M2 4.5A1 1 0 0 1 3 3.5h3.2l1.2 1.5H13a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z`})})}function Dt(){return(0,m.jsxs)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.35`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,m.jsx)(`rect`,{x:`2.5`,y:`2`,width:`11`,height:`12`,rx:`1.6`}),(0,m.jsx)(`path`,{d:`M8 2v2M8 5.5v1M8 8v1M6.8 10.5h2.4v2H6.8z`})]})}function G(){return(0,m.jsxs)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.35`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,m.jsx)(`path`,{d:`M4 2h5.2L12.5 5.3V13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z`}),(0,m.jsx)(`path`,{d:`M9 2v3.5h3.5M5.5 8.5h5M5.5 11h3.5`})]})}function Ot(e){let{title:t,initialDir:n,allowCreate:r=!0,rejectRoot:i=!1,selectionMode:a=`folder`,t:o,onSelect:s,onClose:c}=e,l=a===`import`,u=(e,t)=>{try{let n=o(e);return n&&n!==e?n:t}catch{return t}},[d,p]=(0,f.useState)(``),[h,g]=(0,f.useState)(null),[_,v]=(0,f.useState)(!1),[b,x]=(0,f.useState)([]),[S,C]=(0,f.useState)([]),[w,T]=(0,f.useState)([]),[E,D]=(0,f.useState)(null),[O,k]=(0,f.useState)(!1),[A,j]=(0,f.useState)(!1),[M,N]=(0,f.useState)(``),[P,F]=(0,f.useState)(!0),[I,L]=(0,f.useState)(null),[R,z]=(0,f.useState)(!1),[B,V]=(0,f.useState)(``),[ee,te]=(0,f.useState)(!1),ne=(0,f.useRef)(null),re=(0,f.useRef)(0),H=(0,f.useCallback)(async(e,t,n=!1)=>{let r=++re.current;F(!0),L(null),D(null);let i=l?xt:void 0,a=await y.listDirectories({dir:e?.trim()||void 0,showHidden:t,...i?{includeExtensions:i}:{}});if(r===re.current){if(a.ok)p(a.value.currentDir),g(a.value.parentDir),v(a.value.isRoot),x(a.value.shortcuts),C(a.value.drives),T(a.value.entries),k(a.value.truncated),N(``),F(!1);else{if(n&&e){let e=await y.listDirectories({showHidden:t,...i?{includeExtensions:i}:{}});if(r!==re.current)return;if(e.ok){p(e.value.currentDir),g(e.value.parentDir),v(e.value.isRoot),x(e.value.shortcuts),C(e.value.drives),T(e.value.entries),k(e.value.truncated),N(``),F(!1);return}}L(a.error.message),F(!1)}}},[l]);(0,f.useEffect)(()=>{H(Ct(n,a),A,!0)},[n,a]),(0,f.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),R?(z(!1),V(``)):c())};return document.addEventListener(`keydown`,e,!0),()=>document.removeEventListener(`keydown`,e,!0)},[R,c]),(0,f.useEffect)(()=>{R&&ne.current?.focus()},[R]);let ie=(0,f.useMemo)(()=>Tt(d),[d]),ae=(0,f.useMemo)(()=>{let e=M.trim().toLowerCase();return e?w.filter(t=>t.name.toLowerCase().includes(e)):w},[w,M]),oe=e=>e===`home`?u(`port.shortcutHome`,`主目录`):e===`desktop`?u(`port.shortcutDesktop`,`桌面`):e===`documents`?u(`port.shortcutDocuments`,`文档`):u(`port.shortcutDownloads`,`下载`),se=async()=>{let e=B.trim();if(!e||!d||ee)return;te(!0),L(null);let t=await y.createDirectory({parentDir:d,name:e});te(!1),t.ok?(z(!1),V(``),H(t.value.path,A,!1)):L(t.error.message)},ce=i&&_&&!E,le=E?E.path:d,ue=E?u(`port.pickerSelectFile`,`选择此文件`):l?u(`port.pickerSelectFolder`,`选择当前文件夹`):u(`port.pickerSelectCurrent`,`选择此文件夹`);return(0,m.jsxs)(`div`,{className:`mn-fp-backdrop`,onMouseDown:e=>e.stopPropagation(),onDoubleClick:e=>{e.preventDefault(),e.stopPropagation()},onClick:e=>{e.stopPropagation(),c()},children:[(0,m.jsxs)(`div`,{className:`mn-fp-modal`,role:`dialog`,"aria-modal":`true`,"aria-label":t,onDoubleClick:e=>{e.preventDefault(),e.stopPropagation()},onClick:e=>e.stopPropagation(),children:[(0,m.jsxs)(`div`,{className:`mn-fp-head`,children:[(0,m.jsx)(`h3`,{children:t}),(0,m.jsx)(`button`,{type:`button`,className:`mn-port-icon`,onClick:c,"aria-label":u(`common.close`,`关闭`),children:`✕`})]}),(b.length>0||S.length>0)&&(0,m.jsxs)(`div`,{className:`mn-fp-shortcuts`,children:[b.map(e=>{let t=d.toLowerCase()===e.path.toLowerCase();return(0,m.jsx)(`button`,{type:`button`,className:`mn-fp-chip${t?` active`:``}`,onClick:()=>void H(e.path,A,!1),children:oe(e.kind)},e.kind)}),S.length>0&&(0,m.jsx)(`span`,{className:`mn-fp-chip-sep`,"aria-hidden":`true`}),S.map(e=>{let t=d.toLowerCase()===e.toLowerCase();return(0,m.jsx)(`button`,{type:`button`,className:`mn-fp-chip drive${t?` active`:``}`,onClick:()=>void H(e,A,!1),children:e},e)})]}),(0,m.jsxs)(`div`,{className:`mn-fp-nav`,children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-fp-btn`,disabled:P||!h,onClick:()=>{h&&H(h,A,!1)},title:u(`port.pickerUp`,`上一级`),children:`↑`}),(0,m.jsx)(`div`,{className:`mn-fp-crumbs`,role:`navigation`,"aria-label":`path`,children:ie.map((e,t)=>(0,m.jsxs)(f.default.Fragment,{children:[t>0&&(0,m.jsx)(`span`,{className:`mn-fp-crumb-sep`,children:`/`}),(0,m.jsx)(`button`,{type:`button`,className:`mn-fp-crumb${t===ie.length-1?` active`:``}`,onClick:()=>void H(e.path,A,!1),children:e.label.replace(/\\$/,``)||e.label})]},e.path))}),r&&(0,m.jsxs)(`button`,{type:`button`,className:`mn-fp-btn`,disabled:P||!d,onClick:()=>{L(null),z(e=>!e)},children:[`+ `,u(`port.pickerNewFolder`,`新建文件夹`)]})]}),(0,m.jsxs)(`div`,{className:`mn-fp-tools`,children:[(0,m.jsx)(`input`,{type:`text`,className:`mn-fp-filter`,placeholder:u(`port.pickerFilterPlaceholder`,`筛选当前文件夹…`),value:M,onChange:e=>N(e.target.value)}),(0,m.jsxs)(`label`,{className:`mn-fp-hidden-toggle`,children:[(0,m.jsx)(`input`,{type:`checkbox`,checked:A,onChange:e=>{let t=e.target.checked;j(t),H(d||n,t,!1)}}),(0,m.jsx)(`span`,{children:u(`port.pickerShowHidden`,`显示隐藏文件夹`)})]})]}),R&&r&&(0,m.jsxs)(`div`,{className:`mn-fp-mkdir-row`,children:[(0,m.jsx)(`input`,{ref:ne,type:`text`,className:`mn-fp-filter`,placeholder:u(`port.pickerNewFolderPlaceholder`,`输入新文件夹名称…`),value:B,disabled:ee,onChange:e=>V(e.target.value),onKeyDown:e=>{e.key===`Enter`&&!e.nativeEvent.isComposing&&(e.preventDefault(),se())}}),(0,m.jsx)(`button`,{type:`button`,className:`mn-port-primary`,style:{minWidth:72,minHeight:30,padding:`4px 12px`},disabled:ee||!B.trim(),onClick:()=>{se()},children:u(`port.pickerCreate`,`创建`)})]}),I&&(0,m.jsx)(`div`,{className:`mn-fp-error`,children:I}),ce&&(0,m.jsx)(`div`,{className:`mn-fp-warn`,children:u(`port.pickerRootBlocked`,`不能直接选择磁盘根目录，请进入或新建一个子文件夹。`)}),(0,m.jsxs)(`div`,{className:`mn-fp-list`,onClick:e=>{e.target===e.currentTarget&&E&&D(null)},children:[P?(0,m.jsx)(`div`,{className:`mn-fp-empty`,children:u(`common.loading`,`加载中…`)}):ae.length===0?(0,m.jsx)(`div`,{className:`mn-fp-empty`,children:l?u(`port.pickerEmptyImport`,`此目录下没有可导入的文件或子文件夹`):u(`port.pickerEmpty`,`此目录下没有子文件夹`)}):ae.map(e=>{let t=e.kind===`file`,n=t&&E?.path===e.path,r=t&&(e.ext===`.zip`||/\.zip$/i.test(e.name));return(0,m.jsxs)(`button`,{type:`button`,className:`mn-fp-item${t?` is-file`:``}${n?` is-selected`:``}`,onClick:()=>{t?D(t=>t?.path===e.path?null:e):H(e.path,A,!1)},onDoubleClick:n=>{t&&(n.preventDefault(),n.stopPropagation(),s(e.path))},title:e.path,children:[(0,m.jsx)(`span`,{className:`mn-fp-item-icon${r?` is-zip`:``}`,children:t?r?(0,m.jsx)(Dt,{}):(0,m.jsx)(G,{}):(0,m.jsx)(Et,{})}),(0,m.jsx)(`span`,{className:`mn-fp-item-name`,children:e.name}),t&&(0,m.jsxs)(`span`,{className:`mn-fp-item-meta`,children:[r?`ZIP`:/\.csv$/i.test(e.name)?`CSV`:`MD`,typeof e.size==`number`?` · ${wt(e.size)}`:``]})]},e.path)}),O&&(0,m.jsx)(`div`,{className:`mn-fp-truncated`,children:`仅显示前 500 项，可使用上方筛选缩小范围。`})]}),(0,m.jsxs)(`div`,{className:`mn-fp-foot`,children:[(0,m.jsx)(`div`,{className:`mn-fp-current`,title:le,children:le}),(0,m.jsxs)(`div`,{className:`mn-fp-foot-actions`,children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-port-secondary`,onClick:c,children:u(`common.cancel`,`取消`)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-port-primary`,disabled:P||!le||ce,onClick:e=>{e.preventDefault(),e.stopPropagation(),s(le)},children:ue})]})]})]}),(0,m.jsx)(`style`,{children:`
        .mn-fp-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1050;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(15, 23, 42, 0.36);
        }
        .mn-fp-modal {
          width: min(600px, 100%);
          max-height: min(620px, calc(100vh - 40px));
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border-radius: 14px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
          background: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base, #ffffff));
          box-shadow: 0 24px 64px rgba(15, 23, 42, 0.28);
          color: var(--dsw-alias-label-primary, #1f2329);
        }
        .mn-fp-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px 10px;
          border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.08));
        }
        .mn-fp-head h3 {
          margin: 0;
          font-size: 15px;
          font-weight: 650;
        }
        .mn-fp-shortcuts {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
          padding: 10px 18px 0;
        }
        .mn-fp-chip {
          height: 26px;
          padding: 0 10px;
          border-radius: 999px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
          background: transparent;
          color: inherit;
          font: inherit;
          font-size: 12px;
          cursor: pointer;
        }
        .mn-fp-chip:hover {
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
        }
        .mn-fp-chip.active {
          border-color: var(--dsw-alias-state-business-primary, #4f46e5);
          background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
          color: var(--dsw-alias-state-business-primary, #4f46e5);
          font-weight: 600;
        }
        .mn-fp-chip-sep {
          width: 1px;
          height: 16px;
          background: var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
          margin: 0 2px;
        }
        .mn-fp-nav {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px 6px;
        }
        .mn-fp-btn {
          flex-shrink: 0;
          height: 30px;
          padding: 0 10px;
          border-radius: 7px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
          background: transparent;
          color: inherit;
          font: inherit;
          font-size: 12px;
          cursor: pointer;
          white-space: nowrap;
        }
        .mn-fp-btn:hover:not(:disabled) {
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
        }
        .mn-fp-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .mn-fp-crumbs {
          flex: 1;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 2px;
          overflow-x: auto;
          padding: 3px 8px;
          border-radius: 7px;
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.04));
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.08));
          scrollbar-width: none;
        }
        .mn-fp-crumbs::-webkit-scrollbar {
          display: none;
        }
        .mn-fp-crumb {
          flex-shrink: 0;
          border: 0;
          background: transparent;
          color: var(--dsw-alias-label-secondary, #646a73);
          font: inherit;
          font-size: 12px;
          padding: 2px 4px;
          border-radius: 4px;
          cursor: pointer;
        }
        .mn-fp-crumb:hover {
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.08));
          color: var(--dsw-alias-label-primary, #1f2329);
        }
        .mn-fp-crumb.active {
          color: var(--dsw-alias-label-primary, #1f2329);
          font-weight: 600;
        }
        .mn-fp-crumb-sep {
          opacity: 0.4;
          font-size: 11px;
        }
        .mn-fp-tools {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 4px 18px 8px;
        }
        .mn-fp-filter {
          flex: 1;
          min-width: 0;
          height: 30px;
          padding: 0 9px;
          border-radius: 7px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
          background: var(--dsw-alias-bg-base, #ffffff);
          color: inherit;
          font: inherit;
          font-size: 12.5px;
          outline: none;
        }
        .mn-fp-filter:focus {
          border-color: var(--dsw-alias-state-business-primary, #4f46e5);
        }
        .mn-fp-hidden-toggle {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          opacity: 0.72;
          cursor: pointer;
          user-select: none;
        }
        .mn-fp-mkdir-row {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0 18px 8px;
        }
        .mn-fp-error {
          margin: 0 18px 8px;
          padding: 6px 10px;
          border-radius: 7px;
          font-size: 12px;
          color: #dc2626;
          background: rgba(220, 38, 38, 0.08);
          border: 1px solid rgba(220, 38, 38, 0.24);
        }
        .mn-fp-warn {
          margin: 0 18px 8px;
          padding: 6px 10px;
          border-radius: 7px;
          font-size: 12px;
          color: #b45309;
          background: rgba(217, 119, 6, 0.09);
          border: 1px solid rgba(217, 119, 6, 0.25);
        }
        .mn-fp-list {
          flex: 1;
          min-height: 200px;
          max-height: 300px;
          overflow-y: auto;
          margin: 0 18px 10px;
          padding: 4px;
          border-radius: 9px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
          background: var(--dsw-alias-bg-base, #ffffff);
          display: flex;
          flex-direction: column;
          gap: 1px;
        }
        .mn-fp-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 7px 10px;
          border: 0;
          border-radius: 6px;
          background: transparent;
          color: inherit;
          font: inherit;
          font-size: 13px;
          text-align: left;
          cursor: pointer;
        }
        .mn-fp-item:hover {
          background: var(--dsw-alias-interactive-bg-hover, rgba(15, 23, 42, 0.06));
        }
        .mn-fp-item.is-selected {
          background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
          box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 45%, transparent);
          font-weight: 600;
        }
        .mn-fp-item-icon {
          flex-shrink: 0;
          display: inline-flex;
          color: var(--dsw-alias-label-tertiary, #81858c);
        }
        .mn-fp-item.is-selected .mn-fp-item-icon {
          color: var(--dsw-alias-state-business-primary, #4f46e5);
        }
        .mn-fp-item-name {
          flex: 1;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .mn-fp-item-meta {
          flex-shrink: 0;
          font-size: 11px;
          font-weight: 500;
          opacity: 0.56;
          white-space: nowrap;
        }
        .mn-fp-empty,
        .mn-fp-truncated {
          padding: 20px 12px;
          text-align: center;
          font-size: 12px;
          opacity: 0.58;
        }
        .mn-fp-truncated {
          padding: 8px 10px;
        }
        .mn-fp-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 18px 14px;
          border-top: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
        }
        .mn-fp-current {
          flex: 1;
          min-width: 0;
          font-size: 12px;
          opacity: 0.68;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .mn-fp-foot-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }
      `})]})}let kt=`dsh-my-notion.portability.dir.`,At=`dsh-my-notion.portability.exportFormat`;function jt(){try{return typeof localStorage>`u`?`zip`:localStorage.getItem(At)===`folder`?`folder`:`zip`}catch{return`zip`}}function Mt(e){try{if(typeof localStorage>`u`)return;localStorage.setItem(At,e)}catch{}}function Nt(e){return e<1024?`${e} B`:e<1048576?`${(e/1024).toFixed(1)} KB`:`${(e/1048576).toFixed(1)} MB`}function Pt(e){try{return typeof localStorage<`u`?localStorage.getItem(`${kt}${e}`)??``:``}catch{return``}}function Ft(e,t){try{if(typeof localStorage>`u`)return;t?localStorage.setItem(`${kt}${e}`,t):localStorage.removeItem(`${kt}${e}`)}catch{}}let It=[`export`,`import`,`backup`];function Lt(e){if(typeof e==`string`)return e;if(e&&typeof e==`object`&&`message`in e){let t=e.message;if(typeof t==`string`&&t)return t}if(e==null)return`Unknown error`;try{return JSON.stringify(e)}catch{return String(e)}}function Rt(e){let{spaces:t,activeSpaceId:n,activePageId:r,t:i,onClose:a,onExport:o,onImportMarkdown:s,onImportUpload:c,onCreateBackup:l}=e,u=(e,t)=>{try{let n=i(e);return n&&n!==e?n:t}catch{return t}},[d,p]=(0,f.useState)(`export`),[h,g]=(0,f.useState)(r?`page`:n?`space`:`all`),[_,v]=(0,f.useState)(()=>jt()),[y,b]=(0,f.useState)(n??t[0]?.id??``),[x,S]=(0,f.useState)(()=>({export:Pt(`export`),import:Pt(`import`),backup:Pt(`backup`)})),[C,w]=(0,f.useState)(!1),T=(0,f.useRef)(0),E=(0,f.useRef)(null),D=(0,f.useRef)(0),[O,k]=(0,f.useState)(null),[A,j]=(0,f.useState)(!1),[M,N]=(0,f.useState)(!1),[P,F]=(0,f.useState)(null),[I,L]=(0,f.useState)(!0),[R,z]=(0,f.useState)(!1),[B,V]=(0,f.useState)(null),ee=x[d]??``,te=e=>{S(t=>({...t,[d]:e})),Ft(d,e.trim()),d===`import`&&e.trim()&&(k(null),F(null)),V(null)};(0,f.useEffect)(()=>{!y&&t.length>0&&b(n??t[0]?.id??``)},[n,y,t]),(0,f.useEffect)(()=>{let e=e=>{e.key===`Escape`&&!R&&!C&&(e.preventDefault(),a())};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[R,C,a]);let ne=e=>{R||(p(e),V(null),F(null),D.current=0,j(!1))},re=h===`all`||h===`page`&&!!r||h===`space`&&!!n,H=R||M||(d===`import`?!y||!O&&!ee.trim():!ee.trim())||d===`export`&&!re,ie=(e,t)=>{let n=[],r=e===`export`?u(`port.exportSuccess`,`Export complete`):e===`import`?u(`port.importSuccess`,`Markdown imported`):u(`port.backupSuccess`,`Backup created`);return e===`export`&&t?(n.push(u(`port.pagesExported`,`Pages`)+`: ${Number(t.pagesExported??0)}`),n.push(u(`port.databasesExported`,`Databases`)+`: ${Number(t.databasesExported??0)}`),n.push(u(`port.assetsCopied`,`Assets`)+`: ${Number(t.assetsCopied??0)}`),n.push(u(`port.filesWritten`,`Files written`)+`: ${Number(t.filesWritten??0)}`),t.format===`zip`&&typeof t.bundleBytes==`number`&&n.push(u(`port.bundleSize`,`Archive size`)+`: ${Nt(t.bundleBytes)}`),t.outputPath?n.push(String(t.outputPath)):t.targetDir&&n.push(String(t.targetDir))):e===`import`&&t?(n.push(u(`port.pagesImported`,`Imported pages`)+`: ${Number(t.importedPages??0)}`),Number(t.importedDatabases??0)>0&&n.push(u(`port.databasesImported`,`Databases imported`)+`: ${Number(t.importedDatabases??0)}`),n.push(u(`port.assetsImported`,`Imported assets`)+`: ${Number(t.assetsImported??0)}`),t.skipped!==void 0&&n.push(u(`port.skipped`,`Skipped`)+`: ${Number(t.skipped??0)}`)):e===`backup`&&t&&(t.backupDir&&n.push(String(t.backupDir)),t.manifest&&(n.push(u(`port.backupPages`,`Pages`)+`: ${Number(t.manifest.pageCount??0)}`),n.push(u(`port.backupAssets`,`Assets`)+`: ${Number(t.manifest.assetCount??0)}`))),{ok:!0,title:r,lines:n}},ae=async()=>{if(!(R||M||Date.now()-T.current<300)){z(!0),V(null);try{let e;e=d===`export`?await o({scope:h,...h===`page`?{pageId:r}:{},...h===`space`?{spaceId:n}:{},targetDir:ee.trim(),includeAssets:I,format:_}):d===`import`?O?await c({spaceId:y,filename:O.filename,kind:O.kind,bytes:O.bytes}):await s({spaceId:y,sourcePath:ee.trim()}):await l({targetDir:ee.trim()}),!e||typeof e!=`object`?V({ok:!1,title:u(`port.failed`,`Operation failed`),lines:[u(`port.emptyResponse`,`The host returned an empty response.`)]}):e.ok===!1?V({ok:!1,title:u(`port.failed`,`Operation failed`),lines:[Lt(e.error)]}):V(ie(d,e.value))}catch(e){V({ok:!1,title:u(`port.failed`,`Operation failed`),lines:[Lt(e)]})}finally{z(!1)}}},oe=e=>e===`export`?u(`port.tabExport`,`导出 Markdown`):e===`import`?u(`port.tabImport`,`导入 Markdown`):u(`port.tabBackup`,`创建备份`),se=()=>R?u(`port.working`,`处理中…`):d===`export`?u(`port.exportAction`,`开始导出`):d===`import`?u(`port.importAction`,`开始导入`):u(`port.backupAction`,`创建备份`),ce=()=>d===`export`?u(`port.exportAgain`,`再次导出`):d===`import`?u(`port.importAgain`,`继续导入`):u(`port.backupAgain`,`再次备份`),le=H===!1,ue=async e=>{N(!0),F(null),V(null);try{let t=await e;if(!t){F(u(`port.dropUnsupported`,`未找到可导入的 .md 文件或 .zip 压缩包。`));return}k(t)}catch(e){F(Lt(e))}finally{N(!1)}};return(0,m.jsxs)(`div`,{className:`mn-port-backdrop`,onClick:()=>{!R&&Date.now()-T.current>=300&&a()},children:[(0,m.jsxs)(`div`,{className:`mn-port-modal`,role:`dialog`,"aria-modal":`true`,"aria-label":u(`port.title`,`数据与备份`),onClick:e=>e.stopPropagation(),children:[(0,m.jsxs)(`div`,{className:`mn-port-head`,children:[(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-port-eyebrow`,children:u(`port.eyebrow`,`MY NOTION`)}),(0,m.jsx)(`h2`,{children:u(`port.title`,`数据与备份`)})]}),(0,m.jsx)(`button`,{type:`button`,className:`mn-port-icon`,onClick:()=>{R||a()},disabled:R,"aria-label":u(`common.close`,`关闭`),children:`✕`})]}),(0,m.jsx)(`div`,{className:`mn-port-tabs`,role:`tablist`,"aria-label":u(`port.tabs`,`数据工具`),children:It.map(e=>(0,m.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":d===e,className:`mn-port-tab${d===e?` mn-port-tab-active`:``}`,onClick:()=>ne(e),disabled:R,children:oe(e)},e))}),(0,m.jsxs)(`div`,{className:`mn-port-body`,children:[d===`export`&&(0,m.jsxs)(`section`,{className:`mn-port-section`,children:[(0,m.jsx)(`label`,{className:`mn-port-label`,children:u(`port.scope`,`范围`)}),(0,m.jsxs)(`div`,{className:`mn-port-scopes`,children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-port-scope${h===`page`?` mn-port-scope-active`:``}`,disabled:!r||R,onClick:()=>{g(`page`),V(null)},children:u(`port.scopePage`,`当前页面`)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-port-scope${h===`space`?` mn-port-scope-active`:``}`,disabled:!n||R,onClick:()=>{g(`space`),V(null)},children:u(`port.scopeSpace`,`当前空间`)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-port-scope${h===`all`?` mn-port-scope-active`:``}`,disabled:R,onClick:()=>{g(`all`),V(null)},children:u(`port.scopeAll`,`全部空间`)})]}),!re&&(0,m.jsx)(`div`,{className:`mn-port-hint`,children:u(`port.scopeMissing`,`请先打开一个页面或空间。`)})]}),d===`export`&&(0,m.jsxs)(`section`,{className:`mn-port-section`,children:[(0,m.jsx)(`label`,{className:`mn-port-label`,children:u(`port.exportFormat`,`导出格式`)}),(0,m.jsxs)(`div`,{className:`mn-port-scopes`,children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-port-scope${_===`zip`?` mn-port-scope-active`:``}`,disabled:R,onClick:()=>{v(`zip`),Mt(`zip`),V(null)},children:u(`port.formatZip`,`ZIP 压缩包（推荐）`)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-port-scope${_===`folder`?` mn-port-scope-active`:``}`,disabled:R,onClick:()=>{v(`folder`),Mt(`folder`),V(null)},children:u(`port.formatFolder`,`独立文件夹`)})]})]}),d===`import`&&(0,m.jsxs)(`section`,{className:`mn-port-section`,children:[(0,m.jsx)(`label`,{className:`mn-port-label`,htmlFor:`mn-port-import-space`,children:u(`port.targetSpace`,`导入到空间`)}),(0,m.jsxs)(`select`,{id:`mn-port-import-space`,className:`mn-port-input`,value:y,onChange:e=>{b(e.target.value),V(null)},disabled:R||t.length===0,children:[t.length===0&&(0,m.jsx)(`option`,{value:``,children:u(`port.noSpaces`,`暂无空间`)}),t.map(e=>(0,m.jsxs)(`option`,{value:e.id,children:[e.icon,` `,e.name]},e.id))]})]}),d===`import`&&(0,m.jsxs)(`section`,{className:`mn-port-section`,children:[(0,m.jsx)(`input`,{ref:E,type:`file`,accept:`.md,.markdown,.csv,.zip`,multiple:!0,style:{display:`none`},onChange:e=>{let t=e.target.files;t&&t.length>0&&ue(bt(t)),e.target.value=``}}),(0,m.jsx)(`div`,{className:`mn-port-dropzone${A?` is-dragging`:``}${O?` has-file`:``}`,role:`button`,tabIndex:R?-1:0,onClick:()=>{R||M||O||E.current?.click()},onKeyDown:e=>{e.key!==`Enter`&&e.key!==` `||R||M||O||(e.preventDefault(),E.current?.click())},onDragEnter:e=>{e.preventDefault(),e.stopPropagation(),D.current+=1,j(!0)},onDragOver:e=>{e.preventDefault(),e.stopPropagation(),e.dataTransfer.dropEffect=`copy`,A||j(!0)},onDragLeave:e=>{e.preventDefault(),e.stopPropagation(),D.current=Math.max(0,D.current-1),D.current===0&&j(!1)},onDrop:e=>{e.preventDefault(),e.stopPropagation(),D.current=0,j(!1),R||M||ue(yt(e.dataTransfer))},children:M?(0,m.jsx)(`div`,{className:`mn-port-drop-title`,children:u(`port.dropReading`,`正在读取文件…`)}):O?(0,m.jsxs)(`div`,{className:`mn-port-staged`,children:[(0,m.jsx)(`span`,{className:`mn-port-staged-icon`,"aria-hidden":`true`,children:O.kind===`folder`?`📁`:O.kind===`zip`?`🗜`:`📄`}),(0,m.jsxs)(`div`,{className:`mn-port-staged-info`,children:[(0,m.jsx)(`div`,{className:`mn-port-staged-name`,children:O.label}),(0,m.jsx)(`div`,{className:`mn-port-staged-meta`,children:(e=>{let t=Nt(e.sizeBytes);return e.kind===`folder`?`${u(`port.dropFolderMeta`,`文件夹 · {md} 篇文档，{img} 张图片`).replace(`{md}`,String(e.markdownCount??0)).replace(`{img}`,String(e.assetCount??0))} · ${t}`:e.kind===`zip`?`ZIP · ${t}`:`Markdown · ${t}`})(O)})]}),!R&&(0,m.jsx)(`button`,{type:`button`,className:`mn-port-staged-clear`,"aria-label":u(`port.dropClear`,`移除已选文件`),onClick:e=>{e.stopPropagation(),k(null),F(null),V(null)},children:`✕`})]}):(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`mn-port-drop-icon`,"aria-hidden":`true`,children:(0,m.jsxs)(`svg`,{width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,m.jsx)(`path`,{d:`M12 16V4m0 0-4 4m4-4 4 4`}),(0,m.jsx)(`path`,{d:`M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2`})]})}),(0,m.jsx)(`div`,{className:`mn-port-drop-title`,children:A?u(`port.dropActive`,`松开即可载入`):u(`port.dropTitle`,`将 .zip 压缩包、文件夹或 .md 文件拖到这里`)}),(0,m.jsx)(`div`,{className:`mn-port-drop-sub`,children:u(`port.dropSubtitle`,`或点击选择文件（兼容 Notion 导出包，自动还原父子页面与本地图片）`)})]})}),P&&(0,m.jsx)(`div`,{className:`mn-port-drop-error`,children:P})]}),(0,m.jsxs)(`section`,{className:`mn-port-section`,children:[(0,m.jsx)(`label`,{className:`mn-port-label`,htmlFor:`mn-port-dir-input`,children:d===`import`?u(`port.dropOrPath`,`或从本机路径选择`):u(`port.targetDir`,`目标文件夹`)}),(0,m.jsxs)(`div`,{className:`mn-port-dir-row`,children:[(0,m.jsxs)(`button`,{type:`button`,className:`mn-port-pick-btn`,disabled:R,onClick:()=>w(!0),children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,children:`📁`}),(0,m.jsx)(`span`,{children:d===`import`?u(`port.chooseSource`,`选择文件或文件夹`):u(`port.chooseFolder`,`选择文件夹`)})]}),(0,m.jsx)(`input`,{id:`mn-port-dir-input`,className:`mn-port-input`,type:`text`,value:ee,onChange:e=>te(e.target.value),placeholder:d===`import`?u(`port.sourceAnyPlaceholder`,`选择 .md 文件、.zip 压缩包或文件夹，或粘贴路径`):u(`port.targetDirPlaceholder`,`点击左侧「选择文件夹」或粘贴路径`),disabled:R}),ee&&!R&&(0,m.jsx)(`button`,{type:`button`,className:`mn-port-clear-btn`,"aria-label":u(`common.close`,`清除`),onClick:()=>te(``),children:`✕`})]})]}),d===`export`&&(0,m.jsx)(`div`,{className:`mn-port-hint`,children:_===`zip`?u(`port.exportHintZip`,`在目标目录下生成单个 .zip 压缩包，内含 Markdown、数据库 CSV 与图片资源，便于分享与重新导入。`):u(`port.exportHintFolder`,`在目标目录下自动创建独立同名子文件夹，不会把散落的文件直接放到目标目录中。`)}),d===`export`&&(0,m.jsxs)(`label`,{className:`mn-port-check`,children:[(0,m.jsx)(`input`,{type:`checkbox`,checked:I,onChange:e=>{L(e.target.checked),V(null)},disabled:R}),(0,m.jsx)(`span`,{children:u(`port.includeAssets`,`同时导出图片资源`)})]}),d===`backup`&&(0,m.jsx)(`div`,{className:`mn-port-hint`,children:u(`port.backupHint`,`备份包含当前 SQLite 数据库、图片资源及完整性清单。`)}),B&&(0,m.jsxs)(`div`,{className:`mn-port-result ${B.ok?`mn-port-result-success`:`mn-port-result-error`}`,role:`status`,children:[(0,m.jsxs)(`div`,{className:`mn-port-result-title`,children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,children:B.ok?`✓`:`!`}),B.title]}),B.lines.map((e,t)=>(0,m.jsx)(`div`,{className:`mn-port-result-line`,children:e},`${t}-${e}`))]})]}),(0,m.jsx)(`div`,{className:`mn-port-foot`,children:B?.ok&&!R?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-port-secondary`,onClick:()=>{ae()},disabled:!le,children:ce()}),(0,m.jsx)(`button`,{type:`button`,className:`mn-port-primary`,onClick:a,children:u(`port.done`,`完成`)})]}):(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-port-secondary`,onClick:a,disabled:R,children:u(`common.close`,`关闭`)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-port-primary`,onClick:()=>{ae()},disabled:R||!le,children:se()})]})})]}),C&&(0,m.jsx)(Ot,{title:d===`import`?u(`port.pickerTitleImport`,`选择 Markdown 文件、ZIP 或文件夹`):u(`port.pickerTitleTarget`,`选择目标文件夹`),initialDir:ee||void 0,allowCreate:d!==`import`,rejectRoot:d!==`import`,selectionMode:d===`import`?`import`:`folder`,t:i,onSelect:e=>{T.current=Date.now(),te(e),w(!1)},onClose:()=>{T.current=Date.now(),w(!1)}}),(0,m.jsx)(`style`,{children:`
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
        .mn-port-dir-row {
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .mn-port-dir-row .mn-port-input {
          flex: 1;
          min-width: 0;
          padding-right: 30px;
        }
        .mn-port-pick-btn {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          min-height: 36px;
          padding: 0 12px;
          border-radius: 8px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.04));
          color: inherit;
          font: inherit;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
        }
        .mn-port-pick-btn:hover:not(:disabled) {
          background: var(--dsw-alias-interactive-bg-hover, rgba(15, 23, 42, 0.08));
        }
        .mn-port-pick-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
        .mn-port-clear-btn {
          position: absolute;
          right: 6px;
          width: 22px;
          height: 22px;
          border: 0;
          border-radius: 5px;
          background: transparent;
          color: inherit;
          opacity: 0.55;
          font-size: 11px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .mn-port-clear-btn:hover {
          opacity: 1;
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.08));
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
        .mn-port-dropzone {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 20px 16px;
          border-radius: 12px;
          border: 1.5px dashed var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.22));
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.025));
          text-align: center;
          cursor: pointer;
          transition: border-color 140ms ease, background 140ms ease;
        }
        .mn-port-dropzone:hover:not(.has-file) {
          border-color: var(--dsw-alias-state-business-primary, #4f46e5);
          background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 5%, transparent);
        }
        .mn-port-dropzone.is-dragging {
          border-color: var(--dsw-alias-state-business-primary, #4f46e5);
          border-style: solid;
          background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 10%, transparent);
        }
        .mn-port-dropzone.has-file {
          padding: 12px 14px;
          border-style: solid;
          border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 45%, transparent);
          background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 6%, transparent);
          cursor: default;
        }
        .mn-port-drop-icon {
          display: inline-flex;
          color: var(--dsw-alias-label-tertiary, #64748b);
        }
        .mn-port-drop-title {
          font-size: 13px;
          font-weight: 600;
        }
        .mn-port-drop-sub {
          font-size: 12px;
          opacity: 0.62;
          line-height: 1.45;
        }
        .mn-port-drop-error {
          font-size: 12px;
          color: #dc2626;
        }
        .mn-port-staged {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          text-align: left;
        }
        .mn-port-staged-icon {
          font-size: 22px;
          line-height: 1;
          flex-shrink: 0;
        }
        .mn-port-staged-info {
          flex: 1;
          min-width: 0;
        }
        .mn-port-staged-name {
          font-size: 13px;
          font-weight: 650;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .mn-port-staged-meta {
          font-size: 11.5px;
          opacity: 0.68;
          margin-top: 2px;
        }
        .mn-port-staged-clear {
          flex-shrink: 0;
          width: 26px;
          height: 26px;
          border: 0;
          border-radius: 6px;
          background: transparent;
          color: inherit;
          opacity: 0.6;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .mn-port-staged-clear:hover {
          opacity: 1;
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.08));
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
      `})]})}function zt(e){this.content=e}zt.prototype={constructor:zt,find:function(e){for(var t=0;t<this.content.length;t+=2)if(this.content[t]===e)return t;return-1},get:function(e){var t=this.find(e);return t==-1?void 0:this.content[t+1]},update:function(e,t,n){var r=n&&n!=e?this.remove(n):this,i=r.find(e),a=r.content.slice();return i==-1?a.push(n||e,t):(a[i+1]=t,n&&(a[i]=n)),new zt(a)},remove:function(e){var t=this.find(e);if(t==-1)return this;var n=this.content.slice();return n.splice(t,2),new zt(n)},addToStart:function(e,t){return new zt([e,t].concat(this.remove(e).content))},addToEnd:function(e,t){var n=this.remove(e).content.slice();return n.push(e,t),new zt(n)},addBefore:function(e,t,n){var r=this.remove(t),i=r.content.slice(),a=r.find(e);return i.splice(a==-1?i.length:a,0,t,n),new zt(i)},forEach:function(e){for(var t=0;t<this.content.length;t+=2)e(this.content[t],this.content[t+1])},prepend:function(e){return e=zt.from(e),e.size?new zt(e.content.concat(this.subtract(e).content)):this},append:function(e){return e=zt.from(e),e.size?new zt(this.subtract(e).content.concat(e.content)):this},subtract:function(e){var t=this;e=zt.from(e);for(var n=0;n<e.content.length;n+=2)t=t.remove(e.content[n]);return t},toObject:function(){var e={};return this.forEach(function(t,n){e[t]=n}),e},get size(){return this.content.length>>1}},zt.from=function(e){if(e instanceof zt)return e;var t=[];if(e)for(var n in e)t.push(n,e[n]);return new zt(t)};function Bt(e,t,n){for(let r=0;;r++){if(r==e.childCount||r==t.childCount)return e.childCount==t.childCount?null:n;let i=e.child(r),a=t.child(r);if(i==a)n+=i.nodeSize;else{if(!i.sameMarkup(a))return n;if(i.isText&&i.text!=a.text){let e=i.text,t=a.text,r=0;for(;e[r]==t[r];r++)n++;return r&&r<e.length&&r<t.length&&Ut(e.charCodeAt(r-1))&&Ht(e.charCodeAt(r))&&n--,n}if(i.content.size||a.content.size){let e=Bt(i.content,a.content,n+1);if(e!=null)return e}n+=i.nodeSize}}}function Vt(e,t,n,r){for(let i=e.childCount,a=t.childCount;;){if(i==0||a==0)return i==a?null:{a:n,b:r};let o=e.child(--i),s=t.child(--a),c=o.nodeSize;if(o==s)n-=c,r-=c;else{if(!o.sameMarkup(s))return{a:n,b:r};if(o.isText&&o.text!=s.text){let e=o.text,t=s.text,i=e.length,a=t.length;for(;i>0&&a>0&&e[i-1]==t[a-1];)i--,a--,n--,r--;return i&&a&&i<e.length&&Ut(e.charCodeAt(i-1))&&Ht(e.charCodeAt(i))&&(n++,r++),{a:n,b:r}}if(o.content.size||s.content.size){let e=Vt(o.content,s.content,n-1,r-1);if(e)return e}n-=c,r-=c}}}function Ht(e){return e>=56320&&e<57344}function Ut(e){return e>=55296&&e<56320}var K=class e{constructor(e,t){if(this.content=e,this.size=t||0,t==null)for(let t=0;t<e.length;t++)this.size+=e[t].nodeSize}nodesBetween(e,t,n,r=0,i){for(let a=0,o=0;o<t;a++){let s=this.content[a],c=o+s.nodeSize;if(c>e&&n(s,r+o,i||null,a)!==!1&&s.content.size){let i=o+1;s.nodesBetween(Math.max(0,e-i),Math.min(s.content.size,t-i),n,r+i)}o=c}}descendants(e){this.nodesBetween(0,this.size,e)}textBetween(e,t,n,r){let i=``,a=!0;return this.nodesBetween(e,t,(o,s)=>{let c=o.isText?o.text.slice(Math.max(e,s)-s,t-s):o.isLeaf?r?typeof r==`function`?r(o):r:o.type.spec.leafText?o.type.spec.leafText(o):``:``;o.isBlock&&(o.isLeaf&&c||o.isTextblock)&&n&&(a?a=!1:i+=n),i+=c},0),i}append(t){if(!t.size)return this;if(!this.size)return t;let n=this.lastChild,r=t.firstChild,i=this.content.slice(),a=0;for(n.isText&&n.sameMarkup(r)&&(i[i.length-1]=n.withText(n.text+r.text),a=1);a<t.content.length;a++)i.push(t.content[a]);return new e(i,this.size+t.size)}cut(t,n=this.size){if(t==0&&n==this.size)return this;let r=[],i=0;if(n>t)for(let e=0,a=0;a<n;e++){let o=this.content[e],s=a+o.nodeSize;s>t&&((a<t||s>n)&&(o=o.isText?o.cut(Math.max(0,t-a),Math.min(o.text.length,n-a)):o.cut(Math.max(0,t-a-1),Math.min(o.content.size,n-a-1))),r.push(o),i+=o.nodeSize),a=s}return new e(r,i)}cutByIndex(t,n){return t==n?e.empty:t==0&&n==this.content.length?this:new e(this.content.slice(t,n))}replaceChild(t,n){let r=this.content[t];if(r==n)return this;let i=this.content.slice(),a=this.size+n.nodeSize-r.nodeSize;return i[t]=n,new e(i,a)}addToStart(t){return new e([t].concat(this.content),this.size+t.nodeSize)}addToEnd(t){return new e(this.content.concat(t),this.size+t.nodeSize)}eq(e){if(this.content.length!=e.content.length)return!1;for(let t=0;t<this.content.length;t++)if(!this.content[t].eq(e.content[t]))return!1;return!0}get firstChild(){return this.content.length?this.content[0]:null}get lastChild(){return this.content.length?this.content[this.content.length-1]:null}get childCount(){return this.content.length}child(e){let t=this.content[e];if(!t)throw RangeError(`Index `+e+` out of range for `+this);return t}maybeChild(e){return this.content[e]||null}forEach(e){for(let t=0,n=0;t<this.content.length;t++){let r=this.content[t];e(r,n,t),n+=r.nodeSize}}findDiffStart(e,t=0){return Bt(this,e,t)}findDiffEnd(e,t=this.size,n=e.size){return Vt(this,e,t,n)}findIndex(e){if(e==0)return Gt(0,e);if(e==this.size)return Gt(this.content.length,e);if(e>this.size||e<0)throw RangeError(`Position ${e} outside of fragment (${this})`);for(let t=0,n=0;;t++){let r=this.child(t),i=n+r.nodeSize;if(i>=e)return i==e?Gt(t+1,i):Gt(t,n);n=i}}toString(){return`<`+this.toStringInner()+`>`}toStringInner(){return this.content.join(`, `)}toJSON(){return this.content.length?this.content.map(e=>e.toJSON()):null}static fromJSON(t,n){if(!n)return e.empty;if(!Array.isArray(n))throw RangeError(`Invalid input for Fragment.fromJSON`);return e.fromArray(n.map(t.nodeFromJSON))}static fromArray(t){if(!t.length)return e.empty;let n,r=0;for(let e=0;e<t.length;e++){let i=t[e];r+=i.nodeSize,e&&i.isText&&t[e-1].sameMarkup(i)?(n||=t.slice(0,e),n[n.length-1]=i.withText(n[n.length-1].text+i.text)):n&&n.push(i)}return new e(n||t,r)}static from(t){if(!t)return e.empty;if(t instanceof e)return t;if(Array.isArray(t))return this.fromArray(t);if(t.attrs)return new e([t],t.nodeSize);throw RangeError(`Can not convert `+t+` to a Fragment`+(t.nodesBetween?` (looks like multiple versions of prosemirror-model were loaded)`:``))}};K.empty=new K([],0);let Wt={index:0,offset:0};function Gt(e,t){return Wt.index=e,Wt.offset=t,Wt}function Kt(e,t){if(e===t)return!0;if(!(e&&typeof e==`object`)||!(t&&typeof t==`object`))return!1;let n=Array.isArray(e);if(Array.isArray(t)!=n)return!1;if(n){if(e.length!=t.length)return!1;for(let n=0;n<e.length;n++)if(!Kt(e[n],t[n]))return!1}else{for(let n in e)if(!(n in t)||!Kt(e[n],t[n]))return!1;for(let n in t)if(!(n in e))return!1}return!0}var qt=class e{constructor(e,t){this.type=e,this.attrs=t}addToSet(e){let t,n=!1;for(let r=0;r<e.length;r++){let i=e[r];if(this.eq(i))return e;if(this.type.excludes(i.type))t||=e.slice(0,r);else if(i.type.excludes(this.type))return e;else!n&&i.type.rank>this.type.rank&&(t||=e.slice(0,r),t.push(this),n=!0),t&&t.push(i)}return t||=e.slice(),n||t.push(this),t}removeFromSet(e){for(let t=0;t<e.length;t++)if(this.eq(e[t]))return e.slice(0,t).concat(e.slice(t+1));return e}isInSet(e){for(let t=0;t<e.length;t++)if(this.eq(e[t]))return!0;return!1}eq(e){return this==e||this.type==e.type&&Kt(this.attrs,e.attrs)}toJSON(){let e={type:this.type.name};for(let t in this.attrs){e.attrs=this.attrs;break}return e}static fromJSON(e,t){if(!t)throw RangeError(`Invalid input for Mark.fromJSON`);let n=e.marks[t.type];if(!n)throw RangeError(`There is no mark type ${t.type} in this schema`);return n.create(t.attrs)}static sameSet(e,t){if(e==t)return!0;if(e.length!=t.length)return!1;for(let n=0;n<e.length;n++)if(!e[n].eq(t[n]))return!1;return!0}static setFrom(t){if(!t||Array.isArray(t)&&t.length==0)return e.none;if(t instanceof e)return[t];let n=t.slice();return n.sort((e,t)=>e.type.rank-t.type.rank),n}};qt.none=[];var Jt=class extends Error{},q=class e{constructor(e,t,n){this.content=e,this.openStart=t,this.openEnd=n}get size(){return this.content.size-this.openStart-this.openEnd}insertAt(t,n){let r=Xt(this.content,t+this.openStart,n,this.openStart+1,this.openEnd+1);return r&&new e(r,this.openStart,this.openEnd)}removeBetween(t,n){return new e(Yt(this.content,t+this.openStart,n+this.openStart),this.openStart,this.openEnd)}eq(e){return this.content.eq(e.content)&&this.openStart==e.openStart&&this.openEnd==e.openEnd}toString(){return this.content+`(`+this.openStart+`,`+this.openEnd+`)`}toJSON(){if(!this.content.size)return null;let e={content:this.content.toJSON()};return this.openStart>0&&(e.openStart=this.openStart),this.openEnd>0&&(e.openEnd=this.openEnd),e}static fromJSON(t,n){if(!n)return e.empty;let r=n.openStart||0,i=n.openEnd||0;if(typeof r!=`number`||typeof i!=`number`)throw RangeError(`Invalid input for Slice.fromJSON`);return new e(K.fromJSON(t,n.content),r,i)}static maxOpen(t,n=!0){let r=0,i=0;for(let e=t.firstChild;e&&!e.isLeaf&&(n||!e.type.spec.isolating);e=e.firstChild)r++;for(let e=t.lastChild;e&&!e.isLeaf&&(n||!e.type.spec.isolating);e=e.lastChild)i++;return new e(t,r,i)}};q.empty=new q(K.empty,0,0);function Yt(e,t,n){let{index:r,offset:i}=e.findIndex(t),a=e.maybeChild(r),{index:o,offset:s}=e.findIndex(n);if(i==t||a.isText){if(s!=n&&!e.child(o).isText)throw RangeError(`Removing non-flat range`);return e.cut(0,t).append(e.cut(n))}if(r!=o)throw RangeError(`Removing non-flat range`);return e.replaceChild(r,a.copy(Yt(a.content,t-i-1,n-i-1)))}function Xt(e,t,n,r,i,a){let{index:o,offset:s}=e.findIndex(t),c=e.maybeChild(o);if(s==t||c.isText)return a&&r<=0&&i<=0&&!a.canReplace(o,o,n)?null:e.cut(0,t).append(n).append(e.cut(t));let l=Xt(c.content,t-s-1,n,o==0?r-1:0,o==e.childCount-1?i-1:0,c);return l&&e.replaceChild(o,c.copy(l))}function Zt(e,t,n){if(n.openStart>e.depth)throw new Jt(`Inserted content deeper than insertion position`);if(e.depth-n.openStart!=t.depth-n.openEnd)throw new Jt(`Inconsistent open depths`);return Qt(e,t,n,0)}function Qt(e,t,n,r){let i=e.index(r),a=e.node(r);if(i==t.index(r)&&r<e.depth-n.openStart){let o=Qt(e,t,n,r+1);return a.copy(a.content.replaceChild(i,o))}if(!n.content.size)return rn(a,on(e,t,r));if(!n.openStart&&!n.openEnd&&e.depth==r&&t.depth==r){let r=e.parent,i=r.content;return rn(r,i.cut(0,e.parentOffset).append(n.content).append(i.cut(t.parentOffset)))}{let{start:i,end:o}=sn(n,e);return rn(a,an(e,i,o,t,r))}}function $t(e,t){if(!t.type.compatibleContent(e.type))throw new Jt(`Cannot join `+t.type.name+` onto `+e.type.name)}function en(e,t,n){let r=e.node(n);return $t(r,t.node(n)),r}function tn(e,t){let n=t.length-1;n>=0&&e.isText&&e.sameMarkup(t[n])?t[n]=e.withText(t[n].text+e.text):t.push(e)}function nn(e,t,n,r){let i=(t||e).node(n),a=0,o=t?t.index(n):i.childCount;e&&(a=e.index(n),e.depth>n?a++:e.textOffset&&(tn(e.nodeAfter,r),a++));for(let e=a;e<o;e++)tn(i.child(e),r);t&&t.depth==n&&t.textOffset&&tn(t.nodeBefore,r)}function rn(e,t){if(!e.type.validContent(t))throw new Jt(`Invalid content for node `+e.type.name);return e.copy(t)}function an(e,t,n,r,i){let a=e.depth>i&&en(e,t,i+1),o=r.depth>i&&en(n,r,i+1),s=[];return nn(null,e,i,s),a&&o&&t.index(i)==n.index(i)?($t(a,o),tn(rn(a,an(e,t,n,r,i+1)),s)):(a&&tn(rn(a,on(e,t,i+1)),s),nn(t,n,i,s),o&&tn(rn(o,on(n,r,i+1)),s)),nn(r,null,i,s),new K(s)}function on(e,t,n){let r=[];return nn(null,e,n,r),e.depth>n&&tn(rn(en(e,t,n+1),on(e,t,n+1)),r),nn(t,null,n,r),new K(r)}function sn(e,t){let n=t.depth-e.openStart,r=t.node(n).copy(e.content);for(let e=n-1;e>=0;e--)r=t.node(e).copy(K.from(r));return{start:r.resolveNoCache(e.openStart+n),end:r.resolveNoCache(r.content.size-e.openEnd-n)}}var cn=class e{constructor(e,t,n){this.pos=e,this.path=t,this.parentOffset=n,this.depth=t.length/3-1}resolveDepth(e){return e==null?this.depth:e<0?this.depth+e:e}get parent(){return this.node(this.depth)}get doc(){return this.node(0)}node(e){return this.path[this.resolveDepth(e)*3]}index(e){return this.path[this.resolveDepth(e)*3+1]}indexAfter(e){return e=this.resolveDepth(e),this.index(e)+(e==this.depth&&!this.textOffset?0:1)}start(e){return e=this.resolveDepth(e),e==0?0:this.path[e*3-1]+1}end(e){return e=this.resolveDepth(e),this.start(e)+this.node(e).content.size}before(e){if(e=this.resolveDepth(e),!e)throw RangeError(`There is no position before the top-level node`);return e==this.depth+1?this.pos:this.path[e*3-1]}after(e){if(e=this.resolveDepth(e),!e)throw RangeError(`There is no position after the top-level node`);return e==this.depth+1?this.pos:this.path[e*3-1]+this.path[e*3].nodeSize}get textOffset(){return this.pos-this.path[this.path.length-1]}get nodeAfter(){let e=this.parent,t=this.index(this.depth);if(t==e.childCount)return null;let n=this.pos-this.path[this.path.length-1],r=e.child(t);return n?e.child(t).cut(n):r}get nodeBefore(){let e=this.index(this.depth),t=this.pos-this.path[this.path.length-1];return t?this.parent.child(e).cut(0,t):e==0?null:this.parent.child(e-1)}posAtIndex(e,t){t=this.resolveDepth(t);let n=this.path[t*3],r=t==0?0:this.path[t*3-1]+1;for(let t=0;t<e;t++)r+=n.child(t).nodeSize;return r}marks(){let e=this.parent,t=this.index();if(e.content.size==0)return qt.none;if(this.textOffset)return e.child(t).marks;let n=e.maybeChild(t-1),r=e.maybeChild(t);if(!n){let e=n;n=r,r=e}let i=n.marks;for(var a=0;a<i.length;a++)i[a].type.spec.inclusive!==!1||r&&i[a].isInSet(r.marks)||(i=i[a--].removeFromSet(i));return i}marksAcross(e){let t=this.parent.maybeChild(this.index());if(!t||!t.isInline)return null;let n=t.marks,r=e.parent.maybeChild(e.index());for(var i=0;i<n.length;i++)n[i].type.spec.inclusive!==!1||r&&n[i].isInSet(r.marks)||(n=n[i--].removeFromSet(n));return n}sharedDepth(e){for(let t=this.depth;t>0;t--)if(this.start(t)<=e&&this.end(t)>=e)return t;return 0}blockRange(e=this,t){if(e.pos<this.pos)return e.blockRange(this);for(let n=this.depth-(this.parent.inlineContent||this.pos==e.pos?1:0);n>=0;n--)if(e.pos<=this.end(n)&&(!t||t(this.node(n))))return new fn(this,e,n);return null}sameParent(e){return this.pos-this.parentOffset==e.pos-e.parentOffset}max(e){return e.pos>this.pos?e:this}min(e){return e.pos<this.pos?e:this}toString(){let e=``;for(let t=1;t<=this.depth;t++)e+=(e?`/`:``)+this.node(t).type.name+`_`+this.index(t-1);return e+`:`+this.parentOffset}static resolve(t,n){if(!(n>=0&&n<=t.content.size))throw RangeError(`Position `+n+` out of range`);let r=[],i=0,a=n;for(let e=t;;){let{index:t,offset:n}=e.content.findIndex(a),o=a-n;if(r.push(e,t,i+n),!o||(e=e.child(t),e.isText))break;a=o-1,i+=n+1}return new e(n,r,a)}static resolveCached(t,n){let r=dn.get(t);if(r)for(let e=0;e<r.elts.length;e++){let t=r.elts[e];if(t.pos==n)return t}else dn.set(t,r=new ln);let i=r.elts[r.i]=e.resolve(t,n);return r.i=(r.i+1)%un,i}},ln=class{constructor(){this.elts=[],this.i=0}};let un=12,dn=new WeakMap;var fn=class{constructor(e,t,n){this.$from=e,this.$to=t,this.depth=n}get start(){return this.$from.before(this.depth+1)}get end(){return this.$to.after(this.depth+1)}get parent(){return this.$from.node(this.depth)}get startIndex(){return this.$from.index(this.depth)}get endIndex(){return this.$to.indexAfter(this.depth)}};let pn=Object.create(null);var mn=class e{constructor(e,t,n,r=qt.none){this.type=e,this.attrs=t,this.marks=r,this.content=n||K.empty}get children(){return this.content.content}get nodeSize(){return this.isLeaf?1:2+this.content.size}get childCount(){return this.content.childCount}child(e){return this.content.child(e)}maybeChild(e){return this.content.maybeChild(e)}forEach(e){this.content.forEach(e)}nodesBetween(e,t,n,r=0){this.content.nodesBetween(e,t,n,r,this)}descendants(e){this.nodesBetween(0,this.content.size,e)}get textContent(){return this.isLeaf&&this.type.spec.leafText?this.type.spec.leafText(this):this.textBetween(0,this.content.size,``)}textBetween(e,t,n,r){return this.content.textBetween(e,t,n,r)}get firstChild(){return this.content.firstChild}get lastChild(){return this.content.lastChild}eq(e){return this==e||this.sameMarkup(e)&&this.content.eq(e.content)}sameMarkup(e){return this.hasMarkup(e.type,e.attrs,e.marks)}hasMarkup(e,t,n){return this.type==e&&Kt(this.attrs,t||e.defaultAttrs||pn)&&qt.sameSet(this.marks,n||qt.none)}copy(t=null){return t==this.content?this:new e(this.type,this.attrs,t,this.marks)}mark(t){return t==this.marks?this:new e(this.type,this.attrs,this.content,t)}cut(e,t=this.content.size){return e==0&&t==this.content.size?this:this.copy(this.content.cut(e,t))}slice(e,t=this.content.size,n=!1){if(e==t)return q.empty;let r=this.resolve(e),i=this.resolve(t),a=n?0:r.sharedDepth(t),o=r.start(a);return new q(r.node(a).content.cut(r.pos-o,i.pos-o),r.depth-a,i.depth-a)}replace(e,t,n){return Zt(this.resolve(e),this.resolve(t),n)}nodeAt(e){for(let t=this;;){let{index:n,offset:r}=t.content.findIndex(e);if(t=t.maybeChild(n),!t)return null;if(r==e||t.isText)return t;e-=r+1}}childAfter(e){let{index:t,offset:n}=this.content.findIndex(e);return{node:this.content.maybeChild(t),index:t,offset:n}}childBefore(e){if(e==0)return{node:null,index:0,offset:0};let{index:t,offset:n}=this.content.findIndex(e);if(n<e)return{node:this.content.child(t),index:t,offset:n};let r=this.content.child(t-1);return{node:r,index:t-1,offset:n-r.nodeSize}}resolve(e){return cn.resolveCached(this,e)}resolveNoCache(e){return cn.resolve(this,e)}rangeHasMark(e,t,n){let r=!1;return t>e&&this.nodesBetween(e,t,e=>(n.isInSet(e.marks)&&(r=!0),!r)),r}get isBlock(){return this.type.isBlock}get isTextblock(){return this.type.isTextblock}get inlineContent(){return this.type.inlineContent}get isInline(){return this.type.isInline}get isText(){return this.type.isText}get isLeaf(){return this.type.isLeaf}get isAtom(){return this.type.isAtom}toString(){if(this.type.spec.toDebugString)return this.type.spec.toDebugString(this);let e=this.type.name;return this.content.size&&(e+=`(`+this.content.toStringInner()+`)`),_n(this.marks,e)}contentMatchAt(e){let t=this.type.contentMatch.matchFragment(this.content,0,e);if(!t)throw Error(`Called contentMatchAt on a node with invalid content`);return t}canReplace(e,t,n=K.empty,r=0,i=n.childCount){let a=this.contentMatchAt(e).matchFragment(n,r,i),o=a&&a.matchFragment(this.content,t);if(!o||!o.validEnd)return!1;for(let e=r;e<i;e++)if(!this.type.allowsMarks(n.child(e).marks))return!1;return!0}canReplaceWith(e,t,n,r){if(r&&!this.type.allowsMarks(r))return!1;let i=this.contentMatchAt(e).matchType(n),a=i&&i.matchFragment(this.content,t);return a?a.validEnd:!1}canAppend(e){return e.content.size?this.canReplace(this.childCount,this.childCount,e.content):this.type.compatibleContent(e.type)}check(){this.type.checkContent(this.content),vn(this.type.attrs,this.attrs,`node`,this.type.name);let e=qt.none;for(let t=0;t<this.marks.length;t++){let n=this.marks[t];vn(n.type.attrs,n.attrs,`mark`,n.type.name),e=n.addToSet(e)}if(!qt.sameSet(e,this.marks))throw RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map(e=>e.type.name)}`);this.content.forEach(e=>e.check())}toJSON(){let e={type:this.type.name};for(let t in this.attrs){e.attrs=this.attrs;break}return this.content.size&&(e.content=this.content.toJSON()),this.marks.length&&(e.marks=this.marks.map(e=>e.toJSON())),e}static fromJSON(e,t){if(!t)throw RangeError(`Invalid input for Node.fromJSON`);let n;if(t.marks){if(!Array.isArray(t.marks))throw RangeError(`Invalid mark data for Node.fromJSON`);n=t.marks.map(e.markFromJSON)}if(t.type==`text`){if(typeof t.text!=`string`)throw RangeError(`Invalid text node in JSON`);return e.text(t.text,n)}let r=K.fromJSON(e,t.content);return e.nodeType(t.type).create(t.attrs,r,n)}};mn.prototype.text=void 0;let hn=(()=>{let{stack:e}=Error(`/`);if(!e||!/\n\s*at\s/.test(e))return e=>e;let t=Object.create(null);return e=>(t[e],e)})();var gn=class e extends mn{constructor(e,t,n,r){if(super(e,t,null,r),!n)throw RangeError(`Empty text nodes are not allowed`);this.text=n}toString(){return this.type.spec.toDebugString?this.type.spec.toDebugString(this):_n(this.marks,JSON.stringify(this.text))}get textContent(){return this.text}textBetween(e,t){return hn(this.text.slice(e,t))}get nodeSize(){return this.text.length}mark(t){return t==this.marks?this:new e(this.type,this.attrs,this.text,t)}withText(t){return t==this.text?this:new e(this.type,this.attrs,t,this.marks)}cut(e=0,t=this.text.length){return e==0&&t==this.text.length?this:this.withText(hn(this.text.slice(e,t)))}eq(e){return this.sameMarkup(e)&&this.text==e.text}toJSON(){let e=super.toJSON();return e.text=this.text,e}};function _n(e,t){for(let n=e.length-1;n>=0;n--)t=e[n].type.name+`(`+t+`)`;return t}function vn(e,t,n,r){for(let i in t)if(!(i in e))throw RangeError(`Unsupported attribute ${i} for ${n} of type ${r}`);for(let n in e)e[n].validate&&e[n].validate(t[n])}var yn=class e{constructor(e){this.validEnd=e,this.next=[],this.wrapCache=[]}static parse(t,n){let r=new bn(t,n);if(r.next==null)return e.empty;let i=xn(r);r.next&&r.err(`Unexpected trailing text`);let a=jn(On(i));return Mn(a,r),a}matchType(e){for(let t=0;t<this.next.length;t++)if(this.next[t].type==e)return this.next[t].next;return null}matchFragment(e,t=0,n=e.childCount){let r=this;for(let i=t;r&&i<n;i++)r=r.matchType(e.child(i).type);return r}get inlineContent(){return this.next.length!=0&&this.next[0].type.isInline}get defaultType(){for(let e=0;e<this.next.length;e++){let{type:t}=this.next[e];if(!(t.isText||t.hasRequiredAttrs()))return t}return null}compatible(e){for(let t=0;t<this.next.length;t++)for(let n=0;n<e.next.length;n++)if(this.next[t].type==e.next[n].type)return!0;return!1}fillBefore(e,t=!1,n=0){let r=[this];function i(a,o){let s=a.matchFragment(e,n);if(s&&(!t||s.validEnd))return K.from(o.map(e=>e.createAndFill()));for(let e=0;e<a.next.length;e++){let{type:t,next:n}=a.next[e];if(!(t.isText||t.hasRequiredAttrs())&&r.indexOf(n)==-1){r.push(n);let e=i(n,o.concat(t));if(e)return e}}return null}return i(this,[])}findWrapping(e){for(let t=0;t<this.wrapCache.length;t+=2)if(this.wrapCache[t]==e)return this.wrapCache[t+1];let t=this.computeWrapping(e);return this.wrapCache.push(e,t),t}computeWrapping(e){let t=Object.create(null),n=[{match:this,type:null,via:null}];for(;n.length;){let r=n.shift(),i=r.match;if(i.matchType(e)){let e=[];for(let t=r;t.type;t=t.via)e.push(t.type);return e.reverse()}for(let e=0;e<i.next.length;e++){let{type:a,next:o}=i.next[e];a.isLeaf||a.hasRequiredAttrs()||a.name in t||r.type&&!o.validEnd||(n.push({match:a.contentMatch,type:a,via:r}),t[a.name]=!0)}}return null}get edgeCount(){return this.next.length}edge(e){if(e>=this.next.length)throw RangeError(`There's no ${e}th edge in this content match`);return this.next[e]}toString(){let e=[];function t(n){e.push(n);for(let r=0;r<n.next.length;r++)e.indexOf(n.next[r].next)==-1&&t(n.next[r].next)}return t(this),e.map((t,n)=>{let r=n+(t.validEnd?`*`:` `)+` `;for(let n=0;n<t.next.length;n++)r+=(n?`, `:``)+t.next[n].type.name+`->`+e.indexOf(t.next[n].next);return r}).join(`
`)}};yn.empty=new yn(!0);var bn=class{constructor(e,t){this.string=e,this.nodeTypes=t,this.inline=null,this.pos=0,this.tokens=e.split(/\s*(?=\b|\W|$)/),this.tokens[this.tokens.length-1]==``&&this.tokens.pop(),this.tokens[0]==``&&this.tokens.shift()}get next(){return this.tokens[this.pos]}eat(e){return this.next==e&&(this.pos++||!0)}err(e){throw SyntaxError(e+` (in content expression '`+this.string+`')`)}};function xn(e){let t=[];do t.push(Sn(e));while(e.eat(`|`));return t.length==1?t[0]:{type:`choice`,exprs:t}}function Sn(e){let t=[];do t.push(Cn(e));while(e.next&&e.next!=`)`&&e.next!=`|`);return t.length==1?t[0]:{type:`seq`,exprs:t}}function Cn(e){let t=Dn(e);for(;;)if(e.eat(`+`))t={type:`plus`,expr:t};else if(e.eat(`*`))t={type:`star`,expr:t};else if(e.eat(`?`))t={type:`opt`,expr:t};else if(e.eat(`{`))t=Tn(e,t);else break;return t}function wn(e){/\D/.test(e.next)&&e.err(`Expected number, got '`+e.next+`'`);let t=Number(e.next);return e.pos++,t}function Tn(e,t){let n=wn(e),r=n;return e.eat(`,`)&&(r=e.next==`}`?-1:wn(e)),e.eat(`}`)||e.err(`Unclosed braced range`),{type:`range`,min:n,max:r,expr:t}}function En(e,t){let n=e.nodeTypes,r=n[t];if(r)return[r];let i=[];for(let e in n){let r=n[e];r.isInGroup(t)&&i.push(r)}return i.length==0&&e.err(`No node type or group '`+t+`' found`),i}function Dn(e){if(e.eat(`(`)){let t=xn(e);return e.eat(`)`)||e.err(`Missing closing paren`),t}if(/\W/.test(e.next))e.err(`Unexpected token '`+e.next+`'`);else{let t=En(e,e.next).map(t=>(e.inline==null?e.inline=t.isInline:e.inline!=t.isInline&&e.err(`Mixing inline and block content`),{type:`name`,value:t}));return e.pos++,t.length==1?t[0]:{type:`choice`,exprs:t}}}function On(e){let t=[[]];return i(a(e,0),n()),t;function n(){return t.push([])-1}function r(e,n,r){let i={term:r,to:n};return t[e].push(i),i}function i(e,t){e.forEach(e=>e.to=t)}function a(e,t){if(e.type==`choice`)return e.exprs.reduce((e,n)=>e.concat(a(n,t)),[]);if(e.type==`seq`)for(let r=0;;r++){let o=a(e.exprs[r],t);if(r==e.exprs.length-1)return o;i(o,t=n())}else if(e.type==`star`){let o=n();return r(t,o),i(a(e.expr,o),o),[r(o)]}else if(e.type==`plus`){let o=n();return i(a(e.expr,t),o),i(a(e.expr,o),o),[r(o)]}else if(e.type==`opt`)return[r(t)].concat(a(e.expr,t));else if(e.type==`range`){let o=t;for(let t=0;t<e.min;t++){let t=n();i(a(e.expr,o),t),o=t}if(e.max==-1)i(a(e.expr,o),o);else for(let t=e.min;t<e.max;t++){let t=n();r(o,t),i(a(e.expr,o),t),o=t}return[r(o)]}else if(e.type==`name`)return[r(t,void 0,e.value)];else throw Error(`Unknown expr type`)}}function kn(e,t){return t-e}function An(e,t){let n=[];return r(t),n.sort(kn);function r(t){let i=e[t];if(i.length==1&&!i[0].term)return r(i[0].to);n.push(t);for(let e=0;e<i.length;e++){let{term:t,to:a}=i[e];!t&&n.indexOf(a)==-1&&r(a)}}}function jn(e){let t=Object.create(null);return n(An(e,0));function n(r){let i=[];r.forEach(t=>{e[t].forEach(({term:t,to:n})=>{if(!t)return;let r;for(let e=0;e<i.length;e++)i[e][0]==t&&(r=i[e][1]);An(e,n).forEach(e=>{r||i.push([t,r=[]]),r.indexOf(e)==-1&&r.push(e)})})});let a=t[r.join(`,`)]=new yn(r.indexOf(e.length-1)>-1);for(let e=0;e<i.length;e++){let r=i[e][1].sort(kn);a.next.push({type:i[e][0],next:t[r.join(`,`)]||n(r)})}return a}}function Mn(e,t){for(let n=0,r=[e];n<r.length;n++){let e=r[n],i=!e.validEnd,a=[];for(let t=0;t<e.next.length;t++){let{type:n,next:o}=e.next[t];a.push(n.name),i&&!(n.isText||n.hasRequiredAttrs())&&(i=!1),r.indexOf(o)==-1&&r.push(o)}i&&t.err(`Only non-generatable nodes (`+a.join(`, `)+`) in a required position (see https://prosemirror.net/docs/guide/#generatable)`)}}function Nn(e){let t=Object.create(null);for(let n in e){let r=e[n];if(!r.hasDefault)return null;t[n]=r.default}return t}function Pn(e,t){let n=Object.create(null);for(let r in e){let i=e[r],a=t&&t[r];if(a===void 0){if(i.hasDefault)a=i.default;else throw RangeError(`No value supplied for attribute `+r)}else i.validate&&i.validate(a);n[r]=a}return n}function Fn(e,t){let n=Object.create(null);if(t)for(let r in t)n[r]=new zn(e,r,t[r]);return n}var In=class e{constructor(e,t,n){this.name=e,this.schema=t,this.spec=n,this.markSet=null,this.groups=n.group?n.group.split(` `):[],this.attrs=Fn(e,n.attrs),this.defaultAttrs=Nn(this.attrs),this.contentMatch=null,this.inlineContent=null,this.isBlock=!(n.inline||e==`text`),this.isText=e==`text`}get isInline(){return!this.isBlock}get isTextblock(){return this.isBlock&&this.inlineContent}get isLeaf(){return this.contentMatch==yn.empty}get isAtom(){return this.isLeaf||!!this.spec.atom}isInGroup(e){return this.groups.indexOf(e)>-1}get whitespace(){return this.spec.whitespace||(this.spec.code?`pre`:`normal`)}hasRequiredAttrs(){for(let e in this.attrs)if(this.attrs[e].isRequired)return!0;return!1}compatibleContent(e){return this==e||this.contentMatch.compatible(e.contentMatch)}computeAttrs(e){return!e&&this.defaultAttrs?this.defaultAttrs:Pn(this.attrs,e)}create(e=null,t,n){if(this.isText)throw Error(`NodeType.create can't construct text nodes`);return new mn(this,this.computeAttrs(e),K.from(t),qt.setFrom(n))}createChecked(e=null,t,n){return t=K.from(t),this.checkContent(t),new mn(this,this.computeAttrs(e),t,qt.setFrom(n))}createAndFill(e=null,t,n){if(e=this.computeAttrs(e),t=K.from(t),t.size){let e=this.contentMatch.fillBefore(t);if(!e)return null;t=e.append(t)}let r=this.contentMatch.matchFragment(t),i=r&&r.fillBefore(K.empty,!0);return i?new mn(this,e,t.append(i),qt.setFrom(n)):null}validContent(e){let t=this.contentMatch.matchFragment(e);if(!t||!t.validEnd)return!1;for(let t=0;t<e.childCount;t++)if(!this.allowsMarks(e.child(t).marks))return!1;return!0}checkContent(e){if(!this.validContent(e))throw RangeError(`Invalid content for node ${this.name}: ${e.toString().slice(0,50)}`)}checkAttrs(e){}allowsMarkType(e){return this.markSet==null||this.markSet.indexOf(e)>-1}allowsMarks(e){if(this.markSet==null)return!0;for(let t=0;t<e.length;t++)if(!this.allowsMarkType(e[t].type))return!1;return!0}allowedMarks(e){if(this.markSet==null)return e;let t;for(let n=0;n<e.length;n++)this.allowsMarkType(e[n].type)?t&&t.push(e[n]):t||=e.slice(0,n);return t?t.length?t:qt.none:e}static compile(t,n){let r=Object.create(null);t.forEach((t,i)=>r[t]=new e(t,n,i));let i=n.spec.topNode||`doc`;if(!r[i])throw RangeError(`Schema is missing its top node type ('`+i+`')`);if(!r.text)throw RangeError(`Every schema needs a 'text' type`);for(let e in r.text.attrs)throw RangeError(`The text node type should not have attributes`);return r}};function Ln(e,t,n){let r=n.split(`|`);return n=>{let i=n===null?`null`:typeof n;if(r.indexOf(i)<0)throw new Rn(`Expected value of type ${r} for attribute ${t} on type ${e}, got ${i}`)}}var Rn=class extends Error{constructor(e,t){super(e),this.cause=t}},zn=class{constructor(e,t,n){this.hasDefault=Object.prototype.hasOwnProperty.call(n,`default`),this.default=n.default;let{validate:r}=n;this.validate=typeof r==`string`?Ln(e,t,r):r?e=>{try{r(e)}catch(e){throw e instanceof Rn?e:e instanceof Error?new Rn(e.message,e):new Rn(String(e))}}:void 0}get isRequired(){return!this.hasDefault}},Bn=class e{constructor(e,t,n,r){this.name=e,this.rank=t,this.schema=n,this.spec=r,this.attrs=Fn(e,r.attrs),this.excluded=null;let i=Nn(this.attrs);this.instance=i?new qt(this,i):null}create(e=null){return!e&&this.instance?this.instance:new qt(this,Pn(this.attrs,e))}static compile(t,n){let r=Object.create(null),i=0;return t.forEach((t,a)=>r[t]=new e(t,i++,n,a)),r}removeFromSet(e){for(var t=0;t<e.length;t++)e[t].type==this&&(e=e.slice(0,t).concat(e.slice(t+1)),t--);return e}isInSet(e){for(let t=0;t<e.length;t++)if(e[t].type==this)return e[t]}excludes(e){return this.excluded.indexOf(e)>-1}},Vn=class{constructor(e){this.linebreakReplacement=null,this.cached=Object.create(null);let t=this.spec={};for(let n in e)t[n]=e[n];t.nodes=zt.from(e.nodes),t.marks=zt.from(e.marks||{}),this.nodes=In.compile(this.spec.nodes,this),this.marks=Bn.compile(this.spec.marks,this);let n=Object.create(null);for(let e in this.nodes){if(e in this.marks)throw RangeError(e+` can not be both a node and a mark`);let t=this.nodes[e],r=t.spec.content||``,i=t.spec.marks;if(t.contentMatch=n[r]||(n[r]=yn.parse(r,this.nodes)),t.inlineContent=t.contentMatch.inlineContent,t.spec.linebreakReplacement){if(this.linebreakReplacement)throw RangeError(`Multiple linebreak nodes defined`);if(!t.isInline||!t.isLeaf)throw RangeError(`Linebreak replacement nodes must be inline leaf nodes`);this.linebreakReplacement=t}t.markSet=i==`_`?null:i?Hn(this,i.split(` `)):i==``||!t.inlineContent?[]:null}for(let e in this.marks){let t=this.marks[e],n=t.spec.excludes;t.excluded=n==null?[t]:n==``?[]:Hn(this,n.split(` `))}this.nodeFromJSON=e=>mn.fromJSON(this,e),this.markFromJSON=e=>qt.fromJSON(this,e),this.topNodeType=this.nodes[this.spec.topNode||`doc`],this.cached.wrappings=Object.create(null)}node(e,t=null,n,r){if(typeof e==`string`)e=this.nodeType(e);else if(!(e instanceof In))throw RangeError(`Invalid node type: `+e);else if(e.schema!=this)throw RangeError(`Node type from different schema used (`+e.name+`)`);return e.createChecked(t,n,r)}text(e,t){let n=this.nodes.text;return new gn(n,n.defaultAttrs,e,qt.setFrom(t))}mark(e,t){return typeof e==`string`&&(e=this.marks[e]),e.create(t)}nodeType(e){let t=this.nodes[e];if(!t)throw RangeError(`Unknown node type: `+e);return t}};function Hn(e,t){let n=[];for(let r=0;r<t.length;r++){let i=t[r],a=e.marks[i],o=a;if(a)n.push(a);else for(let t in e.marks){let r=e.marks[t];(i==`_`||r.spec.group&&r.spec.group.split(` `).indexOf(i)>-1)&&n.push(o=r)}if(!o)throw SyntaxError(`Unknown mark type: '`+t[r]+`'`)}return n}function Un(e){return e.tag!=null}function Wn(e){return e.style!=null}var Gn=class e{constructor(e,t){this.schema=e,this.rules=t,this.tags=[],this.styles=[];let n=this.matchedStyles=[];t.forEach(e=>{if(Un(e))this.tags.push(e);else if(Wn(e)){let t=/[^=]*/.exec(e.style)[0];n.indexOf(t)<0&&n.push(t),this.styles.push(e)}}),this.normalizeLists=!this.tags.some(t=>{if(!/^(ul|ol)\b/.test(t.tag)||!t.node)return!1;let n=e.nodes[t.node];return n.contentMatch.matchType(n)})}parse(e,t={}){let n=new Zn(this,t,!1);return n.addAll(e,qt.none,t.from,t.to),n.finish()}parseSlice(e,t={}){let n=new Zn(this,t,!0);return n.addAll(e,qt.none,t.from,t.to),q.maxOpen(n.finish())}matchTag(e,t,n){for(let r=n?this.tags.indexOf(n)+1:0;r<this.tags.length;r++){let n=this.tags[r];if($n(e,n.tag)&&(n.namespace===void 0||e.namespaceURI==n.namespace)&&(!n.context||t.matchesContext(n.context))){if(n.getAttrs){let t=n.getAttrs(e);if(t===!1)continue;n.attrs=t||void 0}return n}}}matchStyle(e,t,n,r){for(let i=r?this.styles.indexOf(r)+1:0;i<this.styles.length;i++){let r=this.styles[i],a=r.style;if(!(a.indexOf(e)!=0||r.context&&!n.matchesContext(r.context)||a.length>e.length&&(a.charCodeAt(e.length)!=61||a.slice(e.length+1)!=t))){if(r.getAttrs){let e=r.getAttrs(t);if(e===!1)continue;r.attrs=e||void 0}return r}}}static schemaRules(e){let t=[];function n(e){let n=e.priority==null?50:e.priority,r=0;for(;r<t.length;r++){let e=t[r];if((e.priority==null?50:e.priority)<n)break}t.splice(r,0,e)}for(let t in e.marks){let r=e.marks[t].spec.parseDOM;r&&r.forEach(e=>{n(e=er(e)),e.mark||e.ignore||e.clearMark||(e.mark=t)})}for(let t in e.nodes){let r=e.nodes[t].spec.parseDOM;r&&r.forEach(e=>{n(e=er(e)),e.node||e.ignore||e.mark||(e.node=t)})}return t}static fromSchema(t){return t.cached.domParser||(t.cached.domParser=new e(t,e.schemaRules(t)))}};let Kn={address:!0,article:!0,aside:!0,blockquote:!0,body:!0,canvas:!0,dd:!0,div:!0,dl:!0,fieldset:!0,figcaption:!0,figure:!0,footer:!0,form:!0,h1:!0,h2:!0,h3:!0,h4:!0,h5:!0,h6:!0,header:!0,hgroup:!0,hr:!0,li:!0,noscript:!0,ol:!0,output:!0,p:!0,pre:!0,section:!0,table:!0,tfoot:!0,ul:!0},qn={head:!0,noscript:!0,object:!0,script:!0,style:!0,title:!0},Jn={ol:!0,ul:!0};function Yn(e,t,n){return t==null?e&&e.whitespace==`pre`?3:n&-5:!!t|(t===`full`?2:0)}var Xn=class{constructor(e,t,n,r,i,a){this.type=e,this.attrs=t,this.marks=n,this.solid=r,this.options=a,this.content=[],this.activeMarks=qt.none,this.match=i||(a&4?null:e.contentMatch)}findWrapping(e){if(!this.match){if(!this.type)return[];let t=this.type.contentMatch.fillBefore(K.from(e));if(t)this.match=this.type.contentMatch.matchFragment(t);else{let t=this.type.contentMatch,n;return(n=t.findWrapping(e.type))?(this.match=t,n):null}}return this.match.findWrapping(e.type)}finish(e){if(!(this.options&1)){let e=this.content[this.content.length-1],t;if(e&&e.isText&&(t=/[ \t\r\n\u000c]+$/.exec(e.text))){let n=e;e.text.length==t[0].length?this.content.pop():this.content[this.content.length-1]=n.withText(n.text.slice(0,n.text.length-t[0].length))}}let t=K.from(this.content);return!e&&this.match&&(t=t.append(this.match.fillBefore(K.empty,!0))),this.type?this.type.create(this.attrs,t,this.marks):t}inlineContext(e){return this.type?this.type.inlineContent:this.content.length?this.content[0].isInline:e.parentNode&&!Kn.hasOwnProperty(e.parentNode.nodeName.toLowerCase())}},Zn=class{constructor(e,t,n){this.parser=e,this.options=t,this.isOpen=n,this.open=0,this.localPreserveWS=!1;let r=t.topNode,i,a=Yn(null,t.preserveWhitespace,0)|(n?4:0);i=r?new Xn(r.type,r.attrs,qt.none,!0,t.topMatch||r.type.contentMatch,a):n?new Xn(null,null,qt.none,!0,null,a):new Xn(e.schema.topNodeType,null,qt.none,!0,null,a),this.nodes=[i],this.find=t.findPositions,this.needsBlock=!1}get top(){return this.nodes[this.open]}addDOM(e,t){e.nodeType==3?this.addTextNode(e,t):e.nodeType==1&&this.addElement(e,t)}addTextNode(e,t){let n=e.nodeValue,r=this.top,i=r.options&2?`full`:this.localPreserveWS||(r.options&1)>0,{schema:a}=this.parser;if(i===`full`||r.inlineContext(e)||/[^ \t\r\n\u000c]/.test(n)){if(!i){if(n=n.replace(/[ \t\r\n\u000c]+/g,` `),/^[ \t\r\n\u000c]/.test(n)&&this.open==this.nodes.length-1){let t=r.content[r.content.length-1],i=e.previousSibling;(!t||i&&i.nodeName==`BR`||t.isText&&/[ \t\r\n\u000c]$/.test(t.text))&&(n=n.slice(1))}}else if(i===`full`)n=n.replace(/\r\n?/g,`
`);else if(a.linebreakReplacement&&/[\r\n]/.test(n)&&this.top.findWrapping(a.linebreakReplacement.create())){let e=n.split(/\r?\n|\r/);for(let n=0;n<e.length;n++)n&&this.insertNode(a.linebreakReplacement.create(),t,!0),e[n]&&this.insertNode(a.text(e[n]),t,!/\S/.test(e[n]));n=``}else n=n.replace(/\r?\n|\r/g,` `);n&&this.insertNode(a.text(n),t,!/\S/.test(n)),this.findInText(e)}else this.findInside(e)}addElement(e,t,n){let r=this.localPreserveWS,i=this.top;(e.tagName==`PRE`||/pre/.test(e.style&&e.style.whiteSpace))&&(this.localPreserveWS=!0);let a=e.nodeName.toLowerCase(),o;Jn.hasOwnProperty(a)&&this.parser.normalizeLists&&Qn(e);let s=this.options.ruleFromNode&&this.options.ruleFromNode(e)||(o=this.parser.matchTag(e,this,n));e:if(s?s.ignore:qn.hasOwnProperty(a))this.findInside(e),this.ignoreFallback(e,t);else if(!s||s.skip||s.closeParent){s&&s.closeParent?this.open=Math.max(0,this.open-1):s&&s.skip.nodeType&&(e=s.skip);let n,r=this.needsBlock;if(Kn.hasOwnProperty(a))i.content.length&&i.content[0].isInline&&this.open&&(this.open--,i=this.top),n=!0,i.type||(this.needsBlock=!0);else if(!e.firstChild){this.leafFallback(e,t);break e}let o=s&&s.skip?t:this.readStyles(e,t);o&&this.addAll(e,o),n&&this.sync(i),this.needsBlock=r}else{let n=this.readStyles(e,t);n&&this.addElementByRule(e,s,n,s.consuming===!1?o:void 0)}this.localPreserveWS=r}leafFallback(e,t){e.nodeName==`BR`&&this.top.type&&this.top.type.inlineContent&&this.addTextNode(e.ownerDocument.createTextNode(`
`),t)}ignoreFallback(e,t){e.nodeName!=`BR`||this.top.type&&this.top.type.inlineContent||this.findPlace(this.parser.schema.text(`-`),t,!0)}readStyles(e,t){let n=e.style;if(n&&n.length)for(let e=0;e<this.parser.matchedStyles.length;e++){let r=this.parser.matchedStyles[e],i=n.getPropertyValue(r);if(i)for(let e;;){let n=this.parser.matchStyle(r,i,this,e);if(!n)break;if(n.ignore)return null;if(t=n.clearMark?t.filter(e=>!n.clearMark(e)):t.concat(this.parser.schema.marks[n.mark].create(n.attrs)),n.consuming===!1)e=n;else break}}return t}addElementByRule(e,t,n,r){let i,a;if(t.node){if(a=this.parser.schema.nodes[t.node],a.isLeaf)this.insertNode(a.create(t.attrs),n,e.nodeName==`BR`)||this.leafFallback(e,n);else{let e=this.enter(a,t.attrs||null,n,t.preserveWhitespace);e&&(i=!0,n=e)}}else{let e=this.parser.schema.marks[t.mark];n=n.concat(e.create(t.attrs))}let o=this.top;if(a&&a.isLeaf)this.findInside(e);else if(r)this.addElement(e,n,r);else if(t.getContent)this.findInside(e),t.getContent(e,this.parser.schema).forEach(e=>this.insertNode(e,n,!1));else{let r=e;typeof t.contentElement==`string`?r=e.querySelector(t.contentElement):typeof t.contentElement==`function`?r=t.contentElement(e):t.contentElement&&(r=t.contentElement),this.findAround(e,r,!0),this.addAll(r,n),this.findAround(e,r,!1)}i&&this.sync(o)&&this.open--}addAll(e,t,n,r){let i=n||0;for(let a=n?e.childNodes[n]:e.firstChild,o=r==null?null:e.childNodes[r];a!=o;a=a.nextSibling,++i)this.findAtPoint(e,i),this.addDOM(a,t);this.findAtPoint(e,i)}findPlace(e,t,n){let r,i;for(let t=this.open,a=0;t>=0;t--){let o=this.nodes[t],s=o.findWrapping(e);if(s&&(!r||r.length>s.length+a)&&(r=s,i=o,!s.length))break;if(o.solid){if(n)break;a+=2}}if(!r)return null;this.sync(i);for(let e=0;e<r.length;e++)t=this.enterInner(r[e],null,t,!1);return t}insertNode(e,t,n){if(e.isInline&&this.needsBlock&&!this.top.type){let e=this.textblockFromContext();e&&(t=this.enterInner(e,null,t))}let r=this.findPlace(e,t,n);if(r){this.closeExtra();let t=this.top;t.match&&=t.match.matchType(e.type);let n=qt.none;for(let i of r.concat(e.marks))(t.type?t.type.allowsMarkType(i.type):tr(i.type,e.type))&&(n=i.addToSet(n));return t.content.push(e.mark(n)),!0}return!1}enter(e,t,n,r){let i=this.findPlace(e.create(t),n,!1);return i&&=this.enterInner(e,t,n,!0,r),i}enterInner(e,t,n,r=!1,i){this.closeExtra();let a=this.top;a.match=a.match&&a.match.matchType(e);let o=Yn(e,i,a.options);a.options&4&&a.content.length==0&&(o|=4);let s=qt.none;return n=n.filter(t=>!(a.type?a.type.allowsMarkType(t.type):tr(t.type,e))||(s=t.addToSet(s),!1)),this.nodes.push(new Xn(e,t,s,r,null,o)),this.open++,n}closeExtra(e=!1){let t=this.nodes.length-1;if(t>this.open){for(;t>this.open;t--)this.nodes[t-1].content.push(this.nodes[t].finish(e));this.nodes.length=this.open+1}}finish(){return this.open=0,this.closeExtra(this.isOpen),this.nodes[0].finish(!!(this.isOpen||this.options.topOpen))}sync(e){for(let t=this.open;t>=0;t--)if(this.nodes[t]==e)return this.open=t,!0;else this.localPreserveWS&&(this.nodes[t].options|=1);return!1}get currentPos(){this.closeExtra();let e=0;for(let t=this.open;t>=0;t--){let n=this.nodes[t].content;for(let t=n.length-1;t>=0;t--)e+=n[t].nodeSize;t&&e++}return e}findAtPoint(e,t){if(this.find)for(let n=0;n<this.find.length;n++)this.find[n].node==e&&this.find[n].offset==t&&(this.find[n].pos=this.currentPos)}findInside(e){if(this.find)for(let t=0;t<this.find.length;t++)this.find[t].pos==null&&e.nodeType==1&&e.contains(this.find[t].node)&&(this.find[t].pos=this.currentPos)}findAround(e,t,n){if(e!=t&&this.find)for(let r=0;r<this.find.length;r++)this.find[r].pos==null&&e.nodeType==1&&e.contains(this.find[r].node)&&t.compareDocumentPosition(this.find[r].node)&(n?2:4)&&(this.find[r].pos=this.currentPos)}findInText(e){if(this.find)for(let t=0;t<this.find.length;t++)this.find[t].node==e&&(this.find[t].pos=this.currentPos-(e.nodeValue.length-this.find[t].offset))}matchesContext(e){if(e.indexOf(`|`)>-1)return e.split(/\s*\|\s*/).some(this.matchesContext,this);let t=e.split(`/`),n=this.options.context,r=!this.isOpen&&(!n||n.parent.type==this.nodes[0].type),i=-(n?n.depth+1:0)+ +!r,a=(e,o)=>{for(;e>=0;e--){let s=t[e];if(s==``){if(e==t.length-1||e==0)continue;for(;o>=i;o--)if(a(e-1,o))return!0;return!1}{let e=o>0||o==0&&r?this.nodes[o].type:n&&o>=i?n.node(o-i).type:null;if(!e||e.name!=s&&!e.isInGroup(s))return!1;o--}}return!0};return a(t.length-1,this.open)}textblockFromContext(){let e=this.options.context;if(e)for(let t=e.depth;t>=0;t--){let n=e.node(t).contentMatchAt(e.indexAfter(t)).defaultType;if(n&&n.isTextblock&&n.defaultAttrs)return n}for(let e in this.parser.schema.nodes){let t=this.parser.schema.nodes[e];if(t.isTextblock&&t.defaultAttrs)return t}}};function Qn(e){for(let t=e.firstChild,n=null;t;t=t.nextSibling){let e=t.nodeType==1?t.nodeName.toLowerCase():null;e&&Jn.hasOwnProperty(e)&&n?(n.appendChild(t),t=n):e==`li`?n=t:e&&(n=null)}}function $n(e,t){return(e.matches||e.msMatchesSelector||e.webkitMatchesSelector||e.mozMatchesSelector).call(e,t)}function er(e){let t={};for(let n in e)t[n]=e[n];return t}function tr(e,t){let n=t.schema.nodes;for(let r in n){let i=n[r];if(!i.allowsMarkType(e))continue;let a=[],o=e=>{a.push(e);for(let n=0;n<e.edgeCount;n++){let{type:r,next:i}=e.edge(n);if(r==t||a.indexOf(i)<0&&o(i))return!0}};if(o(i.contentMatch))return!0}}var nr=class e{constructor(e,t){this.nodes=e,this.marks=t}serializeFragment(e,t={},n){n||=ir(t).createDocumentFragment();let r=n,i=[];return e.forEach(e=>{if(i.length||e.marks.length){let n=0,a=0;for(;n<i.length&&a<e.marks.length;){let t=e.marks[a];if(!this.marks[t.type.name])a++;else{if(!t.eq(i[n][0])||t.type.spec.spanning===!1)break;n++,a++}}for(;n<i.length;)r=i.pop()[1];for(;a<e.marks.length;){let n=e.marks[a++],o=this.serializeMark(n,e.isInline,t);o&&(i.push([n,r]),r.appendChild(o.dom),r=o.contentDOM||o.dom)}}r.appendChild(this.serializeNodeInner(e,t))}),n}serializeNodeInner(e,t){if(e.isText)return ir(t).createTextNode(e.text);let{dom:n,contentDOM:r}=cr(ir(t),this.nodes[e.type.name](e),null,e.attrs);if(r){if(e.isLeaf)throw RangeError(`Content hole not allowed in a leaf node spec`);this.serializeFragment(e.content,t,r)}return n}serializeNode(e,t={}){let n=this.serializeNodeInner(e,t);for(let r=e.marks.length-1;r>=0;r--){let i=this.serializeMark(e.marks[r],e.isInline,t);i&&((i.contentDOM||i.dom).appendChild(n),n=i.dom)}return n}serializeMark(e,t,n={}){let r=this.marks[e.type.name];return r&&cr(ir(n),r(e,t),null,e.attrs)}static renderSpec(e,t,n=null,r){return typeof t==`string`?{dom:e.createTextNode(t)}:cr(e,t,n,r)}static fromSchema(t){return t.cached.domSerializer||(t.cached.domSerializer=new e(this.nodesFromSchema(t),this.marksFromSchema(t)))}static nodesFromSchema(e){let t=rr(e.nodes);return t.text||=e=>e.text,t}static marksFromSchema(e){return rr(e.marks)}};function rr(e){let t={};for(let n in e){let r=e[n].spec.toDOM;r&&(t[n]=r)}return t}function ir(e){return e.document||window.document}let ar=new WeakMap;function or(e){let t=ar.get(e);return t===void 0&&ar.set(e,t=sr(e)),t}function sr(e){let t=null;function n(e){if(e&&typeof e==`object`){if(Array.isArray(e)){if(typeof e[0]==`string`)t||=[],t.push(e);else for(let t=0;t<e.length;t++)n(e[t])}else for(let t in e)n(e[t])}}return n(e),t}function cr(e,t,n,r){if(t.nodeType==1)return{dom:t};if(t.dom&&t.dom.nodeType==1)return t;let i=t[0],a;if(typeof i!=`string`)throw RangeError(`Invalid array passed to renderSpec`);if(r&&(a=or(r))&&a.indexOf(t)>-1)throw RangeError(`Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.`);let o=i.indexOf(` `);o>0&&(n=i.slice(0,o),i=i.slice(o+1));let s,c=n?e.createElementNS(n,i):e.createElement(i),l=t[1],u=1;if(l&&typeof l==`object`&&l.nodeType==null&&!Array.isArray(l)){u=2;for(let e in l)if(l[e]!=null){let t=e.indexOf(` `);t>0?c.setAttributeNS(e.slice(0,t),e.slice(t+1),l[e]):e==`style`&&c.style?c.style.cssText=l[e]:c.setAttribute(e,l[e])}}for(let i=u;i<t.length;i++){let a=t[i];if(a===0){if(i<t.length-1||i>u)throw RangeError(`Content hole must be the only child of its parent node`);return{dom:c,contentDOM:c}}if(typeof a==`string`)c.appendChild(e.createTextNode(a));else{let{dom:t,contentDOM:i}=cr(e,a,n,r);if(c.appendChild(t),i){if(s)throw RangeError(`Multiple content holes`);s=i}}}return{dom:c,contentDOM:s}}let lr=65535,ur=2**16;function dr(e,t){return e+t*ur}function fr(e){return e&lr}function pr(e){return(e-(e&lr))/ur}var mr=class{constructor(e,t,n){this.pos=e,this.delInfo=t,this.recover=n}get deleted(){return(this.delInfo&8)>0}get deletedBefore(){return(this.delInfo&5)>0}get deletedAfter(){return(this.delInfo&6)>0}get deletedAcross(){return(this.delInfo&4)>0}},hr=class e{constructor(t,n=!1){if(this.ranges=t,this.inverted=n,!t.length&&e.empty)return e.empty}recover(e){let t=0,n=fr(e);if(!this.inverted)for(let e=0;e<n;e++)t+=this.ranges[e*3+2]-this.ranges[e*3+1];return this.ranges[n*3]+t+pr(e)}mapResult(e,t=1){return this._map(e,t,!1)}map(e,t=1){return this._map(e,t,!0)}_map(e,t,n){let r=0,i=this.inverted?2:1,a=this.inverted?1:2;for(let o=0;o<this.ranges.length;o+=3){let s=this.ranges[o]-(this.inverted?r:0);if(s>e)break;let c=this.ranges[o+i],l=this.ranges[o+a],u=s+c;if(e<=u){let i=c?e==s?-1:e==u?1:t:t,a=s+r+(i<0?0:l);if(n)return a;let d=e==(t<0?s:u)?null:dr(o/3,e-s),f=0;return c&&(f|=e==s?2:e==u?1:4,(t<0?e!=s:e!=u)&&(f|=8)),new mr(a,f,d)}r+=l-c}return n?e+r:new mr(e+r,0,null)}touches(e,t){let n=0,r=fr(t),i=this.inverted?2:1,a=this.inverted?1:2;for(let t=0;t<this.ranges.length;t+=3){let o=this.ranges[t]-(this.inverted?n:0);if(o>e)break;let s=this.ranges[t+i];if(e<=o+s&&t==r*3)return!0;n+=this.ranges[t+a]-s}return!1}forEach(e){let t=this.inverted?2:1,n=this.inverted?1:2;for(let r=0,i=0;r<this.ranges.length;r+=3){let a=this.ranges[r],o=a-(this.inverted?i:0),s=a+(this.inverted?0:i),c=this.ranges[r+t],l=this.ranges[r+n];e(o,o+c,s,s+l),i+=l-c}}invert(){return new e(this.ranges,!this.inverted)}compose(t){if(!this.ranges.length)return t;if(!t.ranges.length)return this;let n=new gr(this),r=new gr(t),i=[];for(;;){if(n.fromA==1e9&&r.fromA==1e9)return new e(i);let t,a,o,s;for(n.fromB<r.fromA?({fromA:t,del:o,ins:s}=n,a=n.fromB+s,n.next()):({del:o,ins:s}=r,t=r.fromA-n.off,a=r.fromA+o,r.next());;)if(n.fromB<r.fromA&&n.fromB<a){let e=Math.min(n.fromB+n.ins,a)-n.fromB;o+=n.del-e,s+=n.ins-e,a=Math.max(a,n.fromB+n.ins),n.next()}else if(r.fromA<a){let e=Math.min(r.fromA+r.del,a)-r.fromA;o+=r.del-e,s+=r.ins-e,a=Math.max(a,r.fromA+r.del),r.next()}else break;i.push(t,o,s)}}toString(){return(this.inverted?`-`:``)+JSON.stringify(this.ranges)}static offset(t){return t==0?e.empty:new e(t<0?[0,-t,0]:[0,0,t])}};hr.empty=new hr([]);var gr=class{constructor(e){this.fromA=-1,this.fromB=-1,this.del=0,this.ins=0,this.off=0,this.i=0,this.ranges=e.ranges,this.inverted=e.inverted,this.next()}next(){return this.off+=this.ins-this.del,this.i==this.ranges.length?(this.fromA=this.fromB=1e9,this.ins=this.del=0):this.inverted?(this.fromB=this.ranges[this.i++],this.ins=this.ranges[this.i++],this.del=this.ranges[this.i++],this.fromA=this.fromB-this.off):(this.fromA=this.ranges[this.i++],this.del=this.ranges[this.i++],this.ins=this.ranges[this.i++],this.fromB=this.fromA+this.off),this}},_r=class e{constructor(e,t,n=0,r=e?e.length:0){this.mirror=t,this.from=n,this.to=r,this._maps=e||[],this.ownData=!(e||t)}get maps(){return this._maps}slice(t=0,n=this.maps.length){return new e(this._maps,this.mirror,t,n)}appendMap(e,t){this.ownData||=(this._maps=this._maps.slice(),this.mirror=this.mirror&&this.mirror.slice(),!0),this.to=this._maps.push(e),t!=null&&this.setMirror(this._maps.length-1,t)}appendMapping(e){for(let t=e.from,n=this._maps.length;t<e.to;t++){let r=e.getMirror(t);r!=null&&(r=r<t&&r>=e.from?n+(r-e.from):void 0),this.appendMap(e._maps[t],r)}}getMirror(e){if(this.mirror){for(let t=0;t<this.mirror.length;t++)if(this.mirror[t]==e)return this.mirror[t+(t%2?-1:1)]}}setMirror(e,t){this.mirror||=[],this.mirror.push(e,t)}appendMappingInverted(e){for(let t=e.to-1,n=this._maps.length+(e.to-e.from);t>=e.from;t--){let r=e.getMirror(t);r!=null&&(r=r>t&&r<e.to?n-(r-e.from)-1:void 0),this.appendMap(e._maps[t].invert(),r)}}invert(){let t=new e;return t.appendMappingInverted(this),t}map(e,t=1){if(this.mirror)return this._map(e,t,!0);for(let n=this.from;n<this.to;n++)e=this._maps[n].map(e,t);return e}mapResult(e,t=1){return this._map(e,t,!1)}_map(e,t,n){let r=0;for(let n=this.from;n<this.to;n++){let i=this._maps[n].mapResult(e,t);if(i.recover!=null){let t=this.getMirror(n);if(t!=null&&t>n&&t<this.to){n=t,e=this._maps[t].recover(i.recover);continue}}r|=i.delInfo,e=i.pos}return n?e:new mr(e,r,null)}};let vr=Object.create(null);var yr=class{getMap(){return hr.empty}merge(e){return null}static fromJSON(e,t){if(!t||!t.stepType)throw RangeError(`Invalid input for Step.fromJSON`);let n=vr[t.stepType];if(!n)throw RangeError(`No step type ${t.stepType} defined`);return n.fromJSON(e,t)}static jsonID(e,t){if(e in vr)throw RangeError(`Duplicate use of step JSON ID `+e);return vr[e]=t,t.prototype.jsonID=e,t}},br=class e{constructor(e,t){this.doc=e,this.failed=t}static ok(t){return new e(t,null)}static fail(t){return new e(null,t)}static fromReplace(t,n,r,i){try{return e.ok(t.replace(n,r,i))}catch(t){if(t instanceof Jt)return e.fail(t.message);throw t}}};function xr(e,t,n){let r=[];for(let i=0;i<e.childCount;i++){let a=e.child(i);a.content.size&&(a=a.copy(xr(a.content,t,a))),a.isInline&&(a=t(a,n,i)),r.push(a)}return K.fromArray(r)}var Sr=class e extends yr{constructor(e,t,n){super(),this.from=e,this.to=t,this.mark=n}apply(e){let t=e.slice(this.from,this.to),n=e.resolve(this.from),r=n.node(n.sharedDepth(this.to)),i=new q(xr(t.content,(e,t)=>!e.isAtom||!t.type.allowsMarkType(this.mark.type)?e:e.mark(this.mark.addToSet(e.marks)),r),t.openStart,t.openEnd);return br.fromReplace(e,this.from,this.to,i)}invert(t){let n=[];return t.nodesBetween(this.from,this.to,(t,r)=>{if(t.isInline&&t.isAtom){let i=this.mark.addToSet(t.marks);if(!qt.sameSet(i,t.marks)){let a=Math.max(this.from,r),o=Math.min(this.to,r+t.nodeSize);wr(Cr,a,o,this.mark,n);for(let r of t.marks)r.isInSet(i)||wr(e,a,o,r,n)}}}),n.length==1?n[0]:new Tr(n)}map(t){let n=t.map(this.from,1),r=t.map(this.to,-1);return n>=r?null:new e(n,r,this.mark)}merge(t){return t instanceof e&&t.mark.eq(this.mark)&&this.from<=t.to&&this.to>=t.from?new e(Math.min(this.from,t.from),Math.max(this.to,t.to),this.mark):null}toJSON(){return{stepType:`addMark`,mark:this.mark.toJSON(),from:this.from,to:this.to}}static fromJSON(t,n){if(typeof n.from!=`number`||typeof n.to!=`number`)throw RangeError(`Invalid input for AddMarkStep.fromJSON`);return new e(n.from,n.to,t.markFromJSON(n.mark))}};yr.jsonID(`addMark`,Sr);var Cr=class e extends yr{constructor(e,t,n){super(),this.from=e,this.to=t,this.mark=n}apply(e){let t=e.slice(this.from,this.to),n=new q(xr(t.content,e=>e.mark(this.mark.removeFromSet(e.marks)),e),t.openStart,t.openEnd);return br.fromReplace(e,this.from,this.to,n)}invert(e){let t=[];return e.nodesBetween(this.from,this.to,(e,n)=>{e.isInline&&e.isAtom&&this.mark.isInSet(e.marks)&&wr(Sr,Math.max(this.from,n),Math.min(this.to,n+e.nodeSize),this.mark,t)}),t.length==1?t[0]:new Tr(t)}map(t){let n=t.map(this.from,1),r=t.map(this.to,-1);return n>=r?null:new e(n,r,this.mark)}merge(t){return t instanceof e&&t.mark.eq(this.mark)&&this.from<=t.to&&this.to>=t.from?new e(Math.min(this.from,t.from),Math.max(this.to,t.to),this.mark):null}toJSON(){return{stepType:`removeMark`,mark:this.mark.toJSON(),from:this.from,to:this.to}}static fromJSON(t,n){if(typeof n.from!=`number`||typeof n.to!=`number`)throw RangeError(`Invalid input for RemoveMarkStep.fromJSON`);return new e(n.from,n.to,t.markFromJSON(n.mark))}};yr.jsonID(`removeMark`,Cr);function wr(e,t,n,r,i){let a=i.length?i[i.length-1]:null;a&&a instanceof e&&a.to==t&&a.mark.eq(r)?i[i.length-1]=new e(a.from,n,r):i.push(new e(t,n,r))}var Tr=class e extends yr{constructor(e){super(),this.steps=e}apply(e){for(let t of this.steps){let n=t.apply(e);if(!n.doc)return n;e=n.doc}return new br(e,null)}invert(t){let n=[];for(let r of this.steps){let i=r.invert(t);i instanceof e?i.steps.forEach(e=>n.push(e)):n.push(i)}return new e(n)}map(t){let n=[];for(let e of this.steps){let r=e.map(t);r&&n.push(r)}return n.length?new e(n):null}toJSON(){return{stepType:`markSet`,steps:this.steps.map(e=>e.toJSON())}}static fromJSON(t,n){if(!Array.isArray(n.steps)||!n.steps.every(e=>e.stepType==`addMark`||e.stepType==`removeMark`))throw RangeError(`Invalid JSON for MarkSetStep`);return new e(n.steps.map(e=>yr.fromJSON(t,e)))}};yr.jsonID(`markSet`,Tr);var Er=class e extends yr{constructor(e,t){super(),this.pos=e,this.mark=t}apply(e){let t=e.nodeAt(this.pos);if(!t)return br.fail(`No node at mark step's position`);let n=t.type.create(t.attrs,null,this.mark.addToSet(t.marks));return br.fromReplace(e,this.pos,this.pos+1,new q(K.from(n),0,+!n.isLeaf))}invert(t){let n=t.nodeAt(this.pos);if(n){let t=this.mark.addToSet(n.marks);if(t.length==n.marks.length){for(let r=0;r<n.marks.length;r++)if(!n.marks[r].isInSet(t))return new e(this.pos,n.marks[r]);return new e(this.pos,this.mark)}}return new Dr(this.pos,this.mark)}map(t){let n=t.mapResult(this.pos,1);return n.deletedAfter?null:new e(n.pos,this.mark)}toJSON(){return{stepType:`addNodeMark`,pos:this.pos,mark:this.mark.toJSON()}}static fromJSON(t,n){if(typeof n.pos!=`number`)throw RangeError(`Invalid input for AddNodeMarkStep.fromJSON`);return new e(n.pos,t.markFromJSON(n.mark))}};yr.jsonID(`addNodeMark`,Er);var Dr=class e extends yr{constructor(e,t){super(),this.pos=e,this.mark=t}apply(e){let t=e.nodeAt(this.pos);if(!t)return br.fail(`No node at mark step's position`);let n=t.type.create(t.attrs,null,this.mark.removeFromSet(t.marks));return br.fromReplace(e,this.pos,this.pos+1,new q(K.from(n),0,+!n.isLeaf))}invert(e){let t=e.nodeAt(this.pos);return!t||!this.mark.isInSet(t.marks)?this:new Er(this.pos,this.mark)}map(t){let n=t.mapResult(this.pos,1);return n.deletedAfter?null:new e(n.pos,this.mark)}toJSON(){return{stepType:`removeNodeMark`,pos:this.pos,mark:this.mark.toJSON()}}static fromJSON(t,n){if(typeof n.pos!=`number`)throw RangeError(`Invalid input for RemoveNodeMarkStep.fromJSON`);return new e(n.pos,t.markFromJSON(n.mark))}};yr.jsonID(`removeNodeMark`,Dr);var Or=class e extends yr{constructor(e,t,n,r=!1){super(),this.from=e,this.to=t,this.slice=n,this.structure=r}apply(e){return this.structure&&Ar(e,this.from,this.to)?br.fail(`Structure replace would overwrite content`):br.fromReplace(e,this.from,this.to,this.slice)}getMap(){return new hr([this.from,this.to-this.from,this.slice.size])}invert(t){return new e(this.from,this.from+this.slice.size,t.slice(this.from,this.to))}map(t){let n=t.mapResult(this.to,-1),r=this.from==this.to&&e.MAP_BIAS<0?n:t.mapResult(this.from,1);return r.deletedAcross&&n.deletedAcross?null:new e(r.pos,Math.max(r.pos,n.pos),this.slice,this.structure)}merge(t){if(!(t instanceof e)||t.structure||this.structure)return null;if(this.from+this.slice.size==t.from&&!this.slice.openEnd&&!t.slice.openStart){let n=this.slice.size+t.slice.size==0?q.empty:new q(this.slice.content.append(t.slice.content),this.slice.openStart,t.slice.openEnd);return new e(this.from,this.to+(t.to-t.from),n,this.structure)}if(t.to==this.from&&!this.slice.openStart&&!t.slice.openEnd){let n=this.slice.size+t.slice.size==0?q.empty:new q(t.slice.content.append(this.slice.content),t.slice.openStart,this.slice.openEnd);return new e(t.from,this.to,n,this.structure)}return null}toJSON(){let e={stepType:`replace`,from:this.from,to:this.to};return this.slice.size&&(e.slice=this.slice.toJSON()),this.structure&&(e.structure=!0),e}static fromJSON(t,n){if(typeof n.from!=`number`||typeof n.to!=`number`)throw RangeError(`Invalid input for ReplaceStep.fromJSON`);return new e(n.from,n.to,q.fromJSON(t,n.slice),!!n.structure)}};Or.MAP_BIAS=1,yr.jsonID(`replace`,Or);var kr=class e extends yr{constructor(e,t,n,r,i,a,o=!1){super(),this.from=e,this.to=t,this.gapFrom=n,this.gapTo=r,this.slice=i,this.insert=a,this.structure=o}apply(e){if(this.structure&&(Ar(e,this.from,this.gapFrom)||Ar(e,this.gapTo,this.to)))return br.fail(`Structure gap-replace would overwrite content`);let t=e.slice(this.gapFrom,this.gapTo);if(t.openStart||t.openEnd)return br.fail(`Gap is not a flat range`);let n=this.slice.insertAt(this.insert,t.content);return n?br.fromReplace(e,this.from,this.to,n):br.fail(`Content does not fit in gap`)}getMap(){return new hr([this.from,this.gapFrom-this.from,this.insert,this.gapTo,this.to-this.gapTo,this.slice.size-this.insert])}invert(t){let n=this.gapTo-this.gapFrom;return new e(this.from,this.from+this.slice.size+n,this.from+this.insert,this.from+this.insert+n,t.slice(this.from,this.to).removeBetween(this.gapFrom-this.from,this.gapTo-this.from),this.gapFrom-this.from,this.structure)}map(t){let n=t.mapResult(this.from,1),r=t.mapResult(this.to,-1),i=this.from==this.gapFrom?n.pos:t.map(this.gapFrom,-1),a=this.to==this.gapTo?r.pos:t.map(this.gapTo,1);return n.deletedAcross&&r.deletedAcross||i<n.pos||a>r.pos||i>a?null:new e(n.pos,r.pos,i,a,this.slice,this.insert,this.structure)}toJSON(){let e={stepType:`replaceAround`,from:this.from,to:this.to,gapFrom:this.gapFrom,gapTo:this.gapTo,insert:this.insert};return this.slice.size&&(e.slice=this.slice.toJSON()),this.structure&&(e.structure=!0),e}static fromJSON(t,n){if(typeof n.from!=`number`||typeof n.to!=`number`||typeof n.gapFrom!=`number`||typeof n.gapTo!=`number`||typeof n.insert!=`number`)throw RangeError(`Invalid input for ReplaceAroundStep.fromJSON`);return new e(n.from,n.to,n.gapFrom,n.gapTo,q.fromJSON(t,n.slice),n.insert,!!n.structure)}};yr.jsonID(`replaceAround`,kr);function Ar(e,t,n){let r=e.resolve(t),i=n-t,a=r.depth;for(;i>0&&a>0&&r.indexAfter(a)==r.node(a).childCount;)a--,i--;if(i>0){let e=r.node(a).maybeChild(r.indexAfter(a));for(;i>0;){if(!e||e.isLeaf)return!0;e=e.firstChild,i--}}return!1}function jr(e,t,n,r){let i=[];e.doc.nodesBetween(t,n,(e,a,o)=>{if(!e.isInline)return;let s=e.marks;!r.isInSet(s)&&o.type.allowsMarkType(r.type)&&wr(Sr,Math.max(a,t),Math.min(a+e.nodeSize,n),r,i)}),i.forEach(t=>e.step(t))}function Mr(e,t,n,r){let i=[],a=0;e.doc.nodesBetween(t,n,(e,o)=>{if(!e.isInline||!e.isAtom)return;a++;let s=null;if(r instanceof Bn){let t=e.marks,n;for(;n=r.isInSet(t);)(s||=[]).push(n),t=n.removeFromSet(t)}else r?r.isInSet(e.marks)&&(s=[r]):s=e.marks;if(s&&s.length){let r=Math.min(o+e.nodeSize,n);for(let e=0;e<s.length;e++){let n=s[e],c;for(let e=0;e<i.length;e++){let t=i[e];t.step==a-1&&n.eq(i[e].style)&&(c=t)}c?(c.to=r,c.step=a):i.push({style:n,from:Math.max(o,t),to:r,step:a})}}}),i.forEach(t=>e.step(new Cr(t.from,t.to,t.style)))}function Nr(e,t,n,r=n.contentMatch,i=!0){let a=e.doc.nodeAt(t),o=[],s=t+1;for(let t=0;t<a.childCount;t++){let c=a.child(t),l=s+c.nodeSize,u=r.matchType(c.type);if(!u)o.push(new Or(s,l,q.empty));else{r=u;for(let t=0;t<c.marks.length;t++)n.allowsMarkType(c.marks[t].type)||e.step(new Cr(s,l,c.marks[t]));if(i&&c.isText&&n.whitespace!=`pre`){let e,t=/\r?\n|\r/g,r;for(;e=t.exec(c.text);)r||=new q(K.from(n.schema.text(` `,n.allowedMarks(c.marks))),0,0),o.push(new Or(s+e.index,s+e.index+e[0].length,r))}}s=l}if(!r.validEnd){let t=r.fillBefore(K.empty,!0);e.replace(s,s,new q(t,0,0))}for(let t=o.length-1;t>=0;t--)e.step(o[t])}function Pr(e,t,n){return(t==0||e.canReplace(t,e.childCount))&&(n==e.childCount||e.canReplace(0,n))}function Fr(e){let t=e.parent.content.cutByIndex(e.startIndex,e.endIndex);for(let n=e.depth,r=0,i=0;;--n){let a=e.$from.node(n),o=e.$from.index(n)+r,s=e.$to.indexAfter(n)-i;if(n<e.depth&&a.canReplace(o,s,t))return n;if(n==0||a.type.spec.isolating||!Pr(a,o,s))break;o&&(r=1),s<a.childCount&&(i=1)}return null}function Ir(e,t,n){let{$from:r,$to:i,depth:a}=t,o=r.before(a+1),s=i.after(a+1),c=o,l=s,u=K.empty,d=0;for(let e=a,t=!1;e>n;e--)t||r.index(e)>0?(t=!0,u=K.from(r.node(e).copy(u)),d++):c--;let f=K.empty,p=0;for(let e=a,t=!1;e>n;e--)t||i.after(e+1)<i.end(e)?(t=!0,f=K.from(i.node(e).copy(f)),p++):l++;e.step(new kr(c,l,o,s,new q(u.append(f),d,p),u.size-d,!0))}function Lr(e,t,n=null,r=e){let i=zr(e,t),a=i&&Br(r,t);return a?i.map(Rr).concat({type:t,attrs:n}).concat(a.map(Rr)):null}function Rr(e){return{type:e,attrs:null}}function zr(e,t){let{parent:n,startIndex:r,endIndex:i}=e,a=n.contentMatchAt(r).findWrapping(t);if(!a)return null;let o=a.length?a[0]:t;return n.canReplaceWith(r,i,o)?a:null}function Br(e,t){let{parent:n,startIndex:r,endIndex:i}=e,a=n.child(r),o=t.contentMatch.findWrapping(a.type);if(!o)return null;let s=(o.length?o[o.length-1]:t).contentMatch;for(let e=r;s&&e<i;e++)s=s.matchType(n.child(e).type);return!s||!s.validEnd?null:o}function Vr(e,t,n){let r=K.empty;for(let e=n.length-1;e>=0;e--){if(r.size){let t=n[e].type.contentMatch.matchFragment(r);if(!t||!t.validEnd)throw RangeError(`Wrapper type given to Transform.wrap does not form valid content of its parent wrapper`)}r=K.from(n[e].type.create(n[e].attrs,r))}let i=t.start,a=t.end;e.step(new kr(i,a,i,a,new q(r,0,0),n.length,!0))}function Hr(e,t,n,r,i){if(!r.isTextblock)throw RangeError(`Type given to setBlockType should be a textblock`);let a=e.steps.length;e.doc.nodesBetween(t,n,(t,n)=>{let o=typeof i==`function`?i(t):i;if(t.isTextblock&&!t.hasMarkup(r,o)&&Gr(e.doc,e.mapping.slice(a).map(n),r)){let i=null;if(r.schema.linebreakReplacement){let e=r.whitespace==`pre`,t=!!r.contentMatch.matchType(r.schema.linebreakReplacement);e&&!t?i=!1:!e&&t&&(i=!0)}i===!1&&Wr(e,t,n,a),Nr(e,e.mapping.slice(a).map(n,1),r,void 0,i===null);let s=e.mapping.slice(a),c=s.map(n,1),l=s.map(n+t.nodeSize,1);return e.step(new kr(c,l,c+1,l-1,new q(K.from(r.create(o,null,t.marks)),0,0),1,!0)),i===!0&&Ur(e,t,n,a),!1}})}function Ur(e,t,n,r){t.forEach((i,a)=>{if(i.isText){let o,s=/[\r\n]/g;for(;o=s.exec(i.text);){let i=e.mapping.slice(r).map(n+1+a+o.index);e.replaceWith(i,i+1,t.type.schema.linebreakReplacement.create())}}})}function Wr(e,t,n,r){t.forEach((i,a)=>{if(i.type==i.type.schema.linebreakReplacement){let i=e.mapping.slice(r).map(n+1+a);e.replaceWith(i,i+1,t.type.schema.text(`
`))}})}function Gr(e,t,n){let r=e.resolve(t),i=r.index();return r.parent.canReplaceWith(i,i+1,n)}function Kr(e,t,n,r,i){let a=e.doc.nodeAt(t);if(!a)throw RangeError(`No node at given position`);n||=a.type;let o=n.create(r,null,i||a.marks);if(a.isLeaf)return e.replaceWith(t,t+a.nodeSize,o);if(!n.validContent(a.content))throw RangeError(`Invalid content for node type `+n.name);e.step(new kr(t,t+a.nodeSize,t+1,t+a.nodeSize-1,new q(K.from(o),0,0),1,!0))}function qr(e,t,n=1,r){let i=e.resolve(t),a=i.depth-n,o=r&&r[r.length-1]||i.parent;if(a<0||i.parent.type.spec.isolating||!i.parent.canReplace(i.index(),i.parent.childCount)||!o.type.validContent(i.parent.content.cutByIndex(i.index(),i.parent.childCount)))return!1;for(let e=i.depth-1,t=n-2;e>a;e--,t--){let n=i.node(e),a=i.index(e);if(n.type.spec.isolating)return!1;let o=n.content.cutByIndex(a,n.childCount),s=r&&r[t+1];s&&(o=o.replaceChild(0,s.type.create(s.attrs)));let c=r&&r[t]||n;if(!n.canReplace(a+1,n.childCount)||!c.type.validContent(o))return!1}let s=i.indexAfter(a),c=r&&r[0];return i.node(a).canReplaceWith(s,s,c?c.type:i.node(a+1).type)}function Jr(e,t,n=1,r){let i=e.doc.resolve(t),a=K.empty,o=K.empty;for(let e=i.depth,t=i.depth-n,s=n-1;e>t;e--,s--){a=K.from(i.node(e).copy(a));let t=r&&r[s];o=K.from(t?t.type.create(t.attrs,o):i.node(e).copy(o))}e.step(new Or(t,t,new q(a.append(o),n,n),!0))}function Yr(e,t){let n=e.resolve(t),r=n.index();return Zr(n.nodeBefore,n.nodeAfter)&&n.parent.canReplace(r,r+1)}function Xr(e,t){t.content.size||e.type.compatibleContent(t.type);let n=e.contentMatchAt(e.childCount),{linebreakReplacement:r}=e.type.schema;for(let i=0;i<t.childCount;i++){let a=t.child(i),o=a.type==r?e.type.schema.nodes.text:a.type;if(n=n.matchType(o),!n||!e.type.allowsMarks(a.marks))return!1}return n.validEnd}function Zr(e,t){return!!(e&&t&&!e.isLeaf&&Xr(e,t))}function Qr(e,t,n=-1){let r=e.resolve(t);for(let e=r.depth;;e--){let i,a,o=r.index(e);if(e==r.depth?(i=r.nodeBefore,a=r.nodeAfter):n>0?(i=r.node(e+1),o++,a=r.node(e).maybeChild(o)):(i=r.node(e).maybeChild(o-1),a=r.node(e+1)),i&&!i.isTextblock&&Zr(i,a)&&r.node(e).canReplace(o,o+1))return t;if(e==0)break;t=n<0?r.before(e):r.after(e)}}function $r(e,t,n){let r=null,{linebreakReplacement:i}=e.doc.type.schema,a=e.doc.resolve(t-n),o=a.node().type;if(i&&o.inlineContent){let e=o.whitespace==`pre`,t=!!o.contentMatch.matchType(i);e&&!t?r=!1:!e&&t&&(r=!0)}let s=e.steps.length;if(r===!1){let r=e.doc.resolve(t+n);Wr(e,r.node(),r.before(),s)}o.inlineContent&&Nr(e,t+n-1,o,a.node().contentMatchAt(a.index()),r==null);let c=e.mapping.slice(s),l=c.map(t-n);if(e.step(new Or(l,c.map(t+n,-1),q.empty,!0)),r===!0){let t=e.doc.resolve(l);Ur(e,t.node(),t.before(),e.steps.length)}return e}function ei(e,t,n){let r=e.resolve(t);if(r.parent.canReplaceWith(r.index(),r.index(),n))return t;if(r.parentOffset==0)for(let e=r.depth-1;e>=0;e--){let t=r.index(e);if(r.node(e).canReplaceWith(t,t,n))return r.before(e+1);if(t>0)return null}if(r.parentOffset==r.parent.content.size)for(let e=r.depth-1;e>=0;e--){let t=r.indexAfter(e);if(r.node(e).canReplaceWith(t,t,n))return r.after(e+1);if(t<r.node(e).childCount)return null}return null}function ti(e,t,n){let r=e.resolve(t);if(!n.content.size)return t;let i=n.content;for(let e=0;e<n.openStart;e++)i=i.firstChild.content;for(let e=1;e<=(n.openStart==0&&n.size?2:1);e++)for(let t=r.depth;t>=0;t--){let n=t==r.depth?0:r.pos<=(r.start(t+1)+r.end(t+1))/2?-1:1;for(let a=0;a<2;a++){if(a){if(!n)break;n=-n}let o=r.index(t)+ +(n>0),s=r.node(t),c=!1;if(e==1)c=s.canReplace(o,o,i);else{let e=s.contentMatchAt(o).findWrapping(i.firstChild.type);c=e&&s.canReplaceWith(o,o,e[0])}if(c)return n==0?r.pos:n<0?r.before(t+1):r.after(t+1)}}return null}function ni(e,t,n=t,r=q.empty){if(t==n&&!r.size)return null;let i=e.resolve(t),a=e.resolve(n);return ri(i,a,r)?new Or(t,n,r):new ii(i,a,r).fit()}function ri(e,t,n){return!n.openStart&&!n.openEnd&&e.start()==t.start()&&e.parent.canReplace(e.index(),t.index(),n.content)}var ii=class{constructor(e,t,n){this.$from=e,this.$to=t,this.unplaced=n,this.frontier=[],this.placed=K.empty;for(let t=0;t<=e.depth;t++){let n=e.node(t);this.frontier.push({type:n.type,match:n.contentMatchAt(e.indexAfter(t))})}for(let t=e.depth;t>0;t--)this.placed=K.from(e.node(t).copy(this.placed))}get depth(){return this.frontier.length-1}fit(){for(;this.unplaced.size;){let e=this.findFittable();e?this.placeNodes(e):this.openMore()||this.dropNode()}let e=this.mustMoveInline(),t=this.placed.size-this.depth-this.$from.depth,n=this.$from,r=this.close(e<0?this.$to:n.doc.resolve(e));if(!r)return null;let i=this.placed,a=n.depth,o=r.depth;for(;a&&o&&i.childCount==1;)i=i.firstChild.content,a--,o--;let s=new q(i,a,o);return e>-1?new kr(n.pos,e,this.$to.pos,this.$to.end(),s,t):s.size||n.pos!=this.$to.pos?new Or(n.pos,r.pos,s):null}findFittable(){let e=this.unplaced.openStart;for(let t=this.unplaced.content,n=0,r=this.unplaced.openEnd;n<e;n++){let i=t.firstChild;if(t.childCount>1&&(r=0),i.type.spec.isolating&&r<=n){e=n;break}t=i.content}for(let t=1;t<=2;t++)for(let n=t==1?e:this.unplaced.openStart;n>=0;n--){let e,r=null;n?(r=si(this.unplaced.content,n-1).firstChild,e=r.content):e=this.unplaced.content;let i=e.firstChild;for(let e=this.depth;e>=0;e--){let{type:a,match:o}=this.frontier[e],s,c=null;if(t==1&&(i?o.matchType(i.type)||(c=o.fillBefore(K.from(i),!1)):r&&a.compatibleContent(r.type)))return{sliceDepth:n,frontierDepth:e,parent:r,inject:c};if(t==2&&i&&(s=o.findWrapping(i.type)))return{sliceDepth:n,frontierDepth:e,parent:r,wrap:s};if(r&&o.matchType(r.type))break}}}openMore(){let{content:e,openStart:t,openEnd:n}=this.unplaced;return fi(e,-1)<=t?!1:(this.unplaced.size>1&&fi(e,1)>n&&n++,this.unplaced=new q(e,t+1,n),!0)}dropNode(){let{content:e,openStart:t,openEnd:n}=this.unplaced,r=si(e,t);if(r.childCount<=1&&t>0){let i=e.size-t<=t+r.size;this.unplaced=new q(ai(e,t-1,1),t-1,i?t-1:n)}else this.unplaced=new q(ai(e,t,1),t,n)}placeNodes({sliceDepth:e,frontierDepth:t,parent:n,inject:r,wrap:i}){for(;this.depth>t;)this.closeFrontierNode();if(i)for(let e=0;e<i.length;e++)this.openFrontierNode(i[e]);let a=this.unplaced,o=n?n.content:a.content,s=a.openStart-e,c=0,l=[],{match:u,type:d}=this.frontier[t];if(r){for(let e=0;e<r.childCount;e++)l.push(r.child(e));u=u.matchFragment(r)}let f=o.size+e-(a.content.size-a.openEnd);for(;c<o.childCount;){let e=o.child(c),t=u.matchType(e.type);if(!t)break;c++,(c>1||s==0||e.content.size)&&(u=t,l.push(ci(e.mark(d.allowedMarks(e.marks)),c==1?s:0,c==o.childCount?f:-1)))}let p=c==o.childCount;p||(f=-1),this.placed=oi(this.placed,t,K.from(l)),this.frontier[t].match=u,p&&f<0&&n&&n.type==this.frontier[this.depth].type&&this.frontier.length>1&&this.closeFrontierNode();for(let e=0,t=l[l.length-1];t&&e<f;e++)this.frontier.push({type:t.type,match:t.contentMatchAt(t.childCount)}),t=t.lastChild;this.unplaced=p?e==0?q.empty:new q(ai(a.content,e-1,1),e-1,f<0?a.openEnd:e-1):new q(ai(a.content,e,c),e,a.openEnd)}mustMoveInline(){if(!this.$to.parent.isTextblock)return-1;let e=this.frontier[this.depth],t;if(!e.type.isTextblock||!li(this.$to,this.$to.depth,e.type,e.match,!1)||this.$to.depth==this.depth&&(t=this.findCloseLevel(this.$to))&&t.depth==this.depth)return-1;let{depth:n}=this.$to,r=this.$to.after(n);for(;n>1&&r==this.$to.end(--n);)++r;return r}findCloseLevel(e){e:for(let t=Math.min(this.depth,e.depth);t>=0;t--){let{match:n,type:r}=this.frontier[t],i=t<e.depth&&e.end(t+1)==e.pos+(e.depth-(t+1)),a=li(e,t,r,n,i);if(a){for(let n=t-1;n>=0;n--){let{match:t,type:r}=this.frontier[n],i=li(e,n,r,t,!0);if(!i||i.childCount)continue e}return{depth:t,fit:a,move:i?e.doc.resolve(e.after(t+1)):e}}}}close(e){let t=this.findCloseLevel(e);if(!t)return null;for(;this.depth>t.depth;)this.closeFrontierNode();t.fit.childCount&&(this.placed=oi(this.placed,t.depth,t.fit)),e=t.move;for(let n=t.depth+1;n<=e.depth;n++){let t=e.node(n),r=t.type.contentMatch.fillBefore(t.content,!0,e.index(n));this.openFrontierNode(t.type,t.attrs,r)}return e}openFrontierNode(e,t=null,n){let r=this.frontier[this.depth];r.match=r.match.matchType(e),this.placed=oi(this.placed,this.depth,K.from(e.create(t,n))),this.frontier.push({type:e,match:e.contentMatch})}closeFrontierNode(){let e=this.frontier.pop().match.fillBefore(K.empty,!0);e.childCount&&(this.placed=oi(this.placed,this.frontier.length,e))}};function ai(e,t,n){return t==0?e.cutByIndex(n,e.childCount):e.replaceChild(0,e.firstChild.copy(ai(e.firstChild.content,t-1,n)))}function oi(e,t,n){return t==0?e.append(n):e.replaceChild(e.childCount-1,e.lastChild.copy(oi(e.lastChild.content,t-1,n)))}function si(e,t){for(let n=0;n<t;n++)e=e.firstChild.content;return e}function ci(e,t,n){if(t<=0)return e;let r=e.content;return t>1&&(r=r.replaceChild(0,ci(r.firstChild,t-1,r.childCount==1?n-1:0))),t>0&&(r=e.type.contentMatch.fillBefore(r).append(r),n<=0&&(r=r.append(e.type.contentMatch.matchFragment(r).fillBefore(K.empty,!0)))),e.copy(r)}function li(e,t,n,r,i){let a=e.node(t),o=i?e.indexAfter(t):e.index(t);if(o==a.childCount&&!n.compatibleContent(a.type))return null;let s=r.fillBefore(a.content,!0,o);return s&&!ui(n,a.content,o)?s:null}function ui(e,t,n){for(let r=n;r<t.childCount;r++)if(!e.allowsMarks(t.child(r).marks))return!0;return!1}function di(e){return e.spec.defining||e.spec.definingForContent}function fi(e,t){for(let n=0;;n++){let r=t<0?e.firstChild:e.lastChild;if(!r||r.isAtom)return n;e=r.content}}function pi(e,t,n,r){if(!r.size)return e.deleteRange(t,n);let i=e.doc.resolve(t),a=e.doc.resolve(n);if(ri(i,a,r))return e.step(new Or(t,n,r));let o=_i(i,a);o[o.length-1]==0&&o.pop();let s=-(i.depth+1);o.unshift(s);for(let e=i.depth,t=i.pos-1;e>0;e--,t--){let n=i.node(e).type.spec;if(n.defining||n.definingAsContext||n.isolating)break;o.indexOf(e)>-1?s=e:i.before(e)==t&&o.splice(1,0,-e)}let c=o.indexOf(s),l=[],u=r.openStart;for(let e=r.content,t=0;;t++){let n=e.firstChild;if(l.push(n),t==r.openStart)break;e=n.content}for(let e=u-1;e>=0;e--){let t=l[e],n=di(t.type);if(n&&!t.sameMarkup(i.node(Math.abs(s)-1)))u=e;else if(n||!t.type.isTextblock)break}for(let t=r.openStart;t>=0;t--){let s=(t+u+1)%(r.openStart+1),d=l[s];if(d)for(let t=0;t<o.length;t++){let l=o[(t+c)%o.length],u=!0;l<0&&(u=!1,l=-l);let f=i.node(l-1),p=i.index(l-1);if(f.canReplaceWith(p,p,d.type,d.marks))return e.replace(i.before(l),u?a.after(l):n,new q(mi(r.content,0,r.openStart,s),s,r.openEnd))}}let d=e.steps.length;for(let s=o.length-1;s>=0&&(e.replace(t,n,r),!(e.steps.length>d));s--){let e=o[s];e<0||(t=i.before(e),n=a.after(e))}}function mi(e,t,n,r,i){if(t<n){let i=e.firstChild;e=e.replaceChild(0,i.copy(mi(i.content,t+1,n,r,i)))}if(t>r){let t=i.contentMatchAt(0),n=t.fillBefore(e).append(e);e=n.append(t.matchFragment(n).fillBefore(K.empty,!0))}return e}function hi(e,t,n,r){if(!r.isInline&&t==n&&e.doc.resolve(t).parent.content.size){let i=ei(e.doc,t,r.type);i!=null&&(t=n=i)}e.replaceRange(t,n,new q(K.from(r),0,0))}function gi(e,t,n){let r=e.doc.resolve(t),i=e.doc.resolve(n);if(r.parent.isTextblock&&i.parent.isTextblock&&r.start()!=i.start()&&r.parentOffset==0&&i.parentOffset==0){let a=r.sharedDepth(n),o=!1;for(let e=r.depth;e>a;e--)r.node(e).type.spec.isolating&&(o=!0);for(let e=i.depth;e>a;e--)i.node(e).type.spec.isolating&&(o=!0);if(!o){for(let e=r.depth;e>0&&t==r.start(e);e--)t=r.before(e);for(let e=i.depth;e>0&&n==i.start(e);e--)n=i.before(e);r=e.doc.resolve(t),i=e.doc.resolve(n)}}let a=_i(r,i);for(let t=0;t<a.length;t++){let n=a[t],o=t==a.length-1;if(o&&n==0||r.node(n).type.contentMatch.validEnd)return e.delete(r.start(n),i.end(n));if(n>0&&(o||r.node(n-1).canReplace(r.index(n-1),i.indexAfter(n-1))))return e.delete(r.before(n),i.after(n))}for(let a=1;a<=r.depth&&a<=i.depth;a++)if(t-r.start(a)==r.depth-a&&n>r.end(a)&&i.end(a)-n!=i.depth-a&&r.start(a-1)==i.start(a-1)&&r.node(a-1).canReplace(r.index(a-1),i.index(a-1)))return e.delete(r.before(a),n);e.delete(t,n)}function _i(e,t){let n=[],r=Math.min(e.depth,t.depth);for(let i=r;i>=0;i--){let r=e.start(i);if(r<e.pos-(e.depth-i)||t.end(i)>t.pos+(t.depth-i)||e.node(i).type.spec.isolating||t.node(i).type.spec.isolating)break;(r==t.start(i)||i==e.depth&&i==t.depth&&e.parent.inlineContent&&t.parent.inlineContent&&i&&t.start(i-1)==r-1)&&n.push(i)}return n}var vi=class e extends yr{constructor(e,t,n){super(),this.pos=e,this.attr=t,this.value=n}apply(e){let t=e.nodeAt(this.pos);if(!t)return br.fail(`No node at attribute step's position`);let n=Object.create(null);for(let e in t.attrs)n[e]=t.attrs[e];n[this.attr]=this.value;try{t=t.type.create(n,null,t.marks)}catch(e){if(!(e instanceof Rn))throw e;return br.fail(e.message)}return br.fromReplace(e,this.pos,this.pos+1,new q(K.from(t),0,+!t.isLeaf))}getMap(){return hr.empty}invert(t){return new e(this.pos,this.attr,t.nodeAt(this.pos).attrs[this.attr])}map(t){let n=t.mapResult(this.pos,1);return n.deletedAfter?null:new e(n.pos,this.attr,this.value)}toJSON(){return{stepType:`attr`,pos:this.pos,attr:this.attr,value:this.value}}static fromJSON(t,n){if(typeof n.pos!=`number`||typeof n.attr!=`string`)throw RangeError(`Invalid input for AttrStep.fromJSON`);return new e(n.pos,n.attr,n.value)}};yr.jsonID(`attr`,vi);var yi=class e extends yr{constructor(e,t){super(),this.attr=e,this.value=t}apply(e){let t=Object.create(null);for(let n in e.attrs)t[n]=e.attrs[n];t[this.attr]=this.value;try{e=e.type.create(t,e.content,e.marks)}catch(e){if(!(e instanceof Rn))throw e;return br.fail(e.message)}return br.ok(e)}getMap(){return hr.empty}invert(t){return new e(this.attr,t.attrs[this.attr])}map(e){return this}toJSON(){return{stepType:`docAttr`,attr:this.attr,value:this.value}}static fromJSON(t,n){if(typeof n.attr!=`string`)throw RangeError(`Invalid input for DocAttrStep.fromJSON`);return new e(n.attr,n.value)}};yr.jsonID(`docAttr`,yi);let bi=class extends Error{};bi=function e(t){let n=Error.call(this,t);return n.__proto__=e.prototype,n},bi.prototype=Object.create(Error.prototype),bi.prototype.constructor=bi,bi.prototype.name=`TransformError`;var xi=class{constructor(e){this.doc=e,this.steps=[],this.docs=[],this.mapping=new _r}get before(){return this.docs.length?this.docs[0]:this.doc}step(e){let t=this.maybeStep(e);if(t.failed)throw new bi(t.failed);return this}maybeStep(e){let t=e.apply(this.doc);return t.failed||this.addStep(e,t.doc),t}get docChanged(){return this.steps.length>0}changedRange(){let e=1e9,t=-1e9;for(let n=0;n<this.mapping.maps.length;n++){let r=this.mapping.maps[n];n&&(e=r.map(e,1),t=r.map(t,-1)),r.forEach((n,r,i,a)=>{e=Math.min(e,i),t=Math.max(t,a)})}return e==1e9?null:{from:e,to:t}}addStep(e,t){this.docs.push(this.doc),this.steps.push(e),this.mapping.appendMap(e.getMap()),this.doc=t}replace(e,t=e,n=q.empty){let r=ni(this.doc,e,t,n);return r&&this.step(r),this}replaceWith(e,t,n){return this.replace(e,t,new q(K.from(n),0,0))}delete(e,t){return this.replace(e,t,q.empty)}insert(e,t){return this.replaceWith(e,e,t)}replaceRange(e,t,n){return pi(this,e,t,n),this}replaceRangeWith(e,t,n){return hi(this,e,t,n),this}deleteRange(e,t){return gi(this,e,t),this}lift(e,t){return Ir(this,e,t),this}join(e,t=1){return $r(this,e,t),this}wrap(e,t){return Vr(this,e,t),this}setBlockType(e,t=e,n,r=null){return Hr(this,e,t,n,r),this}setNodeMarkup(e,t,n=null,r){return Kr(this,e,t,n,r),this}setNodeAttribute(e,t,n){return this.step(new vi(e,t,n)),this}setDocAttribute(e,t){return this.step(new yi(e,t)),this}addNodeMark(e,t){return this.step(new Er(e,t)),this}removeNodeMark(e,t){let n=this.doc.nodeAt(e);if(!n)throw RangeError(`No node at position `+e);if(t instanceof qt)t.isInSet(n.marks)&&this.step(new Dr(e,t));else{let r=n.marks,i,a=[];for(;i=t.isInSet(r);)a.push(new Dr(e,i)),r=i.removeFromSet(r);for(let e=a.length-1;e>=0;e--)this.step(a[e])}return this}split(e,t=1,n){return Jr(this,e,t,n),this}addMark(e,t,n){return jr(this,e,t,n),this}removeMark(e,t,n){return Mr(this,e,t,n),this}clearIncompatible(e,t,n){return Nr(this,e,t,n),this}};let Si=Object.create(null);var J=class{constructor(e,t,n){this.$anchor=e,this.$head=t,this.ranges=n||[new Ci(e.min(t),e.max(t))]}get anchor(){return this.$anchor.pos}get head(){return this.$head.pos}get from(){return this.$from.pos}get to(){return this.$to.pos}get $from(){return this.ranges[0].$from}get $to(){return this.ranges[0].$to}get empty(){let e=this.ranges;for(let t=0;t<e.length;t++)if(e[t].$from.pos!=e[t].$to.pos)return!1;return!0}content(){return this.$from.doc.slice(this.from,this.to,!0)}replace(e,t=q.empty){let n=t.content.lastChild,r=null;for(let e=0;e<t.openEnd;e++)r=n,n=n.lastChild;let i=e.steps.length,a=this.ranges;for(let o=0;o<a.length;o++){let{$from:s,$to:c}=a[o],l=e.mapping.slice(i);e.replaceRange(l.map(s.pos),l.map(c.pos),o?q.empty:t),o==0&&ji(e,i,(n?n.isInline:r&&r.isTextblock)?-1:1)}}replaceWith(e,t){let n=e.steps.length,r=this.ranges;for(let i=0;i<r.length;i++){let{$from:a,$to:o}=r[i],s=e.mapping.slice(n),c=s.map(a.pos),l=s.map(o.pos);i?e.deleteRange(c,l):(e.replaceRangeWith(c,l,t),ji(e,n,t.isInline?-1:1))}}static findFrom(e,t,n=!1){let r=e.parent.inlineContent?new Y(e):Ai(e.node(0),e.parent,e.pos,e.index(),t,n);if(r)return r;for(let r=e.depth-1;r>=0;r--){let i=t<0?Ai(e.node(0),e.node(r),e.before(r+1),e.index(r),t,n):Ai(e.node(0),e.node(r),e.after(r+1),e.index(r)+1,t,n);if(i)return i}return null}static near(e,t=1){return this.findFrom(e,t)||this.findFrom(e,-t)||new Oi(e.node(0))}static atStart(e){return Ai(e,e,0,0,1)||new Oi(e)}static atEnd(e){return Ai(e,e,e.content.size,e.childCount,-1)||new Oi(e)}static fromJSON(e,t){if(!t||!t.type)throw RangeError(`Invalid input for Selection.fromJSON`);let n=Si[t.type];if(!n)throw RangeError(`No selection type ${t.type} defined`);return n.fromJSON(e,t)}static jsonID(e,t){if(e in Si)throw RangeError(`Duplicate use of selection JSON ID `+e);return Si[e]=t,t.prototype.jsonID=e,t}getBookmark(){return Y.between(this.$anchor,this.$head).getBookmark()}};J.prototype.visible=!0;var Ci=class{constructor(e,t){this.$from=e,this.$to=t}};let wi=!1;function Ti(e){!wi&&!e.parent.inlineContent&&(wi=!0,console.warn(`TextSelection endpoint not pointing into a node with inline content (`+e.parent.type.name+`)`))}var Y=class e extends J{constructor(e,t=e){Ti(e),Ti(t),super(e,t)}get $cursor(){return this.$anchor.pos==this.$head.pos?this.$head:null}map(t,n){let r=t.resolve(n.map(this.head));if(!r.parent.inlineContent)return J.near(r);let i=t.resolve(n.map(this.anchor));return new e(i.parent.inlineContent?i:r,r)}replace(e,t=q.empty){if(super.replace(e,t),t==q.empty){let t=this.$from.marksAcross(this.$to);t&&e.ensureMarks(t)}}eq(t){return t instanceof e&&t.anchor==this.anchor&&t.head==this.head}getBookmark(){return new Ei(this.anchor,this.head)}toJSON(){return{type:`text`,anchor:this.anchor,head:this.head}}static fromJSON(t,n){if(typeof n.anchor!=`number`||typeof n.head!=`number`)throw RangeError(`Invalid input for TextSelection.fromJSON`);return new e(t.resolve(n.anchor),t.resolve(n.head))}static create(e,t,n=t){let r=e.resolve(t);return new this(r,n==t?r:e.resolve(n))}static between(t,n,r){let i=t.pos-n.pos;if((!r||i)&&(r=i>=0?1:-1),!n.parent.inlineContent){let e=J.findFrom(n,r,!0)||J.findFrom(n,-r,!0);if(e)n=e.$head;else return J.near(n,r)}return t.parent.inlineContent||(i==0?t=n:(t=(J.findFrom(t,-r,!0)||J.findFrom(t,r,!0)).$anchor,t.pos<n.pos!=i<0&&(t=n))),new e(t,n)}};J.jsonID(`text`,Y);var Ei=class e{constructor(e,t){this.anchor=e,this.head=t}map(t){return new e(t.map(this.anchor),t.map(this.head))}resolve(e){return Y.between(e.resolve(this.anchor),e.resolve(this.head))}},X=class e extends J{constructor(e){let t=e.nodeAfter,n=e.node(0).resolve(e.pos+t.nodeSize);super(e,n),this.node=t}map(t,n){let{deleted:r,pos:i}=n.mapResult(this.anchor),a=t.resolve(i);return r?J.near(a):new e(a)}content(){return new q(K.from(this.node),0,0)}eq(t){return t instanceof e&&t.anchor==this.anchor}toJSON(){return{type:`node`,anchor:this.anchor}}getBookmark(){return new Di(this.anchor)}static fromJSON(t,n){if(typeof n.anchor!=`number`)throw RangeError(`Invalid input for NodeSelection.fromJSON`);return new e(t.resolve(n.anchor))}static create(t,n){return new e(t.resolve(n))}static isSelectable(e){return!e.isText&&e.type.spec.selectable!==!1}};X.prototype.visible=!1,J.jsonID(`node`,X);var Di=class e{constructor(e){this.anchor=e}map(t){let{deleted:n,pos:r}=t.mapResult(this.anchor);return n?new Ei(r,r):new e(r)}resolve(e){let t=e.resolve(this.anchor),n=t.nodeAfter;return n&&X.isSelectable(n)?new X(t):J.near(t)}},Oi=class e extends J{constructor(e){super(e.resolve(0),e.resolve(e.content.size))}replace(e,t=q.empty){if(t==q.empty){e.delete(0,e.doc.content.size);let t=J.atStart(e.doc);t.eq(e.selection)||e.setSelection(t)}else super.replace(e,t)}toJSON(){return{type:`all`}}static fromJSON(t){return new e(t)}map(t){return new e(t)}eq(t){return t instanceof e}getBookmark(){return ki}};J.jsonID(`all`,Oi);let ki={map(){return this},resolve(e){return new Oi(e)}};function Ai(e,t,n,r,i,a=!1){if(t.inlineContent)return Y.create(e,n);for(let o=r-(i>0?0:1);i>0?o<t.childCount:o>=0;o+=i){let r=t.child(o);if(!r.isAtom){let t=Ai(e,r,n+i,i<0?r.childCount:0,i,a);if(t)return t}else if(!a&&X.isSelectable(r))return X.create(e,n-(i<0?r.nodeSize:0));n+=r.nodeSize*i}return null}function ji(e,t,n){let r=e.steps.length-1;if(r<t)return;let i=e.steps[r];if(!(i instanceof Or||i instanceof kr))return;let a=e.mapping.maps[r],o;a.forEach((e,t,n,r)=>{o??=r}),e.setSelection(J.near(e.doc.resolve(o),n))}var Mi=class extends xi{constructor(e){super(e.doc),this.curSelectionFor=0,this.updated=0,this.meta=Object.create(null),this.time=Date.now(),this.curSelection=e.selection,this.storedMarks=e.storedMarks}get selection(){return this.curSelectionFor<this.steps.length&&(this.curSelection=this.curSelection.map(this.doc,this.mapping.slice(this.curSelectionFor)),this.curSelectionFor=this.steps.length),this.curSelection}setSelection(e){if(e.$from.doc!=this.doc)throw RangeError(`Selection passed to setSelection must point at the current document`);return this.curSelection=e,this.curSelectionFor=this.steps.length,this.updated=(this.updated|1)&-3,this.storedMarks=null,this}get selectionSet(){return(this.updated&1)>0}setStoredMarks(e){return this.storedMarks=e,this.updated|=2,this}ensureMarks(e){return qt.sameSet(this.storedMarks||this.selection.$from.marks(),e)||this.setStoredMarks(e),this}addStoredMark(e){return this.ensureMarks(e.addToSet(this.storedMarks||this.selection.$head.marks()))}removeStoredMark(e){return this.ensureMarks(e.removeFromSet(this.storedMarks||this.selection.$head.marks()))}get storedMarksSet(){return(this.updated&2)>0}addStep(e,t){super.addStep(e,t),this.updated&=-3,this.storedMarks=null}setTime(e){return this.time=e,this}replaceSelection(e){return this.selection.replace(this,e),this}replaceSelectionWith(e,t=!0){let n=this.selection;return t&&(e=e.mark(this.storedMarks||(n.empty?n.$from.marks():n.$from.marksAcross(n.$to)||qt.none))),n.replaceWith(this,e),this}deleteSelection(){return this.selection.replace(this),this}insertText(e,t,n){let r=this.doc.type.schema;if(t==null)return e?this.replaceSelectionWith(r.text(e),!0):this.deleteSelection();{if(n??=t,!e)return this.deleteRange(t,n);let i=this.storedMarks;if(!i){let e=this.doc.resolve(t);i=n==t?e.marks():e.marksAcross(this.doc.resolve(n))}return this.replaceRangeWith(t,n,r.text(e,i)),!this.selection.empty&&this.selection.to==t+e.length&&this.setSelection(J.near(this.selection.$to)),this}}setMeta(e,t){return this.meta[typeof e==`string`?e:e.key]=t,this}getMeta(e){return this.meta[typeof e==`string`?e:e.key]}get isGeneric(){for(let e in this.meta)return!1;return!0}scrollIntoView(){return this.updated|=4,this}get scrolledIntoView(){return(this.updated&4)>0}};function Ni(e,t){return!t||!e?e:e.bind(t)}var Pi=class{constructor(e,t,n){this.name=e,this.init=Ni(t.init,n),this.apply=Ni(t.apply,n)}};let Fi=[new Pi(`doc`,{init(e){return e.doc||e.schema.topNodeType.createAndFill()},apply(e){return e.doc}}),new Pi(`selection`,{init(e,t){return e.selection||J.atStart(t.doc)},apply(e){return e.selection}}),new Pi(`storedMarks`,{init(e){return e.storedMarks||null},apply(e,t,n,r){return r.selection.$cursor?e.storedMarks:null}}),new Pi(`scrollToSelection`,{init(){return 0},apply(e,t){return e.scrolledIntoView?t+1:t}})];var Ii=class{constructor(e,t){this.schema=e,this.plugins=[],this.pluginsByKey=Object.create(null),this.fields=Fi.slice(),t&&t.forEach(e=>{if(this.pluginsByKey[e.key])throw RangeError(`Adding different instances of a keyed plugin (`+e.key+`)`);this.plugins.push(e),this.pluginsByKey[e.key]=e,e.spec.state&&this.fields.push(new Pi(e.key,e.spec.state,e))})}},Li=class e{constructor(e){this.config=e}get schema(){return this.config.schema}get plugins(){return this.config.plugins}apply(e){return this.applyTransaction(e).state}filterTransaction(e,t=-1){for(let n=0;n<this.config.plugins.length;n++)if(n!=t){let t=this.config.plugins[n];if(t.spec.filterTransaction&&!t.spec.filterTransaction.call(t,e,this))return!1}return!0}applyTransaction(e){if(!this.filterTransaction(e))return{state:this,transactions:[]};let t=[e],n=this.applyInner(e),r=null;for(;;){let i=!1;for(let a=0;a<this.config.plugins.length;a++){let o=this.config.plugins[a];if(o.spec.appendTransaction){let s=r?r[a].n:0,c=r?r[a].state:this,l=s<t.length&&o.spec.appendTransaction.call(o,s?t.slice(s):t,c,n);if(l&&n.filterTransaction(l,a)){if(l.setMeta(`appendedTransaction`,e),!r){r=[];for(let e=0;e<this.config.plugins.length;e++)r.push(e<a?{state:n,n:t.length}:{state:this,n:0})}t.push(l),n=n.applyInner(l),i=!0}r&&(r[a]={state:n,n:t.length})}}if(!i)return{state:n,transactions:t}}}applyInner(t){if(!t.before.eq(this.doc))throw RangeError(`Applying a mismatched transaction`);let n=new e(this.config),r=this.config.fields;for(let e=0;e<r.length;e++){let i=r[e];n[i.name]=i.apply(t,this[i.name],this,n)}return n}get tr(){return new Mi(this)}static create(t){let n=new Ii(t.doc?t.doc.type.schema:t.schema,t.plugins),r=new e(n);for(let e=0;e<n.fields.length;e++)r[n.fields[e].name]=n.fields[e].init(t,r);return r}reconfigure(t){let n=new Ii(this.schema,t.plugins),r=n.fields,i=new e(n);for(let e=0;e<r.length;e++){let n=r[e].name;i[n]=this.hasOwnProperty(n)?this[n]:r[e].init(t,i)}return i}toJSON(e){let t={doc:this.doc.toJSON(),selection:this.selection.toJSON()};if(this.storedMarks&&(t.storedMarks=this.storedMarks.map(e=>e.toJSON())),e&&typeof e==`object`)for(let n in e){if(n==`doc`||n==`selection`)throw RangeError("The JSON fields `doc` and `selection` are reserved");let r=e[n],i=r.spec.state;i&&i.toJSON&&(t[n]=i.toJSON.call(r,this[r.key]))}return t}static fromJSON(t,n,r){if(!n)throw RangeError(`Invalid input for EditorState.fromJSON`);if(!t.schema)throw RangeError(`Required config field 'schema' missing`);let i=new Ii(t.schema,t.plugins),a=new e(i);return i.fields.forEach(e=>{if(e.name==`doc`)a.doc=mn.fromJSON(t.schema,n.doc);else if(e.name==`selection`)a.selection=J.fromJSON(a.doc,n.selection);else if(e.name==`storedMarks`)n.storedMarks&&(a.storedMarks=n.storedMarks.map(t.schema.markFromJSON));else{if(r)for(let i in r){let o=r[i],s=o.spec.state;if(o.key==e.name&&s&&s.fromJSON&&Object.prototype.hasOwnProperty.call(n,i)){a[e.name]=s.fromJSON.call(o,t,n[i],a);return}}a[e.name]=e.init(t,a)}}),a}};function Ri(e,t,n){for(let r in e){let i=e[r];i instanceof Function?i=i.bind(t):r==`handleDOMEvents`&&(i=Ri(i,t,{})),n[r]=i}return n}var zi=class{constructor(e){this.spec=e,this.props={},e.props&&Ri(e.props,this,this.props),this.key=e.key?e.key.key:Vi(`plugin`)}getState(e){return e[this.key]}};let Bi=Object.create(null);function Vi(e){return e in Bi?e+`$`+ ++Bi[e]:(Bi[e]=0,e+`$`)}var Hi=class{constructor(e=`key`){this.key=Vi(e)}get(e){return e.config.pluginsByKey[this.key]}getState(e){return e[this.key]}};let Ui=function(e){for(var t=0;;t++)if(e=e.previousSibling,!e)return t};function Wi(e){let t=e.assignedSlot||e.parentNode;return t&&t.nodeType==11?t.host:t}let Gi=null;function Ki(e,t,n){let r=Gi||=document.createRange();return r.setEnd(e,n??e.nodeValue.length),r.setStart(e,t||0),r}function qi(){Gi=null}function Ji(e,t,n,r){return n&&(Xi(e,t,n,r,-1)||Xi(e,t,n,r,1))}let Yi=/^(img|br|input|textarea|hr)$/i;function Xi(e,t,n,r,i){for(;;){if(e==n&&t==r)return!0;if(t==(i<0?0:Zi(e))){let n=e.parentNode;if(!n||!Z(n)||Z(e)&&ra(e)||Yi.test(e.nodeName)||e.contentEditable==`false`)return!1;t=Ui(e)+(i<0?0:1),e=n}else if(Z(e)){let n=e.childNodes[t+(i<0?-1:0)];if(Z(n)&&n.contentEditable==`false`){if(n.pmViewDesc?.ignoreForSelection)t+=i;else return!1}else if(Z(n)&&ra(n)||Yi.test(n.nodeName))return!1;else e=n,t=i<0?Zi(e):0}else return!1}}function Zi(e){return e.nodeType==3?e.nodeValue.length:e.childNodes.length}function Z(e){return e.nodeType==1}function Qi(e){return e.nodeType==3}function $i(e,t){return t?e.contains(Z(t)?t:t.parentNode):!1}function ea(e,t){for(;;){if(Qi(e)&&t)return e;if(Z(e)&&t>0){if(e.contentEditable==`false`)return null;e=e.childNodes[t-1],t=Zi(e)}else if(e.parentNode&&!ra(e,!0))t=Ui(e),e=e.parentNode;else return null}}function ta(e,t){for(;;){if(Qi(e)&&t<e.nodeValue.length)return e;if(Z(e)&&t<e.childNodes.length){if(e.contentEditable==`false`)return null;e=e.childNodes[t],t=0}else if(e.parentNode&&!ra(e,!0))t=Ui(e)+1,e=e.parentNode;else return null}}function na(e,t,n){for(let r=t==0,i=t==Zi(e);r||i;){if(e==n)return!0;let t=Ui(e);if(e=e.parentNode,!e)return!1;r&&=t==0,i&&=t==Zi(e)-1}return!1}function ra(e,t=!1){let n;for(let t=e;t&&!(n=t.pmViewDesc);t=t.parentNode);return n&&n.node&&(!t||n.node.isBlock)&&(n.dom==e||n.contentDOM==e)}function ia(e){return e.focusNode&&Ji(e.focusNode,e.focusOffset,e.anchorNode,e.anchorOffset)}function aa(e,t){e.collapse(t.anchorNode,t.anchorOffset),(t.focusNode!=t.anchorNode||t.focusOffset!=t.anchorOffset)&&e.extend(t.focusNode,t.focusOffset)}function oa(e,t){let n=document.createEvent(`Event`);return n.initEvent(`keydown`,!0,!0),n.keyCode=e,n.key=n.code=t,n}function sa(e){let t=e.activeElement;for(;t&&t.shadowRoot;)t=t.shadowRoot.activeElement;return t}function ca(e,t,n){if(e.caretPositionFromPoint)try{let r=e.caretPositionFromPoint(t,n);if(r)return{node:r.offsetNode,offset:Math.min(Zi(r.offsetNode),r.offset)}}catch{}if(e.caretRangeFromPoint){let r=e.caretRangeFromPoint(t,n);if(r)return{node:r.startContainer,offset:Math.min(Zi(r.startContainer),r.startOffset)}}}let la=typeof navigator<`u`?navigator:null,ua=typeof document<`u`?document:null,da=la&&la.userAgent||``,fa=/gecko\/(\d+)/i.test(da)&&!/edge?\//i.test(da);fa&&+(/Firefox\/(\d+)/.exec(da)||[0,0])[1];let pa=/Chrome\/(\d+)/.exec(da),ma=!!pa,ha=pa?+pa[1]:0,ga=!!la&&/Apple Computer/.test(la.vendor),_a=ga?Number((/ Version\/(\d+(\.\d+)?)/.exec(da)||[0,0])[1]):0,va=ga&&(/Mobile\/\w+/.test(da)||!!la&&la.maxTouchPoints>2),ya=va||(la?/Mac/.test(la.platform):!1),ba=la?/Win/.test(la.platform):!1,xa=/Android \d/.test(da),Sa=!!ua&&`webkitFontSmoothing`in ua.documentElement.style,Ca=Sa?+(/\bAppleWebKit\/(\d+)/.exec(da)||[0,0])[1]:0;function wa(e){let t=e.defaultView&&e.defaultView.visualViewport;return t?{left:0,right:t.width,top:0,bottom:t.height}:{left:0,right:e.documentElement.clientWidth,top:0,bottom:e.documentElement.clientHeight}}function Ta(e,t){return typeof e==`number`?e:e[t]}function Ea(e){let t=e.getBoundingClientRect(),n=t.width/e.offsetWidth||1,r=t.height/e.offsetHeight||1;return{left:t.left,right:t.left+e.clientWidth*n,top:t.top,bottom:t.top+e.clientHeight*r}}function Da(e,t,n){for(;;)if(n<0?t:t<Zi(e)){if(Qi(e))return Ka(Ki(e,t+(n<0?-1:0),t+ +(n>0)),-n);let r=e.childNodes[n<0?t-1:t];if(Qi(r))e=r,t=n<0?r.nodeValue.length:0;else if(Z(r))return Ka(r,-n);else return null}else if(ra(e,!0)||!e.parentNode)return null;else t=Ui(e)+(n<0?0:1),e=e.parentNode}function Oa(e,t,n){if(!Ga(t)&&t.left==0)return;let r=e.someProp(`scrollThreshold`)||0,i=e.someProp(`scrollMargin`)||5,a=e.dom.ownerDocument;for(let o=n||e.dom;o;){if(!Z(o)){o=Wi(o);continue}let e=o==a.body,n=e?wa(a):Ea(o),s=0,c=0;if(t.top<n.top+Ta(r,`top`)?c=-(n.top-t.top+Ta(i,`top`)):t.bottom>n.bottom-Ta(r,`bottom`)&&(c=t.bottom-t.top>n.bottom-n.top?t.top+Ta(i,`top`)-n.top:t.bottom-n.bottom+Ta(i,`bottom`)),t.left<n.left+Ta(r,`left`)?s=-(n.left-t.left+Ta(i,`left`)):t.right>n.right-Ta(r,`right`)&&(s=t.right-n.right+Ta(i,`right`)),s||c){if(e)a.defaultView.scrollBy(s,c);else{let e=o.scrollLeft,n=o.scrollTop;c&&(o.scrollTop+=c),s&&(o.scrollLeft+=s);let r=o.scrollLeft-e,i=o.scrollTop-n;t={left:t.left-r,top:t.top-i,right:t.right-r,bottom:t.bottom-i}}}let l=e?`fixed`:getComputedStyle(o).position;if(/^(fixed|sticky)$/.test(l))break;o=l==`absolute`?o.offsetParent:Wi(o)}}function ka(e){let t=e.dom.getBoundingClientRect(),n=Math.max(0,t.top),r,i;for(let a=(t.left+t.right)/2,o=n+1;o<Math.min(innerHeight,t.bottom);o+=5){let t=e.root.elementFromPoint(a,o);if(!t||t==e.dom||!e.dom.contains(t))continue;let s=t.getBoundingClientRect();if(s.top>=n-20){r=t,i=s.top;break}}return{refDOM:r,refTop:i,stack:Aa(e.dom)}}function Aa(e){let t=[],n=e.ownerDocument;for(let r=e;r&&(t.push({dom:r,top:r.scrollTop,left:r.scrollLeft}),e!=n);r=Wi(r));return t}function ja({refDOM:e,refTop:t,stack:n}){let r=e?e.getBoundingClientRect().top:0;Ma(n,r==0?0:r-t)}function Ma(e,t){for(let n=0;n<e.length;n++){let{dom:r,top:i,left:a}=e[n];r.scrollTop!=i+t&&(r.scrollTop=i+t),r.scrollLeft!=a&&(r.scrollLeft=a)}}let Na=null;function Pa(e){if(e.setActive)return e.setActive();if(Na)return e.focus(Na);let t=Aa(e);e.focus(Na==null?{get preventScroll(){return Na={preventScroll:!0},!0}}:void 0),Na||(Na=!1,Ma(t,0))}function Fa(e,t){let n,r=2e8,i,a=0,o=t.top,s=t.top,c;for(let l=e.firstChild,u=0;l;l=l.nextSibling,u++){let e;if(Z(l)&&l.contentEditable!==`false`)e=l.getClientRects();else if(Qi(l))e=Ki(l).getClientRects();else continue;for(let d=0;d<e.length;d++){let f=e[d];if(f.top<=o&&f.bottom>=s){o=Math.max(f.bottom,o),s=Math.min(f.top,s);let e=f.left>t.left?f.left-t.left:f.right<t.left?t.left-f.right:0;if(e<r){n=l,r=e,i=e&&Qi(n)?{left:f.right<t.left?f.right:f.left,top:t.top}:t,Z(l)&&e&&(a=u+ +(t.left>=(f.left+f.right)/2));continue}}else if(f.top>t.top&&(!c||c.rect.top<f.top-20)){let e=Ba(t.left,f);(!c||(!e==!c.dx?c.rect.top>f.top:!e))&&(c={node:l,rect:f,dx:e,index:u})}!n&&(t.left>=f.right&&t.top>=f.top||t.left>=f.left&&t.top>=f.bottom)&&(a=u+1)}}return!n&&c&&(n=c.node,i={left:Math.max(c.rect.left,Math.min(c.rect.right,t.left)),top:c.rect.top},a=c.index,r=c.dx),n&&Qi(n)?Ia(n,i):!n||r?{node:e,offset:a}:Fa(n,i)}function Ia(e,t){let n=e.nodeValue.length,r=document.createRange(),i;for(let a=0;a<n;a++){r.setEnd(e,a+1),r.setStart(e,a);let n=Ka(r,1);if(n.top!=n.bottom&&La(t,n)){i={node:e,offset:a+ +(t.left>=(n.left+n.right)/2)};break}}return r.detach(),i||{node:e,offset:0}}function La(e,t){return e.left>=t.left-1&&e.left<=t.right+1&&e.top>=t.top-1&&e.top<=t.bottom+1}function Ra(e,t){let n=e.parentNode;return n&&/^li$/i.test(n.nodeName)&&t.left<e.getBoundingClientRect().left?n:e}function za(e,t,n){let r=e.docView.nearestDesc(t,!0),{node:i,offset:a}=Fa(r?r.dom:e.dom,n),o=-1;if(Z(i)&&!i.firstChild){let e=i.getBoundingClientRect();o=e.left!=e.right&&n.left>(e.left+e.right)/2?1:-1}return{pos:e.docView.posFromDOM(i,a,o),affinity:Va(i,a,n)}}function Ba(e,t){return e<t.left?t.left-e:e>t.right?e-t.right:0}function Va(e,t,n){let r=Da(e,t,-1),i=Da(e,t,1);return r?i?r.bottom<=i.top?n.top>(r.bottom+i.top)/2?1:-1:Ba(n.left,r)<Ba(n.left,i)?-1:1:-1:1}function Ha(e,t,n,r){let i=-1,a=0;for(let n=t;n!=e.dom;){let t=e.docView.nearestDesc(n,!0),o;if(!t)return null;if(Z(t.dom)&&((o=t.dom.getBoundingClientRect()).width||o.height)){if(!t.contentDOM&&!t.node.isText&&r.left>=o.left&&r.left<=o.right&&r.top>=o.top&&r.top<=o.bottom){let e=t.node.isBlock?r.top<(o.top+o.bottom)/2:r.left<(o.left+o.right)/2;return{pos:e?t.posBefore:t.posAfter,affinity:e?1:-1}}if(t.node.isBlock){if(t.parent&&(r.top<o.top||r.top>o.bottom))/^T(R|BODY|HEAD|FOOT)$/.test(t.dom.nodeName)||([i,a]=r.top<o.top?[t.posBefore,1]:[t.posAfter,-1]);else break}}n=t.dom.parentNode}return i>-1?{pos:i,affinity:a}:{pos:e.docView.posFromDOM(t,n,-1),affinity:Va(t,n,r)}}function Ua(e,t,n){let r=e.childNodes.length;if(r&&n.top<n.bottom)for(let i=Math.max(0,Math.min(r-1,Math.floor(r*(t.top-n.top)/(n.bottom-n.top))-2)),a=i;;){let n=e.childNodes[a];if(Z(n)){let e=n.getClientRects();for(let r=0;r<e.length;r++){let i=e[r];if(La(t,i))return Ua(n,t,i)}}if((a=(a+1)%r)==i)break}return e}function Wa(e,t){let n=e.dom.ownerDocument,r,i=0,a=ca(n,t.left,t.top);a&&({node:r,offset:i}=a);let o=(e.root.elementFromPoint?e.root:n).elementFromPoint(t.left,t.top),s,c=0;if(!o||!e.dom.contains(o)){let n=e.dom.getBoundingClientRect();if(!La(t,n)||(o=Ua(e.dom,t,n),!o))return null}if(ga)for(let e=o;r&&e;e=Wi(e))e.draggable&&(r=void 0);if(o=Ra(o,t),r){if(fa&&Z(r)&&(i=Math.min(i,r.childNodes.length),i<r.childNodes.length)){let e=r.childNodes[i],n;e.nodeName==`IMG`&&(n=e.getBoundingClientRect()).right<=t.left&&n.bottom>t.top&&i++}let n;if(Sa&&i&&Z(r)&&Z(n=r.childNodes[i-1])&&n.contentEditable==`false`&&n.getBoundingClientRect().top>=t.top&&i--,r==e.dom&&i==r.childNodes.length-1&&Z(r.lastChild)&&t.top>r.lastChild.getBoundingClientRect().bottom)s=e.state.doc.content.size;else if(i==0||!Z(r)||r.childNodes[i-1].nodeName!=`BR`){let n=Ha(e,r,i,t);n&&({pos:s,affinity:c}=n)}}s??({pos:s,affinity:c}=za(e,o,t));let l=e.docView.nearestDesc(o,!0);return{pos:s,inside:l?l.posAtStart-l.border:-1,affinity:c}}function Ga(e){return e.top<e.bottom||e.left<e.right}function Ka(e,t){let n=e.getClientRects();if(n.length){let e=n[t<0?0:n.length-1];if(Ga(e))return e}return Array.prototype.find.call(n,Ga)||e.getBoundingClientRect()}let qa=/[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;function Ja(e,t,n){let{node:r,offset:i,atom:a}=e.docView.domFromPos(t,n<0?-1:1),o=Sa||fa;if(Qi(r)){if(o&&(qa.test(r.nodeValue)||(n<0?!i:i==r.nodeValue.length))){let e=Ka(Ki(r,i,i),n);if(fa&&i&&/\s/.test(r.nodeValue[i-1])&&i<r.nodeValue.length){let t=Ka(Ki(r,i-1,i-1),-1);if(t.top==e.top){let n=Ka(Ki(r,i,i+1),-1);if(n.top!=e.top)return Ya(n,n.left<t.left)}}return e}{let e=i,t=i,a=n<0?1:-1;return n<0&&!i?(t++,a=-1):n>=0&&i==r.nodeValue.length?(e--,a=1):n<0?e--:t++,Ya(Ka(Ki(r,e,t),a),a<0)}}if(!e.state.doc.resolve(t-(a||0)).parent.inlineContent){if(a==null&&i&&(n<0||i==Zi(r))){let e=r.childNodes[i-1];if(Z(e))return Xa(e.getBoundingClientRect(),!1)}if(a==null&&i<Zi(r)){let e=r.childNodes[i];if(Z(e))return Xa(e.getBoundingClientRect(),!0)}return Xa(r.getBoundingClientRect(),n>=0)}if(a==null&&i&&(n<0||i==Zi(r))){let e=r.childNodes[i-1],t=Qi(e)?Ki(e,Zi(e)-+!o):Z(e)&&(e.nodeName!=`BR`||!e.nextSibling)?e:null;if(t)return Ya(Ka(t,1),!1)}if(a==null&&i<Zi(r)){let e=r.childNodes[i];for(;e.pmViewDesc&&e.pmViewDesc.ignoreForCoords;)e=e.nextSibling;let t=e?Qi(e)?Ki(e,0,+!o):Z(e)?e:null:null;if(t)return Ya(Ka(t,-1),!0)}return Ya(Ka(Qi(r)?Ki(r):r,-n),n>=0)}function Ya(e,t){if(e.width==0)return e;let n=t?e.left:e.right;return{top:e.top,bottom:e.bottom,left:n,right:n}}function Xa(e,t){if(e.height==0)return e;let n=t?e.top:e.bottom;return{top:n,bottom:n,left:e.left,right:e.right}}function Za(e,t,n){let r=e.state,i=e.root.activeElement;r!=t&&e.updateState(t),i!=e.dom&&e.focus();try{return n()}finally{r!=t&&e.updateState(r),i!=e.dom&&i&&i.focus()}}function Qa(e,t,n){let r=t.selection,i=n==`up`?r.$from:r.$to;return Za(e,t,()=>{let{node:t}=e.docView.domFromPos(i.pos,n==`up`?-1:1);for(;;){let n=e.docView.nearestDesc(t,!0);if(!n)break;if(n.node.isBlock){t=n.contentDOM||n.dom;break}t=n.dom.parentNode}let r=Ja(e,i.pos,1);for(let e=t.firstChild;e;e=e.nextSibling){let t;if(Z(e))t=e.getClientRects();else if(Qi(e))t=Ki(e,0,e.nodeValue.length).getClientRects();else continue;for(let e=0;e<t.length;e++){let i=t[e];if(i.bottom>i.top+1&&(n==`up`?r.top-i.top>(i.bottom-r.top)*2:i.bottom-r.bottom>(r.bottom-i.top)*2))return!1}}return!0})}let $a=/[\u0590-\u08ac]/;function eo(e,t,n){let{$head:r}=t.selection;if(!r.parent.isTextblock)return!1;let i=r.parentOffset,a=!i,o=i==r.parent.content.size,s=e.domSelection();return s?!$a.test(r.parent.textContent)||!s.modify?n==`left`||n==`backward`?a:o:Za(e,t,()=>{let t=e.domSel.readRange(),i=s.caretBidiLevel;s.modify(`move`,n,`character`);let a=r.depth?e.docView.domAfterPos(r.before()):e.dom,{focusNode:o,focusOffset:c}=e.domSel.readRange(),l=o&&!$i(a,o)||t.focusNode==o&&t.focusOffset==c;return aa(s,t),i!=null&&(s.caretBidiLevel=i),l}):r.pos==r.start()||r.pos==r.end()}let to=null,no=null,ro=!1;function io(e,t,n){return to==t&&no==n?ro:(to=t,no=n,ro=n==`up`||n==`down`?Qa(e,t,n):eo(e,t,n))}var ao=class{constructor(e,t,n,r){this.parent=e,this.children=t,this.dom=n,this.contentDOM=r,this.damage=0,n.pmViewDesc=this}matchesWidget(e){return!1}matchesMark(e){return!1}matchesNode(e,t,n){return!1}matchesHack(e){return!1}parseRule(e){return null}stopEvent(e){return!1}get size(){let e=0;for(let t=0;t<this.children.length;t++)e+=this.children[t].size;return e}get border(){return 0}destroy(){this.parent=void 0,this.dom.pmViewDesc==this&&(this.dom.pmViewDesc=void 0);for(let e=0;e<this.children.length;e++)this.children[e].destroy()}posBeforeChild(e){for(let t=0,n=this.posAtStart;;t++){let r=this.children[t];if(r==e)return n;n+=r.size}}get posBefore(){return this.parent.posBeforeChild(this)}get posAtStart(){return this.parent?this.parent.posBeforeChild(this)+this.border:0}get posAfter(){return this.posBefore+this.size}get posAtEnd(){return this.posAtStart+this.size-2*this.border}localPosFromDOM(e,t,n){if(this.contentDOM&&$i(this.contentDOM,e)){if(n<0){let n,r;if(e==this.contentDOM)n=e.childNodes[t-1];else{for(;e.parentNode!=this.contentDOM;)e=e.parentNode;n=e.previousSibling}for(;n&&!((r=n.pmViewDesc)&&r.parent==this);)n=n.previousSibling;return n?this.posBeforeChild(r)+r.size:this.posAtStart}{let n,r;if(e==this.contentDOM)n=e.childNodes[t];else{for(;e.parentNode!=this.contentDOM;)e=e.parentNode;n=e.nextSibling}for(;n&&!((r=n.pmViewDesc)&&r.parent==this);)n=n.nextSibling;return n?this.posBeforeChild(r):this.posAtEnd}}let r;if(e==this.dom&&this.contentDOM)r=t>Ui(this.contentDOM);else if(this.contentDOM&&this.contentDOM!=this.dom&&this.dom.contains(this.contentDOM)){let n=e.compareDocumentPosition(this.contentDOM);r=n&16?t>Array.from(e.childNodes).findIndex(e=>e.contains(this.contentDOM)):!(n&4)}else if(this.dom.firstChild){if(t==0)for(let t=e;;t=t.parentNode){if(t==this.dom){r=!1;break}if(t.previousSibling)break}if(r==null&&t==e.childNodes.length)for(let t=e;;t=t.parentNode){if(t==this.dom){r=!0;break}if(t.nextSibling)break}}return r??n>0?this.posAtEnd:this.posAtStart}nearestDesc(e,t=!1){for(let n=!0,r=e;r;r=r.parentNode){let i=this.getDesc(r),a;if(i&&(!t||i.node)){if(n&&(a=i.nodeDOM)&&!(Z(a)?$i(a,e):a==e))n=!1;else return i}}}getDesc(e){let t=e.pmViewDesc;for(let e=t;e;e=e.parent)if(e==this)return t}posFromDOM(e,t,n){for(let r=e;r;r=r.parentNode){let i=this.getDesc(r);if(i)return i.localPosFromDOM(e,t,n)}return-1}descAt(e){for(let t=0,n=0;t<this.children.length;t++){let r=this.children[t],i=n+r.size;if(n==e&&i!=n){for(;!r.border&&r.children.length;)for(let e=0;e<r.children.length;e++){let t=r.children[e];if(t.size){r=t;break}}return r}if(e<i)return r.descAt(e-n-r.border);n=i}}domFromPos(e,t){if(!this.contentDOM)return{node:this.dom,offset:0,atom:e+1};let n=0,r=0;for(let t=0;n<this.children.length;n++){let i=this.children[n],a=t+i.size;if(a>e){r=e-t;break}t=a}if(r)return this.children[n].domFromPos(r-this.children[n].border,t);for(;n>0;n--){let e=this.children[n-1];if(e.size||!(e instanceof po||e instanceof oo&&e.side>=0))break}if(t<=0){let e,r=!0;for(;e=n?this.children[n-1]:null,e&&e.dom.parentNode!=this.contentDOM;n--,r=!1);return e&&t&&r&&!e.border&&!e.domAtom?e.domFromPos(e.size,t):{node:this.contentDOM,offset:e?Ui(e.dom)+1:0}}{let e,r=!0;for(;e=n<this.children.length?this.children[n]:null,e&&e.dom.parentNode!=this.contentDOM;n++,r=!1);return e&&r&&!e.border&&!e.domAtom?e.domFromPos(0,t):{node:this.contentDOM,offset:e?Ui(e.dom):this.contentDOM.childNodes.length}}}parseRange(e,t,n=0){if(this.children.length==0)return{node:this.contentDOM,from:e,to:t,fromOffset:0,toOffset:this.contentDOM.childNodes.length};let r=-1,i=-1;for(let a=n,o=0;;o++){let n=this.children[o],s=a+n.size;if(r==-1&&e<=s){let i=a+n.border;if(e>=i&&t<=s-n.border&&n.node&&n.contentDOM&&this.contentDOM.contains(n.contentDOM))return n.parseRange(e,t,i);e=a;for(let t=o;t>0;t--){let n=this.children[t-1];if(n.size&&n.dom.parentNode==this.contentDOM&&!n.emptyChildAt(1)){r=Ui(n.dom)+1;break}e-=n.size}r==-1&&(r=0)}if(r>-1&&(s>t||o==this.children.length-1)){t=s;for(let e=o+1;e<this.children.length;e++){let n=this.children[e];if(n.size&&n.dom.parentNode==this.contentDOM&&!n.emptyChildAt(-1)){i=Ui(n.dom);break}t+=n.size}i==-1&&(i=this.contentDOM.childNodes.length);break}a=s}return{node:this.contentDOM,from:e,to:t,fromOffset:r,toOffset:i}}emptyChildAt(e){if(this.border||!this.contentDOM||!this.children.length)return!1;let t=this.children[e<0?0:this.children.length-1];return t.size==0||t.emptyChildAt(e)}domAfterPos(e){let{node:t,offset:n}=this.domFromPos(e,0);if(!Z(t)||n==t.childNodes.length)throw RangeError(`No node after pos `+e);return t.childNodes[n]}ignoreMutation(e){return!this.contentDOM&&e.type!=`selection`}get contentLost(){return this.contentDOM&&this.contentDOM!=this.dom&&!this.dom.contains(this.contentDOM)}markDamage(e){e&&(this.damage|=e,this.markParentDamage())}markParentDamage(){for(let e=this;;){let{parent:t}=e;if(!t||t.damage&1)break;t.damage|=1,e=t}}get domAtom(){return!1}get ignoreForCoords(){return!1}get ignoreForSelection(){return!1}isText(e){return!1}},oo=class extends ao{constructor(e,t,n,r){let i,a=t.type.toDOM;if(typeof a==`function`&&(a=a(n,()=>{if(!i)return r;if(i.parent)return i.parent.posBeforeChild(i)})),!t.type.spec.raw){let e=Z(a)?a:document.createElement(`span`);e!=a&&(e.appendChild(a),a=e),e.hasAttribute(`contenteditable`)||(e.contentEditable=`false`),e.classList.add(`ProseMirror-widget`)}super(e,[],a,null),this.widget=t,this.widget=t,i=this}matchesWidget(e){return!this.damage&&e.type.eq(this.widget.type)}parseRule(){return{ignore:!0}}stopEvent(e){let t=this.widget.spec.stopEvent;return t?t(e):!1}ignoreMutation(e){return e.type!=`selection`||this.widget.spec.ignoreSelection}destroy(){this.widget.type.destroy(this.dom),super.destroy()}get domAtom(){return!0}get ignoreForSelection(){return!!this.widget.type.spec.relaxedSide}get side(){return this.widget.type.side}},so=class extends ao{constructor(e,t,n,r){super(e,[],t,null),this.textDOM=n,this.text=r}get size(){return this.text.length}localPosFromDOM(e,t){return e==this.textDOM?this.posAtStart+t:this.posAtStart+(t?this.size:0)}domFromPos(e){return{node:this.textDOM,offset:e}}ignoreMutation(e){return e.type===`characterData`&&e.target.nodeValue==e.oldValue}},co=class e extends ao{constructor(e,t,n,r,i){super(e,[],n,r),this.mark=t,this.spec=i}static create(t,n,r,i){let a=i.nodeViews[n.type.name],o=a&&a(n,i,r);return o&&o.dom||(o=nr.renderSpec(document,n.type.spec.toDOM(n,r),null,n.attrs)),new e(t,n,o.dom,o.contentDOM||o.dom,o)}parseRule(){return this.damage&4||this.mark.type.spec.reparseInView?null:{mark:this.mark.type.name,attrs:this.mark.attrs,contentElement:this.contentDOM}}matchesMark(e){return!(this.damage&4)&&this.mark.eq(e)}markDamage(e){var t;this.damage|=e,(t=this.parent)==null||t.markDamage(2)}slice(t,n,r){let i=e.create(this.parent,this.mark,!0,r),a=this.children,o=this.size;n<o&&(a=Ao(a,n,o,r)),t>0&&(a=Ao(a,0,t,r));for(let e=0;e<a.length;e++)a[e].parent=i;return i.children=a,i}ignoreMutation(e){return this.spec.ignoreMutation?this.spec.ignoreMutation(e):super.ignoreMutation(e)}destroy(){this.spec.destroy&&this.spec.destroy(),super.destroy()}},lo=class e extends ao{constructor(e,t,n,r,i,a,o){super(e,[],i,a),this.node=t,this.outerDeco=n,this.innerDeco=r,this.nodeDOM=o}static create(t,n,r,i,a,o){let s=a.nodeViews[n.type.name],c,l=s&&s(n,a,()=>{if(!c)return o;if(c.parent)return c.parent.posBeforeChild(c)},r,i),u=l&&l.dom,d=l&&l.contentDOM;if(n.isText){if(!u)u=document.createTextNode(n.text);else if(!Qi(u))throw RangeError(`Text must be rendered as a DOM text node`)}else if(!u){let e=nr.renderSpec(document,n.type.spec.toDOM(n),null,n.attrs);({dom:u,contentDOM:d}=e)}!d&&!n.isText&&u.nodeName!=`BR`&&(u.hasAttribute(`contenteditable`)||(u.contentEditable=`false`),n.type.spec.draggable&&(u.draggable=!0));let f=u;return u=xo(u,r,n),l?c=new mo(t,n,r,i,u,d||null,f,l):n.isText?new fo(t,n,r,i,u,f):new e(t,n,r,i,u,d||null,f)}parseRule(e){if(this.node.type.spec.reparseInView)return null;let t={node:this.node.type.name,attrs:this.node.attrs};if(this.node.type.whitespace==`pre`&&(t.preserveWhitespace=`full`),!this.contentDOM)t.getContent=()=>this.node.content;else if(!this.contentLost)t.contentElement=this.contentDOM;else{for(let e=this.children.length-1;e>=0;e--){let n=this.children[e];if(this.dom.contains(n.dom.parentNode)){t.contentElement=n.dom.parentNode;break}}if(!t.contentElement){let n=e&&e.find(t=>Z(t)&&e.indexOf(t.parentNode)<0&&this.dom.contains(t));n?t.contentElement=n:t.getContent=()=>K.empty}}return t}matchesNode(e,t,n){return!this.damage&&e.eq(this.node)&&So(t,this.outerDeco)&&n.eq(this.innerDeco)}get size(){return this.node.nodeSize}get border(){return+!this.node.isLeaf}updateChildren(e,t){let n=this.node.inlineContent,r=t,i=e.composing?this.localCompositionInfo(e,t):null,a=i&&i.pos>-1?i:null,o=i&&i.pos<0,s=new wo(this,a&&a.node,e),c=this.node.inlineContent,l=c&&this.node.isBlock;Do(this.node,this.innerDeco,(t,i,a)=>{t.spec.marks?s.syncToMarks(t.spec.marks,n,e,i):t.type.side>=0&&!a&&s.syncToMarks(i==this.node.childCount?qt.none:this.node.child(i).marks,n,e,i),s.placeWidget(t,e,r)},(t,a,u,d)=>{s.syncToMarks(t.marks,n,e,d),l&&t.isAtom&&!t.isText&&s.addHackNode(`IMG`,s.top);let f;s.findNodeMatch(t,a,u,d)||o&&e.state.selection.from>r&&e.state.selection.to<r+t.nodeSize&&(f=s.findIndexWithChild(i.node))>-1&&s.updateNodeAt(t,a,u,f,e,r)||s.updateNextNode(t,a,u,e,d,r)||s.addNode(t,a,u,e,r),r+=t.nodeSize,c&&(l=t.isAtom&&!t.isText)}),s.syncToMarks([],n,e,0),this.node.isTextblock&&s.addTextblockHacks(),s.destroyRest(),(s.changed||this.damage&2)&&(a&&this.protectLocalComposition(e,a),ho(this.contentDOM,this.children,e),va&&Oo(this.dom))}localCompositionInfo(e,t){let{from:n,to:r}=e.state.selection;if(!(e.state.selection instanceof Y)||n<t||r>t+this.node.content.size)return null;let i=e.input.compositionNode;if(!i||!this.dom.contains(i.parentNode))return null;if(this.node.inlineContent){let e=i.nodeValue,a=ko(this.node.content,e,n-t,r-t);return a<0?null:{node:i,pos:a,text:e}}return{node:i,pos:-1,text:``}}protectLocalComposition(e,{node:t,pos:n,text:r}){if(this.getDesc(t))return;let i=t;for(;i.parentNode!=this.contentDOM;i=i.parentNode){for(;i.previousSibling;)i.parentNode.removeChild(i.previousSibling);for(;i.nextSibling;)i.parentNode.removeChild(i.nextSibling);i.pmViewDesc&&(i.pmViewDesc=void 0)}let a=new so(this,i,t,r);e.input.compositionNodes.push(a),this.children=Ao(this.children,n,n+r.length,e,a)}update(e,t,n,r,i){return this.damage&4||!e.sameMarkup(this.node)?!1:(this.updateInner(e,t,n,r,i),!0)}updateInner(e,t,n,r,i){this.updateOuterDeco(t),this.node=e,this.innerDeco=n,this.contentDOM&&this.updateChildren(r,i+1),this.damage=0}updateOuterDeco(e){if(So(e,this.outerDeco))return;let t=!Z(this.nodeDOM),n=this.dom;this.dom=yo(this.dom,this.nodeDOM,vo(this.outerDeco,this.node,t),vo(e,this.node,t)),this.dom!=n&&(n.pmViewDesc=void 0,this.dom.pmViewDesc=this),this.outerDeco=e}selectNode(){Z(this.nodeDOM)&&(this.nodeDOM.classList.add(`ProseMirror-selectednode`),(this.contentDOM||!this.node.type.spec.draggable)&&(this.nodeDOM.draggable=!0))}deselectNode(){Z(this.nodeDOM)&&(this.nodeDOM.classList.remove(`ProseMirror-selectednode`),(this.contentDOM||!this.node.type.spec.draggable)&&this.nodeDOM.removeAttribute(`draggable`))}get domAtom(){return this.node.isAtom}};function uo(e,t,n,r,i,a){a?yo(r,r,vo(a,e,!1),vo(t,e,!1)):xo(r,t,e);let o=new lo(void 0,e,t,n,r,r,r);return o.contentDOM&&o.updateChildren(i,0),o}var fo=class e extends lo{constructor(e,t,n,r,i,a){super(e,t,n,r,i,null,a)}parseRule(){let e=this.nodeDOM.parentNode;for(;e&&e!=this.dom&&!e.pmIsDeco;)e=e.parentNode;return{skip:e||!0}}update(e,t,n,r){return this.damage&4||this.damage&&!this.inParent()||!e.sameMarkup(this.node)?!1:(this.updateOuterDeco(t),(this.damage&8||e.text!=this.node.text)&&e.text!=this.nodeDOM.nodeValue&&(this.nodeDOM.nodeValue=e.text,r.trackWrites==this.nodeDOM&&(r.trackWrites=null)),this.node=e,this.damage=0,!0)}inParent(){let e=this.parent.contentDOM;for(let t=this.nodeDOM;t;t=t.parentNode)if(t==e)return!0;return!1}domFromPos(e){return{node:this.nodeDOM,offset:e}}localPosFromDOM(e,t,n){return e==this.nodeDOM?this.posAtStart+Math.min(t,this.node.text.length):super.localPosFromDOM(e,t,n)}ignoreMutation(e){return!1}slice(t,n,r){let i=this.node.cut(t,n),a=document.createTextNode(i.text);return new e(this.parent,i,this.outerDeco,this.innerDeco,a,a)}get domAtom(){return!1}isText(e){return this.node.text==e}},po=class extends ao{parseRule(){return{ignore:!0}}matchesHack(e){return!this.damage&&this.dom.nodeName==e}get domAtom(){return!0}get ignoreForCoords(){return this.dom.nodeName==`IMG`}},mo=class extends lo{constructor(e,t,n,r,i,a,o,s){super(e,t,n,r,i,a,o),this.spec=s}update(e,t,n,r,i){if(this.damage&4)return!1;if(this.spec.update&&(this.node.type==e.type||this.spec.multiType)){let a=this.spec.update(e,t,n);return a&&this.updateInner(e,t,n,r,i),a}return!this.contentDOM&&!e.isLeaf?!1:super.update(e,t,n,r,i)}selectNode(){this.spec.selectNode?this.spec.selectNode():super.selectNode()}deselectNode(){this.spec.deselectNode?this.spec.deselectNode():super.deselectNode()}destroy(){this.spec.destroy&&this.spec.destroy(),super.destroy()}stopEvent(e){return this.spec.stopEvent?this.spec.stopEvent(e):!1}ignoreMutation(e){return this.spec.ignoreMutation?this.spec.ignoreMutation(e):super.ignoreMutation(e)}};function ho(e,t,n){let r=e.firstChild,i=!1;for(let a=0;a<t.length;a++){let o=t[a],s=o.dom;if(s.parentNode==e){for(;s!=r;)r=Co(r),i=!0;r=r.nextSibling}else i=!0,e.insertBefore(s,r);if(o instanceof co){let t=r?r.previousSibling:e.lastChild;ho(o.contentDOM,o.children,n),r=t?t.nextSibling:e.firstChild}}for(;r;)r=Co(r),i=!0;i&&n.trackWrites==e&&(n.trackWrites=null)}let go=function(e){e&&(this.nodeName=e)};go.prototype=Object.create(null);let _o=[new go];function vo(e,t,n){if(e.length==0)return _o;let r=n?_o[0]:new go,i=[r];for(let a=0;a<e.length;a++){let o=e[a].type.attrs;if(o){o.nodeName&&i.push(r=new go(o.nodeName));for(let e in o){let a=o[e];a!=null&&(n&&i.length==1&&i.push(r=new go(t.isInline?`span`:`div`)),e==`class`?r.class=(r.class?r.class+` `:``)+a:e==`style`?r.style=(r.style?r.style+`;`:``)+a:e!=`nodeName`&&(r[e]=a))}}}return i}function yo(e,t,n,r){if(n==_o&&r==_o)return t;let i=t;for(let t=0;t<r.length;t++){let a=r[t],o=n[t];if(t){let t;o&&o.nodeName==a.nodeName&&i!=e&&(t=i.parentNode)&&t.nodeName.toLowerCase()==a.nodeName||(t=document.createElement(a.nodeName),t.pmIsDeco=!0,t.appendChild(i),o=_o[0]),i=t}bo(i,o||_o[0],a)}return i}function bo(e,t,n){for(let r in t)r!=`class`&&r!=`style`&&r!=`nodeName`&&!(r in n)&&e.removeAttribute(r);for(let r in n)r!=`class`&&r!=`style`&&r!=`nodeName`&&n[r]!=t[r]&&e.setAttribute(r,n[r]);if(t.class!=n.class){let r=t.class?t.class.split(` `).filter(Boolean):[],i=n.class?n.class.split(` `).filter(Boolean):[];for(let t=0;t<r.length;t++)i.indexOf(r[t])==-1&&e.classList.remove(r[t]);for(let t=0;t<i.length;t++)r.indexOf(i[t])==-1&&e.classList.add(i[t]);e.classList.length==0&&e.removeAttribute(`class`)}if(t.style!=n.style){if(t.style){let n=/\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g,r;for(;r=n.exec(t.style);)e.style.removeProperty(r[1])}n.style&&(e.style.cssText+=n.style)}}function xo(e,t,n){return yo(e,e,_o,vo(t,n,!Z(e)))}function So(e,t){if(e.length!=t.length)return!1;for(let n=0;n<e.length;n++)if(!e[n].type.eq(t[n].type))return!1;return!0}function Co(e){let t=e.nextSibling;return e.parentNode.removeChild(e),t}var wo=class{constructor(e,t,n){this.lock=t,this.view=n,this.index=0,this.stack=[],this.changed=!1,this.top=e,this.preMatch=To(e.node.content,e)}destroyBetween(e,t){if(e!=t){for(let n=e;n<t;n++)this.top.children[n].destroy();this.top.children.splice(e,t-e),this.changed=!0}}destroyRest(){this.destroyBetween(this.index,this.top.children.length)}syncToMarks(e,t,n,r){let i=0,a=this.stack.length>>1,o=Math.min(a,e.length);for(;i<o&&(i==a-1?this.top:this.stack[i+1<<1]).matchesMark(e[i])&&e[i].type.spec.spanning!==!1;)i++;for(;i<a;)this.destroyRest(),this.top.damage=0,this.index=this.stack.pop(),this.top=this.stack.pop(),a--;for(;a<e.length;){this.stack.push(this.top,this.index+1);let i=-1,o=this.top.children.length;r<this.preMatch.index&&(o=Math.min(this.index+3,o));for(let t=this.index;t<o;t++){let n=this.top.children[t];if(n.matchesMark(e[a])&&!this.isLocked(n.dom)){i=t;break}}if(i<0&&this.index<this.top.children.length){let t=this.top.children[this.index];t instanceof co&&!(t.damage&4)&&t.mark.type==e[a].type&&t.spec.update&&!this.isLocked(t.dom)&&t.spec.update(e[a])&&(t.mark=e[a],i=this.index,this.changed=!0)}if(i>-1)i>this.index&&(this.changed=!0,this.destroyBetween(this.index,i)),this.top=this.top.children[this.index];else{let r=co.create(this.top,e[a],t,n);this.top.children.splice(this.index,0,r),this.top=r,this.changed=!0}this.index=0,a++}}findNodeMatch(e,t,n,r){let i=-1,a;if(r>=this.preMatch.index&&(a=this.preMatch.matches[r-this.preMatch.index]).parent==this.top&&a.matchesNode(e,t,n))i=this.top.children.indexOf(a,this.index);else for(let r=this.index,a=Math.min(this.top.children.length,r+5);r<a;r++){let a=this.top.children[r];if(a.matchesNode(e,t,n)&&!this.preMatch.matched.has(a)){i=r;break}}return i<0?!1:(this.destroyBetween(this.index,i),this.index++,!0)}updateNodeAt(e,t,n,r,i,a){let o=this.top.children[r];return o.damage&4&&o.dom==o.contentDOM&&(o.damage=2),o.update(e,t,n,i,a)?(this.destroyBetween(this.index,r),this.index++,!0):!1}findIndexWithChild(e){for(;;){let t=e.parentNode;if(!t)return-1;if(t==this.top.contentDOM){let t=e.pmViewDesc;if(t){for(let e=this.index;e<this.top.children.length;e++)if(this.top.children[e]==t)return e}return-1}e=t}}updateNextNode(e,t,n,r,i,a){for(let o=this.index;o<this.top.children.length;o++){let s=this.top.children[o];if(s instanceof lo){let c=this.preMatch.matched.get(s);if(c!=null&&c!=i)return!1;let l=s.dom,u,d=this.isLocked(l)&&!(e.isText&&s.node&&s.node.isText&&s.nodeDOM.nodeValue==e.text&&!(s.damage&4)&&So(t,s.outerDeco));if(!d&&s.update(e,t,n,r,a))return this.destroyBetween(this.index,o),s.dom!=l&&(this.changed=!0),this.index++,!0;if(!d&&(u=this.recreateWrapper(s,e,t,n,r,a)))return this.destroyBetween(this.index,o),this.top.children[this.index]=u,u.contentDOM&&(u.damage|=2,u.updateChildren(r,a+1),u.damage=0),this.changed=!0,this.index++,!0;break}}return!1}recreateWrapper(e,t,n,r,i,a){if(e.damage&3||t.isAtom||!e.children.length||!e.node.content.eq(t.content)||!So(n,e.outerDeco)||!r.eq(e.innerDeco))return null;let o=lo.create(this.top,t,n,r,i,a);if(o.contentDOM){o.children=e.children,e.children=[];for(let e of o.children)e.parent=o}return e.destroy(),o}addNode(e,t,n,r,i){let a=lo.create(this.top,e,t,n,r,i);a.contentDOM&&a.updateChildren(r,i+1),this.top.children.splice(this.index++,0,a),this.changed=!0}placeWidget(e,t,n){let r=this.index<this.top.children.length?this.top.children[this.index]:null;if(r&&r.matchesWidget(e)&&(e==r.widget||!r.widget.type.toDOM.parentNode))this.index++;else{let r=new oo(this.top,e,t,n);this.top.children.splice(this.index++,0,r),this.changed=!0}}addTextblockHacks(){let e=this.top.children[this.index-1],t=this.top;for(;e instanceof co;)t=e,e=t.children[t.children.length-1];(!e||!(e instanceof fo)||/\n$/.test(e.node.text)||this.view.requiresGeckoHackNode&&/\s$/.test(e.node.text))&&((ga||ma)&&e&&e.dom.contentEditable==`false`&&this.addHackNode(`IMG`,t),this.addHackNode(`BR`,this.top))}addHackNode(e,t){if(t==this.top&&this.index<t.children.length&&t.children[this.index].matchesHack(e))this.index++;else{let n=document.createElement(e);e==`IMG`&&(n.className=`ProseMirror-separator`,n.alt=``),e==`BR`&&(n.className=`ProseMirror-trailingBreak`);let r=new po(this.top,[],n,null);t==this.top?t.children.splice(this.index++,0,r):t.children.push(r),this.changed=!0}}isLocked(e){return this.lock&&(e==this.lock||Z(e)&&e.contains(this.lock.parentNode))}};function To(e,t){let n=t,r=n.children.length,i=[],a=e.childCount,o=new Map,s=[];e:for(;a>0;){let c;for(;;)if(r){let e=n.children[r-1];if(e instanceof co)i.push(r-1),n=e,r=e.children.length;else{c=e,r--;break}}else if(n==t)break e;else r=i.pop(),n=n.parent;let l=c.node;if(l){if(l!=e.child(a-1))break;--a,o.set(c,a),s.push(c)}}return{index:a,matched:o,matches:s.reverse()}}function Eo(e,t){return e.type.side-t.type.side}function Do(e,t,n,r){let i=t.locals(e),a=0;if(i.length==0){for(let n=0;n<e.childCount;n++){let o=e.child(n);r(o,i,t.forChild(a,o),n),a+=o.nodeSize}return}let o=0,s=[],c=null;for(let l=0;;){let u,d;for(;o<i.length&&i[o].to==a;){let e=i[o++];e.widget&&(u?(d||=[u]).push(e):u=e)}if(u){if(d){d.sort(Eo);for(let e=0;e<d.length;e++)n(d[e],l,!!c)}else n(u,l,!!c)}let f,p;if(c)p=-1,f=c,c=null;else if(l<e.childCount)p=l,f=e.child(l++);else break;for(let e=0;e<s.length;e++)s[e].to<=a&&s.splice(e--,1);for(;o<i.length&&i[o].from<=a&&i[o].to>a;)s.push(i[o++]);let m=a+f.nodeSize;if(f.isText){let e=m;o<i.length&&i[o].from<e&&(e=i[o].from);for(let t=0;t<s.length;t++)s[t].to<e&&(e=s[t].to);e<m&&(c=f.cut(e-a),f=f.cut(0,e-a),m=e,p=-1)}else for(;o<i.length&&i[o].to<m;)o++;let h=f.isInline&&!f.isLeaf?s.filter(e=>!e.inline):s.slice();r(f,h,t.forChild(a,f),p),a=m}}function Oo(e){if(e.nodeName==`UL`||e.nodeName==`OL`){let t=e.style.cssText;e.style.cssText=t+`; list-style: square !important`,window.getComputedStyle(e).listStyle,e.style.cssText=t}}function ko(e,t,n,r){for(let i=0,a=0;i<e.childCount&&a<=r;){let o=e.child(i++),s=a;if(a+=o.nodeSize,!o.isText)continue;let c=o.text;for(;i<e.childCount;){let t=e.child(i++);if(a+=t.nodeSize,!t.isText)break;c+=t.text}if(a>=n){if(a>=r&&c.slice(r-t.length-s,r-s)==t)return r-t.length;let e=s<r?c.lastIndexOf(t,r-s-1):-1;if(e>=0&&e+t.length+s>=n)return s+e;if(n==r&&c.length>=r+t.length-s&&c.slice(r-s,r-s+t.length)==t)return r}}return-1}function Ao(e,t,n,r,i){let a=[];for(let o=0,s=0;o<e.length;o++){let c=e[o],l=s,u=s+=c.size;l>=n||u<=t?a.push(c):(l<t&&a.push(c.slice(0,t-l,r)),i&&=(a.push(i),void 0),u>n&&a.push(c.slice(n-l,c.size,r)))}return a}function jo(e,t){let{$anchor:n,$head:r}=e.selection,i=t>0?n.max(r):n.min(r),a=i.parent.inlineContent?i.depth?e.doc.resolve(t>0?i.after():i.before()):null:i;return a&&J.findFrom(a,t)}function Mo(e,t){return e.dispatch(e.state.tr.setSelection(t).scrollIntoView()),!0}function No(e,t,n){let r=e.state.selection;if(r instanceof Y){if(n.indexOf(`s`)>-1){let{$head:n}=r,i=n.textOffset?null:t<0?n.nodeBefore:n.nodeAfter;if(!i||i.isText||!i.isLeaf)return!1;let a=e.state.doc.resolve(n.pos+i.nodeSize*(t<0?-1:1));return Mo(e,new Y(r.$anchor,a))}if(!r.empty)return!1;if(e.endOfTextblock(t>0?`forward`:`backward`)){let n=jo(e.state,t);return n&&n instanceof X?Mo(e,n):!1}if(!ya||n.indexOf(`m`)<0){let n=r.$head,i=n.textOffset?null:t<0?n.nodeBefore:n.nodeAfter,a;if(!i||i.isText)return!1;let o=t<0?n.pos-i.nodeSize:n.pos;return i.isAtom||(a=e.docView.descAt(o))&&!a.contentDOM?X.isSelectable(i)?Mo(e,new X(t<0?e.state.doc.resolve(n.pos-i.nodeSize):n)):Mo(e,new Y(e.state.doc.resolve(t<0?o:o+i.nodeSize))):!1}}else if(r instanceof X&&r.node.isInline)return Mo(e,new Y(t>0?r.$to:r.$from));else{let n=jo(e.state,t);return n?Mo(e,n):!1}}function Po(e,t){let n=e.pmViewDesc;return n?n.size==0&&(t<0||e.nextSibling||e.nodeName!=`BR`):Z(e)&&e.contentEditable==`false`}function Fo(e,t){return t<0?Io(e):Lo(e)}function Io(e){let t=e.domSel.readRange(),n=t.focusNode,r=t.focusOffset;if(!n)return;let i,a,o=!1;for(fa&&Z(n)&&r<Zi(n)&&Po(n.childNodes[r],-1)&&(o=!0);;)if(r>0){if(!Z(n))break;let e=n.childNodes[r-1];if(Po(e,-1))i=n,a=--r;else if(Qi(e))n=e,r=n.nodeValue.length;else break}else if(Ro(n))break;else{let t=n.previousSibling;for(;t&&Po(t,-1);)i=n.parentNode,a=Ui(t),t=t.previousSibling;if(t)n=t,r=Zi(n);else{if(n=n.parentNode,n==e.dom)break;r=0}}o?zo(e,n,r):i&&zo(e,i,a)}function Lo(e){let t=e.domSel.readRange(),n=t.focusNode,r=t.focusOffset;if(!n)return;let i=Zi(n),a,o;for(;;)if(r<i){if(!Z(n))break;if(Po(n.childNodes[r],1))a=n,o=++r;else break}else if(Ro(n))break;else{let t=n.nextSibling;for(;t&&Po(t,1);)a=t.parentNode,o=Ui(t)+1,t=t.nextSibling;if(t)n=t,r=0,i=Zi(n);else{if(n=n.parentNode,n==e.dom)break;r=i=0}}a&&zo(e,a,o)}function Ro(e){for(let t=e;t;t=t.parentNode){let e=t.pmViewDesc;if(e)return e.node?e.node.isBlock:!1}return!1}function zo(e,t,n){if(!Qi(t)){let e,r;(r=ta(t,n))?(t=r,n=0):(e=ea(t,n))&&(t=e,n=e.nodeValue.length)}let r=e.domSelection(),i=e.domSel.readRange();if(!r)return;ia(i)?r.collapse(t,n):r.extend&&(r.collapse(i.anchorNode,i.anchorOffset),r.extend(t,n)),e.domSel.ignore();let{state:a}=e;setTimeout(()=>{e.state==a&&e.domSel.sync()},50)}function Bo(e,t){let n=e.state.doc.resolve(t);if(!(ma||ba)&&n.parent.inlineContent){let r=e.coordsAtPos(t);if(t>n.start()){let n=e.coordsAtPos(t-1),i=(n.top+n.bottom)/2;if(i>r.top&&i<r.bottom&&Math.abs(n.left-r.left)>1)return n.left<r.left?`ltr`:`rtl`}if(t<n.end()){let n=e.coordsAtPos(t+1),i=(n.top+n.bottom)/2;if(i>r.top&&i<r.bottom&&Math.abs(n.left-r.left)>1)return n.left>r.left?`ltr`:`rtl`}}let r=e.dom;for(let t=n.depth;t>0;t--)if(n.node(t).isBlock){r=e.nodeDOM(n.before(t))||r;break}return getComputedStyle(r).direction==`rtl`?`rtl`:`ltr`}function Vo(e,t,n){let r=e.state.selection;if(r instanceof Y&&!r.empty||n.indexOf(`s`)>-1||ya&&n.indexOf(`m`)>-1)return!1;let{$from:i,$to:a}=r;if(!i.parent.inlineContent||e.endOfTextblock(t<0?`up`:`down`)){let n=jo(e.state,t);if(n&&n instanceof X)return Mo(e,n)}if(!i.parent.inlineContent){let n=t<0?i:a,o=r instanceof Oi?J.near(n,t):J.findFrom(n,t);return o?Mo(e,o):!1}return!1}function Ho(e,t){if(!(e.state.selection instanceof Y))return!0;let{$head:n,$anchor:r,empty:i}=e.state.selection;if(!n.sameParent(r))return!0;if(!i)return!1;if(e.endOfTextblock(t>0?`forward`:`backward`))return!0;let a=!n.textOffset&&(t<0?n.nodeBefore:n.nodeAfter);if(a&&!a.isText){let r=e.state.tr;return t<0?r.delete(n.pos-a.nodeSize,n.pos):r.delete(n.pos,n.pos+a.nodeSize),e.dispatch(r),!0}return!1}function Uo(e,t,n){e.domObserver.stopped(()=>t.contentEditable=n)}function Wo(e){if(!ga||e.state.selection.$head.parentOffset>0)return!1;let{focusNode:t,focusOffset:n}=e.domSel.readRange();if(t&&Z(t)&&n==0&&t.firstChild&&Z(t.firstChild)&&t.firstChild.contentEditable==`false`){let n=t.firstChild;Uo(e,n,`true`),setTimeout(()=>Uo(e,n,`false`),20)}return!1}function Go(e){let t=``;return e.ctrlKey&&(t+=`c`),e.metaKey&&(t+=`m`),e.altKey&&(t+=`a`),e.shiftKey&&(t+=`s`),t}function Ko(e,t){let n=t.keyCode,r=Go(t);if(n==8||ya&&n==72&&r==`c`)return Ho(e,-1)||Fo(e,-1);if(n==46&&!t.shiftKey||ya&&n==68&&r==`c`)return Ho(e,1)||Fo(e,1);if(n==13||n==27)return!0;if(n==37||ya&&n==66&&r==`c`){let t=n==37?Bo(e,e.state.selection.from)==`ltr`?-1:1:-1;return No(e,t,r)||Fo(e,t)}if(n==39||ya&&n==70&&r==`c`){let t=n==39?Bo(e,e.state.selection.from)==`ltr`?1:-1:1;return No(e,t,r)||Fo(e,t)}return n==38||ya&&n==80&&r==`c`?Vo(e,-1,r)||Fo(e,-1):n==40||ya&&n==78&&r==`c`?Wo(e)||Vo(e,1,r)||Fo(e,1):!(r!=(ya?`m`:`c`)||n!=66&&n!=73&&n!=89&&n!=90)}function qo(e,t){e.someProp(`transformCopied`,n=>{t=n(t,e)});let n=[],{content:r,openStart:i,openEnd:a}=t;for(;i>1&&a>1&&r.childCount==1&&r.firstChild.childCount==1;){i--,a--;let e=r.firstChild;n.push(e.type.name,e.attrs==e.type.defaultAttrs?null:e.attrs),r=e.content}let o=e.someProp(`clipboardSerializer`)||nr.fromSchema(e.state.schema),s=rs(),c=s.createElement(`div`);c.appendChild(o.serializeFragment(r,{document:s}));let l=c.firstChild,u,d=0;for(;l&&Z(l)&&(u=ns[l.nodeName.toLowerCase()]);){for(let e=u.length-1;e>=0;e--){let t=s.createElement(u[e]);for(;c.firstChild;)t.appendChild(c.firstChild);c.appendChild(t),d++}l=c.firstChild}return l&&Z(l)&&l.setAttribute(`data-pm-slice`,`${i} ${a}${d?` -${d}`:``} ${JSON.stringify(n)}`),{dom:c,text:e.someProp(`clipboardTextSerializer`,n=>n(t,e))||t.content.textBetween(0,t.content.size,`

`),slice:t}}function Jo(e,t,n,r,i){let a=i.parent.type.spec.code,o,s;if(!n&&!t)return null;let c=!!t&&(r||a||!n);if(c){if(e.someProp(`transformPastedText`,n=>{t=n(t,a||r,e)}),a)return s=new q(K.from(e.state.schema.text(t.replace(/\r\n?/g,`
`))),0,0),e.someProp(`transformPasted`,t=>{s=t(s,e,!0)}),s;let n=e.someProp(`clipboardTextParser`,n=>n(t,i,r,e));if(n)s=n;else{let n=i.marks(),{schema:r}=e.state,a=nr.fromSchema(r);o=document.createElement(`div`),t.split(/(?:\r\n?|\n)+/).forEach(e=>{let t=o.appendChild(document.createElement(`p`));e&&t.appendChild(a.serializeNode(r.text(e,n)))})}}else e.someProp(`transformPastedHTML`,t=>{n=t(n,e)}),o=ss(n),Sa&&cs(o);let l=o&&o.querySelector(`[data-pm-slice]`),u=l&&/^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(l.getAttribute(`data-pm-slice`)||``);if(u&&u[3])for(let e=+u[3];e>0;e--){let e=o.firstChild;for(;e&&!Z(e);)e=e.nextSibling;if(!e)break;o=e}if(s||=(e.someProp(`clipboardParser`)||e.someProp(`domParser`)||Gn.fromSchema(e.state.schema)).parseSlice(o,{preserveWhitespace:!!(c||u),context:i,ruleFromNode(e){return e.nodeName==`BR`&&!e.nextSibling&&e.parentNode&&!Yo.test(e.parentNode.nodeName)?{ignore:!0}:null}}),u)s=ls(ts(s,+u[1],+u[2]),u[4]);else if(s=q.maxOpen(Xo(s.content,i),!0),s.openStart||s.openEnd){let e=0,t=0;for(let t=s.content.firstChild;e<s.openStart&&!t.type.spec.isolating;e++,t=t.firstChild);for(let e=s.content.lastChild;t<s.openEnd&&!e.type.spec.isolating;t++,e=e.lastChild);s=ts(s,e,t)}return e.someProp(`transformPasted`,t=>{s=t(s,e,r)}),s}let Yo=/^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;function Xo(e,t){if(e.childCount<2)return e;for(let n=t.depth;n>=0;n--){let r=t.node(n).contentMatchAt(t.index(n)),i,a=[];if(e.forEach(e=>{if(!a)return;let t=r.findWrapping(e.type),n;if(!t)return a=null;if(n=a.length&&i.length&&Qo(t,i,e,a[a.length-1],0))a[a.length-1]=n;else{a.length&&(a[a.length-1]=$o(a[a.length-1],i.length));let n=Zo(e,t);a.push(n),r=r.matchType(n.type),i=t}}),a)return K.from(a)}return e}function Zo(e,t,n=0){for(let r=t.length-1;r>=n;r--)e=t[r].create(null,K.from(e));return e}function Qo(e,t,n,r,i){if(i<e.length&&i<t.length&&e[i]==t[i]){let a=Qo(e,t,n,r.lastChild,i+1);if(a)return r.copy(r.content.replaceChild(r.childCount-1,a));if(r.contentMatchAt(r.childCount).matchType(i==e.length-1?n.type:e[i+1]))return r.copy(r.content.append(K.from(Zo(n,e,i+1))))}}function $o(e,t){if(t==0)return e;let n=e.content.replaceChild(e.childCount-1,$o(e.lastChild,t-1)),r=e.contentMatchAt(e.childCount).fillBefore(K.empty,!0);return e.copy(n.append(r))}function es(e,t,n,r,i,a){let o=t<0?e.firstChild:e.lastChild,s=o.content;return e.childCount>1&&(a=0),i<r-1&&(s=es(s,t,n,r,i+1,a)),i>=n&&(s=t<0?o.contentMatchAt(0).fillBefore(s,a<=i).append(s):s.append(o.contentMatchAt(o.childCount).fillBefore(K.empty,!0))),e.replaceChild(t<0?0:e.childCount-1,o.copy(s))}function ts(e,t,n){return t<e.openStart&&(e=new q(es(e.content,-1,t,e.openStart,0,e.openEnd),t,e.openEnd)),n<e.openEnd&&(e=new q(es(e.content,1,n,e.openEnd,0,0),e.openStart,n)),e}let ns={thead:[`table`],tbody:[`table`],tfoot:[`table`],caption:[`table`],colgroup:[`table`],col:[`table`,`colgroup`],tr:[`table`,`tbody`],td:[`table`,`tbody`,`tr`],th:[`table`,`tbody`,`tr`]};function rs(){return document.implementation.createHTMLDocument(`title`)}let is=null;function as(e){let t=window.trustedTypes;if(!t)return e;if(!is){if(is=t.defaultPolicy)try{return is.createHTML(e)}catch{}is=t.createPolicy(`ProseMirrorClipboard`,{createHTML:e=>e})}return is.createHTML(e)}function ss(e){let t=/^(\s*<meta [^>]*>)*/.exec(e);t&&(e=e.slice(t[0].length));let n=rs(),r=n.body,i=/<([a-z][^>\s]+)/i.exec(e),a=i&&i[1].toLowerCase(),o=a&&Object.prototype.hasOwnProperty.call(ns,a)&&ns[a];if(o&&(e=o.map(e=>`<`+e+`>`).join(``)+e+o.map(e=>`</`+e+`>`).reverse().join(``)),r.innerHTML=as(e),o)for(let e=0;e<o.length;e++)r=r.querySelector(o[e])||r;for(let e=0;e<n.styleSheets.length;e++){let t=n.styleSheets[e];for(let e=0;e<t.rules.length;e++){let n=t.rules[e];if(n instanceof CSSStyleRule){let e=r.querySelectorAll(n.selectorText);for(let t=0;t<e.length;t++)e[t].style.cssText+=n.style.cssText}}}return r}function cs(e){let t=e.querySelectorAll(ma?`span:not([class]):not([style])`:`span.Apple-converted-space`);for(let n=0;n<t.length;n++){let r=t[n];r.childNodes.length==1&&r.textContent==`\xA0`&&r.parentNode&&r.parentNode.replaceChild(e.ownerDocument.createTextNode(` `),r)}}function ls(e,t){if(!e.size)return e;let n=e.content.firstChild.type.schema,r;try{r=JSON.parse(t)}catch{return e}let{content:i,openStart:a,openEnd:o}=e;for(let e=r.length-2;e>=0;e-=2){let t=n.nodes[r[e]];if(!t||t.hasRequiredAttrs()||!t.createAndFill(null,i))break;try{i=K.from(t.create(r[e+1],i))}catch{break}a++,o++}return new q(i,a,o)}var us=class e{constructor(e,t,n,r){this.anchorNode=e,this.anchorOffset=t,this.focusNode=n,this.focusOffset=r}static from(t){return t instanceof e?t:new e(t.anchorNode,t.anchorOffset,t.focusNode,t.focusOffset)}eq(e){return e.anchorNode==this.anchorNode&&e.anchorOffset==this.anchorOffset&&e.focusNode==this.focusNode&&e.focusOffset==this.focusOffset}};us.null=new us(null,0,null,0);var ds=class{constructor(e){this.view=e,this.range=us.null,this.active=!1,this.synced=!1,this.suppress=!1,this.currentDocument=null,this.onSelectionChange=this.onSelectionChange.bind(this)}ensureListener(){let e=this.view.dom.ownerDocument;e!=this.currentDocument&&(this.currentDocument&&this.currentDocument.removeEventListener(`selectionchange`,this.onSelectionChange),this.currentDocument=e,e.addEventListener(`selectionchange`,this.onSelectionChange))}destroy(){this.currentDocument&&=(this.currentDocument.removeEventListener(`selectionchange`,this.onSelectionChange),null),this.active=!1,this.range=us.null}suppressChanges(){this.suppress=!0,setTimeout(()=>this.suppress=!1,50)}onSelectionChange(){if(this.suppress&&this.view.hasFocus())return this.sync();this.read()&&this.view.domObserver.flush(!1)}readRange(){let{view:e}=this,t=e.dom.isConnected!==!1&&e.domSelection();return t?ga&&e.root.nodeType===11&&sa(e.dom.ownerDocument)==e.dom?us.from(ps(e,t)||t):us.from(t):us.null}read(){this.ensureListener();let e=ks(this.view);return e?this.range.eq(e)&&this.active&&this.synced?!1:(this.active=!0,this.range=e,this.synced=!1,!0):(this.active=!1,this.range=us.null,!1)}sync(e=!1){let{view:t}=this;t.docView&&(this.ensureListener(),t.domObserver.stopped(()=>{Es(t,t.state.selection);let n=t.state.selection;if(t.input.mouseSelecting||gs(t)){let{desc:r,start:i}=vs(t.docView,n.from,n.to,0);t.cursorWrapper?Ts(t):r instanceof mo&&r.spec.setSelection?r.spec.setSelection(n.anchor-i,n.head-i,t.root):_s(t,e,r,i),this.synced=this.active=!0}n.visible==t.dom.classList.contains(`ProseMirror-hideselection`)&&(n.visible?t.dom.classList.remove(`ProseMirror-hideselection`):(t.dom.classList.add(`ProseMirror-hideselection`),ws(t))),this.range=this.readRange()}))}ignore(e=this.readRange()){this.range=us.from(e),this.synced=!0}deactivate(){this.range=us.null,this.active=this.synced=!1}};function fs(e,t){if(!t.getComposedRanges)return null;let n=t.getComposedRanges(_a<19?e.root:{shadowRoots:[e.root]});return n.length?n[0]:null}function ps(e,t){let n=fs(e,t);if(n)return ms(e,n);let r;function i(e){e.preventDefault(),e.stopImmediatePropagation(),r=e.getTargetRanges()[0]}return e.dom.addEventListener(`beforeinput`,i,!0),document.execCommand(`indent`),e.dom.removeEventListener(`beforeinput`,i,!0),r?ms(e,r):null}function ms(e,t){let n=t.startContainer,r=t.startOffset,i=t.endContainer,a=t.endOffset,o=e.domAtPos(e.state.selection.anchor);return Ji(o.node,o.offset,i,a)&&([n,r,i,a]=[i,a,n,r]),new us(n,r,i,a)}function hs(e,t,n=null){let r=e.state.doc;if(!t.focusNode)return null;let i=e.docView.nearestDesc(t.focusNode),a=i&&i.size==0,o=e.docView.posFromDOM(t.focusNode,t.focusOffset,1);if(o<0)return null;let s=r.resolve(o),c,l;if(ia(t)){for(c=o;i&&!i.node;)i=i.parent;if(i&&i.node.isAtom&&X.isSelectable(i.node)&&i.parent&&!(i.node.isInline&&na(t.focusNode,t.focusOffset,i.dom))){let e=i.posBefore;l=new X(o==e?s:r.resolve(e))}else if(fa&&n==`key`&&o>e.state.selection.to&&Z(t.focusNode)&&t.focusOffset==t.focusNode.childNodes.length&&i&&i.posAtStart>e.state.selection.to)for(let e=t.focusNode;;e=e.parentNode){if(getComputedStyle(e).overflow!=`visible`){l=J.findFrom(r.resolve(i.posAtStart),1);break}if(e==i.dom||e.nextSibling||!e.parentNode||!Z(e.parentNode))break}}else{if(t instanceof e.dom.ownerDocument.defaultView.Selection&&t.rangeCount>1){let n=o,i=o;for(let r=0;r<t.rangeCount;r++){let a=t.getRangeAt(r);n=Math.min(n,e.docView.posFromDOM(a.startContainer,a.startOffset,1)),i=Math.max(i,e.docView.posFromDOM(a.endContainer,a.endOffset,-1))}if(n<0)return null;[c,o]=i==e.state.selection.anchor?[i,n]:[n,i],s=r.resolve(o)}else c=e.docView.posFromDOM(t.anchorNode,t.anchorOffset,1);if(c<0)return null}let u=r.resolve(c);if(!l){let t=n==`pointer`||e.state.selection.head<s.pos&&!a?1:-1;l=Os(e,u,s,t)}return l}function gs(e){return e.editable?e.hasFocus():As(e,e.domSel.readRange())&&(!document.activeElement||document.activeElement.contains(e.dom))}function _s(e,t,n,r){let i=e.state.selection,{anchor:a,head:o}=i,s,c;bs&&!(i instanceof Y)&&(i.$from.parent.inlineContent||(s=xs(e,i.from)),!i.empty&&!i.$from.parent.inlineContent&&(c=xs(e,i.to)));let l=n.domFromPos(a-r,a>r?-1:1);ys(a,o,l,o==a?l:n.domFromPos(o-r,o>r?-1:1),e,t),bs&&(s&&Cs(s),c&&Cs(c))}function vs(e,t,n,r=0){for(let i=0,a=r;i<e.children.length;i++){let r=e.children[i],o=a+r.size;if(t>a&&n<o)return vs(r,t,n,a+r.border);a=o}return{desc:e,start:r}}function ys(e,t,n,r,i,a){let o=!1;if((fa||ga)&&e==t){let{node:e,offset:t}=n;if(Qi(e)){if(o=!!(t&&e.nodeValue[t-1]==`
`),o&&t==e.nodeValue.length)for(let t=e,i;t;t=t.parentNode){if(i=t.nextSibling){i.nodeName==`BR`&&(n=r={node:i.parentNode,offset:Ui(i)+1});break}let e=t.pmViewDesc;if(e&&e.node&&e.node.isBlock)break}}else{let n=e.childNodes[t-1];o=n&&(n.nodeName==`BR`||n.contentEditable==`false`)}}let s=i.domSel.readRange();if(fa&&s.focusNode&&s.focusNode!=r.node&&Z(s.focusNode)){let e=s.focusNode.childNodes[s.focusOffset];e&&e.contentEditable==`false`&&(a=!0)}if(!(a||o&&ga)&&Ji(n.node,n.offset,s.anchorNode,s.anchorOffset)&&Ji(r.node,r.offset,s.focusNode,s.focusOffset))return;let c=i.domSelection(),l=i.input.mouseSelecting;if(l&&l.affinity&&e==t&&l.pos==e){let{affinity:e}=l,{node:t,offset:n}=r,a,o=0;if(Qi(t)&&(e>0?n<Zi(t):n>0)?(a=t,o=n+e):(a=(e>0?ta:ea)(t,n),a&&(o=e>0?1:a.nodeValue.length-1)),a){c.collapse(a,o),c.modify(`move`,e>0?`backward`:`forward`,`lineboundary`);let{focusNode:r,focusOffset:s}=c;if(ga&&i.root.nodeType==11){let e=fs(i,c);e&&(r=e.startContainer,s=e.startOffset)}if(Ji(t,n,r,s))return}}aa(c,{focusNode:r.node,focusOffset:r.offset,anchorNode:n.node,anchorOffset:n.offset})}let bs=ga||ma&&ha<63;function xs(e,t){let{node:n,offset:r}=e.docView.domFromPos(t,0),i=r<n.childNodes.length?n.childNodes[r]:null,a=r?n.childNodes[r-1]:null;if(ga&&i&&i.contentEditable==`false`)return Ss(i);if((!i||i.contentEditable==`false`)&&(!a||a.contentEditable==`false`)){if(i)return Ss(i);if(a)return Ss(a)}}function Ss(e){return e.contentEditable=`true`,ga&&e.draggable&&(e.draggable=!1,e.wasDraggable=!0),e}function Cs(e){e.contentEditable=`false`,e.wasDraggable&&=(e.draggable=!0,null)}function ws(e){let t=e.dom.ownerDocument;t.removeEventListener(`selectionchange`,e.input.hideSelectionGuard);let n=e.domSel.readRange(),r=n.anchorNode,i=n.anchorOffset;t.addEventListener(`selectionchange`,e.input.hideSelectionGuard=()=>{(n.anchorNode!=r||n.anchorOffset!=i)&&(t.removeEventListener(`selectionchange`,e.input.hideSelectionGuard),setTimeout(()=>{(!gs(e)||e.state.selection.visible)&&e.dom.classList.remove(`ProseMirror-hideselection`)},20))})}function Ts(e){let t=e.domSelection();if(!t)return;let n=e.cursorWrapper.dom;n.nodeName==`IMG`?t.collapse(n.parentNode,Ui(n)+1):t.collapse(n,0)}function Es(e,t){if(t instanceof X){let n=e.docView.descAt(t.from);n!=e.lastSelectedViewDesc&&(Ds(e),n&&n.selectNode(),e.lastSelectedViewDesc=n)}else Ds(e)}function Ds(e){e.lastSelectedViewDesc&&=(e.lastSelectedViewDesc.parent&&e.lastSelectedViewDesc.deselectNode(),void 0)}function Os(e,t,n,r){let i=e.someProp(`createSelectionBetween`,r=>r(e,t,n))||Y.between(t,n,r);return e.someProp(`adjustSelectionFromDOM`,t=>{i=t(e,i)}),i}function ks(e){if(e.editable&&!e.hasFocus())return null;let t=e.domSel.readRange();return t&&As(e,t)?t:null}function As(e,t){if(!t.anchorNode)return!1;try{return $i(e.dom,t.anchorNode)&&(e.editable||$i(e.dom,t.focusNode))}catch{return!1}}let js={},Ms={},Ns={touchstart:!0,touchmove:!0,touchend:!0,touchcancel:!0};var Ps=class{constructor(){this.shiftKey=!1,this.mouseDown=null,this.lastKeyCode=null,this.lastKeyCodeTime=0,this.lastKeyDispatched=!1,this.lastSelectionOrigin=null,this.lastSelectionTime=0,this.lastIOSEnter=0,this.lastIOSEnterFallbackTimeout=-1,this.lastFocus=0,this.lastTouch=0,this.activeTouch=null,this.lastChromeDelete=0,this.composing=!1,this.compositionNode=null,this.composingTimeout=-1,this.compositionNodes=[],this.compositionEndedAt=0,this.compositionID=1,this.mouseSelecting=null,this.badSafariComposition=!1,this.compositionPendingChanges=0,this.domChangeCount=0,this.eventHandlers=Object.create(null),this.hideSelectionGuard=null}};function Fs(e){for(let t in js){let n=js[t];e.dom.addEventListener(t,e.input.eventHandlers[t]=t=>{if(!Bs(e,t))return;let{type:r}=t;ga&&(r==`keydown`||r==`keypress`)&&t.key==`Enter`&&e.input.compositionEndedAt>Date.now()-200||(e.input.composing&&(t.type==`keydown`||t.type==`beforeinput`)&&t.isComposing===!1&&lc(e,!0),zs(e,t)||!e.editable&&t.type in Ms||n(e,t))},Ns[t]?{passive:!0}:void 0)}ga&&e.dom.addEventListener(`input`,()=>null),Rs(e)}function Is(e,t){e.input.lastSelectionOrigin=t,e.input.lastSelectionTime=Date.now()}function Ls(e){e.input.mouseDown&&e.input.mouseDown.done(),e.domObserver.stop();for(let t in e.input.eventHandlers)e.dom.removeEventListener(t,e.input.eventHandlers[t]);clearTimeout(e.input.composingTimeout),clearTimeout(e.input.lastIOSEnterFallbackTimeout)}function Rs(e){e.someProp(`handleDOMEvents`,t=>{for(let n in t)e.input.eventHandlers[n]||e.dom.addEventListener(n,e.input.eventHandlers[n]=t=>zs(e,t))})}function zs(e,t){return e.someProp(`handleDOMEvents`,n=>{let r=n[t.type];return r?r(e,t)||t.defaultPrevented:!1})}function Bs(e,t){if(!t.bubbles)return!0;if(t.defaultPrevented)return!1;for(let n=t.target;n!=e.dom;n=n.parentNode)if(!n||n.nodeType==11||n.pmViewDesc&&n.pmViewDesc.stopEvent(t))return!1;return!0}function Vs(e,t){!zs(e,t)&&js[t.type]&&(e.editable||!(t.type in Ms))&&js[t.type](e,t)}function Hs(e,t){let{input:n}=e;return n.lastKeyDispatched||e.composing?!1:(n.lastKeyDispatched=!0,typeof t==`string`&&(t=oa(t==`Backspace`?8:13,t)),e.someProp(`handleKeyDown`,n=>n(e,t)))}Ms.keydown=(e,t)=>{let n=t;if(e.input.shiftKey=n.keyCode==16||n.shiftKey,e.input.lastKeyCode=n.keyCode,e.input.lastKeyCodeTime=Date.now(),e.input.lastKeyDispatched=!1,!(xa&&ma&&n.keyCode==13)){if(va&&n.keyCode==13&&!n.ctrlKey&&!n.altKey&&!n.metaKey){let t=Date.now();e.input.lastIOSEnter=t,e.input.lastIOSEnterFallbackTimeout=setTimeout(()=>{e.input.lastIOSEnter==t&&(Hs(e,`Enter`),e.input.lastIOSEnter=0)},200)}else n.keyCode!=229&&e.domObserver.forceFlush(!0),Hs(e,n)||Ko(e,n)?n.preventDefault():Is(e,`key`)}},Ms.keyup=(e,t)=>{t.keyCode==16&&(e.input.shiftKey=!1)},Ms.keypress=(e,t)=>{let n=t;if(!n.charCode||n.ctrlKey&&!n.altKey||ya&&n.metaKey)return;if(e.someProp(`handleKeyPress`,t=>t(e,n))){n.preventDefault();return}let r=e.state.selection;if(!(r instanceof Y)||!r.$from.sameParent(r.$to)){let t=String.fromCharCode(n.charCode),i=()=>e.state.tr.insertText(t).scrollIntoView();!/[\r\n]/.test(t)&&!e.someProp(`handleTextInput`,n=>n(e,r.$from.pos,r.$to.pos,t,i))&&e.dispatch(i()),n.preventDefault()}};function Us(e){return{left:e.clientX,top:e.clientY}}function Ws(e){if(e.touches.length!=1)return null;let t=e.touches[0];return{left:t.clientX,top:t.clientY}}function Gs(e,t,n,r,i){if(r==-1)return!1;let a=e.state.doc.resolve(r);for(let r=a.depth+1;r>0;r--)if(e.someProp(t,t=>r>a.depth?t(e,n,a.nodeAfter,a.before(r),i,!0):t(e,n,a.node(r),a.before(r),i,!1)))return!0;return!1}function Ks(e,t,n){if(e.focused||e.focus(),e.state.selection.eq(t))return;let r=e.state.tr.setSelection(t);r.setMeta(`pointer`,!0),e.dispatch(r)}function qs(e,t){if(t==-1)return!1;let n=e.state.doc.resolve(t),r=n.nodeAfter;return r&&r.isAtom&&X.isSelectable(r)?(Ks(e,new X(n)),!0):!1}function Js(e,t){if(t==-1)return!1;let n=e.state.selection,r,i;n instanceof X&&(r=n.node);let a=e.state.doc.resolve(t);for(let e=a.depth+1;e>0;e--){let t=e>a.depth?a.nodeAfter:a.node(e);if(X.isSelectable(t)){i=r&&n.$from.depth>0&&e>=n.$from.depth&&a.before(n.$from.depth+1)==n.$from.pos?a.before(n.$from.depth):a.before(e);break}}return i!=null&&(Ks(e,X.create(e.state.doc,i)),!0)}function Ys(e,t,n,r,i){return Gs(e,`handleClickOn`,t,n,r)||e.someProp(`handleClick`,n=>n(e,t,r))||(i?Js(e,n):qs(e,n))}function Xs(e,t,n,r){return Gs(e,`handleDoubleClickOn`,t,n,r)||e.someProp(`handleDoubleClick`,n=>n(e,t,r))}function Zs(e,t,n,r){return Gs(e,`handleTripleClickOn`,t,n,r)||e.someProp(`handleTripleClick`,n=>n(e,t,r))}function Qs(e,t,n){if(t==-1)return e.inlineContent?Y.create(e,0,e.content.size):null;let r=e.resolve(t);for(let t=r.depth+1;t>0;t--){let i=t>r.depth?r.nodeAfter:r.node(t),a=r.before(t);if(i.inlineContent)return Y.create(e,a+1,a+1+i.content.size);if(n&&X.isSelectable(i))return X.create(e,a)}return null}let $s=/[\w_\u00a1-\uffff]+/g;try{$s=RegExp(`[\\p{L}\\p{N}_]+`,`gu`)}catch{}function ec(e,t){let n=e.resolve(t),r=n.node();if(!r.inlineContent)return null;let i=``,a=t,o=t;for(let e=n.indexAfter(),o=!1;e>0;e--){let s=r.child(e-1);if(!s.text)break;let c=a==t?t-n.posAtIndex(e-1):s.text.length,l=c;for(;l>0;l--)if(/\S/.test(s.text[l-1]))o=!0;else if(o)break;if(i=s.text.slice(l,c)+i,a-=c-l,l||a<t-50)break}for(let e=n.index(),a=!1;e<r.childCount;e++){let s=r.child(e);if(!s.text)break;let c=o==t?t-n.posAtIndex(e):0,l=c;for(;l<s.text.length;l++)if(/\S/.test(s.text[l]))a=!0;else if(a)break;if(i+=s.text.slice(c,l),o+=l-c,l<s.text.length||o>t+50)break}let s=a,c=o;if(Intl.Segmenter){for(let n of new Intl.Segmenter(void 0,{granularity:`word`}).segment(i))if(n.isWordLike){let r=n.index+a,i=r+n.segment.length;if(i<t)s=i;else if(r>t){c=r;break}else return Y.create(e,r,i)}}else{$s.lastIndex=0;for(let n;n=$s.exec(i);){let r=n.index+a,i=r+n[0].length;if(i<t)s=i;else if(r>t){c=r;break}else return Y.create(e,r,i)}}let l=i.slice(s-a,t-a),u=i.slice(t-a,c-a),d=/\S*$/.exec(l)[0].length,f=/^\S*/.exec(u)[0].length;if(d||f)return Y.create(e,t-d,t+f);let p=/\s*$/.exec(l)[0].length,m=/^\s*/.exec(u)[0].length;return Y.create(e,t-p,t+m)}let tc=ya?`metaKey`:`ctrlKey`;function nc(e){return(typeof e.detail==`number`?e.detail:1)>=3?`tripleClick`:e.detail==2?`doubleClick`:`singleClick`}js.mousedown=(e,t)=>{let n=t,r=Date.now(),i=Us(n);if(e.input.shiftKey=n.shiftKey,pc(e),e.input.lastTouch>r-300){let t=e.input.activeTouch;if(e.input.activeTouch=null,t&&t.start>r-400&&Math.max(Math.abs(t.left-i.left),Math.abs(t.top-i.top))<10){let t=e.posAtCoords(i);t!=null&&Ys(e,t.pos,t.inside,n,!1)&&n.preventDefault()}return}e.input.mouseDown&&e.input.mouseDown.done();let a=nc(n),o=e.posAtCoords(i);if(o){if(n.button==0&&e.editable){if(!e.hasFocus()){Pa(e.dom);let t=e.root.activeElement;t&&!t.contains(e.dom)&&t.blur()}(e.input.mouseDown=new rc(e,o,n,a)).mightDrag||n.preventDefault()}else Is(e,`pointer`)}},js.click=(e,t)=>{if(!e.editable){let n=t,r=nc(n),i=e.posAtCoords(Us(n));i&&(r==`singleClick`?Ys:r==`doubleClick`?Xs:Zs)(e,i.pos,i.inside,n,!1)&&n.preventDefault()}};var rc=class{constructor(e,t,n,r){this.view=e,this.startPos=t,this.event=n,this.type=r,this.didMove=!1,this.lastPos=-1,this.anchorRange=null,this.startDoc=e.state.doc,this.selectNode=!!n[tc],this.extend=n.shiftKey,this.anchorDoc=this.startDoc;let i=ic(e);if(this.extend){let t=e.state.selection;this.anchorRange=t instanceof X?{from:t.from,to:t.to}:{from:t.anchor,to:t.anchor};let n=t instanceof X?e.nodeDOM(t.from).getBoundingClientRect():e.coordsAtPos(t.anchor);this.anchorOffset={x:(n.left+n.right)/2-i.x,y:(n.top+n.bottom)/2-i.y}}else this.anchorOffset={x:n.clientX-i.x,y:n.clientY-i.y};if(r==`singleClick`){let{selection:r}=e.state,i,a,o=!1;if(r instanceof X&&r.from<=t.pos&&r.to>=t.pos)a=r.from,i=r.node,o=!0;else if(t.inside>-1)i=e.state.doc.nodeAt(t.inside),a=t.inside;else{let n=e.state.doc.resolve(t.pos);i=n.parent,a=n.depth?n.before():-1}if(o||a>-1&&i.type.spec.draggable&&i.type.spec.selectable!==!1){let t=e.docView.descAt(a)?.nodeDOM;this.mightDrag={node:i,elt:t,pos:a,addAttr:!1},t&&!t.draggable&&(this.mightDrag.addAttr=!0,e.domObserver.stopped(()=>t.draggable=!0))}else this.mightDrag=oc(e,n)}else this.mightDrag=!1;e.root.addEventListener(`mouseup`,this.up=this.up.bind(this)),e.root.addEventListener(`mousemove`,this.move=this.move.bind(this)),this.mightDrag||this.select(this.startPos)}done(){this.view.root.removeEventListener(`mouseup`,this.up),this.view.root.removeEventListener(`mousemove`,this.move),this.view.input.mouseDown==this&&(this.view.input.mouseDown=null),typeof this.mightDrag==`object`&&this.mightDrag.addAttr&&this.view.domObserver.stopped(()=>this.mightDrag.elt.removeAttribute(`draggable`))}maybeRunHandler(e,t){return!!(this.type==`singleClick`?Ys:this.type==`doubleClick`?Xs:Zs)(this.view,e.pos,e.inside,t,this.selectNode)}up(e){if(this.done(),!this.view.dom.contains(e.target))return;let t=this.startPos;if(this.view.state.doc!=this.startDoc&&(t=this.view.posAtCoords(Us(e))),!t)return;let n=!1;this.didMove||(n=this.maybeRunHandler(t,e)),!n&&this.lastPos<0&&this.select(t),e.preventDefault()}move(e){if(e.buttons==0)this.done();else{if(!this.didMove&&(Math.abs(this.event.x-e.clientX)>8||Math.abs(this.event.y-e.clientY)>8)&&(this.didMove=!0,this.mightDrag=!1),!this.mightDrag){let t=this.view.posAtCoords(Us(e));t&&this.select(t)}e.preventDefault()}}select(e){if(e.pos==this.lastPos)return;let t=this.lastPos<0;t||(this.didMove=!0),this.lastPos=e.pos;let{view:n}=this,{doc:r}=n.state,i=this.type==`singleClick`?ac(n,r,e):this.type==`doubleClick`?ec(r,e.pos):Qs(r,e.inside,t);i&&(t&&!this.extend?this.anchorRange=i:(!t||this.extend)&&(r.eq(this.anchorDoc)||this.restoreAnchor(),this.anchorRange&&this.anchorRange.from<i.from?i=Os(n,r.resolve(this.anchorRange.from),r.resolve(i.to)):this.anchorRange&&this.anchorRange.to>i.to&&(i=Os(n,r.resolve(this.anchorRange.to),r.resolve(i.from)))),(t||!i.eq(n.state.selection))&&(n.input.mouseSelecting=e,n.dispatch(n.state.tr.setSelection(i).setMeta(`pointer`,!0).scrollIntoView()),n.input.mouseSelecting=null))}restoreAnchor(){let e=this.anchorRange;if(!e)return;let t=this.anchorDoc,n=this.view.state.doc,r=t.content.findDiffStart(n.content),i;if(!(r!=null&&r>=e.to)){if((i=t.content.findDiffEnd(n.content))&&i.a<=e.from){let r=n.content.size-t.content.size;this.anchorRange={from:e.from+r,to:e.to+r}}else{let e=ic(this.view),t=this.view.posAtCoords({left:this.anchorOffset.x+e.x,top:this.anchorOffset.y+e.y});this.anchorRange=t?this.type==`singleClick`?ac(this.view,n,t):this.type==`doubleClick`?ec(n,t.pos):Qs(n,t.inside,!1):null}}this.anchorDoc=n}};function ic(e){let t=e.dom.getBoundingClientRect();return{x:t.left-e.dom.scrollLeft,y:t.top-e.dom.scrollTop}}function ac(e,t,n){if(n.inside>-1){let e=t.nodeAt(n.inside);if(e.isAtom&&X.isSelectable(e))return X.create(t,n.inside)}let r=t.resolve(n.pos);return Os(e,r,r,n.affinity)}function oc(e,t){let{selection:n}=e.state;if(n.empty)return!1;let r=e.domSelection();if(!r||r.rangeCount==0)return!0;let i=r.getRangeAt(0).getClientRects();for(let e=0;e<i.length;e++){let n=i[e];if(n.left<=t.clientX&&n.right>=t.clientX&&n.top<=t.clientY&&n.bottom>=t.clientY)return!0}return!1}js.touchstart=(e,t)=>{e.input.lastTouch=Date.now(),pc(e),Is(e,`pointer`);let n=Ws(t);n&&(e.input.activeTouch=Object.assign({start:Date.now()},n))},js.touchmove=e=>{e.input.lastTouch=Date.now(),Is(e,`pointer`)},js.touchend=e=>{e.input.lastTouch=Date.now()},js.touchcancel=e=>{e.input.lastTouch=Date.now(),e.input.activeTouch=null},js.contextmenu=e=>pc(e);let sc=xa?5e3:-1;Ms.compositionstart=Ms.compositionupdate=e=>{if(!e.composing){e.domObserver.flush();let{state:t}=e,n=t.selection.$to;if(t.selection instanceof Y&&t.selection.empty&&(t.storedMarks||!n.textOffset&&n.parentOffset&&n.nodeBefore.marks.some(e=>e.type.spec.inclusive===!1)||ma&&ba&&cc(e)))e.markCursor=e.state.storedMarks||n.marks(),pc(e,!0),e.markCursor=null;else if(pc(e,!t.selection.empty),fa&&e.domSel.active&&t.selection.empty&&n.parentOffset&&!n.textOffset&&n.nodeBefore.marks.length)for(let{focusNode:t,focusOffset:n}=e.domSel.range;t&&Z(t)&&n!=0;){let r=n<0?t.lastChild:t.childNodes[n-1];if(!r)break;if(Qi(r)){let t=e.domSelection();t&&t.collapse(r,r.nodeValue.length);break}t=r,n=-1}e.input.composing=!0}uc(e,sc)};function cc(e){let{focusNode:t,focusOffset:n}=e.domSel.range;if(!t||!Z(t)||n>=t.childNodes.length)return!1;let r=t.childNodes[n];return Z(r)&&r.contentEditable==`false`}Ms.compositionend=(e,t)=>{e.composing&&lc(e)};function lc(e,t=!1){e.input.composing=!1,e.input.compositionEndedAt=Date.now(),e.input.compositionPendingChanges=e.domObserver.pendingRecords().length?e.input.compositionID:0,e.input.compositionNode=null,e.input.badSafariComposition?e.domObserver.forceFlush():e.input.compositionPendingChanges&&Promise.resolve().then(()=>e.domObserver.flush()),e.input.compositionID++,t?pc(e):uc(e,20)}function uc(e,t){clearTimeout(e.input.composingTimeout),t>-1&&(e.input.composingTimeout=setTimeout(()=>pc(e),t))}function dc(e){e.composing&&(e.input.composing=!1,e.input.compositionEndedAt=Date.now());for(let t;t=e.input.compositionNodes.pop();)t.markParentDamage()}function fc(e){let t=e.domSel.range;if(!e.domSel.active||!t.focusNode)return null;let n=ea(t.focusNode,t.focusOffset),r=ta(t.focusNode,t.focusOffset);if(n&&r&&n!=r){let t=r.pmViewDesc,i=e.domObserver.lastChangedTextNode;if(n==i||r==i)return i;if(!t||!t.isText(r.nodeValue))return r;if(e.input.compositionNode==r){let e=n.pmViewDesc;if(e&&e.isText(n.nodeValue))return r}}return n||r}function pc(e,t=!1){if(!(xa&&e.domObserver.flushingSoon>=0)&&(e.domObserver.forceFlush(),dc(e),t||e.docView&&e.docView.damage)){let n=hs(e,e.domSel.readRange()),r=e.state.selection;n&&!n.eq(r)?e.dispatch(e.state.tr.setSelection(n)):(e.markCursor||t)&&!r.$from.node(r.$from.sharedDepth(r.to)).inlineContent?e.dispatch(e.state.tr.deleteSelection()):e.updateState(e.state)}}function mc(e,t){if(!e.dom.parentNode)return;let n=e.dom.parentNode.appendChild(document.createElement(`div`));n.appendChild(t),n.style.cssText=`position: fixed; left: -10000px; top: 10px`;let r=getSelection(),i=document.createRange();i.selectNodeContents(t),e.dom.blur(),r.removeAllRanges(),r.addRange(i),setTimeout(()=>{n.parentNode&&n.parentNode.removeChild(n),e.focus()},50)}let hc=va&&Ca<604;js.copy=Ms.cut=(e,t)=>{let n=t,r=e.state.selection,i=n.type==`cut`;if(r.empty)return;let a=hc?null:n.clipboardData,{dom:o,text:s}=qo(e,r.content());a?(n.preventDefault(),a.clearData(),a.setData(`text/html`,o.innerHTML),a.setData(`text/plain`,s)):mc(e,o),i&&e.dispatch(e.state.tr.deleteSelection().scrollIntoView().setMeta(`uiEvent`,`cut`))};function gc(e){return e.openStart==0&&e.openEnd==0&&e.content.childCount==1?e.content.firstChild:null}function _c(e,t){if(!e.dom.parentNode)return;let n=e.input.shiftKey||e.state.selection.$from.parent.type.spec.code,r=e.dom.parentNode.appendChild(document.createElement(n?`textarea`:`div`));n||(r.contentEditable=`true`),r.style.cssText=`position: fixed; left: -10000px; top: 10px`,r.focus();let i=e.input.shiftKey&&e.input.lastKeyCode!=45;setTimeout(()=>{e.focus(),r.parentNode&&r.parentNode.removeChild(r),n?vc(e,r.value,null,i,t):vc(e,r.textContent,r.innerHTML,i,t)},50)}function vc(e,t,n,r,i){let a=Jo(e,t,n,r,e.state.selection.$from);if(e.someProp(`handlePaste`,t=>t(e,i,a||q.empty,r)))return!0;if(!a)return!1;let o=gc(a),s=o?e.state.tr.replaceSelectionWith(o,r):e.state.tr.replaceSelection(a);return e.dispatch(s.scrollIntoView().setMeta(`paste`,!0).setMeta(`uiEvent`,`paste`)),!0}function yc(e){let t=e.getData(`text/plain`)||e.getData(`Text`);if(t)return t;let n=e.getData(`text/uri-list`);return n?n.replace(/\r?\n/g,` `):``}Ms.paste=(e,t)=>{let n=t;if(e.composing&&!xa)return;let r=hc?null:n.clipboardData,i=e.input.shiftKey&&e.input.lastKeyCode!=45;r&&vc(e,yc(r),r.getData(`text/html`),i,n)?n.preventDefault():_c(e,n)};var bc=class{constructor(e,t,n){this.slice=e,this.move=t,this.node=n}};let xc=ya?`altKey`:`ctrlKey`;function Sc(e,t){let n;return e.someProp(`dragCopies`,e=>{n||=e(t)}),n==null?!t[xc]:!n}js.dragstart=(e,t)=>{let n=t,r=e.input.mouseDown;if(r&&r.done(),!n.dataTransfer)return;let i=e.state.selection,a=i.empty?null:e.posAtCoords(Us(n)),o;if(!(a&&a.pos>=i.from&&a.pos<=(i instanceof X?i.to-1:i.to))){if(r&&typeof r.mightDrag==`object`)o=X.create(e.state.doc,r.mightDrag.pos);else if(n.target&&Z(n.target)){let t=e.docView.nearestDesc(n.target,!0);t&&t.node.type.spec.draggable&&t!=e.docView&&(o=X.create(e.state.doc,t.posBefore))}}let{dom:s,text:c,slice:l}=qo(e,(o||e.state.selection).content());(!n.dataTransfer.files.length||!ma||ha>120)&&n.dataTransfer.clearData(),n.dataTransfer.setData(hc?`Text`:`text/html`,s.innerHTML),n.dataTransfer.effectAllowed=`copyMove`,hc||n.dataTransfer.setData(`text/plain`,c),e.dragging=new bc(l,Sc(e,n),o)},js.dragend=e=>{let t=e.dragging;window.setTimeout(()=>{e.dragging==t&&(e.dragging=null)},50)},Ms.dragover=Ms.dragenter=(e,t)=>t.preventDefault(),Ms.drop=(e,t)=>{try{Cc(e,t,e.dragging)}finally{e.dragging=null}};function Cc(e,t,n){if(!t.dataTransfer)return;let r=e.posAtCoords(Us(t));if(!r)return;let i=e.state.doc.resolve(r.pos),a=n&&n.slice;a?e.someProp(`transformPasted`,t=>{a=t(a,e,!1)}):a=Jo(e,yc(t.dataTransfer),hc?null:t.dataTransfer.getData(`text/html`),!1,i);let o=!!(n&&Sc(e,t));if(e.someProp(`handleDrop`,n=>n(e,t,a||q.empty,o))){t.preventDefault();return}if(!a)return;t.preventDefault();let s=a?ti(e.state.doc,i.pos,a):i.pos;s??=i.pos;let c=e.state.tr;if(o){let{node:e}=n;e?e.replace(c):c.deleteSelection()}let l=c.mapping.map(s),u=a.openStart==0&&a.openEnd==0&&a.content.childCount==1,d=c.doc;if(u?c.replaceRangeWith(l,l,a.content.firstChild):c.replaceRange(l,l,a),c.doc.eq(d))return;let f=c.doc.resolve(l);if(u&&X.isSelectable(a.content.firstChild)&&f.nodeAfter&&f.nodeAfter.sameMarkup(a.content.firstChild))c.setSelection(new X(f));else{let t=c.mapping.map(s);c.mapping.maps[c.mapping.maps.length-1].forEach((e,n,r,i)=>t=i),c.setSelection(Os(e,f,c.doc.resolve(t)))}e.focus(),e.dispatch(c.setMeta(`uiEvent`,`drop`))}js.focus=e=>{if(e.input.lastFocus=Date.now(),!e.focused&&(e.domObserver.stopped(()=>e.dom.classList.add(`ProseMirror-focused`)),e.focused=!0,e.domSel.read(),!e.domSel.synced)){let t=e.domSel.range;setTimeout(()=>{let n=e.domSel.readRange();n&&t.eq(n)&&e.domSel.sync()},20)}},js.blur=(e,t)=>{let n=t;e.focused&&=(e.domObserver.stopped(()=>e.dom.classList.remove(`ProseMirror-focused`)),n.relatedTarget&&e.dom.contains(n.relatedTarget)&&e.domSel.deactivate(),!1)},js.beforeinput=(e,t)=>{if(xa&&t.inputType==`deleteContentBackward`){e.domObserver.flushSoon();let{domChangeCount:t}=e.input;setTimeout(()=>{if(e.input.domChangeCount!=t||e.domObserver.pendingRecords().length||(e.dom.blur(),e.focus(),Hs(e,`Backspace`)))return;let{$cursor:n}=e.state.selection;n&&n.pos>0&&e.dispatch(e.state.tr.delete(n.pos-1,n.pos).scrollIntoView())},50)}};for(let e in Ms)js[e]=Ms[e];function wc(e,t){if(e==t)return!0;for(let n in e)if(e[n]!==t[n])return!1;for(let n in t)if(!(n in e))return!1;return!0}var Tc=class{constructor(e){this.frag=e,this.index=0,this.off=0}nodeAt(e){for(;this.off<=e&&this.index<this.frag.childCount;){let t=this.frag.child(this.index);if(this.off==e)return t;this.off+=t.nodeSize,this.index++}return null}},Ec=class e{constructor(e,t){this.toDOM=e,this.spec=t||jc,this.side=this.spec.side||0}map(e,t,n,r){let{pos:i,deleted:a}=e.mapResult(t.from+r,this.side<0?-1:1);return a?null:new kc(i-n,i-n,this)}valid(){return!0}eq(t){return this==t||t instanceof e&&(this.spec.key&&this.spec.key==t.spec.key||this.toDOM==t.toDOM&&wc(this.spec,t.spec))}destroy(e){this.spec.destroy&&this.spec.destroy(e)}},Dc=class e{constructor(e,t){this.attrs=e,this.spec=t||jc}map(e,t,n,r){let i=e.map(t.from+r,this.spec.inclusiveStart?-1:1)-n,a=e.map(t.to+r,this.spec.inclusiveEnd?1:-1)-n;return i>=a?null:new kc(i,a,this)}valid(e,t){return t.from<t.to}eq(t){return this==t||t instanceof e&&wc(this.attrs,t.attrs)&&wc(this.spec,t.spec)}static is(t){return t.type instanceof e}destroy(){}},Oc=class e{constructor(e,t){this.attrs=e,this.spec=t||jc}map(e,t,n,r){let i=e.mapResult(t.from+r,1);if(i.deleted)return null;let a=e.mapResult(t.to+r,-1);return a.deleted||a.pos<=i.pos?null:new kc(i.pos-n,a.pos-n,this)}valid(e,t,n){let r=n.nodeAt(t.from);return!!r&&!r.isText&&t.from+r.nodeSize==t.to}eq(t){return this==t||t instanceof e&&wc(this.attrs,t.attrs)&&wc(this.spec,t.spec)}destroy(){}},kc=class e{constructor(e,t,n){this.from=e,this.to=t,this.type=n}copy(t,n){return new e(t,n,this.type)}eq(e,t=0){return this.type.eq(e.type)&&this.from+t==e.from&&this.to+t==e.to}map(e,t,n){return this.type.map(e,this,t,n)}static widget(t,n,r){return new e(t,t,new Ec(n,r))}static inline(t,n,r,i){return new e(t,n,new Dc(r,i))}static node(t,n,r,i){return new e(t,n,new Oc(r,i))}get spec(){return this.type.spec}get inline(){return this.type instanceof Dc}get widget(){return this.type instanceof Ec}};let Ac=[],jc={};var Mc=class e{constructor(e,t){this.local=e.length?e:Ac,this.children=t.length?t:Ac}static create(e,t){return t.length?Bc(t,e,0,jc):Nc}find(e,t,n){let r=[];return this.findInner(e??0,t??1e9,r,0,n),r}findInner(e,t,n,r,i){for(let a=0;a<this.local.length;a++){let o=this.local[a];if(o.from>t)break;o.to>=e&&(!i||i(o.spec))&&n.push(o.copy(o.from+r,o.to+r))}for(let a=0;a<this.children.length&&!(this.children[a]>=t);a+=3)if(this.children[a+1]>e){let o=this.children[a]+1;this.children[a+2].findInner(e-o,t-o,n,r+o,i)}}map(e,t,n){if(this==Nc||e.maps.length==0)return this;let r=hr.empty;for(let t=e.from;t<e.to;t++)r=r.compose(e.maps[t]);return this.mapInner(t,0,0,{mapping:e,composed:r,onRemove:n?.onRemove??(()=>{})})}mapInner(t,n,r,i){let a;if(this.local.length){let e=new Tc(t.content);for(let o=0;o<this.local.length;o++){let s=this.local[o].map(i.mapping,n,r);s&&s.type.valid(t,s,e)?(a||=[]).push(s):i.onRemove&&i.onRemove(this.local[o].spec)}}return this.children.length?Fc(this.children,a||[],t,n,r,i):a?new e(a.sort(Vc),Ac):Nc}add(t,n){return n.length?this==Nc?e.create(t,n):this.addInner(t,n,0):this}addInner(t,n,r){let i,a=0;t.forEach((e,t)=>{let o=t+r,s;if(s=Rc(n,e,o)){for(i||=this.children.slice();a<i.length&&i[a]<t;)a+=3;i[a]==t?i[a+2]=i[a+2].addInner(e,s,o+1):i.splice(a,0,t,t+e.nodeSize,Bc(s,e,o+1,jc)),a+=3}});let o=Ic(a?zc(n):n,-r).sort(Vc);if(o.length){let e=new Tc(t.content);for(let n=0;n<o.length;n++)o[n].type.valid(t,o[n],e)||o.splice(n--,1)}return new e(o.length?this.local.concat(o).sort(Vc):this.local,i||this.children)}remove(e){return e.length==0||this==Nc?this:this.removeInner(e,0)}removeInner(t,n){let r=this.children,i=this.local;for(let e=0;e<r.length;e+=3){let i,a=r[e]+n,o=r[e+1]+n;for(let e=0,n;e<t.length;e++)(n=t[e])&&n.from>a&&n.to<o&&(t[e]=null,(i||=[]).push(n));if(!i)continue;r==this.children&&(r=this.children.slice());let s=r[e+2].removeInner(i,a+1);s==Nc?(r.splice(e,3),e-=3):r[e+2]=s}if(i.length){for(let e=0,r;e<t.length;e++)if(r=t[e])for(let e=0;e<i.length;e++)i[e].eq(r,n)&&(i==this.local&&(i=this.local.slice()),i.splice(e--,1))}return r==this.children&&i==this.local?this:i.length||r.length?new e(i,r):Nc}forChild(t,n){if(this==Nc)return this;if(n.isLeaf)return e.empty;let r,i,a=0,o=this.children.length/3;for(;a<o;){let e=a+o>>>1,n=e*3,i=this.children[n];if(i<t)a=e+1;else if(i>t)o=e;else{r=this.children[n+2];break}}let s=t+1,c=s+n.content.size;for(let e=0;e<this.local.length;e++){let t=this.local[e];if(t.from<c&&t.to>s&&t.type instanceof Dc){let e=Math.max(s,t.from)-s,n=Math.min(c,t.to)-s;e<n&&(i||=[]).push(t.copy(e,n))}}if(i){let t=new e(i.sort(Vc),Ac);return r?new Pc([t,r]):t}return r||Nc}eq(t){if(this==t)return!0;if(!(t instanceof e)||this.local.length!=t.local.length||this.children.length!=t.children.length)return!1;for(let e=0;e<this.local.length;e++)if(!this.local[e].eq(t.local[e]))return!1;for(let e=0;e<this.children.length;e+=3)if(this.children[e]!=t.children[e]||this.children[e+1]!=t.children[e+1]||!this.children[e+2].eq(t.children[e+2]))return!1;return!0}locals(e){return Hc(this.localsInner(e))}localsInner(e){if(this==Nc)return Ac;if(e.inlineContent||!this.local.some(Dc.is))return this.local;let t=[];for(let e=0;e<this.local.length;e++)this.local[e].type instanceof Dc||t.push(this.local[e]);return t}forEachSet(e){e(this)}};Mc.empty=new Mc([],[]),Mc.removeOverlap=Hc;let Nc=Mc.empty;var Pc=class e{constructor(e){this.members=e}map(t,n){let r=this.members.map(e=>e.map(t,n,jc));return e.from(r)}forChild(t,n){if(n.isLeaf)return Mc.empty;let r=[];for(let i=0;i<this.members.length;i++){let a=this.members[i].forChild(t,n);a!=Nc&&(a instanceof e?r=r.concat(a.members):r.push(a))}return e.from(r)}eq(t){if(!(t instanceof e)||t.members.length!=this.members.length)return!1;for(let e=0;e<this.members.length;e++)if(!this.members[e].eq(t.members[e]))return!1;return!0}locals(e){let t,n=!0;for(let r=0;r<this.members.length;r++){let i=this.members[r].localsInner(e);if(i.length){if(!t)t=i;else{n&&=(t=t.slice(),!1);for(let e=0;e<i.length;e++)t.push(i[e])}}}return t?Hc(n?t:t.sort(Vc)):Ac}static from(t){switch(t.length){case 0:return Nc;case 1:return t[0];default:return new e(t.every(e=>e instanceof Mc)?t:t.reduce((e,t)=>e.concat(t instanceof Mc?t:t.members),[]))}}forEachSet(e){for(let t=0;t<this.members.length;t++)this.members[t].forEachSet(e)}};function Fc(e,t,n,r,i,a){let o=e.slice(),s=a.composed.ranges;for(let e=0;e<o.length;e+=3){let t=o[e],n=o[e+1],r=t+i,a=n+i;for(let e=0;e<s.length;){let o=s[e++],c=s[e++],l=s[e++],u=o+c;if(o>a)break;u>=r?n=Math.min(n,o<=r?-2:-1):o>=i&&l!=c&&(t+=l-c,n>-1&&(n+=l-c))}o[e]=t,o[e+1]=n}let c=!1;for(let t=0;t<o.length;t+=3)if(o[t+1]<0){if(o[t+1]==-2){c=!0,o[t+1]=-1;continue}let s=a.mapping.map(e[t]+i),l=s-r;if(l<0||l>=n.content.size){c=!0;continue}let u=a.mapping.map(e[t+1]+i,-1)-r,{index:d,offset:f}=n.content.findIndex(l),p=n.maybeChild(d);if(p&&f==l&&f+p.nodeSize==u){let n=o[t+2].mapInner(p,s+1,e[t]+i+1,a);n==Nc?(o[t+1]=-2,c=!0):(o[t]=l,o[t+1]=u,o[t+2]=n)}else c=!0}if(c){let s=Bc(Lc(o,e,t,r,i,a),n,0,a);t=s.local;for(let e=0;e<o.length;e+=3)o[e+1]<0&&(o.splice(e,3),e-=3);for(let e=0,t=0;e<s.children.length;e+=3){let n=s.children[e];for(;t<o.length&&o[t]<n;)t+=3;o.splice(t,0,s.children[e],s.children[e+1],s.children[e+2])}}return new Mc(t.sort(Vc),o)}function Ic(e,t){if(!t||!e.length)return e;let n=[];for(let r=0;r<e.length;r++){let i=e[r];n.push(new kc(i.from+t,i.to+t,i.type))}return n}function Lc(e,t,n,r,i,a){function o(e,t){for(let i=0;i<e.local.length;i++){let o=e.local[i].map(a.mapping,r,t);o?n.push(o):a.onRemove&&a.onRemove(e.local[i].spec)}for(let n=0;n<e.children.length;n+=3)o(e.children[n+2],e.children[n]+t+1)}for(let n=0;n<e.length;n+=3)e[n+1]==-1&&o(e[n+2],t[n]+i+1);return n}function Rc(e,t,n){if(t.isLeaf)return null;let r=n+t.nodeSize,i=null;for(let t=0,a;t<e.length;t++)(a=e[t])&&a.from>n&&a.to<r&&((i||=[]).push(a),e[t]=null);return i}function zc(e){let t=[];for(let n=0;n<e.length;n++)e[n]!=null&&t.push(e[n]);return t}function Bc(e,t,n,r){let i=[],a=!1;t.forEach((t,o)=>{let s=Rc(e,t,o+n);if(s){a=!0;let e=Bc(s,t,n+o+1,r);e!=Nc&&i.push(o,o+t.nodeSize,e)}});let o=Ic(a?zc(e):e,-n).sort(Vc);if(o.length){let e=new Tc(t.content);for(let n=0;n<o.length;n++)o[n].type.valid(t,o[n],e)||(r.onRemove&&r.onRemove(o[n].spec),o.splice(n--,1))}return o.length||i.length?new Mc(o,i):Nc}function Vc(e,t){return e.from-t.from||e.to-t.to}function Hc(e){let t=e;for(let n=0;n<t.length-1;n++){let r=t[n];if(r.from!=r.to)for(let i=n+1;i<t.length;i++){let a=t[i];if(a.from==r.from)a.to!=r.to&&(t==e&&(t=e.slice()),t[i]=a.copy(a.from,r.to),Uc(t,i+1,a.copy(r.to,a.to)));else{a.from<r.to&&(t==e&&(t=e.slice()),t[n]=r.copy(r.from,a.from),Uc(t,i,r.copy(a.from,r.to)));break}}}return t}function Uc(e,t,n){for(;t<e.length&&Vc(n,e[t])>0;)t++;e.splice(t,0,n)}function Wc(e){let t=[];return e.someProp(`decorations`,n=>{let r=n(e.state);r&&r!=Nc&&t.push(r)}),e.cursorWrapper&&t.push(Mc.create(e.state.doc,[e.cursorWrapper.deco])),Pc.from(t)}function Gc(e,t,n,r){let{node:i,fromOffset:a,toOffset:o,from:s,to:c}=e.docView.parseRange(t,n),l=e.domSel.range,u,d=l.anchorNode;if(d&&$i(e.dom,d)&&(u=[{node:d,offset:l.anchorOffset}],ia(l)||u.push({node:l.focusNode,offset:l.focusOffset})),ma&&e.input.lastKeyCode===8)for(let e=o;e>a;e--){let t=i.childNodes[e-1],n=t.pmViewDesc;if(t.nodeName==`BR`&&!n){o=e;break}if(!n||n.size)break}let f=e.state.doc,p=e.someProp(`domParser`)||Gn.fromSchema(e.state.schema),m=f.resolve(s),h=null,g=p.parse(i,{topNode:m.parent,topMatch:m.parent.contentMatchAt(m.index()),topOpen:!0,from:a,to:o,preserveWhitespace:m.parent.type.whitespace!=`pre`||`full`,findPositions:u,ruleFromNode:Kc(r),context:m});if(u&&u[0].pos!=null){let e=u[0].pos,t=u[1]&&u[1].pos;t??=e,h={anchor:e+s,head:t+s}}return{doc:g,sel:h,from:s,to:c}}let Kc=e=>t=>{let n=t.pmViewDesc;if(n)return n.parseRule(e);if(t.nodeName==`BR`&&t.parentNode){if(ga&&/^(ul|ol)$/i.test(t.parentNode.nodeName)){let e=document.createElement(`div`);return e.appendChild(document.createElement(`li`)),{skip:e}}if(t.parentNode.lastChild==t||ga&&/^(tr|table)$/i.test(t.parentNode.nodeName))return{ignore:!0}}else if(t.nodeName==`IMG`&&t.getAttribute(`mark-placeholder`))return{ignore:!0};return null},qc=/^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;function Jc(e,t,n,r,i,a){let o=e.input.compositionPendingChanges||(e.composing?e.input.compositionID:0);if(e.input.compositionPendingChanges=0,t<0){let t=e.input.lastSelectionTime>Date.now()-50?e.input.lastSelectionOrigin:null,n=hs(e,e.domSel.range,t);if(n&&!e.state.selection.eq(n)&&e.domSel.active){if(ma&&xa&&e.input.lastKeyCode===13&&Date.now()-100<e.input.lastKeyCodeTime&&Hs(e,`Enter`))return;let r=e.state.tr.setSelection(n);t==`pointer`?r.setMeta(`pointer`,!0):t==`key`&&r.scrollIntoView(),o&&r.setMeta(`composition`,o),e.dispatch(r)}return}let s=e.state.doc.resolve(t),c=s.sharedDepth(n);t=s.before(c+1),n=e.state.doc.resolve(n).after(c+1);let l=e.state.selection,u=Gc(e,t,n,a),d=e.state.doc,f=d.slice(u.from,u.to),p,m;e.input.lastKeyCode===8&&Date.now()-100<e.input.lastKeyCodeTime?(p=e.state.selection.to,m=`end`):(p=e.state.selection.from,m=`start`),e.input.lastKeyCode=null;let h=el(f.content,u.doc.content,u.from,p,m);if(h&&e.input.domChangeCount++,(va&&e.input.lastIOSEnter>Date.now()-225||xa)&&a.some(e=>Z(e)&&!qc.test(e.nodeName))&&(!h||h.endA>=h.endB)&&Hs(e,`Enter`)){e.input.lastIOSEnter=0;return}if(!h){if(i&&l instanceof Y&&!l.empty&&l.$head.sameParent(l.$anchor)&&!e.composing&&!(u.sel&&u.sel.anchor!=u.sel.head))h={start:l.from,endA:l.to,endB:l.to};else{if(u.sel){let t=Yc(e,e.state.doc,u.sel);if(t&&!t.eq(e.state.selection)){let n=e.state.tr.setSelection(t);o&&n.setMeta(`composition`,o),e.dispatch(n)}}return}}e.state.selection.from<e.state.selection.to&&h.start==h.endB&&e.state.selection instanceof Y&&(h.start>e.state.selection.from&&h.start<=e.state.selection.from+2&&e.state.selection.from>=u.from?h.start=e.state.selection.from:h.endA<e.state.selection.to&&h.endA>=e.state.selection.to-2&&e.state.selection.to<=u.to&&(h.endB+=e.state.selection.to-h.endA,h.endA=e.state.selection.to));let g=u.doc.resolveNoCache(h.start-u.from),_=u.doc.resolveNoCache(h.endB-u.from),v=d.resolve(h.start),y=g.sameParent(_)&&g.parent.inlineContent&&v.end()>=h.endA;if((va&&e.input.lastIOSEnter>Date.now()-225&&(!y||a.some(e=>e.nodeName==`DIV`||e.nodeName==`P`))||!y&&Qc(u.doc,g.pos,_.pos))&&Hs(e,`Enter`)){e.input.lastIOSEnter=0;return}if(e.state.selection.anchor>h.start&&(y?h.endA>h.start&&h.endB==h.start:Zc(d,h.start,h.endA,g,_))&&Hs(e,`Backspace`)){xa&&ma&&e.domSel.suppressChanges();return}ma&&h.endB==h.start&&(e.input.lastChromeDelete=Date.now()),xa&&!y&&g.start()!=_.start()&&_.parentOffset==0&&g.depth==_.depth&&u.sel&&u.sel.anchor==u.sel.head&&u.sel.head==h.endA&&(h.endB-=2,_=u.doc.resolveNoCache(h.endB-u.from),setTimeout(()=>Hs(e,`Enter`),20));let b=h.start,x=h.endA,S=t=>{let n=t||e.state.tr.replace(b,x,u.doc.slice(h.start-u.from,h.endB-u.from));if(u.sel){let t=Yc(e,n.doc,u.sel);t&&!(ma&&e.composing&&t.empty&&(h.start!=h.endB||e.input.lastChromeDelete<Date.now()-100)&&(t.head==b||t.head==n.mapping.map(x)-1))&&n.setSelection(t)}return o&&n.setMeta(`composition`,o),n.scrollIntoView()},C;if(y){if(g.pos==_.pos){let t=S(e.state.tr.delete(b,x)),n=d.resolve(h.start).marksAcross(d.resolve(h.endA));n&&t.ensureMarks(n),e.dispatch(t)}else if(h.endA==h.endB&&(C=Xc(g.parent.content.cut(g.parentOffset,_.parentOffset),v.parent.content.cut(v.parentOffset,h.endA-v.start())))){let t=S(e.state.tr);C.type==`add`?t.addMark(b,x,C.mark):t.removeMark(b,x,C.mark),e.dispatch(t)}else if(g.parent.child(g.index()).isText&&g.index()==_.index()-+!_.textOffset){let t=g.parent.textBetween(g.parentOffset,_.parentOffset),n=()=>S(e.state.tr.insertText(t,b,x));e.someProp(`handleTextInput`,r=>r(e,b,x,t,n))||e.dispatch(n())}else e.dispatch(S())}else e.dispatch(S())}function Yc(e,t,n){return Math.max(n.anchor,n.head)>t.content.size?null:Os(e,t.resolve(n.anchor),t.resolve(n.head))}function Xc(e,t){let n=e.firstChild.marks,r=t.firstChild.marks,i=n,a=r,o,s,c;for(let e=0;e<r.length;e++)i=r[e].removeFromSet(i);for(let e=0;e<n.length;e++)a=n[e].removeFromSet(a);if(i.length==1&&a.length==0)s=i[0],o=`add`,c=e=>e.mark(s.addToSet(e.marks));else if(i.length==0&&a.length==1)s=a[0],o=`remove`,c=e=>e.mark(s.removeFromSet(e.marks));else return null;let l=[];for(let e=0;e<t.childCount;e++)l.push(c(t.child(e)));if(K.from(l).eq(e))return{mark:s,type:o}}function Zc(e,t,n,r,i){if(n-t<=i.pos-r.pos||$c(r,!0,!1)<i.pos)return!1;let a=e.resolve(t);if(!r.parent.inlineContent){let e=a.nodeAfter;return e!=null&&n==t+e.nodeSize}if(a.parentOffset<a.parent.content.size||!a.parent.isTextblock)return!1;let o=e.resolve($c(a,!0,!0));return!o.parent.isTextblock||o.pos>n||$c(o,!0,!1)<n?!1:r.parent.content.cut(r.parentOffset).eq(o.parent.content)}function Qc(e,t,n){let r=0,i=0;return e.nodesBetween(t,n,(e,a)=>{e.isTextblock&&a>=t&&a<n?r++:(e.isText?/\S/.test(e.text.slice(Math.max(0,t-a),Math.min(e.nodeSize,n-a))):e.isLeaf)&&i++}),i==0&&r==1}function $c(e,t,n){let r=e.depth,i=t?e.end():e.pos;for(;r>0&&(t||e.indexAfter(r)==e.node(r).childCount);)r--,i++,t=!1;if(n){let t=e.node(r).maybeChild(e.indexAfter(r));for(;t&&!t.isLeaf;)t=t.firstChild,i++}return i}function el(e,t,n,r,i){let a=e.findDiffStart(t,n),o=n+e.size,s=n+t.size;if(a==null)return null;let{a:c,b:l}=e.findDiffEnd(t,o,s);if(i==`end`){let e=Math.max(0,a-Math.min(c,l));r-=c+e-a}if(c<a&&o<s){let e=r<=a&&r>=c?a-r:0;a-=e,l=a+(l-c),c=a}else if(l<a){let e=r<=a&&r>=l?a-r:0;a-=e,c=a+(c-l),l=a}return{start:a,endA:c,endB:l}}let tl={childList:!0,characterData:!0,characterDataOldValue:!0,attributes:!0,attributeOldValue:!0,subtree:!0};var nl=class{constructor(e){this.view=e,this.queue=[],this.flushingSoon=-1,this.suppressingSelectionUpdates=!1,this.lastChangedTextNode=null,this.started=!1,this.observer=new window.MutationObserver(t=>{for(let e=0;e<t.length;e++)this.queue.push(t[e]);ga&&e.composing&&t.some(e=>e.type==`childList`&&e.target.nodeName==`TR`)?(e.input.badSafariComposition=!0,this.flushSoon()):this.flush()})}flushSoon(){this.flushingSoon<0&&(this.flushingSoon=window.setTimeout(()=>{this.flushingSoon=-1,this.flush()},20))}forceFlush(e=!1){this.flushingSoon>-1?(window.clearTimeout(this.flushingSoon),this.flushingSoon=-1,this.flush(!0)):e&&this.flush(!0)}start(){this.observer.takeRecords(),this.observer.observe(this.view.dom,tl),this.started=!0}stop(){let e=this.observer.takeRecords();if(e.length){for(let t=0;t<e.length;t++)this.queue.push(e[t]);window.setTimeout(()=>this.flush(),20)}this.observer.disconnect(),this.started=!1}stopped(e){if(!this.started)return e();this.stop();try{return e()}finally{this.start()}}ignoreSelectionChange(e){if(!e.focusNode)return!0;let t=new Set,n;for(let n=e.focusNode;n;n=Wi(n))t.add(n);for(let r=e.anchorNode;r;r=Wi(r))if(t.has(r)){n=r;break}let r=n&&this.view.docView.nearestDesc(n);if(r&&r.ignoreMutation({type:`selection`,target:Qi(n)?n.parentNode:n}))return this.view.domSel.ignore(e),!0}pendingRecords(){for(let e of this.observer.takeRecords())this.queue.push(e);return this.queue}flush(e=!0){let{view:t}=this;if(!t.docView||this.flushingSoon>-1)return;let n=this.pendingRecords();n.length&&(this.queue=[]),e&&t.domSel.read();let r=!t.domSel.suppress&&!t.domSel.synced&&!!ks(t)&&!this.ignoreSelectionChange(t.domSel.range),i=-1,a=-1,o=!1,s=[];if(t.editable)for(let e=0;e<n.length;e++){let t=this.registerMutation(n[e],s);t&&(i=i<0?t.from:Math.min(t.from,i),a=a<0?t.to:Math.max(t.to,a),t.typeOver&&(o=!0))}if(s.some(e=>e.nodeName==`BR`)&&(t.input.lastKeyCode==8||t.input.lastKeyCode==46||ma&&(t.composing||t.input.compositionEndedAt>Date.now()-50)&&n.some(e=>e.type==`childList`&&e.removedNodes.length))){for(let e of s)if(e.nodeName==`BR`&&e.parentNode){let t=e.nextSibling;for(;t&&Z(t);){if(t.contentEditable==`false`){e.parentNode.removeChild(e);break}t=t.firstChild}}}else if(fa&&s.length){let e=s.filter(e=>e.nodeName==`BR`);if(e.length==2){let[t,n]=e;t.parentNode&&t.parentNode.parentNode==n.parentNode?n.remove():t.remove()}else{let{focusNode:n}=t.domSel.range;for(let r of e){let e=r.parentNode;e&&e.nodeName==`LI`&&(!n||ol(t,n)!=e)&&r.remove()}}}let c=null;i<0&&r&&t.domSel.active&&t.input.lastFocus>Date.now()-200&&t.input.lastTouch<Date.now()-300&&ia(t.domSel.range)&&(c=hs(t,t.domSel.range))&&c.eq(J.near(t.state.doc.resolve(0),1))?(t.input.lastFocus=0,t.domSel.sync(),t.scrollToSelection()):(i>-1||r)&&(i>-1&&al(t),t.input.badSafariComposition&&(t.input.badSafariComposition=!1,sl(t,s)),Jc(this.view,i,a,r,o,s),t.docView&&t.docView.damage?t.updateState(t.state):r&&t.domSel.sync())}registerMutation(e,t){if(t.indexOf(e.target)>-1)return null;let n;for(let t=e.target;t&&!(n=this.view.docView.getDesc(t));t=t.parentNode);if(e.type==`attributes`&&(n==this.view.docView||e.attributeName==`contenteditable`||e.attributeName==`style`&&!e.oldValue&&!e.target.getAttribute(`style`))||!n||n.ignoreMutation(e))return null;if(e.type==`childList`){for(let n=0;n<e.addedNodes.length;n++){let r=e.addedNodes[n];t.push(r),Qi(r)&&(this.lastChangedTextNode=r)}if(n.contentDOM&&n.contentDOM!=n.dom&&!n.contentDOM.contains(e.target))return n.markDamage(4),{from:n.posBefore,to:n.posAfter};let r=e.previousSibling,i=e.nextSibling,a=r&&r.parentNode==e.target?Ui(r)+1:0,o=n.localPosFromDOM(e.target,a,-1),s=i&&i.parentNode==e.target?Ui(i):e.target.childNodes.length,c=n.localPosFromDOM(e.target,s,1);return n.markDamage(n.contentDOM?.contains(e.target)?2:4),{from:o,to:c}}return e.type==`attributes`?(n.markDamage(4),{from:n.posAtStart-n.border,to:n.posAtEnd+n.border}):(this.lastChangedTextNode=e.target,n.markDamage(n instanceof fo&&e.target==n.nodeDOM?8:4),{from:n.posAtStart,to:n.posAtEnd,typeOver:e.target.nodeValue==e.oldValue})}};let rl=new WeakMap,il=!1;function al(e){if(!rl.has(e)&&(rl.set(e,null),[`normal`,`nowrap`,`pre-line`].indexOf(getComputedStyle(e.dom).whiteSpace)!==-1)){if(e.requiresGeckoHackNode=fa,il)return;console.warn(`ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package.`),il=!0}}function ol(e,t){for(let n=t.parentNode;n&&n!=e.dom;n=n.parentNode){let t=e.docView.nearestDesc(n,!0);if(t&&t.node.isBlock)return n}return null}function sl(e,t){let{focusNode:n,focusOffset:r}=e.domSel.range;for(let i of t)if(i.parentNode?.nodeName==`TR`){let t=i.nextSibling;for(;t&&t.nodeName!=`TD`&&t.nodeName!=`TH`;)t=t.nextSibling;if(t){let a=t;for(;;){let e=a.firstChild;if(!e||!Z(e)||e.contentEditable==`false`||/^(BR|IMG)$/.test(e.nodeName))break;a=e}a.insertBefore(i,a.firstChild),n==i&&e.domSelection().collapse(i,r)}else i.parentNode.removeChild(i)}}var cl=class{constructor(e,t){this._root=null,this.focused=!1,this.trackWrites=null,this.mounted=!1,this.markCursor=null,this.cursorWrapper=null,this.lastSelectedViewDesc=void 0,this.input=new Ps,this.prevDirectPlugins=[],this.pluginViews=[],this.requiresGeckoHackNode=!1,this.dragging=null,this._props=t,this.state=t.state,this.directPlugins=t.plugins||[],this.directPlugins.forEach(hl),this.dispatch=this.dispatch.bind(this),this.dom=e&&e.mount||document.createElement(`div`),e&&(e.appendChild?e.appendChild(this.dom):typeof e==`function`?e(this.dom):e.mount&&(this.mounted=!0)),this.editable=dl(this),ul(this),this.nodeViews=pl(this),this.docView=uo(this.state.doc,ll(this),Wc(this),this.dom,this),this.domObserver=new nl(this),this.domSel=new ds(this),this.domObserver.start(),this.domSel.read(),Fs(this),this.updatePluginViews()}get composing(){return this.input.composing}get props(){if(this._props.state!=this.state){let e=this._props;this._props={};for(let t in e)this._props[t]=e[t];this._props.state=this.state}return this._props}update(e){e.handleDOMEvents!=this._props.handleDOMEvents&&Rs(this);let t=this._props;this._props=e,e.plugins&&(e.plugins.forEach(hl),this.directPlugins=e.plugins),this.updateStateInner(e.state,t)}setProps(e){let t={};for(let e in this._props)t[e]=this._props[e];t.state=this.state;for(let n in e)t[n]=e[n];this.update(t)}updateState(e){this.updateStateInner(e,this._props)}updateStateInner(e,t){let n=this.state,r=!1,i=!1;e.storedMarks&&this.composing&&(dc(this),i=!0),this.state=e;let a=n.plugins!=e.plugins||this._props.plugins!=t.plugins;if(a||this._props.plugins!=t.plugins||this._props.nodeViews!=t.nodeViews){let e=pl(this);ml(e,this.nodeViews)&&(this.nodeViews=e,r=!0)}(a||t.handleDOMEvents!=this._props.handleDOMEvents)&&Rs(this),this.editable=dl(this),ul(this);let o=Wc(this),s=ll(this),c=n.plugins!=e.plugins&&!n.doc.eq(e.doc)?`reset`:e.scrollToSelection>n.scrollToSelection?`to selection`:`preserve`,l=r||!this.docView.matchesNode(e.doc,s,o);(l||!e.selection.eq(n.selection)||!this.domSel.synced&&this.domSel.active)&&(i=!0);let u=c==`preserve`&&i&&this.dom.style.overflowAnchor==null&&ka(this);i&&this.domObserver.stopped(()=>{let t=l&&ma&&!this.composing&&!n.selection.empty&&!e.selection.empty&&fl(n.selection,e.selection);if(l){let n=ma?this.trackWrites=this.domSel.range.focusNode:null;if(this.composing&&(this.input.compositionNode=fc(this)),r||!this.docView.update(e.doc,s,o,this,-1)){let t=this.docView.outerDeco;this.docView.destroy(),this.docView=uo(e.doc,s,o,this.dom,this,t)}!n||this.trackWrites&&this.dom.contains(this.trackWrites)||(t=!0)}this.domSel.sync(t)}),this.updatePluginViews(n),this.dragging?.node&&!n.doc.eq(e.doc)&&this.updateDraggedNode(this.dragging,n),c==`reset`?this.dom.scrollTop=0:c==`to selection`?this.scrollToSelection():u&&ja(u)}scrollToSelection(){let e=this.domSel.range.focusNode;if(e&&this.domSel.active&&!this.someProp(`handleScrollToSelection`,e=>e(this))){if(this.state.selection instanceof X){let t=this.docView.domAfterPos(this.state.selection.from);Z(t)&&Oa(this,t.getBoundingClientRect(),e)}else Oa(this,this.coordsAtPos(this.state.selection.head,1),e)}}destroyPluginViews(){let e;for(;e=this.pluginViews.pop();)e.destroy&&e.destroy()}updatePluginViews(e){if(!e||e.plugins!=this.state.plugins||this.directPlugins!=this.prevDirectPlugins){this.prevDirectPlugins=this.directPlugins,this.destroyPluginViews();for(let e=0;e<this.directPlugins.length;e++){let t=this.directPlugins[e];t.spec.view&&this.pluginViews.push(t.spec.view(this))}for(let e=0;e<this.state.plugins.length;e++){let t=this.state.plugins[e];t.spec.view&&this.pluginViews.push(t.spec.view(this))}}else for(let t=0;t<this.pluginViews.length;t++){let n=this.pluginViews[t];n.update&&n.update(this,e)}}updateDraggedNode(e,t){let n=e.node,r=-1;if(n.from<this.state.doc.content.size&&this.state.doc.nodeAt(n.from)==n.node)r=n.from;else{let e=n.from+(this.state.doc.content.size-t.doc.content.size);(e>0&&e<this.state.doc.content.size&&this.state.doc.nodeAt(e))==n.node&&(r=e)}this.dragging=new bc(e.slice,e.move,r<0?void 0:X.create(this.state.doc,r))}someProp(e,t){let n=this._props&&this._props[e],r;if(n!=null&&(r=t?t(n):n))return r;for(let n=0;n<this.directPlugins.length;n++){let i=this.directPlugins[n].props[e];if(i!=null&&(r=t?t(i):i))return r}let i=this.state.plugins;if(i)for(let n=0;n<i.length;n++){let a=i[n].props[e];if(a!=null&&(r=t?t(a):a))return r}}hasFocus(){return this.root.activeElement==this.dom}focus(){this.editable&&Pa(this.dom),this.domSel.sync()}get root(){let e=this.dom.isConnected!==!1;e||(this._root=null);let t=this._root;if(t==null&&e){for(let e=this.dom.parentNode;e;e=e.parentNode)if(e.nodeType==9||e.nodeType==11&&e.host)return e.getSelection||(Object.getPrototypeOf(e).getSelection=()=>e.ownerDocument.getSelection()),this._root=e}return t||document}updateRoot(){this._root=null}posAtCoords(e){return Wa(this,e)}coordsAtPos(e,t=1){return Ja(this,e,t)}domAtPos(e,t=0){return this.docView.domFromPos(e,t)}nodeDOM(e){let t=this.docView.descAt(e);return t?t.nodeDOM:null}posAtDOM(e,t,n=-1){let r=this.docView.posFromDOM(e,t,n);if(r==null)throw RangeError(`DOM position not inside the editor`);return r}endOfTextblock(e,t){return io(this,t||this.state,e)}pasteHTML(e,t){return vc(this,``,e,!1,t||new ClipboardEvent(`paste`))}pasteText(e,t){return vc(this,e,null,!0,t||new ClipboardEvent(`paste`))}serializeForClipboard(e){return qo(this,e)}destroy(){this.docView&&(Ls(this),this.domSel.destroy(),this.destroyPluginViews(),this.mounted?(this.docView.update(this.state.doc,[],Wc(this),this,-1),this.dom.textContent=``):this.dom.parentNode&&this.dom.parentNode.removeChild(this.dom),this.docView.destroy(),this.docView=null,qi())}get isDestroyed(){return this.docView==null}dispatchEvent(e){return Vs(this,e)}domSelection(){return this.root.getSelection()}};cl.prototype.dispatch=function(e){let t=this._props.dispatchTransaction;t?t.call(this,e):this.updateState(this.state.apply(e))};function ll(e){let t=Object.create(null);return t.class=`ProseMirror`,t.contenteditable=String(e.editable),e.someProp(`attributes`,n=>{if(typeof n==`function`&&(n=n(e.state)),n)for(let e in n)e==`class`?t.class+=` `+n[e]:e==`style`?t.style=(t.style?t.style+`;`:``)+n[e]:!t[e]&&e!=`contenteditable`&&e!=`nodeName`&&(t[e]=String(n[e]))}),t.translate||=`no`,[kc.node(0,e.state.doc.content.size,t)]}function ul(e){if(e.markCursor){let t=document.createElement(`img`);t.className=`ProseMirror-separator`,t.setAttribute(`mark-placeholder`,`true`),t.setAttribute(`alt`,``),e.cursorWrapper={dom:t,deco:kc.widget(e.state.selection.from,t,{raw:!0,marks:e.markCursor})}}else e.cursorWrapper=null}function dl(e){return!e.someProp(`editable`,t=>t(e.state)===!1)}function fl(e,t){let n=Math.min(e.$anchor.sharedDepth(e.head),t.$anchor.sharedDepth(t.head));return e.$anchor.start(n)!=t.$anchor.start(n)}function pl(e){let t=Object.create(null);function n(e){for(let n in e)Object.prototype.hasOwnProperty.call(t,n)||(t[n]=e[n])}return e.someProp(`nodeViews`,n),e.someProp(`markViews`,n),t}function ml(e,t){let n=0,r=0;for(let r in e){if(e[r]!=t[r])return!0;n++}for(let e in t)r++;return n!=r}function hl(e){if(e.spec.state||e.spec.filterTransaction||e.spec.appendTransaction)throw RangeError(`Plugins passed directly to the view must not have a state component`)}for(var gl={8:`Backspace`,9:`Tab`,10:`Enter`,12:`NumLock`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,44:`PrintScreen`,45:`Insert`,46:`Delete`,59:`;`,61:`=`,91:`Meta`,92:`Meta`,106:`*`,107:`+`,108:`,`,109:`-`,110:`.`,111:`/`,144:`NumLock`,145:`ScrollLock`,160:`Shift`,161:`Shift`,162:`Control`,163:`Control`,164:`Alt`,165:`Alt`,173:`-`,186:`;`,187:`=`,188:`,`,189:`-`,190:`.`,191:`/`,192:"`",219:`[`,220:`\\`,221:`]`,222:`'`},_l={48:`)`,49:`!`,50:`@`,51:`#`,52:`$`,53:`%`,54:`^`,55:`&`,56:`*`,57:`(`,59:`:`,61:`+`,173:`_`,186:`:`,187:`+`,188:`<`,189:`_`,190:`>`,191:`?`,192:`~`,219:`{`,220:`|`,221:`}`,222:`"`},vl=typeof navigator<`u`&&/Mac/.test(navigator.platform),yl=typeof navigator<`u`&&/MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent),bl=0;bl<10;bl++)gl[48+bl]=gl[96+bl]=String(bl);for(var bl=1;bl<=24;bl++)gl[bl+111]=`F`+bl;for(var bl=65;bl<=90;bl++)gl[bl]=String.fromCharCode(bl+32),_l[bl]=String.fromCharCode(bl);for(var xl in gl)_l.hasOwnProperty(xl)||(_l[xl]=gl[xl]);function Sl(e){var t=!(vl&&e.metaKey&&e.shiftKey&&!e.ctrlKey&&!e.altKey||yl&&e.shiftKey&&e.key&&e.key.length==1||e.key==`Unidentified`)&&e.key||(e.shiftKey?_l:gl)[e.keyCode]||e.key||`Unidentified`;return t==`Esc`&&(t=`Escape`),t==`Del`&&(t=`Delete`),t==`Left`&&(t=`ArrowLeft`),t==`Up`&&(t=`ArrowUp`),t==`Right`&&(t=`ArrowRight`),t==`Down`&&(t=`ArrowDown`),t}let Cl=typeof navigator<`u`&&/Mac|iP(hone|[oa]d)/.test(navigator.platform),wl=typeof navigator<`u`&&/Win/.test(navigator.platform);function Tl(e){let t=e.split(/-(?!$)/),n=t[t.length-1];n==`Space`&&(n=` `);let r,i,a,o;for(let e=0;e<t.length-1;e++){let n=t[e];if(/^(cmd|meta|m)$/i.test(n))o=!0;else if(/^a(lt)?$/i.test(n))r=!0;else if(/^(c|ctrl|control)$/i.test(n))i=!0;else if(/^s(hift)?$/i.test(n))a=!0;else if(/^mod$/i.test(n))Cl?o=!0:i=!0;else throw Error(`Unrecognized modifier name: `+n)}return r&&(n=`Alt-`+n),i&&(n=`Ctrl-`+n),o&&(n=`Meta-`+n),a&&(n=`Shift-`+n),n}function El(e){let t=Object.create(null);for(let n in e)t[Tl(n)]=e[n];return t}function Dl(e,t,n=!0){return t.altKey&&(e=`Alt-`+e),t.ctrlKey&&(e=`Ctrl-`+e),t.metaKey&&(e=`Meta-`+e),n&&t.shiftKey&&(e=`Shift-`+e),e}function Ol(e){return new zi({props:{handleKeyDown:kl(e)}})}function kl(e){let t=El(e);return function(e,n){let r=Sl(n),i,a=t[Dl(r,n)];if(a&&a(e.state,e.dispatch,e))return!0;if(r.length==1&&r!=` `){if(n.shiftKey){let i=t[Dl(r,n,!1)];if(i&&i(e.state,e.dispatch,e))return!0}if((n.altKey||n.metaKey||n.ctrlKey)&&!(wl&&n.ctrlKey&&n.altKey)&&(i=gl[n.keyCode])&&i!=r){let r=t[Dl(i,n)];if(r&&r(e.state,e.dispatch,e))return!0}}return!1}}let Al=(e,t)=>!e.selection.empty&&(t&&t(e.tr.deleteSelection().scrollIntoView()),!0);function jl(e,t){let{$cursor:n}=e.selection;return!n||(t?!t.endOfTextblock(`backward`,e):n.parentOffset>0)?null:n}let Ml=(e,t,n)=>{let r=jl(e,n);if(!r)return!1;let i=Rl(r);if(!i){let n=r.blockRange(),i=n&&Fr(n);return i!=null&&(t&&t(e.tr.lift(n,i).scrollIntoView()),!0)}let a=i.nodeBefore;if(nu(e,i,t,-1))return!0;if(r.parent.content.size==0&&(Il(a,`end`)||X.isSelectable(a)))for(let n=r.depth;;n--){let o=ni(e.doc,r.before(n),r.after(n),q.empty);if(o&&o.slice.size<o.to-o.from){if(t){let n=e.tr.step(o);n.setSelection(Il(a,`end`)?J.findFrom(n.doc.resolve(n.mapping.map(i.pos,-1)),-1):X.create(n.doc,i.pos-a.nodeSize)),t(n.scrollIntoView())}return!0}if(n==1||r.node(n-1).childCount>1)break}return a.isAtom&&i.depth==r.depth-1?(t&&t(e.tr.delete(i.pos-a.nodeSize,i.pos).scrollIntoView()),!0):!1},Nl=(e,t,n)=>{let r=jl(e,n);if(!r)return!1;let i=Rl(r);return i?Fl(e,i,t):!1},Pl=(e,t,n)=>{let r=zl(e,n);if(!r)return!1;let i=Hl(r);return i?Fl(e,i,t):!1};function Fl(e,t,n){let r=t.nodeBefore,i=t.pos-1;for(;!r.isTextblock;i--){if(r.type.spec.isolating)return!1;let e=r.lastChild;if(!e)return!1;r=e}let a=t.nodeAfter,o=t.pos+1;for(;!a.isTextblock;o++){if(a.type.spec.isolating)return!1;let e=a.firstChild;if(!e)return!1;a=e}let s=ni(e.doc,i,o,q.empty);if(!s||s.from!=i||s instanceof Or&&s.slice.size>=o-i)return!1;if(n){let t=e.tr.step(s);t.setSelection(Y.create(t.doc,i)),n(t.scrollIntoView())}return!0}function Il(e,t,n=!1){for(let r=e;r;r=t==`start`?r.firstChild:r.lastChild){if(r.isTextblock)return!0;if(r.type.spec.isolating||n&&r.childCount!=1)return!1}return!1}let Ll=(e,t,n)=>{let{$head:r,empty:i}=e.selection,a=r;if(!i)return!1;if(r.parent.isTextblock){if(n?!n.endOfTextblock(`backward`,e):r.parentOffset>0)return!1;a=Rl(r)}let o=a&&a.nodeBefore;return!o||!X.isSelectable(o)?!1:(t&&t(e.tr.setSelection(X.create(e.doc,a.pos-o.nodeSize)).scrollIntoView()),!0)};function Rl(e){if(!e.parent.type.spec.isolating)for(let t=e.depth-1;t>=0;t--){if(e.index(t)>0)return e.doc.resolve(e.before(t+1));if(e.node(t).type.spec.isolating)break}return null}function zl(e,t){let{$cursor:n}=e.selection;return!n||(t?!t.endOfTextblock(`forward`,e):n.parentOffset<n.parent.content.size)?null:n}let Bl=(e,t,n)=>{let r=zl(e,n);if(!r)return!1;let i=Hl(r);if(!i)return!1;let a=i.nodeAfter;if(nu(e,i,t,1))return!0;if(r.parent.content.size==0&&(Il(a,`start`)||X.isSelectable(a))){let n=ni(e.doc,r.before(),r.after(),q.empty);if(n&&n.slice.size<n.to-n.from){if(t){let r=e.tr.step(n);r.setSelection(Il(a,`start`)?J.findFrom(r.doc.resolve(r.mapping.map(i.pos)),1):X.create(r.doc,r.mapping.map(i.pos))),t(r.scrollIntoView())}return!0}}return a.isAtom&&i.depth==r.depth-1?(t&&t(e.tr.delete(i.pos,i.pos+a.nodeSize).scrollIntoView()),!0):!1},Vl=(e,t,n)=>{let{$head:r,empty:i}=e.selection,a=r;if(!i)return!1;if(r.parent.isTextblock){if(n?!n.endOfTextblock(`forward`,e):r.parentOffset<r.parent.content.size)return!1;a=Hl(r)}let o=a&&a.nodeAfter;return!o||!X.isSelectable(o)?!1:(t&&t(e.tr.setSelection(X.create(e.doc,a.pos)).scrollIntoView()),!0)};function Hl(e){if(!e.parent.type.spec.isolating)for(let t=e.depth-1;t>=0;t--){let n=e.node(t);if(e.index(t)+1<n.childCount)return e.doc.resolve(e.after(t+1));if(n.type.spec.isolating)break}return null}let Ul=(e,t)=>{let n=e.selection,r=n instanceof X,i;if(r){if(n.node.isTextblock||!Yr(e.doc,n.from))return!1;i=n.from}else if(i=Qr(e.doc,n.from,-1),i==null)return!1;if(t){let n=e.tr.join(i);r&&n.setSelection(X.create(n.doc,i-e.doc.resolve(i).nodeBefore.nodeSize)),t(n.scrollIntoView())}return!0},Wl=(e,t)=>{let n=e.selection,r;if(n instanceof X){if(n.node.isTextblock||!Yr(e.doc,n.to))return!1;r=n.to}else if(r=Qr(e.doc,n.to,1),r==null)return!1;return t&&t(e.tr.join(r).scrollIntoView()),!0},Gl=(e,t)=>{let{$from:n,$to:r}=e.selection,i=n.blockRange(r),a=i&&Fr(i);return a!=null&&(t&&t(e.tr.lift(i,a).scrollIntoView()),!0)},Kl=(e,t)=>{let{$head:n,$anchor:r}=e.selection;return!n.parent.type.spec.code||!n.sameParent(r)?!1:(t&&t(e.tr.insertText(`
`).scrollIntoView()),!0)};function ql(e){for(let t=0;t<e.edgeCount;t++){let{type:n}=e.edge(t);if(n.isTextblock&&!n.hasRequiredAttrs())return n}return null}let Jl=(e,t)=>{let{$head:n,$anchor:r}=e.selection;if(!n.parent.type.spec.code||!n.sameParent(r))return!1;let i=n.node(-1),a=n.indexAfter(-1),o=ql(i.contentMatchAt(a));if(!o||!i.canReplaceWith(a,a,o))return!1;if(t){let r=n.after(),i=e.tr.replaceWith(r,r,o.createAndFill());i.setSelection(J.near(i.doc.resolve(r),1)),t(i.scrollIntoView())}return!0},Yl=(e,t)=>{let n=e.selection,{$from:r,$to:i}=n;if(n instanceof Oi||r.parent.inlineContent||i.parent.inlineContent)return!1;let a=ql(i.parent.contentMatchAt(i.indexAfter()));if(!a||!a.isTextblock)return!1;if(t){let n=(!r.parentOffset&&i.index()<i.parent.childCount?r:i).pos,o=e.tr.insert(n,a.createAndFill());o.setSelection(Y.create(o.doc,n+1)),t(o.scrollIntoView())}return!0},Xl=(e,t)=>{let{$cursor:n}=e.selection;if(!n||n.parent.content.size)return!1;if(n.depth>1&&n.after()!=n.end(-1)){let r=n.before();if(qr(e.doc,r))return t&&t(e.tr.split(r).scrollIntoView()),!0}let r=n.blockRange(),i=r&&Fr(r);return i!=null&&(t&&t(e.tr.lift(r,i).scrollIntoView()),!0)};function Zl(e){return(t,n)=>{if(t.selection instanceof X&&t.selection.node.isBlock){let{$from:e}=t.selection;return!e.parentOffset||!qr(t.doc,e.pos)?!1:(n&&n(t.tr.split(e.pos).scrollIntoView()),!0)}if(!t.selection.$from.depth)return!1;let r=t.tr;!t.selection.empty&&(t.selection instanceof Y||t.selection instanceof Oi)&&r.deleteSelection();let{$from:i}=r.selection,a=r.steps.length,o=[],s,c,l=!1,u=!1;for(let t=i.depth;;t--)if(i.node(t).isBlock){l=i.end(t)==i.pos+(i.depth-t),u=i.start(t)==i.pos-(i.depth-t),c=ql(i.node(t-1).contentMatchAt(i.indexAfter(t-1)));let n=e&&e(i.parent,l,i);o.unshift(n||(l&&c?{type:c}:null)),s=t;break}else{if(t==1)return!1;o.unshift(null)}let d=i.pos,f=qr(r.doc,d,o.length,o);if(f||=(o[0]=c?{type:c}:null,qr(r.doc,d,o.length,o)),!f)return!1;if(r.split(d,o.length,o),!l&&u&&i.node(s).type!=c){let e=r.mapping.slice(a),t=e.map(i.before(s)),n=r.doc.resolve(t);c&&i.node(s-1).canReplaceWith(n.index(),n.index()+1,c)&&r.setNodeMarkup(e.map(i.before(s)),c)}return n&&n(r.scrollIntoView()),!0}}let Ql=Zl(),$l=(e,t)=>{let{$from:n,to:r}=e.selection,i,a=n.sharedDepth(r);return a!=0&&(i=n.before(a),t&&t(e.tr.setSelection(X.create(e.doc,i))),!0)},eu=(e,t)=>(t&&t(e.tr.setSelection(new Oi(e.doc))),!0);function tu(e,t,n){let r=t.nodeBefore,i=t.nodeAfter,a=t.index();return!r||!i||!r.type.compatibleContent(i.type)?!1:!r.content.size&&t.parent.canReplace(a-1,a)?(n&&n(e.tr.delete(t.pos-r.nodeSize,t.pos).scrollIntoView()),!0):!t.parent.canReplace(a,a+1)||!(i.isTextblock||Yr(e.doc,t.pos))?!1:(n&&n(e.tr.join(t.pos).scrollIntoView()),!0)}function nu(e,t,n,r){let i=t.nodeBefore,a=t.nodeAfter,o,s,c=i.type.spec.isolating||a.type.spec.isolating;if(!c&&tu(e,t,n))return!0;let l=!c&&t.parent.canReplace(t.index(),t.index()+1);if(l&&(o=(s=i.contentMatchAt(i.childCount)).findWrapping(a.type))&&s.matchType(o[0]||a.type).validEnd){if(n){let r=t.pos+a.nodeSize,s=K.empty;for(let e=o.length-1;e>=0;e--)s=K.from(o[e].create(null,s));s=K.from(i.copy(s));let c=e.tr.step(new kr(t.pos-1,r,t.pos,r,new q(s,1,0),o.length,!0)),l=c.doc.resolve(r+2*o.length);l.nodeAfter&&l.nodeAfter.type==i.type&&Yr(c.doc,l.pos)&&c.join(l.pos),n(c.scrollIntoView())}return!0}let u=a.type.spec.isolating||r>0&&c?null:J.findFrom(t,1),d=u&&u.$from.blockRange(u.$to),f=d&&Fr(d);if(f!=null&&f>=t.depth)return n&&n(e.tr.lift(d,f).scrollIntoView()),!0;if(l&&Il(a,`start`,!0)&&Il(i,`end`)){let r=i,o=[];for(;o.push(r),!r.isTextblock;)r=r.lastChild;let s=a,c=1;for(;!s.isTextblock;s=s.firstChild)c++;if(r.canReplace(r.childCount,r.childCount,s.content)){if(n){let r=K.empty;for(let e=o.length-1;e>=0;e--)r=K.from(o[e].copy(r));n(e.tr.step(new kr(t.pos-o.length,t.pos+a.nodeSize,t.pos+c,t.pos+a.nodeSize-c,new q(r,o.length,0),0,!0)).scrollIntoView())}return!0}}return!1}function ru(e){return function(t,n){let r=t.selection,i=e<0?r.$from:r.$to,a=i.depth;for(;i.node(a).isInline;){if(!a)return!1;a--}return i.node(a).isTextblock?(n&&n(t.tr.setSelection(Y.create(t.doc,e<0?i.start(a):i.end(a)))),!0):!1}}let iu=ru(-1),au=ru(1);function ou(e,t=null){return function(n,r){let{$from:i,$to:a}=n.selection,o=i.blockRange(a),s=o&&Lr(o,e,t);return s?(r&&r(n.tr.wrap(o,s).scrollIntoView()),!0):!1}}function su(e,t=null){return function(n,r){let i=!1;for(let r=0;r<n.selection.ranges.length&&!i;r++){let{$from:{pos:a},$to:{pos:o}}=n.selection.ranges[r];n.doc.nodesBetween(a,o,(r,a)=>{if(i)return!1;if(r.isTextblock&&!r.hasMarkup(e,t)){if(r.type==e)i=!0;else{let t=n.doc.resolve(a),r=t.index();i=t.parent.canReplaceWith(r,r+1,e)}}})}if(!i)return!1;if(r){let i=n.tr;for(let r=0;r<n.selection.ranges.length;r++){let{$from:{pos:a},$to:{pos:o}}=n.selection.ranges[r];i.setBlockType(a,o,e,t)}r(i.scrollIntoView())}return!0}}function cu(...e){return function(t,n,r){for(let i=0;i<e.length;i++)if(e[i](t,n,r))return!0;return!1}}let lu=cu(Al,Ml,Ll),uu=cu(Al,Bl,Vl),du={Enter:cu(Kl,Yl,Xl,Ql),"Mod-Enter":Jl,Backspace:lu,"Mod-Backspace":lu,"Shift-Backspace":lu,Delete:uu,"Mod-Delete":uu,"Mod-a":eu},fu={"Ctrl-h":du.Backspace,"Alt-Backspace":du[`Mod-Backspace`],"Ctrl-d":du.Delete,"Ctrl-Alt-Backspace":du[`Mod-Delete`],"Alt-Delete":du[`Mod-Delete`],"Alt-d":du[`Mod-Delete`],"Ctrl-a":iu,"Ctrl-e":au};for(let e in du)fu[e]=du[e];typeof navigator<`u`?/Mac|iP(hone|[oa]d)/.test(navigator.platform):typeof os<`u`&&os.platform&&os.platform();function pu(e,t=null){return function(n,r){let{$from:i,$to:a}=n.selection,o=i.blockRange(a);if(!o)return!1;let s=r?n.tr:null;return mu(s,o,e,t)?(r&&r(s.scrollIntoView()),!0):!1}}function mu(e,t,n,r=null){let i=!1,a=t,o=t.$from.doc;if(t.depth>=2&&t.$from.node(t.depth-1).type.compatibleContent(n)&&t.startIndex==0){if(t.$from.index(t.depth-1)==0)return!1;let e=o.resolve(t.start-2);a=new fn(e,e,t.depth),t.endIndex<t.parent.childCount&&(t=new fn(t.$from,o.resolve(t.$to.end(t.depth)),t.depth)),i=!0}let s=Lr(a,n,r,t);return s?(e&&hu(e,t,s,i,n),!0):!1}function hu(e,t,n,r,i){let a=K.empty;for(let e=n.length-1;e>=0;e--)a=K.from(n[e].type.create(n[e].attrs,a));e.step(new kr(t.start-(r?2:0),t.end,t.start,t.end,new q(a,0,0),n.length,!0));let o=0;for(let e=0;e<n.length;e++)n[e].type==i&&(o=e+1);let s=n.length-o,c=t.start+n.length-(r?2:0),l=t.parent;for(let n=t.startIndex,r=t.endIndex,i=!0;n<r;n++,i=!1)!i&&s&&qr(e.doc,c,s)&&(e.split(c,s),c+=2*s),c+=l.child(n).nodeSize;return e}function gu(e,t){return e instanceof In?t==e:e.indexOf(t)>-1}function _u(e){return function(t,n){let{$from:r,$to:i}=t.selection,a=r.blockRange(i,t=>t.childCount>0&&gu(e,t.firstChild.type));return a?n?gu(e,r.node(a.depth-1).type)?vu(t,n,a):yu(t,n,a):!0:!1}}function vu(e,t,n){let r=e.tr,i=n.end,a=n.$to.end(n.depth),o=n.parent.child(n.endIndex-1).type;i<a&&(r.step(new kr(i-1,a,i,a,new q(K.from(o.create(null,n.parent.copy())),1,0),1,!0)),n=new fn(r.doc.resolve(n.$from.pos),r.doc.resolve(a),n.depth));let s=Fr(n);if(s==null)return!1;r.lift(n,s);let c=r.doc.resolve(r.mapping.map(i,-1)-1);return Yr(r.doc,c.pos)&&c.nodeBefore.type==c.nodeAfter.type&&r.join(c.pos),t(r.scrollIntoView()),!0}function yu(e,t,n){let r=e.tr,i=n.parent;for(let e=n.end,t=n.endIndex-1,a=n.startIndex;t>a;t--)e-=i.child(t).nodeSize,r.delete(e-1,e+1);let a=r.doc.resolve(n.start),o=a.nodeAfter;if(r.mapping.map(n.end)!=n.start+a.nodeAfter.nodeSize)return!1;let s=n.startIndex==0,c=n.endIndex==i.childCount,l=a.node(-1),u=a.index(-1);if(!l.canReplace(u+ +!s,u+1,o.content.append(c?K.empty:K.from(i))))return!1;let d=a.pos,f=d+o.nodeSize;return r.step(new kr(d-+!!s,f+ +!!c,d+1,f-1,new q((s?K.empty:K.from(i.copy(K.empty))).append(c?K.empty:K.from(i.copy(K.empty))),+!s,+!c),+!s)),t(r.scrollIntoView()),!0}function bu(e){return function(t,n){let{$from:r,$to:i}=t.selection,a=r.blockRange(i,t=>t.childCount>0&&gu(e,t.firstChild.type));if(!a)return!1;let o=a.startIndex;if(o==0)return!1;let s=a.parent,c=s.child(o-1);if(!gu(e,c.type))return!1;if(n){let e=c.lastChild&&c.lastChild.type==s.type,r=K.from(e?c.lastChild.lastChild.type.create():null),i=new q(K.from(c.type.create(null,K.from(s.type.create(null,r)))),e?3:1,0),o=a.start,l=a.end;n(t.tr.step(new kr(o-(e?3:1),l,o,l,i,1,!0)).scrollIntoView())}return!0}}function xu(e){let{state:t,transaction:n}=e,{selection:r}=n,{doc:i}=n,{storedMarks:a}=n;return{...t,apply:t.apply.bind(t),applyTransaction:t.applyTransaction.bind(t),plugins:t.plugins,schema:t.schema,reconfigure:t.reconfigure.bind(t),toJSON:t.toJSON.bind(t),get storedMarks(){return a},get selection(){return r},get doc(){return i},get tr(){return r=n.selection,i=n.doc,a=n.storedMarks,n}}}var Su=class{constructor(e){this.editor=e.editor,this.rawCommands=this.editor.extensionManager.commands,this.customState=e.state}get hasCustomState(){return!!this.customState}get state(){return this.customState||this.editor.state}get commands(){let{rawCommands:e,editor:t,state:n}=this,{view:r}=t,{tr:i}=n,a=this.buildProps(i);return Object.fromEntries(Object.entries(e).map(([e,t])=>[e,(...e)=>{let n=t(...e)(a);return!i.getMeta(`preventDispatch`)&&!this.hasCustomState&&r.dispatch(i),n}]))}get chain(){return()=>this.createChain()}get can(){return()=>this.createCan()}createChain(e,t=!0){let{rawCommands:n,editor:r,state:i}=this,{view:a}=r,o=[],s=!!e,c=e||i.tr,l=()=>(!s&&t&&!c.getMeta(`preventDispatch`)&&!this.hasCustomState&&a.dispatch(c),o.every(e=>e===!0)),u={...Object.fromEntries(Object.entries(n).map(([e,n])=>[e,(...e)=>{let r=this.buildProps(c,t),i=n(...e)(r);return o.push(i),u}])),run:l};return u}createCan(e){let{rawCommands:t,state:n}=this,r=e||n.tr,i=this.buildProps(r,!1);return{...Object.fromEntries(Object.entries(t).map(([e,t])=>[e,(...e)=>t(...e)({...i,dispatch:void 0})])),chain:()=>this.createChain(r,!1)}}buildProps(e,t=!0){let{rawCommands:n,editor:r,state:i}=this,{view:a}=r,o={tr:e,editor:r,view:a,state:xu({state:i,transaction:e}),dispatch:t?()=>void 0:void 0,chain:()=>this.createChain(e,t),can:()=>this.createCan(e),get commands(){return Object.fromEntries(Object.entries(n).map(([e,t])=>[e,(...e)=>t(...e)(o)]))}};return o}},Cu=class{constructor(){this.callbacks={}}on(e,t){return this.callbacks[e]||(this.callbacks[e]=[]),this.callbacks[e].push(t),this}emit(e,...t){let n=this.callbacks[e];return n&&n.forEach(e=>e.apply(this,t)),this}off(e,t){let n=this.callbacks[e];return n&&(t?this.callbacks[e]=n.filter(e=>e!==t):delete this.callbacks[e]),this}once(e,t){let n=(...r)=>{this.off(e,n),t.apply(this,r)};return this.on(e,n)}removeAllListeners(){this.callbacks={}}};function Q(e,t,n){return e.config[t]===void 0&&e.parent?Q(e.parent,t,n):typeof e.config[t]==`function`?e.config[t].bind({...n,parent:e.parent?Q(e.parent,t,n):null}):e.config[t]}function wu(e){return{baseExtensions:e.filter(e=>e.type===`extension`),nodeExtensions:e.filter(e=>e.type===`node`),markExtensions:e.filter(e=>e.type===`mark`)}}function Tu(e){let t=[],{nodeExtensions:n,markExtensions:r}=wu(e),i=[...n,...r],a={default:null,rendered:!0,renderHTML:null,parseHTML:null,keepOnSplit:!0,isRequired:!1};return e.forEach(e=>{let n=Q(e,`addGlobalAttributes`,{name:e.name,options:e.options,storage:e.storage,extensions:i});n&&n().forEach(e=>{e.types.forEach(n=>{Object.entries(e.attributes).forEach(([e,r])=>{t.push({type:n,name:e,attribute:{...a,...r}})})})})}),i.forEach(e=>{let n=Q(e,`addAttributes`,{name:e.name,options:e.options,storage:e.storage});if(!n)return;let r=n();Object.entries(r).forEach(([n,r])=>{let i={...a,...r};typeof i?.default==`function`&&(i.default=i.default()),i?.isRequired&&i?.default===void 0&&delete i.default,t.push({type:e.name,name:n,attribute:i})})}),t}function Eu(e,t){if(typeof e==`string`){if(!t.nodes[e])throw Error(`There is no node type named '${e}'. Maybe you forgot to add the extension?`);return t.nodes[e]}return e}function Du(...e){return e.filter(e=>!!e).reduce((e,t)=>{let n={...e};return Object.entries(t).forEach(([e,t])=>{if(e===`__proto__`)Object.defineProperty(n,e,{configurable:!0,enumerable:!0,value:t,writable:!0});else if(!n[e])n[e]=t;else if(e===`class`){let r=t?String(t).split(` `):[],i=n[e]?n[e].split(` `):[],a=r.filter(e=>!i.includes(e));n[e]=[...i,...a].join(` `)}else if(e===`style`){let r=t?t.split(`;`).map(e=>e.trim()).filter(Boolean):[],i=n[e]?n[e].split(`;`).map(e=>e.trim()).filter(Boolean):[],a=new Map;i.forEach(e=>{let[t,n]=e.split(`:`).map(e=>e.trim());a.set(t,n)}),r.forEach(e=>{let[t,n]=e.split(`:`).map(e=>e.trim());a.set(t,n)}),n[e]=Array.from(a.entries()).map(([e,t])=>`${e}: ${t}`).join(`; `)}else n[e]=t}),n},{})}function Ou(e,t){return t.filter(t=>t.type===e.type.name).filter(e=>e.attribute.rendered).map(t=>t.attribute.renderHTML?t.attribute.renderHTML(e.attrs)||{}:{[t.name]:e.attrs[t.name]}).reduce((e,t)=>Du(e,t),{})}function ku(e){return typeof e==`function`}function Au(e,t=void 0,...n){return ku(e)?t?e.bind(t)(...n):e(...n):e}function ju(e={}){return Object.keys(e).length===0&&e.constructor===Object}function Mu(e){return typeof e==`string`?e.match(/^[+-]?(?:\d*\.)?\d+$/)?Number(e):e===`true`||e!==`false`&&e:e}function Nu(e,t){return`style`in e?e:{...e,getAttrs:n=>{let r=e.getAttrs?e.getAttrs(n):e.attrs;if(r===!1)return!1;let i=t.reduce((e,t)=>{let r=t.attribute.parseHTML?t.attribute.parseHTML(n):Mu(n.getAttribute(t.name));return r==null?e:{...e,[t.name]:r}},{});return{...r,...i}}}}function Pu(e){return Object.fromEntries(Object.entries(e).filter(([e,t])=>e===`attrs`&&ju(t)?!1:t!=null))}function Fu(e,t){let n=Tu(e),{nodeExtensions:r,markExtensions:i}=wu(e);return new Vn({topNode:r.find(e=>Q(e,`topNode`))?.name,nodes:Object.fromEntries(r.map(r=>{let i=n.filter(e=>e.type===r.name),a={name:r.name,options:r.options,storage:r.storage,editor:t},o=Pu({...e.reduce((e,t)=>{let n=Q(t,`extendNodeSchema`,a);return{...e,...n?n(r):{}}},{}),content:Au(Q(r,`content`,a)),marks:Au(Q(r,`marks`,a)),group:Au(Q(r,`group`,a)),inline:Au(Q(r,`inline`,a)),atom:Au(Q(r,`atom`,a)),selectable:Au(Q(r,`selectable`,a)),draggable:Au(Q(r,`draggable`,a)),code:Au(Q(r,`code`,a)),whitespace:Au(Q(r,`whitespace`,a)),linebreakReplacement:Au(Q(r,`linebreakReplacement`,a)),defining:Au(Q(r,`defining`,a)),isolating:Au(Q(r,`isolating`,a)),attrs:Object.fromEntries(i.map(e=>[e.name,{default:e?.attribute?.default}]))}),s=Au(Q(r,`parseHTML`,a));s&&(o.parseDOM=s.map(e=>Nu(e,i)));let c=Q(r,`renderHTML`,a);c&&(o.toDOM=e=>c({node:e,HTMLAttributes:Ou(e,i)}));let l=Q(r,`renderText`,a);return l&&(o.toText=l),[r.name,o]})),marks:Object.fromEntries(i.map(r=>{let i=n.filter(e=>e.type===r.name),a={name:r.name,options:r.options,storage:r.storage,editor:t},o=Pu({...e.reduce((e,t)=>{let n=Q(t,`extendMarkSchema`,a);return{...e,...n?n(r):{}}},{}),inclusive:Au(Q(r,`inclusive`,a)),excludes:Au(Q(r,`excludes`,a)),group:Au(Q(r,`group`,a)),spanning:Au(Q(r,`spanning`,a)),code:Au(Q(r,`code`,a)),attrs:Object.fromEntries(i.map(e=>[e.name,{default:e?.attribute?.default}]))}),s=Au(Q(r,`parseHTML`,a));s&&(o.parseDOM=s.map(e=>Nu(e,i)));let c=Q(r,`renderHTML`,a);return c&&(o.toDOM=e=>c({mark:e,HTMLAttributes:Ou(e,i)})),[r.name,o]}))})}function Iu(e,t){return t.nodes[e]||t.marks[e]||null}function Lu(e,t){return Array.isArray(t)?t.some(t=>(typeof t==`string`?t:t.name)===e.name):t}function Ru(e,t){let n=nr.fromSchema(t).serializeFragment(e),r=document.implementation.createHTMLDocument().createElement(`div`);return r.appendChild(n),r.innerHTML}let zu=(e,t=500)=>{let n=``,r=e.parentOffset;return e.parent.nodesBetween(Math.max(0,r-t),r,(e,t,i,a)=>{var o;let s=(o=e.type.spec).toText?.call(o,{node:e,pos:t,parent:i,index:a})||e.textContent||`%leaf%`;n+=e.isAtom&&!e.isText?s:s.slice(0,Math.max(0,r-t))}),n};function Bu(e){return Object.prototype.toString.call(e)===`[object RegExp]`}var Vu=class{constructor(e){this.find=e.find,this.handler=e.handler}};let Hu=(e,t)=>{if(Bu(t))return t.exec(e);let n=t(e);if(!n)return null;let r=[n.text];return r.index=n.index,r.input=e,r.data=n.data,n.replaceWith&&(n.text.includes(n.replaceWith)||console.warn(`[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".`),r.push(n.replaceWith)),r};function Uu(e){let{editor:t,from:n,to:r,text:i,rules:a,plugin:o}=e,{view:s}=t;if(s.composing)return!1;let c=s.state.doc.resolve(n);if(c.parent.type.spec.code||(c.nodeBefore||c.nodeAfter)?.marks.find(e=>e.type.spec.code))return!1;let l=!1,u=zu(c)+i;return a.forEach(e=>{if(l)return;let a=Hu(u,e.find);if(!a)return;let c=s.state.tr,d=xu({state:s.state,transaction:c}),f={from:n-(a[0].length-i.length),to:r},{commands:p,chain:m,can:h}=new Su({editor:t,state:d});e.handler({state:d,range:f,match:a,commands:p,chain:m,can:h})!==null&&c.steps.length&&(c.setMeta(o,{transform:c,from:n,to:r,text:i}),s.dispatch(c),l=!0)}),l}function Wu(e){let{editor:t,rules:n}=e,r=new zi({state:{init(){return null},apply(e,i,a){let o=e.getMeta(r);if(o)return o;let s=e.getMeta(`applyInputRules`);return s&&setTimeout(()=>{let{text:e}=s;e=typeof e==`string`?e:Ru(K.from(e),a.schema);let{from:i}=s,o=i+e.length;Uu({editor:t,from:i,to:o,text:e,rules:n,plugin:r})}),e.selectionSet||e.docChanged?null:i}},props:{handleTextInput(e,i,a,o){return Uu({editor:t,from:i,to:a,text:o,rules:n,plugin:r})},handleDOMEvents:{compositionend:e=>(setTimeout(()=>{let{$cursor:i}=e.state.selection;i&&Uu({editor:t,from:i.pos,to:i.pos,text:``,rules:n,plugin:r})}),!1)},handleKeyDown(e,i){if(i.key!==`Enter`)return!1;let{$cursor:a}=e.state.selection;return a?Uu({editor:t,from:a.pos,to:a.pos,text:`
`,rules:n,plugin:r}):!1}},isInputRules:!0});return r}function Gu(e){return Object.prototype.toString.call(e).slice(8,-1)}function Ku(e){return Gu(e)===`Object`&&e.constructor===Object&&Object.getPrototypeOf(e)===Object.prototype}function qu(e,t){let n={...e};return Ku(e)&&Ku(t)&&Object.keys(t).forEach(r=>{Ku(t[r])&&Ku(e[r])?n[r]=qu(e[r],t[r]):n[r]=t[r]}),n}var Ju=class e{constructor(e={}){this.type=`mark`,this.name=`mark`,this.parent=null,this.child=null,this.config={name:this.name,defaultOptions:{}},this.config={...this.config,...e},this.name=this.config.name,e.defaultOptions&&Object.keys(e.defaultOptions).length>0&&console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`),this.options=this.config.defaultOptions,this.config.addOptions&&(this.options=Au(Q(this,`addOptions`,{name:this.name}))),this.storage=Au(Q(this,`addStorage`,{name:this.name,options:this.options}))||{}}static create(t={}){return new e(t)}configure(e={}){let t=this.extend({...this.config,addOptions:()=>qu(this.options,e)});return t.name=this.name,t.parent=this.parent,t}extend(t={}){let n=new e(t);return n.parent=this,this.child=n,n.name=t.name?t.name:n.parent.name,t.defaultOptions&&Object.keys(t.defaultOptions).length>0&&console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${n.name}".`),n.options=Au(Q(n,`addOptions`,{name:n.name})),n.storage=Au(Q(n,`addStorage`,{name:n.name,options:n.options})),n}static handleExit({editor:e,mark:t}){let{tr:n}=e.state,r=e.state.selection.$from;if(r.pos===r.end()){let i=r.marks();if(!i.find(e=>e?.type.name===t.name))return!1;let a=i.find(e=>e?.type.name===t.name);return a&&n.removeStoredMark(a),n.insertText(` `,r.pos),e.view.dispatch(n),!0}return!1}};function Yu(e){return typeof e==`number`}var Xu=class{constructor(e){this.find=e.find,this.handler=e.handler}};let Zu=(e,t,n)=>{if(Bu(t))return[...e.matchAll(t)];let r=t(e,n);return r?r.map(t=>{let n=[t.text];return n.index=t.index,n.input=e,n.data=t.data,t.replaceWith&&(t.text.includes(t.replaceWith)||console.warn(`[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".`),n.push(t.replaceWith)),n}):[]};function Qu(e){let{editor:t,state:n,from:r,to:i,rule:a,pasteEvent:o,dropEvent:s}=e,{commands:c,chain:l,can:u}=new Su({editor:t,state:n}),d=[];return n.doc.nodesBetween(r,i,(e,t)=>{if(!e.isTextblock||e.type.spec.code)return;let f=Math.max(r,t),p=Math.min(i,t+e.content.size),m=e.textBetween(f-t,p-t,void 0,`￼`);Zu(m,a.find,o).forEach(e=>{if(e.index===void 0)return;let t=f+e.index+1,r=t+e[0].length,i={from:n.tr.mapping.map(t),to:n.tr.mapping.map(r)},p=a.handler({state:n,range:i,match:e,commands:c,chain:l,can:u,pasteEvent:o,dropEvent:s});d.push(p)})}),d.every(e=>e!==null)}let $u=null,ed=e=>{var t;let n=new ClipboardEvent(`paste`,{clipboardData:new DataTransfer});return(t=n.clipboardData)==null||t.setData(`text/html`,e),n};function td(e){let{editor:t,rules:n}=e,r=null,i=!1,a=!1,o=typeof ClipboardEvent<`u`?new ClipboardEvent(`paste`):null,s;try{s=typeof DragEvent<`u`?new DragEvent(`drop`):null}catch{s=null}let c=({state:e,from:n,to:r,rule:i,pasteEvt:a})=>{let c=e.tr,l=xu({state:e,transaction:c});if(Qu({editor:t,state:l,from:Math.max(n-1,0),to:r.b-1,rule:i,pasteEvent:a,dropEvent:s})&&c.steps.length){try{s=typeof DragEvent<`u`?new DragEvent(`drop`):null}catch{s=null}return o=typeof ClipboardEvent<`u`?new ClipboardEvent(`paste`):null,c}};return n.map(e=>new zi({view(e){let n=n=>{r=e.dom.parentElement?.contains(n.target)?e.dom.parentElement:null,r&&($u=t)},i=()=>{$u&&=null};return window.addEventListener(`dragstart`,n),window.addEventListener(`dragend`,i),{destroy(){window.removeEventListener(`dragstart`,n),window.removeEventListener(`dragend`,i)}}},props:{handleDOMEvents:{drop:(e,t)=>{if(a=r===e.dom.parentElement,s=t,!a){let e=$u;e?.isEditable&&setTimeout(()=>{let t=e.state.selection;t&&e.commands.deleteRange({from:t.from,to:t.to})},10)}return!1},paste:(e,t)=>{let n=t.clipboardData?.getData(`text/html`);return o=t,i=!!n?.includes(`data-pm-slice`),!1}}},appendTransaction:(t,n,r)=>{let s=t[0],l=s.getMeta(`uiEvent`)===`paste`&&!i,u=s.getMeta(`uiEvent`)===`drop`&&!a,d=s.getMeta(`applyPasteRules`),f=!!d;if(!l&&!u&&!f)return;if(f){let{text:t}=d;t=typeof t==`string`?t:Ru(K.from(t),r.schema);let{from:n}=d,i=n+t.length,a=ed(t);return c({rule:e,state:r,from:n,to:{b:i},pasteEvt:a})}let p=n.doc.content.findDiffStart(r.doc.content),m=n.doc.content.findDiffEnd(r.doc.content);if(Yu(p)&&m&&p!==m.b)return c({rule:e,state:r,from:p,to:m,pasteEvt:o})}}))}function nd(e){let t=e.filter((t,n)=>e.indexOf(t)!==n);return Array.from(new Set(t))}var rd=class e{constructor(t,n){this.splittableMarks=[],this.editor=n,this.extensions=e.resolve(t),this.schema=Fu(this.extensions,n),this.setupExtensions()}static resolve(t){let n=e.sort(e.flatten(t)),r=nd(n.map(e=>e.name));return r.length&&console.warn(`[tiptap warn]: Duplicate extension names found: [${r.map(e=>`'${e}'`).join(`, `)}]. This can lead to issues.`),n}static flatten(e){return e.map(e=>{let t=Q(e,`addExtensions`,{name:e.name,options:e.options,storage:e.storage});return t?[e,...this.flatten(t())]:e}).flat(10)}static sort(e){return e.sort((e,t)=>{let n=Q(e,`priority`)||100,r=Q(t,`priority`)||100;return n>r?-1:+(n<r)})}get commands(){return this.extensions.reduce((e,t)=>{let n=Q(t,`addCommands`,{name:t.name,options:t.options,storage:t.storage,editor:this.editor,type:Iu(t.name,this.schema)});return n?{...e,...n()}:e},{})}get plugins(){let{editor:t}=this,n=e.sort([...this.extensions].reverse()),r=[],i=[],a=n.map(e=>{let n={name:e.name,options:e.options,storage:e.storage,editor:t,type:Iu(e.name,this.schema)},a=[],o=Q(e,`addKeyboardShortcuts`,n),s={};if(e.type===`mark`&&Q(e,`exitable`,n)&&(s.ArrowRight=()=>Ju.handleExit({editor:t,mark:e})),o){let e=Object.fromEntries(Object.entries(o()).map(([e,n])=>[e,()=>n({editor:t})]));s={...s,...e}}let c=Ol(s);a.push(c);let l=Q(e,`addInputRules`,n);Lu(e,t.options.enableInputRules)&&l&&r.push(...l());let u=Q(e,`addPasteRules`,n);Lu(e,t.options.enablePasteRules)&&u&&i.push(...u());let d=Q(e,`addProseMirrorPlugins`,n);if(d){let e=d();a.push(...e)}return a}).flat();return[Wu({editor:t,rules:r}),...td({editor:t,rules:i}),...a]}get attributes(){return Tu(this.extensions)}get nodeViews(){let{editor:e}=this,{nodeExtensions:t}=wu(this.extensions);return Object.fromEntries(t.filter(e=>!!Q(e,`addNodeView`)).map(t=>{let n=this.attributes.filter(e=>e.type===t.name),r=Q(t,`addNodeView`,{name:t.name,options:t.options,storage:t.storage,editor:e,type:Eu(t.name,this.schema)});return r?[t.name,(i,a,o,s,c)=>{let l=Ou(i,n);return r()({node:i,view:a,getPos:o,decorations:s,innerDecorations:c,editor:e,extension:t,HTMLAttributes:l})}]:[]}))}setupExtensions(){this.extensions.forEach(e=>{this.editor.extensionStorage[e.name]=e.storage;let t={name:e.name,options:e.options,storage:e.storage,editor:this.editor,type:Iu(e.name,this.schema)};e.type===`mark`&&(Au(Q(e,`keepOnSplit`,t))??!0)&&this.splittableMarks.push(e.name);let n=Q(e,`onBeforeCreate`,t),r=Q(e,`onCreate`,t),i=Q(e,`onUpdate`,t),a=Q(e,`onSelectionUpdate`,t),o=Q(e,`onTransaction`,t),s=Q(e,`onFocus`,t),c=Q(e,`onBlur`,t),l=Q(e,`onDestroy`,t);n&&this.editor.on(`beforeCreate`,n),r&&this.editor.on(`create`,r),i&&this.editor.on(`update`,i),a&&this.editor.on(`selectionUpdate`,a),o&&this.editor.on(`transaction`,o),s&&this.editor.on(`focus`,s),c&&this.editor.on(`blur`,c),l&&this.editor.on(`destroy`,l)})}},id=class e{constructor(e={}){this.type=`extension`,this.name=`extension`,this.parent=null,this.child=null,this.config={name:this.name,defaultOptions:{}},this.config={...this.config,...e},this.name=this.config.name,e.defaultOptions&&Object.keys(e.defaultOptions).length>0&&console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`),this.options=this.config.defaultOptions,this.config.addOptions&&(this.options=Au(Q(this,`addOptions`,{name:this.name}))),this.storage=Au(Q(this,`addStorage`,{name:this.name,options:this.options}))||{}}static create(t={}){return new e(t)}configure(e={}){let t=this.extend({...this.config,addOptions:()=>qu(this.options,e)});return t.name=this.name,t.parent=this.parent,t}extend(t={}){let n=new e({...this.config,...t});return n.parent=this,this.child=n,n.name=t.name?t.name:n.parent.name,t.defaultOptions&&Object.keys(t.defaultOptions).length>0&&console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${n.name}".`),n.options=Au(Q(n,`addOptions`,{name:n.name})),n.storage=Au(Q(n,`addStorage`,{name:n.name,options:n.options})),n}};function ad(e,t,n){let{from:r,to:i}=t,{blockSeparator:a=`

`,textSerializers:o={}}=n||{},s=``;return e.nodesBetween(r,i,(e,n,c,l)=>{e.isBlock&&n>r&&(s+=a);let u=o?.[e.type.name];if(u)return c&&(s+=u({node:e,pos:n,parent:c,index:l,range:t})),!1;e.isText&&(s+=(e?.text)?.slice(Math.max(r,n)-n,i-n))}),s}function od(e){return Object.fromEntries(Object.entries(e.nodes).filter(([,e])=>e.spec.toText).map(([e,t])=>[e,t.spec.toText]))}let sd=id.create({name:`clipboardTextSerializer`,addOptions(){return{blockSeparator:void 0}},addProseMirrorPlugins(){return[new zi({key:new Hi(`clipboardTextSerializer`),props:{clipboardTextSerializer:()=>{let{editor:e}=this,{state:t,schema:n}=e,{doc:r,selection:i}=t,{ranges:a}=i,o=Math.min(...a.map(e=>e.$from.pos)),s=Math.max(...a.map(e=>e.$to.pos)),c=od(n);return ad(r,{from:o,to:s},{...this.options.blockSeparator===void 0?{}:{blockSeparator:this.options.blockSeparator},textSerializers:c})}}})]}}),cd=()=>({editor:e,view:t})=>(requestAnimationFrame(()=>{var n;e.isDestroyed||(t.dom.blur(),(n=window==null?void 0:window.getSelection())==null||n.removeAllRanges())}),!0),ld=(e=!1)=>({commands:t})=>t.setContent(``,e),ud=()=>({state:e,tr:t,dispatch:n})=>{let{selection:r}=t,{ranges:i}=r;return n&&i.forEach(({$from:n,$to:r})=>{e.doc.nodesBetween(n.pos,r.pos,(e,n)=>{if(e.type.isText)return;let{doc:r,mapping:i}=t,a=r.resolve(i.map(n)),o=r.resolve(i.map(n+e.nodeSize)),s=a.blockRange(o);if(!s)return;let c=Fr(s);if(e.type.isTextblock){let{defaultType:e}=a.parent.contentMatchAt(a.index());t.setNodeMarkup(s.start,e)}(c||c===0)&&t.lift(s,c)})}),!0},dd=e=>t=>e(t),fd=()=>({state:e,dispatch:t})=>Yl(e,t),pd=(e,t)=>({editor:n,tr:r})=>{let{state:i}=n,a=i.doc.slice(e.from,e.to);r.deleteRange(e.from,e.to);let o=r.mapping.map(t);return r.insert(o,a.content),r.setSelection(new Y(r.doc.resolve(Math.max(o-1,0)))),!0},md=()=>({tr:e,dispatch:t})=>{let{selection:n}=e,r=n.$anchor.node();if(r.content.size>0)return!1;let i=e.selection.$anchor;for(let n=i.depth;n>0;--n)if(i.node(n).type===r.type){if(t){let t=i.before(n),r=i.after(n);e.delete(t,r).scrollIntoView()}return!0}return!1},hd=e=>({tr:t,state:n,dispatch:r})=>{let i=Eu(e,n.schema),a=t.selection.$anchor;for(let e=a.depth;e>0;--e)if(a.node(e).type===i){if(r){let n=a.before(e),r=a.after(e);t.delete(n,r).scrollIntoView()}return!0}return!1},gd=e=>({tr:t,dispatch:n})=>{let{from:r,to:i}=e;return n&&t.delete(r,i),!0},_d=()=>({state:e,dispatch:t})=>Al(e,t),vd=()=>({commands:e})=>e.keyboardShortcut(`Enter`),yd=()=>({state:e,dispatch:t})=>Jl(e,t);function bd(e,t,n={strict:!0}){let r=Object.keys(t);return!r.length||r.every(r=>n.strict?t[r]===e[r]:Bu(t[r])?t[r].test(e[r]):t[r]===e[r])}function xd(e,t,n={}){return e.find(e=>e.type===t&&bd(Object.fromEntries(Object.keys(n).map(t=>[t,e.attrs[t]])),n))}function Sd(e,t,n={}){return!!xd(e,t,n)}function Cd(e,t,n){if(!e||!t)return;let r=e.parent.childAfter(e.parentOffset);if(r.node&&r.node.marks.some(e=>e.type===t)||(r=e.parent.childBefore(e.parentOffset)),!r.node||!r.node.marks.some(e=>e.type===t)||(n||=r.node.marks[0]?.attrs,!xd([...r.node.marks],t,n)))return;let i=r.index,a=e.start()+r.offset,o=i+1,s=a+r.node.nodeSize;for(;i>0&&Sd([...e.parent.child(i-1).marks],t,n);)--i,a-=e.parent.child(i).nodeSize;for(;o<e.parent.childCount&&Sd([...e.parent.child(o).marks],t,n);)s+=e.parent.child(o).nodeSize,o+=1;return{from:a,to:s}}function wd(e,t){if(typeof e==`string`){if(!t.marks[e])throw Error(`There is no mark type named '${e}'. Maybe you forgot to add the extension?`);return t.marks[e]}return e}let Td=(e,t={})=>({tr:n,state:r,dispatch:i})=>{let a=wd(e,r.schema),{doc:o,selection:s}=n,{$from:c,from:l,to:u}=s;if(i){let e=Cd(c,a,t);if(e&&e.from<=l&&e.to>=u){let t=Y.create(o,e.from,e.to);n.setSelection(t)}}return!0},Ed=e=>t=>{let n=typeof e==`function`?e(t):e;for(let e=0;e<n.length;e+=1)if(n[e](t))return!0;return!1};function Dd(e){return e instanceof Y}function Od(e=0,t=0,n=0){return Math.min(Math.max(e,t),n)}function kd(e,t=null){if(!t)return null;let n=J.atStart(e),r=J.atEnd(e);if(t===`start`||t===!0)return n;if(t===`end`)return r;let i=n.from,a=r.to;return t===`all`?Y.create(e,Od(0,i,a),Od(e.content.size,i,a)):Y.create(e,Od(t,i,a),Od(t,i,a))}function Ad(){return navigator.platform===`Android`||/android/i.test(navigator.userAgent)}function jd(){return[`iPad Simulator`,`iPhone Simulator`,`iPod Simulator`,`iPad`,`iPhone`,`iPod`].includes(navigator.platform)||navigator.userAgent.includes(`Mac`)&&`ontouchend`in document}function Md(){return typeof navigator<`u`&&/^((?!chrome|android).)*safari/i.test(navigator.userAgent)}let Nd=(e=null,t={})=>({editor:n,view:r,tr:i,dispatch:a})=>{t={scrollIntoView:!0,...t};let o=()=>{(jd()||Ad())&&r.dom.focus(),requestAnimationFrame(()=>{n.isDestroyed||(r.focus(),Md()&&!jd()&&!Ad()&&r.dom.focus({preventScroll:!0}))})};if(r.hasFocus()&&e===null||e===!1)return!0;if(a&&e===null&&!Dd(n.state.selection))return o(),!0;let s=kd(i.doc,e)||n.state.selection,c=n.state.selection.eq(s);return a&&(c||i.setSelection(s),c&&i.storedMarks&&i.setStoredMarks(i.storedMarks),o()),!0},Pd=(e,t)=>n=>e.every((e,r)=>t(e,{...n,index:r})),Fd=(e,t)=>({tr:n,commands:r})=>r.insertContentAt({from:n.selection.from,to:n.selection.to},e,t),Id=e=>{let t=e.childNodes;for(let n=t.length-1;n>=0;--n){let r=t[n];r.nodeType===3&&r.nodeValue&&/^(\n\s\s|\n)$/.test(r.nodeValue)?e.removeChild(r):r.nodeType===1&&Id(r)}return e};function Ld(e){let t=`<body>${e}</body>`,n=new window.DOMParser().parseFromString(t,`text/html`).body;return Id(n)}function Rd(e,t,n){if(e instanceof mn||e instanceof K)return e;n={slice:!0,parseOptions:{},...n};let r=typeof e==`object`&&!!e,i=typeof e==`string`;if(r)try{if(Array.isArray(e)&&e.length>0)return K.fromArray(e.map(e=>t.nodeFromJSON(e)));let r=t.nodeFromJSON(e);return n.errorOnInvalidContent&&r.check(),r}catch(r){if(n.errorOnInvalidContent)throw Error(`[tiptap error]: Invalid JSON content`,{cause:r});return console.warn(`[tiptap warn]: Invalid content.`,`Passed value:`,e,`Error:`,r),Rd(``,t,n)}if(i){if(n.errorOnInvalidContent){let r=!1,i=``,a=new Vn({topNode:t.spec.topNode,marks:t.spec.marks,nodes:t.spec.nodes.append({__tiptap__private__unknown__catch__all__node:{content:`inline*`,group:`block`,parseDOM:[{tag:`*`,getAttrs:e=>(r=!0,i=typeof e==`string`?e:e.outerHTML,null)}]}})});if(n.slice?Gn.fromSchema(a).parseSlice(Ld(e),n.parseOptions):Gn.fromSchema(a).parse(Ld(e),n.parseOptions),n.errorOnInvalidContent&&r)throw Error(`[tiptap error]: Invalid HTML content`,{cause:Error(`Invalid element found: ${i}`)})}let r=Gn.fromSchema(t);return n.slice?r.parseSlice(Ld(e),n.parseOptions).content:r.parse(Ld(e),n.parseOptions)}return Rd(``,t,n)}function zd(e,t,n){let r=e.steps.length-1;if(r<t)return;let i=e.steps[r];if(!(i instanceof Or||i instanceof kr))return;let a=e.mapping.maps[r],o=0;a.forEach((e,t,n,r)=>{o===0&&(o=r)}),e.setSelection(J.near(e.doc.resolve(o),n))}let Bd=e=>!(`type`in e),Vd=(e,t,n)=>({tr:r,dispatch:i,editor:a})=>{if(i){n={parseOptions:a.options.parseOptions,updateSelection:!0,applyInputRules:!1,applyPasteRules:!1,...n};let i,o=e=>{a.emit(`contentError`,{editor:a,error:e,disableCollaboration:()=>{a.storage.collaboration&&(a.storage.collaboration.isDisabled=!0)}})},s={preserveWhitespace:`full`,...n.parseOptions};if(!n.errorOnInvalidContent&&!a.options.enableContentCheck&&a.options.emitContentError)try{Rd(t,a.schema,{parseOptions:s,errorOnInvalidContent:!0})}catch(e){o(e)}try{i=Rd(t,a.schema,{parseOptions:s,errorOnInvalidContent:n.errorOnInvalidContent??a.options.enableContentCheck})}catch(e){return o(e),!1}let{from:c,to:l}=typeof e==`number`?{from:e,to:e}:{from:e.from,to:e.to},u=!0,d=!0;if((Bd(i)?i:[i]).forEach(e=>{e.check(),u=u?e.isText&&e.marks.length===0:!1,d=d?e.isBlock:!1}),c===l&&d){let{parent:e}=r.doc.resolve(c);e.isTextblock&&!e.type.spec.code&&!e.childCount&&(--c,l+=1)}let f;if(u){if(Array.isArray(t))f=t.map(e=>e.text||``).join(``);else if(t instanceof K){let e=``;t.forEach(t=>{t.text&&(e+=t.text)}),f=e}else f=typeof t==`object`&&t&&t.text?t.text:t;r.insertText(f,c,l)}else f=i,r.replaceWith(c,l,f);n.updateSelection&&zd(r,r.steps.length-1,-1),n.applyInputRules&&r.setMeta(`applyInputRules`,{from:c,text:f}),n.applyPasteRules&&r.setMeta(`applyPasteRules`,{from:c,text:f})}return!0},Hd=()=>({state:e,dispatch:t})=>Ul(e,t),Ud=()=>({state:e,dispatch:t})=>Wl(e,t),Wd=()=>({state:e,dispatch:t})=>Ml(e,t),Gd=()=>({state:e,dispatch:t})=>Bl(e,t),Kd=()=>({state:e,dispatch:t,tr:n})=>{try{let r=Qr(e.doc,e.selection.$from.pos,-1);return r!=null&&(n.join(r,2),t&&t(n),!0)}catch{return!1}},qd=()=>({state:e,dispatch:t,tr:n})=>{try{let r=Qr(e.doc,e.selection.$from.pos,1);return r!=null&&(n.join(r,2),t&&t(n),!0)}catch{return!1}},Jd=()=>({state:e,dispatch:t})=>Nl(e,t),Yd=()=>({state:e,dispatch:t})=>Pl(e,t);function Xd(){return typeof navigator<`u`&&/Mac/.test(navigator.platform)}function Zd(e){let t=e.split(/-(?!$)/),n=t[t.length-1];n===`Space`&&(n=` `);let r,i,a,o;for(let e=0;e<t.length-1;e+=1){let n=t[e];if(/^(cmd|meta|m)$/i.test(n))o=!0;else if(/^a(lt)?$/i.test(n))r=!0;else if(/^(c|ctrl|control)$/i.test(n))i=!0;else if(/^s(hift)?$/i.test(n))a=!0;else if(/^mod$/i.test(n))jd()||Xd()?o=!0:i=!0;else throw Error(`Unrecognized modifier name: ${n}`)}return r&&(n=`Alt-${n}`),i&&(n=`Ctrl-${n}`),o&&(n=`Meta-${n}`),a&&(n=`Shift-${n}`),n}let Qd=e=>({editor:t,view:n,tr:r,dispatch:i})=>{let a=Zd(e).split(/-(?!$)/),o=a.find(e=>![`Alt`,`Ctrl`,`Meta`,`Shift`].includes(e)),s=new KeyboardEvent(`keydown`,{key:o===`Space`?` `:o,altKey:a.includes(`Alt`),ctrlKey:a.includes(`Ctrl`),metaKey:a.includes(`Meta`),shiftKey:a.includes(`Shift`),bubbles:!0,cancelable:!0});return t.captureTransaction(()=>{n.someProp(`handleKeyDown`,e=>e(n,s))})?.steps.forEach(e=>{let t=e.map(r.mapping);t&&i&&r.maybeStep(t)}),!0};function $d(e,t,n={}){let{from:r,to:i,empty:a}=e.selection,o=t?Eu(t,e.schema):null,s=[];e.doc.nodesBetween(r,i,(e,t)=>{if(e.isText)return;let n=Math.max(r,t),a=Math.min(i,t+e.nodeSize);s.push({node:e,from:n,to:a})});let c=i-r,l=s.filter(e=>!o||o.name===e.node.type.name).filter(e=>bd(e.node.attrs,n,{strict:!1}));return a?!!l.length:l.reduce((e,t)=>e+t.to-t.from,0)>=c}let ef=(e,t={})=>({state:n,dispatch:r})=>$d(n,Eu(e,n.schema),t)?Gl(n,r):!1,tf=()=>({state:e,dispatch:t})=>Xl(e,t),nf=e=>({state:t,dispatch:n})=>_u(Eu(e,t.schema))(t,n),rf=()=>({state:e,dispatch:t})=>Kl(e,t);function af(e,t){return t.nodes[e]?`node`:t.marks[e]?`mark`:null}function of(e,t){let n=typeof t==`string`?[t]:t;return Object.keys(e).reduce((t,r)=>(n.includes(r)||(t[r]=e[r]),t),{})}let sf=(e,t)=>({tr:n,state:r,dispatch:i})=>{let a=null,o=null,s=af(typeof e==`string`?e:e.name,r.schema);return s?(s===`node`&&(a=Eu(e,r.schema)),s===`mark`&&(o=wd(e,r.schema)),i&&n.selection.ranges.forEach(e=>{r.doc.nodesBetween(e.$from.pos,e.$to.pos,(e,r)=>{a&&a===e.type&&n.setNodeMarkup(r,void 0,of(e.attrs,t)),o&&e.marks.length&&e.marks.forEach(i=>{o===i.type&&n.addMark(r,r+e.nodeSize,o.create(of(i.attrs,t)))})})}),!0):!1},cf=()=>({tr:e,dispatch:t})=>(t&&e.scrollIntoView(),!0),lf=()=>({tr:e,dispatch:t})=>{if(t){let t=new Oi(e.doc);e.setSelection(t)}return!0},uf=()=>({state:e,dispatch:t})=>Ll(e,t),df=()=>({state:e,dispatch:t})=>Vl(e,t),ff=()=>({state:e,dispatch:t})=>$l(e,t),pf=()=>({state:e,dispatch:t})=>au(e,t),mf=()=>({state:e,dispatch:t})=>iu(e,t);function hf(e,t,n={},r={}){return Rd(e,t,{slice:!1,parseOptions:n,errorOnInvalidContent:r.errorOnInvalidContent})}let gf=(e,t=!1,n={},r={})=>({editor:i,tr:a,dispatch:o,commands:s})=>{let{doc:c}=a;if(n.preserveWhitespace!==`full`){let s=hf(e,i.schema,n,{errorOnInvalidContent:r.errorOnInvalidContent??i.options.enableContentCheck});return o&&a.replaceWith(0,c.content.size,s).setMeta(`preventUpdate`,!t),!0}return o&&a.setMeta(`preventUpdate`,!t),s.insertContentAt({from:0,to:c.content.size},e,{parseOptions:n,errorOnInvalidContent:r.errorOnInvalidContent??i.options.enableContentCheck})};function _f(e,t){let n=wd(t,e.schema),{from:r,to:i,empty:a}=e.selection,o=[];a?(e.storedMarks&&o.push(...e.storedMarks),o.push(...e.selection.$head.marks())):e.doc.nodesBetween(r,i,e=>{o.push(...e.marks)});let s=o.find(e=>e.type.name===n.name);return s?{...s.attrs}:{}}function vf(e,t){let n=new xi(e);return t.forEach(e=>{e.steps.forEach(e=>{n.step(e)})}),n}function yf(e){for(let t=0;t<e.edgeCount;t+=1){let{type:n}=e.edge(t);if(n.isTextblock&&!n.hasRequiredAttrs())return n}return null}function bf(e,t){let n=[];return e.descendants((e,r)=>{t(e)&&n.push({node:e,pos:r})}),n}function xf(e,t,n){let r=[];return e.nodesBetween(t.from,t.to,(e,t)=>{n(e)&&r.push({node:e,pos:t})}),r}function Sf(e,t){for(let n=e.depth;n>0;--n){let r=e.node(n);if(t(r))return{pos:n>0?e.before(n):0,start:e.start(n),depth:n,node:r}}}function Cf(e){return t=>Sf(t.$from,e)}function wf(e,t){return ad(e,{from:0,to:e.content.size},t)}function Tf(e,t){let n=Eu(t,e.schema),{from:r,to:i}=e.selection,a=[];e.doc.nodesBetween(r,i,e=>{a.push(e)});let o=a.reverse().find(e=>e.type.name===n.name);return o?{...o.attrs}:{}}function Ef(e,t){let n=af(typeof t==`string`?t:t.name,e.schema);return n===`node`?Tf(e,t):n===`mark`?_f(e,t):{}}function Df(e,t=JSON.stringify){let n={};return e.filter(e=>{let r=t(e);return Object.prototype.hasOwnProperty.call(n,r)?!1:n[r]=!0})}function Of(e){let t=Df(e);return t.length===1?t:t.filter((e,n)=>!t.filter((e,t)=>t!==n).some(t=>e.oldRange.from>=t.oldRange.from&&e.oldRange.to<=t.oldRange.to&&e.newRange.from>=t.newRange.from&&e.newRange.to<=t.newRange.to))}function kf(e){let{mapping:t,steps:n}=e,r=[];return t.maps.forEach((e,i)=>{let a=[];if(e.ranges.length)e.forEach((e,t)=>{a.push({from:e,to:t})});else{let{from:e,to:t}=n[i];if(e===void 0||t===void 0)return;a.push({from:e,to:t})}a.forEach(({from:e,to:n})=>{let a=t.slice(i).map(e,-1),o=t.slice(i).map(n),s=t.invert().map(a,-1),c=t.invert().map(o);r.push({oldRange:{from:s,to:c},newRange:{from:a,to:o}})})}),Of(r)}function Af(e,t,n){let r=[];return e===t?n.resolve(e).marks().forEach(t=>{let i=Cd(n.resolve(e),t.type);i&&r.push({mark:t,...i})}):n.nodesBetween(e,t,(e,t)=>{e&&e?.nodeSize!==void 0&&r.push(...e.marks.map(n=>({from:t,to:t+e.nodeSize,mark:n})))}),r}function jf(e,t,n){return Object.fromEntries(Object.entries(n).filter(([n])=>{let r=e.find(e=>e.type===t&&e.name===n);return r?r.attribute.keepOnSplit:!1}))}function Mf(e,t,n={}){let{empty:r,ranges:i}=e.selection,a=t?wd(t,e.schema):null;if(r)return!!(e.storedMarks||e.selection.$from.marks()).filter(e=>!a||a.name===e.type.name).find(e=>bd(e.attrs,n,{strict:!1}));let o=0,s=[];if(i.forEach(({$from:t,$to:n})=>{let r=t.pos,i=n.pos;e.doc.nodesBetween(r,i,(e,t)=>{if(!e.isText&&!e.marks.length)return;let n=Math.max(r,t),a=Math.min(i,t+e.nodeSize),c=a-n;o+=c,s.push(...e.marks.map(e=>({mark:e,from:n,to:a})))})}),o===0)return!1;let c=s.filter(e=>!a||a.name===e.mark.type.name).filter(e=>bd(e.mark.attrs,n,{strict:!1})).reduce((e,t)=>e+t.to-t.from,0),l=s.filter(e=>!a||e.mark.type!==a&&e.mark.type.excludes(a)).reduce((e,t)=>e+t.to-t.from,0);return(c>0?c+l:c)>=o}function Nf(e,t,n={}){if(!t)return $d(e,null,n)||Mf(e,null,n);let r=af(t,e.schema);return r===`node`?$d(e,t,n):r===`mark`&&Mf(e,t,n)}function Pf(e,t){let{nodeExtensions:n}=wu(t),r=n.find(t=>t.name===e);if(!r)return!1;let i=Au(Q(r,`group`,{name:r.name,options:r.options,storage:r.storage}));return typeof i==`string`&&i.split(` `).includes(`list`)}function Ff(e,{checkChildren:t=!0,ignoreWhitespace:n=!1}={}){if(n){if(e.type.name===`hardBreak`)return!0;if(e.isText)return/^\s*$/m.test(e.text??``)}if(e.isText)return!e.text;if(e.isAtom||e.isLeaf)return!1;if(e.content.childCount===0)return!0;if(t){let r=!0;return e.content.forEach(e=>{r!==!1&&(Ff(e,{ignoreWhitespace:n,checkChildren:t})||(r=!1))}),r}return!1}function If(e){return e instanceof X}function Lf(e,t,n){let{selection:r}=t,i=null;if(Dd(r)&&(i=r.$cursor),i){let t=e.storedMarks??i.marks();return!!n.isInSet(t)||!t.some(e=>e.type.excludes(n))}let{ranges:a}=r;return a.some(({$from:t,$to:r})=>{let i=t.depth===0&&e.doc.inlineContent&&e.doc.type.allowsMarkType(n);return e.doc.nodesBetween(t.pos,r.pos,(e,t,r)=>{if(i)return!1;if(e.isInline){let t=!r||r.type.allowsMarkType(n),a=!!n.isInSet(e.marks)||!e.marks.some(e=>e.type.excludes(n));i=t&&a}return!i}),i})}let Rf=(e,t={})=>({tr:n,state:r,dispatch:i})=>{let{selection:a}=n,{empty:o,ranges:s}=a,c=wd(e,r.schema);if(i){if(o){let e=_f(r,c);n.addStoredMark(c.create({...e,...t}))}else s.forEach(e=>{let i=e.$from.pos,a=e.$to.pos;r.doc.nodesBetween(i,a,(e,r)=>{let o=Math.max(r,i),s=Math.min(r+e.nodeSize,a);e.marks.find(e=>e.type===c)?e.marks.forEach(e=>{c===e.type&&n.addMark(o,s,c.create({...e.attrs,...t}))}):n.addMark(o,s,c.create(t))})})}return Lf(r,n,c)},zf=(e,t)=>({tr:n})=>(n.setMeta(e,t),!0),Bf=(e,t={})=>({state:n,dispatch:r,chain:i})=>{let a=Eu(e,n.schema),o;return n.selection.$anchor.sameParent(n.selection.$head)&&(o=n.selection.$anchor.parent.attrs),a.isTextblock?i().command(({commands:e})=>su(a,{...o,...t})(n)?!0:e.clearNodes()).command(({state:e})=>su(a,{...o,...t})(e,r)).run():(console.warn(`[tiptap warn]: Currently "setNode()" only supports text block nodes.`),!1)},Vf=e=>({tr:t,dispatch:n})=>{if(n){let{doc:n}=t,r=Od(e,0,n.content.size),i=X.create(n,r);t.setSelection(i)}return!0},Hf=e=>({tr:t,dispatch:n})=>{if(n){let{doc:n}=t,{from:r,to:i}=typeof e==`number`?{from:e,to:e}:e,a=Y.atStart(n).from,o=Y.atEnd(n).to,s=Od(r,a,o),c=Od(i,a,o),l=Y.create(n,s,c);t.setSelection(l)}return!0},Uf=e=>({state:t,dispatch:n})=>bu(Eu(e,t.schema))(t,n);function Wf(e,t){let n=e.storedMarks||e.selection.$to.parentOffset&&e.selection.$from.marks();if(n){let r=n.filter(e=>t?.includes(e.type.name));e.tr.ensureMarks(r)}}let Gf=({keepMarks:e=!0}={})=>({tr:t,state:n,dispatch:r,editor:i})=>{let{selection:a,doc:o}=t,{$from:s,$to:c}=a,l=jf(i.extensionManager.attributes,s.node().type.name,s.node().attrs);if(a instanceof X&&a.node.isBlock)return!s.parentOffset||!qr(o,s.pos)?!1:(r&&(e&&Wf(n,i.extensionManager.splittableMarks),t.split(s.pos).scrollIntoView()),!0);if(!s.parent.isBlock)return!1;let u=c.parentOffset===c.parent.content.size,d=s.depth===0?void 0:yf(s.node(-1).contentMatchAt(s.indexAfter(-1))),f=u&&d?[{type:d,attrs:l}]:void 0,p=qr(t.doc,t.mapping.map(s.pos),1,f);if(!f&&!p&&qr(t.doc,t.mapping.map(s.pos),1,d?[{type:d}]:void 0)&&(p=!0,f=d?[{type:d,attrs:l}]:void 0),r){if(p&&(a instanceof Y&&t.deleteSelection(),t.split(t.mapping.map(s.pos),1,f),d&&!u&&!s.parentOffset&&s.parent.type!==d)){let e=t.mapping.map(s.before()),n=t.doc.resolve(e);s.node(-1).canReplaceWith(n.index(),n.index()+1,d)&&t.setNodeMarkup(t.mapping.map(s.before()),d)}e&&Wf(n,i.extensionManager.splittableMarks),t.scrollIntoView()}return p},Kf=(e,t={})=>({tr:n,state:r,dispatch:i,editor:a})=>{let o=Eu(e,r.schema),{$from:s,$to:c}=r.selection,l=r.selection.node;if(l&&l.isBlock||s.depth<2||!s.sameParent(c))return!1;let u=s.node(-1);if(u.type!==o)return!1;let d=a.extensionManager.attributes;if(s.parent.content.size===0&&s.node(-1).childCount===s.indexAfter(-1)){if(s.depth===2||s.node(-3).type!==o||s.index(-2)!==s.node(-2).childCount-1)return!1;if(i){let e=K.empty,r=s.index(-1)?1:s.index(-2)?2:3;for(let t=s.depth-r;t>=s.depth-3;--t)e=K.from(s.node(t).copy(e));let i=s.indexAfter(-1)<s.node(-2).childCount?1:s.indexAfter(-2)<s.node(-3).childCount?2:3,a={...jf(d,s.node().type.name,s.node().attrs),...t},c=o.contentMatch.defaultType?.createAndFill(a)||void 0;e=e.append(K.from(o.createAndFill(null,c)||void 0));let l=s.before(s.depth-(r-1));n.replace(l,s.after(-i),new q(e,4-r,0));let u=-1;n.doc.nodesBetween(l,n.doc.content.size,(e,t)=>{if(u>-1)return!1;e.isTextblock&&e.content.size===0&&(u=t+1)}),u>-1&&n.setSelection(Y.near(n.doc.resolve(u))),n.scrollIntoView()}return!0}let f=c.pos===s.end()?u.contentMatchAt(0).defaultType:null,p={...jf(d,u.type.name,u.attrs),...t},m={...jf(d,s.node().type.name,s.node().attrs),...t};n.delete(s.pos,c.pos);let h=f?[{type:o,attrs:p},{type:f,attrs:m}]:[{type:o,attrs:p}];if(!qr(n.doc,s.pos,2))return!1;if(i){let{selection:e,storedMarks:t}=r,{splittableMarks:o}=a.extensionManager,c=t||e.$to.parentOffset&&e.$from.marks();if(n.split(s.pos,2,h).scrollIntoView(),!c||!i)return!0;let l=c.filter(e=>o.includes(e.type.name));n.ensureMarks(l)}return!0},qf=(e,t)=>{let n=Cf(e=>e.type===t)(e.selection);if(!n)return!0;let r=e.doc.resolve(Math.max(0,n.pos-1)).before(n.depth);if(r===void 0)return!0;let i=e.doc.nodeAt(r);return n.node.type===i?.type&&Yr(e.doc,n.pos)&&e.join(n.pos),!0},Jf=(e,t)=>{let n=Cf(e=>e.type===t)(e.selection);if(!n)return!0;let r=e.doc.resolve(n.start).after(n.depth);if(r===void 0)return!0;let i=e.doc.nodeAt(r);return n.node.type===i?.type&&Yr(e.doc,r)&&e.join(r),!0};var Yf=Object.freeze({__proto__:null,blur:cd,clearContent:ld,clearNodes:ud,command:dd,createParagraphNear:fd,cut:pd,deleteCurrentNode:md,deleteNode:hd,deleteRange:gd,deleteSelection:_d,enter:vd,exitCode:yd,extendMarkRange:Td,first:Ed,focus:Nd,forEach:Pd,insertContent:Fd,insertContentAt:Vd,joinBackward:Wd,joinDown:Ud,joinForward:Gd,joinItemBackward:Kd,joinItemForward:qd,joinTextblockBackward:Jd,joinTextblockForward:Yd,joinUp:Hd,keyboardShortcut:Qd,lift:ef,liftEmptyBlock:tf,liftListItem:nf,newlineInCode:rf,resetAttributes:sf,scrollIntoView:cf,selectAll:lf,selectNodeBackward:uf,selectNodeForward:df,selectParentNode:ff,selectTextblockEnd:pf,selectTextblockStart:mf,setContent:gf,setMark:Rf,setMeta:zf,setNode:Bf,setNodeSelection:Vf,setTextSelection:Hf,sinkListItem:Uf,splitBlock:Gf,splitListItem:Kf,toggleList:(e,t,n,r={})=>({editor:i,tr:a,state:o,dispatch:s,chain:c,commands:l,can:u})=>{let{extensions:d,splittableMarks:f}=i.extensionManager,p=Eu(e,o.schema),m=Eu(t,o.schema),{selection:h,storedMarks:g}=o,{$from:_,$to:v}=h,y=_.blockRange(v),b=g||h.$to.parentOffset&&h.$from.marks();if(!y)return!1;let x=Cf(e=>Pf(e.type.name,d))(h);if(y.depth>=1&&x&&y.depth-x.depth<=1){if(x.node.type===p)return l.liftListItem(m);if(Pf(x.node.type.name,d)&&p.validContent(x.node.content)&&s)return c().command(()=>(a.setNodeMarkup(x.pos,p),!0)).command(()=>qf(a,p)).command(()=>Jf(a,p)).run()}return!n||!b||!s?c().command(()=>u().wrapInList(p,r)?!0:l.clearNodes()).wrapInList(p,r).command(()=>qf(a,p)).command(()=>Jf(a,p)).run():c().command(()=>{let e=u().wrapInList(p,r),t=b.filter(e=>f.includes(e.type.name));return a.ensureMarks(t),e?!0:l.clearNodes()}).wrapInList(p,r).command(()=>qf(a,p)).command(()=>Jf(a,p)).run()},toggleMark:(e,t={},n={})=>({state:r,commands:i})=>{let{extendEmptyMarkRange:a=!1}=n,o=wd(e,r.schema);return Mf(r,o,t)?i.unsetMark(o,{extendEmptyMarkRange:a}):i.setMark(o,t)},toggleNode:(e,t,n={})=>({state:r,commands:i})=>{let a=Eu(e,r.schema),o=Eu(t,r.schema),s=$d(r,a,n),c;return r.selection.$anchor.sameParent(r.selection.$head)&&(c=r.selection.$anchor.parent.attrs),s?i.setNode(o,c):i.setNode(a,{...c,...n})},toggleWrap:(e,t={})=>({state:n,commands:r})=>{let i=Eu(e,n.schema);return $d(n,i,t)?r.lift(i):r.wrapIn(i,t)},undoInputRule:()=>({state:e,dispatch:t})=>{let n=e.plugins;for(let r=0;r<n.length;r+=1){let i=n[r],a;if(i.spec.isInputRules&&(a=i.getState(e))){if(t){let t=e.tr,n=a.transform;for(let e=n.steps.length-1;e>=0;--e)t.step(n.steps[e].invert(n.docs[e]));if(a.text){let n=t.doc.resolve(a.from).marks();t.replaceWith(a.from,a.to,e.schema.text(a.text,n))}else t.delete(a.from,a.to)}return!0}}return!1},unsetAllMarks:()=>({tr:e,dispatch:t})=>{let{selection:n}=e,{empty:r,ranges:i}=n;return r||t&&i.forEach(t=>{e.removeMark(t.$from.pos,t.$to.pos)}),!0},unsetMark:(e,t={})=>({tr:n,state:r,dispatch:i})=>{let{extendEmptyMarkRange:a=!1}=t,{selection:o}=n,s=wd(e,r.schema),{$from:c,empty:l,ranges:u}=o;if(!i)return!0;if(l&&a){let{from:e,to:t}=o,r=Cd(c,s,c.marks().find(e=>e.type===s)?.attrs);r&&(e=r.from,t=r.to),n.removeMark(e,t,s)}else u.forEach(e=>{n.removeMark(e.$from.pos,e.$to.pos,s)});return n.removeStoredMark(s),!0},updateAttributes:(e,t={})=>({tr:n,state:r,dispatch:i})=>{let a=null,o=null,s=af(typeof e==`string`?e:e.name,r.schema);return s?(s===`node`&&(a=Eu(e,r.schema)),s===`mark`&&(o=wd(e,r.schema)),i&&n.selection.ranges.forEach(e=>{let i=e.$from.pos,s=e.$to.pos,c,l,u,d;n.selection.empty?r.doc.nodesBetween(i,s,(e,t)=>{a&&a===e.type&&(u=Math.max(t,i),d=Math.min(t+e.nodeSize,s),c=t,l=e)}):r.doc.nodesBetween(i,s,(e,r)=>{r<i&&a&&a===e.type&&(u=Math.max(r,i),d=Math.min(r+e.nodeSize,s),c=r,l=e),r>=i&&r<=s&&(a&&a===e.type&&n.setNodeMarkup(r,void 0,{...e.attrs,...t}),o&&e.marks.length&&e.marks.forEach(a=>{if(o===a.type){let c=Math.max(r,i),l=Math.min(r+e.nodeSize,s);n.addMark(c,l,o.create({...a.attrs,...t}))}}))}),l&&(c!==void 0&&n.setNodeMarkup(c,void 0,{...l.attrs,...t}),o&&l.marks.length&&l.marks.forEach(e=>{o===e.type&&n.addMark(u,d,o.create({...e.attrs,...t}))}))}),!0):!1},wrapIn:(e,t={})=>({state:n,dispatch:r})=>ou(Eu(e,n.schema),t)(n,r),wrapInList:(e,t={})=>({state:n,dispatch:r})=>pu(Eu(e,n.schema),t)(n,r)});let Xf=id.create({name:`commands`,addCommands(){return{...Yf}}}),Zf=id.create({name:`drop`,addProseMirrorPlugins(){return[new zi({key:new Hi(`tiptapDrop`),props:{handleDrop:(e,t,n,r)=>{this.editor.emit(`drop`,{editor:this.editor,event:t,slice:n,moved:r})}}})]}}),Qf=id.create({name:`editable`,addProseMirrorPlugins(){return[new zi({key:new Hi(`editable`),props:{editable:()=>this.editor.options.editable}})]}}),$f=new Hi(`focusEvents`),ep=id.create({name:`focusEvents`,addProseMirrorPlugins(){let{editor:e}=this;return[new zi({key:$f,props:{handleDOMEvents:{focus:(t,n)=>{e.isFocused=!0;let r=e.state.tr.setMeta(`focus`,{event:n}).setMeta(`addToHistory`,!1);return t.dispatch(r),!1},blur:(t,n)=>{e.isFocused=!1;let r=e.state.tr.setMeta(`blur`,{event:n}).setMeta(`addToHistory`,!1);return t.dispatch(r),!1}}}})]}}),tp=id.create({name:`keymap`,addKeyboardShortcuts(){let e=()=>this.editor.commands.first(({commands:e})=>[()=>e.undoInputRule(),()=>e.command(({tr:t})=>{let{selection:n,doc:r}=t,{empty:i,$anchor:a}=n,{pos:o,parent:s}=a,c=a.parent.isTextblock&&o>0?t.doc.resolve(o-1):a,l=c.parent.type.spec.isolating,u=a.pos-a.parentOffset,d=l&&c.parent.childCount===1?u===a.pos:J.atStart(r).from===o;return!i||!s.type.isTextblock||s.textContent.length||!d||d&&a.parent.type.name===`paragraph`?!1:e.clearNodes()}),()=>e.deleteSelection(),()=>e.joinBackward(),()=>e.selectNodeBackward()]),t=()=>this.editor.commands.first(({commands:e})=>[()=>e.deleteSelection(),()=>e.deleteCurrentNode(),()=>e.joinForward(),()=>e.selectNodeForward()]),n={Enter:()=>this.editor.commands.first(({commands:e})=>[()=>e.newlineInCode(),()=>e.createParagraphNear(),()=>e.liftEmptyBlock(),()=>e.splitBlock()]),"Mod-Enter":()=>this.editor.commands.exitCode(),Backspace:e,"Mod-Backspace":e,"Shift-Backspace":e,Delete:t,"Mod-Delete":t,"Mod-a":()=>this.editor.commands.selectAll()},r={...n},i={...n,"Ctrl-h":e,"Alt-Backspace":e,"Ctrl-d":t,"Ctrl-Alt-Backspace":t,"Alt-Delete":t,"Alt-d":t,"Ctrl-a":()=>this.editor.commands.selectTextblockStart(),"Ctrl-e":()=>this.editor.commands.selectTextblockEnd()};return jd()||Xd()?i:r},addProseMirrorPlugins(){return[new zi({key:new Hi(`clearDocument`),appendTransaction:(e,t,n)=>{if(e.some(e=>e.getMeta(`composition`)))return;let r=e.some(e=>e.docChanged)&&!t.doc.eq(n.doc),i=e.some(e=>e.getMeta(`preventClearDocument`));if(!r||i)return;let{empty:a,from:o,to:s}=t.selection,c=J.atStart(t.doc).from,l=J.atEnd(t.doc).to;if(a||o!==c||s!==l||!Ff(n.doc))return;let u=n.tr,d=xu({state:n,transaction:u}),{commands:f}=new Su({editor:this.editor,state:d});if(f.clearNodes(),u.steps.length)return u}})]}}),np=id.create({name:`paste`,addProseMirrorPlugins(){return[new zi({key:new Hi(`tiptapPaste`),props:{handlePaste:(e,t,n)=>{this.editor.emit(`paste`,{editor:this.editor,event:t,slice:n})}}})]}}),rp=id.create({name:`tabindex`,addProseMirrorPlugins(){return[new zi({key:new Hi(`tabindex`),props:{attributes:()=>this.editor.isEditable?{tabindex:`0`}:{}}})]}});var ip=class e{get name(){return this.node.type.name}constructor(e,t,n=!1,r=null){this.currentNode=null,this.actualDepth=null,this.isBlock=n,this.resolvedPos=e,this.editor=t,this.currentNode=r}get node(){return this.currentNode||this.resolvedPos.node()}get element(){return this.editor.view.domAtPos(this.pos).node}get depth(){return this.actualDepth??this.resolvedPos.depth}get pos(){return this.resolvedPos.pos}get content(){return this.node.content}set content(e){let t=this.from,n=this.to;if(this.isBlock){if(this.content.size===0){console.error(`You can’t set content on a block node. Tried to set content on ${this.name} at ${this.pos}`);return}t=this.from+1,n=this.to-1}this.editor.commands.insertContentAt({from:t,to:n},e)}get attributes(){return this.node.attrs}get textContent(){return this.node.textContent}get size(){return this.node.nodeSize}get from(){return this.isBlock?this.pos:this.resolvedPos.start(this.resolvedPos.depth)}get range(){return{from:this.from,to:this.to}}get to(){return this.isBlock?this.pos+this.size:this.resolvedPos.end(this.resolvedPos.depth)+ +!this.node.isText}get parent(){if(this.depth===0)return null;let t=this.resolvedPos.start(this.resolvedPos.depth-1),n=this.resolvedPos.doc.resolve(t);return new e(n,this.editor)}get before(){let t=this.resolvedPos.doc.resolve(this.from-(this.isBlock?1:2));return t.depth!==this.depth&&(t=this.resolvedPos.doc.resolve(this.from-3)),new e(t,this.editor)}get after(){let t=this.resolvedPos.doc.resolve(this.to+(this.isBlock?2:1));return t.depth!==this.depth&&(t=this.resolvedPos.doc.resolve(this.to+3)),new e(t,this.editor)}get children(){let t=[];return this.node.content.forEach((n,r)=>{let i=n.isBlock&&!n.isTextblock,a=n.isAtom&&!n.isText,o=this.pos+r+ +!a;if(o<0||o>this.resolvedPos.doc.nodeSize-2)return;let s=this.resolvedPos.doc.resolve(o);if(!i&&s.depth<=this.depth)return;let c=new e(s,this.editor,i,i?n:null);i&&(c.actualDepth=this.depth+1),t.push(new e(s,this.editor,i,i?n:null))}),t}get firstChild(){return this.children[0]||null}get lastChild(){let e=this.children;return e[e.length-1]||null}closest(e,t={}){let n=null,r=this.parent;for(;r&&!n;){if(r.node.type.name===e){if(Object.keys(t).length>0){let e=r.node.attrs,n=Object.keys(t);for(let r=0;r<n.length;r+=1){let i=n[r];if(e[i]!==t[i])break}}else n=r}r=r.parent}return n}querySelector(e,t={}){return this.querySelectorAll(e,t,!0)[0]||null}querySelectorAll(e,t={},n=!1){let r=[];if(!this.children||this.children.length===0)return r;let i=Object.keys(t);return this.children.forEach(a=>{n&&r.length>0||(a.node.type.name===e&&i.every(e=>t[e]===a.node.attrs[e])&&r.push(a),n&&r.length>0||(r=r.concat(a.querySelectorAll(e,t,n))))}),r}setAttribute(e){let{tr:t}=this.editor.state;t.setNodeMarkup(this.from,void 0,{...this.node.attrs,...e}),this.editor.view.dispatch(t)}};function ap(e,t,n){let r=document.querySelector(`style[data-tiptap-style${n?`-${n}`:``}]`);if(r!==null)return r;let i=document.createElement(`style`);return t&&i.setAttribute(`nonce`,t),i.setAttribute(`data-tiptap-style${n?`-${n}`:``}`,``),i.innerHTML=e,document.getElementsByTagName(`head`)[0].appendChild(i),i}var op=class extends Cu{constructor(e={}){super(),this.isFocused=!1,this.isInitialized=!1,this.extensionStorage={},this.options={element:document.createElement(`div`),content:``,injectCSS:!0,injectNonce:void 0,extensions:[],autofocus:!1,editable:!0,editorProps:{},parseOptions:{},coreExtensionOptions:{},enableInputRules:!0,enablePasteRules:!0,enableCoreExtensions:!0,enableContentCheck:!1,emitContentError:!1,onBeforeCreate:()=>null,onCreate:()=>null,onUpdate:()=>null,onSelectionUpdate:()=>null,onTransaction:()=>null,onFocus:()=>null,onBlur:()=>null,onDestroy:()=>null,onContentError:({error:e})=>{throw e},onPaste:()=>null,onDrop:()=>null},this.isCapturingTransaction=!1,this.capturedTransaction=null,this.setOptions(e),this.createExtensionManager(),this.createCommandManager(),this.createSchema(),this.on(`beforeCreate`,this.options.onBeforeCreate),this.emit(`beforeCreate`,{editor:this}),this.on(`contentError`,this.options.onContentError),this.createView(),this.injectCSS(),this.on(`create`,this.options.onCreate),this.on(`update`,this.options.onUpdate),this.on(`selectionUpdate`,this.options.onSelectionUpdate),this.on(`transaction`,this.options.onTransaction),this.on(`focus`,this.options.onFocus),this.on(`blur`,this.options.onBlur),this.on(`destroy`,this.options.onDestroy),this.on(`drop`,({event:e,slice:t,moved:n})=>this.options.onDrop(e,t,n)),this.on(`paste`,({event:e,slice:t})=>this.options.onPaste(e,t)),window.setTimeout(()=>{this.isDestroyed||(this.commands.focus(this.options.autofocus),this.emit(`create`,{editor:this}),this.isInitialized=!0)},0)}get storage(){return this.extensionStorage}get commands(){return this.commandManager.commands}chain(){return this.commandManager.chain()}can(){return this.commandManager.can()}injectCSS(){this.options.injectCSS&&document&&(this.css=ap(`.ProseMirror {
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
}`,this.options.injectNonce))}setOptions(e={}){this.options={...this.options,...e},this.view&&this.state&&!this.isDestroyed&&(this.options.editorProps&&this.view.setProps(this.options.editorProps),this.view.updateState(this.state))}setEditable(e,t=!0){this.setOptions({editable:e}),t&&this.emit(`update`,{editor:this,transaction:this.state.tr})}get isEditable(){return this.options.editable&&this.view&&this.view.editable}get state(){return this.view.state}registerPlugin(e,t){let n=ku(t)?t(e,[...this.state.plugins]):[...this.state.plugins,e],r=this.state.reconfigure({plugins:n});return this.view.updateState(r),r}unregisterPlugin(e){if(this.isDestroyed)return;let t=this.state.plugins,n=t;if([].concat(e).forEach(e=>{let t=typeof e==`string`?`${e}$`:e.key;n=n.filter(e=>!e.key.startsWith(t))}),t.length===n.length)return;let r=this.state.reconfigure({plugins:n});return this.view.updateState(r),r}createExtensionManager(){let e=[...this.options.enableCoreExtensions?[Qf,sd.configure({blockSeparator:this.options.coreExtensionOptions?.clipboardTextSerializer?.blockSeparator}),Xf,ep,tp,rp,Zf,np].filter(e=>typeof this.options.enableCoreExtensions!=`object`||this.options.enableCoreExtensions[e.name]!==!1):[],...this.options.extensions].filter(e=>[`extension`,`node`,`mark`].includes(e?.type));this.extensionManager=new rd(e,this)}createCommandManager(){this.commandManager=new Su({editor:this})}createSchema(){this.schema=this.extensionManager.schema}createView(){let e;try{e=hf(this.options.content,this.schema,this.options.parseOptions,{errorOnInvalidContent:this.options.enableContentCheck})}catch(t){if(!(t instanceof Error)||![`[tiptap error]: Invalid JSON content`,`[tiptap error]: Invalid HTML content`].includes(t.message))throw t;this.emit(`contentError`,{editor:this,error:t,disableCollaboration:()=>{this.storage.collaboration&&(this.storage.collaboration.isDisabled=!0),this.options.extensions=this.options.extensions.filter(e=>e.name!==`collaboration`),this.createExtensionManager()}}),e=hf(this.options.content,this.schema,this.options.parseOptions,{errorOnInvalidContent:!1})}let t=kd(e,this.options.autofocus);this.view=new cl(this.options.element,{...this.options.editorProps,attributes:{role:`textbox`,...this.options.editorProps?.attributes},dispatchTransaction:this.dispatchTransaction.bind(this),state:Li.create({doc:e,selection:t||void 0})});let n=this.state.reconfigure({plugins:this.extensionManager.plugins});this.view.updateState(n),this.createNodeViews(),this.prependClass();let r=this.view.dom;r.editor=this}createNodeViews(){this.view.isDestroyed||this.view.setProps({nodeViews:this.extensionManager.nodeViews})}prependClass(){this.view.dom.className=`tiptap ${this.view.dom.className}`}captureTransaction(e){this.isCapturingTransaction=!0,e(),this.isCapturingTransaction=!1;let t=this.capturedTransaction;return this.capturedTransaction=null,t}dispatchTransaction(e){if(this.view.isDestroyed)return;if(this.isCapturingTransaction){if(!this.capturedTransaction){this.capturedTransaction=e;return}e.steps.forEach(e=>this.capturedTransaction?.step(e));return}let t=this.state.apply(e),n=!this.state.selection.eq(t.selection);this.emit(`beforeTransaction`,{editor:this,transaction:e,nextState:t}),this.view.updateState(t),this.emit(`transaction`,{editor:this,transaction:e}),n&&this.emit(`selectionUpdate`,{editor:this,transaction:e});let r=e.getMeta(`focus`),i=e.getMeta(`blur`);r&&this.emit(`focus`,{editor:this,event:r.event,transaction:e}),i&&this.emit(`blur`,{editor:this,event:i.event,transaction:e}),e.docChanged&&!e.getMeta(`preventUpdate`)&&this.emit(`update`,{editor:this,transaction:e})}getAttributes(e){return Ef(this.state,e)}isActive(e,t){let n=typeof e==`string`?e:null,r=typeof e==`string`?t:e;return Nf(this.state,n,r)}getJSON(){return this.state.doc.toJSON()}getHTML(){return Ru(this.state.doc.content,this.schema)}getText(e){let{blockSeparator:t=`

`,textSerializers:n={}}=e||{};return wf(this.state.doc,{blockSeparator:t,textSerializers:{...od(this.schema),...n}})}get isEmpty(){return Ff(this.state.doc)}getCharacterCount(){return console.warn(`[tiptap warn]: "editor.getCharacterCount()" is deprecated. Please use "editor.storage.characterCount.characters()" instead.`),this.state.doc.content.size-2}destroy(){if(this.emit(`destroy`),this.view){let e=this.view.dom;e&&e.editor&&delete e.editor,this.view.destroy()}this.removeAllListeners()}get isDestroyed(){return!this.view?.docView}$node(e,t){return this.$doc?.querySelector(e,t)||null}$nodes(e,t){return this.$doc?.querySelectorAll(e,t)||null}$pos(e){return new ip(this.state.doc.resolve(e),this)}get $doc(){return this.$pos(0)}};function sp(e){return new Vu({find:e.find,handler:({state:t,range:n,match:r})=>{let i=Au(e.getAttributes,void 0,r);if(i===!1||i===null)return null;let{tr:a}=t,o=r[r.length-1],s=r[0];if(o){let r=s.search(/\S/),c=n.from+s.indexOf(o),l=c+o.length;if(Af(n.from,n.to,t.doc).filter(t=>t.mark.type.excluded.find(n=>n===e.type&&n!==t.mark.type)).filter(e=>e.to>c).length)return null;l<n.to&&a.delete(l,n.to),c>n.from&&a.delete(n.from+r,c);let u=n.from+r+o.length;a.addMark(n.from+r,u,e.type.create(i||{})),a.removeStoredMark(e.type)}}})}function cp(e){return new Vu({find:e.find,handler:({state:t,range:n,match:r})=>{let i=Au(e.getAttributes,void 0,r)||{},{tr:a}=t,o=n.from,s=n.to,c=e.type.create(i);if(r[1]){let e=o+r[0].lastIndexOf(r[1]);e>s?e=s:s=e+r[1].length;let t=r[0][r[0].length-1];a.insertText(t,o+r[0].length-1),a.replaceWith(e,s,c)}else if(r[0]){let t=e.type.isInline?o:o-1;a.insert(t,e.type.create(i)).delete(a.mapping.map(o),a.mapping.map(s))}a.scrollIntoView()}})}function lp(e){return new Vu({find:e.find,handler:({state:t,range:n,match:r})=>{let i=t.doc.resolve(n.from),a=Au(e.getAttributes,void 0,r)||{};if(!i.node(-1).canReplaceWith(i.index(-1),i.indexAfter(-1),e.type))return null;t.tr.delete(n.from,n.to).setBlockType(n.from,n.from,e.type,a)}})}function up(e){return new Vu({find:e.find,handler:({state:t,range:n,match:r,chain:i})=>{let a=Au(e.getAttributes,void 0,r)||{},o=t.tr.delete(n.from,n.to),s=o.doc.resolve(n.from).blockRange(),c=s&&Lr(s,e.type,a);if(!c)return null;if(o.wrap(s,c),e.keepMarks&&e.editor){let{selection:n,storedMarks:r}=t,{splittableMarks:i}=e.editor.extensionManager,a=r||n.$to.parentOffset&&n.$from.marks();if(a){let e=a.filter(e=>i.includes(e.type.name));o.ensureMarks(e)}}if(e.keepAttributes){let t=e.type.name===`bulletList`||e.type.name===`orderedList`?`listItem`:`taskList`;i().updateAttributes(t,a).run()}let l=o.doc.resolve(n.from-1).nodeBefore;l&&l.type===e.type&&Yr(o.doc,n.from-1)&&(!e.joinPredicate||e.joinPredicate(r,l))&&o.join(n.from-1)}})}var dp=class e{constructor(e={}){this.type=`node`,this.name=`node`,this.parent=null,this.child=null,this.config={name:this.name,defaultOptions:{}},this.config={...this.config,...e},this.name=this.config.name,e.defaultOptions&&Object.keys(e.defaultOptions).length>0&&console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`),this.options=this.config.defaultOptions,this.config.addOptions&&(this.options=Au(Q(this,`addOptions`,{name:this.name}))),this.storage=Au(Q(this,`addStorage`,{name:this.name,options:this.options}))||{}}static create(t={}){return new e(t)}configure(e={}){let t=this.extend({...this.config,addOptions:()=>qu(this.options,e)});return t.name=this.name,t.parent=this.parent,t}extend(t={}){let n=new e(t);return n.parent=this,this.child=n,n.name=t.name?t.name:n.parent.name,t.defaultOptions&&Object.keys(t.defaultOptions).length>0&&console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${n.name}".`),n.options=Au(Q(n,`addOptions`,{name:n.name})),n.storage=Au(Q(n,`addStorage`,{name:n.name,options:n.options})),n}},fp=class{constructor(e,t,n){this.isDragging=!1,this.component=e,this.editor=t.editor,this.options={stopEvent:null,ignoreMutation:null,...n},this.extension=t.extension,this.node=t.node,this.decorations=t.decorations,this.innerDecorations=t.innerDecorations,this.view=t.view,this.HTMLAttributes=t.HTMLAttributes,this.getPos=t.getPos,this.mount()}mount(){}get dom(){return this.editor.view.dom}get contentDOM(){return null}onDragStart(e){var t;let{view:n}=this.editor,r=e.target,i=r.nodeType===3?r.parentElement?.closest(`[data-drag-handle]`):r.closest(`[data-drag-handle]`);if(!this.dom||this.contentDOM?.contains(r)||!i)return;let a=0,o=0;if(this.dom!==i){let t=this.dom.getBoundingClientRect(),n=i.getBoundingClientRect(),r=e.offsetX??e.nativeEvent?.offsetX,s=e.offsetY??e.nativeEvent?.offsetY;a=n.x-t.x+r,o=n.y-t.y+s}let s=this.dom.cloneNode(!0);(t=e.dataTransfer)==null||t.setDragImage(s,a,o);let c=this.getPos();if(typeof c!=`number`)return;let l=X.create(n.state.doc,c),u=n.state.tr.setSelection(l);n.dispatch(u)}stopEvent(e){if(!this.dom)return!1;if(typeof this.options.stopEvent==`function`)return this.options.stopEvent({event:e});let t=e.target;if(!this.dom.contains(t)||this.contentDOM?.contains(t))return!1;let n=e.type.startsWith(`drag`),r=e.type===`drop`;if(([`INPUT`,`BUTTON`,`SELECT`,`TEXTAREA`].includes(t.tagName)||t.isContentEditable)&&!r&&!n)return!0;let{isEditable:i}=this.editor,{isDragging:a}=this,o=!!this.node.type.spec.draggable,s=X.isSelectable(this.node),c=e.type===`copy`,l=e.type===`paste`,u=e.type===`cut`,d=e.type===`mousedown`;if(!o&&s&&n&&e.target===this.dom&&e.preventDefault(),o&&n&&!a&&e.target===this.dom)return e.preventDefault(),!1;if(o&&i&&!a&&d){let e=t.closest(`[data-drag-handle]`);e&&(this.dom===e||this.dom.contains(e))&&(this.isDragging=!0,document.addEventListener(`dragend`,()=>{this.isDragging=!1},{once:!0}),document.addEventListener(`drop`,()=>{this.isDragging=!1},{once:!0}),document.addEventListener(`mouseup`,()=>{this.isDragging=!1},{once:!0}))}return!(a||r||c||l||u||d&&s)}ignoreMutation(e){return!this.dom||!this.contentDOM?!0:typeof this.options.ignoreMutation==`function`?this.options.ignoreMutation({mutation:e}):this.node.isLeaf||this.node.isAtom?!0:e.type===`selection`||this.dom.contains(e.target)&&e.type===`childList`&&(jd()||Ad())&&this.editor.isFocused&&[...Array.from(e.addedNodes),...Array.from(e.removedNodes)].every(e=>e.isContentEditable)?!1:this.contentDOM===e.target&&e.type===`attributes`||!this.contentDOM.contains(e.target)}updateAttributes(e){this.editor.commands.command(({tr:t})=>{let n=this.getPos();return typeof n==`number`&&(t.setNodeMarkup(n,void 0,{...this.node.attrs,...e}),!0)})}deleteNode(){let e=this.getPos();if(typeof e!=`number`)return;let t=e+this.node.nodeSize;this.editor.commands.deleteRange({from:e,to:t})}};function pp(e){return new Xu({find:e.find,handler:({state:t,range:n,match:r,pasteEvent:i})=>{let a=Au(e.getAttributes,void 0,r,i);if(a===!1||a===null)return null;let{tr:o}=t,s=r[r.length-1],c=r[0],l=n.to;if(s){let r=c.search(/\S/),i=n.from+c.indexOf(s),u=i+s.length;if(Af(n.from,n.to,t.doc).filter(t=>t.mark.type.excluded.find(n=>n===e.type&&n!==t.mark.type)).filter(e=>e.to>i).length)return null;u<n.to&&o.delete(u,n.to),i>n.from&&o.delete(n.from+r,i),l=n.from+r+s.length,o.addMark(n.from+r,l,e.type.create(a||{})),o.removeStoredMark(e.type)}}})}function mp(e,t){let{selection:n}=e,{$from:r}=n;if(n instanceof X){let e=r.index();return r.parent.canReplaceWith(e,e+1,t)}let i=r.depth;for(;i>=0;){let e=r.index(i);if(r.node(i).contentMatchAt(e).matchType(t))return!0;--i}return!1}function hp(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,`default`)?e.default:e}var gp={exports:{}},_p={},vp
/**
* @license React
* use-sync-external-store-shim.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
;function yp(){if(vp)return _p;vp=1;var e=f.default;function t(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var n=typeof Object.is==`function`?Object.is:t,r=e.useState,i=e.useEffect,a=e.useLayoutEffect,o=e.useDebugValue;function s(e,t){var n=t(),s=r({inst:{value:n,getSnapshot:t}}),l=s[0].inst,u=s[1];return a(function(){l.value=n,l.getSnapshot=t,c(l)&&u({inst:l})},[e,n,t]),i(function(){return c(l)&&u({inst:l}),e(function(){c(l)&&u({inst:l})})},[e]),o(n),n}function c(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!n(e,r)}catch{return!0}}function l(e,t){return t()}var u=typeof window>`u`||window.document===void 0||window.document.createElement===void 0?l:s;return _p.useSyncExternalStore=e.useSyncExternalStore===void 0?u:e.useSyncExternalStore,_p}
/**
* @license React
* use-sync-external-store-shim.development.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
gp.exports=yp();var bp=gp.exports;let xp=(...e)=>t=>{e.forEach(e=>{typeof e==`function`?e(t):e&&(e.current=t)})},Sp=({contentComponent:e})=>{let t=bp.useSyncExternalStore(e.subscribe,e.getSnapshot,e.getServerSnapshot);return f.default.createElement(f.default.Fragment,null,Object.values(t))};function Cp(){let e=new Set,t={};return{subscribe(t){return e.add(t),()=>{e.delete(t)}},getSnapshot(){return t},getServerSnapshot(){return t},setRenderer(n,r){t={...t,[n]:p.default.createPortal(r.reactElement,r.element,n)},e.forEach(e=>e())},removeRenderer(n){let r={...t};delete r[n],t=r,e.forEach(e=>e())}}}var wp=class extends f.default.Component{constructor(e){super(e),this.editorContentRef=f.default.createRef(),this.initialized=!1,this.state={hasContentComponentInitialized:!!e.editor?.contentComponent}}componentDidMount(){this.init()}componentDidUpdate(){this.init()}init(){let e=this.props.editor;if(e&&!e.isDestroyed&&e.options.element){if(e.contentComponent)return;let t=this.editorContentRef.current;t.append(...e.options.element.childNodes),e.setOptions({element:t}),e.contentComponent=Cp(),this.state.hasContentComponentInitialized||(this.unsubscribeToContentComponent=e.contentComponent.subscribe(()=>{this.setState(e=>e.hasContentComponentInitialized?e:{hasContentComponentInitialized:!0}),this.unsubscribeToContentComponent&&this.unsubscribeToContentComponent()})),e.createNodeViews(),this.initialized=!0}}componentWillUnmount(){let e=this.props.editor;if(!e||(this.initialized=!1,e.isDestroyed||e.view.setProps({nodeViews:{}}),this.unsubscribeToContentComponent&&this.unsubscribeToContentComponent(),e.contentComponent=null,!e.options.element.firstChild))return;let t=document.createElement(`div`);t.append(...e.options.element.childNodes),e.setOptions({element:t})}render(){let{editor:e,innerRef:t,...n}=this.props;return f.default.createElement(f.default.Fragment,null,f.default.createElement(`div`,{ref:xp(t,this.editorContentRef),...n}),e?.contentComponent&&f.default.createElement(Sp,{contentComponent:e.contentComponent}))}};let Tp=(0,f.forwardRef)((e,t)=>{let n=f.default.useMemo(()=>Math.floor(Math.random()*0xffffffff).toString(),[e.editor]);return f.default.createElement(wp,{key:n,innerRef:t,...e})}),Ep=f.default.memo(Tp);var Dp=hp(function e(t,n){if(t===n)return!0;if(t&&n&&typeof t==`object`&&typeof n==`object`){if(t.constructor!==n.constructor)return!1;var r,i,a;if(Array.isArray(t)){if(r=t.length,r!=n.length)return!1;for(i=r;i--!==0;)if(!e(t[i],n[i]))return!1;return!0}if(t instanceof Map&&n instanceof Map){if(t.size!==n.size)return!1;for(i of t.entries())if(!n.has(i[0]))return!1;for(i of t.entries())if(!e(i[1],n.get(i[0])))return!1;return!0}if(t instanceof Set&&n instanceof Set){if(t.size!==n.size)return!1;for(i of t.entries())if(!n.has(i[0]))return!1;return!0}if(ArrayBuffer.isView(t)&&ArrayBuffer.isView(n)){if(r=t.length,r!=n.length)return!1;for(i=r;i--!==0;)if(t[i]!==n[i])return!1;return!0}if(t.constructor===RegExp)return t.source===n.source&&t.flags===n.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===n.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===n.toString();if(a=Object.keys(t),r=a.length,r!==Object.keys(n).length)return!1;for(i=r;i--!==0;)if(!Object.prototype.hasOwnProperty.call(n,a[i]))return!1;for(i=r;i--!==0;){var o=a[i];if(!(o===`_owner`&&t.$$typeof)&&!e(t[o],n[o]))return!1}return!0}return t!==t&&n!==n}),Op={exports:{}},kp={},Ap
/**
* @license React
* use-sync-external-store-shim/with-selector.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
;function jp(){if(Ap)return kp;Ap=1;var e=f.default,t=bp;function n(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var r=typeof Object.is==`function`?Object.is:n,i=t.useSyncExternalStore,a=e.useRef,o=e.useEffect,s=e.useMemo,c=e.useDebugValue;return kp.useSyncExternalStoreWithSelector=function(e,t,n,l,u){var d=a(null);if(d.current===null){var f={hasValue:!1,value:null};d.current=f}else f=d.current;d=s(function(){function e(e){if(!i){if(i=!0,a=e,e=l(e),u!==void 0&&f.hasValue){var t=f.value;if(u(t,e))return o=t}return o=e}if(t=o,r(a,e))return t;var n=l(e);return u!==void 0&&u(t,n)?t:(a=e,o=n)}var i=!1,a,o,s=n===void 0?null:n;return[function(){return e(t())},s===null?void 0:function(){return e(s())}]},[t,n,l,u]);var p=i(e,d[0],d[1]);return o(function(){f.hasValue=!0,f.value=p},[p]),c(p),p},kp}
/**
* @license React
* use-sync-external-store-shim/with-selector.development.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
Op.exports=jp();var Mp=Op.exports;let Np=typeof window<`u`?f.useLayoutEffect:f.useEffect;var Pp=class{constructor(e){this.transactionNumber=0,this.lastTransactionNumber=0,this.subscribers=new Set,this.editor=e,this.lastSnapshot={editor:e,transactionNumber:0},this.getSnapshot=this.getSnapshot.bind(this),this.getServerSnapshot=this.getServerSnapshot.bind(this),this.watch=this.watch.bind(this),this.subscribe=this.subscribe.bind(this)}getSnapshot(){return this.transactionNumber===this.lastTransactionNumber||(this.lastTransactionNumber=this.transactionNumber,this.lastSnapshot={editor:this.editor,transactionNumber:this.transactionNumber}),this.lastSnapshot}getServerSnapshot(){return{editor:null,transactionNumber:0}}subscribe(e){return this.subscribers.add(e),()=>{this.subscribers.delete(e)}}watch(e){if(this.editor=e,this.editor){let e=()=>{this.transactionNumber+=1,this.subscribers.forEach(e=>e())},t=this.editor;return t.on(`transaction`,e),()=>{t.off(`transaction`,e)}}}};function Fp(e){let[t]=(0,f.useState)(()=>new Pp(e.editor)),n=Mp.useSyncExternalStoreWithSelector(t.subscribe,t.getSnapshot,t.getServerSnapshot,e.selector,e.equalityFn??Dp);return Np(()=>t.watch(e.editor),[e.editor,t]),(0,f.useDebugValue)(n),n}let Ip=typeof window>`u`,Lp=Ip||!!(typeof window<`u`&&window.next);var Rp=class e{constructor(e){this.editor=null,this.subscriptions=new Set,this.isComponentMounted=!1,this.previousDeps=null,this.instanceId=``,this.options=e,this.subscriptions=new Set,this.setEditor(this.getInitialEditor()),this.scheduleDestroy(),this.getEditor=this.getEditor.bind(this),this.getServerSnapshot=this.getServerSnapshot.bind(this),this.subscribe=this.subscribe.bind(this),this.refreshEditorInstance=this.refreshEditorInstance.bind(this),this.scheduleDestroy=this.scheduleDestroy.bind(this),this.onRender=this.onRender.bind(this),this.createEditor=this.createEditor.bind(this)}setEditor(e){this.editor=e,this.instanceId=Math.random().toString(36).slice(2,9),this.subscriptions.forEach(e=>e())}getInitialEditor(){return this.options.current.immediatelyRender===void 0?Ip||Lp?null:this.createEditor():(this.options.current.immediatelyRender,this.options.current.immediatelyRender?this.createEditor():null)}createEditor(){return new op({...this.options.current,onBeforeCreate:(...e)=>{var t;return(t=this.options.current).onBeforeCreate?.call(t,...e)},onBlur:(...e)=>{var t;return(t=this.options.current).onBlur?.call(t,...e)},onCreate:(...e)=>{var t;return(t=this.options.current).onCreate?.call(t,...e)},onDestroy:(...e)=>{var t;return(t=this.options.current).onDestroy?.call(t,...e)},onFocus:(...e)=>{var t;return(t=this.options.current).onFocus?.call(t,...e)},onSelectionUpdate:(...e)=>{var t;return(t=this.options.current).onSelectionUpdate?.call(t,...e)},onTransaction:(...e)=>{var t;return(t=this.options.current).onTransaction?.call(t,...e)},onUpdate:(...e)=>{var t;return(t=this.options.current).onUpdate?.call(t,...e)},onContentError:(...e)=>{var t;return(t=this.options.current).onContentError?.call(t,...e)},onDrop:(...e)=>{var t;return(t=this.options.current).onDrop?.call(t,...e)},onPaste:(...e)=>{var t;return(t=this.options.current).onPaste?.call(t,...e)}})}getEditor(){return this.editor}getServerSnapshot(){return null}subscribe(e){return this.subscriptions.add(e),()=>{this.subscriptions.delete(e)}}static compareOptions(e,t){return Object.keys(e).every(n=>[`onCreate`,`onBeforeCreate`,`onDestroy`,`onUpdate`,`onTransaction`,`onFocus`,`onBlur`,`onSelectionUpdate`,`onContentError`,`onDrop`,`onPaste`].includes(n)?!0:n===`extensions`&&e.extensions&&t.extensions?e.extensions.length===t.extensions.length&&e.extensions.every((e,n)=>e===t.extensions?.[n]):e[n]===t[n])}onRender(t){return()=>(this.isComponentMounted=!0,clearTimeout(this.scheduledDestructionTimeout),this.editor&&!this.editor.isDestroyed&&t.length===0?e.compareOptions(this.options.current,this.editor.options)||this.editor.setOptions({...this.options.current,editable:this.editor.isEditable}):this.refreshEditorInstance(t),()=>{this.isComponentMounted=!1,this.scheduleDestroy()})}refreshEditorInstance(e){if(this.editor&&!this.editor.isDestroyed){if(this.previousDeps===null){this.previousDeps=e;return}if(this.previousDeps.length===e.length&&this.previousDeps.every((t,n)=>t===e[n]))return}this.editor&&!this.editor.isDestroyed&&this.editor.destroy(),this.setEditor(this.createEditor()),this.previousDeps=e}scheduleDestroy(){let e=this.instanceId,t=this.editor;this.scheduledDestructionTimeout=setTimeout(()=>{this.isComponentMounted&&this.instanceId===e?t&&t.setOptions(this.options.current):t&&!t.isDestroyed&&(t.destroy(),this.instanceId===e&&this.setEditor(null))},1)}};function zp(e={},t=[]){let n=(0,f.useRef)(e);n.current=e;let[r]=(0,f.useState)(()=>new Rp(n)),i=bp.useSyncExternalStore(r.subscribe,r.getEditor,r.getServerSnapshot);return(0,f.useDebugValue)(i),(0,f.useEffect)(r.onRender(t)),Fp({editor:i,selector:({transactionNumber:t})=>e.shouldRerenderOnTransaction===!1?null:e.immediatelyRender&&t===0?0:t+1}),i}(0,f.createContext)({editor:null}).Consumer;let Bp=(0,f.createContext)({onDragStart:void 0}),Vp=()=>(0,f.useContext)(Bp),Hp=f.default.forwardRef((e,t)=>{let{onDragStart:n}=Vp(),r=e.as||`div`;return f.default.createElement(r,{...e,ref:t,"data-node-view-wrapper":``,onDragStart:n,style:{whiteSpace:`normal`,...e.style}})});function Up(e){return!!(typeof e==`function`&&e.prototype&&e.prototype.isReactComponent)}function Wp(e){return!(typeof e!=`object`||!e.$$typeof||e.$$typeof.toString()!==`Symbol(react.forward_ref)`&&e.$$typeof.description!==`react.forward_ref`)}function Gp(e){return!(typeof e!=`object`||!e.$$typeof||e.$$typeof.toString()!==`Symbol(react.memo)`&&e.$$typeof.description!==`react.memo`)}function Kp(e){if(Up(e)||Wp(e))return!0;if(Gp(e)){let t=e.type;if(t)return Up(t)||Wp(t)}return!1}function qp(){try{if(f.version)return parseInt(f.version.split(`.`)[0],10)>=19}catch{}return!1}var Jp=class{constructor(e,{editor:t,props:n={},as:r=`div`,className:i=``}){this.ref=null,this.id=Math.floor(Math.random()*0xffffffff).toString(),this.component=e,this.editor=t,this.props=n,this.element=document.createElement(r),this.element.classList.add(`react-renderer`),i&&this.element.classList.add(...i.split(` `)),this.editor.isInitialized?(0,p.flushSync)(()=>{this.render()}):queueMicrotask(()=>{this.render()})}render(){var e;let t=this.component,n=this.props,r=this.editor,i=qp(),a=Kp(t),o={...n};o.ref&&!(i||a)&&delete o.ref,!o.ref&&(i||a)&&(o.ref=e=>{this.ref=e}),this.reactElement=f.default.createElement(t,{...o}),(e=r?.contentComponent)==null||e.setRenderer(this.id,this)}updateProps(e={}){this.props={...this.props,...e},this.render()}destroy(){var e;(e=this.editor?.contentComponent)==null||e.removeRenderer(this.id)}updateAttributes(e){Object.keys(e).forEach(t=>{this.element.setAttribute(t,e[t])})}},Yp=class extends fp{constructor(e,t,n){if(super(e,t,n),!this.node.isLeaf){this.contentDOMElement=this.options.contentDOMElementTag?document.createElement(this.options.contentDOMElementTag):document.createElement(this.node.isInline?`span`:`div`),this.contentDOMElement.dataset.nodeViewContentReact=``,this.contentDOMElement.dataset.nodeViewWrapper=``,this.contentDOMElement.style.whiteSpace=`inherit`;let e=this.dom.querySelector(`[data-node-view-content]`);if(!e)return;e.appendChild(this.contentDOMElement)}}mount(){let e={editor:this.editor,node:this.node,decorations:this.decorations,innerDecorations:this.innerDecorations,view:this.view,selected:!1,extension:this.extension,HTMLAttributes:this.HTMLAttributes,getPos:()=>this.getPos(),updateAttributes:(e={})=>this.updateAttributes(e),deleteNode:()=>this.deleteNode(),ref:(0,f.createRef)()};if(!this.component.displayName){let e=e=>e.charAt(0).toUpperCase()+e.substring(1);this.component.displayName=e(this.extension.name)}let t={onDragStart:this.onDragStart.bind(this),nodeViewContentRef:e=>{e&&this.contentDOMElement&&e.firstChild!==this.contentDOMElement&&(e.hasAttribute(`data-node-view-wrapper`)&&e.removeAttribute(`data-node-view-wrapper`),e.appendChild(this.contentDOMElement))}},n=this.component,r=(0,f.memo)(e=>f.default.createElement(Bp.Provider,{value:t},(0,f.createElement)(n,e)));r.displayName=`ReactNodeView`;let i=this.node.isInline?`span`:`div`;this.options.as&&(i=this.options.as);let{className:a=``}=this.options;this.handleSelectionUpdate=this.handleSelectionUpdate.bind(this),this.renderer=new Jp(r,{editor:this.editor,props:e,as:i,className:`node-${this.node.type.name} ${a}`.trim()}),this.editor.on(`selectionUpdate`,this.handleSelectionUpdate),this.updateElementAttributes()}get dom(){if(this.renderer.element.firstElementChild&&!this.renderer.element.firstElementChild?.hasAttribute(`data-node-view-wrapper`))throw Error(`Please use the NodeViewWrapper component for your node view.`);return this.renderer.element}get contentDOM(){return this.node.isLeaf?null:this.contentDOMElement}handleSelectionUpdate(){let{from:e,to:t}=this.editor.state.selection,n=this.getPos();if(typeof n==`number`){if(e<=n&&t>=n+this.node.nodeSize){if(this.renderer.props.selected)return;this.selectNode()}else{if(!this.renderer.props.selected)return;this.deselectNode()}}}update(e,t,n){let r=e=>{this.renderer.updateProps(e),typeof this.options.attrs==`function`&&this.updateElementAttributes()};if(e.type!==this.node.type)return!1;if(typeof this.options.update==`function`){let i=this.node,a=this.decorations,o=this.innerDecorations;return this.node=e,this.decorations=t,this.innerDecorations=n,this.options.update({oldNode:i,oldDecorations:a,newNode:e,newDecorations:t,oldInnerDecorations:o,innerDecorations:n,updateProps:()=>r({node:e,decorations:t,innerDecorations:n})})}return e===this.node&&this.decorations===t&&this.innerDecorations===n||(this.node=e,this.decorations=t,this.innerDecorations=n,r({node:e,decorations:t,innerDecorations:n})),!0}selectNode(){this.renderer.updateProps({selected:!0}),this.renderer.element.classList.add(`ProseMirror-selectednode`)}deselectNode(){this.renderer.updateProps({selected:!1}),this.renderer.element.classList.remove(`ProseMirror-selectednode`)}destroy(){this.renderer.destroy(),this.editor.off(`selectionUpdate`,this.handleSelectionUpdate),this.contentDOMElement=null}updateElementAttributes(){if(this.options.attrs){let e={};if(typeof this.options.attrs==`function`){let t=this.editor.extensionManager.attributes,n=Ou(this.node,t);e=this.options.attrs({node:this.node,HTMLAttributes:n})}else e=this.options.attrs;this.renderer.updateAttributes(e)}}};function Xp(e,t){return n=>n.editor.contentComponent?new Yp(e,n,t):{}}let Zp=e=>{if(!e.children.length)return;let t=e.querySelectorAll(`span`);t&&t.forEach(e=>{let t=e.getAttribute(`style`),n=(e.parentElement?.closest(`span`))?.getAttribute(`style`);e.setAttribute(`style`,`${n};${t}`)})},Qp=Ju.create({name:`textStyle`,priority:101,addOptions(){return{HTMLAttributes:{},mergeNestedSpanStyles:!1}},parseHTML(){return[{tag:`span`,getAttrs:e=>e.hasAttribute(`style`)?(this.options.mergeNestedSpanStyles&&Zp(e),{}):!1}]},renderHTML({HTMLAttributes:e}){return[`span`,Du(this.options.HTMLAttributes,e),0]},addCommands(){return{removeEmptyTextStyle:()=>({tr:e})=>{let{selection:t}=e;return e.doc.nodesBetween(t.from,t.to,(t,n)=>{if(t.isTextblock)return!0;t.marks.filter(e=>e.type===this.type).some(e=>Object.values(e.attrs).some(e=>!!e))||e.removeMark(n,n+t.nodeSize,this.type)}),!0}}}}),$p=id.create({name:`color`,addOptions(){return{types:[`textStyle`]}},addGlobalAttributes(){return[{types:this.options.types,attributes:{color:{default:null,parseHTML:e=>e.style.color?.replace(/['"]+/g,``),renderHTML:e=>e.color?{style:`color: ${e.color}`}:{}}}}]},addCommands(){return{setColor:e=>({chain:t})=>t().setMark(`textStyle`,{color:e}).run(),unsetColor:()=>({chain:e})=>e().setMark(`textStyle`,{color:null}).removeEmptyTextStyle().run()}}}),em=/(?:^|\s)(==(?!\s+==)((?:[^=]+))==(?!\s+==))$/,tm=/(?:^|\s)(==(?!\s+==)((?:[^=]+))==(?!\s+==))/g,nm=Ju.create({name:`highlight`,addOptions(){return{multicolor:!1,HTMLAttributes:{}}},addAttributes(){return this.options.multicolor?{color:{default:null,parseHTML:e=>e.getAttribute(`data-color`)||e.style.backgroundColor,renderHTML:e=>e.color?{"data-color":e.color,style:`background-color: ${e.color}; color: inherit`}:{}}}:{}},parseHTML(){return[{tag:`mark`}]},renderHTML({HTMLAttributes:e}){return[`mark`,Du(this.options.HTMLAttributes,e),0]},addCommands(){return{setHighlight:e=>({commands:t})=>t.setMark(this.name,e),toggleHighlight:e=>({commands:t})=>t.toggleMark(this.name,e),unsetHighlight:()=>({commands:e})=>e.unsetMark(this.name)}},addKeyboardShortcuts(){return{"Mod-Shift-h":()=>this.editor.commands.toggleHighlight()}},addInputRules(){return[sp({find:em,type:this.type})]},addPasteRules(){return[pp({find:tm,type:this.type})]}}),rm=`numeric`,im=`ascii`,am=`alpha`,om=`asciinumeric`,sm=`alphanumeric`,cm=`domain`,lm=`emoji`,um=`whitespace`;function dm(e,t){return e in t||(t[e]=[]),t[e]}function fm(e,t,n){t[rm]&&(t[om]=!0,t[sm]=!0),t[im]&&(t[om]=!0,t[am]=!0),t[om]&&(t[sm]=!0),t[am]&&(t[sm]=!0),t[sm]&&(t[cm]=!0),t[lm]&&(t[cm]=!0);for(let r in t){let t=dm(r,n);t.indexOf(e)<0&&t.push(e)}}function pm(e,t){let n={};for(let r in t)t[r].indexOf(e)>=0&&(n[r]=!0);return n}function mm(e=null){this.j={},this.jr=[],this.jd=null,this.t=e}mm.groups={},mm.prototype={accepts(){return!!this.t},go(e){let t=this,n=t.j[e];if(n)return n;for(let n=0;n<t.jr.length;n++){let r=t.jr[n][0],i=t.jr[n][1];if(i&&r.test(e))return i}return t.jd},has(e,t=!1){return t?e in this.j:!!this.go(e)},ta(e,t,n,r){for(let i=0;i<e.length;i++)this.tt(e[i],t,n,r)},tr(e,t,n,r){r||=mm.groups;let i;return t&&t.j?i=t:(i=new mm(t),n&&r&&fm(t,n,r)),this.jr.push([e,i]),i},ts(e,t,n,r){let i=this,a=e.length;if(!a)return i;for(let t=0;t<a-1;t++)i=i.tt(e[t]);return i.tt(e[a-1],t,n,r)},tt(e,t,n,r){r||=mm.groups;let i=this;if(t&&t.j)return i.j[e]=t,t;let a=t,o,s=i.go(e);return s?(o=new mm,Object.assign(o.j,s.j),o.jr.push.apply(o.jr,s.jr),o.jd=s.jd,o.t=s.t):o=new mm,a&&(r&&(o.t&&typeof o.t==`string`?fm(a,Object.assign(pm(o.t,r),n),r):n&&fm(a,n,r)),o.t=a),i.j[e]=o,o}};let hm=(e,t,n,r,i)=>e.ta(t,n,r,i),gm=(e,t,n,r,i)=>e.tr(t,n,r,i),_m=(e,t,n,r,i)=>e.ts(t,n,r,i),$=(e,t,n,r,i)=>e.tt(t,n,r,i),vm=`WORD`,ym=`UWORD`,bm=`ASCIINUMERICAL`,xm=`ALPHANUMERICAL`,Sm=`LOCALHOST`,Cm=`UTLD`,wm=`SCHEME`,Tm=`SLASH_SCHEME`,Em=`OPENBRACE`,Dm=`CLOSEBRACE`,Om=`OPENBRACKET`,km=`CLOSEBRACKET`,Am=`OPENPAREN`,jm=`CLOSEPAREN`,Mm=`OPENANGLEBRACKET`,Nm=`CLOSEANGLEBRACKET`,Pm=`FULLWIDTHLEFTPAREN`,Fm=`FULLWIDTHRIGHTPAREN`,Im=`LEFTCORNERBRACKET`,Lm=`RIGHTCORNERBRACKET`,Rm=`LEFTWHITECORNERBRACKET`,zm=`RIGHTWHITECORNERBRACKET`,Bm=`FULLWIDTHLESSTHAN`,Vm=`FULLWIDTHGREATERTHAN`,Hm=`AMPERSAND`,Um=`APOSTROPHE`,Wm=`ASTERISK`,Gm=`BACKSLASH`,Km=`BACKTICK`,qm=`CARET`,Jm=`COLON`,Ym=`COMMA`,Xm=`DOLLAR`,Zm=`EQUALS`,Qm=`EXCLAMATION`,$m=`HYPHEN`,eh=`PERCENT`,th=`PIPE`,nh=`PLUS`,rh=`POUND`,ih=`QUERY`,ah=`QUOTE`,oh=`FULLWIDTHMIDDLEDOT`,sh=`SEMI`,ch=`SLASH`,lh=`TILDE`,uh=`UNDERSCORE`,dh=`EMOJI`;var fh=Object.freeze({__proto__:null,ALPHANUMERICAL:xm,AMPERSAND:Hm,APOSTROPHE:Um,ASCIINUMERICAL:bm,ASTERISK:Wm,AT:`AT`,BACKSLASH:Gm,BACKTICK:Km,CARET:qm,CLOSEANGLEBRACKET:Nm,CLOSEBRACE:Dm,CLOSEBRACKET:km,CLOSEPAREN:jm,COLON:Jm,COMMA:Ym,DOLLAR:Xm,DOT:`DOT`,EMOJI:dh,EQUALS:Zm,EXCLAMATION:Qm,FULLWIDTHGREATERTHAN:Vm,FULLWIDTHLEFTPAREN:Pm,FULLWIDTHLESSTHAN:Bm,FULLWIDTHMIDDLEDOT:oh,FULLWIDTHRIGHTPAREN:Fm,HYPHEN:$m,LEFTCORNERBRACKET:Im,LEFTWHITECORNERBRACKET:Rm,LOCALHOST:Sm,NL:`NL`,NUM:`NUM`,OPENANGLEBRACKET:Mm,OPENBRACE:Em,OPENBRACKET:Om,OPENPAREN:Am,PERCENT:eh,PIPE:th,PLUS:nh,POUND:rh,QUERY:ih,QUOTE:ah,RIGHTCORNERBRACKET:Lm,RIGHTWHITECORNERBRACKET:zm,SCHEME:wm,SEMI:sh,SLASH:ch,SLASH_SCHEME:Tm,SYM:`SYM`,TILDE:lh,TLD:`TLD`,UNDERSCORE:uh,UTLD:Cm,UWORD:ym,WORD:vm,WS:`WS`});let ph=/[a-z]/,mh=/[a-z]/i,hh=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]|\u{FE0F}/u;try{mh=RegExp(`\\p{L}`,`u`),hh=RegExp(`\\p{Emoji}`,`u`)}catch{}let gh=/\d/,_h=/\s/,vh=null,yh=null;function bh(e=[]){let t={};mm.groups=t;let n=new mm;vh??=wh(`aaa1rp3bb0ott3vie4c1le2ogado5udhabi7c0ademy5centure6ountant0s9o1tor4d0s1ult4e0g1ro2tna4f0l1rica5g0akhan5ency5i0g1rbus3force5tel5kdn3l0ibaba4pay4lfinanz6state5y2sace3tom5m0azon4ericanexpress7family11x2fam3ica3sterdam8nalytics7droid5quan4z2o0l2partments8p0le4q0uarelle8r0ab1mco4chi3my2pa2t0e3s0da2ia2sociates9t0hleta5torney7u0ction5di0ble3o3spost5thor3o0s4w0s2x0a2z0ure5ba0by2idu3namex4d1k2r0celona5laycard4s5efoot5gains6seball5ketball8uhaus5yern5b0c1t1va3cg1n2d1e0ats2uty4er2rlin4st0buy5t2f1g1h0arti5i0ble3d1ke2ng0o3o1z2j1lack0friday9ockbuster8g1omberg7ue3m0s1w2n0pparibas9o0ats3ehringer8fa2m1nd2o0k0ing5sch2tik2on4t1utique6x2r0adesco6idgestone9oadway5ker3ther5ussels7s1t1uild0ers6siness6y1zz3v1w1y1z0h3ca0b1fe2l0l1vinklein9m0era3p2non3petown5ital0one8r0avan4ds2e0er0s4s2sa1e1h1ino4t0ering5holic7ba1n1re3c1d1enter4o1rn3f0a1d2g1h0anel2nel4rity4se2t2eap3intai5ristmas6ome4urch5i0priani6rcle4sco3tadel4i0c2y3k1l0aims4eaning6ick2nic1que6othing5ud3ub0med6m1n1o0ach3des3ffee4llege4ogne5m0mbank4unity6pany2re3uter5sec4ndos3struction8ulting7tact3ractors9oking4l1p2rsica5untry4pon0s4rses6pa2r0edit0card4union9icket5own3s1uise0s6u0isinella9v1w1x1y0mru3ou3z2dad1nce3ta1e1ing3sun4y2clk3ds2e0al0er2s3gree4livery5l1oitte5ta3mocrat6ntal2ist5si0gn4v2hl2iamonds6et2gital5rect0ory7scount3ver5h2y2j1k1m1np2o0cs1tor4g1mains5t1wnload7rive4tv2ubai3pont4rban5vag2r2z2earth3t2c0o2deka3u0cation8e1g1mail3erck5nergy4gineer0ing9terprises10pson4quipment8r0icsson6ni3s0q1tate5t1u0rovision8s2vents5xchange6pert3osed4ress5traspace10fage2il1rwinds6th3mily4n0s2rm0ers5shion4t3edex3edback6rrari3ero6i0delity5o2lm2nal1nce1ial7re0stone6mdale6sh0ing5t0ness6j1k1lickr3ghts4r2orist4wers5y2m1o0o0d1tball6rd1ex2sale4um3undation8x2r0ee1senius7l1ogans4ntier7tr2ujitsu5n0d2rniture7tbol5yi3ga0l0lery3o1up4me0s3p1rden4y2b0iz3d0n2e0a1nt0ing5orge5f1g0ee3h1i0ft0s3ves2ing5l0ass3e1obal2o4m0ail3bh2o1x2n1odaddy5ld0point6f2odyear5g0le4p1t1v2p1q1r0ainger5phics5tis4een3ipe3ocery4up4s1t1u0cci3ge2ide2tars5ru3w1y2hair2mburg5ngout5us3bo2dfc0bank7ealth0care8lp1sinki6re1mes5iphop4samitsu7tachi5v2k0t2m1n1ockey4ldings5iday5medepot5goods5s0ense7nda3rse3spital5t0ing5t0els3mail5use3w2r1sbc3t1u0ghes5yatt3undai7ibm2cbc2e1u2d1e0ee3fm2kano4l1m0amat4db2mo0bilien9n0c1dustries8finiti5o2g1k1stitute6urance4e4t0ernational10uit4vestments10o1piranga7q1r0ish4s0maili5t0anbul7t0au2v3jaguar4va3cb2e0ep2tzt3welry6io2ll2m0p2nj2o0bs1urg4t1y2p0morgan6rs3uegos6kaufen5ddi3e0rryhotels6properties14fh2g1h1i0a1ds2m1ndle4tchen5wi3m1n1oeln3matsu5sher5p0mg2n2r0d1ed3uokgroup8w1y0oto4z2la0caixa5mborghini8er3nd0rover6xess5salle5t0ino3robe5w0yer5b1c1ds2ease3clerc5frak4gal2o2xus4gbt3i0dl2fe0insurance9style7ghting6ke2lly3mited4o2ncoln4k2ve1ing5k1lc1p2oan0s3cker3us3l1ndon4tte1o3ve3pl0financial11r1s1t0d0a3u0ndbeck6xe1ury5v1y2ma0drid4if1son4keup4n0agement7go3p1rket0ing3s4riott5shalls7ttel5ba2c0kinsey7d1e0d0ia3et2lbourne7me1orial6n0u2rck0msd7g1h1iami3crosoft7l1ni1t2t0subishi9k1l0b1s2m0a2n1o0bi0le4da2e1i1m1nash3ey2ster5rmon3tgage6scow4to0rcycles9v0ie4p1q1r1s0d2t0n1r2u0seum3ic4v1w1x1y1z2na0b1goya4me2vy3ba2c1e0c1t0bank4flix4work5ustar5w0s2xt0direct7us4f0l2g0o2hk2i0co2ke1on3nja3ssan1y5l1o0kia3rton4w0ruz3tv4p1r0a1w2tt2u1yc2z2obi1server7ffice5kinawa6layan0group9lo3m0ega4ne1g1l0ine5oo2pen3racle3nge4g0anic5igins6saka4tsuka4t2vh3pa0ge2nasonic7ris2s1tners4s1y3y2ccw3e0t2f0izer5g1h0armacy6d1ilips5one2to0graphy6s4ysio5ics1tet2ures6d1n0g1k2oneer5zza4k1l0ace2y0station9umbing5s3m1n0c2ohl2ker3litie5rn2st3r0axi3ess3ime3o0d0uctions8f1gressive8mo2perties3y5tection8u0dential9s1t1ub2w0c2y2qa1pon3uebec3st5racing4dio4e0ad1lestate6tor2y4cipes5d0umbrella9hab3ise0n3t2liance6n0t0als5pair3ort3ublican8st0aurant8view0s5xroth6ich0ardli6oh3l1o1p2o0cks3deo3gers4om3s0vp3u0gby3hr2n2w0e2yukyu6sa0arland6fe0ty4kura4le1on3msclub4ung5ndvik0coromant12ofi4p1rl2s1ve2xo3b0i1s2c0b1haeffler7midt4olarships8ol3ule3warz5ience5ot3d1e0arch3t2cure1ity6ek2lect4ner3rvices6ven3w1x0y3fr2g1h0angrila6rp3ell3ia1ksha5oes2p0ping5uji3w3i0lk2na1gles5te3j1k0i0n2y0pe4l0ing4m0art3ile4n0cf3o0ccer3ial4ftbank4ware6hu2lar2utions7ng1y2y2pa0ce3ort2t3r0l2s1t0ada2ples4r1tebank4farm7c0group6ockholm6rage3e3ream4udio2y3yle4u0cks3pplies3y2ort5rf1gery5zuki5v1watch4iss4x1y0dney4stems6z2tab1ipei4lk2obao4rget4tamotors6r2too4x0i3c0i2d0k2eam2ch0nology8l1masek5nnis4va3f1g1h0d1eater2re6iaa2ckets5enda4ps2res2ol4j0maxx4x2k0maxx5l1m0all4n1o0day3kyo3ols3p1ray3shiba5tal3urs3wn2yota3s3r0ade1ing4ining5vel0ers0insurance16ust3v2t1ube2i1nes3shu4v0s2w1z2ua1bank3s2g1k1nicom3versity8o2ol2ps2s1y1z2va0cations7na1guard7c1e0gas3ntures6risign5mögensberater2ung14sicherung10t2g1i0ajes4deo3g1king4llas4n1p1rgin4sa1ion4va1o3laanderen9n1odka3lvo3te1ing3o2yage5u2wales2mart4ter4ng0gou5tch0es6eather0channel12b0cam3er2site5d0ding5ibo2r3f1hoswho6ien2ki2lliamhill9n0dows4e1ners6me2oodside6rk0s2ld3w2s1tc1f3xbox3erox4ihuan4n2xx2yz3yachts4hoo3maxun5ndex5e1odobashi7ga2kohama6u0tube6t1un3za0ppos4ra3ero3ip2m1one3uerich6w2`),yh??=wh(`ελ1υ2бг1ел3дети4ею2католик6ом3мкд2он1сква6онлайн5рг3рус2ф2сайт3рб3укр3қаз3հայ3ישראל5קום3ابوظبي5رامكو5لاردن4بحرين5جزائر5سعودية6عليان5مغرب5مارات5یران5بارت2زار4يتك3ھارت5تونس4سودان3رية5شبكة4عراق2ب2مان4فلسطين6قطر3كاثوليك6وم3مصر2ليسيا5وريتانيا7قع4همراه5پاکستان7ڀارت4कॉम3नेट3भारत0म्3ोत5संगठन5বাংলা5ভারত2ৰত4ਭਾਰਤ4ભારત4ଭାରତ4இந்தியா6லங்கை6சிங்கப்பூர்11భారత్5ಭಾರತ4ഭാരതം5ලංකා4คอม3ไทย3ລາວ3გე2みんな3アマゾン4クラウド4グーグル4コム2ストア3セール3ファッション6ポイント4世界2中信1国1國1文网3亚马逊3企业2佛山2信息2健康2八卦2公司1益2台湾1灣2商城1店1标2嘉里0大酒店5在线2大拿2天主教3娱乐2家電2广东2微博2慈善2我爱你3手机2招聘2政务1府2新加坡2闻2时尚2書籍2机构2淡马锡3游戏2澳門2点看2移动2组织机构4网址1店1站1络2联通2谷歌2购物2通販2集团2電訊盈科4飞利浦3食品2餐厅2香格里拉3港2닷넷1컴2삼성2한국2`),$(n,`'`,Um),$(n,`{`,Em),$(n,`}`,Dm),$(n,`[`,Om),$(n,`]`,km),$(n,`(`,Am),$(n,`)`,jm),$(n,`<`,Mm),$(n,`>`,Nm),$(n,`（`,Pm),$(n,`）`,Fm),$(n,`「`,Im),$(n,`」`,Lm),$(n,`『`,Rm),$(n,`』`,zm),$(n,`＜`,Bm),$(n,`＞`,Vm),$(n,`&`,Hm),$(n,`*`,Wm),$(n,`@`,`AT`),$(n,"`",Km),$(n,`^`,qm),$(n,`:`,Jm),$(n,`,`,Ym),$(n,`$`,Xm),$(n,`.`,`DOT`),$(n,`=`,Zm),$(n,`!`,Qm),$(n,`-`,$m),$(n,`%`,eh),$(n,`|`,th),$(n,`+`,nh),$(n,`#`,rh),$(n,`?`,ih),$(n,`"`,ah),$(n,`/`,ch),$(n,`;`,sh),$(n,`~`,lh),$(n,`_`,uh),$(n,`\\`,Gm),$(n,`・`,oh);let r=gm(n,gh,`NUM`,{[rm]:!0});gm(r,gh,r);let i=gm(r,ph,bm,{[om]:!0}),a=gm(r,mh,xm,{[sm]:!0}),o=gm(n,ph,vm,{[im]:!0});gm(o,gh,i),gm(o,ph,o),gm(i,gh,i),gm(i,ph,i);let s=gm(n,mh,ym,{[am]:!0});gm(s,ph),gm(s,gh,a),gm(s,mh,s),gm(a,gh,a),gm(a,ph),gm(a,mh,a);let c=$(n,`
`,`NL`,{[um]:!0}),l=$(n,`\r`,`WS`,{[um]:!0}),u=gm(n,_h,`WS`,{[um]:!0});$(n,`￼`,u),$(l,`
`,c),$(l,`￼`,u),gm(l,_h,u),$(u,`\r`),$(u,`
`),gm(u,_h,u),$(u,`￼`,u);let d=gm(n,hh,dh,{[lm]:!0});$(d,`#`),gm(d,hh,d),$(d,`️`,d);let f=$(d,`‍`);$(f,`#`),gm(f,hh,d);let p=[[ph,o],[gh,i]],m=[[ph,null],[mh,s],[gh,a]];for(let e=0;e<vh.length;e++)Ch(n,vh[e],`TLD`,vm,p);for(let e=0;e<yh.length;e++)Ch(n,yh[e],Cm,ym,m);fm(`TLD`,{tld:!0,ascii:!0},t),fm(Cm,{utld:!0,alpha:!0},t),Ch(n,`file`,wm,vm,p),Ch(n,`mailto`,wm,vm,p),Ch(n,`http`,Tm,vm,p),Ch(n,`https`,Tm,vm,p),Ch(n,`ftp`,Tm,vm,p),Ch(n,`ftps`,Tm,vm,p),fm(wm,{scheme:!0,ascii:!0},t),fm(Tm,{slashscheme:!0,ascii:!0},t),e=e.sort((e,t)=>e[0]>t[0]?1:-1);for(let t=0;t<e.length;t++){let r=e[t][0],i=e[t][1]?{scheme:!0}:{slashscheme:!0};r.indexOf(`-`)>=0?i[cm]=!0:ph.test(r)?gh.test(r)?i[om]=!0:i[im]=!0:i[rm]=!0,_m(n,r,r,i)}return _m(n,`localhost`,Sm,{ascii:!0}),n.jd=new mm(`SYM`),{start:n,tokens:Object.assign({groups:t},fh)}}function xh(e,t){let n=Sh(t.replace(/[A-Z]/g,e=>e.toLowerCase())),r=n.length,i=[],a=0,o=0;for(;o<r;){let s=e,c=null,l=0,u=null,d=-1,f=-1;for(;o<r&&(c=s.go(n[o]));)s=c,s.accepts()?(d=0,f=0,u=s):d>=0&&(d+=n[o].length,f++),l+=n[o].length,a+=n[o].length,o++;a-=d,o-=f,l-=d,i.push({t:u.t,v:t.slice(a-l,a),s:a-l,e:a})}return i}function Sh(e){let t=[],n=e.length,r=0;for(;r<n;){let i=e.charCodeAt(r),a,o=i<55296||i>56319||r+1===n||(a=e.charCodeAt(r+1))<56320||a>57343?e[r]:e.slice(r,r+2);t.push(o),r+=o.length}return t}function Ch(e,t,n,r,i){let a,o=t.length;for(let n=0;n<o-1;n++){let o=t[n];e.j[o]?a=e.j[o]:(a=new mm(r),a.jr=i.slice(),e.j[o]=a),e=a}return a=new mm(n),a.jr=i.slice(),e.j[t[o-1]]=a,a}function wh(e){let t=[],n=[],r=0;for(;r<e.length;){let i=0;for(;`0123456789`.indexOf(e[r+i])>=0;)i++;if(i>0){t.push(n.join(``));for(let t=parseInt(e.substring(r,r+i),10);t>0;t--)n.pop();r+=i}else n.push(e[r]),r++}return t}let Th={defaultProtocol:`http`,events:null,format:Dh,formatHref:Dh,nl2br:!1,tagName:`a`,target:null,rel:null,validate:!0,truncate:1/0,className:null,attributes:null,ignoreTags:[],ignoreClasses:[],render:null};function Eh(e,t=null){let n=Object.assign({},Th);e&&(n=Object.assign(n,e instanceof Eh?e.o:e));let r=n.ignoreTags,i=[];for(let e=0;e<r.length;e++)i.push(r[e].toUpperCase());this.o=n,t&&(this.defaultRender=t),this.ignoreTags=i,this.ignoreClasses=n.ignoreClasses.slice()}Eh.prototype={o:Th,ignoreTags:[],ignoreClasses:[],isIgnoredClass(e){if(typeof e!=`string`||this.ignoreClasses.length===0)return!1;let t=e.split(/\s+/);for(let e=0;e<t.length;e++)if(this.ignoreClasses.indexOf(t[e])>=0)return!0;return!1},defaultRender(e){return e},check(e){return this.get(`validate`,e.toString(),e)},get(e,t,n){let r=t!=null,i=this.o[e];return i&&(typeof i==`object`?(i=n.t in i?i[n.t]:Th[e],typeof i==`function`&&r&&(i=i(t,n))):typeof i==`function`&&r&&(i=i(t,n.t,n)),i)},getObj(e,t,n){let r=this.o[e];return typeof r==`function`&&t!=null&&(r=r(t,n.t,n)),r},render(e){let t=e.render(this);return(this.get(`render`,null,e)||this.defaultRender)(t,e.t,e)}};function Dh(e){return e}function Oh(e,t){this.t=`token`,this.v=e,this.tk=t}Oh.prototype={isLink:!1,toString(){return this.v},toHref(e){return this.toString()},toFormattedString(e){let t=this.toString(),n=e.get(`truncate`,t,this),r=e.get(`format`,t,this);return n&&r.length>n?r.substring(0,n)+`…`:r},toFormattedHref(e){return e.get(`formatHref`,this.toHref(e.get(`defaultProtocol`)),this)},startIndex(){return this.tk[0].s},endIndex(){return this.tk[this.tk.length-1].e},toObject(e=Th.defaultProtocol){return{type:this.t,value:this.toString(),isLink:this.isLink,href:this.toHref(e),start:this.startIndex(),end:this.endIndex()}},toFormattedObject(e){return{type:this.t,value:this.toFormattedString(e),isLink:this.isLink,href:this.toFormattedHref(e),start:this.startIndex(),end:this.endIndex()}},validate(e){return e.get(`validate`,this.toString(),this)},render(e){let t=this,n=this.toHref(e.get(`defaultProtocol`)),r=e.get(`formatHref`,n,this),i=e.get(`tagName`,n,t),a=this.toFormattedString(e),o={},s=e.get(`className`,n,t),c=e.get(`target`,n,t),l=e.get(`rel`,n,t),u=e.getObj(`attributes`,n,t),d=e.getObj(`events`,n,t);return o.href=r,s&&(o.class=s),c&&(o.target=c),l&&(o.rel=l),u&&Object.assign(o,u),{tagName:i,attributes:o,content:a,eventListeners:d}}};function kh(e,t){class n extends Oh{constructor(t,n){super(t,n),this.t=e}}for(let e in t)n.prototype[e]=t[e];return n.t=e,n}let Ah=kh(`email`,{isLink:!0,toHref(){return`mailto:`+this.toString()}}),jh=kh(`text`),Mh=kh(`nl`),Nh=kh(`url`,{isLink:!0,toHref(e=Th.defaultProtocol){return this.hasProtocol()?this.v:`${e}://${this.v}`},hasProtocol(){let e=this.tk;return e.length>=2&&e[0].t!==Sm&&e[1].t===Jm}}),Ph=e=>new mm(e);function Fh({groups:e}){let t=e.domain.concat([Hm,Wm,`AT`,Gm,Km,qm,Xm,Zm,$m,`NUM`,eh,th,nh,rh,ch,`SYM`,lh,uh]),n=[Um,Jm,Ym,`DOT`,Qm,eh,ih,ah,sh,Mm,Nm,Em,Dm,km,Om,Am,jm,Pm,Fm,Im,Lm,Rm,zm,Bm,Vm],r=[Hm,Um,Wm,Gm,Km,qm,Xm,Zm,$m,Em,Dm,eh,th,nh,rh,ih,ch,`SYM`,lh,uh],i=Ph(),a=$(i,lh);hm(a,r,a),hm(a,e.domain,a);let o=Ph(),s=Ph(),c=Ph();hm(i,e.domain,o),hm(i,e.scheme,s),hm(i,e.slashscheme,c),hm(o,r,a),hm(o,e.domain,o);let l=$(o,`AT`);$(a,`AT`,l),$(s,`AT`,l),$(c,`AT`,l);let u=$(a,`DOT`);hm(u,r,a),hm(u,e.domain,a);let d=Ph();hm(l,e.domain,d),hm(d,e.domain,d);let f=$(d,`DOT`);hm(f,e.domain,d);let p=Ph(Ah);hm(f,e.tld,p),hm(f,e.utld,p),$(l,Sm,p);let m=$(d,$m);$(m,$m,m),hm(m,e.domain,d),hm(p,e.domain,d),$(p,`DOT`,f),$(p,$m,m);let h=$(o,$m),g=$(o,`DOT`);$(h,$m,h),hm(h,e.domain,o),hm(g,r,a),hm(g,e.domain,o);let _=Ph(Nh);hm(g,e.tld,_),hm(g,e.utld,_),hm(_,e.domain,o),hm(_,r,a),$(_,`DOT`,g),$(_,$m,h),$(_,`AT`,l);let v=$(_,Jm),y=Ph(Nh);hm(v,e.numeric,y);let b=Ph(Nh),x=Ph();hm(b,t,b),hm(b,n,x),hm(x,t,b),hm(x,n,x),$(_,ch,b),$(y,ch,b),$(_,ih,x),$(_,rh,b),$(y,ih,x),$(y,rh,b);let S=$(s,Jm),C=$(c,Jm),w=$(C,ch),T=$(w,ch);hm(s,e.domain,o),$(s,`DOT`,g),$(s,$m,h),hm(c,e.domain,o),$(c,`DOT`,g),$(c,$m,h),hm(S,e.domain,b),$(S,ch,b),$(S,ih,b),hm(T,e.domain,b),hm(T,t,b),$(T,ch,b);let E=[[Em,Dm],[Om,km],[Am,jm],[Mm,Nm],[Pm,Fm],[Im,Lm],[Rm,zm],[Bm,Vm]];for(let e=0;e<E.length;e++){let[r,i]=E[e],a=$(b,r);$(x,r,a);let o=Ph(Nh);hm(a,t,o);let s=Ph();hm(a,n,s),$(a,i,b),hm(o,t,o),hm(o,n,s),hm(s,t,o),hm(s,n,s),$(o,i,b),$(s,i,b)}return $(i,Sm,_),$(i,`NL`,Mh),{start:i,tokens:fh}}function Ih(e,t,n){let r=n.length,i=0,a=[],o=[],s=[];for(;i<r;){let c=e,l=null,u=null,d=0,f=null,p=-1,m=[];for(;i<r&&!(l=c.go(n[i].t));)o.push(n[i++]);for(;i<r&&(u=l||c.go(n[i].t));)if(l=null,c=u,i++,d++,c.accepts())p=0,f=c,m=[];else if(p>=0&&p++,m.push(c),s[i]&&s[i].has(c))break;for(let e=0,t=i-m.length+1;e<m.length;e++,t++)(s[t]||(s[t]=new Set)).add(m[e]);if(p<0)i-=d,i<r&&(o.push(n[i]),i++);else{o.length>0&&(a.push(Lh(jh,t,o)),o=[]),i-=p,d-=p;let e=f.t,r=n.slice(i-d,i);a.push(Lh(e,t,r))}}return o.length>0&&a.push(Lh(jh,t,o)),a}function Lh(e,t,n){let r=n[0].s,i=n[n.length-1].e;return new e(t.slice(r,i),n)}let Rh=typeof console<`u`&&console&&console.warn||(()=>{}),zh={scanner:null,parser:null,tokenQueue:[],pluginQueue:[],customSchemes:[],initialized:!1};function Bh(){return mm.groups={},zh.scanner=null,zh.parser=null,zh.tokenQueue=[],zh.pluginQueue=[],zh.customSchemes=[],zh.initialized=!1,zh}function Vh(e,t=!1){if(zh.initialized&&Rh(`linkifyjs: already initialized - will not register custom scheme "${e}" until manual call of linkify.init(). Register all schemes and plugins before invoking linkify the first time.`),!/^[0-9a-z]+(-[0-9a-z]+)*$/.test(e))throw Error(`linkifyjs: incorrect scheme format.
1. Must only contain digits, lowercase ASCII letters or "-"
2. Cannot start or end with "-"
3. "-" cannot repeat`);zh.customSchemes.push([e,t])}function Hh(){zh.scanner=bh(zh.customSchemes);for(let e=0;e<zh.tokenQueue.length;e++)zh.tokenQueue[e][1]({scanner:zh.scanner});zh.parser=Fh(zh.scanner.tokens);for(let e=0;e<zh.pluginQueue.length;e++)zh.pluginQueue[e][1]({scanner:zh.scanner,parser:zh.parser});return zh.initialized=!0,zh}function Uh(e){return zh.initialized||Hh(),Ih(zh.parser.start,e,xh(zh.scanner.start,e))}Uh.scan=xh;function Wh(e,t=null,n=null){if(t&&typeof t==`object`){if(n)throw Error(`linkifyjs: Invalid link type ${t}; must be a string`);n=t,t=null}let r=new Eh(n),i=Uh(e),a=[];for(let e=0;e<i.length;e++){let n=i[e];n.isLink&&(!t||n.t===t)&&r.check(n)&&a.push(n.toFormattedObject(r))}return a}let Gh=`[\0- \xA0 ᠎ -\u2029 　]`,Kh=RegExp(Gh),qh=RegExp(`${Gh}$`),Jh=RegExp(Gh,`g`);function Yh(e){return e.length===1?e[0].isLink:e.length===3&&e[1].isLink?[`()`,`[]`].includes(e[0].value+e[2].value):!1}function Xh(e){return new zi({key:new Hi(`autolink`),appendTransaction:(t,n,r)=>{let i=t.some(e=>e.docChanged)&&!n.doc.eq(r.doc),a=t.some(e=>e.getMeta(`preventAutolink`));if(!i||a)return;let{tr:o}=r;if(kf(vf(n.doc,[...t])).forEach(({newRange:t})=>{let n=xf(r.doc,t,e=>e.isTextblock),i,a;if(n.length>1)i=n[0],a=r.doc.textBetween(i.pos,i.pos+i.node.nodeSize,void 0,` `);else if(n.length){let e=r.doc.textBetween(t.from,t.to,` `,` `);if(!qh.test(e))return;i=n[0],a=r.doc.textBetween(i.pos,t.to,void 0,` `)}if(i&&a){let t=a.split(Kh).filter(Boolean);if(t.length<=0)return!1;let n=t[t.length-1],s=i.pos+a.lastIndexOf(n);if(!n)return!1;let c=Uh(n).map(t=>t.toObject(e.defaultProtocol));if(!Yh(c))return!1;c.filter(e=>e.isLink).map(e=>({...e,from:s+e.start+1,to:s+e.end+1})).filter(e=>!r.schema.marks.code||!r.doc.rangeHasMark(e.from,e.to,r.schema.marks.code)).filter(t=>e.validate(t.value)).filter(t=>e.shouldAutoLink(t.value)).forEach(t=>{Af(t.from,t.to,r.doc).some(t=>t.mark.type===e.type)||o.addMark(t.from,t.to,e.type.create({href:t.href}))})}}),o.steps.length)return o}})}function Zh(e){return new zi({key:new Hi(`handleClickLink`),props:{handleClick:(t,n,r)=>{if(r.button!==0||!t.editable)return!1;let i=r.target,a=[];for(;i.nodeName!==`DIV`;)a.push(i),i=i.parentNode;if(!a.find(e=>e.nodeName===`A`))return!1;let o=Ef(t.state,e.type.name),s=r.target,c=s?.href??o.href,l=s?.target??o.target;return s&&c?(window.open(c,l),!0):!1}}})}function Qh(e){return new zi({key:new Hi(`handlePasteLink`),props:{handlePaste:(t,n,r)=>{let{state:i}=t,{selection:a}=i,{empty:o}=a;if(o)return!1;let s=``;r.content.forEach(e=>{s+=e.textContent});let c=Wh(s,{defaultProtocol:e.defaultProtocol}).find(e=>e.isLink&&e.value===s);return!s||!c?!1:e.editor.commands.setMark(e.type,{href:c.href})}}})}function $h(e,t){let n=[`http`,`https`,`ftp`,`ftps`,`mailto`,`tel`,`callto`,`sms`,`cid`,`xmpp`];return t&&t.forEach(e=>{let t=typeof e==`string`?e:e.scheme;t&&n.push(t)}),!e||e.replace(Jh,``).match(RegExp(`^(?:(?:${n.join(`|`)}):|[^a-z]|[a-z0-9+.\-]+(?:[^a-z+.\-:]|$))`,`i`))}let eg=Ju.create({name:`link`,priority:1e3,keepOnSplit:!1,exitable:!0,onCreate(){this.options.validate&&!this.options.shouldAutoLink&&(this.options.shouldAutoLink=this.options.validate,console.warn("The `validate` option is deprecated. Rename to the `shouldAutoLink` option instead.")),this.options.protocols.forEach(e=>{typeof e==`string`?Vh(e):Vh(e.scheme,e.optionalSlashes)})},onDestroy(){Bh()},inclusive(){return this.options.autolink},addOptions(){return{openOnClick:!0,linkOnPaste:!0,autolink:!0,protocols:[],defaultProtocol:`http`,HTMLAttributes:{target:`_blank`,rel:`noopener noreferrer nofollow`,class:null},isAllowedUri:(e,t)=>!!$h(e,t.protocols),validate:e=>!!e,shouldAutoLink:e=>!!e}},addAttributes(){return{href:{default:null,parseHTML(e){return e.getAttribute(`href`)}},target:{default:this.options.HTMLAttributes.target},rel:{default:this.options.HTMLAttributes.rel},class:{default:this.options.HTMLAttributes.class}}},parseHTML(){return[{tag:`a[href]`,getAttrs:e=>{let t=e.getAttribute(`href`);return!t||!this.options.isAllowedUri(t,{defaultValidate:e=>!!$h(e,this.options.protocols),protocols:this.options.protocols,defaultProtocol:this.options.defaultProtocol})?!1:null}}]},renderHTML({HTMLAttributes:e}){return this.options.isAllowedUri(e.href,{defaultValidate:e=>!!$h(e,this.options.protocols),protocols:this.options.protocols,defaultProtocol:this.options.defaultProtocol})?[`a`,Du(this.options.HTMLAttributes,e),0]:[`a`,Du(this.options.HTMLAttributes,{...e,href:``}),0]},addCommands(){return{setLink:e=>({chain:t})=>{let{href:n}=e;return this.options.isAllowedUri(n,{defaultValidate:e=>!!$h(e,this.options.protocols),protocols:this.options.protocols,defaultProtocol:this.options.defaultProtocol})?t().setMark(this.name,e).setMeta(`preventAutolink`,!0).run():!1},toggleLink:e=>({chain:t})=>{let{href:n}=e;return this.options.isAllowedUri(n,{defaultValidate:e=>!!$h(e,this.options.protocols),protocols:this.options.protocols,defaultProtocol:this.options.defaultProtocol})?t().toggleMark(this.name,e,{extendEmptyMarkRange:!0}).setMeta(`preventAutolink`,!0).run():!1},unsetLink:()=>({chain:e})=>e().unsetMark(this.name,{extendEmptyMarkRange:!0}).setMeta(`preventAutolink`,!0).run()}},addPasteRules(){return[pp({find:e=>{let t=[];if(e){let{protocols:n,defaultProtocol:r}=this.options,i=Wh(e).filter(e=>e.isLink&&this.options.isAllowedUri(e.value,{defaultValidate:e=>!!$h(e,n),protocols:n,defaultProtocol:r}));i.length&&i.forEach(e=>t.push({text:e.value,data:{href:e.href},index:e.start}))}return t},type:this.type,getAttributes:e=>({href:e.data?.href})})]},addProseMirrorPlugins(){let e=[],{protocols:t,defaultProtocol:n}=this.options;return this.options.autolink&&e.push(Xh({type:this.type,defaultProtocol:this.options.defaultProtocol,validate:e=>this.options.isAllowedUri(e,{defaultValidate:e=>!!$h(e,t),protocols:t,defaultProtocol:n}),shouldAutoLink:this.options.shouldAutoLink})),this.options.openOnClick===!0&&e.push(Zh({type:this.type})),this.options.linkOnPaste&&e.push(Qh({editor:this.editor,defaultProtocol:this.options.defaultProtocol,type:this.type})),e}}),tg=id.create({name:`placeholder`,addOptions(){return{emptyEditorClass:`is-editor-empty`,emptyNodeClass:`is-empty`,placeholder:`Write something …`,showOnlyWhenEditable:!0,showOnlyCurrent:!0,includeChildren:!1}},addProseMirrorPlugins(){return[new zi({key:new Hi(`placeholder`),props:{decorations:({doc:e,selection:t})=>{let n=this.editor.isEditable||!this.options.showOnlyWhenEditable,{anchor:r}=t,i=[];if(!n)return null;let a=this.editor.isEmpty;return e.descendants((e,t)=>{let n=r>=t&&r<=t+e.nodeSize,o=!e.isLeaf&&Ff(e);if((n||!this.options.showOnlyCurrent)&&o){let r=[this.options.emptyNodeClass];a&&r.push(this.options.emptyEditorClass);let o=kc.node(t,t+e.nodeSize,{class:r.join(` `),"data-placeholder":typeof this.options.placeholder==`function`?this.options.placeholder({editor:this.editor,node:e,pos:t,hasAnchor:n}):this.options.placeholder});i.push(o)}return this.options.includeChildren}),Mc.create(e,i)}}})]}}),ng=dp.create({name:`taskList`,addOptions(){return{itemTypeName:`taskItem`,HTMLAttributes:{}}},group:`block list`,content(){return`${this.options.itemTypeName}+`},parseHTML(){return[{tag:`ul[data-type="${this.name}"]`,priority:51}]},renderHTML({HTMLAttributes:e}){return[`ul`,Du(this.options.HTMLAttributes,e,{"data-type":this.name}),0]},addCommands(){return{toggleTaskList:()=>({commands:e})=>e.toggleList(this.name,this.options.itemTypeName)}},addKeyboardShortcuts(){return{"Mod-Shift-9":()=>this.editor.commands.toggleTaskList()}}}),rg=Ju.create({name:`underline`,addOptions(){return{HTMLAttributes:{}}},parseHTML(){return[{tag:`u`},{style:`text-decoration`,consuming:!1,getAttrs:e=>e.includes(`underline`)?{}:!1}]},renderHTML({HTMLAttributes:e}){return[`u`,Du(this.options.HTMLAttributes,e),0]},addCommands(){return{setUnderline:()=>({commands:e})=>e.setMark(this.name),toggleUnderline:()=>({commands:e})=>e.toggleMark(this.name),unsetUnderline:()=>({commands:e})=>e.unsetMark(this.name)}},addKeyboardShortcuts(){return{"Mod-u":()=>this.editor.commands.toggleUnderline(),"Mod-U":()=>this.editor.commands.toggleUnderline()}}}),ig=/^\s*>\s$/,ag=dp.create({name:`blockquote`,addOptions(){return{HTMLAttributes:{}}},content:`block+`,group:`block`,defining:!0,parseHTML(){return[{tag:`blockquote`}]},renderHTML({HTMLAttributes:e}){return[`blockquote`,Du(this.options.HTMLAttributes,e),0]},addCommands(){return{setBlockquote:()=>({commands:e})=>e.wrapIn(this.name),toggleBlockquote:()=>({commands:e})=>e.toggleWrap(this.name),unsetBlockquote:()=>({commands:e})=>e.lift(this.name)}},addKeyboardShortcuts(){return{"Mod-Shift-b":()=>this.editor.commands.toggleBlockquote()}},addInputRules(){return[up({find:ig,type:this.type})]}}),og=/(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))$/,sg=/(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))/g,cg=/(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))$/,lg=/(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))/g,ug=Ju.create({name:`bold`,addOptions(){return{HTMLAttributes:{}}},parseHTML(){return[{tag:`strong`},{tag:`b`,getAttrs:e=>e.style.fontWeight!==`normal`&&null},{style:`font-weight=400`,clearMark:e=>e.type.name===this.name},{style:`font-weight`,getAttrs:e=>/^(bold(er)?|[5-9]\d{2,})$/.test(e)&&null}]},renderHTML({HTMLAttributes:e}){return[`strong`,Du(this.options.HTMLAttributes,e),0]},addCommands(){return{setBold:()=>({commands:e})=>e.setMark(this.name),toggleBold:()=>({commands:e})=>e.toggleMark(this.name),unsetBold:()=>({commands:e})=>e.unsetMark(this.name)}},addKeyboardShortcuts(){return{"Mod-b":()=>this.editor.commands.toggleBold(),"Mod-B":()=>this.editor.commands.toggleBold()}},addInputRules(){return[sp({find:og,type:this.type}),sp({find:cg,type:this.type})]},addPasteRules(){return[pp({find:sg,type:this.type}),pp({find:lg,type:this.type})]}}),dg=`textStyle`,fg=/^\s*([-+*])\s$/,pg=dp.create({name:`bulletList`,addOptions(){return{itemTypeName:`listItem`,HTMLAttributes:{},keepMarks:!1,keepAttributes:!1}},group:`block list`,content(){return`${this.options.itemTypeName}+`},parseHTML(){return[{tag:`ul`}]},renderHTML({HTMLAttributes:e}){return[`ul`,Du(this.options.HTMLAttributes,e),0]},addCommands(){return{toggleBulletList:()=>({commands:e,chain:t})=>this.options.keepAttributes?t().toggleList(this.name,this.options.itemTypeName,this.options.keepMarks).updateAttributes(`listItem`,this.editor.getAttributes(dg)).run():e.toggleList(this.name,this.options.itemTypeName,this.options.keepMarks)}},addKeyboardShortcuts(){return{"Mod-Shift-8":()=>this.editor.commands.toggleBulletList()}},addInputRules(){let e=up({find:fg,type:this.type});return(this.options.keepMarks||this.options.keepAttributes)&&(e=up({find:fg,type:this.type,keepMarks:this.options.keepMarks,keepAttributes:this.options.keepAttributes,getAttributes:()=>this.editor.getAttributes(dg),editor:this.editor})),[e]}}),mg=/(^|[^`])`([^`]+)`(?!`)/,hg=/(^|[^`])`([^`]+)`(?!`)/g,gg=Ju.create({name:`code`,addOptions(){return{HTMLAttributes:{}}},excludes:`_`,code:!0,exitable:!0,parseHTML(){return[{tag:`code`}]},renderHTML({HTMLAttributes:e}){return[`code`,Du(this.options.HTMLAttributes,e),0]},addCommands(){return{setCode:()=>({commands:e})=>e.setMark(this.name),toggleCode:()=>({commands:e})=>e.toggleMark(this.name),unsetCode:()=>({commands:e})=>e.unsetMark(this.name)}},addKeyboardShortcuts(){return{"Mod-e":()=>this.editor.commands.toggleCode()}},addInputRules(){return[sp({find:mg,type:this.type})]},addPasteRules(){return[pp({find:hg,type:this.type})]}}),_g=/^```([a-z]+)?[\s\n]$/,vg=/^~~~([a-z]+)?[\s\n]$/,yg=dp.create({name:`codeBlock`,addOptions(){return{languageClassPrefix:`language-`,exitOnTripleEnter:!0,exitOnArrowDown:!0,defaultLanguage:null,HTMLAttributes:{}}},content:`text*`,marks:``,group:`block`,code:!0,defining:!0,addAttributes(){return{language:{default:this.options.defaultLanguage,parseHTML:e=>{let{languageClassPrefix:t}=this.options;return[...e.firstElementChild?.classList||[]].filter(e=>e.startsWith(t)).map(e=>e.replace(t,``))[0]||null},rendered:!1}}},parseHTML(){return[{tag:`pre`,preserveWhitespace:`full`}]},renderHTML({node:e,HTMLAttributes:t}){return[`pre`,Du(this.options.HTMLAttributes,t),[`code`,{class:e.attrs.language?this.options.languageClassPrefix+e.attrs.language:null},0]]},addCommands(){return{setCodeBlock:e=>({commands:t})=>t.setNode(this.name,e),toggleCodeBlock:e=>({commands:t})=>t.toggleNode(this.name,`paragraph`,e)}},addKeyboardShortcuts(){return{"Mod-Alt-c":()=>this.editor.commands.toggleCodeBlock(),Backspace:()=>{let{empty:e,$anchor:t}=this.editor.state.selection,n=t.pos===1;return!e||t.parent.type.name!==this.name?!1:n||!t.parent.textContent.length?this.editor.commands.clearNodes():!1},Enter:({editor:e})=>{if(!this.options.exitOnTripleEnter)return!1;let{state:t}=e,{selection:n}=t,{$from:r,empty:i}=n;if(!i||r.parent.type!==this.type)return!1;let a=r.parentOffset===r.parent.nodeSize-2,o=r.parent.textContent.endsWith(`

`);return!a||!o?!1:e.chain().command(({tr:e})=>(e.delete(r.pos-2,r.pos),!0)).exitCode().run()},ArrowDown:({editor:e})=>{if(!this.options.exitOnArrowDown)return!1;let{state:t}=e,{selection:n,doc:r}=t,{$from:i,empty:a}=n;if(!a||i.parent.type!==this.type||i.parentOffset!==i.parent.nodeSize-2)return!1;let o=i.after();return o===void 0?!1:r.nodeAt(o)?e.commands.command(({tr:e})=>(e.setSelection(J.near(r.resolve(o))),!0)):e.commands.exitCode()}}},addInputRules(){return[lp({find:_g,type:this.type,getAttributes:e=>({language:e[1]})}),lp({find:vg,type:this.type,getAttributes:e=>({language:e[1]})})]},addProseMirrorPlugins(){return[new zi({key:new Hi(`codeBlockVSCodeHandler`),props:{handlePaste:(e,t)=>{if(!t.clipboardData||this.editor.isActive(this.type.name))return!1;let n=t.clipboardData.getData(`text/plain`),r=t.clipboardData.getData(`vscode-editor-data`),i=(r?JSON.parse(r):void 0)?.mode;if(!n||!i)return!1;let{tr:a,schema:o}=e.state,s=o.text(n.replace(/\r\n?/g,`
`));return a.replaceSelectionWith(this.type.create({language:i},s)),a.selection.$from.parent.type!==this.type&&a.setSelection(Y.near(a.doc.resolve(Math.max(0,a.selection.from-2)))),a.setMeta(`paste`,!0),e.dispatch(a),!0}}})]}}),bg=dp.create({name:`doc`,topNode:!0,content:`block+`});function xg(e={}){return new zi({view(t){return new Sg(t,e)}})}var Sg=class{constructor(e,t){this.editorView=e,this.cursorPos=null,this.element=null,this.timeout=-1,this.lastDragEvent=null,this.width=t.width??1,this.color=t.color===!1?void 0:t.color||`black`,this.class=t.class,this.handlers=[`dragover`,`dragend`,`drop`,`dragleave`].map(t=>{let n=e=>{this[t](e)};return e.dom.addEventListener(t,n),{name:t,handler:n}})}destroy(){this.setCursor(null),this.handlers.forEach(({name:e,handler:t})=>this.editorView.dom.removeEventListener(e,t))}update(e,t){if(this.cursorPos!=null&&t.doc!=e.state.doc){if(this.lastDragEvent){let e=this.computeTarget(this.lastDragEvent);e==this.cursorPos?this.updateOverlay():this.setCursor(e)}else this.updateOverlay()}}setCursor(e){e!=this.cursorPos&&(this.cursorPos=e,e==null?(this.element.parentNode.removeChild(this.element),this.element=null):this.updateOverlay())}updateOverlay(){let e=this.editorView.state.doc.resolve(this.cursorPos),t=!e.parent.inlineContent,n,r=this.editorView.dom,i=r.getBoundingClientRect(),a=i.width/r.offsetWidth,o=i.height/r.offsetHeight;if(t){let t=e.nodeBefore,r=e.nodeAfter;if(t||r){let e=this.editorView.nodeDOM(this.cursorPos-(t?t.nodeSize:0));if(e){let i=e.getBoundingClientRect(),a=t?i.bottom:i.top;t&&r&&(a=(a+this.editorView.nodeDOM(this.cursorPos).getBoundingClientRect().top)/2);let s=this.width/2*o;n={left:i.left,right:i.right,top:a-s,bottom:a+s}}}}if(!n){let e=this.editorView.coordsAtPos(this.cursorPos),t=this.width/2*a;n={left:e.left-t,right:e.left+t,top:e.top,bottom:e.bottom}}let s=this.editorView.dom.offsetParent;this.element||(this.element=s.appendChild(document.createElement(`div`)),this.class&&(this.element.className=this.class),this.element.style.cssText=`position: absolute; z-index: 50; pointer-events: none;`,this.color&&(this.element.style.backgroundColor=this.color)),this.element.classList.toggle(`prosemirror-dropcursor-block`,t),this.element.classList.toggle(`prosemirror-dropcursor-inline`,!t);let c,l;if(!s||s==document.body&&getComputedStyle(s).position==`static`)c=-pageXOffset,l=-pageYOffset;else{let e=s.getBoundingClientRect(),t=e.width/s.offsetWidth,n=e.height/s.offsetHeight;c=e.left-s.scrollLeft*t,l=e.top-s.scrollTop*n}this.element.style.left=(n.left-c)/a+`px`,this.element.style.top=(n.top-l)/o+`px`,this.element.style.width=(n.right-n.left)/a+`px`,this.element.style.height=(n.bottom-n.top)/o+`px`}scheduleRemoval(e){clearTimeout(this.timeout),this.timeout=setTimeout(()=>this.setCursor(null),e)}computeTarget(e){let t=this.editorView.posAtCoords({left:e.clientX,top:e.clientY}),n=t&&t.inside>=0&&this.editorView.state.doc.nodeAt(t.inside),r=n&&n.type.spec.disableDropCursor,i=typeof r==`function`?r(this.editorView,t,e):r;if(!t||i)return null;let a=t.pos;if(this.editorView.dragging&&this.editorView.dragging.slice){let e=ti(this.editorView.state.doc,a,this.editorView.dragging.slice);e!=null&&(a=e)}return a}dragover(e){if(!this.editorView.editable)return;this.lastDragEvent=e;let t=this.computeTarget(e);t!=null&&(this.setCursor(t),this.scheduleRemoval(5e3))}dragend(){this.scheduleRemoval(20)}drop(){this.scheduleRemoval(20)}dragleave(e){this.editorView.dom.contains(e.relatedTarget)||this.setCursor(null)}};let Cg=id.create({name:`dropCursor`,addOptions(){return{color:`currentColor`,width:1,class:void 0}},addProseMirrorPlugins(){return[xg(this.options)]}});var wg=class e extends J{constructor(e){super(e,e)}map(t,n){let r=t.resolve(n.map(this.head));return e.valid(r)?new e(r):J.near(r)}content(){return q.empty}eq(t){return t instanceof e&&t.head==this.head}toJSON(){return{type:`gapcursor`,pos:this.head}}static fromJSON(t,n){if(typeof n.pos!=`number`)throw RangeError(`Invalid input for GapCursor.fromJSON`);return new e(t.resolve(n.pos))}getBookmark(){return new Tg(this.anchor)}static valid(e){let t=e.parent;if(t.inlineContent||!Dg(e)||!Og(e))return!1;let n=t.type.spec.allowGapCursor;if(n!=null)return n;let r=t.contentMatchAt(e.index()).defaultType;return r&&r.isTextblock}static findGapCursorFrom(t,n,r=!1){e:for(;;){if(!r&&e.valid(t))return t;let i=t.pos,a=null;for(let r=t.depth;;r--){let o=t.node(r);if(n>0?t.indexAfter(r)<o.childCount:t.index(r)>0){a=o.child(n>0?t.indexAfter(r):t.index(r)-1);break}if(r==0)return null;i+=n;let s=t.doc.resolve(i);if(e.valid(s))return s}for(;;){let o=n>0?a.firstChild:a.lastChild;if(!o){if(a.isAtom&&!a.isText&&!X.isSelectable(a)){t=t.doc.resolve(i+a.nodeSize*n),r=!1;continue e}break}a=o,i+=n;let s=t.doc.resolve(i);if(e.valid(s))return s}return null}}};wg.prototype.visible=!1,wg.findFrom=wg.findGapCursorFrom,J.jsonID(`gapcursor`,wg);var Tg=class e{constructor(e){this.pos=e}map(t){return new e(t.map(this.pos))}resolve(e){let t=e.resolve(this.pos);return wg.valid(t)?new wg(t):J.near(t)}};function Eg(e){return e.isAtom||e.spec.isolating||e.spec.createGapCursor}function Dg(e){for(let t=e.depth;t>=0;t--){let n=e.index(t),r=e.node(t);if(n==0){if(r.type.spec.isolating)return!0}else for(let e=r.child(n-1);;e=e.lastChild){if(e.childCount==0&&!e.inlineContent||Eg(e.type))return!0;if(e.inlineContent)return!1}}return!0}function Og(e){for(let t=e.depth;t>=0;t--){let n=e.indexAfter(t),r=e.node(t);if(n==r.childCount){if(r.type.spec.isolating)return!0}else for(let e=r.child(n);;e=e.firstChild){if(e.childCount==0&&!e.inlineContent||Eg(e.type))return!0;if(e.inlineContent)return!1}}return!0}function kg(){return new zi({props:{decorations:Pg,createSelectionBetween(e,t,n){return t.pos==n.pos&&wg.valid(n)?new wg(n):null},handleClick:Mg,handleKeyDown:Ag,handleDOMEvents:{beforeinput:Ng}}})}let Ag=kl({ArrowLeft:jg(`horiz`,-1),ArrowRight:jg(`horiz`,1),ArrowUp:jg(`vert`,-1),ArrowDown:jg(`vert`,1)});function jg(e,t){let n=e==`vert`?t>0?`down`:`up`:t>0?`right`:`left`;return function(e,r,i){let a=e.selection,o=t>0?a.$to:a.$from,s=a.empty;if(a instanceof Y){if(!i.endOfTextblock(n)||o.depth==0)return!1;s=!1,o=e.doc.resolve(t>0?o.after():o.before())}let c=wg.findGapCursorFrom(o,t,s);return c?(r&&r(e.tr.setSelection(new wg(c))),!0):!1}}function Mg(e,t,n){if(!e||!e.editable)return!1;let r=e.state.doc.resolve(t);if(!wg.valid(r))return!1;let i=e.posAtCoords({left:n.clientX,top:n.clientY});return i&&i.inside>-1&&X.isSelectable(e.state.doc.nodeAt(i.inside))?!1:(e.dispatch(e.state.tr.setSelection(new wg(r))),!0)}function Ng(e,t){if(t.inputType!=`insertCompositionText`||!(e.state.selection instanceof wg))return!1;let{$from:n}=e.state.selection,r=n.parent.contentMatchAt(n.index()).findWrapping(e.state.schema.nodes.text);if(!r)return!1;let i=K.empty;for(let e=r.length-1;e>=0;e--)i=K.from(r[e].createAndFill(null,i));let a=e.state.tr.replace(n.pos,n.pos,new q(i,0,0));return a.setSelection(Y.near(a.doc.resolve(n.pos+1))),e.dispatch(a),!1}function Pg(e){if(!(e.selection instanceof wg))return null;let t=document.createElement(`div`);return t.className=`ProseMirror-gapcursor`,Mc.create(e.doc,[kc.widget(e.selection.head,t,{key:`gapcursor`})])}let Fg=id.create({name:`gapCursor`,addProseMirrorPlugins(){return[kg()]},extendNodeSchema(e){return{allowGapCursor:Au(Q(e,`allowGapCursor`,{name:e.name,options:e.options,storage:e.storage}))??null}}}),Ig=dp.create({name:`hardBreak`,addOptions(){return{keepMarks:!0,HTMLAttributes:{}}},inline:!0,group:`inline`,selectable:!1,linebreakReplacement:!0,parseHTML(){return[{tag:`br`}]},renderHTML({HTMLAttributes:e}){return[`br`,Du(this.options.HTMLAttributes,e)]},renderText(){return`
`},addCommands(){return{setHardBreak:()=>({commands:e,chain:t,state:n,editor:r})=>e.first([()=>e.exitCode(),()=>e.command(()=>{let{selection:e,storedMarks:i}=n;if(e.$from.parent.type.spec.isolating)return!1;let{keepMarks:a}=this.options,{splittableMarks:o}=r.extensionManager,s=i||e.$to.parentOffset&&e.$from.marks();return t().insertContent({type:this.name}).command(({tr:e,dispatch:t})=>{if(t&&s&&a){let t=s.filter(e=>o.includes(e.type.name));e.ensureMarks(t)}return!0}).run()})])}},addKeyboardShortcuts(){return{"Mod-Enter":()=>this.editor.commands.setHardBreak(),"Shift-Enter":()=>this.editor.commands.setHardBreak()}}}),Lg=dp.create({name:`heading`,addOptions(){return{levels:[1,2,3,4,5,6],HTMLAttributes:{}}},content:`inline*`,group:`block`,defining:!0,addAttributes(){return{level:{default:1,rendered:!1}}},parseHTML(){return this.options.levels.map(e=>({tag:`h${e}`,attrs:{level:e}}))},renderHTML({node:e,HTMLAttributes:t}){return[`h${this.options.levels.includes(e.attrs.level)?e.attrs.level:this.options.levels[0]}`,Du(this.options.HTMLAttributes,t),0]},addCommands(){return{setHeading:e=>({commands:t})=>this.options.levels.includes(e.level)?t.setNode(this.name,e):!1,toggleHeading:e=>({commands:t})=>this.options.levels.includes(e.level)?t.toggleNode(this.name,`paragraph`,e):!1}},addKeyboardShortcuts(){return this.options.levels.reduce((e,t)=>({...e,[`Mod-Alt-${t}`]:()=>this.editor.commands.toggleHeading({level:t})}),{})},addInputRules(){return this.options.levels.map(e=>lp({find:RegExp(`^(#{${Math.min(...this.options.levels)},${e}})\\s$`),type:this.type,getAttributes:{level:e}}))}});var Rg=200,zg=function(){};zg.prototype.append=function(e){return e.length?(e=zg.from(e),!this.length&&e||e.length<Rg&&this.leafAppend(e)||this.length<Rg&&e.leafPrepend(this)||this.appendInner(e)):this},zg.prototype.prepend=function(e){return e.length?zg.from(e).append(this):this},zg.prototype.appendInner=function(e){return new Vg(this,e)},zg.prototype.slice=function(e,t){return e===void 0&&(e=0),t===void 0&&(t=this.length),e>=t?zg.empty:this.sliceInner(Math.max(0,e),Math.min(this.length,t))},zg.prototype.get=function(e){if(!(e<0||e>=this.length))return this.getInner(e)},zg.prototype.forEach=function(e,t,n){t===void 0&&(t=0),n===void 0&&(n=this.length),t<=n?this.forEachInner(e,t,n,0):this.forEachInvertedInner(e,t,n,0)},zg.prototype.map=function(e,t,n){t===void 0&&(t=0),n===void 0&&(n=this.length);var r=[];return this.forEach(function(t,n){return r.push(e(t,n))},t,n),r},zg.from=function(e){return e instanceof zg?e:e&&e.length?new Bg(e):zg.empty};var Bg=function(e){function t(t){e.call(this),this.values=t}e&&(t.__proto__=e),t.prototype=Object.create(e&&e.prototype),t.prototype.constructor=t;var n={length:{configurable:!0},depth:{configurable:!0}};return t.prototype.flatten=function(){return this.values},t.prototype.sliceInner=function(e,n){return e==0&&n==this.length?this:new t(this.values.slice(e,n))},t.prototype.getInner=function(e){return this.values[e]},t.prototype.forEachInner=function(e,t,n,r){for(var i=t;i<n;i++)if(e(this.values[i],r+i)===!1)return!1},t.prototype.forEachInvertedInner=function(e,t,n,r){for(var i=t-1;i>=n;i--)if(e(this.values[i],r+i)===!1)return!1},t.prototype.leafAppend=function(e){if(this.length+e.length<=Rg)return new t(this.values.concat(e.flatten()))},t.prototype.leafPrepend=function(e){if(this.length+e.length<=Rg)return new t(e.flatten().concat(this.values))},n.length.get=function(){return this.values.length},n.depth.get=function(){return 0},Object.defineProperties(t.prototype,n),t}(zg);zg.empty=new Bg([]);var Vg=function(e){function t(t,n){e.call(this),this.left=t,this.right=n,this.length=t.length+n.length,this.depth=Math.max(t.depth,n.depth)+1}return e&&(t.__proto__=e),t.prototype=Object.create(e&&e.prototype),t.prototype.constructor=t,t.prototype.flatten=function(){return this.left.flatten().concat(this.right.flatten())},t.prototype.getInner=function(e){return e<this.left.length?this.left.get(e):this.right.get(e-this.left.length)},t.prototype.forEachInner=function(e,t,n,r){var i=this.left.length;if(t<i&&this.left.forEachInner(e,t,Math.min(n,i),r)===!1||n>i&&this.right.forEachInner(e,Math.max(t-i,0),Math.min(this.length,n)-i,r+i)===!1)return!1},t.prototype.forEachInvertedInner=function(e,t,n,r){var i=this.left.length;if(t>i&&this.right.forEachInvertedInner(e,t-i,Math.max(n,i)-i,r+i)===!1||n<i&&this.left.forEachInvertedInner(e,Math.min(t,i),n,r)===!1)return!1},t.prototype.sliceInner=function(e,t){if(e==0&&t==this.length)return this;var n=this.left.length;return t<=n?this.left.slice(e,t):e>=n?this.right.slice(e-n,t-n):this.left.slice(e,n).append(this.right.slice(0,t-n))},t.prototype.leafAppend=function(e){var n=this.right.leafAppend(e);if(n)return new t(this.left,n)},t.prototype.leafPrepend=function(e){var n=this.left.leafPrepend(e);if(n)return new t(n,this.right)},t.prototype.appendInner=function(e){return this.left.depth>=Math.max(this.right.depth,e.depth)+1?new t(this.left,new t(this.right,e)):new t(this,e)},t}(zg),Hg=class e{constructor(e,t){this.items=e,this.eventCount=t}popEvent(t,n){if(this.eventCount==0)return null;let r=this.items.length;for(;;r--)if(this.items.get(r-1).selection){--r;break}let i,a;n&&(i=this.remapping(r,this.items.length),a=i.maps.length);let o=t.tr,s,c,l=[],u=[];return this.items.forEach((t,n)=>{if(!t.step)i||(i=this.remapping(r,n+1),a=i.maps.length),a--,u.push(t);else{if(i){u.push(new Wg(t.map));let e=t.step.map(i.slice(a)),n;e&&o.maybeStep(e).doc&&(n=o.mapping.maps[o.mapping.maps.length-1],l.push(new Wg(n,void 0,void 0,l.length+u.length))),a--,n&&i.appendMap(n,a)}else o.maybeStep(t.step);if(t.selection)return s=i?t.selection.map(i.slice(a)):t.selection,c=new e(this.items.slice(0,r).append(u.reverse().concat(l)),this.eventCount-1),!1}},this.items.length,0),{remaining:c,transform:o,selection:s}}addTransform(t,n,r,i){let a=[],o=this.eventCount,s=this.items,c=!i&&s.length?s.get(s.length-1):null;for(let e=0;e<t.steps.length;e++){let r=t.steps[e].invert(t.docs[e]),l=new Wg(t.mapping.maps[e],r,n),u;(u=c&&c.merge(l))&&(l=u,e?a.pop():s=s.slice(0,s.length-1)),a.push(l),n&&=(o++,void 0),i||(c=l)}let l=o-r.depth;return l>Kg&&(s=Ug(s,l),o-=l),new e(s.append(a),o)}remapping(e,t){let n=new _r;return this.items.forEach((t,r)=>{let i=t.mirrorOffset!=null&&r-t.mirrorOffset>=e?n.maps.length-t.mirrorOffset:void 0;n.appendMap(t.map,i)},e,t),n}addMaps(t){return this.eventCount==0?this:new e(this.items.append(t.map(e=>new Wg(e))),this.eventCount)}rebased(t,n){if(!this.eventCount)return this;n=Math.min(this.items.length,n);let r=[],i=this.items.length-n,a=t.mapping,o=t.steps.length,s=this.eventCount;this.items.forEach(e=>{e.selection&&s--},i);let c=n;this.items.forEach(e=>{let n=a.getMirror(--c);if(n==null)return;o=Math.min(o,n);let i=a.maps[n];if(e.step){let o=t.steps[n].invert(t.docs[n]),l=e.selection&&e.selection.map(a.slice(c+1,n));l&&s++,r.push(new Wg(i,o,l))}else r.push(new Wg(i))},i);let l=[];for(let e=n;e<o;e++)l.push(new Wg(a.maps[e]));let u=this.items.slice(0,i).append(l).append(r),d=new e(u,s);return d.emptyItemCount()>500&&(d=d.compress(this.items.length-r.length)),d}emptyItemCount(){let e=0;return this.items.forEach(t=>{t.step||e++}),e}compress(t=this.items.length){let n=this.remapping(0,t),r=n.maps.length,i=[],a=0;return this.items.forEach((e,o)=>{if(o>=t)i.push(e),e.selection&&a++;else if(e.step){let t=e.step.map(n.slice(r)),o=t&&t.getMap();if(r--,o&&n.appendMap(o,r),t){let s=e.selection&&e.selection.map(n.slice(r));s&&a++;let c=new Wg(o.invert(),t,s),l,u=i.length-1;(l=i.length&&i[u].merge(c))?i[u]=l:i.push(c)}}else e.map&&r--},this.items.length,0),new e(zg.from(i.reverse()),a)}};Hg.empty=new Hg(zg.empty,0);function Ug(e,t){let n;return e.forEach((e,r)=>{if(e.selection&&t--==0)return n=r,!1}),e.slice(n)}var Wg=class e{constructor(e,t,n,r){this.map=e,this.step=t,this.selection=n,this.mirrorOffset=r}merge(t){if(this.step&&t.step&&!t.selection){let n=t.step.merge(this.step);if(n)return new e(n.getMap().invert(),n,this.selection)}}},Gg=class{constructor(e,t,n,r,i,a){this.done=e,this.undone=t,this.prevRanges=n,this.prevTime=r,this.prevComposition=i,this.selectionMoved=a}};let Kg=20;function qg(e,t,n,r){let i=n.getMeta(n_),a;if(i)return i.historyState;n.getMeta(r_)&&(e=new Gg(e.done,e.undone,null,0,-1,e.selectionMoved));let o=n.getMeta(`appendedTransaction`);if(n.steps.length==0)return e.selectionMoved||!n.selectionSet?e:new Gg(e.done,e.undone,e.prevRanges,e.prevTime,e.prevComposition,!0);if(o&&o.getMeta(n_))return o.getMeta(n_).redo?new Gg(e.done.addTransform(n,void 0,r,t_(t)),e.undone,Yg(n.mapping.maps),e.prevTime,e.prevComposition,e.selectionMoved):new Gg(e.done,e.undone.addTransform(n,void 0,r,t_(t)),null,e.prevTime,e.prevComposition,e.selectionMoved);if(n.getMeta(`addToHistory`)!==!1&&!(o&&o.getMeta(`addToHistory`)===!1)){let i=n.getMeta(`composition`),a=e.prevTime==0||!o&&e.prevComposition!=i&&(e.prevTime<(n.time||0)-r.newGroupDelay||!Jg(n,e.prevRanges)),s=o?Xg(e.prevRanges,n.mapping):Yg(n.mapping.maps);return new Gg(e.done.addTransform(n,a?t.selection.getBookmark():void 0,r,t_(t)),Hg.empty,s,n.time,i??e.prevComposition,!1)}return(a=n.getMeta(`rebased`))?new Gg(e.done.rebased(n,a),e.undone.rebased(n,a),Xg(e.prevRanges,n.mapping),e.prevTime,e.prevComposition,e.selectionMoved):new Gg(e.done.addMaps(n.mapping.maps),e.undone.addMaps(n.mapping.maps),Xg(e.prevRanges,n.mapping),e.prevTime,e.prevComposition,e.selectionMoved)}function Jg(e,t){if(!t)return!1;if(!e.docChanged)return!0;let n=!1;return e.mapping.maps[0].forEach((e,r)=>{for(let i=0;i<t.length;i+=2)e<=t[i+1]&&r>=t[i]&&(n=!0)}),n}function Yg(e){let t=[];for(let n=e.length-1;n>=0&&t.length==0;n--)e[n].forEach((e,n,r,i)=>t.push(r,i));return t}function Xg(e,t){if(!e)return null;let n=[];for(let r=0;r<e.length;r+=2){let i=t.map(e[r],1),a=t.map(e[r+1],-1);i<=a&&n.push(i,a)}return n}function Zg(e,t){for(let n=0;n<t.steps.length;n++){let r=t.mapping.maps[n],i=-1;if(r.forEach((e,t)=>i=t),i<0){let e=t.steps[n];(e instanceof Sr||e instanceof Cr)&&(i=e.to)}if(i>-1)return J.near(e.doc.resolve(i))}return e.selection}function Qg(e,t,n){let r=t_(t),i=n_.get(t).spec.config,a=(n?e.undone:e.done).popEvent(t,r);if(!a)return null;let o=a.selection.resolve(a.transform.doc),s=(n?e.done:e.undone).addTransform(a.transform,(e.selectionMoved?Zg(t,a.transform):t.selection).getBookmark(),i,r),c=new Gg(n?s:a.remaining,n?a.remaining:s,null,0,-1,!0);return a.transform.setSelection(o).setMeta(n_,{redo:n,historyState:c})}let $g=!1,e_=null;function t_(e){let t=e.plugins;if(e_!=t){$g=!1,e_=t;for(let e=0;e<t.length;e++)if(t[e].spec.historyPreserveItems){$g=!0;break}}return $g}let n_=new Hi(`history`),r_=new Hi(`closeHistory`);function i_(e={}){return e={depth:e.depth||100,newGroupDelay:e.newGroupDelay||500},new zi({key:n_,state:{init(){return new Gg(Hg.empty,Hg.empty,null,0,-1,!1)},apply(t,n,r){return qg(n,r,t,e)}},config:e,props:{handleDOMEvents:{beforeinput(e,t){let n=t.inputType,r=n==`historyUndo`?o_:n==`historyRedo`?s_:null;return!r||!e.editable?!1:(t.preventDefault(),r(e.state,e.dispatch))}}}})}function a_(e,t){return(n,r)=>{let i=n_.getState(n);if(!i||(e?i.undone:i.done).eventCount==0)return!1;if(r){let a=Qg(i,n,e);a&&r(t?a.scrollIntoView():a)}return!0}}let o_=a_(!1,!0),s_=a_(!0,!0),c_=id.create({name:`history`,addOptions(){return{depth:100,newGroupDelay:500}},addCommands(){return{undo:()=>({state:e,dispatch:t})=>o_(e,t),redo:()=>({state:e,dispatch:t})=>s_(e,t)}},addProseMirrorPlugins(){return[i_(this.options)]},addKeyboardShortcuts(){return{"Mod-z":()=>this.editor.commands.undo(),"Shift-Mod-z":()=>this.editor.commands.redo(),"Mod-y":()=>this.editor.commands.redo(),"Mod-я":()=>this.editor.commands.undo(),"Shift-Mod-я":()=>this.editor.commands.redo()}}}),l_=dp.create({name:`horizontalRule`,addOptions(){return{HTMLAttributes:{}}},group:`block`,parseHTML(){return[{tag:`hr`}]},renderHTML({HTMLAttributes:e}){return[`hr`,Du(this.options.HTMLAttributes,e)]},addCommands(){return{setHorizontalRule:()=>({chain:e,state:t})=>{if(!mp(t,t.schema.nodes[this.name]))return!1;let{selection:n}=t,{$from:r,$to:i}=n,a=e();return r.parentOffset===0?a.insertContentAt({from:Math.max(r.pos-1,0),to:i.pos},{type:this.name}):If(n)?a.insertContentAt(i.pos,{type:this.name}):a.insertContent({type:this.name}),a.command(({tr:e,dispatch:t})=>{if(t){let{$to:t}=e.selection,n=t.end();if(t.nodeAfter)t.nodeAfter.isTextblock?e.setSelection(Y.create(e.doc,t.pos+1)):t.nodeAfter.isBlock?e.setSelection(X.create(e.doc,t.pos)):e.setSelection(Y.create(e.doc,t.pos));else{let r=t.parent.type.contentMatch.defaultType?.create();r&&(e.insert(n,r),e.setSelection(Y.create(e.doc,n+1)))}e.scrollIntoView()}return!0}).run()}}},addInputRules(){return[cp({find:/^(?:---|—-|___\s|\*\*\*\s)$/,type:this.type})]}}),u_=/(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))$/,d_=/(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))/g,f_=/(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))$/,p_=/(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))/g,m_=Ju.create({name:`italic`,addOptions(){return{HTMLAttributes:{}}},parseHTML(){return[{tag:`em`},{tag:`i`,getAttrs:e=>e.style.fontStyle!==`normal`&&null},{style:`font-style=normal`,clearMark:e=>e.type.name===this.name},{style:`font-style=italic`}]},renderHTML({HTMLAttributes:e}){return[`em`,Du(this.options.HTMLAttributes,e),0]},addCommands(){return{setItalic:()=>({commands:e})=>e.setMark(this.name),toggleItalic:()=>({commands:e})=>e.toggleMark(this.name),unsetItalic:()=>({commands:e})=>e.unsetMark(this.name)}},addKeyboardShortcuts(){return{"Mod-i":()=>this.editor.commands.toggleItalic(),"Mod-I":()=>this.editor.commands.toggleItalic()}},addInputRules(){return[sp({find:u_,type:this.type}),sp({find:f_,type:this.type})]},addPasteRules(){return[pp({find:d_,type:this.type}),pp({find:p_,type:this.type})]}}),h_=dp.create({name:`listItem`,addOptions(){return{HTMLAttributes:{},bulletListTypeName:`bulletList`,orderedListTypeName:`orderedList`}},content:`paragraph block*`,defining:!0,parseHTML(){return[{tag:`li`}]},renderHTML({HTMLAttributes:e}){return[`li`,Du(this.options.HTMLAttributes,e),0]},addKeyboardShortcuts(){return{Enter:()=>this.editor.commands.splitListItem(this.name),Tab:()=>this.editor.commands.sinkListItem(this.name),"Shift-Tab":()=>this.editor.commands.liftListItem(this.name)}}}),g_=`textStyle`,__=/^(\d+)\.\s$/,v_=dp.create({name:`orderedList`,addOptions(){return{itemTypeName:`listItem`,HTMLAttributes:{},keepMarks:!1,keepAttributes:!1}},group:`block list`,content(){return`${this.options.itemTypeName}+`},addAttributes(){return{start:{default:1,parseHTML:e=>e.hasAttribute(`start`)?parseInt(e.getAttribute(`start`)||``,10):1},type:{default:null,parseHTML:e=>e.getAttribute(`type`)}}},parseHTML(){return[{tag:`ol`}]},renderHTML({HTMLAttributes:e}){let{start:t,...n}=e;return t===1?[`ol`,Du(this.options.HTMLAttributes,n),0]:[`ol`,Du(this.options.HTMLAttributes,e),0]},addCommands(){return{toggleOrderedList:()=>({commands:e,chain:t})=>this.options.keepAttributes?t().toggleList(this.name,this.options.itemTypeName,this.options.keepMarks).updateAttributes(`listItem`,this.editor.getAttributes(g_)).run():e.toggleList(this.name,this.options.itemTypeName,this.options.keepMarks)}},addKeyboardShortcuts(){return{"Mod-Shift-7":()=>this.editor.commands.toggleOrderedList()}},addInputRules(){let e=up({find:__,type:this.type,getAttributes:e=>({start:+e[1]}),joinPredicate:(e,t)=>t.childCount+t.attrs.start===+e[1]});return(this.options.keepMarks||this.options.keepAttributes)&&(e=up({find:__,type:this.type,keepMarks:this.options.keepMarks,keepAttributes:this.options.keepAttributes,getAttributes:e=>({start:+e[1],...this.editor.getAttributes(g_)}),joinPredicate:(e,t)=>t.childCount+t.attrs.start===+e[1],editor:this.editor})),[e]}}),y_=dp.create({name:`paragraph`,priority:1e3,addOptions(){return{HTMLAttributes:{}}},group:`block`,content:`inline*`,parseHTML(){return[{tag:`p`}]},renderHTML({HTMLAttributes:e}){return[`p`,Du(this.options.HTMLAttributes,e),0]},addCommands(){return{setParagraph:()=>({commands:e})=>e.setNode(this.name)}},addKeyboardShortcuts(){return{"Mod-Alt-0":()=>this.editor.commands.setParagraph()}}}),b_=/(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))$/,x_=/(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))/g,S_=Ju.create({name:`strike`,addOptions(){return{HTMLAttributes:{}}},parseHTML(){return[{tag:`s`},{tag:`del`},{tag:`strike`},{style:`text-decoration`,consuming:!1,getAttrs:e=>e.includes(`line-through`)?{}:!1}]},renderHTML({HTMLAttributes:e}){return[`s`,Du(this.options.HTMLAttributes,e),0]},addCommands(){return{setStrike:()=>({commands:e})=>e.setMark(this.name),toggleStrike:()=>({commands:e})=>e.toggleMark(this.name),unsetStrike:()=>({commands:e})=>e.unsetMark(this.name)}},addKeyboardShortcuts(){return{"Mod-Shift-s":()=>this.editor.commands.toggleStrike()}},addInputRules(){return[sp({find:b_,type:this.type})]},addPasteRules(){return[pp({find:x_,type:this.type})]}}),C_=dp.create({name:`text`,group:`inline`}),w_=id.create({name:`starterKit`,addExtensions(){let e=[];return this.options.bold!==!1&&e.push(ug.configure(this.options.bold)),this.options.blockquote!==!1&&e.push(ag.configure(this.options.blockquote)),this.options.bulletList!==!1&&e.push(pg.configure(this.options.bulletList)),this.options.code!==!1&&e.push(gg.configure(this.options.code)),this.options.codeBlock!==!1&&e.push(yg.configure(this.options.codeBlock)),this.options.document!==!1&&e.push(bg.configure(this.options.document)),this.options.dropcursor!==!1&&e.push(Cg.configure(this.options.dropcursor)),this.options.gapcursor!==!1&&e.push(Fg.configure(this.options.gapcursor)),this.options.hardBreak!==!1&&e.push(Ig.configure(this.options.hardBreak)),this.options.heading!==!1&&e.push(Lg.configure(this.options.heading)),this.options.history!==!1&&e.push(c_.configure(this.options.history)),this.options.horizontalRule!==!1&&e.push(l_.configure(this.options.horizontalRule)),this.options.italic!==!1&&e.push(m_.configure(this.options.italic)),this.options.listItem!==!1&&e.push(h_.configure(this.options.listItem)),this.options.orderedList!==!1&&e.push(v_.configure(this.options.orderedList)),this.options.paragraph!==!1&&e.push(y_.configure(this.options.paragraph)),this.options.strike!==!1&&e.push(S_.configure(this.options.strike)),this.options.text!==!1&&e.push(C_.configure(this.options.text)),e}}),T_=/(?:^|\s)(!\[(.+|:?)]\((\S+)(?:(?:\s+)["'](\S+)["'])?\))$/,E_=dp.create({name:`image`,addOptions(){return{inline:!1,allowBase64:!1,HTMLAttributes:{}}},inline(){return this.options.inline},group(){return this.options.inline?`inline`:`block`},draggable:!0,addAttributes(){return{src:{default:null},alt:{default:null},title:{default:null}}},parseHTML(){return[{tag:this.options.allowBase64?`img[src]`:`img[src]:not([src^="data:"])`}]},renderHTML({HTMLAttributes:e}){return[`img`,Du(this.options.HTMLAttributes,e)]},addCommands(){return{setImage:e=>({commands:t})=>t.insertContent({type:this.name,attrs:e})}},addInputRules(){return[cp({find:T_,type:this.type,getAttributes:e=>{let[,,t,n,r]=e;return{src:n,alt:t,title:r}}})]}}),D_=/^\s*(\[([( |x])?\])\s$/,O_=dp.create({name:`taskItem`,addOptions(){return{nested:!1,HTMLAttributes:{},taskListTypeName:`taskList`,a11y:void 0}},content(){return this.options.nested?`paragraph block*`:`paragraph+`},defining:!0,addAttributes(){return{checked:{default:!1,keepOnSplit:!1,parseHTML:e=>{let t=e.getAttribute(`data-checked`);return t===``||t===`true`},renderHTML:e=>({"data-checked":e.checked})}}},parseHTML(){return[{tag:`li[data-type="${this.name}"]`,priority:51}]},renderHTML({node:e,HTMLAttributes:t}){return[`li`,Du(this.options.HTMLAttributes,t,{"data-type":this.name}),[`label`,[`input`,{type:`checkbox`,checked:e.attrs.checked?`checked`:null}],[`span`]],[`div`,0]]},addKeyboardShortcuts(){let e={Enter:()=>this.editor.commands.splitListItem(this.name),"Shift-Tab":()=>this.editor.commands.liftListItem(this.name)};return this.options.nested?{...e,Tab:()=>this.editor.commands.sinkListItem(this.name)}:e},addNodeView(){return({node:e,HTMLAttributes:t,getPos:n,editor:r})=>{let i=document.createElement(`li`),a=document.createElement(`label`),o=document.createElement(`span`),s=document.createElement(`input`),c=document.createElement(`div`),l=()=>{var t;s.ariaLabel=((t=this.options.a11y)?.checkboxLabel)?.call(t,e,s.checked)||`Task item checkbox for ${e.textContent||`empty task item`}`};return l(),a.contentEditable=`false`,s.type=`checkbox`,s.addEventListener(`mousedown`,e=>e.preventDefault()),s.addEventListener(`change`,t=>{if(!r.isEditable&&!this.options.onReadOnlyChecked){s.checked=!s.checked;return}let{checked:i}=t.target;r.isEditable&&typeof n==`function`&&r.chain().focus(void 0,{scrollIntoView:!1}).command(({tr:e})=>{let t=n();if(typeof t!=`number`)return!1;let r=e.doc.nodeAt(t);return e.setNodeMarkup(t,void 0,{...r?.attrs,checked:i}),!0}).run(),!r.isEditable&&this.options.onReadOnlyChecked&&(this.options.onReadOnlyChecked(e,i)||(s.checked=!s.checked))}),Object.entries(this.options.HTMLAttributes).forEach(([e,t])=>{i.setAttribute(e,t)}),i.dataset.checked=e.attrs.checked,s.checked=e.attrs.checked,a.append(s,o),i.append(a,c),Object.entries(t).forEach(([e,t])=>{i.setAttribute(e,t)}),{dom:i,contentDOM:c,update:e=>e.type===this.type&&(i.dataset.checked=e.attrs.checked,s.checked=e.attrs.checked,l(),!0)}}},addInputRules(){return[up({find:D_,type:this.type,getAttributes:e=>({checked:e[e.length-1]===`x`})})]}}),k_=id.create({name:`blockBackground`,addGlobalAttributes(){return[{types:[`paragraph`,`heading`,`blockquote`,`callout`,`toggle`,`bulletList`,`orderedList`,`taskList`,`codeBlock`],attributes:{bgColor:{default:null,parseHTML:e=>e.getAttribute(`data-bg-color`)||null,renderHTML:e=>e.bgColor?{"data-bg-color":e.bgColor}:{}}}}]}}),A_=O_.extend({addInputRules(){return[...this.parent?.()??[],up({find:/^\s*\[\]\s$/,type:this.type,getAttributes:()=>({checked:!1})})]}}),j_=dp.create({name:`callout`,group:`block`,content:`block+`,defining:!0,addAttributes(){return{emoji:{default:`💡`,parseHTML:e=>e.getAttribute(`data-emoji`)||`💡`,renderHTML:e=>({"data-emoji":e.emoji||`💡`})},color:{default:`blue`,parseHTML:e=>e.getAttribute(`data-color`)||`blue`,renderHTML:e=>({"data-color":e.color||`blue`})}}},parseHTML(){return[{tag:`div[data-type="callout"]`}]},renderHTML({HTMLAttributes:e}){return[`div`,Du(e,{"data-type":`callout`,class:`mn-callout`}),0]},addNodeView(){return({node:e,editor:t,getPos:n})=>{let r=document.createElement(`div`);r.dataset.type=`callout`,r.className=`mn-callout`,r.dataset.color=String(e.attrs.color||`blue`),r.dataset.emoji=String(e.attrs.emoji||`💡`),e.attrs.bgColor&&(r.dataset.bgColor=String(e.attrs.bgColor));let i=document.createElement(`button`);i.type=`button`,i.className=`mn-callout-emoji`,i.contentEditable=`false`,i.textContent=String(e.attrs.emoji||`💡`),i.title=`Click to change icon (Shift+click for color)`,i.addEventListener(`mousedown`,e=>{e.preventDefault(),e.stopPropagation()}),i.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation();let r=typeof n==`function`?n():void 0;if(typeof r!=`number`)return;let i=t.state.doc.nodeAt(r);if(i){if(e.shiftKey){let e=ie.findIndex(e=>e.id===i.attrs.color),n=ie[(e+1)%ie.length].id;t.view.dispatch(t.state.tr.setNodeMarkup(r,void 0,{...i.attrs,color:n}))}else{let e=[`💡`,`⚠️`,`✅`,`🔥`,`📌`,`❓`,`🧠`,...te.slice(0,6)],n=e[(e.indexOf(String(i.attrs.emoji||`💡`))+1)%e.length];t.view.dispatch(t.state.tr.setNodeMarkup(r,void 0,{...i.attrs,emoji:n}))}}});let a=document.createElement(`div`);return a.className=`mn-callout-body`,r.appendChild(i),r.appendChild(a),{dom:r,contentDOM:a,update(e){if(e.type.name!==`callout`)return!1;let t=String(e.attrs.emoji||`💡`),n=String(e.attrs.color||`blue`);return i.textContent=t,r.dataset.emoji=t,r.dataset.color=n,e.attrs.bgColor?r.dataset.bgColor=String(e.attrs.bgColor):delete r.dataset.bgColor,!0},ignoreMutation(e){return e.target===i||i.contains(e.target)}}}}}),M_=dp.create({name:`toggle`,group:`block`,content:`block+`,defining:!0,addAttributes(){return{title:{default:``,parseHTML:e=>e.getAttribute(`data-title`)||``,renderHTML:e=>({"data-title":e.title||``})},open:{default:!0,parseHTML:e=>e.getAttribute(`data-open`)!==`false`,renderHTML:e=>({"data-open":e.open?`true`:`false`})}}},parseHTML(){return[{tag:`div[data-type="toggle"]`}]},renderHTML({HTMLAttributes:e}){return[`div`,Du(e,{"data-type":`toggle`,class:`mn-toggle`}),0]},addNodeView(){return({node:e,editor:t,getPos:n})=>{let r=document.createElement(`div`);r.dataset.type=`toggle`,r.className=`mn-toggle`,r.dataset.open=e.attrs.open?`true`:`false`,e.attrs.bgColor&&(r.dataset.bgColor=String(e.attrs.bgColor));let i=document.createElement(`div`);i.className=`mn-toggle-head`,i.contentEditable=`false`;let a=document.createElement(`button`);a.type=`button`,a.className=`mn-toggle-btn${e.attrs.open?` open`:``}`,a.textContent=`▶`,a.setAttribute(`aria-label`,`Toggle section`);let o=document.createElement(`input`);o.type=`text`,o.className=`mn-toggle-title`,o.placeholder=`Toggle heading`,o.value=String(e.attrs.title||``);let s=document.createElement(`div`);return s.className=`mn-toggle-body${e.attrs.open?``:` collapsed`}`,a.addEventListener(`mousedown`,e=>{e.preventDefault(),e.stopPropagation()}),a.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation();let r=typeof n==`function`?n():void 0;if(typeof r!=`number`)return;let i=t.state.doc.nodeAt(r);i&&t.view.dispatch(t.state.tr.setNodeMarkup(r,void 0,{...i.attrs,open:!i.attrs.open}))}),o.addEventListener(`input`,()=>{let e=typeof n==`function`?n():void 0;if(typeof e!=`number`)return;let r=t.state.doc.nodeAt(e);r&&t.view.dispatch(t.state.tr.setNodeMarkup(e,void 0,{...r.attrs,title:o.value}))}),o.addEventListener(`keydown`,e=>{if(e.stopPropagation(),e.key===`Enter`){e.preventDefault();let r=typeof n==`function`?n():void 0;if(typeof r!=`number`)return;let i=t.state.doc.nodeAt(r);if(!i)return;i.attrs.open||t.view.dispatch(t.state.tr.setNodeMarkup(r,void 0,{...i.attrs,open:!0})),t.commands.focus(r+2)}}),i.appendChild(a),i.appendChild(o),r.appendChild(i),r.appendChild(s),{dom:r,contentDOM:s,update(e){if(e.type.name!==`toggle`)return!1;let t=e.attrs.open!==!1;r.dataset.open=t?`true`:`false`,a.className=`mn-toggle-btn${t?` open`:``}`,s.className=`mn-toggle-body${t?``:` collapsed`}`;let n=String(e.attrs.title||``);return document.activeElement!==o&&o.value!==n&&(o.value=n),e.attrs.bgColor?r.dataset.bgColor=String(e.attrs.bgColor):delete r.dataset.bgColor,!0},stopEvent(e){return e.target===o||e.target===a},ignoreMutation(e){return i.contains(e.target)}}}}}),N_=dp.create({name:`column`,content:`block+`,isolating:!0,defining:!0,parseHTML(){return[{tag:`div[data-type="column"]`}]},renderHTML({HTMLAttributes:e}){return[`div`,Du(e,{"data-type":`column`,class:`mn-column`}),0]}}),P_=dp.create({name:`columns`,group:`block`,content:`column+`,defining:!0,addAttributes(){return{count:{default:2,parseHTML:e=>Number(e.getAttribute(`data-count`))||2,renderHTML:e=>({"data-count":String(e.count||2)})}}},parseHTML(){return[{tag:`div[data-type="columns"]`}]},renderHTML({HTMLAttributes:e}){return[`div`,Du(e,{"data-type":`columns`,class:`mn-columns`}),0]}});function F_(e){return dp.create({name:`pageLink`,group:`inline`,inline:!0,atom:!0,selectable:!0,addAttributes(){return{pageId:{default:``,parseHTML:e=>e.getAttribute(`data-page-id`)||``,renderHTML:e=>({"data-page-id":e.pageId||``})},title:{default:`Untitled`,parseHTML:e=>e.getAttribute(`data-title`)||e.textContent||`Untitled`,renderHTML:e=>({"data-title":e.title||`Untitled`})}}},parseHTML(){return[{tag:`span[data-type="page-link"]`}]},renderHTML({HTMLAttributes:e}){return[`span`,Du(e,{"data-type":`page-link`,class:`mn-page-link`}),`📄 ${e[`data-title`]||`Untitled`}`]},addNodeView(){return({node:t})=>{let n=document.createElement(`span`);return n.dataset.type=`page-link`,n.dataset.pageId=String(t.attrs.pageId||``),n.dataset.title=String(t.attrs.title||`Untitled`),n.className=`mn-page-link`,n.contentEditable=`false`,n.textContent=`📄 ${t.attrs.title||`Untitled`}`,n.addEventListener(`click`,n=>{n.preventDefault(),n.stopPropagation();let r=String(t.attrs.pageId||``);r&&e(r)}),{dom:n,update(e){return e.type.name===`pageLink`&&(n.dataset.pageId=String(e.attrs.pageId||``),n.dataset.title=String(e.attrs.title||`Untitled`),n.textContent=`📄 ${e.attrs.title||`Untitled`}`,!0)}}}}})}let I_=E_.extend({name:`image`,group:`block`,inline:!1,draggable:!0,addAttributes(){return{...this.parent?.(),width:{default:`100%`,parseHTML:e=>e.getAttribute(`data-width`)||`100%`,renderHTML:e=>({"data-width":e.width||`100%`})}}},addNodeView(){let e=[{label:`S`,value:`35%`},{label:`M`,value:`60%`},{label:`L`,value:`82%`},{label:`Full`,value:`100%`}];return({node:t,editor:n,getPos:r})=>{let i=document.createElement(`div`);i.className=`mn-image-block`,i.contentEditable=`false`;let a=document.createElement(`div`);a.className=`mn-image-frame`,a.style.width=String(t.attrs.width||`100%`);let o=document.createElement(`img`);o.src=String(t.attrs.src||``),o.alt=String(t.attrs.alt||``),o.loading=`lazy`;let s=document.createElement(`div`);s.className=`mn-image-controls`;let c=e.map(({label:e,value:i})=>{let a=document.createElement(`button`);return a.type=`button`,a.textContent=e,(t.attrs.width||`100%`)===i&&a.classList.add(`active`),a.addEventListener(`mousedown`,e=>{e.preventDefault(),e.stopPropagation()}),a.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation();let t=typeof r==`function`?r():void 0;if(typeof t!=`number`)return;let a=n.state.doc.nodeAt(t);a&&n.view.dispatch(n.state.tr.setNodeMarkup(t,void 0,{...a.attrs,width:i}))}),s.appendChild(a),{b:a,value:i}});return a.appendChild(o),a.appendChild(s),i.appendChild(a),{dom:i,update(e){if(e.type.name!==`image`)return!1;o.src=String(e.attrs.src||``),o.alt=String(e.attrs.alt||``);let t=String(e.attrs.width||`100%`);a.style.width=t;for(let{b:e,value:n}of c)e.classList.toggle(`active`,n===t);return!0},selectNode(){i.classList.add(`selected`)},deselectNode(){i.classList.remove(`selected`)}}}}});function L_(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,`default`)?e.default:e}function R_(e){return e instanceof Map?e.clear=e.delete=e.set=function(){throw Error(`map is read-only`)}:e instanceof Set&&(e.add=e.clear=e.delete=function(){throw Error(`set is read-only`)}),Object.freeze(e),Object.getOwnPropertyNames(e).forEach(t=>{let n=e[t],r=typeof n;r!==`object`&&r!==`function`||Object.isFrozen(n)||R_(n)}),e}var z_=class{constructor(e){e.data===void 0&&(e.data={}),this.data=e.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}};function B_(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#x27;`)}function V_(e,...t){let n=Object.create(null);for(let t in e)n[t]=e[t];return t.forEach(function(e){for(let t in e)n[t]=e[t]}),n}let H_=e=>!!e.scope,U_=(e,{prefix:t})=>{if(e.startsWith(`language:`))return e.replace(`language:`,`language-`);if(e.includes(`.`)){let n=e.split(`.`);return[`${t}${n.shift()}`,...n.map((e,t)=>`${e}${`_`.repeat(t+1)}`)].join(` `)}return`${t}${e}`};var W_=class{constructor(e,t){this.buffer=``,this.classPrefix=t.classPrefix,e.walk(this)}addText(e){this.buffer+=B_(e)}openNode(e){if(!H_(e))return;let t=U_(e.scope,{prefix:this.classPrefix});this.span(t)}closeNode(e){H_(e)&&(this.buffer+=`</span>`)}value(){return this.buffer}span(e){this.buffer+=`<span class="${e}">`}};let G_=(e={})=>{let t={children:[]};return Object.assign(t,e),t};var K_=class e{constructor(){this.rootNode=G_(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(e){this.top.children.push(e)}openNode(e){let t=G_({scope:e});this.add(t),this.stack.push(t)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(e){return this.constructor._walk(e,this.rootNode)}static _walk(e,t){return typeof t==`string`?e.addText(t):t.children&&(e.openNode(t),t.children.forEach(t=>this._walk(e,t)),e.closeNode(t)),e}static _collapse(t){typeof t!=`string`&&t.children&&(t.children.every(e=>typeof e==`string`)?t.children=[t.children.join(``)]:t.children.forEach(t=>{e._collapse(t)}))}},q_=class extends K_{constructor(e){super(),this.options=e}addText(e){e!==``&&this.add(e)}startScope(e){this.openNode(e)}endScope(){this.closeNode()}__addSublanguage(e,t){let n=e.root;t&&(n.scope=`language:${t}`),this.add(n)}toHTML(){return new W_(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}};function J_(e){return e?typeof e==`string`?e:e.source:null}function Y_(e){return Q_(`(?=`,e,`)`)}function X_(e){return Q_(`(?:`,e,`)*`)}function Z_(e){return Q_(`(?:`,e,`)?`)}function Q_(...e){return e.map(e=>J_(e)).join(``)}function $_(e){let t=e[e.length-1];return typeof t==`object`&&t.constructor===Object?(e.splice(e.length-1,1),t):{}}function e1(...e){return`(`+($_(e).capture?``:`?:`)+e.map(e=>J_(e)).join(`|`)+`)`}function t1(e){return RegExp(e.toString()+`|`).exec(``).length-1}function n1(e,t){let n=e&&e.exec(t);return n&&n.index===0}let r1=/\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;function i1(e,{joinWith:t}){let n=0;return e.map(e=>{n+=1;let t=n,r=J_(e),i=``;for(;r.length>0;){let e=r1.exec(r);if(!e){i+=r;break}i+=r.substring(0,e.index),r=r.substring(e.index+e[0].length),e[0][0]===`\\`&&e[1]?i+=`\\`+String(Number(e[1])+t):(i+=e[0],e[0]===`(`&&n++)}return i}).map(e=>`(${e})`).join(t)}let a1=/\b\B/,o1=`[a-zA-Z]\\w*`,s1=`[a-zA-Z_]\\w*`,c1=`\\b\\d+(\\.\\d+)?`,l1=`(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)`,u1=`\\b(0b[01]+)`,d1=(e={})=>{let t=/^#![ ]*\//;return e.binary&&(e.begin=Q_(t,/.*\b/,e.binary,/\b.*/)),V_({scope:`meta`,begin:t,end:/$/,relevance:0,"on:begin":(e,t)=>{e.index!==0&&t.ignoreMatch()}},e)},f1={begin:`\\\\[\\s\\S]`,relevance:0},p1={scope:`string`,begin:`'`,end:`'`,illegal:`\\n`,contains:[f1]},m1={scope:`string`,begin:`"`,end:`"`,illegal:`\\n`,contains:[f1]},h1={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},g1=function(e,t,n={}){let r=V_({scope:`comment`,begin:e,end:t,contains:[]},n);r.contains.push({scope:`doctag`,begin:`[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)`,end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});let i=e1(`I`,`a`,`is`,`so`,`us`,`to`,`at`,`if`,`in`,`it`,`on`,/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return r.contains.push({begin:Q_(/[ ]+/,`(`,i,/[.]?[:]?([.][ ]|[ ])/,`){3}`)}),r},_1=g1(`//`,`$`),v1=g1(`/\\*`,`\\*/`),y1=g1(`#`,`$`);var b1=Object.freeze({__proto__:null,APOS_STRING_MODE:p1,BACKSLASH_ESCAPE:f1,BINARY_NUMBER_MODE:{scope:`number`,begin:u1,relevance:0},BINARY_NUMBER_RE:u1,COMMENT:g1,C_BLOCK_COMMENT_MODE:v1,C_LINE_COMMENT_MODE:_1,C_NUMBER_MODE:{scope:`number`,begin:l1,relevance:0},C_NUMBER_RE:l1,END_SAME_AS_BEGIN:function(e){return Object.assign(e,{"on:begin":(e,t)=>{t.data._beginMatch=e[1]},"on:end":(e,t)=>{t.data._beginMatch!==e[1]&&t.ignoreMatch()}})},HASH_COMMENT_MODE:y1,IDENT_RE:o1,MATCH_NOTHING_RE:a1,METHOD_GUARD:{begin:`\\.\\s*[a-zA-Z_]\\w*`,relevance:0},NUMBER_MODE:{scope:`number`,begin:c1,relevance:0},NUMBER_RE:c1,PHRASAL_WORDS_MODE:h1,QUOTE_STRING_MODE:m1,REGEXP_MODE:{scope:`regexp`,begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[f1,{begin:/\[/,end:/\]/,relevance:0,contains:[f1]}]},RE_STARTERS_RE:`!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~`,SHEBANG:d1,TITLE_MODE:{scope:`title`,begin:o1,relevance:0},UNDERSCORE_IDENT_RE:s1,UNDERSCORE_TITLE_MODE:{scope:`title`,begin:s1,relevance:0}});function x1(e,t){e.input[e.index-1]===`.`&&t.ignoreMatch()}function S1(e,t){e.className!==void 0&&(e.scope=e.className,delete e.className)}function C1(e,t){t&&e.beginKeywords&&(e.begin=`\\b(`+e.beginKeywords.split(` `).join(`|`)+`)(?!\\.)(?=\\b|\\s)`,e.__beforeBegin=x1,e.keywords=e.keywords||e.beginKeywords,delete e.beginKeywords,e.relevance===void 0&&(e.relevance=0))}function w1(e,t){Array.isArray(e.illegal)&&(e.illegal=e1(...e.illegal))}function T1(e,t){if(e.match){if(e.begin||e.end)throw Error(`begin & end are not supported with match`);e.begin=e.match,delete e.match}}function E1(e,t){e.relevance===void 0&&(e.relevance=1)}let D1=(e,t)=>{if(!e.beforeMatch)return;if(e.starts)throw Error(`beforeMatch cannot be used with starts`);let n=Object.assign({},e);Object.keys(e).forEach(t=>{delete e[t]}),e.keywords=n.keywords,e.begin=Q_(n.beforeMatch,Y_(n.begin)),e.starts={relevance:0,contains:[Object.assign(n,{endsParent:!0})]},e.relevance=0,delete n.beforeMatch},O1=[`of`,`and`,`for`,`in`,`not`,`or`,`if`,`then`,`parent`,`list`,`value`];function k1(e,t,n=`keyword`){let r=Object.create(null);return typeof e==`string`?i(n,e.split(` `)):Array.isArray(e)?i(n,e):Object.keys(e).forEach(function(n){Object.assign(r,k1(e[n],t,n))}),r;function i(e,n){t&&(n=n.map(e=>e.toLowerCase())),n.forEach(function(t){let n=t.split(`|`);r[n[0]]=[e,A1(n[0],n[1])]})}}function A1(e,t){return t?Number(t):+!j1(e)}function j1(e){return O1.includes(e.toLowerCase())}let M1={},N1=e=>{console.error(e)},P1=(e,...t)=>{console.log(`WARN: ${e}`,...t)},F1=(e,t)=>{M1[`${e}/${t}`]||(console.log(`Deprecated as of ${e}. ${t}`),M1[`${e}/${t}`]=!0)},I1=Error();function L1(e,t,{key:n}){let r=0,i=e[n],a={},o={};for(let e=1;e<=t.length;e++)o[e+r]=i[e],a[e+r]=!0,r+=t1(t[e-1]);e[n]=o,e[n]._emit=a,e[n]._multi=!0}function R1(e){if(Array.isArray(e.begin)){if(e.skip||e.excludeBegin||e.returnBegin)throw N1(`skip, excludeBegin, returnBegin not compatible with beginScope: {}`),I1;if(typeof e.beginScope!=`object`||e.beginScope===null)throw N1(`beginScope must be object`),I1;L1(e,e.begin,{key:`beginScope`}),e.begin=i1(e.begin,{joinWith:``})}}function z1(e){if(Array.isArray(e.end)){if(e.skip||e.excludeEnd||e.returnEnd)throw N1(`skip, excludeEnd, returnEnd not compatible with endScope: {}`),I1;if(typeof e.endScope!=`object`||e.endScope===null)throw N1(`endScope must be object`),I1;L1(e,e.end,{key:`endScope`}),e.end=i1(e.end,{joinWith:``})}}function B1(e){e.scope&&typeof e.scope==`object`&&e.scope!==null&&(e.beginScope=e.scope,delete e.scope)}function V1(e){B1(e),typeof e.beginScope==`string`&&(e.beginScope={_wrap:e.beginScope}),typeof e.endScope==`string`&&(e.endScope={_wrap:e.endScope}),R1(e),z1(e)}function H1(e){function t(t,n){return new RegExp(J_(t),`m`+(e.case_insensitive?`i`:``)+(e.unicodeRegex?`u`:``)+(n?`g`:``))}class n{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(e,t){t.position=this.position++,this.matchIndexes[this.matchAt]=t,this.regexes.push([t,e]),this.matchAt+=t1(e)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);let e=this.regexes.map(e=>e[1]);this.matcherRe=t(i1(e,{joinWith:`|`}),!0),this.lastIndex=0}exec(e){this.matcherRe.lastIndex=this.lastIndex;let t=this.matcherRe.exec(e);if(!t)return null;let n=t.findIndex((e,t)=>t>0&&e!==void 0),r=this.matchIndexes[n];return t.splice(0,n),Object.assign(t,r)}}class r{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(e){if(this.multiRegexes[e])return this.multiRegexes[e];let t=new n;return this.rules.slice(e).forEach(([e,n])=>t.addRule(e,n)),t.compile(),this.multiRegexes[e]=t,t}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(e,t){this.rules.push([e,t]),t.type===`begin`&&this.count++}exec(e){let t=this.getMatcher(this.regexIndex);t.lastIndex=this.lastIndex;let n=t.exec(e);if(this.resumingScanAtSamePosition()&&!(n&&n.index===this.lastIndex)){let t=this.getMatcher(0);t.lastIndex=this.lastIndex+1,n=t.exec(e)}return n&&(this.regexIndex+=n.position+1,this.regexIndex===this.count&&this.considerAll()),n}}function i(e){let t=new r;return e.contains.forEach(e=>t.addRule(e.begin,{rule:e,type:`begin`})),e.terminatorEnd&&t.addRule(e.terminatorEnd,{type:`end`}),e.illegal&&t.addRule(e.illegal,{type:`illegal`}),t}function a(n,r){let o=n;if(n.isCompiled)return o;[S1,T1,V1,D1].forEach(e=>e(n,r)),e.compilerExtensions.forEach(e=>e(n,r)),n.__beforeBegin=null,[C1,w1,E1].forEach(e=>e(n,r)),n.isCompiled=!0;let s=null;return typeof n.keywords==`object`&&n.keywords.$pattern&&(n.keywords=Object.assign({},n.keywords),s=n.keywords.$pattern,delete n.keywords.$pattern),s||=/\w+/,n.keywords&&=k1(n.keywords,e.case_insensitive),o.keywordPatternRe=t(s,!0),r&&(n.begin||=/\B|\b/,o.beginRe=t(o.begin),!n.end&&!n.endsWithParent&&(n.end=/\B|\b/),n.end&&(o.endRe=t(o.end)),o.terminatorEnd=J_(o.end)||``,n.endsWithParent&&r.terminatorEnd&&(o.terminatorEnd+=(n.end?`|`:``)+r.terminatorEnd)),n.illegal&&(o.illegalRe=t(n.illegal)),n.contains||=[],n.contains=[].concat(...n.contains.map(function(e){return W1(e===`self`?n:e)})),n.contains.forEach(function(e){a(e,o)}),n.starts&&a(n.starts,r),o.matcher=i(o),o}if(e.compilerExtensions||=[],e.contains&&e.contains.includes(`self`))throw Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return e.classNameAliases=V_(e.classNameAliases||{}),a(e)}function U1(e){return e?e.endsWithParent||U1(e.starts):!1}function W1(e){return e.variants&&!e.cachedVariants&&(e.cachedVariants=e.variants.map(function(t){return V_(e,{variants:null},t)})),e.cachedVariants?e.cachedVariants:U1(e)?V_(e,{starts:e.starts?V_(e.starts):null}):Object.isFrozen(e)?V_(e):e}var G1=`11.10.0`,K1=class extends Error{constructor(e,t){super(e),this.name=`HTMLInjectionError`,this.html=t}};let q1=B_,J1=V_,Y1=Symbol(`nomatch`),X1=function(e){let t=Object.create(null),n=Object.create(null),r=[],i=!0,a=`Could not find the language '{}', did you forget to load/include a language module?`,o={disableAutodetect:!0,name:`Plain text`,contains:[]},s={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:`hljs-`,cssSelector:`pre code`,languages:null,__emitter:q_};function c(e){return s.noHighlightRe.test(e)}function l(e){let t=e.className+` `;t+=e.parentNode?e.parentNode.className:``;let n=s.languageDetectRe.exec(t);if(n){let t=T(n[1]);return t||(P1(a.replace(`{}`,n[1])),P1(`Falling back to no-highlight mode for this block.`,e)),t?n[1]:`no-highlight`}return t.split(/\s+/).find(e=>c(e)||T(e))}function u(e,t,n){let r=``,i=``;typeof t==`object`?(r=e,n=t.ignoreIllegals,i=t.language):(F1(`10.7.0`,`highlight(lang, code, ...args) has been deprecated.`),F1(`10.7.0`,`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),i=e,r=t),n===void 0&&(n=!0);let a={code:r,language:i};j(`before:highlight`,a);let o=a.result?a.result:d(a.language,a.code,n);return o.code=a.code,j(`after:highlight`,o),o}function d(e,n,r,o){let c=Object.create(null);function l(e,t){return e.keywords[t]}function u(){if(!k.keywords){j.addText(M);return}let e=0;k.keywordPatternRe.lastIndex=0;let t=k.keywordPatternRe.exec(M),n=``;for(;t;){n+=M.substring(e,t.index);let r=E.case_insensitive?t[0].toLowerCase():t[0],i=l(k,r);if(i){let[e,a]=i;if(j.addText(n),n=``,c[r]=(c[r]||0)+1,c[r]<=7&&(N+=a),e.startsWith(`_`))n+=t[0];else{let n=E.classNameAliases[e]||e;h(t[0],n)}}else n+=t[0];e=k.keywordPatternRe.lastIndex,t=k.keywordPatternRe.exec(M)}n+=M.substring(e),j.addText(n)}function f(){if(M===``)return;let e=null;if(typeof k.subLanguage==`string`){if(!t[k.subLanguage]){j.addText(M);return}e=d(k.subLanguage,M,!0,A[k.subLanguage]),A[k.subLanguage]=e._top}else e=p(M,k.subLanguage.length?k.subLanguage:null);k.relevance>0&&(N+=e.relevance),j.__addSublanguage(e._emitter,e.language)}function m(){k.subLanguage==null?u():f(),M=``}function h(e,t){e!==``&&(j.startScope(t),j.addText(e),j.endScope())}function g(e,t){let n=1,r=t.length-1;for(;n<=r;){if(!e._emit[n]){n++;continue}let r=E.classNameAliases[e[n]]||e[n],i=t[n];r?h(i,r):(M=i,u(),M=``),n++}}function _(e,t){return e.scope&&typeof e.scope==`string`&&j.openNode(E.classNameAliases[e.scope]||e.scope),e.beginScope&&(e.beginScope._wrap?(h(M,E.classNameAliases[e.beginScope._wrap]||e.beginScope._wrap),M=``):e.beginScope._multi&&(g(e.beginScope,t),M=``)),k=Object.create(e,{parent:{value:k}}),k}function v(e,t,n){let r=n1(e.endRe,n);if(r){if(e[`on:end`]){let n=new z_(e);e[`on:end`](t,n),n.isMatchIgnored&&(r=!1)}if(r){for(;e.endsParent&&e.parent;)e=e.parent;return e}}if(e.endsWithParent)return v(e.parent,t,n)}function y(e){return k.matcher.regexIndex===0?(M+=e[0],1):(I=!0,0)}function b(e){let t=e[0],n=e.rule,r=new z_(n),i=[n.__beforeBegin,n[`on:begin`]];for(let n of i)if(n&&(n(e,r),r.isMatchIgnored))return y(t);return n.skip?M+=t:(n.excludeBegin&&(M+=t),m(),!n.returnBegin&&!n.excludeBegin&&(M=t)),_(n,e),n.returnBegin?0:t.length}function x(e){let t=e[0],r=n.substring(e.index),i=v(k,e,r);if(!i)return Y1;let a=k;k.endScope&&k.endScope._wrap?(m(),h(t,k.endScope._wrap)):k.endScope&&k.endScope._multi?(m(),g(k.endScope,e)):a.skip?M+=t:(a.returnEnd||a.excludeEnd||(M+=t),m(),a.excludeEnd&&(M=t));do k.scope&&j.closeNode(),!k.skip&&!k.subLanguage&&(N+=k.relevance),k=k.parent;while(k!==i.parent);return i.starts&&_(i.starts,e),a.returnEnd?0:t.length}function S(){let e=[];for(let t=k;t!==E;t=t.parent)t.scope&&e.unshift(t.scope);e.forEach(e=>j.openNode(e))}let C={};function w(t,a){let o=a&&a[0];if(M+=t,o==null)return m(),0;if(C.type===`begin`&&a.type===`end`&&C.index===a.index&&o===``){if(M+=n.slice(a.index,a.index+1),!i){let t=Error(`0 width match regex (${e})`);throw t.languageName=e,t.badRule=C.rule,t}return 1}if(C=a,a.type===`begin`)return b(a);if(a.type===`illegal`&&!r){let e=Error(`Illegal lexeme "`+o+`" for mode "`+(k.scope||`<unnamed>`)+`"`);throw e.mode=k,e}if(a.type===`end`){let e=x(a);if(e!==Y1)return e}if(a.type===`illegal`&&o===``)return 1;if(F>1e5&&F>a.index*3)throw Error(`potential infinite loop, way more iterations than matches`);return M+=o,o.length}let E=T(e);if(!E)throw N1(a.replace(`{}`,e)),Error(`Unknown language: "`+e+`"`);let D=H1(E),O=``,k=o||D,A={},j=new s.__emitter(s);S();let M=``,N=0,P=0,F=0,I=!1;try{if(E.__emitTokens)E.__emitTokens(n,j);else{for(k.matcher.considerAll();;){F++,I?I=!1:k.matcher.considerAll(),k.matcher.lastIndex=P;let e=k.matcher.exec(n);if(!e)break;let t=w(n.substring(P,e.index),e);P=e.index+t}w(n.substring(P))}return j.finalize(),O=j.toHTML(),{language:e,value:O,relevance:N,illegal:!1,_emitter:j,_top:k}}catch(t){if(t.message&&t.message.includes(`Illegal`))return{language:e,value:q1(n),illegal:!0,relevance:0,_illegalBy:{message:t.message,index:P,context:n.slice(P-100,P+100),mode:t.mode,resultSoFar:O},_emitter:j};if(i)return{language:e,value:q1(n),illegal:!1,relevance:0,errorRaised:t,_emitter:j,_top:k};throw t}}function f(e){let t={value:q1(e),illegal:!1,relevance:0,_top:o,_emitter:new s.__emitter(s)};return t._emitter.addText(e),t}function p(e,n){n=n||s.languages||Object.keys(t);let r=f(e),i=n.filter(T).filter(D).map(t=>d(t,e,!1));i.unshift(r);let[a,o]=i.sort((e,t)=>{if(e.relevance!==t.relevance)return t.relevance-e.relevance;if(e.language&&t.language){if(T(e.language).supersetOf===t.language)return 1;if(T(t.language).supersetOf===e.language)return-1}return 0}),c=a;return c.secondBest=o,c}function m(e,t,r){let i=t&&n[t]||r;e.classList.add(`hljs`),e.classList.add(`language-${i}`)}function h(e){let t=null,n=l(e);if(c(n))return;if(j(`before:highlightElement`,{el:e,language:n}),e.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",e);return}if(e.children.length>0&&(s.ignoreUnescapedHTML||(console.warn(`One of your code blocks includes unescaped HTML. This is a potentially serious security risk.`),console.warn(`https://github.com/highlightjs/highlight.js/wiki/security`),console.warn(`The element with unescaped HTML:`),console.warn(e)),s.throwUnescapedHTML))throw new K1(`One of your code blocks includes unescaped HTML.`,e.innerHTML);t=e;let r=t.textContent,i=n?u(r,{language:n,ignoreIllegals:!0}):p(r);e.innerHTML=i.value,e.dataset.highlighted=`yes`,m(e,n,i.language),e.result={language:i.language,re:i.relevance,relevance:i.relevance},i.secondBest&&(e.secondBest={language:i.secondBest.language,relevance:i.secondBest.relevance}),j(`after:highlightElement`,{el:e,result:i,text:r})}function g(e){s=J1(s,e)}let _=()=>{b(),F1(`10.6.0`,`initHighlighting() deprecated.  Use highlightAll() now.`)};function v(){b(),F1(`10.6.0`,`initHighlightingOnLoad() deprecated.  Use highlightAll() now.`)}let y=!1;function b(){document.readyState===`loading`?y=!0:document.querySelectorAll(s.cssSelector).forEach(h)}function x(){y&&b()}typeof window<`u`&&window.addEventListener&&window.addEventListener(`DOMContentLoaded`,x,!1);function S(n,r){let a=null;try{a=r(e)}catch(e){if(N1(`Language definition for '{}' could not be registered.`.replace(`{}`,n)),i)N1(e);else throw e;a=o}a.name||(a.name=n),t[n]=a,a.rawDefinition=r.bind(null,e),a.aliases&&E(a.aliases,{languageName:n})}function C(e){delete t[e];for(let t of Object.keys(n))n[t]===e&&delete n[t]}function w(){return Object.keys(t)}function T(e){return e=(e||``).toLowerCase(),t[e]||t[n[e]]}function E(e,{languageName:t}){typeof e==`string`&&(e=[e]),e.forEach(e=>{n[e.toLowerCase()]=t})}function D(e){let t=T(e);return t&&!t.disableAutodetect}function O(e){e[`before:highlightBlock`]&&!e[`before:highlightElement`]&&(e[`before:highlightElement`]=t=>{e[`before:highlightBlock`](Object.assign({block:t.el},t))}),e[`after:highlightBlock`]&&!e[`after:highlightElement`]&&(e[`after:highlightElement`]=t=>{e[`after:highlightBlock`](Object.assign({block:t.el},t))})}function k(e){O(e),r.push(e)}function A(e){let t=r.indexOf(e);t!==-1&&r.splice(t,1)}function j(e,t){let n=e;r.forEach(function(e){e[n]&&e[n](t)})}function M(e){return F1(`10.7.0`,`highlightBlock will be removed entirely in v12.0`),F1(`10.7.0`,`Please use highlightElement now.`),h(e)}Object.assign(e,{highlight:u,highlightAuto:p,highlightAll:b,highlightElement:h,highlightBlock:M,configure:g,initHighlighting:_,initHighlightingOnLoad:v,registerLanguage:S,unregisterLanguage:C,listLanguages:w,getLanguage:T,registerAliases:E,autoDetection:D,inherit:J1,addPlugin:k,removePlugin:A}),e.debugMode=function(){i=!1},e.safeMode=function(){i=!0},e.versionString=G1,e.regex={concat:Q_,lookahead:Y_,either:e1,optional:Z_,anyNumberOfTimes:X_};for(let e in b1)typeof b1[e]==`object`&&R_(b1[e]);return Object.assign(e,b1),e},Z1=X1({});Z1.newInstance=()=>X1({});var Q1=Z1;Z1.HighlightJS=Z1,Z1.default=Z1;var $1=L_(Q1);function e0(e,t=[]){return e.map(e=>{let n=[...t,...e.properties?e.properties.className:[]];return e.children?e0(e.children,n):{text:e.value,classes:n}}).flat()}function t0(e){return e.value||e.children||[]}function n0(e){return!!$1.getLanguage(e)}function r0({doc:e,name:t,lowlight:n,defaultLanguage:r}){let i=[];return bf(e,e=>e.type.name===t).forEach(e=>{let t=e.pos+1,a=e.node.attrs.language||r,o=n.listLanguages();e0(a&&(o.includes(a)||n0(a)||n.registered?.call(n,a))?t0(n.highlight(a,e.node.textContent)):t0(n.highlightAuto(e.node.textContent))).forEach(e=>{let n=t+e.text.length;if(e.classes.length){let r=kc.inline(t,n,{class:e.classes.join(` `)});i.push(r)}t=n})}),Mc.create(e,i)}function i0(e){return typeof e==`function`}function a0({name:e,lowlight:t,defaultLanguage:n}){if(![`highlight`,`highlightAuto`,`listLanguages`].every(e=>i0(t[e])))throw Error(`You should provide an instance of lowlight to use the code-block-lowlight extension`);let r=new zi({key:new Hi(`lowlight`),state:{init:(r,{doc:i})=>r0({doc:i,name:e,lowlight:t,defaultLanguage:n}),apply:(r,i,a,o)=>{let s=a.selection.$head.parent.type.name,c=o.selection.$head.parent.type.name,l=bf(a.doc,t=>t.type.name===e),u=bf(o.doc,t=>t.type.name===e);return r.docChanged&&([s,c].includes(e)||u.length!==l.length||r.steps.some(e=>e.from!==void 0&&e.to!==void 0&&l.some(t=>t.pos>=e.from&&t.pos+t.node.nodeSize<=e.to)))?r0({doc:r.doc,name:e,lowlight:t,defaultLanguage:n}):i.map(r.mapping,r.doc)}},props:{decorations(e){return r.getState(e)}}});return r}let o0=yg.extend({addOptions(){return{...this.parent?.call(this),lowlight:{},languageClassPrefix:`language-`,exitOnTripleEnter:!0,exitOnArrowDown:!0,defaultLanguage:null,HTMLAttributes:{}}},addProseMirrorPlugins(){return[...this.parent?.call(this)||[],a0({name:this.name,lowlight:this.options.lowlight,defaultLanguage:this.options.defaultLanguage})]}});function s0(e){let t=e.regex,n=e.COMMENT(`//`,`$`,{contains:[{begin:/\\\n/}]}),r=`[a-zA-Z_]\\w*::`,i=`(?!struct)(decltype\\(auto\\)|`+t.optional(r)+`[a-zA-Z_]\\w*`+t.optional(`<[^<>]+>`)+`)`,a={className:`type`,begin:`\\b[a-z\\d_]*_t\\b`},o={className:`string`,variants:[{begin:`(u8?|U|L)?"`,end:`"`,illegal:`\\n`,contains:[e.BACKSLASH_ESCAPE]},{begin:`(u8?|U|L)?'(\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)|.)`,end:`'`,illegal:`.`},e.END_SAME_AS_BEGIN({begin:/(?:u8?|U|L)?R"([^()\\ ]{0,16})\(/,end:/\)([^()\\ ]{0,16})"/})]},s={className:`number`,variants:[{begin:`[+-]?(?:(?:[0-9](?:'?[0-9])*\\.(?:[0-9](?:'?[0-9])*)?|\\.[0-9](?:'?[0-9])*)(?:[Ee][+-]?[0-9](?:'?[0-9])*)?|[0-9](?:'?[0-9])*[Ee][+-]?[0-9](?:'?[0-9])*|0[Xx](?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*(?:\\.(?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)?)?|\\.[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)[Pp][+-]?[0-9](?:'?[0-9])*)(?:[Ff](?:16|32|64|128)?|(BF|bf)16|[Ll]|)`},{begin:`[+-]?\\b(?:0[Bb][01](?:'?[01])*|0[Xx][0-9A-Fa-f](?:'?[0-9A-Fa-f])*|0(?:'?[0-7])*|[1-9](?:'?[0-9])*)(?:[Uu](?:LL?|ll?)|[Uu][Zz]?|(?:LL?|ll?)[Uu]?|[Zz][Uu]|)`}],relevance:0},c={className:`meta`,begin:/#\s*[a-z]+\b/,end:/$/,keywords:{keyword:`if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include`},contains:[{begin:/\\\n/,relevance:0},e.inherit(o,{className:`string`}),{className:`string`,begin:/<.*?>/},n,e.C_BLOCK_COMMENT_MODE]},l={className:`title`,begin:t.optional(r)+e.IDENT_RE,relevance:0},u=t.optional(r)+e.IDENT_RE+`\\s*\\(`,d=`alignas.alignof.and.and_eq.asm.atomic_cancel.atomic_commit.atomic_noexcept.auto.bitand.bitor.break.case.catch.class.co_await.co_return.co_yield.compl.concept.const_cast|10.consteval.constexpr.constinit.continue.decltype.default.delete.do.dynamic_cast|10.else.enum.explicit.export.extern.false.final.for.friend.goto.if.import.inline.module.mutable.namespace.new.noexcept.not.not_eq.nullptr.operator.or.or_eq.override.private.protected.public.reflexpr.register.reinterpret_cast|10.requires.return.sizeof.static_assert.static_cast|10.struct.switch.synchronized.template.this.thread_local.throw.transaction_safe.transaction_safe_dynamic.true.try.typedef.typeid.typename.union.using.virtual.volatile.while.xor.xor_eq`.split(`.`),f=[`bool`,`char`,`char16_t`,`char32_t`,`char8_t`,`double`,`float`,`int`,`long`,`short`,`void`,`wchar_t`,`unsigned`,`signed`,`const`,`static`],p=`any.auto_ptr.barrier.binary_semaphore.bitset.complex.condition_variable.condition_variable_any.counting_semaphore.deque.false_type.flat_map.flat_set.future.imaginary.initializer_list.istringstream.jthread.latch.lock_guard.multimap.multiset.mutex.optional.ostringstream.packaged_task.pair.promise.priority_queue.queue.recursive_mutex.recursive_timed_mutex.scoped_lock.set.shared_future.shared_lock.shared_mutex.shared_timed_mutex.shared_ptr.stack.string_view.stringstream.timed_mutex.thread.true_type.tuple.unique_lock.unique_ptr.unordered_map.unordered_multimap.unordered_multiset.unordered_set.variant.vector.weak_ptr.wstring.wstring_view`.split(`.`),m=`abort.abs.acos.apply.as_const.asin.atan.atan2.calloc.ceil.cerr.cin.clog.cos.cosh.cout.declval.endl.exchange.exit.exp.fabs.floor.fmod.forward.fprintf.fputs.free.frexp.fscanf.future.invoke.isalnum.isalpha.iscntrl.isdigit.isgraph.islower.isprint.ispunct.isspace.isupper.isxdigit.labs.launder.ldexp.log.log10.make_pair.make_shared.make_shared_for_overwrite.make_tuple.make_unique.malloc.memchr.memcmp.memcpy.memset.modf.move.pow.printf.putchar.puts.realloc.scanf.sin.sinh.snprintf.sprintf.sqrt.sscanf.std.stderr.stdin.stdout.strcat.strchr.strcmp.strcpy.strcspn.strlen.strncat.strncmp.strncpy.strpbrk.strrchr.strspn.strstr.swap.tan.tanh.terminate.to_underlying.tolower.toupper.vfprintf.visit.vprintf.vsprintf`.split(`.`),h={type:f,keyword:d,literal:[`NULL`,`false`,`nullopt`,`nullptr`,`true`],built_in:[`_Pragma`],_type_hints:p},g={className:`function.dispatch`,relevance:0,keywords:{_hint:m},begin:t.concat(/\b/,`(?!${d.join(`|`)})`,e.IDENT_RE,t.lookahead(/(<[^<>]+>|)\s*\(/))},_=[g,c,a,n,e.C_BLOCK_COMMENT_MODE,s,o],v={variants:[{begin:/=/,end:/;/},{begin:/\(/,end:/\)/},{beginKeywords:`new throw return else`,end:/;/}],keywords:h,contains:_.concat([{begin:/\(/,end:/\)/,keywords:h,contains:_.concat([`self`]),relevance:0}]),relevance:0},y={className:`function`,begin:`(`+i+`[\\*&\\s]+)+`+u,returnBegin:!0,end:/[{;=]/,excludeEnd:!0,keywords:h,illegal:/[^\w\s\*&:<>.]/,contains:[{begin:`decltype\\(auto\\)`,keywords:h,relevance:0},{begin:u,returnBegin:!0,contains:[l],relevance:0},{begin:/::/,relevance:0},{begin:/:/,endsWithParent:!0,contains:[o,s]},{relevance:0,match:/,/},{className:`params`,begin:/\(/,end:/\)/,keywords:h,relevance:0,contains:[n,e.C_BLOCK_COMMENT_MODE,o,s,a,{begin:/\(/,end:/\)/,keywords:h,relevance:0,contains:[`self`,n,e.C_BLOCK_COMMENT_MODE,o,s,a]}]},a,n,e.C_BLOCK_COMMENT_MODE,c]};return{name:`C++`,aliases:[`cc`,`c++`,`h++`,`hpp`,`hh`,`hxx`,`cxx`],keywords:h,illegal:`</`,classNameAliases:{"function.dispatch":`built_in`},contains:[].concat(v,y,g,_,[c,{begin:`\\b(deque|list|queue|priority_queue|pair|stack|vector|map|set|bitset|multiset|multimap|unordered_map|unordered_set|unordered_multiset|unordered_multimap|array|tuple|optional|variant|function|flat_map|flat_set)\\s*<(?!<)`,end:`>`,keywords:h,contains:[`self`,a]},{begin:e.IDENT_RE+`::`,keywords:h},{match:[/\b(?:enum(?:\s+(?:class|struct))?|class|struct|union)/,/\s+/,/\w+/],className:{1:`keyword`,3:`title.class`}}])}}function c0(e){let t={type:[`boolean`,`byte`,`word`,`String`],built_in:`KeyboardController.MouseController.SoftwareSerial.EthernetServer.EthernetClient.LiquidCrystal.RobotControl.GSMVoiceCall.EthernetUDP.EsploraTFT.HttpClient.RobotMotor.WiFiClient.GSMScanner.FileSystem.Scheduler.GSMServer.YunClient.YunServer.IPAddress.GSMClient.GSMModem.Keyboard.Ethernet.Console.GSMBand.Esplora.Stepper.Process.WiFiUDP.GSM_SMS.Mailbox.USBHost.Firmata.PImage.Client.Server.GSMPIN.FileIO.Bridge.Serial.EEPROM.Stream.Mouse.Audio.Servo.File.Task.GPRS.WiFi.Wire.TFT.GSM.SPI.SD`.split(`.`),_hints:`setup.loop.runShellCommandAsynchronously.analogWriteResolution.retrieveCallingNumber.printFirmwareVersion.analogReadResolution.sendDigitalPortPair.noListenOnLocalhost.readJoystickButton.setFirmwareVersion.readJoystickSwitch.scrollDisplayRight.getVoiceCallStatus.scrollDisplayLeft.writeMicroseconds.delayMicroseconds.beginTransmission.getSignalStrength.runAsynchronously.getAsynchronously.listenOnLocalhost.getCurrentCarrier.readAccelerometer.messageAvailable.sendDigitalPorts.lineFollowConfig.countryNameWrite.runShellCommand.readStringUntil.rewindDirectory.readTemperature.setClockDivider.readLightSensor.endTransmission.analogReference.detachInterrupt.countryNameRead.attachInterrupt.encryptionType.readBytesUntil.robotNameWrite.readMicrophone.robotNameRead.cityNameWrite.userNameWrite.readJoystickY.readJoystickX.mouseReleased.openNextFile.scanNetworks.noInterrupts.digitalWrite.beginSpeaker.mousePressed.isActionDone.mouseDragged.displayLogos.noAutoscroll.addParameter.remoteNumber.getModifiers.keyboardRead.userNameRead.waitContinue.processInput.parseCommand.printVersion.readNetworks.writeMessage.blinkVersion.cityNameRead.readMessage.setDataMode.parsePacket.isListening.setBitOrder.beginPacket.isDirectory.motorsWrite.drawCompass.digitalRead.clearScreen.serialEvent.rightToLeft.setTextSize.leftToRight.requestFrom.keyReleased.compassRead.analogWrite.interrupts.WiFiServer.disconnect.playMelody.parseFloat.autoscroll.getPINUsed.setPINUsed.setTimeout.sendAnalog.readSlider.analogRead.beginWrite.createChar.motorsStop.keyPressed.tempoWrite.readButton.subnetMask.debugPrint.macAddress.writeGreen.randomSeed.attachGPRS.readString.sendString.remotePort.releaseAll.mouseMoved.background.getXChange.getYChange.answerCall.getResult.voiceCall.endPacket.constrain.getSocket.writeJSON.getButton.available.connected.findUntil.readBytes.exitValue.readGreen.writeBlue.startLoop.IPAddress.isPressed.sendSysex.pauseMode.gatewayIP.setCursor.getOemKey.tuneWrite.noDisplay.loadImage.switchPIN.onRequest.onReceive.changePIN.playFile.noBuffer.parseInt.overflow.checkPIN.knobRead.beginTFT.bitClear.updateIR.bitWrite.position.writeRGB.highByte.writeRed.setSpeed.readBlue.noStroke.remoteIP.transfer.shutdown.hangCall.beginSMS.endWrite.attached.maintain.noCursor.checkReg.checkPUK.shiftOut.isValid.shiftIn.pulseIn.connect.println.localIP.pinMode.getIMEI.display.noBlink.process.getBand.running.beginSD.drawBMP.lowByte.setBand.release.bitRead.prepare.pointTo.readRed.setMode.noFill.remove.listen.stroke.detach.attach.noTone.exists.buffer.height.bitSet.circle.config.cursor.random.IRread.setDNS.endSMS.getKey.micros.millis.begin.print.write.ready.flush.width.isPIN.blink.clear.press.mkdir.rmdir.close.point.yield.image.BSSID.click.delay.read.text.move.peek.beep.rect.line.open.seek.fill.size.turn.stop.home.find.step.tone.sqrt.RSSI.SSID.end.bit.tan.cos.sin.pow.map.abs.max.min.get.run.put`.split(`.`),literal:[`DIGITAL_MESSAGE`,`FIRMATA_STRING`,`ANALOG_MESSAGE`,`REPORT_DIGITAL`,`REPORT_ANALOG`,`INPUT_PULLUP`,`SET_PIN_MODE`,`INTERNAL2V56`,`SYSTEM_RESET`,`LED_BUILTIN`,`INTERNAL1V1`,`SYSEX_START`,`INTERNAL`,`EXTERNAL`,`DEFAULT`,`OUTPUT`,`INPUT`,`HIGH`,`LOW`]},n=s0(e),r=n.keywords;return r.type=[...r.type,...t.type],r.literal=[...r.literal,...t.literal],r.built_in=[...r.built_in,...t.built_in],r._hints=t._hints,n.name=`Arduino`,n.aliases=[`ino`],n.supersetOf=`cpp`,n}function l0(e){let t=e.regex,n={},r={begin:/\$\{/,end:/\}/,contains:[`self`,{begin:/:-/,contains:[n]}]};Object.assign(n,{className:`variable`,variants:[{begin:t.concat(/\$[\w\d#@][\w\d_]*/,`(?![\\w\\d])(?![$])`)},r]});let i={className:`subst`,begin:/\$\(/,end:/\)/,contains:[e.BACKSLASH_ESCAPE]},a=e.inherit(e.COMMENT(),{match:[/(^|\s)/,/#.*$/],scope:{2:`comment`}}),o={begin:/<<-?\s*(?=\w+)/,starts:{contains:[e.END_SAME_AS_BEGIN({begin:/(\w+)/,end:/(\w+)/,className:`string`})]}},s={className:`string`,begin:/"/,end:/"/,contains:[e.BACKSLASH_ESCAPE,n,i]};i.contains.push(s);let c={match:/\\"/},l={className:`string`,begin:/'/,end:/'/},u={match:/\\'/},d={begin:/\$?\(\(/,end:/\)\)/,contains:[{begin:/\d+#[0-9a-f]+/,className:`number`},e.NUMBER_MODE,n]},f=e.SHEBANG({binary:`(fish|bash|zsh|sh|csh|ksh|tcsh|dash|scsh)`,relevance:10}),p={className:`function`,begin:/\w[\w\d_]*\s*\(\s*\)\s*\{/,returnBegin:!0,contains:[e.inherit(e.TITLE_MODE,{begin:/\w[\w\d_]*/})],relevance:0},m=[`if`,`then`,`else`,`elif`,`fi`,`time`,`for`,`while`,`until`,`in`,`do`,`done`,`case`,`esac`,`coproc`,`function`,`select`],h=[`true`,`false`],g={match:/(\/[a-z._-]+)+/},_=[`break`,`cd`,`continue`,`eval`,`exec`,`exit`,`export`,`getopts`,`hash`,`pwd`,`readonly`,`return`,`shift`,`test`,`times`,`trap`,`umask`,`unset`],v=[`alias`,`bind`,`builtin`,`caller`,`command`,`declare`,`echo`,`enable`,`help`,`let`,`local`,`logout`,`mapfile`,`printf`,`read`,`readarray`,`source`,`sudo`,`type`,`typeset`,`ulimit`,`unalias`],y=`autoload.bg.bindkey.bye.cap.chdir.clone.comparguments.compcall.compctl.compdescribe.compfiles.compgroups.compquote.comptags.comptry.compvalues.dirs.disable.disown.echotc.echoti.emulate.fc.fg.float.functions.getcap.getln.history.integer.jobs.kill.limit.log.noglob.popd.print.pushd.pushln.rehash.sched.setcap.setopt.stat.suspend.ttyctl.unfunction.unhash.unlimit.unsetopt.vared.wait.whence.where.which.zcompile.zformat.zftp.zle.zmodload.zparseopts.zprof.zpty.zregexparse.zsocket.zstyle.ztcp`.split(`.`),b=`chcon.chgrp.chown.chmod.cp.dd.df.dir.dircolors.ln.ls.mkdir.mkfifo.mknod.mktemp.mv.realpath.rm.rmdir.shred.sync.touch.truncate.vdir.b2sum.base32.base64.cat.cksum.comm.csplit.cut.expand.fmt.fold.head.join.md5sum.nl.numfmt.od.paste.ptx.pr.sha1sum.sha224sum.sha256sum.sha384sum.sha512sum.shuf.sort.split.sum.tac.tail.tr.tsort.unexpand.uniq.wc.arch.basename.chroot.date.dirname.du.echo.env.expr.factor.groups.hostid.id.link.logname.nice.nohup.nproc.pathchk.pinky.printenv.printf.pwd.readlink.runcon.seq.sleep.stat.stdbuf.stty.tee.test.timeout.tty.uname.unlink.uptime.users.who.whoami.yes`.split(`.`);return{name:`Bash`,aliases:[`sh`,`zsh`],keywords:{$pattern:/\b[a-z][a-z0-9._-]+\b/,keyword:m,literal:h,built_in:[..._,...v,`set`,`shopt`,...y,...b]},contains:[f,e.SHEBANG(),p,d,a,o,g,s,c,l,u,n]}}function u0(e){let t=e.regex,n=e.COMMENT(`//`,`$`,{contains:[{begin:/\\\n/}]}),r=`[a-zA-Z_]\\w*::`,i=`(decltype\\(auto\\)|`+t.optional(r)+`[a-zA-Z_]\\w*`+t.optional(`<[^<>]+>`)+`)`,a={className:`type`,variants:[{begin:`\\b[a-z\\d_]*_t\\b`},{match:/\batomic_[a-z]{3,6}\b/}]},o={className:`string`,variants:[{begin:`(u8?|U|L)?"`,end:`"`,illegal:`\\n`,contains:[e.BACKSLASH_ESCAPE]},{begin:`(u8?|U|L)?'(\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)|.)`,end:`'`,illegal:`.`},e.END_SAME_AS_BEGIN({begin:/(?:u8?|U|L)?R"([^()\\ ]{0,16})\(/,end:/\)([^()\\ ]{0,16})"/})]},s={className:`number`,variants:[{match:/\b(0b[01']+)/},{match:/(-?)\b([\d']+(\.[\d']*)?|\.[\d']+)((ll|LL|l|L)(u|U)?|(u|U)(ll|LL|l|L)?|f|F|b|B)/},{match:/(-?)\b(0[xX][a-fA-F0-9]+(?:'[a-fA-F0-9]+)*(?:\.[a-fA-F0-9]*(?:'[a-fA-F0-9]*)*)?(?:[pP][-+]?[0-9]+)?(l|L)?(u|U)?)/},{match:/(-?)\b\d+(?:'\d+)*(?:\.\d*(?:'\d*)*)?(?:[eE][-+]?\d+)?/}],relevance:0},c={className:`meta`,begin:/#\s*[a-z]+\b/,end:/$/,keywords:{keyword:`if else elif endif define undef warning error line pragma _Pragma ifdef ifndef elifdef elifndef include`},contains:[{begin:/\\\n/,relevance:0},e.inherit(o,{className:`string`}),{className:`string`,begin:/<.*?>/},n,e.C_BLOCK_COMMENT_MODE]},l={className:`title`,begin:t.optional(r)+e.IDENT_RE,relevance:0},u=t.optional(r)+e.IDENT_RE+`\\s*\\(`,d={keyword:`asm.auto.break.case.continue.default.do.else.enum.extern.for.fortran.goto.if.inline.register.restrict.return.sizeof.typeof.typeof_unqual.struct.switch.typedef.union.volatile.while._Alignas._Alignof._Atomic._Generic._Noreturn._Static_assert._Thread_local.alignas.alignof.noreturn.static_assert.thread_local._Pragma`.split(`.`),type:`float.double.signed.unsigned.int.short.long.char.void._Bool._BitInt._Complex._Imaginary._Decimal32._Decimal64._Decimal96._Decimal128._Decimal64x._Decimal128x._Float16._Float32._Float64._Float128._Float32x._Float64x._Float128x.const.static.constexpr.complex.bool.imaginary`.split(`.`),literal:`true false NULL`,built_in:`std string wstring cin cout cerr clog stdin stdout stderr stringstream istringstream ostringstream auto_ptr deque list queue stack vector map set pair bitset multiset multimap unordered_set unordered_map unordered_multiset unordered_multimap priority_queue make_pair array shared_ptr abort terminate abs acos asin atan2 atan calloc ceil cosh cos exit exp fabs floor fmod fprintf fputs free frexp fscanf future isalnum isalpha iscntrl isdigit isgraph islower isprint ispunct isspace isupper isxdigit tolower toupper labs ldexp log10 log malloc realloc memchr memcmp memcpy memset modf pow printf putchar puts scanf sinh sin snprintf sprintf sqrt sscanf strcat strchr strcmp strcpy strcspn strlen strncat strncmp strncpy strpbrk strrchr strspn strstr tanh tan vfprintf vprintf vsprintf endl initializer_list unique_ptr`},f=[c,a,n,e.C_BLOCK_COMMENT_MODE,s,o],p={variants:[{begin:/=/,end:/;/},{begin:/\(/,end:/\)/},{beginKeywords:`new throw return else`,end:/;/}],keywords:d,contains:f.concat([{begin:/\(/,end:/\)/,keywords:d,contains:f.concat([`self`]),relevance:0}]),relevance:0},m={begin:`(`+i+`[\\*&\\s]+)+`+u,returnBegin:!0,end:/[{;=]/,excludeEnd:!0,keywords:d,illegal:/[^\w\s\*&:<>.]/,contains:[{begin:`decltype\\(auto\\)`,keywords:d,relevance:0},{begin:u,returnBegin:!0,contains:[e.inherit(l,{className:`title.function`})],relevance:0},{relevance:0,match:/,/},{className:`params`,begin:/\(/,end:/\)/,keywords:d,relevance:0,contains:[n,e.C_BLOCK_COMMENT_MODE,o,s,a,{begin:/\(/,end:/\)/,keywords:d,relevance:0,contains:[`self`,n,e.C_BLOCK_COMMENT_MODE,o,s,a]}]},a,n,e.C_BLOCK_COMMENT_MODE,c]};return{name:`C`,aliases:[`h`],keywords:d,disableAutodetect:!0,illegal:`</`,contains:[].concat(p,m,f,[c,{begin:e.IDENT_RE+`::`,keywords:d},{className:`class`,beginKeywords:`enum class struct union`,end:/[{;:<>=]/,contains:[{beginKeywords:`final class struct`},e.TITLE_MODE]}]),exports:{preprocessor:c,strings:o,keywords:d}}}function d0(e){let t=e.regex,n=e.COMMENT(`//`,`$`,{contains:[{begin:/\\\n/}]}),r=`[a-zA-Z_]\\w*::`,i=`(?!struct)(decltype\\(auto\\)|`+t.optional(r)+`[a-zA-Z_]\\w*`+t.optional(`<[^<>]+>`)+`)`,a={className:`type`,begin:`\\b[a-z\\d_]*_t\\b`},o={className:`string`,variants:[{begin:`(u8?|U|L)?"`,end:`"`,illegal:`\\n`,contains:[e.BACKSLASH_ESCAPE]},{begin:`(u8?|U|L)?'(\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)|.)`,end:`'`,illegal:`.`},e.END_SAME_AS_BEGIN({begin:/(?:u8?|U|L)?R"([^()\\ ]{0,16})\(/,end:/\)([^()\\ ]{0,16})"/})]},s={className:`number`,variants:[{begin:`[+-]?(?:(?:[0-9](?:'?[0-9])*\\.(?:[0-9](?:'?[0-9])*)?|\\.[0-9](?:'?[0-9])*)(?:[Ee][+-]?[0-9](?:'?[0-9])*)?|[0-9](?:'?[0-9])*[Ee][+-]?[0-9](?:'?[0-9])*|0[Xx](?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*(?:\\.(?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)?)?|\\.[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)[Pp][+-]?[0-9](?:'?[0-9])*)(?:[Ff](?:16|32|64|128)?|(BF|bf)16|[Ll]|)`},{begin:`[+-]?\\b(?:0[Bb][01](?:'?[01])*|0[Xx][0-9A-Fa-f](?:'?[0-9A-Fa-f])*|0(?:'?[0-7])*|[1-9](?:'?[0-9])*)(?:[Uu](?:LL?|ll?)|[Uu][Zz]?|(?:LL?|ll?)[Uu]?|[Zz][Uu]|)`}],relevance:0},c={className:`meta`,begin:/#\s*[a-z]+\b/,end:/$/,keywords:{keyword:`if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include`},contains:[{begin:/\\\n/,relevance:0},e.inherit(o,{className:`string`}),{className:`string`,begin:/<.*?>/},n,e.C_BLOCK_COMMENT_MODE]},l={className:`title`,begin:t.optional(r)+e.IDENT_RE,relevance:0},u=t.optional(r)+e.IDENT_RE+`\\s*\\(`,d=`alignas.alignof.and.and_eq.asm.atomic_cancel.atomic_commit.atomic_noexcept.auto.bitand.bitor.break.case.catch.class.co_await.co_return.co_yield.compl.concept.const_cast|10.consteval.constexpr.constinit.continue.decltype.default.delete.do.dynamic_cast|10.else.enum.explicit.export.extern.false.final.for.friend.goto.if.import.inline.module.mutable.namespace.new.noexcept.not.not_eq.nullptr.operator.or.or_eq.override.private.protected.public.reflexpr.register.reinterpret_cast|10.requires.return.sizeof.static_assert.static_cast|10.struct.switch.synchronized.template.this.thread_local.throw.transaction_safe.transaction_safe_dynamic.true.try.typedef.typeid.typename.union.using.virtual.volatile.while.xor.xor_eq`.split(`.`),f=[`bool`,`char`,`char16_t`,`char32_t`,`char8_t`,`double`,`float`,`int`,`long`,`short`,`void`,`wchar_t`,`unsigned`,`signed`,`const`,`static`],p=`any.auto_ptr.barrier.binary_semaphore.bitset.complex.condition_variable.condition_variable_any.counting_semaphore.deque.false_type.flat_map.flat_set.future.imaginary.initializer_list.istringstream.jthread.latch.lock_guard.multimap.multiset.mutex.optional.ostringstream.packaged_task.pair.promise.priority_queue.queue.recursive_mutex.recursive_timed_mutex.scoped_lock.set.shared_future.shared_lock.shared_mutex.shared_timed_mutex.shared_ptr.stack.string_view.stringstream.timed_mutex.thread.true_type.tuple.unique_lock.unique_ptr.unordered_map.unordered_multimap.unordered_multiset.unordered_set.variant.vector.weak_ptr.wstring.wstring_view`.split(`.`),m=`abort.abs.acos.apply.as_const.asin.atan.atan2.calloc.ceil.cerr.cin.clog.cos.cosh.cout.declval.endl.exchange.exit.exp.fabs.floor.fmod.forward.fprintf.fputs.free.frexp.fscanf.future.invoke.isalnum.isalpha.iscntrl.isdigit.isgraph.islower.isprint.ispunct.isspace.isupper.isxdigit.labs.launder.ldexp.log.log10.make_pair.make_shared.make_shared_for_overwrite.make_tuple.make_unique.malloc.memchr.memcmp.memcpy.memset.modf.move.pow.printf.putchar.puts.realloc.scanf.sin.sinh.snprintf.sprintf.sqrt.sscanf.std.stderr.stdin.stdout.strcat.strchr.strcmp.strcpy.strcspn.strlen.strncat.strncmp.strncpy.strpbrk.strrchr.strspn.strstr.swap.tan.tanh.terminate.to_underlying.tolower.toupper.vfprintf.visit.vprintf.vsprintf`.split(`.`),h={type:f,keyword:d,literal:[`NULL`,`false`,`nullopt`,`nullptr`,`true`],built_in:[`_Pragma`],_type_hints:p},g={className:`function.dispatch`,relevance:0,keywords:{_hint:m},begin:t.concat(/\b/,`(?!${d.join(`|`)})`,e.IDENT_RE,t.lookahead(/(<[^<>]+>|)\s*\(/))},_=[g,c,a,n,e.C_BLOCK_COMMENT_MODE,s,o],v={variants:[{begin:/=/,end:/;/},{begin:/\(/,end:/\)/},{beginKeywords:`new throw return else`,end:/;/}],keywords:h,contains:_.concat([{begin:/\(/,end:/\)/,keywords:h,contains:_.concat([`self`]),relevance:0}]),relevance:0},y={className:`function`,begin:`(`+i+`[\\*&\\s]+)+`+u,returnBegin:!0,end:/[{;=]/,excludeEnd:!0,keywords:h,illegal:/[^\w\s\*&:<>.]/,contains:[{begin:`decltype\\(auto\\)`,keywords:h,relevance:0},{begin:u,returnBegin:!0,contains:[l],relevance:0},{begin:/::/,relevance:0},{begin:/:/,endsWithParent:!0,contains:[o,s]},{relevance:0,match:/,/},{className:`params`,begin:/\(/,end:/\)/,keywords:h,relevance:0,contains:[n,e.C_BLOCK_COMMENT_MODE,o,s,a,{begin:/\(/,end:/\)/,keywords:h,relevance:0,contains:[`self`,n,e.C_BLOCK_COMMENT_MODE,o,s,a]}]},a,n,e.C_BLOCK_COMMENT_MODE,c]};return{name:`C++`,aliases:[`cc`,`c++`,`h++`,`hpp`,`hh`,`hxx`,`cxx`],keywords:h,illegal:`</`,classNameAliases:{"function.dispatch":`built_in`},contains:[].concat(v,y,g,_,[c,{begin:`\\b(deque|list|queue|priority_queue|pair|stack|vector|map|set|bitset|multiset|multimap|unordered_map|unordered_set|unordered_multiset|unordered_multimap|array|tuple|optional|variant|function|flat_map|flat_set)\\s*<(?!<)`,end:`>`,keywords:h,contains:[`self`,a]},{begin:e.IDENT_RE+`::`,keywords:h},{match:[/\b(?:enum(?:\s+(?:class|struct))?|class|struct|union)/,/\s+/,/\w+/],className:{1:`keyword`,3:`title.class`}}])}}function f0(e){let t=[`bool`,`byte`,`char`,`decimal`,`delegate`,`double`,`dynamic`,`enum`,`float`,`int`,`long`,`nint`,`nuint`,`object`,`sbyte`,`short`,`string`,`ulong`,`uint`,`ushort`],n=[`public`,`private`,`protected`,`static`,`internal`,`protected`,`abstract`,`async`,`extern`,`override`,`unsafe`,`virtual`,`new`,`sealed`,`partial`],r={keyword:`abstract.as.base.break.case.catch.class.const.continue.do.else.event.explicit.extern.finally.fixed.for.foreach.goto.if.implicit.in.interface.internal.is.lock.namespace.new.operator.out.override.params.private.protected.public.readonly.record.ref.return.scoped.sealed.sizeof.stackalloc.static.struct.switch.this.throw.try.typeof.unchecked.unsafe.using.virtual.void.volatile.while`.split(`.`).concat(`add.alias.and.ascending.args.async.await.by.descending.dynamic.equals.file.from.get.global.group.init.into.join.let.nameof.not.notnull.on.or.orderby.partial.record.remove.required.scoped.select.set.unmanaged.value|0.var.when.where.with.yield`.split(`.`)),built_in:t,literal:[`default`,`false`,`null`,`true`]},i=e.inherit(e.TITLE_MODE,{begin:`[a-zA-Z](\\.?\\w)*`}),a={className:`number`,variants:[{begin:`\\b(0b[01']+)`},{begin:`(-?)\\b([\\d']+(\\.[\\d']*)?|\\.[\\d']+)(u|U|l|L|ul|UL|f|F|b|B)`},{begin:`(-?)(\\b0[xX][a-fA-F0-9'_]+|(\\b[\\d'_]+(\\.[\\d'_]*)?|\\.[\\d'_]+)([eE][-+]?[\\d'_]+)?)`}],relevance:0},o={className:`string`,begin:/"""("*)(?!")(.|\n)*?"""\1/,relevance:1},s={className:`string`,begin:`@"`,end:`"`,contains:[{begin:`""`}]},c=e.inherit(s,{illegal:/\n/}),l={className:`subst`,begin:/\{/,end:/\}/,keywords:r},u=e.inherit(l,{illegal:/\n/}),d={className:`string`,begin:/\$"/,end:`"`,illegal:/\n/,contains:[{begin:/\{\{/},{begin:/\}\}/},e.BACKSLASH_ESCAPE,u]},f={className:`string`,begin:/\$@"/,end:`"`,contains:[{begin:/\{\{/},{begin:/\}\}/},{begin:`""`},l]},p=e.inherit(f,{illegal:/\n/,contains:[{begin:/\{\{/},{begin:/\}\}/},{begin:`""`},u]});l.contains=[f,d,s,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,a,e.C_BLOCK_COMMENT_MODE],u.contains=[p,d,c,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,a,e.inherit(e.C_BLOCK_COMMENT_MODE,{illegal:/\n/})];let m={variants:[o,f,d,s,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]},h={begin:`<`,end:`>`,contains:[{beginKeywords:`in out`},i]},g=e.IDENT_RE+`(<`+e.IDENT_RE+`(\\s*,\\s*`+e.IDENT_RE+`)*>)?(\\[\\])?`,_={begin:`@`+e.IDENT_RE,relevance:0};return{name:`C#`,aliases:[`cs`,`c#`],keywords:r,illegal:/::/,contains:[e.COMMENT(`///`,`$`,{returnBegin:!0,contains:[{className:`doctag`,variants:[{begin:`///`,relevance:0},{begin:`<!--|-->`},{begin:`</?`,end:`>`}]}]}),e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,{className:`meta`,begin:`#`,end:`$`,keywords:{keyword:`if else elif endif define undef warning error line region endregion pragma checksum`}},m,a,{beginKeywords:`class interface`,relevance:0,end:/[{;=]/,illegal:/[^\s:,]/,contains:[{beginKeywords:`where class`},i,h,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{beginKeywords:`namespace`,relevance:0,end:/[{;=]/,illegal:/[^\s:]/,contains:[i,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{beginKeywords:`record`,relevance:0,end:/[{;=]/,illegal:/[^\s:]/,contains:[i,h,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{className:`meta`,begin:`^\\s*\\[(?=[\\w])`,excludeBegin:!0,end:`\\]`,excludeEnd:!0,contains:[{className:`string`,begin:/"/,end:/"/}]},{beginKeywords:`new return throw await else`,relevance:0},{className:`function`,begin:`(`+g+`\\s+)+`+e.IDENT_RE+`\\s*(<[^=]+>\\s*)?\\(`,returnBegin:!0,end:/\s*[{;=]/,excludeEnd:!0,keywords:r,contains:[{beginKeywords:n.join(` `),relevance:0},{begin:e.IDENT_RE+`\\s*(<[^=]+>\\s*)?\\(`,returnBegin:!0,contains:[e.TITLE_MODE,h],relevance:0},{match:/\(\)/},{className:`params`,begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:r,relevance:0,contains:[m,a,e.C_BLOCK_COMMENT_MODE]},e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},_]}}let p0=e=>({IMPORTANT:{scope:`meta`,begin:`!important`},BLOCK_COMMENT:e.C_BLOCK_COMMENT_MODE,HEXCOLOR:{scope:`number`,begin:/#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/},UNICODE_RANGE:{scope:`number`,begin:/\b[Uu]\+[0-9A-Fa-f][0-9A-Fa-f?]{0,4}(-[0-9A-Fa-f][0-9A-Fa-f]{0,4})?/},FUNCTION_DISPATCH:{className:`built_in`,begin:/[\w-]+(?=\()/},ATTRIBUTE_SELECTOR_MODE:{scope:`selector-attr`,begin:/\[/,end:/\]/,illegal:`$`,contains:[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]},CSS_NUMBER_MODE:{scope:`number`,begin:e.NUMBER_RE+`(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?`,relevance:0},CSS_VARIABLE:{className:`attr`,begin:/--[A-Za-z_][A-Za-z0-9_-]*/}}),m0=`a.abbr.address.article.aside.audio.b.blockquote.body.button.canvas.caption.cite.code.dd.del.details.dfn.div.dl.dt.em.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.html.i.iframe.img.input.ins.kbd.label.legend.li.main.mark.menu.nav.object.ol.optgroup.option.p.picture.q.quote.samp.section.select.source.span.strong.summary.sup.table.tbody.td.textarea.tfoot.th.thead.time.tr.ul.var.video`.split(`.`),h0=`defs.g.marker.mask.pattern.svg.switch.symbol.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feFlood.feGaussianBlur.feImage.feMerge.feMorphology.feOffset.feSpecularLighting.feTile.feTurbulence.linearGradient.radialGradient.stop.circle.ellipse.image.line.path.polygon.polyline.rect.text.use.textPath.tspan.foreignObject.clipPath`.split(`.`),g0=[...m0,...h0],_0=`any-hover.any-pointer.aspect-ratio.color.color-gamut.color-index.device-aspect-ratio.device-height.device-width.display-mode.forced-colors.grid.height.hover.inverted-colors.monochrome.orientation.overflow-block.overflow-inline.pointer.prefers-color-scheme.prefers-contrast.prefers-reduced-motion.prefers-reduced-transparency.resolution.scan.scripting.update.width.min-width.max-width.min-height.max-height`.split(`.`).sort().reverse(),v0=`active.any-link.blank.checked.current.default.defined.dir.disabled.drop.empty.enabled.first.first-child.first-of-type.fullscreen.future.focus.focus-visible.focus-within.has.host.host-context.hover.indeterminate.in-range.invalid.is.lang.last-child.last-of-type.left.link.local-link.not.nth-child.nth-col.nth-last-child.nth-last-col.nth-last-of-type.nth-of-type.only-child.only-of-type.optional.out-of-range.past.placeholder-shown.read-only.read-write.required.right.root.scope.target.target-within.user-invalid.valid.visited.where`.split(`.`).sort().reverse(),y0=[`after`,`backdrop`,`before`,`cue`,`cue-region`,`first-letter`,`first-line`,`grammar-error`,`marker`,`part`,`placeholder`,`selection`,`slotted`,`spelling-error`].sort().reverse(),b0=`accent-color.align-content.align-items.align-self.alignment-baseline.all.anchor-name.animation.animation-composition.animation-delay.animation-direction.animation-duration.animation-fill-mode.animation-iteration-count.animation-name.animation-play-state.animation-range.animation-range-end.animation-range-start.animation-timeline.animation-timing-function.appearance.aspect-ratio.backdrop-filter.backface-visibility.background.background-attachment.background-blend-mode.background-clip.background-color.background-image.background-origin.background-position.background-position-x.background-position-y.background-repeat.background-size.baseline-shift.block-size.border.border-block.border-block-color.border-block-end.border-block-end-color.border-block-end-style.border-block-end-width.border-block-start.border-block-start-color.border-block-start-style.border-block-start-width.border-block-style.border-block-width.border-bottom.border-bottom-color.border-bottom-left-radius.border-bottom-right-radius.border-bottom-style.border-bottom-width.border-collapse.border-color.border-end-end-radius.border-end-start-radius.border-image.border-image-outset.border-image-repeat.border-image-slice.border-image-source.border-image-width.border-inline.border-inline-color.border-inline-end.border-inline-end-color.border-inline-end-style.border-inline-end-width.border-inline-start.border-inline-start-color.border-inline-start-style.border-inline-start-width.border-inline-style.border-inline-width.border-left.border-left-color.border-left-style.border-left-width.border-radius.border-right.border-right-color.border-right-style.border-right-width.border-spacing.border-start-end-radius.border-start-start-radius.border-style.border-top.border-top-color.border-top-left-radius.border-top-right-radius.border-top-style.border-top-width.border-width.bottom.box-align.box-decoration-break.box-direction.box-flex.box-flex-group.box-lines.box-ordinal-group.box-orient.box-pack.box-shadow.box-sizing.break-after.break-before.break-inside.caption-side.caret-color.clear.clip.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.color-scheme.column-count.column-fill.column-gap.column-rule.column-rule-color.column-rule-style.column-rule-width.column-span.column-width.columns.contain.contain-intrinsic-block-size.contain-intrinsic-height.contain-intrinsic-inline-size.contain-intrinsic-size.contain-intrinsic-width.container.container-name.container-type.content.content-visibility.counter-increment.counter-reset.counter-set.cue.cue-after.cue-before.cursor.cx.cy.direction.display.dominant-baseline.empty-cells.enable-background.field-sizing.fill.fill-opacity.fill-rule.filter.flex.flex-basis.flex-direction.flex-flow.flex-grow.flex-shrink.flex-wrap.float.flood-color.flood-opacity.flow.font.font-display.font-family.font-feature-settings.font-kerning.font-language-override.font-optical-sizing.font-palette.font-size.font-size-adjust.font-smooth.font-smoothing.font-stretch.font-style.font-synthesis.font-synthesis-position.font-synthesis-small-caps.font-synthesis-style.font-synthesis-weight.font-variant.font-variant-alternates.font-variant-caps.font-variant-east-asian.font-variant-emoji.font-variant-ligatures.font-variant-numeric.font-variant-position.font-variation-settings.font-weight.forced-color-adjust.gap.glyph-orientation-horizontal.glyph-orientation-vertical.grid.grid-area.grid-auto-columns.grid-auto-flow.grid-auto-rows.grid-column.grid-column-end.grid-column-start.grid-gap.grid-row.grid-row-end.grid-row-start.grid-template.grid-template-areas.grid-template-columns.grid-template-rows.hanging-punctuation.height.hyphenate-character.hyphenate-limit-chars.hyphens.icon.image-orientation.image-rendering.image-resolution.ime-mode.initial-letter.initial-letter-align.inline-size.inset.inset-area.inset-block.inset-block-end.inset-block-start.inset-inline.inset-inline-end.inset-inline-start.isolation.justify-content.justify-items.justify-self.kerning.left.letter-spacing.lighting-color.line-break.line-height.line-height-step.list-style.list-style-image.list-style-position.list-style-type.margin.margin-block.margin-block-end.margin-block-start.margin-bottom.margin-inline.margin-inline-end.margin-inline-start.margin-left.margin-right.margin-top.margin-trim.marker.marker-end.marker-mid.marker-start.marks.mask.mask-border.mask-border-mode.mask-border-outset.mask-border-repeat.mask-border-slice.mask-border-source.mask-border-width.mask-clip.mask-composite.mask-image.mask-mode.mask-origin.mask-position.mask-repeat.mask-size.mask-type.masonry-auto-flow.math-depth.math-shift.math-style.max-block-size.max-height.max-inline-size.max-width.min-block-size.min-height.min-inline-size.min-width.mix-blend-mode.nav-down.nav-index.nav-left.nav-right.nav-up.none.normal.object-fit.object-position.offset.offset-anchor.offset-distance.offset-path.offset-position.offset-rotate.opacity.order.orphans.outline.outline-color.outline-offset.outline-style.outline-width.overflow.overflow-anchor.overflow-block.overflow-clip-margin.overflow-inline.overflow-wrap.overflow-x.overflow-y.overlay.overscroll-behavior.overscroll-behavior-block.overscroll-behavior-inline.overscroll-behavior-x.overscroll-behavior-y.padding.padding-block.padding-block-end.padding-block-start.padding-bottom.padding-inline.padding-inline-end.padding-inline-start.padding-left.padding-right.padding-top.page.page-break-after.page-break-before.page-break-inside.paint-order.pause.pause-after.pause-before.perspective.perspective-origin.place-content.place-items.place-self.pointer-events.position.position-anchor.position-visibility.print-color-adjust.quotes.r.resize.rest.rest-after.rest-before.right.rotate.row-gap.ruby-align.ruby-position.scale.scroll-behavior.scroll-margin.scroll-margin-block.scroll-margin-block-end.scroll-margin-block-start.scroll-margin-bottom.scroll-margin-inline.scroll-margin-inline-end.scroll-margin-inline-start.scroll-margin-left.scroll-margin-right.scroll-margin-top.scroll-padding.scroll-padding-block.scroll-padding-block-end.scroll-padding-block-start.scroll-padding-bottom.scroll-padding-inline.scroll-padding-inline-end.scroll-padding-inline-start.scroll-padding-left.scroll-padding-right.scroll-padding-top.scroll-snap-align.scroll-snap-stop.scroll-snap-type.scroll-timeline.scroll-timeline-axis.scroll-timeline-name.scrollbar-color.scrollbar-gutter.scrollbar-width.shape-image-threshold.shape-margin.shape-outside.shape-rendering.speak.speak-as.src.stop-color.stop-opacity.stroke.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke-width.tab-size.table-layout.text-align.text-align-all.text-align-last.text-anchor.text-combine-upright.text-decoration.text-decoration-color.text-decoration-line.text-decoration-skip.text-decoration-skip-ink.text-decoration-style.text-decoration-thickness.text-emphasis.text-emphasis-color.text-emphasis-position.text-emphasis-style.text-indent.text-justify.text-orientation.text-overflow.text-rendering.text-shadow.text-size-adjust.text-transform.text-underline-offset.text-underline-position.text-wrap.text-wrap-mode.text-wrap-style.timeline-scope.top.touch-action.transform.transform-box.transform-origin.transform-style.transition.transition-behavior.transition-delay.transition-duration.transition-property.transition-timing-function.translate.unicode-bidi.unicode-range.user-modify.user-select.vector-effect.vertical-align.view-timeline.view-timeline-axis.view-timeline-inset.view-timeline-name.view-transition-name.visibility.voice-balance.voice-duration.voice-family.voice-pitch.voice-range.voice-rate.voice-stress.voice-volume.white-space.white-space-collapse.widows.width.will-change.word-break.word-spacing.word-wrap.writing-mode.x.y.z-index.zoom`.split(`.`).sort().reverse();function x0(e){let t=e.regex,n=p0(e),r={begin:/-(webkit|moz|ms|o)-(?=[a-z])/},i=/@-?\w[\w]*(-\w+)*/,a=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE];return{name:`CSS`,case_insensitive:!0,illegal:/[=|'\$]/,keywords:{keyframePosition:`from to`},classNameAliases:{keyframePosition:`selector-tag`},contains:[n.BLOCK_COMMENT,r,n.CSS_NUMBER_MODE,{className:`selector-id`,begin:/#[A-Za-z0-9_-]+/,relevance:0},{className:`selector-class`,begin:`\\.[a-zA-Z-][a-zA-Z0-9_-]*`,relevance:0},n.ATTRIBUTE_SELECTOR_MODE,{className:`selector-pseudo`,variants:[{begin:`:(`+v0.join(`|`)+`)`},{begin:`:(:)?(`+y0.join(`|`)+`)`}]},n.CSS_VARIABLE,{className:`attribute`,begin:`\\b(`+b0.join(`|`)+`)\\b`},{begin:/:/,end:/[;}{]/,contains:[n.BLOCK_COMMENT,n.HEXCOLOR,n.IMPORTANT,n.CSS_NUMBER_MODE,n.UNICODE_RANGE,...a,{begin:/(url|data-uri)\(/,end:/\)/,relevance:0,keywords:{built_in:`url data-uri`},contains:[...a,{className:`string`,begin:/[^)]/,endsWithParent:!0,excludeEnd:!0}]},n.FUNCTION_DISPATCH]},{begin:t.lookahead(/@/),end:`[{;]`,relevance:0,illegal:/:/,contains:[{className:`keyword`,begin:i},{begin:/\s/,endsWithParent:!0,excludeEnd:!0,relevance:0,keywords:{$pattern:/[a-z-]+/,keyword:`and or not only`,attribute:_0.join(` `)},contains:[{begin:/[a-z-]+(?=:)/,className:`attribute`},...a,n.CSS_NUMBER_MODE]}]},{className:`selector-tag`,begin:`\\b(`+g0.join(`|`)+`)\\b`}]}}function S0(e){let t=e.regex;return{name:`Diff`,aliases:[`patch`],contains:[{className:`meta`,relevance:10,match:t.either(/^@@ +-\d+,\d+ +\+\d+,\d+ +@@/,/^@@ +-\d+ +\+\d+,\d+ +@@/,/^@@ +-\d+,\d+ +\+\d+ +@@/,/^@@ +-\d+ +\+\d+ +@@/,/^\*\*\* +\d+,\d+ +\*\*\*\*$/,/^--- +\d+,\d+ +----$/)},{className:`comment`,variants:[{begin:t.either(/Index: /,/^index/,/={3,}/,/^-{3}/,/^\*{3} /,/^\+{3}/,/^diff --git/),end:/$/},{match:/^\*{15}$/}]},{className:`addition`,begin:/^\+/,end:/$/},{className:`deletion`,begin:/^-/,end:/$/},{className:`addition`,begin:/^!/,end:/$/}]}}function C0(e){let t={keyword:[`break`,`case`,`chan`,`const`,`continue`,`default`,`defer`,`else`,`fallthrough`,`for`,`func`,`go`,`goto`,`if`,`import`,`interface`,`map`,`package`,`range`,`return`,`select`,`struct`,`switch`,`type`,`var`],type:[`bool`,`byte`,`complex64`,`complex128`,`error`,`float32`,`float64`,`int8`,`int16`,`int32`,`int64`,`string`,`uint8`,`uint16`,`uint32`,`uint64`,`int`,`uint`,`uintptr`,`rune`],literal:[`true`,`false`,`iota`,`nil`],built_in:[`append`,`cap`,`close`,`complex`,`copy`,`imag`,`len`,`make`,`new`,`panic`,`print`,`println`,`real`,`recover`,`delete`]};return{name:`Go`,aliases:[`golang`],keywords:t,illegal:`</`,contains:[e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,{className:`string`,variants:[e.QUOTE_STRING_MODE,e.APOS_STRING_MODE,{begin:"`",end:"`"}]},{className:`number`,variants:[{match:/-?\b0[xX]\.[a-fA-F0-9](_?[a-fA-F0-9])*[pP][+-]?\d(_?\d)*i?/,relevance:0},{match:/-?\b0[xX](_?[a-fA-F0-9])+((\.([a-fA-F0-9](_?[a-fA-F0-9])*)?)?[pP][+-]?\d(_?\d)*)?i?/,relevance:0},{match:/-?\b0[oO](_?[0-7])*i?/,relevance:0},{match:/-?\.\d(_?\d)*([eE][+-]?\d(_?\d)*)?i?/,relevance:0},{match:/-?\b\d(_?\d)*(\.(\d(_?\d)*)?)?([eE][+-]?\d(_?\d)*)?i?/,relevance:0}]},{begin:/:=/},{className:`function`,beginKeywords:`func`,end:`\\s*(\\{|$)`,excludeEnd:!0,contains:[e.TITLE_MODE,{className:`params`,begin:/\(/,end:/\)/,endsParent:!0,keywords:t,illegal:/["']/}]}]}}function w0(e){let t=e.regex;return{name:`GraphQL`,aliases:[`gql`],case_insensitive:!0,disableAutodetect:!1,keywords:{keyword:[`query`,`mutation`,`subscription`,`type`,`input`,`schema`,`directive`,`interface`,`union`,`scalar`,`fragment`,`enum`,`on`],literal:[`true`,`false`,`null`]},contains:[e.HASH_COMMENT_MODE,e.QUOTE_STRING_MODE,e.NUMBER_MODE,{scope:`punctuation`,match:/[.]{3}/,relevance:0},{scope:`punctuation`,begin:/[\!\(\)\:\=\[\]\{\|\}]{1}/,relevance:0},{scope:`variable`,begin:/\$/,end:/\W/,excludeEnd:!0,relevance:0},{scope:`meta`,match:/@\w+/,excludeEnd:!0},{scope:`symbol`,begin:t.concat(/[_A-Za-z][_0-9A-Za-z]*/,t.lookahead(/\s*:/)),relevance:0}],illegal:[/[;<']/,/BEGIN/]}}function T0(e){let t=e.regex,n={className:`number`,relevance:0,variants:[{begin:/([+-]+)?[\d]+_[\d_]+/},{begin:e.NUMBER_RE}]},r=e.COMMENT();r.variants=[{begin:/;/,end:/$/},{begin:/#/,end:/$/}];let i={className:`variable`,variants:[{begin:/\$[\w\d"][\w\d_]*/},{begin:/\$\{(.*?)\}/}]},a={className:`literal`,begin:/\bon|off|true|false|yes|no\b/},o={className:`string`,contains:[e.BACKSLASH_ESCAPE],variants:[{begin:`'''`,end:`'''`,relevance:10},{begin:`"""`,end:`"""`,relevance:10},{begin:`"`,end:`"`},{begin:`'`,end:`'`}]},s={begin:/\[/,end:/\]/,contains:[r,a,i,o,n,`self`],relevance:0},c=t.either(/[A-Za-z0-9_-]+/,/"(\\"|[^"])*"/,/'[^']*'/);return{name:`TOML, also INI`,aliases:[`toml`],case_insensitive:!0,illegal:/\S/,contains:[r,{className:`section`,begin:/\[+/,end:/\]+/},{begin:t.concat(c,`(\\s*\\.\\s*`,c,`)*`,t.lookahead(/\s*=\s*[^#\s]/)),className:`attr`,starts:{end:/$/,contains:[r,s,a,i,o,n]}}]}}var E0=`[0-9](_*[0-9])*`,D0=`\\.(${E0})`,O0=`[0-9a-fA-F](_*[0-9a-fA-F])*`,k0={className:`number`,variants:[{begin:`(\\b(${E0})((${D0})|\\.)?|(${D0}))[eE][+-]?(${E0})[fFdD]?\\b`},{begin:`\\b(${E0})((${D0})[fFdD]?\\b|\\.([fFdD]\\b)?)`},{begin:`(${D0})[fFdD]?\\b`},{begin:`\\b(${E0})[fFdD]\\b`},{begin:`\\b0[xX]((${O0})\\.?|(${O0})?\\.(${O0}))[pP][+-]?(${E0})[fFdD]?\\b`},{begin:`\\b(0|[1-9](_*[0-9])*)[lL]?\\b`},{begin:`\\b0[xX](${O0})[lL]?\\b`},{begin:`\\b0(_*[0-7])*[lL]?\\b`},{begin:`\\b0[bB][01](_*[01])*[lL]?\\b`}],relevance:0};function A0(e,t,n){return n===-1?``:e.replace(t,r=>A0(e,t,n-1))}function j0(e){let t=e.regex,n=`[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*`,r=n+A0(`(?:<`+n+`~~~(?:\\s*,\\s*`+n+`~~~)*>)?`,/~~~/g,2),i={keyword:`synchronized.abstract.private.var.static.if.const .for.while.strictfp.finally.protected.import.native.final.void.enum.else.break.transient.catch.instanceof.volatile.case.assert.package.default.public.try.switch.continue.throws.protected.public.private.module.requires.exports.do.sealed.yield.permits.goto.when`.split(`.`),literal:[`false`,`true`,`null`],type:[`char`,`boolean`,`long`,`float`,`int`,`byte`,`short`,`double`],built_in:[`super`,`this`]},a={className:`meta`,begin:`@`+n,contains:[{begin:/\(/,end:/\)/,contains:[`self`]}]},o={className:`params`,begin:/\(/,end:/\)/,keywords:i,relevance:0,contains:[e.C_BLOCK_COMMENT_MODE],endsParent:!0};return{name:`Java`,aliases:[`jsp`],keywords:i,illegal:/<\/|#/,contains:[e.COMMENT(`/\\*\\*`,`\\*/`,{relevance:0,contains:[{begin:/\w+@/,relevance:0},{className:`doctag`,begin:`@[A-Za-z]+`}]}),{begin:/import java\.[a-z]+\./,keywords:`import`,relevance:2},e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,{begin:/"""/,end:/"""/,className:`string`,contains:[e.BACKSLASH_ESCAPE]},e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,{match:[/\b(?:class|interface|enum|extends|implements|new)/,/\s+/,n],className:{1:`keyword`,3:`title.class`}},{match:/non-sealed/,scope:`keyword`},{begin:[t.concat(/(?!else)/,n),/\s+/,n,/\s+/,/=(?!=)/],className:{1:`type`,3:`variable`,5:`operator`}},{begin:[/record/,/\s+/,n],className:{1:`keyword`,3:`title.class`},contains:[o,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{beginKeywords:`new throw return else`,relevance:0},{begin:[`(?:`+r+`\\s+)`,e.UNDERSCORE_IDENT_RE,/\s*(?=\()/],className:{2:`title.function`},keywords:i,contains:[{className:`params`,begin:/\(/,end:/\)/,keywords:i,relevance:0,contains:[a,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,k0,e.C_BLOCK_COMMENT_MODE]},e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},k0,a]}}let M0=`[A-Za-z$_][0-9A-Za-z$_]*`,N0=`as.in.of.if.for.while.finally.var.new.function.do.return.void.else.break.catch.instanceof.with.throw.case.default.try.switch.continue.typeof.delete.let.yield.const.class.debugger.async.await.static.import.from.export.extends.using`.split(`.`),P0=[`true`,`false`,`null`,`undefined`,`NaN`,`Infinity`],F0=`Object.Function.Boolean.Symbol.Math.Date.Number.BigInt.String.RegExp.Array.Float32Array.Float64Array.Int8Array.Uint8Array.Uint8ClampedArray.Int16Array.Int32Array.Uint16Array.Uint32Array.BigInt64Array.BigUint64Array.Set.Map.WeakSet.WeakMap.ArrayBuffer.SharedArrayBuffer.Atomics.DataView.JSON.Promise.Generator.GeneratorFunction.AsyncFunction.Reflect.Proxy.Intl.WebAssembly`.split(`.`),I0=[`Error`,`EvalError`,`InternalError`,`RangeError`,`ReferenceError`,`SyntaxError`,`TypeError`,`URIError`],L0=[`setInterval`,`setTimeout`,`clearInterval`,`clearTimeout`,`require`,`exports`,`eval`,`isFinite`,`isNaN`,`parseFloat`,`parseInt`,`decodeURI`,`decodeURIComponent`,`encodeURI`,`encodeURIComponent`,`escape`,`unescape`],R0=[`arguments`,`this`,`super`,`console`,`window`,`document`,`localStorage`,`sessionStorage`,`module`,`global`],z0=[].concat(L0,F0,I0);function B0(e){let t=e.regex,n=(e,{after:t})=>{let n=`</`+e[0].slice(1);return e.input.indexOf(n,t)!==-1},r=M0,i={begin:`<>`,end:`</>`},a=/<[A-Za-z0-9\\._:-]+\s*\/>/,o={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(e,t)=>{let r=e[0].length+e.index,i=e.input[r];if(i===`<`||i===`,`){t.ignoreMatch();return}i===`>`&&(n(e,{after:r})||t.ignoreMatch());let a,o=e.input.substring(r);((a=o.match(/^\s*=/))||(a=o.match(/^\s+extends\s+/))&&a.index===0)&&t.ignoreMatch()}},s={$pattern:M0,keyword:N0,literal:P0,built_in:z0,"variable.language":R0},c=`[0-9](_?[0-9])*`,l=`\\.(${c})`,u=`0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*`,d={className:`number`,variants:[{begin:`(\\b(${u})((${l})|\\.)?|(${l}))[eE][+-]?(${c})\\b`},{begin:`\\b(${u})\\b((${l})\\b|\\.)?|(${l})\\b`},{begin:`\\b(0|[1-9](_?[0-9])*)n\\b`},{begin:`\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b`},{begin:`\\b0[bB][0-1](_?[0-1])*n?\\b`},{begin:`\\b0[oO][0-7](_?[0-7])*n?\\b`},{begin:`\\b0[0-7]+n?\\b`}],relevance:0},f={className:`subst`,begin:`\\$\\{`,end:`\\}`,keywords:s,contains:[]},p={begin:".?html`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`xml`}},m={begin:".?css`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`css`}},h={begin:".?gql`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`graphql`}},g={className:`string`,begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE,f]},_={className:`comment`,variants:[e.COMMENT(/\/\*\*(?!\/)/,`\\*/`,{relevance:0,contains:[{begin:`(?=@[A-Za-z]+)`,relevance:0,contains:[{className:`doctag`,begin:`@[A-Za-z]+`},{className:`type`,begin:`\\{`,end:`\\}`,excludeEnd:!0,excludeBegin:!0,relevance:0},{className:`variable`,begin:r+`(?=\\s*(-)|$)`,endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE]},v=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,{match:/\$\d+/},d];f.contains=v.concat({begin:/\{/,end:/\}/,keywords:s,contains:[`self`].concat(v)});let y=[].concat(_,f.contains),b=y.concat([{begin:/(\s*)\(/,end:/\)/,keywords:s,contains:[`self`].concat(y)}]),x={className:`params`,begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b},S={variants:[{match:[/class/,/\s+/,r,/\s+/,/extends/,/\s+/,t.concat(r,`(`,t.concat(/\./,r),`)*`)],scope:{1:`keyword`,3:`title.class`,5:`keyword`,7:`title.class.inherited`}},{match:[/class/,/\s+/,r],scope:{1:`keyword`,3:`title.class`}}]},C={relevance:0,match:t.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:`title.class`,keywords:{_:[...F0,...I0]}},w={label:`use_strict`,className:`meta`,relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},T={variants:[{match:[/function/,/\s+/,r,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:`keyword`,3:`title.function`},label:`func.def`,contains:[x],illegal:/%/},E={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:`variable.constant`};function D(e){return t.concat(`(?!`,e.join(`|`),`)`)}let O={match:t.concat(/\b/,D([...L0,`super`,`import`,`await`].map(e=>`${e}\\s*\\(`)),r,t.lookahead(/\s*\(/)),className:`title.function`,relevance:0},k={begin:t.concat(/\./,t.lookahead(t.concat(r,/(?![0-9A-Za-z$_(])/))),end:r,excludeBegin:!0,keywords:`prototype`,className:`property`,relevance:0},A={match:[/get|set/,/\s+/,r,/(?=\()/],className:{1:`keyword`,3:`title.function`},contains:[{begin:/\(\)/},x]},j=`(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|`+e.UNDERSCORE_IDENT_RE+`)\\s*=>`,M={match:[/const|var|let/,/\s+/,r,/\s*/,/=\s*/,/(async\s*)?/,t.lookahead(j)],keywords:`async`,className:{1:`keyword`,3:`title.function`},contains:[x]};return{name:`JavaScript`,aliases:[`js`,`jsx`,`mjs`,`cjs`],keywords:s,exports:{PARAMS_CONTAINS:b,CLASS_REFERENCE:C},illegal:/#(?![$_A-Za-z])/,contains:[e.SHEBANG({label:`shebang`,binary:`node`,relevance:5}),w,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,_,{match:/\$\d+/},d,C,{scope:`attr`,match:r+t.lookahead(`:`),relevance:0},M,{begin:`(`+e.RE_STARTERS_RE+`|\\b(case|return|throw)\\b)\\s*`,keywords:`return throw case`,relevance:0,contains:[_,e.REGEXP_MODE,{className:`function`,begin:j,returnBegin:!0,end:`\\s*=>`,contains:[{className:`params`,variants:[{begin:e.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:i.begin,end:i.end},{match:a},{begin:o.begin,"on:begin":o.isTrulyOpeningTag,end:o.end}],subLanguage:`xml`,contains:[{begin:o.begin,end:o.end,skip:!0,contains:[`self`]}]}]},T,{beginKeywords:`while if switch catch for`},{begin:`\\b(?!function)`+e.UNDERSCORE_IDENT_RE+`\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{`,returnBegin:!0,label:`func.def`,contains:[x,e.inherit(e.TITLE_MODE,{begin:r,className:`title.function`})]},{match:/\.\.\./,relevance:0},k,{match:`\\$`+r,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:`title.function`},contains:[x]},O,E,S,A,{match:/\$[(.]/}]}}let V0={scope:`number`,match:`([-+]?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)|NaN|[-+]?Infinity`,relevance:0};function H0(e){let t={className:`attr`,begin:/(("(\\.|[^\\"\r\n])*")|('(\\.|[^\\'\r\n])*'))(?=\s*:)/,relevance:1.01},n={match:/[{}[\],:]/,className:`punctuation`,relevance:0},r=[`true`,`false`,`null`],i={scope:`literal`,beginKeywords:r.join(` `)};return{name:`JSON`,aliases:[`jsonc`,`json5`],keywords:{literal:r},contains:[t,n,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,i,V0,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE],illegal:`\\S`}}var U0=`[0-9](_*[0-9])*`,W0=`\\.(${U0})`,G0=`[0-9a-fA-F](_*[0-9a-fA-F])*`,K0={className:`number`,variants:[{begin:`(\\b(${U0})((${W0})|\\.)?|(${W0}))[eE][+-]?(${U0})[fFdD]?\\b`},{begin:`\\b(${U0})((${W0})[fFdD]?\\b|\\.([fFdD]\\b)?)`},{begin:`(${W0})[fFdD]?\\b`},{begin:`\\b(${U0})[fFdD]\\b`},{begin:`\\b0[xX]((${G0})\\.?|(${G0})?\\.(${G0}))[pP][+-]?(${U0})[fFdD]?\\b`},{begin:`\\b(0|[1-9](_*[0-9])*)[lL]?\\b`},{begin:`\\b0[xX](${G0})[lL]?\\b`},{begin:`\\b0(_*[0-7])*[lL]?\\b`},{begin:`\\b0[bB][01](_*[01])*[lL]?\\b`}],relevance:0};function q0(e){let t={keyword:`abstract as val var vararg get set class object open private protected public noinline crossinline dynamic final enum if else do while for when throw try catch finally import package is in fun override companion reified inline lateinit init interface annotation data sealed internal infix operator out by constructor super tailrec where const inner suspend typealias external expect actual`,built_in:`Byte Short Char Int Long Boolean Float Double Void Unit Nothing`,literal:`true false null`},n={className:`keyword`,begin:/\b(break|continue|return|this)\b/,starts:{contains:[{className:`symbol`,begin:/@\w+/}]}},r={className:`symbol`,begin:e.UNDERSCORE_IDENT_RE+`@`},i={className:`subst`,begin:/\$\{/,end:/\}/,contains:[e.C_NUMBER_MODE]},a={className:`variable`,begin:`\\$`+e.UNDERSCORE_IDENT_RE},o={className:`string`,variants:[{begin:`"""`,end:`"""(?=[^"])`,contains:[a,i]},{begin:`'`,end:`'`,illegal:/\n/,contains:[e.BACKSLASH_ESCAPE]},{begin:`"`,end:`"`,illegal:/\n/,contains:[e.BACKSLASH_ESCAPE,a,i]}]};i.contains.push(o);let s={className:`meta`,begin:`@(?:file|property|field|get|set|receiver|param|setparam|delegate)\\s*:(?:\\s*`+e.UNDERSCORE_IDENT_RE+`)?`},c={className:`meta`,begin:`@`+e.UNDERSCORE_IDENT_RE,contains:[{begin:/\(/,end:/\)/,contains:[e.inherit(o,{className:`string`}),`self`]}]},l=K0,u=e.COMMENT(`/\\*`,`\\*/`,{contains:[e.C_BLOCK_COMMENT_MODE]}),d={variants:[{className:`type`,begin:e.UNDERSCORE_IDENT_RE},{begin:/\(/,end:/\)/,contains:[]}]},f=d;return f.variants[1].contains=[d],d.variants[1].contains=[f],{name:`Kotlin`,aliases:[`kt`,`kts`],keywords:t,contains:[e.COMMENT(`/\\*\\*`,`\\*/`,{relevance:0,contains:[{className:`doctag`,begin:`@[A-Za-z]+`}]}),e.C_LINE_COMMENT_MODE,u,n,r,s,c,{className:`function`,beginKeywords:`fun`,end:`[(]|$`,returnBegin:!0,excludeEnd:!0,keywords:t,relevance:5,contains:[{begin:e.UNDERSCORE_IDENT_RE+`\\s*\\(`,returnBegin:!0,relevance:0,contains:[e.UNDERSCORE_TITLE_MODE]},{className:`type`,begin:/</,end:/>/,keywords:`reified`,relevance:0},{className:`params`,begin:/\(/,end:/\)/,endsParent:!0,keywords:t,relevance:0,contains:[{begin:/:/,end:/[=,\/]/,endsWithParent:!0,contains:[d,e.C_LINE_COMMENT_MODE,u],relevance:0},e.C_LINE_COMMENT_MODE,u,s,c,o,e.C_NUMBER_MODE]},u]},{begin:[/class|interface|trait/,/\s+/,e.UNDERSCORE_IDENT_RE],beginScope:{3:`title.class`},keywords:`class interface trait`,end:/[:\{(]|$/,excludeEnd:!0,illegal:`extends implements`,contains:[{beginKeywords:`public protected internal private constructor`},e.UNDERSCORE_TITLE_MODE,{className:`type`,begin:/</,end:/>/,excludeBegin:!0,excludeEnd:!0,relevance:0},{className:`type`,begin:/[,:]\s*/,end:/[<\(,){\s]|$/,excludeBegin:!0,returnEnd:!0},s,c]},o,{className:`meta`,begin:`^#!/usr/bin/env`,end:`$`,illegal:`
`},l]}}let J0=e=>({IMPORTANT:{scope:`meta`,begin:`!important`},BLOCK_COMMENT:e.C_BLOCK_COMMENT_MODE,HEXCOLOR:{scope:`number`,begin:/#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/},UNICODE_RANGE:{scope:`number`,begin:/\b[Uu]\+[0-9A-Fa-f][0-9A-Fa-f?]{0,4}(-[0-9A-Fa-f][0-9A-Fa-f]{0,4})?/},FUNCTION_DISPATCH:{className:`built_in`,begin:/[\w-]+(?=\()/},ATTRIBUTE_SELECTOR_MODE:{scope:`selector-attr`,begin:/\[/,end:/\]/,illegal:`$`,contains:[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]},CSS_NUMBER_MODE:{scope:`number`,begin:e.NUMBER_RE+`(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?`,relevance:0},CSS_VARIABLE:{className:`attr`,begin:/--[A-Za-z_][A-Za-z0-9_-]*/}}),Y0=`a.abbr.address.article.aside.audio.b.blockquote.body.button.canvas.caption.cite.code.dd.del.details.dfn.div.dl.dt.em.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.html.i.iframe.img.input.ins.kbd.label.legend.li.main.mark.menu.nav.object.ol.optgroup.option.p.picture.q.quote.samp.section.select.source.span.strong.summary.sup.table.tbody.td.textarea.tfoot.th.thead.time.tr.ul.var.video`.split(`.`),X0=`defs.g.marker.mask.pattern.svg.switch.symbol.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feFlood.feGaussianBlur.feImage.feMerge.feMorphology.feOffset.feSpecularLighting.feTile.feTurbulence.linearGradient.radialGradient.stop.circle.ellipse.image.line.path.polygon.polyline.rect.text.use.textPath.tspan.foreignObject.clipPath`.split(`.`),Z0=[...Y0,...X0],Q0=`any-hover.any-pointer.aspect-ratio.color.color-gamut.color-index.device-aspect-ratio.device-height.device-width.display-mode.forced-colors.grid.height.hover.inverted-colors.monochrome.orientation.overflow-block.overflow-inline.pointer.prefers-color-scheme.prefers-contrast.prefers-reduced-motion.prefers-reduced-transparency.resolution.scan.scripting.update.width.min-width.max-width.min-height.max-height`.split(`.`).sort().reverse(),$0=`active.any-link.blank.checked.current.default.defined.dir.disabled.drop.empty.enabled.first.first-child.first-of-type.fullscreen.future.focus.focus-visible.focus-within.has.host.host-context.hover.indeterminate.in-range.invalid.is.lang.last-child.last-of-type.left.link.local-link.not.nth-child.nth-col.nth-last-child.nth-last-col.nth-last-of-type.nth-of-type.only-child.only-of-type.optional.out-of-range.past.placeholder-shown.read-only.read-write.required.right.root.scope.target.target-within.user-invalid.valid.visited.where`.split(`.`).sort().reverse(),ev=[`after`,`backdrop`,`before`,`cue`,`cue-region`,`first-letter`,`first-line`,`grammar-error`,`marker`,`part`,`placeholder`,`selection`,`slotted`,`spelling-error`].sort().reverse(),tv=`accent-color.align-content.align-items.align-self.alignment-baseline.all.anchor-name.animation.animation-composition.animation-delay.animation-direction.animation-duration.animation-fill-mode.animation-iteration-count.animation-name.animation-play-state.animation-range.animation-range-end.animation-range-start.animation-timeline.animation-timing-function.appearance.aspect-ratio.backdrop-filter.backface-visibility.background.background-attachment.background-blend-mode.background-clip.background-color.background-image.background-origin.background-position.background-position-x.background-position-y.background-repeat.background-size.baseline-shift.block-size.border.border-block.border-block-color.border-block-end.border-block-end-color.border-block-end-style.border-block-end-width.border-block-start.border-block-start-color.border-block-start-style.border-block-start-width.border-block-style.border-block-width.border-bottom.border-bottom-color.border-bottom-left-radius.border-bottom-right-radius.border-bottom-style.border-bottom-width.border-collapse.border-color.border-end-end-radius.border-end-start-radius.border-image.border-image-outset.border-image-repeat.border-image-slice.border-image-source.border-image-width.border-inline.border-inline-color.border-inline-end.border-inline-end-color.border-inline-end-style.border-inline-end-width.border-inline-start.border-inline-start-color.border-inline-start-style.border-inline-start-width.border-inline-style.border-inline-width.border-left.border-left-color.border-left-style.border-left-width.border-radius.border-right.border-right-color.border-right-style.border-right-width.border-spacing.border-start-end-radius.border-start-start-radius.border-style.border-top.border-top-color.border-top-left-radius.border-top-right-radius.border-top-style.border-top-width.border-width.bottom.box-align.box-decoration-break.box-direction.box-flex.box-flex-group.box-lines.box-ordinal-group.box-orient.box-pack.box-shadow.box-sizing.break-after.break-before.break-inside.caption-side.caret-color.clear.clip.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.color-scheme.column-count.column-fill.column-gap.column-rule.column-rule-color.column-rule-style.column-rule-width.column-span.column-width.columns.contain.contain-intrinsic-block-size.contain-intrinsic-height.contain-intrinsic-inline-size.contain-intrinsic-size.contain-intrinsic-width.container.container-name.container-type.content.content-visibility.counter-increment.counter-reset.counter-set.cue.cue-after.cue-before.cursor.cx.cy.direction.display.dominant-baseline.empty-cells.enable-background.field-sizing.fill.fill-opacity.fill-rule.filter.flex.flex-basis.flex-direction.flex-flow.flex-grow.flex-shrink.flex-wrap.float.flood-color.flood-opacity.flow.font.font-display.font-family.font-feature-settings.font-kerning.font-language-override.font-optical-sizing.font-palette.font-size.font-size-adjust.font-smooth.font-smoothing.font-stretch.font-style.font-synthesis.font-synthesis-position.font-synthesis-small-caps.font-synthesis-style.font-synthesis-weight.font-variant.font-variant-alternates.font-variant-caps.font-variant-east-asian.font-variant-emoji.font-variant-ligatures.font-variant-numeric.font-variant-position.font-variation-settings.font-weight.forced-color-adjust.gap.glyph-orientation-horizontal.glyph-orientation-vertical.grid.grid-area.grid-auto-columns.grid-auto-flow.grid-auto-rows.grid-column.grid-column-end.grid-column-start.grid-gap.grid-row.grid-row-end.grid-row-start.grid-template.grid-template-areas.grid-template-columns.grid-template-rows.hanging-punctuation.height.hyphenate-character.hyphenate-limit-chars.hyphens.icon.image-orientation.image-rendering.image-resolution.ime-mode.initial-letter.initial-letter-align.inline-size.inset.inset-area.inset-block.inset-block-end.inset-block-start.inset-inline.inset-inline-end.inset-inline-start.isolation.justify-content.justify-items.justify-self.kerning.left.letter-spacing.lighting-color.line-break.line-height.line-height-step.list-style.list-style-image.list-style-position.list-style-type.margin.margin-block.margin-block-end.margin-block-start.margin-bottom.margin-inline.margin-inline-end.margin-inline-start.margin-left.margin-right.margin-top.margin-trim.marker.marker-end.marker-mid.marker-start.marks.mask.mask-border.mask-border-mode.mask-border-outset.mask-border-repeat.mask-border-slice.mask-border-source.mask-border-width.mask-clip.mask-composite.mask-image.mask-mode.mask-origin.mask-position.mask-repeat.mask-size.mask-type.masonry-auto-flow.math-depth.math-shift.math-style.max-block-size.max-height.max-inline-size.max-width.min-block-size.min-height.min-inline-size.min-width.mix-blend-mode.nav-down.nav-index.nav-left.nav-right.nav-up.none.normal.object-fit.object-position.offset.offset-anchor.offset-distance.offset-path.offset-position.offset-rotate.opacity.order.orphans.outline.outline-color.outline-offset.outline-style.outline-width.overflow.overflow-anchor.overflow-block.overflow-clip-margin.overflow-inline.overflow-wrap.overflow-x.overflow-y.overlay.overscroll-behavior.overscroll-behavior-block.overscroll-behavior-inline.overscroll-behavior-x.overscroll-behavior-y.padding.padding-block.padding-block-end.padding-block-start.padding-bottom.padding-inline.padding-inline-end.padding-inline-start.padding-left.padding-right.padding-top.page.page-break-after.page-break-before.page-break-inside.paint-order.pause.pause-after.pause-before.perspective.perspective-origin.place-content.place-items.place-self.pointer-events.position.position-anchor.position-visibility.print-color-adjust.quotes.r.resize.rest.rest-after.rest-before.right.rotate.row-gap.ruby-align.ruby-position.scale.scroll-behavior.scroll-margin.scroll-margin-block.scroll-margin-block-end.scroll-margin-block-start.scroll-margin-bottom.scroll-margin-inline.scroll-margin-inline-end.scroll-margin-inline-start.scroll-margin-left.scroll-margin-right.scroll-margin-top.scroll-padding.scroll-padding-block.scroll-padding-block-end.scroll-padding-block-start.scroll-padding-bottom.scroll-padding-inline.scroll-padding-inline-end.scroll-padding-inline-start.scroll-padding-left.scroll-padding-right.scroll-padding-top.scroll-snap-align.scroll-snap-stop.scroll-snap-type.scroll-timeline.scroll-timeline-axis.scroll-timeline-name.scrollbar-color.scrollbar-gutter.scrollbar-width.shape-image-threshold.shape-margin.shape-outside.shape-rendering.speak.speak-as.src.stop-color.stop-opacity.stroke.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke-width.tab-size.table-layout.text-align.text-align-all.text-align-last.text-anchor.text-combine-upright.text-decoration.text-decoration-color.text-decoration-line.text-decoration-skip.text-decoration-skip-ink.text-decoration-style.text-decoration-thickness.text-emphasis.text-emphasis-color.text-emphasis-position.text-emphasis-style.text-indent.text-justify.text-orientation.text-overflow.text-rendering.text-shadow.text-size-adjust.text-transform.text-underline-offset.text-underline-position.text-wrap.text-wrap-mode.text-wrap-style.timeline-scope.top.touch-action.transform.transform-box.transform-origin.transform-style.transition.transition-behavior.transition-delay.transition-duration.transition-property.transition-timing-function.translate.unicode-bidi.unicode-range.user-modify.user-select.vector-effect.vertical-align.view-timeline.view-timeline-axis.view-timeline-inset.view-timeline-name.view-transition-name.visibility.voice-balance.voice-duration.voice-family.voice-pitch.voice-range.voice-rate.voice-stress.voice-volume.white-space.white-space-collapse.widows.width.will-change.word-break.word-spacing.word-wrap.writing-mode.x.y.z-index.zoom`.split(`.`).sort().reverse(),nv=$0.concat(ev).sort().reverse();function rv(e){let t=J0(e),n=nv,r=`([\\w-]+|@\\{[\\w-]+\\})`,i=[],a=[],o=function(e){return{className:`string`,begin:`~?`+e+`.*?`+e}},s=function(e,t,n){return{className:e,begin:t,relevance:n}},c={$pattern:/[a-z-]+/,keyword:`and or not only`,attribute:Q0.join(` `)},l={begin:`\\(`,end:`\\)`,contains:a,keywords:c,relevance:0};a.push(e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,o(`'`),o(`"`),t.CSS_NUMBER_MODE,{begin:`(url|data-uri)\\(`,starts:{className:`string`,end:`[\\)\\n]`,excludeEnd:!0}},t.UNICODE_RANGE,t.HEXCOLOR,l,s(`variable`,`@@?[\\w-]+`,10),s(`variable`,`@\\{[\\w-]+\\}`),s(`built_in`,"~?`[^`]*?`"),{className:`attribute`,begin:`[\\w-]+\\s*:`,end:`:`,returnBegin:!0,excludeEnd:!0},t.IMPORTANT,{beginKeywords:`and not`},t.FUNCTION_DISPATCH);let u=a.concat({begin:/\{/,end:/\}/,contains:i}),d={beginKeywords:`when`,endsWithParent:!0,contains:[{beginKeywords:`and not`}].concat(a)},f={begin:r+`\\s*:`,returnBegin:!0,end:/[;}]/,relevance:0,contains:[{begin:/-(webkit|moz|ms|o)-/},t.CSS_VARIABLE,{className:`attribute`,begin:`\\b(`+tv.join(`|`)+`)\\b`,end:/(?=:)/,starts:{endsWithParent:!0,illegal:`[<=$]`,relevance:0,contains:a}}]},p={className:`keyword`,begin:`@(import|media|charset|font-face|(-[a-z]+-)?keyframes|supports|document|namespace|page|viewport|host)\\b`,starts:{end:`[;{}]`,keywords:c,returnEnd:!0,contains:a,relevance:0}},m={className:`variable`,variants:[{begin:`@[\\w-]+\\s*:`,relevance:15},{begin:`@[\\w-]+`}],starts:{end:`[;}]`,returnEnd:!0,contains:u}},h={variants:[{begin:`[\\.#:&\\[>]`,end:`[;{}]`},{begin:r,end:/\{/}],returnBegin:!0,returnEnd:!0,illegal:`[<='$"]`,relevance:0,contains:[e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,d,s(`keyword`,`all\\b`),s(`variable`,`@\\{[\\w-]+\\}`),{begin:`\\b(`+Z0.join(`|`)+`)\\b`,className:`selector-tag`},t.CSS_NUMBER_MODE,s(`selector-tag`,r,0),s(`selector-id`,`#`+r),s(`selector-class`,`\\.`+r,0),s(`selector-tag`,`&`,0),t.ATTRIBUTE_SELECTOR_MODE,{className:`selector-pseudo`,begin:`:(`+$0.join(`|`)+`)`},{className:`selector-pseudo`,begin:`:(:)?(`+ev.join(`|`)+`)`},{begin:/\(/,end:/\)/,relevance:0,contains:u},{begin:`!important`},t.FUNCTION_DISPATCH]},g={begin:`[\\w-]+:(:)?(${n.join(`|`)})`,returnBegin:!0,contains:[h]};return i.push(e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,p,m,g,f,h,d,t.FUNCTION_DISPATCH),{name:`Less`,case_insensitive:!0,illegal:`[=>'/<($"]`,contains:i}}function iv(e){let t=`\\[=*\\[`,n=`\\]=*\\]`,r={begin:t,end:n,contains:[`self`]},i=[e.COMMENT(`--(?!\\[=*\\[)`,`$`),e.COMMENT(`--\\[=*\\[`,n,{contains:[r],relevance:10})];return{name:`Lua`,aliases:[`pluto`],keywords:{$pattern:e.UNDERSCORE_IDENT_RE,literal:`true false nil`,keyword:`and break do else elseif end for goto if in local not or repeat return then until while`,built_in:`_G _ENV _VERSION __index __newindex __mode __call __metatable __tostring __len __gc __add __sub __mul __div __mod __pow __concat __unm __eq __lt __le assert collectgarbage dofile error getfenv getmetatable ipairs load loadfile loadstring module next pairs pcall print rawequal rawget rawset require select setfenv setmetatable tonumber tostring type unpack xpcall arg self coroutine resume yield status wrap create running debug getupvalue debug sethook getmetatable gethook setmetatable setlocal traceback setfenv getinfo setupvalue getlocal getregistry getfenv io lines write close flush open output type read stderr stdin input stdout popen tmpfile math log max acos huge ldexp pi cos tanh pow deg tan cosh sinh random randomseed frexp ceil floor rad abs sqrt modf asin min mod fmod log10 atan2 exp sin atan os exit setlocale date getenv difftime remove time clock tmpname rename execute package preload loadlib loaded loaders cpath config path seeall string sub upper len gfind rep find match char dump gmatch reverse byte format gsub lower table setn insert getn foreachi maxn foreach concat sort remove`},contains:i.concat([{className:`function`,beginKeywords:`function`,end:`\\)`,contains:[e.inherit(e.TITLE_MODE,{begin:`([_a-zA-Z]\\w*\\.)*([_a-zA-Z]\\w*:)?[_a-zA-Z]\\w*`}),{className:`params`,begin:`\\(`,endsWithParent:!0,contains:i}].concat(i)},e.C_NUMBER_MODE,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,{className:`string`,begin:t,end:n,contains:[r],relevance:5}])}}function av(e){let t={className:`variable`,variants:[{begin:`\\$\\(`+e.UNDERSCORE_IDENT_RE+`\\)`,contains:[e.BACKSLASH_ESCAPE]},{begin:/\$[@%<?\^\+\*]/}]},n={className:`string`,begin:/"/,end:/"/,contains:[e.BACKSLASH_ESCAPE,t]},r={className:`variable`,begin:/\$\([\w-]+\s/,end:/\)/,keywords:{built_in:`subst patsubst strip findstring filter filter-out sort word wordlist firstword lastword dir notdir suffix basename addsuffix addprefix join wildcard realpath abspath error warning shell origin flavor foreach if or and call eval file value`},contains:[t,n]},i={begin:`^`+e.UNDERSCORE_IDENT_RE+`\\s*(?=[:+?]?=)`},a={className:`meta`,begin:/^\.PHONY:/,end:/$/,keywords:{$pattern:/[\.\w]+/,keyword:`.PHONY`}},o={className:`section`,begin:/^[^\s]+:/,end:/$/,contains:[t]};return{name:`Makefile`,aliases:[`mk`,`mak`,`make`],keywords:{$pattern:/[\w-]+/,keyword:`define endef undefine ifdef ifndef ifeq ifneq else endif include -include sinclude override export unexport private vpath`},contains:[e.HASH_COMMENT_MODE,t,n,r,i,a,o]}}function ov(e){let t=e.regex,n={begin:/<\/?[A-Za-z_]/,end:`>`,subLanguage:`xml`,relevance:0},r={begin:`^[-\\*]{3,}`,end:`$`},i={className:`code`,variants:[{begin:"(`{3,})[^`](.|\\n)*?\\1`*[ ]*"},{begin:`(~{3,})[^~](.|\\n)*?\\1~*[ ]*`},{begin:"```",end:"```+[ ]*$"},{begin:`~~~`,end:`~~~+[ ]*$`},{begin:"`.+?`"},{begin:`(?=^( {4}|\\t))`,contains:[{begin:`^( {4}|\\t)`,end:`(\\n)$`}],relevance:0}]},a={className:`bullet`,begin:`^[ 	]*([*+-]|(\\d+\\.))(?=\\s+)`,end:`\\s+`,excludeEnd:!0},o={begin:/^\[[^\n]+\]:/,returnBegin:!0,contains:[{className:`symbol`,begin:/\[/,end:/\]/,excludeBegin:!0,excludeEnd:!0},{className:`link`,begin:/:\s*/,end:/$/,excludeBegin:!0}]},s={variants:[{begin:/\[.+?\]\[.*?\]/,relevance:0},{begin:/\[.+?\]\(((data|javascript|mailto):|(?:http|ftp)s?:\/\/).*?\)/,relevance:2},{begin:t.concat(/\[.+?\]\(/,/[A-Za-z][A-Za-z0-9+.-]*/,/:\/\/.*?\)/),relevance:2},{begin:/\[.+?\]\([./?&#].*?\)/,relevance:1},{begin:/\[.*?\]\(.*?\)/,relevance:0}],returnBegin:!0,contains:[{match:/\[(?=\])/},{className:`string`,relevance:0,begin:`\\[`,end:`\\]`,excludeBegin:!0,returnEnd:!0},{className:`link`,relevance:0,begin:`\\]\\(`,end:`\\)`,excludeBegin:!0,excludeEnd:!0},{className:`symbol`,relevance:0,begin:`\\]\\[`,end:`\\]`,excludeBegin:!0,excludeEnd:!0}]},c={className:`strong`,contains:[],variants:[{begin:/_{2}(?!\s)/,end:/_{2}/},{begin:/\*{2}(?!\s)/,end:/\*{2}/}]},l={className:`emphasis`,contains:[],variants:[{begin:/\*(?![*\s])/,end:/\*/},{begin:/_(?![_\s])/,end:/_/,relevance:0}]},u=e.inherit(c,{contains:[]}),d=e.inherit(l,{contains:[]});c.contains.push(d),l.contains.push(u);let f=[n,s];return[c,l,u,d].forEach(e=>{e.contains=e.contains.concat(f)}),f=f.concat(c,l),{name:`Markdown`,aliases:[`md`,`mkdown`,`mkd`],contains:[{className:`section`,variants:[{begin:`^#{1,6}`,end:`$`,contains:f},{begin:`(?=^.+?\\n[=-]{2,}$)`,contains:[{begin:`^[=-]*$`},{begin:`^`,end:`\\n`,contains:f}]}]},n,a,c,l,{className:`quote`,begin:`^>\\s+`,contains:f,end:`$`},i,r,s,o,{scope:`literal`,match:/&([a-zA-Z0-9]+|#[0-9]{1,7}|#[Xx][0-9a-fA-F]{1,6});/}]}}function sv(e){let t={className:`built_in`,begin:`\\b(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)\\w+`},n=/[a-zA-Z@][a-zA-Z0-9_]*/,r={"variable.language":[`this`,`super`],$pattern:n,keyword:`while.export.sizeof.typedef.const.struct.for.union.volatile.static.mutable.if.do.return.goto.enum.else.break.extern.asm.case.default.register.explicit.typename.switch.continue.inline.readonly.assign.readwrite.self.@synchronized.id.typeof.nonatomic.IBOutlet.IBAction.strong.weak.copy.in.out.inout.bycopy.byref.oneway.__strong.__weak.__block.__autoreleasing.@private.@protected.@public.@try.@property.@end.@throw.@catch.@finally.@autoreleasepool.@synthesize.@dynamic.@selector.@optional.@required.@encode.@package.@import.@defs.@compatibility_alias.__bridge.__bridge_transfer.__bridge_retained.__bridge_retain.__covariant.__contravariant.__kindof._Nonnull._Nullable._Null_unspecified.__FUNCTION__.__PRETTY_FUNCTION__.__attribute__.getter.setter.retain.unsafe_unretained.nonnull.nullable.null_unspecified.null_resettable.class.instancetype.NS_DESIGNATED_INITIALIZER.NS_UNAVAILABLE.NS_REQUIRES_SUPER.NS_RETURNS_INNER_POINTER.NS_INLINE.NS_AVAILABLE.NS_DEPRECATED.NS_ENUM.NS_OPTIONS.NS_SWIFT_UNAVAILABLE.NS_ASSUME_NONNULL_BEGIN.NS_ASSUME_NONNULL_END.NS_REFINED_FOR_SWIFT.NS_SWIFT_NAME.NS_SWIFT_NOTHROW.NS_DURING.NS_HANDLER.NS_ENDHANDLER.NS_VALUERETURN.NS_VOIDRETURN`.split(`.`),literal:[`false`,`true`,`FALSE`,`TRUE`,`nil`,`YES`,`NO`,`NULL`],built_in:[`dispatch_once_t`,`dispatch_queue_t`,`dispatch_sync`,`dispatch_async`,`dispatch_once`],type:[`int`,`float`,`char`,`unsigned`,`signed`,`short`,`long`,`double`,`wchar_t`,`unichar`,`void`,`bool`,`BOOL`,`id|0`,`_Bool`]},i={$pattern:n,keyword:[`@interface`,`@class`,`@protocol`,`@implementation`]};return{name:`Objective-C`,aliases:[`mm`,`objc`,`obj-c`,`obj-c++`,`objective-c++`],keywords:r,illegal:`</`,contains:[t,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,e.C_NUMBER_MODE,e.QUOTE_STRING_MODE,e.APOS_STRING_MODE,{className:`string`,variants:[{begin:`@"`,end:`"`,illegal:`\\n`,contains:[e.BACKSLASH_ESCAPE]}]},{className:`meta`,begin:/#\s*[a-z]+\b/,end:/$/,keywords:{keyword:`if else elif endif define undef warning error line pragma ifdef ifndef include`},contains:[{begin:/\\\n/,relevance:0},e.inherit(e.QUOTE_STRING_MODE,{className:`string`}),{className:`string`,begin:/<.*?>/,end:/$/,illegal:`\\n`},e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{className:`class`,begin:`(`+i.keyword.join(`|`)+`)\\b`,end:/(\{|$)/,excludeEnd:!0,keywords:i,contains:[e.UNDERSCORE_TITLE_MODE]},{begin:`\\.`+e.UNDERSCORE_IDENT_RE,relevance:0}]}}function cv(e){let t=e.regex,n=`abs.accept.alarm.and.atan2.bind.binmode.bless.break.caller.chdir.chmod.chomp.chop.chown.chr.chroot.class.close.closedir.connect.continue.cos.crypt.dbmclose.dbmopen.defined.delete.die.do.dump.each.else.elsif.endgrent.endhostent.endnetent.endprotoent.endpwent.endservent.eof.eval.exec.exists.exit.exp.fcntl.field.fileno.flock.for.foreach.fork.format.formline.getc.getgrent.getgrgid.getgrnam.gethostbyaddr.gethostbyname.gethostent.getlogin.getnetbyaddr.getnetbyname.getnetent.getpeername.getpgrp.getpriority.getprotobyname.getprotobynumber.getprotoent.getpwent.getpwnam.getpwuid.getservbyname.getservbyport.getservent.getsockname.getsockopt.given.glob.gmtime.goto.grep.gt.hex.if.index.int.ioctl.join.keys.kill.last.lc.lcfirst.length.link.listen.local.localtime.log.lstat.lt.ma.map.method.mkdir.msgctl.msgget.msgrcv.msgsnd.my.ne.next.no.not.oct.open.opendir.or.ord.our.pack.package.pipe.pop.pos.print.printf.prototype.push.q|0.qq.quotemeta.qw.qx.rand.read.readdir.readline.readlink.readpipe.recv.redo.ref.rename.require.reset.return.reverse.rewinddir.rindex.rmdir.say.scalar.seek.seekdir.select.semctl.semget.semop.send.setgrent.sethostent.setnetent.setpgrp.setpriority.setprotoent.setpwent.setservent.setsockopt.shift.shmctl.shmget.shmread.shmwrite.shutdown.sin.sleep.socket.socketpair.sort.splice.split.sprintf.sqrt.srand.stat.state.study.sub.substr.symlink.syscall.sysopen.sysread.sysseek.system.syswrite.tell.telldir.tie.tied.time.times.tr.truncate.uc.ucfirst.umask.undef.unless.unlink.unpack.unshift.untie.until.use.utime.values.vec.wait.waitpid.wantarray.warn.when.while.write.x|0.xor.y|0`.split(`.`),r=/[dualxmsipngr]{0,12}/,i={$pattern:/[\w.]+/,keyword:n.join(` `)},a={className:`subst`,begin:`[$@]\\{`,end:`\\}`,keywords:i},o={begin:/->\{/,end:/\}/},s={scope:`attr`,match:/\s+:\s*\w+(\s*\(.*?\))?/},c={scope:`variable`,variants:[{begin:/\$\d/},{begin:t.concat(/[$%@](?!")(\^\w\b|#\w+(::\w+)*|\{\w+\}|\w+(::\w*)*)/,`(?![A-Za-z])(?![@$%])`)},{begin:/[$%@](?!")[^\s\w{=]|\$=/,relevance:0}],contains:[s]},l={className:`number`,variants:[{match:/0?\.[0-9][0-9_]+\b/},{match:/\bv?(0|[1-9][0-9_]*(\.[0-9_]+)?|[1-9][0-9_]*)\b/},{match:/\b0[0-7][0-7_]*\b/},{match:/\b0x[0-9a-fA-F][0-9a-fA-F_]*\b/},{match:/\b0b[0-1][0-1_]*\b/}],relevance:0},u=[e.BACKSLASH_ESCAPE,a,c],d=[/!/,/\//,/\|/,/\?/,/'/,/"/,/#/],f=(e,n,i=`\\1`)=>{let a=i===`\\1`?i:t.concat(i,n);return t.concat(t.concat(`(?:`,e,`)`),n,/(?:\\.|[^\\\/])*?/,a,/(?:\\.|[^\\\/])*?/,i,r)},p=(e,n,i)=>t.concat(t.concat(`(?:`,e,`)`),n,/(?:\\.|[^\\\/])*?/,i,r),m=[c,e.HASH_COMMENT_MODE,e.COMMENT(/^=\w/,/=cut/,{endsWithParent:!0}),o,{className:`string`,contains:u,variants:[{begin:`q[qwxr]?\\s*\\(`,end:`\\)`,relevance:5},{begin:`q[qwxr]?\\s*\\[`,end:`\\]`,relevance:5},{begin:`q[qwxr]?\\s*\\{`,end:`\\}`,relevance:5},{begin:`q[qwxr]?\\s*\\|`,end:`\\|`,relevance:5},{begin:`q[qwxr]?\\s*<`,end:`>`,relevance:5},{begin:`qw\\s+q`,end:`q`,relevance:5},{begin:`'`,end:`'`,contains:[e.BACKSLASH_ESCAPE]},{begin:`"`,end:`"`},{begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE]},{begin:/\{\w+\}/,relevance:0},{begin:`-?\\w+\\s*=>`,relevance:0}]},l,{begin:`(\\/\\/|`+e.RE_STARTERS_RE+`|\\b(split|return|print|reverse|grep)\\b)\\s*`,keywords:`split return print reverse grep`,relevance:0,contains:[e.HASH_COMMENT_MODE,{className:`regexp`,variants:[{begin:f(`s|tr|y`,t.either(...d,{capture:!0}))},{begin:f(`s|tr|y`,`\\(`,`\\)`)},{begin:f(`s|tr|y`,`\\[`,`\\]`)},{begin:f(`s|tr|y`,`\\{`,`\\}`)}],relevance:2},{className:`regexp`,variants:[{begin:/(m|qr)\/\//,relevance:0},{begin:p(`(?:m|qr)?`,/\//,/\//)},{begin:p(`m|qr`,t.either(...d,{capture:!0}),/\1/)},{begin:p(`m|qr`,/\(/,/\)/)},{begin:p(`m|qr`,/\[/,/\]/)},{begin:p(`m|qr`,/\{/,/\}/)}]}]},{className:`function`,beginKeywords:`sub method`,end:`(\\s*\\(.*?\\))?[;{]`,excludeEnd:!0,relevance:5,contains:[e.TITLE_MODE,s]},{className:`class`,beginKeywords:`class`,end:`[;{]`,excludeEnd:!0,relevance:5,contains:[e.TITLE_MODE,s,l]},{begin:`-\\w\\b`,relevance:0},{begin:`^__DATA__$`,end:`^__END__$`,subLanguage:`mojolicious`,contains:[{begin:`^@@.*`,end:`$`,className:`comment`}]}];return a.contains=m,o.contains=m,{name:`Perl`,aliases:[`pl`,`pm`],keywords:i,contains:m}}function lv(e){let t=e.regex,n=/(?![A-Za-z0-9])(?![$])/,r=t.concat(/[a-zA-Z_\x7f-\xff][a-zA-Z0-9_\x7f-\xff]*/,n),i=t.concat(/(\\?[A-Z][a-z0-9_\x7f-\xff]+|\\?[A-Z]+(?=[A-Z][a-z0-9_\x7f-\xff])){1,}/,n),a=t.concat(/[A-Z]+/,n),o={scope:`variable`,match:`\\$+`+r},s={scope:`meta`,variants:[{begin:/<\?php/,relevance:10},{begin:/<\?=/},{begin:/<\?/,relevance:.1},{begin:/\?>/}]},c={scope:`subst`,variants:[{begin:/\$\w+/},{begin:/\{\$/,end:/\}/}]},l=e.inherit(e.APOS_STRING_MODE,{illegal:null}),u=e.inherit(e.QUOTE_STRING_MODE,{illegal:null,contains:e.QUOTE_STRING_MODE.contains.concat(c)}),d={begin:/<<<[ \t]*(?:(\w+)|"(\w+)")\n/,end:/[ \t]*(\w+)\b/,contains:e.QUOTE_STRING_MODE.contains.concat(c),"on:begin":(e,t)=>{t.data._beginMatch=e[1]||e[2]},"on:end":(e,t)=>{t.data._beginMatch!==e[1]&&t.ignoreMatch()}},f=e.END_SAME_AS_BEGIN({begin:/<<<[ \t]*'(\w+)'\n/,end:/[ \t]*(\w+)\b/}),p=`[ 	
]`,m={scope:`string`,variants:[u,l,d,f]},h={scope:`number`,variants:[{begin:`\\b0[bB][01]+(?:_[01]+)*\\b`},{begin:`\\b0[oO][0-7]+(?:_[0-7]+)*\\b`},{begin:`\\b0[xX][\\da-fA-F]+(?:_[\\da-fA-F]+)*\\b`},{begin:`(?:\\b\\d+(?:_\\d+)*(\\.(?:\\d+(?:_\\d+)*))?|\\B\\.\\d+)(?:[eE][+-]?\\d+)?`}],relevance:0},g=[`false`,`null`,`true`],_=`__CLASS__.__DIR__.__FILE__.__FUNCTION__.__COMPILER_HALT_OFFSET__.__LINE__.__METHOD__.__NAMESPACE__.__TRAIT__.die.echo.exit.include.include_once.print.require.require_once.array.abstract.and.as.binary.bool.boolean.break.callable.case.catch.class.clone.const.continue.declare.default.do.double.else.elseif.empty.enddeclare.endfor.endforeach.endif.endswitch.endwhile.enum.eval.extends.final.finally.float.for.foreach.from.global.goto.if.implements.instanceof.insteadof.int.integer.interface.isset.iterable.list.match|0.mixed.new.never.object.or.private.protected.public.readonly.real.return.string.switch.throw.trait.try.unset.use.var.void.while.xor.yield`.split(`.`),v=`Error|0.AppendIterator.ArgumentCountError.ArithmeticError.ArrayIterator.ArrayObject.AssertionError.BadFunctionCallException.BadMethodCallException.CachingIterator.CallbackFilterIterator.CompileError.Countable.DirectoryIterator.DivisionByZeroError.DomainException.EmptyIterator.ErrorException.Exception.FilesystemIterator.FilterIterator.GlobIterator.InfiniteIterator.InvalidArgumentException.IteratorIterator.LengthException.LimitIterator.LogicException.MultipleIterator.NoRewindIterator.OutOfBoundsException.OutOfRangeException.OuterIterator.OverflowException.ParentIterator.ParseError.RangeException.RecursiveArrayIterator.RecursiveCachingIterator.RecursiveCallbackFilterIterator.RecursiveDirectoryIterator.RecursiveFilterIterator.RecursiveIterator.RecursiveIteratorIterator.RecursiveRegexIterator.RecursiveTreeIterator.RegexIterator.RuntimeException.SeekableIterator.SplDoublyLinkedList.SplFileInfo.SplFileObject.SplFixedArray.SplHeap.SplMaxHeap.SplMinHeap.SplObjectStorage.SplObserver.SplPriorityQueue.SplQueue.SplStack.SplSubject.SplTempFileObject.TypeError.UnderflowException.UnexpectedValueException.UnhandledMatchError.ArrayAccess.BackedEnum.Closure.Fiber.Generator.Iterator.IteratorAggregate.Serializable.Stringable.Throwable.Traversable.UnitEnum.WeakReference.WeakMap.Directory.__PHP_Incomplete_Class.parent.php_user_filter.self.static.stdClass`.split(`.`),y={keyword:_,literal:(e=>{let t=[];return e.forEach(e=>{t.push(e),e.toLowerCase()===e?t.push(e.toUpperCase()):t.push(e.toLowerCase())}),t})(g),built_in:v},b=e=>e.map(e=>e.replace(/\|\d+$/,``)),x={variants:[{match:[/new/,t.concat(p,`+`),t.concat(`(?!`,b(v).join(`\\b|`),`\\b)`),i],scope:{1:`keyword`,4:`title.class`}}]},S=t.concat(r,`\\b(?!\\()`),C={variants:[{match:[t.concat(/::/,t.lookahead(/(?!class\b)/)),S],scope:{2:`variable.constant`}},{match:[/::/,/class/],scope:{2:`variable.language`}},{match:[i,t.concat(/::/,t.lookahead(/(?!class\b)/)),S],scope:{1:`title.class`,3:`variable.constant`}},{match:[i,t.concat(`::`,t.lookahead(/(?!class\b)/))],scope:{1:`title.class`}},{match:[i,/::/,/class/],scope:{1:`title.class`,3:`variable.language`}}]},w={scope:`attr`,match:t.concat(r,t.lookahead(`:`),t.lookahead(/(?!::)/))},T={relevance:0,begin:/\(/,end:/\)/,keywords:y,contains:[w,o,C,e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE,e.HASH_COMMENT_MODE,m,h,x]},E={relevance:0,match:[/\b/,t.concat(`(?!fn\\b|function\\b|`,b(_).join(`\\b|`),`|`,b(v).join(`\\b|`),`\\b)`),r,t.concat(p,`*`),t.lookahead(/(?=\()/)],scope:{3:`title.function.invoke`},contains:[T]};T.contains.push(E);let D=[w,C,e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE,e.HASH_COMMENT_MODE,m,h,x],O={begin:t.concat(/#\[\s*\\?/,t.either(i,a)),beginScope:`meta`,end:/]/,endScope:`meta`,keywords:{literal:g,keyword:[`new`,`array`]},contains:[{begin:/\[/,end:/]/,keywords:{literal:g,keyword:[`new`,`array`]},contains:[`self`,...D]},...D,{scope:`meta`,variants:[{match:i},{match:a}]}]};return{case_insensitive:!1,keywords:y,contains:[O,e.HASH_COMMENT_MODE,e.COMMENT(`//`,`$`),e.COMMENT(`/\\*`,`\\*/`,{contains:[{scope:`doctag`,match:`@[A-Za-z]+`}]}),{match:/__halt_compiler\(\);/,keywords:`__halt_compiler`,starts:{scope:`comment`,end:e.MATCH_NOTHING_RE,contains:[{match:/\?>/,scope:`meta`,endsParent:!0}]}},s,{scope:`variable.language`,match:/\$this\b/},o,E,C,{match:[/const/,/\s/,r],scope:{1:`keyword`,3:`variable.constant`}},x,{scope:`function`,relevance:0,beginKeywords:`fn function`,end:/[;{]/,excludeEnd:!0,illegal:`[$%\\[]`,contains:[{beginKeywords:`use`},e.UNDERSCORE_TITLE_MODE,{begin:`=>`,endsParent:!0},{scope:`params`,begin:`\\(`,end:`\\)`,excludeBegin:!0,excludeEnd:!0,keywords:y,contains:[`self`,O,o,C,e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE,e.HASH_COMMENT_MODE,m,h]}]},{scope:`class`,variants:[{beginKeywords:`enum`,illegal:/[($"]/},{beginKeywords:`class interface trait`,illegal:/[:($"]/}],relevance:0,end:/\{/,excludeEnd:!0,contains:[{beginKeywords:`extends implements`},e.UNDERSCORE_TITLE_MODE]},{beginKeywords:`namespace`,relevance:0,end:`;`,illegal:/[.']/,contains:[e.inherit(e.UNDERSCORE_TITLE_MODE,{scope:`title.class`})]},{beginKeywords:`use`,relevance:0,end:`;`,contains:[{match:/\b(as|const|function)\b/,scope:`keyword`},e.UNDERSCORE_TITLE_MODE]},m,h]}}function uv(e){return{name:`PHP template`,subLanguage:`xml`,contains:[{begin:/<\?(php|=)?/,end:/\?>/,subLanguage:`php`,contains:[{begin:`/\\*`,end:`\\*/`,skip:!0},{begin:`b"`,end:`"`,skip:!0},{begin:`b'`,end:`'`,skip:!0},e.inherit(e.APOS_STRING_MODE,{illegal:null,className:null,contains:null,skip:!0}),e.inherit(e.QUOTE_STRING_MODE,{illegal:null,className:null,contains:null,skip:!0})]}]}}function dv(e){return{name:`Plain text`,aliases:[`text`,`txt`],disableAutodetect:!0}}function fv(e){let t=e.regex,n=/[\p{XID_Start}_]\p{XID_Continue}*/u,r=`and.as.assert.async.await.break.case.class.continue.def.del.elif.else.except.finally.for.from.global.if.import.in.is.lambda.match.nonlocal|10.not.or.pass.raise.return.try.while.with.yield`.split(`.`),i={$pattern:/[A-Za-z]\w+|__\w+__/,keyword:r,built_in:`__import__.abs.all.any.ascii.bin.bool.breakpoint.bytearray.bytes.callable.chr.classmethod.compile.complex.delattr.dict.dir.divmod.enumerate.eval.exec.filter.float.format.frozenset.getattr.globals.hasattr.hash.help.hex.id.input.int.isinstance.issubclass.iter.len.list.locals.map.max.memoryview.min.next.object.oct.open.ord.pow.print.property.range.repr.reversed.round.set.setattr.slice.sorted.staticmethod.str.sum.super.tuple.type.vars.zip`.split(`.`),literal:[`__debug__`,`Ellipsis`,`False`,`None`,`NotImplemented`,`True`],type:[`Any`,`Callable`,`Coroutine`,`Dict`,`List`,`Literal`,`Generic`,`Optional`,`Sequence`,`Set`,`Tuple`,`Type`,`Union`]},a={className:`meta`,begin:/^(>>>|\.\.\.) /},o={className:`subst`,begin:/\{/,end:/\}/,keywords:i,illegal:/#/},s={begin:/\{\{/,relevance:0},c={className:`string`,contains:[e.BACKSLASH_ESCAPE],variants:[{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,end:/'''/,contains:[e.BACKSLASH_ESCAPE,a],relevance:10},{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?"""/,end:/"""/,contains:[e.BACKSLASH_ESCAPE,a],relevance:10},{begin:/([fF][rR]|[rR][fF]|[fF])'''/,end:/'''/,contains:[e.BACKSLASH_ESCAPE,a,s,o]},{begin:/([fF][rR]|[rR][fF]|[fF])"""/,end:/"""/,contains:[e.BACKSLASH_ESCAPE,a,s,o]},{begin:/([uU]|[rR])'/,end:/'/,relevance:10},{begin:/([uU]|[rR])"/,end:/"/,relevance:10},{begin:/([bB]|[bB][rR]|[rR][bB])'/,end:/'/},{begin:/([bB]|[bB][rR]|[rR][bB])"/,end:/"/},{begin:/([fF][rR]|[rR][fF]|[fF])'/,end:/'/,contains:[e.BACKSLASH_ESCAPE,s,o]},{begin:/([fF][rR]|[rR][fF]|[fF])"/,end:/"/,contains:[e.BACKSLASH_ESCAPE,s,o]},e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]},l=`[0-9](_?[0-9])*`,u=`(\\b(${l}))?\\.(${l})|\\b(${l})\\.`,d=`\\b|${r.join(`|`)}`,f={className:`number`,relevance:0,variants:[{begin:`(\\b(${l})|(${u}))[eE][+-]?(${l})[jJ]?(?=${d})`},{begin:`(${u})[jJ]?`},{begin:`\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?(?=${d})`},{begin:`\\b0[bB](_?[01])+[lL]?(?=${d})`},{begin:`\\b0[oO](_?[0-7])+[lL]?(?=${d})`},{begin:`\\b0[xX](_?[0-9a-fA-F])+[lL]?(?=${d})`},{begin:`\\b(${l})[jJ](?=${d})`}]},p={className:`comment`,begin:t.lookahead(/# type:/),end:/$/,keywords:i,contains:[{begin:/# type:/},{begin:/#/,end:/\b\B/,endsWithParent:!0}]},m={className:`params`,variants:[{className:``,begin:/\(\s*\)/,skip:!0},{begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:i,contains:[`self`,a,f,c,e.HASH_COMMENT_MODE]}]};return o.contains=[c,f,a],{name:`Python`,aliases:[`py`,`gyp`,`ipython`],unicodeRegex:!0,keywords:i,illegal:/(<\/|\?)|=>/,contains:[a,f,{scope:`variable.language`,match:/\bself\b/},{beginKeywords:`if`,relevance:0},{match:/\bor\b/,scope:`keyword`},c,p,e.HASH_COMMENT_MODE,{match:[/\bdef/,/\s+/,n],scope:{1:`keyword`,3:`title.function`},contains:[m]},{variants:[{match:[/\bclass/,/\s+/,n,/\s*/,/\(\s*/,n,/\s*\)/]},{match:[/\bclass/,/\s+/,n]}],scope:{1:`keyword`,3:`title.class`,6:`title.class.inherited`}},{className:`meta`,begin:/^[\t ]*@/,end:/(?=#)|$/,contains:[f,m,c]}]}}function pv(e){return{aliases:[`pycon`],contains:[{className:`meta.prompt`,starts:{end:/ |$/,starts:{end:`$`,subLanguage:`python`}},variants:[{begin:/^>>>(?=[ ]|$)/},{begin:/^\.\.\.(?=[ ]|$)/}]}]}}function mv(e){let t=e.regex,n=/(?:(?:[a-zA-Z]|\.[._a-zA-Z])[._a-zA-Z0-9]*)|\.(?!\d)/,r=t.either(/0[xX][0-9a-fA-F]+\.[0-9a-fA-F]*[pP][+-]?\d+i?/,/0[xX][0-9a-fA-F]+(?:[pP][+-]?\d+)?[Li]?/,/(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?[Li]?/),i=/[=!<>:]=|\|\||&&|:::?|<-|<<-|->>|->|\|>|[-+*\/?!$&|:<=>@^~]|\*\*/,a=t.either(/[()]/,/[{}]/,/\[\[/,/[[\]]/,/\\/,/,/);return{name:`R`,keywords:{$pattern:n,keyword:`function if in break next repeat else for while`,literal:`NULL NA TRUE FALSE Inf NaN NA_integer_|10 NA_real_|10 NA_character_|10 NA_complex_|10`,built_in:`LETTERS letters month.abb month.name pi T F abs acos acosh all any anyNA Arg as.call as.character as.complex as.double as.environment as.integer as.logical as.null.default as.numeric as.raw asin asinh atan atanh attr attributes baseenv browser c call ceiling class Conj cos cosh cospi cummax cummin cumprod cumsum digamma dim dimnames emptyenv exp expression floor forceAndCall gamma gc.time globalenv Im interactive invisible is.array is.atomic is.call is.character is.complex is.double is.environment is.expression is.finite is.function is.infinite is.integer is.language is.list is.logical is.matrix is.na is.name is.nan is.null is.numeric is.object is.pairlist is.raw is.recursive is.single is.symbol lazyLoadDBfetch length lgamma list log max min missing Mod names nargs nzchar oldClass on.exit pos.to.env proc.time prod quote range Re rep retracemem return round seq_along seq_len seq.int sign signif sin sinh sinpi sqrt standardGeneric substitute sum switch tan tanh tanpi tracemem trigamma trunc unclass untracemem UseMethod xtfrm`},contains:[e.COMMENT(/#'/,/$/,{contains:[{scope:`doctag`,match:/@examples/,starts:{end:t.lookahead(t.either(/\n^#'\s*(?=@[a-zA-Z]+)/,/\n^(?!#')/)),endsParent:!0}},{scope:`doctag`,begin:`@param`,end:/$/,contains:[{scope:`variable`,variants:[{match:n},{match:/`(?:\\.|[^`\\])+`/}],endsParent:!0}]},{scope:`doctag`,match:/@[a-zA-Z]+/},{scope:`keyword`,match:/\\[a-zA-Z]+/}]}),e.HASH_COMMENT_MODE,{scope:`string`,contains:[e.BACKSLASH_ESCAPE],variants:[e.END_SAME_AS_BEGIN({begin:/[rR]"(-*)\(/,end:/\)(-*)"/}),e.END_SAME_AS_BEGIN({begin:/[rR]"(-*)\{/,end:/\}(-*)"/}),e.END_SAME_AS_BEGIN({begin:/[rR]"(-*)\[/,end:/\](-*)"/}),e.END_SAME_AS_BEGIN({begin:/[rR]'(-*)\(/,end:/\)(-*)'/}),e.END_SAME_AS_BEGIN({begin:/[rR]'(-*)\{/,end:/\}(-*)'/}),e.END_SAME_AS_BEGIN({begin:/[rR]'(-*)\[/,end:/\](-*)'/}),{begin:`"`,end:`"`,relevance:0},{begin:`'`,end:`'`,relevance:0}]},{relevance:0,variants:[{scope:{1:`operator`,2:`number`},match:[i,r]},{scope:{1:`operator`,2:`number`},match:[/%[^%]*%/,r]},{scope:{1:`punctuation`,2:`number`},match:[a,r]},{scope:{2:`number`},match:[/[^a-zA-Z0-9._]|^/,r]}]},{scope:{3:`operator`},match:[n,/\s+/,/<-/,/\s+/]},{scope:`operator`,relevance:0,variants:[{match:i},{match:/%[^%]*%/}]},{scope:`punctuation`,relevance:0,match:a},{begin:"`",end:"`",contains:[{begin:/\\./}]}]}}function hv(e){let t=e.regex,n="([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)",r=t.either(/\b([A-Z]+[a-z0-9]+)+/,/\b([A-Z]+[a-z0-9]+)+[A-Z]+/),i=t.concat(r,/(::\w+)*/),a={"variable.constant":[`__FILE__`,`__LINE__`,`__ENCODING__`],"variable.language":[`self`,`super`],keyword:`alias.and.begin.BEGIN.break.case.class.defined.do.else.elsif.end.END.ensure.for.if.in.module.next.not.or.redo.require.rescue.retry.return.then.undef.unless.until.when.while.yield.include.extend.prepend.public.private.protected.raise.throw`.split(`.`),built_in:[`proc`,`lambda`,`attr_accessor`,`attr_reader`,`attr_writer`,`define_method`,`private_constant`,`module_function`],literal:[`true`,`false`,`nil`]},o={className:`doctag`,begin:`@[A-Za-z]+`},s={begin:`#<`,end:`>`},c=[e.COMMENT(`#`,`$`,{contains:[o]}),e.COMMENT(`^=begin`,`^=end`,{contains:[o],relevance:10}),e.COMMENT(`^__END__`,e.MATCH_NOTHING_RE)],l={className:`subst`,begin:/#\{/,end:/\}/,keywords:a},u={className:`string`,contains:[e.BACKSLASH_ESCAPE,l],variants:[{begin:/'/,end:/'/},{begin:/"/,end:/"/},{begin:/`/,end:/`/},{begin:/%[qQwWx]?\(/,end:/\)/},{begin:/%[qQwWx]?\[/,end:/\]/},{begin:/%[qQwWx]?\{/,end:/\}/},{begin:/%[qQwWx]?</,end:/>/},{begin:/%[qQwWx]?\//,end:/\//},{begin:/%[qQwWx]?%/,end:/%/},{begin:/%[qQwWx]?-/,end:/-/},{begin:/%[qQwWx]?\|/,end:/\|/},{begin:/\B\?(\\\d{1,3})/},{begin:/\B\?(\\x[A-Fa-f0-9]{1,2})/},{begin:/\B\?(\\u\{?[A-Fa-f0-9]{1,6}\}?)/},{begin:/\B\?(\\M-\\C-|\\M-\\c|\\c\\M-|\\M-|\\C-\\M-)[\x20-\x7e]/},{begin:/\B\?\\(c|C-)[\x20-\x7e]/},{begin:/\B\?\\?\S/},{begin:t.concat(/<<[-~]?'?/,t.lookahead(/(\w+)(?=\W)[^\n]*\n(?:[^\n]*\n)*?\s*\1\b/)),contains:[e.END_SAME_AS_BEGIN({begin:/(\w+)/,end:/(\w+)/,contains:[e.BACKSLASH_ESCAPE,l]})]}]},d=`[0-9](_?[0-9])*`,f={className:`number`,relevance:0,variants:[{begin:`\\b([1-9](_?[0-9])*|0)(\\.(${d}))?([eE][+-]?(${d})|r)?i?\\b`},{begin:`\\b0[dD][0-9](_?[0-9])*r?i?\\b`},{begin:`\\b0[bB][0-1](_?[0-1])*r?i?\\b`},{begin:`\\b0[oO][0-7](_?[0-7])*r?i?\\b`},{begin:`\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*r?i?\\b`},{begin:`\\b0(_?[0-7])+r?i?\\b`}]},p={variants:[{match:/\(\)/},{className:`params`,begin:/\(/,end:/(?=\))/,excludeBegin:!0,endsParent:!0,keywords:a}]},m=[u,{variants:[{match:[/class\s+/,i,/\s+<\s+/,i]},{match:[/\b(class|module)\s+/,i]}],scope:{2:`title.class`,4:`title.class.inherited`},keywords:a},{match:[/(include|extend)\s+/,i],scope:{2:`title.class`},keywords:a},{relevance:0,match:[i,/\.new[. (]/],scope:{1:`title.class`}},{relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:`variable.constant`},{relevance:0,match:r,scope:`title.class`},{match:[/def/,/\s+/,n],scope:{1:`keyword`,3:`title.function`},contains:[p]},{begin:e.IDENT_RE+`::`},{className:`symbol`,begin:e.UNDERSCORE_IDENT_RE+`(!|\\?)?:`,relevance:0},{className:`symbol`,begin:`:(?!\\s)`,contains:[u,{begin:n}],relevance:0},f,{className:`variable`,begin:`(\\$\\W)|((\\$|@@?)(\\w+))(?=[^@$?])(?![A-Za-z])(?![@$?'])`},{className:`params`,begin:/\|(?!=)/,end:/\|/,excludeBegin:!0,excludeEnd:!0,relevance:0,keywords:a},{begin:`(`+e.RE_STARTERS_RE+`|unless)\\s*`,keywords:`unless`,contains:[{className:`regexp`,contains:[e.BACKSLASH_ESCAPE,l],illegal:/\n/,variants:[{begin:`/`,end:`/[a-z]*`},{begin:/%r\{/,end:/\}[a-z]*/},{begin:`%r\\(`,end:`\\)[a-z]*`},{begin:`%r!`,end:`![a-z]*`},{begin:`%r\\[`,end:`\\][a-z]*`}]}].concat(s,c),relevance:0}].concat(s,c);l.contains=m,p.contains=m;let h=[{begin:/^\s*=>/,starts:{end:`$`,contains:m}},{className:`meta.prompt`,begin:`^([>?]>|[\\w#]+\\(\\w+\\):\\d+:\\d+[>*]|(\\w+-)?\\d+\\.\\d+\\.\\d+(p\\d+)?[^\\d][^>]+>)(?=[ ])`,starts:{end:`$`,keywords:a,contains:m}}];return c.unshift(s),{name:`Ruby`,aliases:[`rb`,`gemspec`,`podspec`,`thor`,`irb`],keywords:a,illegal:/\/\*/,contains:[e.SHEBANG({binary:`ruby`})].concat(h,c,m)}}function gv(e){let t=e.regex,n=/(r#)?/,r=t.concat(n,e.UNDERSCORE_IDENT_RE),i=t.concat(n,e.IDENT_RE),a={className:`title.function.invoke`,relevance:0,begin:t.concat(/\b/,/(?!let|for|while|if|else|match\b)/,i,t.lookahead(/\s*\(/))},o=`([ui](8|16|32|64|128|size)|f(32|64))?`,s=`abstract.as.async.await.become.box.break.const.continue.crate.do.dyn.else.enum.extern.false.final.fn.for.if.impl.in.let.loop.macro.match.mod.move.mut.override.priv.pub.ref.return.self.Self.static.struct.super.trait.true.try.type.typeof.union.unsafe.unsized.use.virtual.where.while.yield`.split(`.`),c=[`true`,`false`,`Some`,`None`,`Ok`,`Err`],l=`drop .Copy.Send.Sized.Sync.Drop.Fn.FnMut.FnOnce.ToOwned.Clone.Debug.PartialEq.PartialOrd.Eq.Ord.AsRef.AsMut.Into.From.Default.Iterator.Extend.IntoIterator.DoubleEndedIterator.ExactSizeIterator.SliceConcatExt.ToString.assert!.assert_eq!.bitflags!.bytes!.cfg!.col!.concat!.concat_idents!.debug_assert!.debug_assert_eq!.env!.eprintln!.panic!.file!.format!.format_args!.include_bytes!.include_str!.line!.local_data_key!.module_path!.option_env!.print!.println!.select!.stringify!.try!.unimplemented!.unreachable!.vec!.write!.writeln!.macro_rules!.assert_ne!.debug_assert_ne!`.split(`.`),u=[`i8`,`i16`,`i32`,`i64`,`i128`,`isize`,`u8`,`u16`,`u32`,`u64`,`u128`,`usize`,`f32`,`f64`,`str`,`char`,`bool`,`Box`,`Option`,`Result`,`String`,`Vec`];return{name:`Rust`,aliases:[`rs`],keywords:{$pattern:e.IDENT_RE+`!?`,type:u,keyword:s,literal:c,built_in:l},illegal:`</`,contains:[e.C_LINE_COMMENT_MODE,e.COMMENT(`/\\*`,`\\*/`,{contains:[`self`]}),e.inherit(e.QUOTE_STRING_MODE,{begin:/b?"/,illegal:null}),{className:`symbol`,begin:/'[a-zA-Z_][a-zA-Z0-9_]*(?!')/},{scope:`string`,variants:[{begin:/b?r(#*)"(.|\n)*?"\1(?!#)/},{begin:/b?'/,end:/'/,contains:[{scope:`char.escape`,match:/\\('|\w|x\w{2}|u\w{4}|U\w{8})/}]}]},{className:`number`,variants:[{begin:`\\b0b([01_]+)`+o},{begin:`\\b0o([0-7_]+)`+o},{begin:`\\b0x([A-Fa-f0-9_]+)`+o},{begin:`\\b(\\d[\\d_]*(\\.[0-9_]+)?([eE][+-]?[0-9_]+)?)`+o}],relevance:0},{begin:[/fn/,/\s+/,r],className:{1:`keyword`,3:`title.function`}},{className:`meta`,begin:`#!?\\[`,end:`\\]`,contains:[{className:`string`,begin:/"/,end:/"/,contains:[e.BACKSLASH_ESCAPE]}]},{begin:[/let/,/\s+/,/(?:mut\s+)?/,r],className:{1:`keyword`,3:`keyword`,4:`variable`}},{begin:[/for/,/\s+/,r,/\s+/,/in/],className:{1:`keyword`,3:`variable`,5:`keyword`}},{begin:[/type/,/\s+/,r],className:{1:`keyword`,3:`title.class`}},{begin:[/(?:trait|enum|struct|union|impl|for)/,/\s+/,r],className:{1:`keyword`,3:`title.class`}},{begin:e.IDENT_RE+`::`,keywords:{keyword:`Self`,built_in:l,type:u}},{className:`punctuation`,begin:`->`},a]}}let _v=e=>({IMPORTANT:{scope:`meta`,begin:`!important`},BLOCK_COMMENT:e.C_BLOCK_COMMENT_MODE,HEXCOLOR:{scope:`number`,begin:/#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/},UNICODE_RANGE:{scope:`number`,begin:/\b[Uu]\+[0-9A-Fa-f][0-9A-Fa-f?]{0,4}(-[0-9A-Fa-f][0-9A-Fa-f]{0,4})?/},FUNCTION_DISPATCH:{className:`built_in`,begin:/[\w-]+(?=\()/},ATTRIBUTE_SELECTOR_MODE:{scope:`selector-attr`,begin:/\[/,end:/\]/,illegal:`$`,contains:[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]},CSS_NUMBER_MODE:{scope:`number`,begin:e.NUMBER_RE+`(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?`,relevance:0},CSS_VARIABLE:{className:`attr`,begin:/--[A-Za-z_][A-Za-z0-9_-]*/}}),vv=`a.abbr.address.article.aside.audio.b.blockquote.body.button.canvas.caption.cite.code.dd.del.details.dfn.div.dl.dt.em.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.html.i.iframe.img.input.ins.kbd.label.legend.li.main.mark.menu.nav.object.ol.optgroup.option.p.picture.q.quote.samp.section.select.source.span.strong.summary.sup.table.tbody.td.textarea.tfoot.th.thead.time.tr.ul.var.video`.split(`.`),yv=`defs.g.marker.mask.pattern.svg.switch.symbol.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feFlood.feGaussianBlur.feImage.feMerge.feMorphology.feOffset.feSpecularLighting.feTile.feTurbulence.linearGradient.radialGradient.stop.circle.ellipse.image.line.path.polygon.polyline.rect.text.use.textPath.tspan.foreignObject.clipPath`.split(`.`),bv=[...vv,...yv],xv=`any-hover.any-pointer.aspect-ratio.color.color-gamut.color-index.device-aspect-ratio.device-height.device-width.display-mode.forced-colors.grid.height.hover.inverted-colors.monochrome.orientation.overflow-block.overflow-inline.pointer.prefers-color-scheme.prefers-contrast.prefers-reduced-motion.prefers-reduced-transparency.resolution.scan.scripting.update.width.min-width.max-width.min-height.max-height`.split(`.`).sort().reverse(),Sv=`active.any-link.blank.checked.current.default.defined.dir.disabled.drop.empty.enabled.first.first-child.first-of-type.fullscreen.future.focus.focus-visible.focus-within.has.host.host-context.hover.indeterminate.in-range.invalid.is.lang.last-child.last-of-type.left.link.local-link.not.nth-child.nth-col.nth-last-child.nth-last-col.nth-last-of-type.nth-of-type.only-child.only-of-type.optional.out-of-range.past.placeholder-shown.read-only.read-write.required.right.root.scope.target.target-within.user-invalid.valid.visited.where`.split(`.`).sort().reverse(),Cv=[`after`,`backdrop`,`before`,`cue`,`cue-region`,`first-letter`,`first-line`,`grammar-error`,`marker`,`part`,`placeholder`,`selection`,`slotted`,`spelling-error`].sort().reverse(),wv=`accent-color.align-content.align-items.align-self.alignment-baseline.all.anchor-name.animation.animation-composition.animation-delay.animation-direction.animation-duration.animation-fill-mode.animation-iteration-count.animation-name.animation-play-state.animation-range.animation-range-end.animation-range-start.animation-timeline.animation-timing-function.appearance.aspect-ratio.backdrop-filter.backface-visibility.background.background-attachment.background-blend-mode.background-clip.background-color.background-image.background-origin.background-position.background-position-x.background-position-y.background-repeat.background-size.baseline-shift.block-size.border.border-block.border-block-color.border-block-end.border-block-end-color.border-block-end-style.border-block-end-width.border-block-start.border-block-start-color.border-block-start-style.border-block-start-width.border-block-style.border-block-width.border-bottom.border-bottom-color.border-bottom-left-radius.border-bottom-right-radius.border-bottom-style.border-bottom-width.border-collapse.border-color.border-end-end-radius.border-end-start-radius.border-image.border-image-outset.border-image-repeat.border-image-slice.border-image-source.border-image-width.border-inline.border-inline-color.border-inline-end.border-inline-end-color.border-inline-end-style.border-inline-end-width.border-inline-start.border-inline-start-color.border-inline-start-style.border-inline-start-width.border-inline-style.border-inline-width.border-left.border-left-color.border-left-style.border-left-width.border-radius.border-right.border-right-color.border-right-style.border-right-width.border-spacing.border-start-end-radius.border-start-start-radius.border-style.border-top.border-top-color.border-top-left-radius.border-top-right-radius.border-top-style.border-top-width.border-width.bottom.box-align.box-decoration-break.box-direction.box-flex.box-flex-group.box-lines.box-ordinal-group.box-orient.box-pack.box-shadow.box-sizing.break-after.break-before.break-inside.caption-side.caret-color.clear.clip.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.color-scheme.column-count.column-fill.column-gap.column-rule.column-rule-color.column-rule-style.column-rule-width.column-span.column-width.columns.contain.contain-intrinsic-block-size.contain-intrinsic-height.contain-intrinsic-inline-size.contain-intrinsic-size.contain-intrinsic-width.container.container-name.container-type.content.content-visibility.counter-increment.counter-reset.counter-set.cue.cue-after.cue-before.cursor.cx.cy.direction.display.dominant-baseline.empty-cells.enable-background.field-sizing.fill.fill-opacity.fill-rule.filter.flex.flex-basis.flex-direction.flex-flow.flex-grow.flex-shrink.flex-wrap.float.flood-color.flood-opacity.flow.font.font-display.font-family.font-feature-settings.font-kerning.font-language-override.font-optical-sizing.font-palette.font-size.font-size-adjust.font-smooth.font-smoothing.font-stretch.font-style.font-synthesis.font-synthesis-position.font-synthesis-small-caps.font-synthesis-style.font-synthesis-weight.font-variant.font-variant-alternates.font-variant-caps.font-variant-east-asian.font-variant-emoji.font-variant-ligatures.font-variant-numeric.font-variant-position.font-variation-settings.font-weight.forced-color-adjust.gap.glyph-orientation-horizontal.glyph-orientation-vertical.grid.grid-area.grid-auto-columns.grid-auto-flow.grid-auto-rows.grid-column.grid-column-end.grid-column-start.grid-gap.grid-row.grid-row-end.grid-row-start.grid-template.grid-template-areas.grid-template-columns.grid-template-rows.hanging-punctuation.height.hyphenate-character.hyphenate-limit-chars.hyphens.icon.image-orientation.image-rendering.image-resolution.ime-mode.initial-letter.initial-letter-align.inline-size.inset.inset-area.inset-block.inset-block-end.inset-block-start.inset-inline.inset-inline-end.inset-inline-start.isolation.justify-content.justify-items.justify-self.kerning.left.letter-spacing.lighting-color.line-break.line-height.line-height-step.list-style.list-style-image.list-style-position.list-style-type.margin.margin-block.margin-block-end.margin-block-start.margin-bottom.margin-inline.margin-inline-end.margin-inline-start.margin-left.margin-right.margin-top.margin-trim.marker.marker-end.marker-mid.marker-start.marks.mask.mask-border.mask-border-mode.mask-border-outset.mask-border-repeat.mask-border-slice.mask-border-source.mask-border-width.mask-clip.mask-composite.mask-image.mask-mode.mask-origin.mask-position.mask-repeat.mask-size.mask-type.masonry-auto-flow.math-depth.math-shift.math-style.max-block-size.max-height.max-inline-size.max-width.min-block-size.min-height.min-inline-size.min-width.mix-blend-mode.nav-down.nav-index.nav-left.nav-right.nav-up.none.normal.object-fit.object-position.offset.offset-anchor.offset-distance.offset-path.offset-position.offset-rotate.opacity.order.orphans.outline.outline-color.outline-offset.outline-style.outline-width.overflow.overflow-anchor.overflow-block.overflow-clip-margin.overflow-inline.overflow-wrap.overflow-x.overflow-y.overlay.overscroll-behavior.overscroll-behavior-block.overscroll-behavior-inline.overscroll-behavior-x.overscroll-behavior-y.padding.padding-block.padding-block-end.padding-block-start.padding-bottom.padding-inline.padding-inline-end.padding-inline-start.padding-left.padding-right.padding-top.page.page-break-after.page-break-before.page-break-inside.paint-order.pause.pause-after.pause-before.perspective.perspective-origin.place-content.place-items.place-self.pointer-events.position.position-anchor.position-visibility.print-color-adjust.quotes.r.resize.rest.rest-after.rest-before.right.rotate.row-gap.ruby-align.ruby-position.scale.scroll-behavior.scroll-margin.scroll-margin-block.scroll-margin-block-end.scroll-margin-block-start.scroll-margin-bottom.scroll-margin-inline.scroll-margin-inline-end.scroll-margin-inline-start.scroll-margin-left.scroll-margin-right.scroll-margin-top.scroll-padding.scroll-padding-block.scroll-padding-block-end.scroll-padding-block-start.scroll-padding-bottom.scroll-padding-inline.scroll-padding-inline-end.scroll-padding-inline-start.scroll-padding-left.scroll-padding-right.scroll-padding-top.scroll-snap-align.scroll-snap-stop.scroll-snap-type.scroll-timeline.scroll-timeline-axis.scroll-timeline-name.scrollbar-color.scrollbar-gutter.scrollbar-width.shape-image-threshold.shape-margin.shape-outside.shape-rendering.speak.speak-as.src.stop-color.stop-opacity.stroke.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke-width.tab-size.table-layout.text-align.text-align-all.text-align-last.text-anchor.text-combine-upright.text-decoration.text-decoration-color.text-decoration-line.text-decoration-skip.text-decoration-skip-ink.text-decoration-style.text-decoration-thickness.text-emphasis.text-emphasis-color.text-emphasis-position.text-emphasis-style.text-indent.text-justify.text-orientation.text-overflow.text-rendering.text-shadow.text-size-adjust.text-transform.text-underline-offset.text-underline-position.text-wrap.text-wrap-mode.text-wrap-style.timeline-scope.top.touch-action.transform.transform-box.transform-origin.transform-style.transition.transition-behavior.transition-delay.transition-duration.transition-property.transition-timing-function.translate.unicode-bidi.unicode-range.user-modify.user-select.vector-effect.vertical-align.view-timeline.view-timeline-axis.view-timeline-inset.view-timeline-name.view-transition-name.visibility.voice-balance.voice-duration.voice-family.voice-pitch.voice-range.voice-rate.voice-stress.voice-volume.white-space.white-space-collapse.widows.width.will-change.word-break.word-spacing.word-wrap.writing-mode.x.y.z-index.zoom`.split(`.`).sort().reverse();function Tv(e){let t=_v(e),n=Cv,r=Sv,i=`@[a-z-]+`,a={className:`variable`,begin:`(\\$[a-zA-Z-][a-zA-Z0-9_-]*)\\b`,relevance:0};return{name:`SCSS`,case_insensitive:!0,illegal:`[=/|']`,contains:[e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,t.CSS_NUMBER_MODE,{className:`selector-id`,begin:`#[A-Za-z0-9_-]+`,relevance:0},{className:`selector-class`,begin:`\\.[A-Za-z0-9_-]+`,relevance:0},t.ATTRIBUTE_SELECTOR_MODE,{className:`selector-tag`,begin:`\\b(`+bv.join(`|`)+`)\\b`,relevance:0},{className:`selector-pseudo`,begin:`:(`+r.join(`|`)+`)`},{className:`selector-pseudo`,begin:`:(:)?(`+n.join(`|`)+`)`},a,{begin:/\(/,end:/\)/,contains:[t.CSS_NUMBER_MODE]},t.CSS_VARIABLE,{className:`attribute`,begin:`\\b(`+wv.join(`|`)+`)\\b`},{begin:`\\b(whitespace|wait|w-resize|visible|vertical-text|vertical-ideographic|uppercase|upper-roman|upper-alpha|underline|transparent|top|thin|thick|text|text-top|text-bottom|tb-rl|table-header-group|table-footer-group|sw-resize|super|strict|static|square|solid|small-caps|separate|se-resize|scroll|s-resize|rtl|row-resize|ridge|right|repeat|repeat-y|repeat-x|relative|progress|pointer|overline|outside|outset|oblique|nowrap|not-allowed|normal|none|nw-resize|no-repeat|no-drop|newspaper|ne-resize|n-resize|move|middle|medium|ltr|lr-tb|lowercase|lower-roman|lower-alpha|loose|list-item|line|line-through|line-edge|lighter|left|keep-all|justify|italic|inter-word|inter-ideograph|inside|inset|inline|inline-block|inherit|inactive|ideograph-space|ideograph-parenthesis|ideograph-numeric|ideograph-alpha|horizontal|hidden|help|hand|groove|fixed|ellipsis|e-resize|double|dotted|distribute|distribute-space|distribute-letter|distribute-all-lines|disc|disabled|default|decimal|dashed|crosshair|collapse|col-resize|circle|char|center|capitalize|break-word|break-all|bottom|both|bolder|bold|block|bidi-override|below|baseline|auto|always|all-scroll|absolute|table|table-cell)\\b`},{begin:/:/,end:/[;}{]/,relevance:0,contains:[t.BLOCK_COMMENT,a,t.HEXCOLOR,t.CSS_NUMBER_MODE,t.UNICODE_RANGE,e.QUOTE_STRING_MODE,e.APOS_STRING_MODE,t.IMPORTANT,t.FUNCTION_DISPATCH]},{begin:`@(page|font-face)`,keywords:{$pattern:i,keyword:`@page @font-face`}},{begin:`@`,end:`[{;]`,returnBegin:!0,keywords:{$pattern:/[a-z-]+/,keyword:`and or not only`,attribute:xv.join(` `)},contains:[{begin:i,className:`keyword`},{begin:/[a-z-]+(?=:)/,className:`attribute`},a,e.QUOTE_STRING_MODE,e.APOS_STRING_MODE,t.HEXCOLOR,t.CSS_NUMBER_MODE]},t.FUNCTION_DISPATCH]}}function Ev(e){return{name:`Shell Session`,aliases:[`console`,`shellsession`],contains:[{className:`meta.prompt`,begin:/^\s{0,3}[/~\w\d[\]()@-]*[>%$#][ ]?/,starts:{end:/[^\\](?=\s*$)/,subLanguage:`bash`}}]}}function Dv(e){let t=e.regex,n=e.COMMENT(`--`,`$`),r={scope:`string`,variants:[{begin:/'/,end:/'/,contains:[{match:/''/}]}]},i={begin:/"/,end:/"/,contains:[{match:/""/}]},a=[`true`,`false`,`unknown`],o=[`double precision`,`large object`,`with timezone`,`without timezone`],s=`bigint.binary.blob.boolean.char.character.clob.date.dec.decfloat.decimal.float.int.integer.interval.nchar.nclob.national.numeric.real.row.smallint.time.timestamp.varchar.varying.varbinary`.split(`.`),c=[`add`,`asc`,`collation`,`desc`,`final`,`first`,`last`,`view`],l=`abs.acos.all.allocate.alter.and.any.are.array.array_agg.array_max_cardinality.as.asensitive.asin.asymmetric.at.atan.atomic.authorization.avg.begin.begin_frame.begin_partition.between.bigint.binary.blob.boolean.both.by.call.called.cardinality.cascaded.case.cast.ceil.ceiling.char.char_length.character.character_length.check.classifier.clob.close.coalesce.collate.collect.column.commit.condition.connect.constraint.contains.convert.copy.corr.corresponding.cos.cosh.count.covar_pop.covar_samp.create.cross.cube.cume_dist.current.current_catalog.current_date.current_default_transform_group.current_path.current_role.current_row.current_schema.current_time.current_timestamp.current_path.current_role.current_transform_group_for_type.current_user.cursor.cycle.date.day.deallocate.dec.decimal.decfloat.declare.default.define.delete.dense_rank.deref.describe.deterministic.disconnect.distinct.double.drop.dynamic.each.element.else.empty.end.end_frame.end_partition.end-exec.equals.escape.every.except.exec.execute.exists.exp.external.extract.false.fetch.filter.first_value.float.floor.for.foreign.frame_row.free.from.full.function.fusion.get.global.grant.group.grouping.groups.having.hold.hour.identity.in.indicator.initial.inner.inout.insensitive.insert.int.integer.intersect.intersection.interval.into.is.join.json_array.json_arrayagg.json_exists.json_object.json_objectagg.json_query.json_table.json_table_primitive.json_value.lag.language.large.last_value.lateral.lead.leading.left.like.like_regex.listagg.ln.local.localtime.localtimestamp.log.log10.lower.match.match_number.match_recognize.matches.max.member.merge.method.min.minute.mod.modifies.module.month.multiset.national.natural.nchar.nclob.new.no.none.normalize.not.nth_value.ntile.null.nullif.numeric.octet_length.occurrences_regex.of.offset.old.omit.on.one.only.open.or.order.out.outer.over.overlaps.overlay.parameter.partition.pattern.per.percent.percent_rank.percentile_cont.percentile_disc.period.portion.position.position_regex.power.precedes.precision.prepare.primary.procedure.ptf.range.rank.reads.real.recursive.ref.references.referencing.regr_avgx.regr_avgy.regr_count.regr_intercept.regr_r2.regr_slope.regr_sxx.regr_sxy.regr_syy.release.result.return.returns.revoke.right.rollback.rollup.row.row_number.rows.running.savepoint.scope.scroll.search.second.seek.select.sensitive.session_user.set.show.similar.sin.sinh.skip.smallint.some.specific.specifictype.sql.sqlexception.sqlstate.sqlwarning.sqrt.start.static.stddev_pop.stddev_samp.submultiset.subset.substring.substring_regex.succeeds.sum.symmetric.system.system_time.system_user.table.tablesample.tan.tanh.then.time.timestamp.timezone_hour.timezone_minute.to.trailing.translate.translate_regex.translation.treat.trigger.trim.trim_array.true.truncate.uescape.union.unique.unknown.unnest.update.upper.user.using.value.values.value_of.var_pop.var_samp.varbinary.varchar.varying.versioning.when.whenever.where.width_bucket.window.with.within.without.year`.split(`.`),u=`abs.acos.array_agg.asin.atan.avg.cast.ceil.ceiling.coalesce.corr.cos.cosh.count.covar_pop.covar_samp.cume_dist.dense_rank.deref.element.exp.extract.first_value.floor.json_array.json_arrayagg.json_exists.json_object.json_objectagg.json_query.json_table.json_table_primitive.json_value.lag.last_value.lead.listagg.ln.log.log10.lower.max.min.mod.nth_value.ntile.nullif.percent_rank.percentile_cont.percentile_disc.position.position_regex.power.rank.regr_avgx.regr_avgy.regr_count.regr_intercept.regr_r2.regr_slope.regr_sxx.regr_sxy.regr_syy.row_number.sin.sinh.sqrt.stddev_pop.stddev_samp.substring.substring_regex.sum.tan.tanh.translate.translate_regex.treat.trim.trim_array.unnest.upper.value_of.var_pop.var_samp.width_bucket`.split(`.`),d=[`current_catalog`,`current_date`,`current_default_transform_group`,`current_path`,`current_role`,`current_schema`,`current_transform_group_for_type`,`current_user`,`session_user`,`system_time`,`system_user`,`current_time`,`localtime`,`current_timestamp`,`localtimestamp`],f=[`create table`,`insert into`,`primary key`,`foreign key`,`not null`,`alter table`,`add constraint`,`grouping sets`,`on overflow`,`character set`,`respect nulls`,`ignore nulls`,`nulls first`,`nulls last`,`depth first`,`breadth first`],p=u,m=[...l,...c].filter(e=>!u.includes(e)),h={scope:`variable`,match:/@[a-z0-9][a-z0-9_]*/},g={scope:`operator`,match:/[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?/,relevance:0},_={match:t.concat(/\b/,t.either(...p),/\s*\(/),relevance:0,keywords:{built_in:p}};function v(e){return t.concat(/\b/,t.either(...e.map(e=>e.replace(/\s+/,`\\s+`))),/\b/)}let y={scope:`keyword`,match:v(f),relevance:0};function b(e,{exceptions:t,when:n}={}){let r=n;return t||=[],e.map(e=>e.match(/\|\d+$/)||t.includes(e)?e:r(e)?`${e}|0`:e)}return{name:`SQL`,case_insensitive:!0,illegal:/[{}]|<\//,keywords:{$pattern:/\b[\w\.]+/,keyword:b(m,{when:e=>e.length<3}),literal:a,type:s,built_in:d},contains:[{scope:`type`,match:v(o)},y,_,h,r,i,e.C_NUMBER_MODE,e.C_BLOCK_COMMENT_MODE,n,g]}}function Ov(e){return e?typeof e==`string`?e:e.source:null}function kv(e){return Av(`(?=`,e,`)`)}function Av(...e){return e.map(e=>Ov(e)).join(``)}function jv(e){let t=e[e.length-1];return typeof t==`object`&&t.constructor===Object?(e.splice(e.length-1,1),t):{}}function Mv(...e){return`(`+(jv(e).capture?``:`?:`)+e.map(e=>Ov(e)).join(`|`)+`)`}let Nv=e=>Av(/\b/,e,/\w$/.test(e)?/\b/:/\B/),Pv=[`Protocol`,`Type`].map(Nv),Fv=[`init`,`self`].map(Nv),Iv=[`Any`,`Self`],Lv=[`actor`,`any`,`associatedtype`,`async`,`await`,/as\?/,/as!/,`as`,`borrowing`,`break`,`case`,`catch`,`class`,`consume`,`consuming`,`continue`,`convenience`,`copy`,`default`,`defer`,`deinit`,`didSet`,`distributed`,`do`,`dynamic`,`each`,`else`,`enum`,`extension`,`fallthrough`,/fileprivate\(set\)/,`fileprivate`,`final`,`for`,`func`,`get`,`guard`,`if`,`import`,`indirect`,`infix`,/init\?/,/init!/,`inout`,/internal\(set\)/,`internal`,`in`,`is`,`isolated`,`nonisolated`,`lazy`,`let`,`macro`,`mutating`,`nonmutating`,/open\(set\)/,`open`,`operator`,`optional`,`override`,`package`,`postfix`,`precedencegroup`,`prefix`,/private\(set\)/,`private`,`protocol`,/public\(set\)/,`public`,`repeat`,`required`,`rethrows`,`return`,`set`,`some`,`static`,`struct`,`subscript`,`super`,`switch`,`throws`,`throw`,/try\?/,/try!/,`try`,`typealias`,/unowned\(safe\)/,/unowned\(unsafe\)/,`unowned`,`var`,`weak`,`where`,`while`,`willSet`],Rv=[`false`,`nil`,`true`],zv=[`assignment`,`associativity`,`higherThan`,`left`,`lowerThan`,`none`,`right`],Bv=[`#colorLiteral`,`#column`,`#dsohandle`,`#else`,`#elseif`,`#endif`,`#error`,`#file`,`#fileID`,`#fileLiteral`,`#filePath`,`#function`,`#if`,`#imageLiteral`,`#keyPath`,`#line`,`#selector`,`#sourceLocation`,`#warning`],Vv=`abs.all.any.assert.assertionFailure.debugPrint.dump.fatalError.getVaList.isKnownUniquelyReferenced.max.min.numericCast.pointwiseMax.pointwiseMin.precondition.preconditionFailure.print.readLine.repeatElement.sequence.stride.swap.swift_unboxFromSwiftValueWithType.transcode.type.unsafeBitCast.unsafeDowncast.withExtendedLifetime.withUnsafeMutablePointer.withUnsafePointer.withVaList.withoutActuallyEscaping.zip`.split(`.`),Hv=Mv(/[/=\-+!*%<>&|^~?]/,/[\u00A1-\u00A7]/,/[\u00A9\u00AB]/,/[\u00AC\u00AE]/,/[\u00B0\u00B1]/,/[\u00B6\u00BB\u00BF\u00D7\u00F7]/,/[\u2016-\u2017]/,/[\u2020-\u2027]/,/[\u2030-\u203E]/,/[\u2041-\u2053]/,/[\u2055-\u205E]/,/[\u2190-\u23FF]/,/[\u2500-\u2775]/,/[\u2794-\u2BFF]/,/[\u2E00-\u2E7F]/,/[\u3001-\u3003]/,/[\u3008-\u3020]/,/[\u3030]/),Uv=Mv(Hv,/[\u0300-\u036F]/,/[\u1DC0-\u1DFF]/,/[\u20D0-\u20FF]/,/[\uFE00-\uFE0F]/,/[\uFE20-\uFE2F]/),Wv=Av(Hv,Uv,`*`),Gv=Mv(/[a-zA-Z_]/,/[\u00A8\u00AA\u00AD\u00AF\u00B2-\u00B5\u00B7-\u00BA]/,/[\u00BC-\u00BE\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF]/,/[\u0100-\u02FF\u0370-\u167F\u1681-\u180D\u180F-\u1DBF]/,/[\u1E00-\u1FFF]/,/[\u200B-\u200D\u202A-\u202E\u203F-\u2040\u2054\u2060-\u206F]/,/[\u2070-\u20CF\u2100-\u218F\u2460-\u24FF\u2776-\u2793]/,/[\u2C00-\u2DFF\u2E80-\u2FFF]/,/[\u3004-\u3007\u3021-\u302F\u3031-\u303F\u3040-\uD7FF]/,/[\uF900-\uFD3D\uFD40-\uFDCF\uFDF0-\uFE1F\uFE30-\uFE44]/,/[\uFE47-\uFEFE\uFF00-\uFFFD]/),Kv=Mv(Gv,/\d/,/[\u0300-\u036F\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F]/),qv=Av(Gv,Kv,`*`),Jv=Av(/[A-Z]/,Kv,`*`),Yv=[`attached`,`autoclosure`,Av(/convention\(/,Mv(`swift`,`block`,`c`),/\)/),`discardableResult`,`dynamicCallable`,`dynamicMemberLookup`,`escaping`,`freestanding`,`frozen`,`GKInspectable`,`IBAction`,`IBDesignable`,`IBInspectable`,`IBOutlet`,`IBSegueAction`,`inlinable`,`main`,`nonobjc`,`NSApplicationMain`,`NSCopying`,`NSManaged`,Av(/objc\(/,qv,/\)/),`objc`,`objcMembers`,`propertyWrapper`,`requires_stored_property_inits`,`resultBuilder`,`Sendable`,`testable`,`UIApplicationMain`,`unchecked`,`unknown`,`usableFromInline`,`warn_unqualified_access`],Xv=[`iOS`,`iOSApplicationExtension`,`macOS`,`macOSApplicationExtension`,`macCatalyst`,`macCatalystApplicationExtension`,`watchOS`,`watchOSApplicationExtension`,`tvOS`,`tvOSApplicationExtension`,`swift`];function Zv(e){let t={match:/\s+/,relevance:0},n=e.COMMENT(`/\\*`,`\\*/`,{contains:[`self`]}),r=[e.C_LINE_COMMENT_MODE,n],i={match:[/\./,Mv(...Pv,...Fv)],className:{2:`keyword`}},a={match:Av(/\./,Mv(...Lv)),relevance:0},o=Lv.filter(e=>typeof e==`string`).concat([`_|0`]),s={variants:[{className:`keyword`,match:Mv(...Lv.filter(e=>typeof e!=`string`).concat(Iv).map(Nv),...Fv)}]},c={$pattern:Mv(/\b\w+/,/#\w+/),keyword:o.concat(Bv),literal:Rv},l=[i,a,s],u=[{match:Av(/\./,Mv(...Vv)),relevance:0},{className:`built_in`,match:Av(/\b/,Mv(...Vv),/(?=\()/)}],d={match:/->/,relevance:0},f=[d,{className:`operator`,relevance:0,variants:[{match:Wv},{match:`\\.(\\.|${Uv})+`}]}],p=`([0-9]_*)+`,m=`([0-9a-fA-F]_*)+`,h={className:`number`,relevance:0,variants:[{match:`\\b(${p})(\\.(${p}))?([eE][+-]?(${p}))?\\b`},{match:`\\b0x(${m})(\\.(${m}))?([pP][+-]?(${p}))?\\b`},{match:/\b0o([0-7]_*)+\b/},{match:/\b0b([01]_*)+\b/}]},g=(e=``)=>({className:`subst`,variants:[{match:Av(/\\/,e,/[0\\tnr"']/)},{match:Av(/\\/,e,/u\{[0-9a-fA-F]{1,8}\}/)}]}),_=(e=``)=>({className:`subst`,match:Av(/\\/,e,/[\t ]*(?:[\r\n]|\r\n)/)}),v=(e=``)=>({className:`subst`,label:`interpol`,begin:Av(/\\/,e,/\(/),end:/\)/}),y=(e=``)=>({begin:Av(e,/"""/),end:Av(/"""/,e),contains:[g(e),_(e),v(e)]}),b=(e=``)=>({begin:Av(e,/"/),end:Av(/"/,e),contains:[g(e),v(e)]}),x={className:`string`,variants:[y(),y(`#`),y(`##`),y(`###`),b(),b(`#`),b(`##`),b(`###`)]},S=[e.BACKSLASH_ESCAPE,{begin:/\[/,end:/\]/,relevance:0,contains:[e.BACKSLASH_ESCAPE]}],C={begin:/\/[^\s](?=[^/\n]*\/)/,end:/\//,contains:S},w=e=>{let t=Av(e,/\//),n=Av(/\//,e);return{begin:t,end:n,contains:[...S,{scope:`comment`,begin:`#(?!.*${n})`,end:/$/}]}},T={scope:`regexp`,variants:[w(`###`),w(`##`),w(`#`),C]},E={match:Av(/`/,qv,/`/)},D=[E,{className:`variable`,match:/\$\d+/},{className:`variable`,match:`\\$${Kv}+`}],O=[{match:/(@|#(un)?)available/,scope:`keyword`,starts:{contains:[{begin:/\(/,end:/\)/,keywords:Xv,contains:[...f,h,x]}]}},{scope:`keyword`,match:Av(/@/,Mv(...Yv),kv(Mv(/\(/,/\s+/)))},{scope:`meta`,match:Av(/@/,qv)}],k={match:kv(/\b[A-Z]/),relevance:0,contains:[{className:`type`,match:Av(/(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)/,Kv,`+`)},{className:`type`,match:Jv,relevance:0},{match:/[?!]+/,relevance:0},{match:/\.\.\./,relevance:0},{match:Av(/\s+&\s+/,kv(Jv)),relevance:0}]},A={begin:/</,end:/>/,keywords:c,contains:[...r,...l,...O,d,k]};k.contains.push(A);let j={begin:/\(/,end:/\)/,relevance:0,keywords:c,contains:[`self`,{match:Av(qv,/\s*:/),keywords:`_|0`,relevance:0},...r,T,...l,...u,...f,h,x,...D,...O,k]},M={begin:/</,end:/>/,keywords:`repeat each`,contains:[...r,k]},N={begin:/\(/,end:/\)/,keywords:c,contains:[{begin:Mv(kv(Av(qv,/\s*:/)),kv(Av(qv,/\s+/,qv,/\s*:/))),end:/:/,relevance:0,contains:[{className:`keyword`,match:/\b_\b/},{className:`params`,match:qv}]},...r,...l,...f,h,x,...O,k,j],endsParent:!0,illegal:/["']/},P={match:[/(func|macro)/,/\s+/,Mv(E.match,qv,Wv)],className:{1:`keyword`,3:`title.function`},contains:[M,N,t],illegal:[/\[/,/%/]},F={match:[/\b(?:subscript|init[?!]?)/,/\s*(?=[<(])/],className:{1:`keyword`},contains:[M,N,t],illegal:/\[|%/},I={match:[/operator/,/\s+/,Wv],className:{1:`keyword`,3:`title`}},L={begin:[/precedencegroup/,/\s+/,Jv],className:{1:`keyword`,3:`title`},contains:[k],keywords:[...zv,...Rv],end:/}/},R={match:[/class\b/,/\s+/,/func\b/,/\s+/,/\b[A-Za-z_][A-Za-z0-9_]*\b/],scope:{1:`keyword`,3:`keyword`,5:`title.function`}},z={match:[/class\b/,/\s+/,/var\b/],scope:{1:`keyword`,3:`keyword`}},B={begin:[/(struct|protocol|class|extension|enum|actor)/,/\s+/,qv,/\s*/],beginScope:{1:`keyword`,3:`title.class`},keywords:c,contains:[M,...l,{begin:/:/,end:/\{/,keywords:c,contains:[{scope:`title.class.inherited`,match:Jv},...l],relevance:0}]};for(let e of x.variants){let t=e.contains.find(e=>e.label===`interpol`);t.keywords=c;let n=[...l,...u,...f,h,x,...D];t.contains=[...n,{begin:/\(/,end:/\)/,contains:[`self`,...n]}]}return{name:`Swift`,keywords:c,contains:[...r,P,F,R,z,B,I,L,{beginKeywords:`import`,end:/$/,contains:[...r],relevance:0},T,...l,...u,...f,h,x,...D,...O,k,j]}}let Qv=`[A-Za-z$_][0-9A-Za-z$_]*`,$v=`as.in.of.if.for.while.finally.var.new.function.do.return.void.else.break.catch.instanceof.with.throw.case.default.try.switch.continue.typeof.delete.let.yield.const.class.debugger.async.await.static.import.from.export.extends.using`.split(`.`),ey=[`true`,`false`,`null`,`undefined`,`NaN`,`Infinity`],ty=`Object.Function.Boolean.Symbol.Math.Date.Number.BigInt.String.RegExp.Array.Float32Array.Float64Array.Int8Array.Uint8Array.Uint8ClampedArray.Int16Array.Int32Array.Uint16Array.Uint32Array.BigInt64Array.BigUint64Array.Set.Map.WeakSet.WeakMap.ArrayBuffer.SharedArrayBuffer.Atomics.DataView.JSON.Promise.Generator.GeneratorFunction.AsyncFunction.Reflect.Proxy.Intl.WebAssembly`.split(`.`),ny=[`Error`,`EvalError`,`InternalError`,`RangeError`,`ReferenceError`,`SyntaxError`,`TypeError`,`URIError`],ry=[`setInterval`,`setTimeout`,`clearInterval`,`clearTimeout`,`require`,`exports`,`eval`,`isFinite`,`isNaN`,`parseFloat`,`parseInt`,`decodeURI`,`decodeURIComponent`,`encodeURI`,`encodeURIComponent`,`escape`,`unescape`],iy=[`arguments`,`this`,`super`,`console`,`window`,`document`,`localStorage`,`sessionStorage`,`module`,`global`],ay=[].concat(ry,ty,ny);function oy(e){let t=e.regex,n=(e,{after:t})=>{let n=`</`+e[0].slice(1);return e.input.indexOf(n,t)!==-1},r=Qv,i={begin:`<>`,end:`</>`},a=/<[A-Za-z0-9\\._:-]+\s*\/>/,o={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(e,t)=>{let r=e[0].length+e.index,i=e.input[r];if(i===`<`||i===`,`){t.ignoreMatch();return}i===`>`&&(n(e,{after:r})||t.ignoreMatch());let a,o=e.input.substring(r);((a=o.match(/^\s*=/))||(a=o.match(/^\s+extends\s+/))&&a.index===0)&&t.ignoreMatch()}},s={$pattern:Qv,keyword:$v,literal:ey,built_in:ay,"variable.language":iy},c=`[0-9](_?[0-9])*`,l=`\\.(${c})`,u=`0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*`,d={className:`number`,variants:[{begin:`(\\b(${u})((${l})|\\.)?|(${l}))[eE][+-]?(${c})\\b`},{begin:`\\b(${u})\\b((${l})\\b|\\.)?|(${l})\\b`},{begin:`\\b(0|[1-9](_?[0-9])*)n\\b`},{begin:`\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b`},{begin:`\\b0[bB][0-1](_?[0-1])*n?\\b`},{begin:`\\b0[oO][0-7](_?[0-7])*n?\\b`},{begin:`\\b0[0-7]+n?\\b`}],relevance:0},f={className:`subst`,begin:`\\$\\{`,end:`\\}`,keywords:s,contains:[]},p={begin:".?html`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`xml`}},m={begin:".?css`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`css`}},h={begin:".?gql`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`graphql`}},g={className:`string`,begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE,f]},_={className:`comment`,variants:[e.COMMENT(/\/\*\*(?!\/)/,`\\*/`,{relevance:0,contains:[{begin:`(?=@[A-Za-z]+)`,relevance:0,contains:[{className:`doctag`,begin:`@[A-Za-z]+`},{className:`type`,begin:`\\{`,end:`\\}`,excludeEnd:!0,excludeBegin:!0,relevance:0},{className:`variable`,begin:r+`(?=\\s*(-)|$)`,endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE]},v=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,{match:/\$\d+/},d];f.contains=v.concat({begin:/\{/,end:/\}/,keywords:s,contains:[`self`].concat(v)});let y=[].concat(_,f.contains),b=y.concat([{begin:/(\s*)\(/,end:/\)/,keywords:s,contains:[`self`].concat(y)}]),x={className:`params`,begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b},S={variants:[{match:[/class/,/\s+/,r,/\s+/,/extends/,/\s+/,t.concat(r,`(`,t.concat(/\./,r),`)*`)],scope:{1:`keyword`,3:`title.class`,5:`keyword`,7:`title.class.inherited`}},{match:[/class/,/\s+/,r],scope:{1:`keyword`,3:`title.class`}}]},C={relevance:0,match:t.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:`title.class`,keywords:{_:[...ty,...ny]}},w={label:`use_strict`,className:`meta`,relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},T={variants:[{match:[/function/,/\s+/,r,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:`keyword`,3:`title.function`},label:`func.def`,contains:[x],illegal:/%/},E={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:`variable.constant`};function D(e){return t.concat(`(?!`,e.join(`|`),`)`)}let O={match:t.concat(/\b/,D([...ry,`super`,`import`,`await`].map(e=>`${e}\\s*\\(`)),r,t.lookahead(/\s*\(/)),className:`title.function`,relevance:0},k={begin:t.concat(/\./,t.lookahead(t.concat(r,/(?![0-9A-Za-z$_(])/))),end:r,excludeBegin:!0,keywords:`prototype`,className:`property`,relevance:0},A={match:[/get|set/,/\s+/,r,/(?=\()/],className:{1:`keyword`,3:`title.function`},contains:[{begin:/\(\)/},x]},j=`(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|`+e.UNDERSCORE_IDENT_RE+`)\\s*=>`,M={match:[/const|var|let/,/\s+/,r,/\s*/,/=\s*/,/(async\s*)?/,t.lookahead(j)],keywords:`async`,className:{1:`keyword`,3:`title.function`},contains:[x]};return{name:`JavaScript`,aliases:[`js`,`jsx`,`mjs`,`cjs`],keywords:s,exports:{PARAMS_CONTAINS:b,CLASS_REFERENCE:C},illegal:/#(?![$_A-Za-z])/,contains:[e.SHEBANG({label:`shebang`,binary:`node`,relevance:5}),w,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,_,{match:/\$\d+/},d,C,{scope:`attr`,match:r+t.lookahead(`:`),relevance:0},M,{begin:`(`+e.RE_STARTERS_RE+`|\\b(case|return|throw)\\b)\\s*`,keywords:`return throw case`,relevance:0,contains:[_,e.REGEXP_MODE,{className:`function`,begin:j,returnBegin:!0,end:`\\s*=>`,contains:[{className:`params`,variants:[{begin:e.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:i.begin,end:i.end},{match:a},{begin:o.begin,"on:begin":o.isTrulyOpeningTag,end:o.end}],subLanguage:`xml`,contains:[{begin:o.begin,end:o.end,skip:!0,contains:[`self`]}]}]},T,{beginKeywords:`while if switch catch for`},{begin:`\\b(?!function)`+e.UNDERSCORE_IDENT_RE+`\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{`,returnBegin:!0,label:`func.def`,contains:[x,e.inherit(e.TITLE_MODE,{begin:r,className:`title.function`})]},{match:/\.\.\./,relevance:0},k,{match:`\\$`+r,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:`title.function`},contains:[x]},O,E,S,A,{match:/\$[(.]/}]}}function sy(e){let t=e.regex,n=oy(e),r=Qv,i=[`any`,`void`,`number`,`boolean`,`string`,`object`,`never`,`symbol`,`bigint`,`unknown`],a={begin:[/namespace/,/\s+/,e.IDENT_RE],beginScope:{1:`keyword`,3:`title.class`}},o={beginKeywords:`interface`,end:/\{/,excludeEnd:!0,keywords:{keyword:`interface extends`,built_in:i},contains:[n.exports.CLASS_REFERENCE]},s={className:`meta`,relevance:10,begin:/^\s*['"]use strict['"]/},c={$pattern:Qv,keyword:$v.concat([`type`,`interface`,`public`,`private`,`protected`,`implements`,`declare`,`abstract`,`readonly`,`enum`,`override`,`satisfies`]),literal:ey,built_in:ay.concat(i),"variable.language":iy},l={className:`meta`,begin:`@`+r},u=(e,t,n)=>{let r=e.contains.findIndex(e=>e.label===t);if(r===-1)throw Error(`can not find mode to replace`);e.contains.splice(r,1,n)};Object.assign(n.keywords,c),n.exports.PARAMS_CONTAINS.push(l);let d=n.contains.find(e=>e.scope===`attr`),f=Object.assign({},d,{match:t.concat(r,t.lookahead(/\s*\?:/))});n.exports.PARAMS_CONTAINS.push([n.exports.CLASS_REFERENCE,d,f]),n.contains=n.contains.concat([l,a,o,f]),u(n,`shebang`,e.SHEBANG()),u(n,`use_strict`,s);let p=n.contains.find(e=>e.label===`func.def`);return p.relevance=0,Object.assign(n,{name:`TypeScript`,aliases:[`ts`,`tsx`,`mts`,`cts`]}),n}function cy(e){let t=e.regex,n={className:`string`,begin:/"(""|[^/n])"C\b/},r={className:`string`,begin:/"/,end:/"/,illegal:/\n/,contains:[{begin:/""/}]},i=/\d{1,2}\/\d{1,2}\/\d{4}/,a=/\d{4}-\d{1,2}-\d{1,2}/,o=/(\d|1[012])(:\d+){0,2} *(AM|PM)/,s=/\d{1,2}(:\d{1,2}){1,2}/,c={className:`literal`,variants:[{begin:t.concat(/# */,t.either(a,i),/ *#/)},{begin:t.concat(/# */,s,/ *#/)},{begin:t.concat(/# */,o,/ *#/)},{begin:t.concat(/# */,t.either(a,i),/ +/,t.either(o,s),/ *#/)}]},l={className:`number`,relevance:0,variants:[{begin:/\b\d[\d_]*((\.[\d_]+(E[+-]?[\d_]+)?)|(E[+-]?[\d_]+))[RFD@!#]?/},{begin:/\b\d[\d_]*((U?[SIL])|[%&])?/},{begin:/&H[\dA-F_]+((U?[SIL])|[%&])?/},{begin:/&O[0-7_]+((U?[SIL])|[%&])?/},{begin:/&B[01_]+((U?[SIL])|[%&])?/}]},u={className:`label`,begin:/^\w+:/},d=e.COMMENT(/'''/,/$/,{contains:[{className:`doctag`,begin:/<\/?/,end:/>/}]}),f=e.COMMENT(null,/$/,{variants:[{begin:/'/},{begin:/([\t ]|^)REM(?=\s)/}]});return{name:`Visual Basic .NET`,aliases:[`vb`],case_insensitive:!0,classNameAliases:{label:`symbol`},keywords:{keyword:`addhandler alias aggregate ansi as async assembly auto binary by byref byval call case catch class compare const continue custom declare default delegate dim distinct do each equals else elseif end enum erase error event exit explicit finally for friend from function get global goto group handles if implements imports in inherits interface into iterator join key let lib loop me mid module mustinherit mustoverride mybase myclass namespace narrowing new next notinheritable notoverridable of off on operator option optional order overloads overridable overrides paramarray partial preserve private property protected public raiseevent readonly redim removehandler resume return select set shadows shared skip static step stop structure strict sub synclock take text then throw to try unicode until using when where while widening with withevents writeonly yield`,built_in:`addressof and andalso await directcast gettype getxmlnamespace is isfalse isnot istrue like mod nameof new not or orelse trycast typeof xor cbool cbyte cchar cdate cdbl cdec cint clng cobj csbyte cshort csng cstr cuint culng cushort`,type:`boolean byte char date decimal double integer long object sbyte short single string uinteger ulong ushort`,literal:`true false nothing`},illegal:`//|\\{|\\}|endif|gosub|variant|wend|^\\$ `,contains:[n,r,c,l,u,d,f,{className:`meta`,begin:/[\t ]*#(const|disable|else|elseif|enable|end|externalsource|if|region)\b/,end:/$/,keywords:{keyword:`const disable else elseif enable end externalsource if region then`},contains:[f]}]}}function ly(e){e.regex;let t=e.COMMENT(/\(;/,/;\)/);return t.contains.push(`self`),{name:`WebAssembly`,keywords:{$pattern:/[\w.]+/,keyword:`anyfunc,block,br,br_if,br_table,call,call_indirect,data,drop,elem,else,end,export,func,global.get,global.set,local.get,local.set,local.tee,get_global,get_local,global,if,import,local,loop,memory,memory.grow,memory.size,module,mut,nop,offset,param,result,return,select,set_global,set_local,start,table,tee_local,then,type,unreachable`.split(`,`)},contains:[e.COMMENT(/;;/,/$/),t,{match:[/(?:offset|align)/,/\s*/,/=/],className:{1:`keyword`,3:`operator`}},{className:`variable`,begin:/\$[\w_]+/},{match:/(\((?!;)|\))+/,className:`punctuation`,relevance:0},{begin:[/(?:func|call|call_indirect)/,/\s+/,/\$[^\s)]+/],className:{1:`keyword`,3:`title.function`}},e.QUOTE_STRING_MODE,{match:/(i32|i64|f32|f64)(?!\.)/,className:`type`},{className:`keyword`,match:/\b(f32|f64|i32|i64)(?:\.(?:abs|add|and|ceil|clz|const|convert_[su]\/i(?:32|64)|copysign|ctz|demote\/f64|div(?:_[su])?|eqz?|extend_[su]\/i32|floor|ge(?:_[su])?|gt(?:_[su])?|le(?:_[su])?|load(?:(?:8|16|32)_[su])?|lt(?:_[su])?|max|min|mul|nearest|neg?|or|popcnt|promote\/f32|reinterpret\/[fi](?:32|64)|rem_[su]|rot[lr]|shl|shr_[su]|store(?:8|16|32)?|sqrt|sub|trunc(?:_[su]\/f(?:32|64))?|wrap\/i64|xor))\b/},{className:`number`,relevance:0,match:/[+-]?\b(?:\d(?:_?\d)*(?:\.\d(?:_?\d)*)?(?:[eE][+-]?\d(?:_?\d)*)?|0x[\da-fA-F](?:_?[\da-fA-F])*(?:\.[\da-fA-F](?:_?[\da-fA-D])*)?(?:[pP][+-]?\d(?:_?\d)*)?)\b|\binf\b|\bnan(?::0x[\da-fA-F](?:_?[\da-fA-D])*)?\b/}]}}function uy(e){let t=e.regex,n=t.concat(/[\p{L}_]/u,t.optional(/[\p{L}0-9_.-]*:/u),/[\p{L}0-9_.-]*/u),r=/[\p{L}0-9._:-]+/u,i={className:`symbol`,begin:/&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/},a={begin:/\s/,contains:[{className:`keyword`,begin:/#?[a-z_][a-z1-9_-]+/,illegal:/\n/}]},o=e.inherit(a,{begin:/\(/,end:/\)/}),s=e.inherit(e.APOS_STRING_MODE,{className:`string`}),c=e.inherit(e.QUOTE_STRING_MODE,{className:`string`}),l={endsWithParent:!0,illegal:/</,relevance:0,contains:[{className:`attr`,begin:r,relevance:0},{begin:/=\s*/,relevance:0,contains:[{className:`string`,endsParent:!0,variants:[{begin:/"/,end:/"/,contains:[i]},{begin:/'/,end:/'/,contains:[i]},{begin:/[^\s"'=<>`]+/}]}]}]};return{name:`HTML, XML`,aliases:[`html`,`xhtml`,`rss`,`atom`,`xjb`,`xsd`,`xsl`,`plist`,`wsf`,`svg`],case_insensitive:!0,unicodeRegex:!0,contains:[{className:`meta`,begin:/<![a-z]/,end:/>/,relevance:10,contains:[a,c,s,o,{begin:/\[/,end:/\]/,contains:[{className:`meta`,begin:/<![a-z]/,end:/>/,contains:[a,o,c,s]}]}]},e.COMMENT(/<!--/,/-->/,{relevance:10}),{begin:/<!\[CDATA\[/,end:/\]\]>/,relevance:10},i,{className:`meta`,end:/\?>/,variants:[{begin:/<\?xml/,relevance:10,contains:[c]},{begin:/<\?[a-z][a-z0-9]+/}]},{className:`tag`,begin:/<style(?=\s|>)/,end:/>/,keywords:{name:`style`},contains:[l],starts:{end:/<\/style>/,returnEnd:!0,subLanguage:[`css`,`xml`]}},{className:`tag`,begin:/<script(?=\s|>)/,end:/>/,keywords:{name:`script`},contains:[l],starts:{end:/<\/script>/,returnEnd:!0,subLanguage:[`javascript`,`handlebars`,`xml`]}},{className:`tag`,begin:/<>|<\/>/},{className:`tag`,begin:t.concat(/</,t.lookahead(t.concat(n,t.either(/\/>/,/>/,/\s/)))),end:/\/?>/,contains:[{className:`name`,begin:n,relevance:0,starts:l}]},{className:`tag`,begin:t.concat(/<\//,t.lookahead(t.concat(n,/>/))),contains:[{className:`name`,begin:n,relevance:0},{begin:/>/,relevance:0,endsParent:!0}]}]}}function dy(e){let t=`true false yes no null`,n=`[\\w#;/?:@&=+$,.~*'()[\\]]+`,r={className:`attr`,variants:[{begin:/[\w*@][\w*@ :()\./-]*:(?=[ \t]|$)/},{begin:/"[\w*@][\w*@ :()\./-]*":(?=[ \t]|$)/},{begin:/'[\w*@][\w*@ :()\./-]*':(?=[ \t]|$)/}]},i={className:`template-variable`,variants:[{begin:/\{\{/,end:/\}\}/},{begin:/%\{/,end:/\}/}]},a={className:`string`,relevance:0,begin:/'/,end:/'/,contains:[{match:/''/,scope:`char.escape`,relevance:0}]},o={className:`string`,relevance:0,variants:[{begin:/"/,end:/"/},{begin:/\S+/}],contains:[e.BACKSLASH_ESCAPE,i]},s=e.inherit(o,{variants:[{begin:/'/,end:/'/,contains:[{begin:/''/,relevance:0}]},{begin:/"/,end:/"/},{begin:/[^\s,{}[\]]+/}]}),c={className:`number`,begin:`\\b[0-9]{4}(-[0-9][0-9]){0,2}([Tt \\t][0-9][0-9]?(:[0-9][0-9]){2})?(\\.[0-9]*)?([ \\t])*(Z|[-+][0-9][0-9]?(:[0-9][0-9])?)?\\b`},l={end:`,`,endsWithParent:!0,excludeEnd:!0,keywords:t,relevance:0},u={begin:/\{/,end:/\}/,contains:[l],illegal:`\\n`,relevance:0},d={begin:`\\[`,end:`\\]`,contains:[l],illegal:`\\n`,relevance:0},f=[r,{className:`meta`,begin:`^---\\s*$`,relevance:10},{className:`string`,begin:`[\\|>]([1-9]?[+-])?[ ]*\\n( +)[^ ][^\\n]*\\n(\\2[^\\n]+\\n?)*`},{begin:`<%[%=-]?`,end:`[%-]?%>`,subLanguage:`ruby`,excludeBegin:!0,excludeEnd:!0,relevance:0},{className:`type`,begin:`!\\w+!`+n},{className:`type`,begin:`!<`+n+`>`},{className:`type`,begin:`!`+n},{className:`type`,begin:`!!`+n},{className:`meta`,begin:`&`+e.UNDERSCORE_IDENT_RE+`$`},{className:`meta`,begin:`\\*`+e.UNDERSCORE_IDENT_RE+`$`},{className:`bullet`,begin:`-(?=[ ]|$)`,relevance:0},e.HASH_COMMENT_MODE,{beginKeywords:t,keywords:{literal:t}},c,{className:`number`,begin:e.C_NUMBER_RE+`\\b`,relevance:0},u,d,a,o],p=[...f];return p.pop(),p.push(s),l.contains=p,{name:`YAML`,case_insensitive:!0,aliases:[`yml`],contains:f}}let fy={arduino:c0,bash:l0,c:u0,cpp:d0,csharp:f0,css:x0,diff:S0,go:C0,graphql:w0,ini:T0,java:j0,javascript:B0,json:H0,kotlin:q0,less:rv,lua:iv,makefile:av,markdown:ov,objectivec:sv,perl:cv,php:lv,"php-template":uv,plaintext:dv,python:fv,"python-repl":pv,r:mv,ruby:hv,rust:gv,scss:Tv,shell:Ev,sql:Dv,swift:Zv,typescript:sy,vbnet:cy,wasm:ly,xml:uy,yaml:dy};var py=d(l(((e,t)=>{function n(e){return e instanceof Map?e.clear=e.delete=e.set=function(){throw Error(`map is read-only`)}:e instanceof Set&&(e.add=e.clear=e.delete=function(){throw Error(`set is read-only`)}),Object.freeze(e),Object.getOwnPropertyNames(e).forEach(t=>{let r=e[t],i=typeof r;i!==`object`&&i!==`function`||Object.isFrozen(r)||n(r)}),e}var r=class{constructor(e){e.data===void 0&&(e.data={}),this.data=e.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}};function i(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#x27;`)}function a(e,...t){let n=Object.create(null);for(let t in e)n[t]=e[t];return t.forEach(function(e){for(let t in e)n[t]=e[t]}),n}let o=e=>!!e.scope,s=(e,{prefix:t})=>{if(e.startsWith(`language:`))return e.replace(`language:`,`language-`);if(e.includes(`.`)){let n=e.split(`.`);return[`${t}${n.shift()}`,...n.map((e,t)=>`${e}${`_`.repeat(t+1)}`)].join(` `)}return`${t}${e}`};var c=class{constructor(e,t){this.buffer=``,this.classPrefix=t.classPrefix,e.walk(this)}addText(e){this.buffer+=i(e)}openNode(e){if(!o(e))return;let t=s(e.scope,{prefix:this.classPrefix});this.span(t)}closeNode(e){o(e)&&(this.buffer+=`</span>`)}value(){return this.buffer}span(e){this.buffer+=`<span class="${e}">`}};let l=(e={})=>{let t={children:[]};return Object.assign(t,e),t};var u=class e{constructor(){this.rootNode=l(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(e){this.top.children.push(e)}openNode(e){let t=l({scope:e});this.add(t),this.stack.push(t)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(e){return this.constructor._walk(e,this.rootNode)}static _walk(e,t){return typeof t==`string`?e.addText(t):t.children&&(e.openNode(t),t.children.forEach(t=>this._walk(e,t)),e.closeNode(t)),e}static _collapse(t){typeof t!=`string`&&t.children&&(t.children.every(e=>typeof e==`string`)?t.children=[t.children.join(``)]:t.children.forEach(t=>{e._collapse(t)}))}},d=class extends u{constructor(e){super(),this.options=e}addText(e){e!==``&&this.add(e)}startScope(e){this.openNode(e)}endScope(){this.closeNode()}__addSublanguage(e,t){let n=e.root;t&&(n.scope=`language:${t}`),this.add(n)}toHTML(){return new c(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}};function f(e){return e?typeof e==`string`?e:e.source:null}function p(e){return g(`(?=`,e,`)`)}function m(e){return g(`(?:`,e,`)*`)}function h(e){return g(`(?:`,e,`)?`)}function g(...e){return e.map(e=>f(e)).join(``)}function _(e){let t=e[e.length-1];return typeof t==`object`&&t.constructor===Object?(e.splice(e.length-1,1),t):{}}function v(...e){return`(`+(_(e).capture?``:`?:`)+e.map(e=>f(e)).join(`|`)+`)`}function y(e){return RegExp(e.toString()+`|`).exec(``).length-1}function b(e,t){let n=e&&e.exec(t);return n&&n.index===0}let x=/\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;function S(e,{joinWith:t}){let n=0;return e.map(e=>{n+=1;let t=n,r=f(e),i=``;for(;r.length>0;){let e=x.exec(r);if(!e){i+=r;break}i+=r.substring(0,e.index),r=r.substring(e.index+e[0].length),e[0][0]===`\\`&&e[1]?i+=`\\`+String(Number(e[1])+t):(i+=e[0],e[0]===`(`&&n++)}return i}).map(e=>`(${e})`).join(t)}let C=/\b\B/,w=`[a-zA-Z]\\w*`,T=`[a-zA-Z_]\\w*`,E=`\\b\\d+(\\.\\d+)?`,D=`(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)`,O=`\\b(0b[01]+)`,k=(e={})=>{let t=/^#![ ]*\//;return e.binary&&(e.begin=g(t,/.*\b/,e.binary,/\b.*/)),a({scope:`meta`,begin:t,end:/$/,relevance:0,"on:begin":(e,t)=>{e.index!==0&&t.ignoreMatch()}},e)},A={begin:`\\\\[\\s\\S]`,relevance:0},j={scope:`string`,begin:`'`,end:`'`,illegal:`\\n`,contains:[A]},M={scope:`string`,begin:`"`,end:`"`,illegal:`\\n`,contains:[A]},N={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},P=function(e,t,n={}){let r=a({scope:`comment`,begin:e,end:t,contains:[]},n);r.contains.push({scope:`doctag`,begin:`[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)`,end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});let i=v(`I`,`a`,`is`,`so`,`us`,`to`,`at`,`if`,`in`,`it`,`on`,/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return r.contains.push({begin:g(/[ ]+/,`(`,i,/[.]?[:]?([.][ ]|[ ])/,`){3}`)}),r},F=P(`//`,`$`),I=P(`/\\*`,`\\*/`),L=P(`#`,`$`);var R=Object.freeze({__proto__:null,APOS_STRING_MODE:j,BACKSLASH_ESCAPE:A,BINARY_NUMBER_MODE:{scope:`number`,begin:O,relevance:0},BINARY_NUMBER_RE:O,COMMENT:P,C_BLOCK_COMMENT_MODE:I,C_LINE_COMMENT_MODE:F,C_NUMBER_MODE:{scope:`number`,begin:D,relevance:0},C_NUMBER_RE:D,END_SAME_AS_BEGIN:function(e){return Object.assign(e,{"on:begin":(e,t)=>{t.data._beginMatch=e[1]},"on:end":(e,t)=>{t.data._beginMatch!==e[1]&&t.ignoreMatch()}})},HASH_COMMENT_MODE:L,IDENT_RE:w,MATCH_NOTHING_RE:C,METHOD_GUARD:{begin:`\\.\\s*[a-zA-Z_]\\w*`,relevance:0},NUMBER_MODE:{scope:`number`,begin:E,relevance:0},NUMBER_RE:E,PHRASAL_WORDS_MODE:N,QUOTE_STRING_MODE:M,REGEXP_MODE:{scope:`regexp`,begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[A,{begin:/\[/,end:/\]/,relevance:0,contains:[A]}]},RE_STARTERS_RE:`!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~`,SHEBANG:k,TITLE_MODE:{scope:`title`,begin:w,relevance:0},UNDERSCORE_IDENT_RE:T,UNDERSCORE_TITLE_MODE:{scope:`title`,begin:T,relevance:0}});function z(e,t){e.input[e.index-1]===`.`&&t.ignoreMatch()}function B(e,t){e.className!==void 0&&(e.scope=e.className,delete e.className)}function V(e,t){t&&e.beginKeywords&&(e.begin=`\\b(`+e.beginKeywords.split(` `).join(`|`)+`)(?!\\.)(?=\\b|\\s)`,e.__beforeBegin=z,e.keywords=e.keywords||e.beginKeywords,delete e.beginKeywords,e.relevance===void 0&&(e.relevance=0))}function ee(e,t){Array.isArray(e.illegal)&&(e.illegal=v(...e.illegal))}function te(e,t){if(e.match){if(e.begin||e.end)throw Error(`begin & end are not supported with match`);e.begin=e.match,delete e.match}}function ne(e,t){e.relevance===void 0&&(e.relevance=1)}let re=(e,t)=>{if(!e.beforeMatch)return;if(e.starts)throw Error(`beforeMatch cannot be used with starts`);let n=Object.assign({},e);Object.keys(e).forEach(t=>{delete e[t]}),e.keywords=n.keywords,e.begin=g(n.beforeMatch,p(n.begin)),e.starts={relevance:0,contains:[Object.assign(n,{endsParent:!0})]},e.relevance=0,delete n.beforeMatch},H=[`of`,`and`,`for`,`in`,`not`,`or`,`if`,`then`,`parent`,`list`,`value`];function ie(e,t,n=`keyword`){let r=Object.create(null);return typeof e==`string`?i(n,e.split(` `)):Array.isArray(e)?i(n,e):Object.keys(e).forEach(function(n){Object.assign(r,ie(e[n],t,n))}),r;function i(e,n){t&&(n=n.map(e=>e.toLowerCase())),n.forEach(function(t){let n=t.split(`|`);r[n[0]]=[e,ae(n[0],n[1])]})}}function ae(e,t){return t?Number(t):+!oe(e)}function oe(e){return H.includes(e.toLowerCase())}let se={},ce=e=>{console.error(e)},le=(e,...t)=>{console.log(`WARN: ${e}`,...t)},ue=(e,t)=>{se[`${e}/${t}`]||(console.log(`Deprecated as of ${e}. ${t}`),se[`${e}/${t}`]=!0)},de=Error();function fe(e,t,{key:n}){let r=0,i=e[n],a={},o={};for(let e=1;e<=t.length;e++)o[e+r]=i[e],a[e+r]=!0,r+=y(t[e-1]);e[n]=o,e[n]._emit=a,e[n]._multi=!0}function pe(e){if(Array.isArray(e.begin)){if(e.skip||e.excludeBegin||e.returnBegin)throw ce(`skip, excludeBegin, returnBegin not compatible with beginScope: {}`),de;if(typeof e.beginScope!=`object`||e.beginScope===null)throw ce(`beginScope must be object`),de;fe(e,e.begin,{key:`beginScope`}),e.begin=S(e.begin,{joinWith:``})}}function me(e){if(Array.isArray(e.end)){if(e.skip||e.excludeEnd||e.returnEnd)throw ce(`skip, excludeEnd, returnEnd not compatible with endScope: {}`),de;if(typeof e.endScope!=`object`||e.endScope===null)throw ce(`endScope must be object`),de;fe(e,e.end,{key:`endScope`}),e.end=S(e.end,{joinWith:``})}}function he(e){e.scope&&typeof e.scope==`object`&&e.scope!==null&&(e.beginScope=e.scope,delete e.scope)}function ge(e){he(e),typeof e.beginScope==`string`&&(e.beginScope={_wrap:e.beginScope}),typeof e.endScope==`string`&&(e.endScope={_wrap:e.endScope}),pe(e),me(e)}function _e(e){function t(t,n){return new RegExp(f(t),`m`+(e.case_insensitive?`i`:``)+(e.unicodeRegex?`u`:``)+(n?`g`:``))}class n{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(e,t){t.position=this.position++,this.matchIndexes[this.matchAt]=t,this.regexes.push([t,e]),this.matchAt+=y(e)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);let e=this.regexes.map(e=>e[1]);this.matcherRe=t(S(e,{joinWith:`|`}),!0),this.lastIndex=0}exec(e){this.matcherRe.lastIndex=this.lastIndex;let t=this.matcherRe.exec(e);if(!t)return null;let n=t.findIndex((e,t)=>t>0&&e!==void 0),r=this.matchIndexes[n];return t.splice(0,n),Object.assign(t,r)}}class r{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(e){if(this.multiRegexes[e])return this.multiRegexes[e];let t=new n;return this.rules.slice(e).forEach(([e,n])=>t.addRule(e,n)),t.compile(),this.multiRegexes[e]=t,t}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(e,t){this.rules.push([e,t]),t.type===`begin`&&this.count++}exec(e){let t=this.getMatcher(this.regexIndex);t.lastIndex=this.lastIndex;let n=t.exec(e);if(this.resumingScanAtSamePosition()&&!(n&&n.index===this.lastIndex)){let t=this.getMatcher(0);t.lastIndex=this.lastIndex+1,n=t.exec(e)}return n&&(this.regexIndex+=n.position+1,this.regexIndex===this.count&&this.considerAll()),n}}function i(e){let t=new r;return e.contains.forEach(e=>t.addRule(e.begin,{rule:e,type:`begin`})),e.terminatorEnd&&t.addRule(e.terminatorEnd,{type:`end`}),e.illegal&&t.addRule(e.illegal,{type:`illegal`}),t}function o(n,r){let a=n;if(n.isCompiled)return a;[B,te,ge,re].forEach(e=>e(n,r)),e.compilerExtensions.forEach(e=>e(n,r)),n.__beforeBegin=null,[V,ee,ne].forEach(e=>e(n,r)),n.isCompiled=!0;let s=null;return typeof n.keywords==`object`&&n.keywords.$pattern&&(n.keywords=Object.assign({},n.keywords),s=n.keywords.$pattern,delete n.keywords.$pattern),s||=/\w+/,n.keywords&&=ie(n.keywords,e.case_insensitive),a.keywordPatternRe=t(s,!0),r&&(n.begin||=/\B|\b/,a.beginRe=t(a.begin),!n.end&&!n.endsWithParent&&(n.end=/\B|\b/),n.end&&(a.endRe=t(a.end)),a.terminatorEnd=f(a.end)||``,n.endsWithParent&&r.terminatorEnd&&(a.terminatorEnd+=(n.end?`|`:``)+r.terminatorEnd)),n.illegal&&(a.illegalRe=t(n.illegal)),n.contains||=[],n.contains=[].concat(...n.contains.map(function(e){return ye(e===`self`?n:e)})),n.contains.forEach(function(e){o(e,a)}),n.starts&&o(n.starts,r),a.matcher=i(a),a}if(e.compilerExtensions||=[],e.contains&&e.contains.includes(`self`))throw Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return e.classNameAliases=a(e.classNameAliases||{}),o(e)}function ve(e){return e?e.endsWithParent||ve(e.starts):!1}function ye(e){return e.variants&&!e.cachedVariants&&(e.cachedVariants=e.variants.map(function(t){return a(e,{variants:null},t)})),e.cachedVariants?e.cachedVariants:ve(e)?a(e,{starts:e.starts?a(e.starts):null}):Object.isFrozen(e)?a(e):e}var be=`11.11.2`,xe=class extends Error{constructor(e,t){super(e),this.name=`HTMLInjectionError`,this.html=t}};let Se=i,Ce=a,we=Symbol(`nomatch`),Te=function(e){let t=Object.create(null),i=Object.create(null),a=[],o=!0,s=`Could not find the language '{}', did you forget to load/include a language module?`,c={disableAutodetect:!0,name:`Plain text`,contains:[]},l={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:`hljs-`,cssSelector:`pre code`,languages:null,__emitter:d};function u(e){return l.noHighlightRe.test(e)}function f(e){let t=e.className+` `;t+=e.parentNode?e.parentNode.className:``;let n=l.languageDetectRe.exec(t);if(n){let t=N(n[1]);return t||(le(s.replace(`{}`,n[1])),le(`Falling back to no-highlight mode for this block.`,e)),t?n[1]:`no-highlight`}return t.split(/\s+/).find(e=>u(e)||N(e))}function _(e,t,n){let r=``,i=``;typeof t==`object`?(r=e,n=t.ignoreIllegals,i=t.language):(ue(`10.7.0`,`highlight(lang, code, ...args) has been deprecated.`),ue(`10.7.0`,`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),i=e,r=t),n===void 0&&(n=!0);let a={code:r,language:i};B(`before:highlight`,a);let o=a.result?a.result:y(a.language,a.code,n);return o.code=a.code,B(`after:highlight`,o),o}function y(e,n,i,a){let c=Object.create(null);function u(e,t){return e.keywords[t]}function d(){if(!A.keywords){M.addText(P);return}let e=0;A.keywordPatternRe.lastIndex=0;let t=A.keywordPatternRe.exec(P),n=``;for(;t;){n+=P.substring(e,t.index);let r=D.case_insensitive?t[0].toLowerCase():t[0],i=u(A,r);if(i){let[e,a]=i;if(M.addText(n),n=``,c[r]=(c[r]||0)+1,c[r]<=7&&(F+=a),e.startsWith(`_`))n+=t[0];else{let n=D.classNameAliases[e]||e;m(t[0],n)}}else n+=t[0];e=A.keywordPatternRe.lastIndex,t=A.keywordPatternRe.exec(P)}n+=P.substring(e),M.addText(n)}function f(){if(P===``)return;let e=null;if(typeof A.subLanguage==`string`){if(!t[A.subLanguage]){M.addText(P);return}e=y(A.subLanguage,P,!0,j[A.subLanguage]),j[A.subLanguage]=e._top}else e=S(P,A.subLanguage.length?A.subLanguage:null);A.relevance>0&&(F+=e.relevance),M.__addSublanguage(e._emitter,e.language)}function p(){A.subLanguage==null?d():f(),P=``}function m(e,t){e!==``&&(M.startScope(t),M.addText(e),M.endScope())}function h(e,t){let n=1,r=t.length-1;for(;n<=r;){if(!e._emit[n]){n++;continue}let r=D.classNameAliases[e[n]]||e[n],i=t[n];r?m(i,r):(P=i,d(),P=``),n++}}function g(e,t){return e.scope&&typeof e.scope==`string`&&M.openNode(D.classNameAliases[e.scope]||e.scope),e.beginScope&&(e.beginScope._wrap?(m(P,D.classNameAliases[e.beginScope._wrap]||e.beginScope._wrap),P=``):e.beginScope._multi&&(h(e.beginScope,t),P=``)),A=Object.create(e,{parent:{value:A}}),A}function _(e,t,n){let i=b(e.endRe,n);if(i){if(e[`on:end`]){let n=new r(e);e[`on:end`](t,n),n.isMatchIgnored&&(i=!1)}if(i){for(;e.endsParent&&e.parent;)e=e.parent;return e}}if(e.endsWithParent)return _(e.parent,t,n)}function v(e){return A.matcher.regexIndex===0?(P+=e[0],1):(R=!0,0)}function x(e){let t=e[0],n=e.rule,i=new r(n),a=[n.__beforeBegin,n[`on:begin`]];for(let n of a)if(n&&(n(e,i),i.isMatchIgnored))return v(t);return n.skip?P+=t:(n.excludeBegin&&(P+=t),p(),!n.returnBegin&&!n.excludeBegin&&(P=t)),g(n,e),n.returnBegin?0:t.length}function C(e){let t=e[0],r=n.substring(e.index),i=_(A,e,r);if(!i)return we;let a=A;A.endScope&&A.endScope._wrap?(p(),m(t,A.endScope._wrap)):A.endScope&&A.endScope._multi?(p(),h(A.endScope,e)):a.skip?P+=t:(a.returnEnd||a.excludeEnd||(P+=t),p(),a.excludeEnd&&(P=t));do A.scope&&M.closeNode(),!A.skip&&!A.subLanguage&&(F+=A.relevance),A=A.parent;while(A!==i.parent);return i.starts&&g(i.starts,e),a.returnEnd?0:t.length}function w(){let e=[];for(let t=A;t!==D;t=t.parent)t.scope&&e.unshift(t.scope);e.forEach(e=>M.openNode(e))}let T={};function E(t,r){let a=r&&r[0];if(P+=t,a==null)return p(),0;if(T.type===`begin`&&r.type===`end`&&T.index===r.index&&a===``){if(P+=n.slice(r.index,r.index+1),!o){let t=Error(`0 width match regex (${e})`);throw t.languageName=e,t.badRule=T.rule,t}return 1}if(T=r,r.type===`begin`)return x(r);if(r.type===`illegal`&&!i){let e=Error(`Illegal lexeme "`+a+`" for mode "`+(A.scope||`<unnamed>`)+`"`);throw e.mode=A,e}if(r.type===`end`){let e=C(r);if(e!==we)return e}if(r.type===`illegal`&&a===``)return r.index===n.length||(P+=`
`),1;if(L>1e5&&L>r.index*3)throw Error(`potential infinite loop, way more iterations than matches`);return P+=a,a.length}let D=N(e);if(!D)throw ce(s.replace(`{}`,e)),Error(`Unknown language: "`+e+`"`);let O=_e(D),k=``,A=a||O,j={},M=new l.__emitter(l);w();let P=``,F=0,I=0,L=0,R=!1;try{if(D.__emitTokens)D.__emitTokens(n,M);else{for(A.matcher.considerAll();;){L++,R?R=!1:A.matcher.considerAll(),A.matcher.lastIndex=I;let e=A.matcher.exec(n);if(!e)break;let t=E(n.substring(I,e.index),e);I=e.index+t}E(n.substring(I))}return M.finalize(),k=M.toHTML(),{language:e,value:k,relevance:F,illegal:!1,_emitter:M,_top:A}}catch(t){if(t.message&&t.message.includes(`Illegal`))return{language:e,value:Se(n),illegal:!0,relevance:0,_illegalBy:{message:t.message,index:I,context:n.slice(I-100,I+100),mode:t.mode,resultSoFar:k},_emitter:M};if(o)return{language:e,value:Se(n),illegal:!1,relevance:0,errorRaised:t,_emitter:M,_top:A};throw t}}function x(e){let t={value:Se(e),illegal:!1,relevance:0,_top:c,_emitter:new l.__emitter(l)};return t._emitter.addText(e),t}function S(e,n){n=n||l.languages||Object.keys(t);let r=x(e),i=n.filter(N).filter(F).map(t=>y(t,e,!1));i.unshift(r);let[a,o]=i.sort((e,t)=>{if(e.relevance!==t.relevance)return t.relevance-e.relevance;if(e.language&&t.language){if(N(e.language).supersetOf===t.language)return 1;if(N(t.language).supersetOf===e.language)return-1}return 0}),s=a;return s.secondBest=o,s}function C(e,t,n){let r=t&&i[t]||n;e.classList.add(`hljs`),e.classList.add(`language-${r}`)}function w(e){let t=null,n=f(e);if(u(n))return;if(B(`before:highlightElement`,{el:e,language:n}),e.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",e);return}if(e.children.length>0&&(l.ignoreUnescapedHTML||(console.warn(`One of your code blocks includes unescaped HTML. This is a potentially serious security risk.`),console.warn(`https://github.com/highlightjs/highlight.js/wiki/security`),console.warn(`The element with unescaped HTML:`),console.warn(e)),l.throwUnescapedHTML))throw new xe(`One of your code blocks includes unescaped HTML.`,e.innerHTML);t=e;let r=t.textContent,i=n?_(r,{language:n,ignoreIllegals:!0}):S(r);e.innerHTML=i.value,e.dataset.highlighted=`yes`,C(e,n,i.language),e.result={language:i.language,re:i.relevance,relevance:i.relevance},i.secondBest&&(e.secondBest={language:i.secondBest.language,relevance:i.secondBest.relevance}),B(`after:highlightElement`,{el:e,result:i,text:r})}function T(e){l=Ce(l,e)}let E=()=>{k(),ue(`10.6.0`,`initHighlighting() deprecated.  Use highlightAll() now.`)};function D(){k(),ue(`10.6.0`,`initHighlightingOnLoad() deprecated.  Use highlightAll() now.`)}let O=!1;function k(){function e(){k()}document.readyState===`loading`?(O||window.addEventListener(`DOMContentLoaded`,e,!1),O=!0):document.querySelectorAll(l.cssSelector).forEach(w)}function A(n,r){let i=null;try{i=r(e)}catch(e){if(ce(`Language definition for '{}' could not be registered.`.replace(`{}`,n)),o)ce(e);else throw e;i=c}i.name||(i.name=n),t[n]=i,i.rawDefinition=r.bind(null,e),i.aliases&&P(i.aliases,{languageName:n})}function j(e){delete t[e];for(let t of Object.keys(i))i[t]===e&&delete i[t]}function M(){return Object.keys(t)}function N(e){return e=(e||``).toLowerCase(),t[e]||t[i[e]]}function P(e,{languageName:t}){typeof e==`string`&&(e=[e]),e.forEach(e=>{i[e.toLowerCase()]=t})}function F(e){let t=N(e);return t&&!t.disableAutodetect}function I(e){e[`before:highlightBlock`]&&!e[`before:highlightElement`]&&(e[`before:highlightElement`]=t=>{e[`before:highlightBlock`](Object.assign({block:t.el},t))}),e[`after:highlightBlock`]&&!e[`after:highlightElement`]&&(e[`after:highlightElement`]=t=>{e[`after:highlightBlock`](Object.assign({block:t.el},t))})}function L(e){I(e),a.push(e)}function z(e){let t=a.indexOf(e);t!==-1&&a.splice(t,1)}function B(e,t){let n=e;a.forEach(function(e){e[n]&&e[n](t)})}function V(e){return ue(`10.7.0`,`highlightBlock will be removed entirely in v12.0`),ue(`10.7.0`,`Please use highlightElement now.`),w(e)}Object.assign(e,{highlight:_,highlightAuto:S,highlightAll:k,highlightElement:w,highlightBlock:V,configure:T,initHighlighting:E,initHighlightingOnLoad:D,registerLanguage:A,unregisterLanguage:j,listLanguages:M,getLanguage:N,registerAliases:P,autoDetection:F,inherit:Ce,addPlugin:L,removePlugin:z}),e.debugMode=function(){o=!1},e.safeMode=function(){o=!0},e.versionString=be,e.regex={concat:g,lookahead:p,either:v,optional:h,anyNumberOfTimes:m};for(let e in R)typeof R[e]==`object`&&n(R[e]);return Object.assign(e,R),e},U=Te({});U.newInstance=()=>Te({}),t.exports=U,U.HighlightJS=U,U.default=U}))()).default;let my={};function hy(e){let t=py.newInstance();return e&&a(e),{highlight:n,highlightAuto:r,listLanguages:i,register:a,registerAlias:o,registered:s};function n(e,n,r){let i=r||my,a=typeof i.prefix==`string`?i.prefix:`hljs-`;if(!t.getLanguage(e))throw Error("Unknown language: `"+e+"` is not registered");t.configure({__emitter:gy,classPrefix:a});let o=t.highlight(n,{ignoreIllegals:!0,language:e});if(o.errorRaised)throw Error("Could not highlight with `Highlight.js`",{cause:o.errorRaised});let s=o._emitter.root,c=s.data;return c.language=o.language,c.relevance=o.relevance,s}function r(e,r){let a=(r||my).subset||i(),o=-1,s=0,c;for(;++o<a.length;){let i=a[o];if(!t.getLanguage(i))continue;let l=n(i,e,r);l.data&&l.data.relevance!==void 0&&l.data.relevance>s&&(s=l.data.relevance,c=l)}return c||{type:`root`,children:[],data:{language:void 0,relevance:s}}}function i(){return t.listLanguages()}function a(e,n){if(typeof e==`string`)t.registerLanguage(e,n);else{let n;for(n in e)Object.hasOwn(e,n)&&t.registerLanguage(n,e[n])}}function o(e,n){if(typeof e==`string`)t.registerAliases(typeof n==`string`?n:[...n],{languageName:e});else{let n;for(n in e)if(Object.hasOwn(e,n)){let r=e[n];t.registerAliases(typeof r==`string`?r:[...r],{languageName:n})}}}function s(e){return!!t.getLanguage(e)}}var gy=class{constructor(e){this.options=e,this.root={type:`root`,children:[],data:{language:void 0,relevance:0}},this.stack=[this.root]}addText(e){if(e===``)return;let t=this.stack[this.stack.length-1],n=t.children[t.children.length-1];n&&n.type===`text`?n.value+=e:t.children.push({type:`text`,value:e})}startScope(e){this.openNode(String(e))}endScope(){this.closeNode()}__addSublanguage(e,t){let n=this.stack[this.stack.length-1],r=e.root.children;t?n.children.push({type:`element`,tagName:`span`,properties:{className:[t]},children:r}):n.children.push(...r)}openNode(e){let t=this,n=e.split(`.`).map(function(e,n){return n?e+`_`.repeat(n):t.options.classPrefix+e}),r=this.stack[this.stack.length-1],i={type:`element`,tagName:`span`,properties:{className:n},children:[]};r.children.push(i),this.stack.push(i)}closeNode(){this.stack.pop()}finalize(){}toHTML(){return``}};let _y=hy(fy),vy=[{value:``,label:`Plain text`},{value:`typescript`,label:`TypeScript`},{value:`javascript`,label:`JavaScript`},{value:`python`,label:`Python`},{value:`java`,label:`Java`},{value:`go`,label:`Go`},{value:`rust`,label:`Rust`},{value:`c`,label:`C`},{value:`cpp`,label:`C++`},{value:`csharp`,label:`C#`},{value:`sql`,label:`SQL`},{value:`json`,label:`JSON`},{value:`yaml`,label:`YAML`},{value:`xml`,label:`HTML / XML`},{value:`css`,label:`CSS`},{value:`scss`,label:`SCSS`},{value:`less`,label:`Less`},{value:`bash`,label:`Bash`},{value:`shell`,label:`Shell`},{value:`markdown`,label:`Markdown`},{value:`diff`,label:`Diff`},{value:`php`,label:`PHP`},{value:`ruby`,label:`Ruby`},{value:`kotlin`,label:`Kotlin`},{value:`swift`,label:`Swift`},{value:`objectivec`,label:`Objective-C`},{value:`graphql`,label:`GraphQL`},{value:`ini`,label:`INI / TOML`},{value:`makefile`,label:`Makefile`},{value:`lua`,label:`Lua`},{value:`r`,label:`R`},{value:`perl`,label:`Perl`},{value:`vbnet`,label:`VB.NET`},{value:`wasm`,label:`WebAssembly`},{value:`arduino`,label:`Arduino`}],yy={ts:`typescript`,tsx:`typescript`,js:`javascript`,jsx:`javascript`,mjs:`javascript`,cjs:`javascript`,py:`python`,sh:`bash`,zsh:`bash`,yml:`yaml`,toml:`ini`,html:`xml`,htm:`xml`,svg:`xml`,md:`markdown`,cs:`csharp`,"c++":`cpp`,golang:`go`,rs:`rust`,rb:`ruby`,kt:`kotlin`,objc:`objectivec`,text:``,plaintext:``,plain:``},by=new Set(vy.map(e=>e.value));function xy(e){if(typeof e!=`string`)return``;let t=e.trim().toLowerCase();return t?t in yy?yy[t]:t:``}function Sy(e){try{let t=document.createElement(`textarea`);t.value=e,t.style.position=`fixed`,t.style.opacity=`0`,t.style.pointerEvents=`none`,document.body.appendChild(t),t.focus(),t.select();let n=document.execCommand(`copy`);return t.remove(),n}catch{return!1}}function Cy(e){return o0.extend({addKeyboardShortcuts(){return{...this.parent?.(),Tab:()=>this.editor.isActive(`codeBlock`)?this.editor.commands.insertContent(`  `):!1}},addNodeView(){return({node:t,editor:n,getPos:r})=>{let i=t,a=null,o=document.createElement(`div`);o.className=`mn-codeblock`,t.attrs.bgColor&&(o.dataset.bgColor=String(t.attrs.bgColor));let s=document.createElement(`div`);s.className=`mn-codeblock-bar`,s.contentEditable=`false`;let c=document.createElement(`select`);c.className=`mn-codeblock-lang`,c.setAttribute(`aria-label`,e()(`codeBlock.language`));for(let t of vy){let n=document.createElement(`option`);n.value=t.value,n.textContent=t.value===``?e()(`codeBlock.plainText`):t.label,c.appendChild(n)}let l=null,u=e=>{let t=xy(e);by.has(t)?(l&&=(l.remove(),null),c.value=t):(l||(l=document.createElement(`option`),c.appendChild(l)),l.value=t,l.textContent=String(e||t),c.value=t),o.dataset.language=t},d=document.createElement(`button`);d.type=`button`,d.className=`mn-codeblock-copy`,d.textContent=e()(`codeBlock.copy`);let f=document.createElement(`pre`);f.className=`mn-codeblock-pre`;let p=document.createElement(`code`),m=e=>{let t=xy(e);p.className=t?`hljs language-${t}`:`hljs`};return u(t.attrs.language),m(t.attrs.language),c.addEventListener(`change`,e=>{e.stopPropagation();let t=typeof r==`function`?r():void 0;if(typeof t!=`number`)return;let i=n.state.doc.nodeAt(t);if(!i)return;let a=c.value||null;n.view.dispatch(n.state.tr.setNodeMarkup(t,void 0,{...i.attrs,language:a}))}),d.addEventListener(`mousedown`,e=>{e.preventDefault(),e.stopPropagation()}),d.addEventListener(`click`,t=>{t.preventDefault(),t.stopPropagation();let n=i.textContent,r=()=>{a!==null&&window.clearTimeout(a),d.classList.add(`copied`),d.textContent=`✓ ${e()(`codeBlock.copied`)}`,a=window.setTimeout(()=>{a=null,d.classList.remove(`copied`),d.textContent=e()(`codeBlock.copy`)},1500)};navigator.clipboard&&typeof navigator.clipboard.writeText==`function`?navigator.clipboard.writeText(n).then(r).catch(()=>{Sy(n)&&r()}):Sy(n)&&r()}),f.appendChild(p),s.appendChild(c),s.appendChild(d),o.appendChild(s),o.appendChild(f),{dom:o,contentDOM:p,update(e){return e.type.name===`codeBlock`&&(i=e,u(e.attrs.language),m(e.attrs.language),e.attrs.bgColor?o.dataset.bgColor=String(e.attrs.bgColor):delete o.dataset.bgColor,!0)},stopEvent(e){return e.target instanceof Node&&s.contains(e.target)},ignoreMutation(e){return!!(s.contains(e.target)||e.type===`attributes`&&(e.target===o||e.target===f||e.target===p))},destroy(){a!==null&&(window.clearTimeout(a),a=null)}}}}}).configure({lowlight:_y,defaultLanguage:null})}let wy=e=>e,Ty=(0,f.createContext)(null);function Ey(e){let{children:t,t:n,onOpenRow:r,onOpenDatabasePage:i,availableDatabases:a,refreshKey:o}=e;return(0,f.createElement)(Ty.Provider,{value:{t:n,onOpenRow:r,onOpenDatabasePage:i,availableDatabases:a,refreshKey:o}},t)}function Dy(e){let{node:t,selected:n,extension:r}=e,i=(0,f.useContext)(Ty),a=r.options??{},o=String(t.attrs.databaseId||``),s=t.attrs.viewId?String(t.attrs.viewId):null,c=!!t.attrs.isLinked,l=i?.t??a.t??wy,u=i?.onOpenRow??a.onOpenRow??(()=>{}),d=i?.onOpenDatabasePage??a.onOpenDatabasePage,p=i?.availableDatabases??a.availableDatabases;return de(),o?(0,f.createElement)(Hp,{className:`mn-db-embed-node${n?` selected`:``}`,"data-type":`database-embed`,"data-database-id":o,"data-view-id":s||``,"data-is-linked":c?`true`:`false`,contentEditable:!1},(0,f.createElement)(it,{databaseId:o,t:l,embedded:!0,isLinked:c,initialViewId:s,availableDatabases:p,refreshKey:i?.refreshKey,onOpenRow:u,onOpenDatabasePage:d})):(0,f.createElement)(Hp,{className:`mn-db-embed-node${n?` selected`:``}`,"data-type":`database-embed`,contentEditable:!1},(0,f.createElement)(`div`,{className:`mn-db-root embedded`},(0,f.createElement)(`div`,{className:`mn-db-empty`},`Missing database ID for embedded block.`)))}function Oy(e={}){return dp.create({name:`databaseEmbed`,group:`block`,atom:!0,selectable:!0,draggable:!0,addOptions(){return e},addAttributes(){return{databaseId:{default:``,parseHTML:e=>e.getAttribute(`data-database-id`)||``,renderHTML:e=>({"data-database-id":e.databaseId||``})},viewId:{default:null,parseHTML:e=>e.getAttribute(`data-view-id`)||null,renderHTML:e=>e.viewId?{"data-view-id":String(e.viewId)}:{}},isLinked:{default:!1,parseHTML:e=>e.getAttribute(`data-is-linked`)===`true`,renderHTML:e=>({"data-is-linked":e.isLinked?`true`:`false`})}}},parseHTML(){return[{tag:`div[data-type="database-embed"]`}]},renderHTML({HTMLAttributes:e}){return[`div`,Du(e,{"data-type":`database-embed`,class:`mn-db-embed-node`})]},addNodeView(){return Xp(Dy)}})}Oy();function ky(e,t,n){let r={type:`databaseEmbed`,attrs:{databaseId:t.databaseId,viewId:t.viewId??null,isLinked:!!t.isLinked}};return n?e.chain().focus().deleteRange(n).insertContent(r).run():e.chain().focus().insertContent(r).run()}let Ay=[{type:`table`,icon:`⊞`,labelKey:`db.view.table`,fallback:`Table`},{type:`board`,icon:`◫`,labelKey:`db.view.board`,fallback:`Board`},{type:`gallery`,icon:`▦`,labelKey:`db.view.gallery`,fallback:`Gallery`},{type:`list`,icon:`☰`,labelKey:`db.view.list`,fallback:`List`}];function jy(e){let{spaceId:t,parentId:n=null,mode:r=`linked`,availableDatabases:i,t:a=wy,onSelect:o,onDatabaseCreated:s,onCancel:c}=e;de();let l=(e,t)=>{let n=a(e);return n&&n!==e?n:t},[u,d]=(0,f.useState)(()=>i??[]),[p,m]=(0,f.useState)(()=>!i),[h,g]=(0,f.useState)(!1),[_,v]=(0,f.useState)(`table`),[y,b]=(0,f.useState)(null);(0,f.useEffect)(()=>{let e=new AbortController;return m(!0),A.list({},e.signal).then(t=>{e.signal.aborted||d(t)}).catch(t=>{e.signal.aborted||b(t instanceof Error?t.message:String(t))}).finally(()=>{e.signal.aborted||m(!1)}),()=>e.abort()},[]);let x=async(e,i)=>{if(!h){g(!0),b(null);try{let a=await A.create({spaceId:t,parentId:n,title:i,isInline:r===`inline`,template:e});s?.(),o({databaseId:a.database.id,viewId:a.view?.id??a.database.views[0]?.id??null,isLinked:!1})}catch(e){b(e instanceof Error?e.message:String(e))}finally{g(!1)}}},S=async e=>{if(!h){g(!0),b(null);try{let t=await A.createView({databaseId:e.id,type:_,isLinked:!0});o({databaseId:e.id,viewId:t.id,isLinked:!0})}catch(e){b(e instanceof Error?e.message:String(e))}finally{g(!1)}}};return(0,f.createElement)(`div`,{className:`mn-db-embed-picker`},(0,f.createElement)(`div`,{className:`mn-db-embed-picker-title`,style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`}},(0,f.createElement)(`span`,null,r===`inline`?l(`db.embed.createInline`,`Create inline database`):l(`db.embed.linkTitle`,`Insert linked database view`)),c?(0,f.createElement)(`button`,{type:`button`,className:`mn-db-btn sm icon`,onClick:c},`✕`):null),y?(0,f.createElement)(`div`,{className:`mn-db-error-banner`,style:{marginBottom:8}},y):null,r===`inline`?(0,f.createElement)(`div`,{className:`mn-db-embed-picker-grid`},(0,f.createElement)(`button`,{type:`button`,className:`mn-db-btn outline sm`,disabled:h,onClick:()=>void x(`blank`,l(`db.template.blankTitle`,`Untitled database`))},`⊞ ${l(`db.template.blank`,`Blank`)}`),(0,f.createElement)(`button`,{type:`button`,className:`mn-db-btn outline sm`,disabled:h,onClick:()=>void x(`tasks`,l(`db.template.tasksTitle`,`Tasks`))},`◫ ${l(`db.template.tasks`,`Tasks`)}`),(0,f.createElement)(`button`,{type:`button`,className:`mn-db-btn outline sm`,disabled:h,onClick:()=>void x(`notes`,l(`db.template.notesTitle`,`Notes`))},`▦ ${l(`db.template.notes`,`Notes`)}`)):null,p?(0,f.createElement)(`div`,{style:{fontSize:12,opacity:.65}},l(`db.embed.loading`,`Loading existing databases…`)):u.length>0?(0,f.createElement)(`div`,null,(0,f.createElement)(`div`,{className:`mn-db-menu-label`,style:{paddingLeft:0,display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:8,marginBottom:4}},(0,f.createElement)(`span`,null,l(`db.embed.linkExisting`,`Link existing database`)),(0,f.createElement)(`select`,{className:`mn-db-select`,style:{fontSize:11.5,padding:`2px 6px`,height:24},value:_,disabled:h,onChange:e=>v(e.target.value)},...Ay.map(e=>(0,f.createElement)(`option`,{key:e.type,value:e.type},`${e.icon} ${l(e.labelKey,e.fallback)}`)))),(0,f.createElement)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:2,maxHeight:180,overflowY:`auto`}},...u.map(e=>(0,f.createElement)(`button`,{key:e.id,type:`button`,className:`mn-db-menu-item`,disabled:h,onClick:()=>void S(e)},(0,f.createElement)(`span`,null,e.icon||`📊`),(0,f.createElement)(`span`,{style:{flex:1}},e.title||l(`db.untitled`,`Untitled database`)),typeof e.rowCount==`number`?(0,f.createElement)(`span`,{style:{fontSize:11,opacity:.6}},`${e.rowCount}`):null)))):r===`linked`?(0,f.createElement)(`div`,{style:{fontSize:12,opacity:.65,padding:`4px 0`}},l(`db.embed.none`,`No existing databases yet. Create one first.`)):null)}let My=[{id:`ai`,icon:`✦`,labelKey:`block.ai`,desc:`Write, summarize, or brainstorm with AI`,keywords:[`ai`,`ask`,`write`,`generate`,`summarize`,`写作`,`助手`,`生成`,`总结`],run:({editor:e,range:t,openAiAssistant:n})=>{e.chain().focus().deleteRange(t).run(),n?.()}},{id:`paragraph`,icon:`¶`,labelKey:`block.paragraph`,desc:`Plain text block`,keywords:[`text`,`paragraph`,`p`,`正文`,`文本`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).setParagraph().run()}},{id:`h1`,icon:`H1`,labelKey:`block.h1`,desc:`Large section heading`,keywords:[`h1`,`heading1`,`title`,`标题`,`一级标题`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).setHeading({level:1}).run()}},{id:`h2`,icon:`H2`,labelKey:`block.h2`,desc:`Medium section heading`,keywords:[`h2`,`heading2`,`subtitle`,`标题`,`二级标题`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).setHeading({level:2}).run()}},{id:`h3`,icon:`H3`,labelKey:`block.h3`,desc:`Small section heading`,keywords:[`h3`,`heading3`,`标题`,`三级标题`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).setHeading({level:3}).run()}},{id:`taskList`,icon:`☑`,labelKey:`block.taskList`,desc:`Track tasks with checkboxes`,keywords:[`todo`,`task`,`check`,`checkbox`,`待办`,`清单`,`任务`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).toggleTaskList().run()}},{id:`bulletList`,icon:`•`,labelKey:`block.bulletList`,desc:`Simple bulleted list`,keywords:[`bullet`,`list`,`ul`,`无序`,`列表`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).toggleBulletList().run()}},{id:`orderedList`,icon:`1.`,labelKey:`block.orderedList`,desc:`Numbered list`,keywords:[`ordered`,`number`,`ol`,`有序`,`编号`,`列表`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).toggleOrderedList().run()}},{id:`callout`,icon:`💡`,labelKey:`block.callout`,desc:`Highlight important context`,keywords:[`callout`,`note`,`tip`,`info`,`alert`,`提示`,`提示框`,`高亮`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).insertContent({type:`callout`,attrs:{emoji:`💡`,color:`blue`},content:[{type:`paragraph`}]}).run()}},{id:`toggle`,icon:`▶`,labelKey:`block.toggle`,desc:`Collapsible section`,keywords:[`toggle`,`collapse`,`details`,`accordion`,`折叠`,`展开`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).insertContent({type:`toggle`,attrs:{title:``,open:!0},content:[{type:`paragraph`}]}).run()}},{id:`quote`,icon:`❝`,labelKey:`block.quote`,desc:`Capture a quote`,keywords:[`quote`,`blockquote`,`引用`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).toggleBlockquote().run()}},{id:`code`,icon:`</>`,labelKey:`block.code`,desc:`Code snippet with monospace font`,keywords:[`code`,`pre`,`snippet`,`代码`,`代码块`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).toggleCodeBlock().run()}},{id:`divider`,icon:`—`,labelKey:`block.divider`,desc:`Visual horizontal divider`,keywords:[`divider`,`hr`,`line`,`rule`,`分割线`,`分隔`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).setHorizontalRule().run()}},{id:`image`,icon:`🖼`,labelKey:`block.image`,desc:`Upload a local image`,keywords:[`image`,`img`,`photo`,`picture`,`upload`,`图片`,`上传`],run:({editor:e,range:t,triggerImageUpload:n})=>{e.chain().focus().deleteRange(t).run(),n()}},{id:`2col`,icon:`▥`,labelKey:`block.cols2`,desc:`Two side-by-side columns`,keywords:[`2col`,`col2`,`columns`,`two`,`双栏`,`两栏`,`分栏`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).insertContent({type:`columns`,attrs:{count:2},content:[{type:`column`,content:[{type:`paragraph`}]},{type:`column`,content:[{type:`paragraph`}]}]}).run()}},{id:`3col`,icon:`▦`,labelKey:`block.cols3`,desc:`Three side-by-side columns`,keywords:[`3col`,`col3`,`three`,`三栏`,`分栏`],run:({editor:e,range:t})=>{e.chain().focus().deleteRange(t).insertContent({type:`columns`,attrs:{count:3},content:[{type:`column`,content:[{type:`paragraph`}]},{type:`column`,content:[{type:`paragraph`}]},{type:`column`,content:[{type:`paragraph`}]}]}).run()}},{id:`subpage`,icon:`📄`,labelKey:`block.subpage`,desc:`Create a nested child page`,keywords:[`subpage`,`page`,`child`,`子页面`,`新建页面`],run:({editor:e,range:t,createSubpage:n})=>{e.chain().focus().deleteRange(t).run(),n()}},{id:`pageLink`,icon:`🔗`,labelKey:`block.pageLink`,desc:`Insert an inline [[page]] link`,keywords:[`link`,`page`,`mention`,`backlink`,`链接`,`双链`],run:({editor:e,range:t,openPageLinkPicker:n})=>{e.chain().focus().deleteRange(t).run(),n()}},{id:`database`,icon:`📊`,labelKey:`block.database`,desc:`Embed a multi-view inline database`,keywords:[`database`,`db`,`table`,`board`,`gallery`,`多维表`,`数据库`,`表格`,`看板`],run:({editor:e,range:t,insertInlineDatabase:n})=>{e.chain().focus().deleteRange(t).run(),n?.()}},{id:`linkedDatabase`,icon:`🔗`,labelKey:`block.linkedDatabase`,desc:`Insert a linked view of an existing database`,keywords:[`linked`,`linkdb`,`view`,`关联视图`,`引用数据库`,`链接数据库`],run:({editor:e,range:t,insertLinkedDatabase:n})=>{e.chain().focus().deleteRange(t).run(),n?.()}}];function Ny(e,t){let n=e.trim().toLowerCase();return n?My.filter(e=>t(e.labelKey).toLowerCase().includes(n)||e.id.toLowerCase().includes(n)||e.desc.toLowerCase().includes(n)?!0:e.keywords.some(e=>e.toLowerCase().includes(n))):My}function Py(e){return e.replace(/\\([nrt"\\])/g,(e,t)=>t===`n`?`
`:t===`r`?`\r`:t===`t`?`	`:t)}function Fy(e){let t=typeof e==`string`?e.trim():``;if(t===``)return``;if(t.startsWith(`"`)&&t.endsWith(`"`)&&t.length>=2)try{return JSON.parse(t)}catch{return Py(t.slice(1,-1))}if(t.startsWith(`'`)&&t.endsWith(`'`)&&t.length>=2)return t.slice(1,-1).replace(/''/g,`'`);let n=t.search(/\s#/);if(n!==-1&&(t=t.slice(0,n).trim()),t===``)return``;if(t===`~`||/^null$/i.test(t))return null;if(/^true$/i.test(t))return!0;if(/^false$/i.test(t))return!1;if(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(t)){let e=Number(t);if(Number.isFinite(e))return e}return Py(t)}function Iy(e){let t=typeof e==`string`?e:``;t.charCodeAt(0)===65279&&(t=t.slice(1));let n=/^---[ \t]*\r?\n(?:([\s\S]*?)\r?\n)?---[ \t]*(?:\r?\n|$)/.exec(t);if(!n)return{meta:{},body:t};let r={};for(let e of(n[1]??``).split(/\r?\n/)){if(!e.trim()||/^\s*#/.test(e))continue;let t=/^([A-Za-z0-9_.-]+)\s*:\s*(.*)$/.exec(e);t&&(r[t[1]]=Fy(t[2]))}return{meta:r,body:t.slice(n[0].length)}}function Ly(e){let t=typeof e==`string`?e.trim():``;if(!t)return{href:``,title:null};if(t.startsWith(`<`)){let e=t.indexOf(`>`);if(e!==-1)return{href:t.slice(1,e).trim(),title:t.slice(e+1).trim()||null}}let n=/^(\S+?)(?:\s+(?:"([^"]*)"|'([^']*)'|\(([^)]*)\)))?$/.exec(t);return n?{href:n[1],title:n[2]??n[3]??n[4]??null}:{href:t.split(/\s+/)[0],title:null}}function Ry(e){let t=[];for(let n of e){if(!n||typeof n!=`object`)continue;let e=t[t.length-1];n.type===`text`&&e?.type===`text`&&JSON.stringify(e.marks??[])===JSON.stringify(n.marks??[])?e.text+=n.text:t.push(n)}return t}function zy(e,t){return(e??[]).map(e=>{if(!e||typeof e!=`object`||e.type!==`text`)return e;let n=Array.isArray(e.marks)?[...e.marks]:[];return n.some(e=>e?.type===t.type&&JSON.stringify(e.attrs??{})===JSON.stringify(t.attrs??{}))||n.push(t),{...e,marks:n}})}function By(e){return e.replace(/\\([\\`*_{}\[\]()#+\-.!~>])/g,`$1`)}let Vy=/(`([^`\n]+)`)|(!\[([^\]]*)\]\(([^)]*)\))|(\[([^\]]+)\]\(([^)]*)\))|(\*\*([\s\S]+?)\*\*)|(~~([\s\S]+?)~~)|(\*([^*\n]+?)\*)|(_([^_\n]+?)_)/g;function Hy(e,t){let n=typeof e==`string`?e:``,r=[],i=0,a=new RegExp(Vy.source,`g`),o,s=e=>{if(!e)return;let t=By(e);t&&r.push({type:`text`,text:t})};for(;(o=a.exec(n))!==null;){o.index>i&&s(n.slice(i,o.index));let e=o[0];if(o[2]!==void 0)r.push({type:`text`,marks:[{type:`code`}],text:o[2]});else if(o[3]!==void 0){let e=Ly(o[5]),n=e.href;if(typeof t?.resolveImage==`function`&&e.href){let r=t.resolveImage(e.href,o[4]??``);typeof r==`string`&&r.trim()&&(n=r)}let i={src:n,alt:o[4]??``};e.title&&(i.title=e.title),r.push({type:`image`,attrs:i})}else if(o[6]!==void 0){let e=Ly(o[8]),n=Hy(o[7]??``,t);e.href?r.push(...zy(n,{type:`link`,attrs:{href:e.href}})):r.push(...n)}else o[9]===void 0?o[11]===void 0?o[13]===void 0?o[15]!==void 0&&r.push(...zy(Hy(o[16]??``,t),{type:`italic`})):r.push(...zy(Hy(o[14]??``,t),{type:`italic`})):r.push(...zy(Hy(o[12]??``,t),{type:`strike`})):r.push(...zy(Hy(o[10]??``,t),{type:`bold`}));i=o.index+e.length}return i<n.length&&s(n.slice(i)),Ry(r)}function Uy(e,t){let n=Hy(e,t);return n.length>0?{type:`paragraph`,content:n}:{type:`paragraph`}}function Wy(e,t){return t.replace(/\t/g,`    `).length}function Gy(e){let t=/^(\s*)[-*+]\s+\[([ xX])\]\s+(.*)$/.exec(e);if(t)return{kind:`task`,indent:Wy(e,t[1]),checked:t[2].toLowerCase()===`x`,text:t[3]};let n=/^(\s*)[-*+]\s+(.*)$/.exec(e);if(n)return{kind:`bullet`,indent:Wy(e,n[1]),text:n[2]};let r=/^(\s*)(\d+)[.)]\s+(.*)$/.exec(e);return r?{kind:`ordered`,indent:Wy(e,r[1]),start:Number(r[2])||1,text:r[3]}:null}function Ky(e,t,n,r){let i=Gy(e[t]),a=i.kind,o=a===`task`?`taskList`:a===`ordered`?`orderedList`:`bulletList`,s=a===`task`?`taskItem`:`listItem`,c=[],l=t;for(;l<e.length;){let t=Gy(e[l]);if(!t||t.indent!==n||t.kind!==a)break;let i=t.text,o=[];for(l+=1;l<e.length&&e[l].trim();){let t=Gy(e[l]);if(t&&t.indent>n){let n=Ky(e,l,t.indent,r);o.push(n.node),l=n.next;continue}if(t)break;let a=/^(\s*)/.exec(e[l])?.[1]??``;if(Wy(e[l],a)>n)i=`${i} ${e[l].trim()}`,l+=1;else break}let u={type:s,content:[Uy(i,r),...o]};a===`task`&&(u.attrs={checked:t.checked}),c.push(u)}let u={type:o,content:c};return a===`ordered`&&(u.attrs={start:i.start??1}),{node:u,next:l}}function qy(e){return/^ {0,3}(`{3,}|~{3,})(.*)$/.test(e)}function Jy(e){return/^ {0,3}(?:(?:\*[ \t]*){3,}|(?:-[ \t]*){3,}|(?:_[ \t]*){3,})$/.test(e)}function Yy(e){return/^ {0,3}(#{1,6})(?:[ \t]+|$)/.test(e)}function Xy(e){return/^ {0,3}>/.test(e)}function Zy(e){return/^\s*!\[([^\]]*)\]\(([^)]*)\)\s*$/.test(e)}function Qy(e){return qy(e)||Yy(e)||Jy(e)||Xy(e)||Zy(e)||Gy(e)!==null}let $y={NOTE:{emoji:`💡`,color:`blue`},TIP:{emoji:`💡`,color:`green`},WARNING:{emoji:`⚠️`,color:`yellow`},IMPORTANT:{emoji:`❗`,color:`red`},CAUTION:{emoji:`🛑`,color:`red`}};function e2(e,t){let n=[],r=0;for(;r<e.length;){let i=e[r];if(!i.trim()){r+=1;continue}let a=/^ {0,3}(`{3,}|~{3,})(.*)$/.exec(i);if(a){let t=a[1][0],i=a[1].length,o=a[2].trim(),s=o?o.split(/\s+/)[0]:null,c=[];for(r+=1;r<e.length;){if(RegExp(`^ {0,3}${t==="`"?"`":`~`}{${i},}[ \\t]*$`).test(e[r])){r+=1;break}c.push(e[r]),r+=1}n.push({type:`codeBlock`,attrs:{language:s},content:c.length>0?[{type:`text`,text:c.join(`
`)}]:[]});continue}let o=/^ {0,3}(#{1,6})(?:[ \t]+(.*)|[ \t]*)$/.exec(i);if(o){let e=o[2]??``;e=e.replace(/[ \t]+#+[ \t]*$/,``),n.push({type:`heading`,attrs:{level:Math.min(3,o[1].length)},content:Hy(e,t)}),r+=1;continue}if(Jy(i)){n.push({type:`horizontalRule`}),r+=1;continue}if(Xy(i)){let i=[];for(;r<e.length&&Xy(e[r]);)i.push(e[r].replace(/^ {0,3}>[ \t]?/,``)),r+=1;let a=/^\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\]\s*(.*)$/i.exec((i[0]??``).trim());if(a){let e=$y[a[1].toUpperCase()],r=[];a[2]?.trim()&&r.push(a[2]),r.push(...i.slice(1));let o=e2(r,t);n.push({type:`callout`,attrs:{emoji:e.emoji,color:e.color},content:o.length>0?o:[{type:`paragraph`}]})}else{let e=e2(i,t);n.push({type:`blockquote`,content:e.length>0?e:[{type:`paragraph`}]})}continue}let s=/^\s*!\[([^\]]*)\]\(([^)]*)\)\s*$/.exec(i);if(s){let e=Ly(s[2]),i=e.href;if(typeof t?.resolveImage==`function`&&e.href){let n=t.resolveImage(e.href,s[1]??``);typeof n==`string`&&n.trim()&&(i=n)}let a={src:i,alt:s[1]??``};e.title&&(a.title=e.title),n.push({type:`image`,attrs:a}),r+=1;continue}let c=Gy(i);if(c){let i=Ky(e,r,c.indent,t);n.push(i.node),r=i.next;continue}let l=[i];for(r+=1;r<e.length&&e[r].trim()&&!Qy(e[r]);)l.push(e[r]),r+=1;n.push(Uy(l.map(e=>e.trim()).join(` `),t))}return n}function t2(e,t={}){let{body:n}=Iy(typeof e==`string`?e:``),r=e2(n.replace(/\r\n?/g,`
`).split(`
`),t);return{type:`doc`,content:r.length>0?r:[{type:`paragraph`}]}}let n2=`dsh-my-notion.ai-panel-model`,r2=``;function i2(){try{if(typeof localStorage<`u`)return localStorage.getItem(n2)||r2}catch{}return r2}function a2(e){r2=e;try{typeof localStorage<`u`&&(e?localStorage.setItem(n2,e):localStorage.removeItem(n2))}catch{}}let o2=[{action:`continue`,icon:`✍️`,labelKey:`ai.preset.continue`},{action:`summarize`,icon:`📝`,labelKey:`ai.preset.summarizePage`},{action:`action_items`,icon:`☑️`,labelKey:`ai.preset.actionItems`},{action:`outline`,icon:`🗂️`,labelKey:`ai.preset.outline`}],s2=[{action:`improve`,icon:`✨`,labelKey:`ai.preset.improve`},{action:`shorter`,icon:`↓`,labelKey:`ai.preset.shorter`},{action:`longer`,icon:`↑`,labelKey:`ai.preset.longer`},{action:`summarize`,icon:`📝`,labelKey:`ai.preset.summarize`},{action:`translate`,icon:`⇄`,labelKey:`ai.preset.translate`}];function c2(e,t,n){let r=t2(t),i=Array.isArray(r?.content)?r.content:[];if(i.length===0)return;let a=e.chain().focus();if(n.mode===`replace`&&n.range){if(a=a.setTextSelection(n.range).deleteSelection(),i.length===1&&i[0].type===`paragraph`&&Array.isArray(i[0].content)){a.insertContent(i[0].content).run();return}a.insertContent(i).run()}else if(n.range){let t=Math.min(n.range.to,e.state.doc.content.size);a=a.setTextSelection(t);let{$from:r}=e.state.selection,o=Math.min(r.after(Math.min(1,r.depth)),e.state.doc.content.size);a.setTextSelection(o).insertContent(i).run()}else a.insertContent(i).run()}function l2(e){let{t,mode:n,editor:r,anchor:i,selectionRange:a=null,selectedText:o=``,pageContext:s,onClose:c,onApplied:l,onToast:u}=e,[d,h]=(0,f.useState)(null),[g,_]=(0,f.useState)(!0),[v,b]=(0,f.useState)(()=>i2()),[w,T]=(0,f.useState)(``),[E,D]=(0,f.useState)(!1),[O,k]=(0,f.useState)(``),[A,j]=(0,f.useState)(null),[M,N]=(0,f.useState)(null),P=(0,f.useRef)(null),F=(0,f.useRef)(null),I=(0,f.useRef)(null),L=n===`selection`?s2:o2;(0,f.useEffect)(()=>{let e=!0,t=new AbortController;return _(!0),C(t.signal).then(t=>{e&&h(t)}).catch(()=>{e&&h({available:!1,defaultModel:null,models:[],reason:`unreachable`})}).finally(()=>{e&&_(!1)}),()=>{e=!1,t.abort()}},[]);let R=(0,f.useMemo)(()=>new Set((d?.models??[]).map(e=>e.provider)).size,[d?.models]),z=(0,f.useMemo)(()=>v&&(!d||d.models.length===0||d.models.some(e=>x({provider:e.provider,model:e.id})===v))?v:``,[v,d]),B=(0,f.useMemo)(()=>S(z),[z]),V=(0,f.useCallback)(e=>{b(e),a2(e)},[]);(0,f.useEffect)(()=>{let e=window.requestAnimationFrame(()=>F.current?.focus());return()=>window.cancelAnimationFrame(e)},[]),(0,f.useEffect)(()=>()=>{P.current?.abort()},[]);let ee=(0,f.useCallback)(()=>{P.current?.abort(),P.current=null,D(!1)},[]),te=(0,f.useCallback)(()=>{ee(),c()},[ee,c]);(0,f.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),E?ee():te())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[E,ee,te]);let ne=(0,f.useCallback)((e,r)=>{let i=(r??w).trim();if(e===`custom`&&!i)return;ee(),j(null),k(``),D(!0),N({action:e,prompt:i});let a=new AbortController;P.current=a,y.streamAi({action:e,prompt:i||void 0,selection:n===`selection`?o:void 0,pageContext:s,model:B},{signal:a.signal,onDelta:e=>{k(t=>t+e)},onDone:e=>{e.text&&k(e.text),D(!1),P.current=null},onError:e=>{j(e.message||t(`ai.errorGeneric`)),D(!1),P.current=null}})},[n,s,w,B,o,ee,t]),re=()=>{O.trim()&&(c2(r,O,{mode:`replace`,range:a}),l(),c())},H=()=>{O.trim()&&(c2(r,O,{mode:`insert`,range:n===`selection`?a:null}),l(),c())},ie=async()=>{if(O.trim())try{await navigator.clipboard.writeText(O),u(t(`ai.copied`))}catch{u(t(`common.error`))}},ae=(0,f.useMemo)(()=>{if(typeof window>`u`)return{left:i.left,top:i.top};let e=Math.min(480,window.innerWidth-24),t=Math.max(12,Math.min(i.left,window.innerWidth-e-12)),n=Math.max(12,window.innerHeight-360);return{left:t,top:Math.max(12,Math.min(i.top,n)),width:e}},[i.left,i.top]);if(typeof document>`u`)return null;let oe=!g&&d!==null&&!d.available;return(0,p.createPortal)((0,m.jsxs)(`div`,{ref:I,className:`mn-ai-panel`,style:ae,onClick:e=>e.stopPropagation(),onMouseDown:e=>e.stopPropagation(),children:[(0,m.jsxs)(`div`,{className:`mn-ai-head`,children:[(0,m.jsxs)(`span`,{className:`mn-ai-title`,children:[(0,m.jsx)(`span`,{className:`mn-ai-spark`,"aria-hidden":`true`,children:`✦`}),(0,m.jsx)(`span`,{children:t(n===`selection`?`ai.titleSelection`:`ai.titleSlash`)})]}),(0,m.jsxs)(`div`,{className:`mn-ai-head-right`,children:[d?.available&&d.models.length>0?(0,m.jsxs)(`select`,{className:`mn-ai-model-select`,"aria-label":t(`ai.modelSelectAria`),title:B?`${B.provider} / ${B.model}`:d.defaultModel?`${d.defaultModel.provider} / ${d.defaultModel.model}`:t(`ai.modelFollowDefaultShort`),value:z,disabled:E,onChange:e=>V(e.target.value),children:[(0,m.jsx)(`option`,{value:``,children:d.defaultModel?.model?t(`ai.modelFollowDefault`,{model:d.defaultModel.model}):t(`ai.modelFollowDefaultShort`)}),d.models.map(e=>{let t=x({provider:e.provider,model:e.id}),n=R>1?`${e.providerName} · ${e.name}`:e.name;return(0,m.jsx)(`option`,{value:t,children:n},t)})]}):d?.defaultModel?(0,m.jsx)(`span`,{className:`mn-ai-model-pill`,title:`${d.defaultModel.provider} / ${d.defaultModel.model}`,children:d.defaultModel.model}):null,(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn sm`,title:t(`common.close`),"aria-label":t(`common.close`),onClick:te,children:`✕`})]})]}),oe?(0,m.jsxs)(`div`,{className:`mn-ai-unavailable`,children:[(0,m.jsx)(`strong`,{children:t(`ai.unavailableTitle`)}),(0,m.jsx)(`p`,{children:t(`ai.unavailableBody`)})]}):(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(`div`,{className:`mn-ai-input-row`,children:[(0,m.jsx)(`input`,{ref:F,type:`text`,className:`mn-ai-input`,placeholder:t(n===`selection`?`ai.placeholderSelection`:`ai.placeholderSlash`),value:w,disabled:E,onChange:e=>T(e.target.value),onKeyDown:e=>{e.key===`Enter`&&!e.nativeEvent.isComposing&&w.trim()&&(e.preventDefault(),ne(`custom`,w))}}),E?(0,m.jsx)(`button`,{type:`button`,className:`mn-ai-btn`,onClick:ee,children:t(`ai.stop`)}):(0,m.jsx)(`button`,{type:`button`,className:`mn-ai-btn primary`,disabled:!w.trim()||g,onClick:()=>ne(`custom`,w),children:t(`ai.send`)})]}),(0,m.jsx)(`div`,{className:`mn-ai-chips`,children:L.map(e=>(0,m.jsxs)(`button`,{type:`button`,className:`mn-ai-chip`,disabled:E||g,onClick:()=>ne(e.action,``),children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),(0,m.jsx)(`span`,{children:t(e.labelKey)})]},e.action))}),(E||O||A)&&(0,m.jsxs)(`div`,{className:`mn-ai-output-wrap`,children:[A?(0,m.jsx)(`div`,{className:`mn-ai-error`,children:A}):(0,m.jsxs)(`div`,{className:`mn-ai-preview`,children:[O,E&&(0,m.jsx)(`span`,{className:`mn-ai-cursor`,"aria-hidden":`true`})]}),!E&&(O||A)&&(0,m.jsxs)(`div`,{className:`mn-ai-actions`,children:[O&&n===`selection`&&(0,m.jsx)(`button`,{type:`button`,className:`mn-ai-btn primary`,onClick:re,children:t(`ai.replaceSelection`)}),O&&(0,m.jsx)(`button`,{type:`button`,className:`mn-ai-btn${n===`slash`?` primary`:``}`,onClick:H,children:t(n===`selection`?`ai.insertBelow`:`ai.insert`)}),M&&(0,m.jsx)(`button`,{type:`button`,className:`mn-ai-btn`,onClick:()=>ne(M.action,M.prompt),children:t(`ai.regenerate`)}),O&&(0,m.jsx)(`button`,{type:`button`,className:`mn-ai-btn`,onClick:()=>void ie(),children:t(`ai.copy`)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-ai-btn ghost`,onClick:te,children:t(`ai.discard`)})]})]})]})]}),document.body)}let u2=`dsh-my-notion.recent-colors`,d2=[];function f2(){try{if(typeof localStorage<`u`){let e=localStorage.getItem(u2);if(e){let t=JSON.parse(e);if(Array.isArray(t))return t.filter(e=>!!e&&(e.kind===`text`||e.kind===`bg`)&&typeof e.value==`string`&&e.value.length>0).slice(0,6)}}}catch{}return d2}function p2(e){let t=e.slice(0,6);d2=t;try{typeof localStorage<`u`&&localStorage.setItem(u2,JSON.stringify(t))}catch{}}function m2(e){let{selection:t}=e.state;if(!t.empty)return null;let{$from:n}=t;if(!n.parent.isTextblock)return null;let r=n.start(),i=n.parent.textBetween(0,n.parentOffset,void 0,`￼`),a=/\[\[([^\[\]\n]{0,40})$/.exec(i);if(a){let e=i.length-a[0].length;return{kind:`pageLink`,query:a[1],range:{from:r+e,to:t.from}}}let o=/(?:^|\s)\/([^\s\/]{0,30})$/.exec(i);if(o){let e=o[0],n=+!e.startsWith(`/`),a=i.length-e.length+n;return{kind:`slash`,query:o[1],range:{from:r+a,to:t.from}}}return null}function h2(e,t,n){let r=e.view.dom,i=t.getBoundingClientRect(),a=Array.from(r.children),o=Math.min(e.state.doc.childCount,a.length);if(o===0)return null;let s=[],c=0;for(let t=0;t<o;t++){let n=e.state.doc.child(t),r=a[t];if(!r)break;s.push({pos:c,nodeSize:n.nodeSize,el:r,rect:r.getBoundingClientRect()}),c+=n.nodeSize}if(s.length===0)return null;let l=s[0];if(n<s[0].rect.top-28||n>s[s.length-1].rect.bottom+28)return null;for(let e=0;e<s.length;e++){let t=s[e],r=e===0?-1/0:(s[e-1].rect.bottom+t.rect.top)/2,i=e===s.length-1?1/0:(t.rect.bottom+s[e+1].rect.top)/2;if(n>=r&&n<=i){l=t;break}}let u=Math.max(2,Math.round(l.rect.left-i.left-30)),d=Math.min(4,Math.max(0,(Math.min(l.rect.height,34)-24)/2));return{pos:l.pos,nodeSize:l.nodeSize,top:Math.round(l.rect.top-i.top+d),left:u,el:l.el}}function g2(e){let{t,bundle:n,allPages:r,sidebarCollapsed:i,hideTopbar:a=!1,topbarLeading:o=null,topbarExtra:s=null,availableDatabases:c,dbRefreshKey:l=0,onExpandSidebar:u,onNavigatePage:d,onCreateChildPage:h,onTrashPage:g,onPageSaved:_,onOpenRow:v,onOpenDatabasePage:b,onDatabasesChanged:x,onRowPropsUpdated:S,onAskDshAi:C,onToast:w}=e,T=n.page,[E,D]=(0,f.useState)(T.title),[O,k]=(0,f.useState)(T.icon),[j,M]=(0,f.useState)(T.cover),[N,P]=(0,f.useState)(T.isFavorite),[F,I]=(0,f.useState)(T.isFullWidth),[L,R]=(0,f.useState)(n.backlinks),[z,B]=(0,f.useState)(n.breadcrumbs),[V,ie]=(0,f.useState)(`saved`),[ce,le]=(0,f.useState)(!1),[ue,de]=(0,f.useState)(!1),[fe,me]=(0,f.useState)(!1),[ge,_e]=(0,f.useState)(!0),[ve,ye]=(0,f.useState)(null),[be,xe]=(0,f.useState)(null),[Se,Ce]=(0,f.useState)(null),[we,Te]=(0,f.useState)({}),[U,Ee]=(0,f.useState)(()=>n.rowProperties??{}),[De,ke]=(0,f.useState)(null),[Ae,W]=(0,f.useState)(0),[je,Me]=(0,f.useState)(null),[,Ne]=(0,f.useState)(0),[Pe,Fe]=(0,f.useState)(null),[Ie,Le]=(0,f.useState)(``),[Re,ze]=(0,f.useState)(null),[Be,Ve]=(0,f.useState)(()=>f2()),He=(0,f.useRef)(null),Ue=(0,f.useRef)(null),[We,Ge]=(0,f.useState)(null),[Ke,qe]=(0,f.useState)(null),[Je,Ye]=(0,f.useState)(null),[Xe,Ze]=(0,f.useState)(null),Qe=(0,f.useRef)(null),$e=(0,f.useRef)(!1),et=(0,f.useRef)(null),tt=(0,f.useRef)(null),nt=(0,f.useRef)(null),rt=(0,f.useRef)(null),it=(0,f.useRef)(null),at=(0,f.useRef)(T.id),ot=(0,f.useRef)(!1),st=(0,f.useRef)(null),ct=(0,f.useRef)({}),lt=(0,f.useRef)(d),ut=(0,f.useRef)(_),dt=(0,f.useRef)(v),ft=(0,f.useRef)(b),pt=(0,f.useRef)(w),mt=(0,f.useRef)(t);lt.current=d,ut.current=_,dt.current=v,ft.current=b,pt.current=w,mt.current=t;let ht=(0,f.useRef)(null),gt=(0,f.useRef)(0);ht.current=De,gt.current=Ae;let _t=(0,f.useMemo)(()=>De?.kind===`slash`?Ny(De.query,t):[],[De,t]),vt=(0,f.useMemo)(()=>{if(De?.kind!==`pageLink`)return[];let e=De.query.trim().toLowerCase(),t=r.filter(e=>e.id!==T.id&&!e.isTrashed);return e?t.filter(t=>(t.title||``).toLowerCase().includes(e)).slice(0,12):t.slice(0,12)},[De,r,T.id]),yt=(0,f.useRef)(_t),bt=(0,f.useRef)(vt);yt.current=_t,bt.current=vt;let xt=(0,f.useCallback)(async e=>{st.current!==null&&(window.clearTimeout(st.current),st.current=null);let t=e||at.current,n={...ct.current};if(Object.keys(n).length!==0){ct.current={},ie(`saving`);try{let e=await y.savePage({id:t,...n});at.current===t&&(R(e.backlinks),ie(Object.keys(ct.current).length>0?`dirty`:`saved`)),ut.current(e.page,e.backlinks)}catch{ct.current={...n,...ct.current},at.current===t&&ie(`error`)}}},[]),St=(0,f.useCallback)((e,t=!1)=>{ct.current={...ct.current,...e},t?xt():(ie(`dirty`),ot.current||(st.current!==null&&window.clearTimeout(st.current),st.current=window.setTimeout(()=>{st.current=null,xt()},400)))},[xt]),Ct=(0,f.useCallback)(async(e,t)=>{try{let n=await y.uploadImage(t,t.name);e.chain().focus().setImage({src:n.url,alt:t.name||``}).run(),St({contentJson:e.getJSON()})}catch(e){pt.current(e instanceof Error?e.message:mt.current(`block.imageUploadFailed`))}},[St]),wt=(0,f.useCallback)(e=>{let t=e.state.selection.from;e.chain().focus().insertContent(`[[`).run();let n=e.view.coordsAtPos(t);ke({kind:`pageLink`,query:``,range:{from:t,to:t+2},left:Math.min(n.left,window.innerWidth-280),top:Math.min(n.bottom+6,window.innerHeight-320)}),W(0)},[]),Tt=(0,f.useMemo)(()=>[w_.configure({heading:{levels:[1,2,3]},codeBlock:!1}),Cy(()=>mt.current),tg.configure({placeholder:()=>mt.current(`page.bodyPlaceholder`)}),ng,A_.configure({nested:!0}),eg.configure({openOnClick:!0,autolink:!0,HTMLAttributes:{rel:`noopener noreferrer nofollow`,target:`_blank`}}),rg,Qp,$p,nm.configure({multicolor:!0}),I_,j_,M_,P_,N_,k_,F_(e=>lt.current(e)),Oy({t:(e,t)=>mt.current(e,t),onOpenRow:(e,t)=>{dt.current?dt.current(e,t):lt.current(e)},onOpenDatabasePage:e=>{ft.current?ft.current(e):lt.current(e)}})],[]),Et=(0,f.useCallback)((e,t,n)=>{ke(null),t.run({editor:e,range:n,triggerImageUpload:()=>rt.current?.click(),createSubpage:()=>h(T.spaceId,T.id),openPageLinkPicker:()=>wt(e),insertInlineDatabase:()=>ye(`inline`),insertLinkedDatabase:()=>ye(`linked`),openAiAssistant:()=>{let t={left:120,top:180};try{let r=e.view.coordsAtPos(Math.min(n.from,e.state.doc.content.size));t={left:r.left,top:r.bottom+8}}catch{}let r=e.getText({blockSeparator:`

`}).slice(0,8e3);Me(null),xe({mode:`slash`,anchor:t,selectionRange:null,selectedText:``,pageContext:`${E?`# ${E}\n\n`:``}${r}`})}})},[wt,h,T.id,T.spaceId,E]),Dt=(0,f.useCallback)((e,t,n)=>{ke(null),e.chain().focus().deleteRange(n).insertContent([{type:`pageLink`,attrs:{pageId:t.id,title:t.title||mt.current(`page.untitled`)}},{type:`text`,text:` `}]).run(),St({contentJson:e.getJSON()},!0)},[St]),G=zp({extensions:Tt,content:T.contentJson,editorProps:{attributes:{spellcheck:`false`},handleDOMEvents:{compositionstart:()=>(ot.current=!0,st.current!==null&&(window.clearTimeout(st.current),st.current=null),!1),compositionend:e=>(ot.current=!1,G&&St({contentJson:G.getJSON()}),!1)},handleKeyDown:(e,t)=>{let n=ht.current;if(!n)return!1;let r=n.kind===`slash`?yt.current.length:bt.current.length;if(t.key===`ArrowDown`)return t.preventDefault(),r>0&&W(e=>(e+1)%r),!0;if(t.key===`ArrowUp`)return t.preventDefault(),r>0&&W(e=>(e-1+r)%r),!0;if(t.key===`Enter`&&r>0&&G){t.preventDefault();let e=Math.min(gt.current,r-1);return n.kind===`slash`?Et(G,yt.current[e],n.range):Dt(G,bt.current[e],n.range),!0}return t.key===`Escape`&&(t.preventDefault(),ke(null),!0)},handlePaste:(e,t)=>{let n=Array.from(t.clipboardData?.files??[]).filter(e=>e.type.startsWith(`image/`));if(n.length===0||!G)return!1;t.preventDefault();for(let e of n)Ct(G,e);return!0},handleDrop:(e,t)=>{let n=Array.from(t.dataTransfer?.files??[]).filter(e=>e.type.startsWith(`image/`));if(n.length===0||!G)return!1;t.preventDefault();for(let e of n)Ct(G,e);return!0}},onUpdate:({editor:e})=>{St({contentJson:e.getJSON()});let t=m2(e);if(t)try{let n=e.view.coordsAtPos(t.range.from);ke({...t,left:Math.min(Math.max(12,n.left),window.innerWidth-280),top:Math.min(n.bottom+6,window.innerHeight-320)}),W(0)}catch{ke(null)}else ke(null)},onSelectionUpdate:({editor:e})=>{let{selection:t}=e.state;if(t.empty||t instanceof X)Me(null);else try{let n=e.view.coordsAtPos(t.from),r=e.view.coordsAtPos(t.to),i=(n.left+r.right)/2,a=Math.min(n.top,r.top)-48,o=a<64?Math.min(window.innerHeight-52,Math.max(n.bottom,r.bottom)+8):a;Me({left:Math.min(Math.max(12,i-180),Math.max(12,window.innerWidth-380)),top:o})}catch{Me(null)}},onTransaction:({editor:e})=>{let{selection:t}=e.state;t.empty||t instanceof X?Me(null):Ne(e=>e+1&0x3fffffff)}});(0,f.useEffect)(()=>{let e=()=>{Object.keys(ct.current).length>0&&xt(at.current)};return window.addEventListener(`beforeunload`,e),()=>{window.removeEventListener(`beforeunload`,e),xt(at.current)}},[xt]),(0,f.useEffect)(()=>{at.current===T.id?(B(n.breadcrumbs),R(n.backlinks)):(xt(at.current),at.current=T.id,ct.current={},D(T.title),k(T.icon),M(T.cover),P(T.isFavorite),I(T.isFullWidth),R(n.backlinks),B(n.breadcrumbs),ie(`saved`),ke(null),Me(null),qe(null),Ge(null),G&&G.commands.setContent(T.contentJson,!1))},[n,T,G,xt]),(0,f.useEffect)(()=>{if(!a&&!T.title&&(!T.plainText||!T.plainText.trim())){let e=window.requestAnimationFrame(()=>{nt.current?.focus()});return()=>{window.cancelAnimationFrame(e)}}},[T.id,T.title,T.plainText,a]),(0,f.useEffect)(()=>{if(!n.databaseId||a){Ce(null),Te({});return}let e=new AbortController;return A.get({databaseId:n.databaseId,limit:1},e.signal).then(t=>{e.signal.aborted||(Ce(t.database),Te(t.relationTargets??{}))}).catch(()=>{e.signal.aborted||Ce(null)}),()=>e.abort()},[n.databaseId,a,l]),(0,f.useEffect)(()=>{Ee(n.rowProperties??{})},[n.page.id,n.rowProperties]),(0,f.useEffect)(()=>{let e=()=>{le(!1),de(!1),me(!1),qe(null),Fe(null),ze(null)};return window.addEventListener(`click`,e),()=>{window.removeEventListener(`click`,e),et.current!==null&&(window.clearTimeout(et.current),et.current=null)}},[]),(0,f.useEffect)(()=>{je||(Fe(null),ze(null))},[je]),(0,f.useEffect)(()=>{if(Pe===`link`){let e=window.requestAnimationFrame(()=>{Ue.current?.focus(),Ue.current?.select()});return()=>window.cancelAnimationFrame(e)}},[Pe]),(0,f.useEffect)(()=>{if(!Pe)return;let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),Fe(null),ze(null),G?.commands.focus())};return window.addEventListener(`keydown`,e,!0),()=>window.removeEventListener(`keydown`,e,!0)},[Pe,G]);let Ot=(0,f.useCallback)(()=>{if(!G)return;let{from:e,to:t,empty:n}=G.state.selection;n||(He.current={from:e,to:t})},[G]),kt=(0,f.useCallback)(e=>{if(!G)return;let t=G.chain().focus();G.state.selection.empty&&He.current&&(t=t.setTextSelection(He.current)),e(t).run()},[G]),At=(0,f.useCallback)(e=>{let t=e.value.toLowerCase();Ve(n=>{let r=[e,...n.filter(n=>n.kind!==e.kind||n.value.toLowerCase()!==t)].slice(0,6);return p2(r),r})},[]),jt=(0,f.useCallback)((e,t=!0)=>{e?(kt(t=>t.setColor(e)),t&&At({kind:`text`,value:e})):kt(e=>e.unsetColor())},[kt,At]),Mt=(0,f.useCallback)((e,t=!0)=>{e?(kt(t=>t.setHighlight({color:e})),t&&At({kind:`bg`,value:e})):kt(e=>e.unsetHighlight())},[kt,At]),Nt=(0,f.useCallback)(()=>{let e=Ie.trim();if(!e){kt(e=>e.extendMarkRange(`link`).unsetLink()),ze(null),Fe(null);return}let n=se(e);n?(kt(e=>e.extendMarkRange(`link`).setLink({href:n})),ze(null),Fe(null)):ze(t(`bubble.linkInvalid`))},[Ie,kt,t]);(0,f.useEffect)(()=>{if(!ve)return;let e=e=>{e.key===`Escape`&&(e.preventDefault(),ye(null))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[ve]);let Pt=(0,f.useCallback)(e=>{ye(null),G&&(ky(G,e),St({contentJson:G.getJSON()},!0),e.isLinked||x?.())},[G,St,x]),Ft=(0,f.useCallback)(async(e,t)=>{let n=U,r={...U,[e.id]:t};Ee(r),e.type===`title`&&D(String(t??``));try{let n=await A.updateRowProps({pageId:T.id,properties:{[e.id]:t}});Ee(n.properties),S?.(T.id,n.properties)}catch(e){Ee(n),pt.current(e instanceof Error?e.message:mt.current(`common.error`))}},[T.id,U,S]),It=(0,f.useCallback)(async(e,t,n)=>{if(!Se||!Se.properties.find(t=>t.id===e))return null;let r={id:he(`opt`),label:t,color:n},i=Se.properties.map(t=>{if(t.id!==e)return t;let n={...t,options:[...t.options??[],r]};return t.type===`status`&&t.statusGroups&&t.statusGroups.length>0&&(n.statusGroups=t.statusGroups.map((e,t)=>t===0?{...e,optionIds:[...e.optionIds,r.id]}:e)),n}),a=Se;Ce({...Se,properties:i});try{let e=await A.update({databaseId:Se.id,properties:i});return Ce(e),r}catch(e){return Ce(a),pt.current(e instanceof Error?e.message:mt.current(`common.error`)),null}},[Se]),Lt=(0,f.useCallback)((e,t)=>{dt.current?dt.current(e,t):lt.current(e)},[]),Rt=(0,f.useCallback)(e=>{ft.current?ft.current(e):lt.current(e)},[]),zt=(0,f.useMemo)(()=>({pageId:T.id,databaseId:n.databaseId||``,spaceId:T.spaceId,title:E,icon:O,cover:j,firstImageUrl:null,sortOrder:T.sortOrder,createdAt:T.createdAt,updatedAt:T.updatedAt,properties:U}),[T,n.databaseId,E,O,j,U]),Bt=(0,f.useMemo)(()=>[...Se?.properties??n.databaseProperties??[]].filter(e=>e.type!==`title`).sort((e,t)=>e.sortOrder-t.sortOrder),[Se?.properties,n.databaseProperties]);(0,f.useEffect)(()=>{if(!Je||!G||!tt.current)return;let e=tt.current,t=G.view.dom,n=n=>{let r=e.getBoundingClientRect(),i=Array.from(t.children),a=i.length,o=0;for(let e=0;e<i.length;e++){let t=i[e].getBoundingClientRect(),s=t.top+t.height/2;if(n.clientY<s){a=e,o=t.top-r.top;break}o=t.bottom-r.top}Qe.current=a,Ze(o)},r=()=>{let e=Qe.current,t=Je;if(Ye(null),Ze(null),Qe.current=null,e===null)return;let n=G.state.doc,r=0,i=-1,a=n.content.size;for(let o=0;o<n.childCount;o++){let s=n.child(o);r===t.pos&&(i=o),o===e&&(a=r),r+=s.nodeSize}if(i===-1||e===i||e===i+1)return;let o=n.child(i),s=G.state.tr;a>t.pos?(s=s.insert(a,o),s=s.delete(t.pos,t.pos+t.nodeSize)):(s=s.delete(t.pos,t.pos+t.nodeSize),s=s.insert(a,o)),G.view.dispatch(s),St({contentJson:G.getJSON()})};return window.addEventListener(`mousemove`,n),window.addEventListener(`mouseup`,r),()=>{window.removeEventListener(`mousemove`,n),window.removeEventListener(`mouseup`,r)}},[Je,G,St]);let Vt=async()=>{me(!1),await xt();try{let e=await y.exportMarkdown(T.id);await navigator.clipboard.writeText(e.markdown),w(t(`page.copiedMarkdown`))}catch{w(t(`common.error`))}},Ht=async()=>{me(!1),await xt();try{let e=await y.exportMarkdown(T.id),n=(e.title||E||`untitled`).replace(/[<>:"/\\|?*\x00-\x1f]+/g,`_`).replace(/[. ]+$/,``).trim()||`untitled`,r=new Blob([e.markdown],{type:`text/markdown;charset=utf-8`}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=`${n}.md`,document.body.appendChild(a),a.click(),a.remove(),URL.revokeObjectURL(i),w(t(`page.exportedMarkdown`))}catch{w(t(`common.error`))}},Ut=async e=>{try{let t=await y.uploadImage(e,e.name);M(t.url),de(!1),St({cover:t.url},!0)}catch{w(t(`block.imageUploadFailed`))}},K=(e,t,n)=>{if(!G)return;qe(null);let r=G.state.doc.nodeAt(t.pos);if(r){if(e===`delete`)G.view.dispatch(G.state.tr.delete(t.pos,t.pos+t.nodeSize)),St({contentJson:G.getJSON()});else if(e===`duplicate`){let e=r.copy(r.content);G.view.dispatch(G.state.tr.insert(t.pos+t.nodeSize,e)),St({contentJson:G.getJSON()})}else if(e===`bg`)try{G.view.dispatch(G.state.tr.setNodeMarkup(t.pos,void 0,{...r.attrs,bgColor:n||null})),St({contentJson:G.getJSON()})}catch{}else if(e===`turn`){let e=Math.min(t.pos+1,G.state.doc.content.size);if(!r.isTextblock){let n=null;r.descendants((e,r)=>n===null&&e.isTextblock?(n=t.pos+1+r+1,!1):!0),n!==null&&(e=n)}G.chain().focus(e).run(),n===`paragraph`?G.chain().focus().setParagraph().run():n===`h1`?G.chain().focus().setHeading({level:1}).run():n===`h2`?G.chain().focus().setHeading({level:2}).run():n===`h3`?G.chain().focus().setHeading({level:3}).run():n===`bulletList`?G.chain().focus().toggleBulletList().run():n===`orderedList`?G.chain().focus().toggleOrderedList().run():n===`taskList`?G.chain().focus().toggleTaskList().run():n===`quote`?G.chain().focus().toggleBlockquote().run():n===`code`&&G.chain().focus().toggleCodeBlock().run(),St({contentJson:G.getJSON()})}}},Wt=re(j),Gt=t(V===`saving`?`page.save.saving`:V===`dirty`?`page.save.dirty`:V===`error`?`page.save.error`:`page.save.saved`);return(0,m.jsxs)(`div`,{className:`mn-main${a?` mn-embedded-peek`:``}`,children:[!a&&(0,m.jsxs)(`header`,{className:`mn-topbar`,children:[(0,m.jsxs)(`div`,{className:`mn-topbar-left`,children:[o,!o&&i&&(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn`,title:t(`sidebar.expand`),onClick:u,children:`»`}),(0,m.jsx)(ee,{t,breadcrumbs:z,allPages:r,currentPageId:T.id,currentTitle:E||t(`page.untitled`),onNavigatePage:d,onCreateSibling:h,leadingPrefix:n.databaseId?(0,m.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:4,minWidth:0},children:[(0,m.jsxs)(`button`,{type:`button`,className:`mn-crumb-btn`,onClick:()=>{Se?.pageId&&Rt(Se.pageId)},children:[(0,m.jsx)(`span`,{children:Se?.icon||`📊`}),(0,m.jsx)(`span`,{className:`mn-crumb-label`,children:Se?.title||n.databaseTitle||t(`db.untitled`)})]}),(0,m.jsx)(`span`,{className:`mn-crumb-sep`,children:`/`})]}):null})]}),(0,m.jsxs)(`div`,{className:`mn-topbar-right`,children:[(0,m.jsx)(`span`,{className:`mn-save-status${V===`error`?` error`:``}`,children:Gt}),s,C&&(0,m.jsxs)(`button`,{type:`button`,className:`mn-topbar-ai-btn mn-no-drag`,title:t(`ai.askDshTooltip`),"aria-label":t(`ai.askDsh`),onClick:C,children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,children:`✦`}),(0,m.jsx)(`span`,{children:t(`ai.askDsh`)})]}),(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn${N?` fav-active`:``}`,title:t(N?`page.unfavorite`:`page.favorite`),"aria-label":t(N?`page.unfavorite`:`page.favorite`),onClick:()=>{let e=!N;P(e),St({isFavorite:e},!0)},children:(0,m.jsx)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 16 16`,fill:N?`currentColor`:`none`,stroke:`currentColor`,strokeWidth:`1.45`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,m.jsx)(`path`,{d:`M8 2.1l1.78 3.6 3.98.58-2.88 2.8.68 3.96L8 11.17l-3.56 1.87.68-3.96-2.88-2.8 3.98-.58L8 2.1z`})})}),(0,m.jsxs)(`div`,{style:{position:`relative`},onClick:e=>e.stopPropagation(),children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn`,title:t(`sidebar.more`),"aria-label":t(`sidebar.more`),onClick:()=>me(e=>!e),children:(0,m.jsxs)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 16 16`,fill:`currentColor`,"aria-hidden":`true`,children:[(0,m.jsx)(`circle`,{cx:`3.5`,cy:`8`,r:`1.25`}),(0,m.jsx)(`circle`,{cx:`8`,cy:`8`,r:`1.25`}),(0,m.jsx)(`circle`,{cx:`12.5`,cy:`8`,r:`1.25`})]})}),fe&&(0,m.jsxs)(`div`,{className:`mn-popover abs`,style:{right:0,top:34},children:[(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=!F;I(e),St({isFullWidth:e},!0),me(!1)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`↔`}),(0,m.jsx)(`span`,{style:{flex:1},children:t(`page.fullWidth`)}),F&&(0,m.jsx)(`span`,{style:{fontWeight:700,color:`var(--dsw-alias-state-business-primary, #4f46e5)`},children:`✓`})]}),(0,m.jsx)(`div`,{className:`mn-menu-sep`}),C&&(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{me(!1),C()},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`✦`}),(0,m.jsx)(`span`,{children:t(`ai.askDsh`)})]}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>void Vt(),children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`↓`}),(0,m.jsx)(`span`,{children:t(`page.copyMarkdown`)})]}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>void Ht(),children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`⤓`}),(0,m.jsx)(`span`,{children:t(`page.exportMarkdown`)})]}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{me(!1),h(T.spaceId,T.id)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`+`}),(0,m.jsx)(`span`,{children:t(`sidebar.addChild`)})]}),(0,m.jsx)(`div`,{className:`mn-menu-sep`}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item danger`,onClick:()=>{me(!1),g({...T,title:E})},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`🗑️`}),(0,m.jsx)(`span`,{children:t(`page.moveToTrash`)})]})]})]})]})]}),(0,m.jsxs)(`div`,{className:`mn-scroll-area`,children:[Wt&&(0,m.jsxs)(`div`,{className:`mn-cover`,style:{background:Wt},children:[(0,m.jsxs)(`div`,{className:`mn-cover-actions${ue?` open`:``}`,onClick:e=>e.stopPropagation(),children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-cover-btn`,onClick:()=>de(e=>!e),children:t(`page.changeCover`)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-cover-btn`,onClick:()=>it.current?.click(),children:t(`page.uploadCover`)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-cover-btn`,onClick:()=>{M(null),de(!1),St({cover:null},!0)},children:t(`page.removeCover`)})]}),ue&&(0,m.jsx)(`div`,{className:`mn-popover abs`,style:{right:20,bottom:48},onClick:e=>e.stopPropagation(),children:(0,m.jsx)(`div`,{className:`mn-cover-grid`,children:ne.map(e=>(0,m.jsx)(`button`,{type:`button`,className:`mn-cover-swatch`,title:e.label,style:{background:e.style},onClick:()=>{M(e.id),de(!1),St({cover:e.id},!0)}},e.id))})})]}),(0,m.jsxs)(`div`,{className:`mn-page-container${F?` full-width`:``}`,children:[(0,m.jsxs)(`div`,{className:`mn-page-header`,onClick:e=>e.stopPropagation(),children:[(0,m.jsxs)(`div`,{className:`mn-header-controls${!O||!j||ce||ue?` visible`:``}`,children:[(0,m.jsxs)(`div`,{style:{position:`relative`},children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-subtle-btn`,onClick:()=>{de(!1),le(e=>!e)},children:O?t(`page.changeIcon`):`☺ ${t(`page.addIcon`)}`}),ce&&!O&&(0,m.jsx)(`div`,{className:`mn-popover abs`,style:{left:0,top:28,width:272},children:(0,m.jsx)(`div`,{className:`mn-emoji-grid`,children:te.map(e=>(0,m.jsx)(`button`,{type:`button`,className:`mn-emoji-btn`,onClick:()=>{k(e),le(!1),St({icon:e},!0)},children:e},e))})})]}),!j&&(0,m.jsxs)(`div`,{style:{position:`relative`},children:[(0,m.jsxs)(`button`,{type:`button`,className:`mn-subtle-btn`,onClick:()=>{le(!1),de(e=>!e)},children:[`🖼 `,t(`page.addCover`)]}),ue&&(0,m.jsxs)(`div`,{className:`mn-popover abs`,style:{left:0,top:28},children:[(0,m.jsx)(`div`,{className:`mn-cover-grid`,children:ne.map(e=>(0,m.jsx)(`button`,{type:`button`,className:`mn-cover-swatch`,title:e.label,style:{background:e.style},onClick:()=>{M(e.id),de(!1),St({cover:e.id},!0)}},e.id))}),(0,m.jsx)(`div`,{className:`mn-menu-sep`}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>it.current?.click(),children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`↑`}),(0,m.jsx)(`span`,{children:t(`page.uploadCover`)})]})]})]})]}),O&&(0,m.jsxs)(`div`,{className:`mn-page-icon-row`,children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-page-icon-btn`,onClick:()=>{de(!1),le(e=>!e)},children:O}),ce&&(0,m.jsxs)(`div`,{className:`mn-popover abs`,style:{left:0,top:62,width:272},children:[(0,m.jsx)(`div`,{className:`mn-emoji-grid`,children:te.map(e=>(0,m.jsx)(`button`,{type:`button`,className:`mn-emoji-btn`,onClick:()=>{k(e),le(!1),St({icon:e},!0)},children:e},e))}),(0,m.jsx)(`div`,{className:`mn-menu-sep`}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item danger`,onClick:()=>{k(null),le(!1),St({icon:null},!0)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`✕`}),(0,m.jsx)(`span`,{children:t(`page.removeIcon`)})]})]})]}),(0,m.jsx)(`input`,{ref:nt,type:`text`,className:`mn-title-input`,value:E,placeholder:t(`page.titlePlaceholder`),onCompositionStart:()=>{ot.current=!0},onCompositionEnd:e=>{ot.current=!1,St({title:e.currentTarget.value})},onChange:e=>{let t=e.target.value;D(t),St({title:t})},onKeyDown:e=>{e.key===`Enter`&&!e.nativeEvent.isComposing&&(e.preventDefault(),G?.commands.focus(`start`))}})]}),n.databaseId&&!a&&Bt.length>0&&(0,m.jsx)(`div`,{className:`mn-db-peek-props`,style:{padding:`10px 0 14px`,marginBottom:14,borderTop:`1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08))`,borderBottom:`1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08))`},children:Bt.map(e=>{let n=pe[e.type];return(0,m.jsxs)(`div`,{className:`mn-db-peek-prop-row`,children:[(0,m.jsxs)(`div`,{className:`mn-db-peek-prop-label`,title:e.name,children:[(0,m.jsx)(`span`,{style:{fontSize:12,opacity:.72,width:16,textAlign:`center`,flexShrink:0},children:n.icon}),(0,m.jsx)(`span`,{style:{overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`},children:e.name})]}),(0,m.jsx)(`div`,{className:`mn-db-peek-prop-value`,children:(0,m.jsx)(Oe,{property:e,row:zt,value:U[e.id],relationTargets:e.type===`relation`?we[e.id]:void 0,onChange:t=>void Ft(e,t),onCreateOption:Se?It:void 0,onOpenRow:Lt,t})})]},e.id)})}),(0,m.jsxs)(`div`,{ref:tt,className:`mn-editor-wrap`,onMouseEnter:()=>{et.current!==null&&(window.clearTimeout(et.current),et.current=null)},onMouseMove:e=>{if(et.current!==null&&(window.clearTimeout(et.current),et.current=null),!G||!tt.current||Je||e.target?.closest(`.mn-block-handle`))return;let t=h2(G,tt.current,e.clientY);Ge(t)},onMouseLeave:()=>{Ke||Je||(et.current!==null&&window.clearTimeout(et.current),et.current=window.setTimeout(()=>{et.current=null,Ge(null)},180))},children:[We&&(0,m.jsx)(`button`,{type:`button`,className:`mn-block-handle`,style:{top:We.top,left:We.left},title:`Drag to move · Click for options`,onMouseEnter:()=>{et.current!==null&&(window.clearTimeout(et.current),et.current=null)},onMouseMove:()=>{et.current!==null&&(window.clearTimeout(et.current),et.current=null)},onMouseDown:e=>{if(e.button!==0)return;e.preventDefault(),$e.current=!1;let t=e.clientY,n=We,r=e=>{Math.abs(e.clientY-t)>4&&($e.current=!0,a(),Ye(n))},i=()=>{a()},a=()=>{window.removeEventListener(`mousemove`,r),window.removeEventListener(`mouseup`,i)};window.addEventListener(`mousemove`,r),window.addEventListener(`mouseup`,i)},onClick:e=>{if(e.stopPropagation(),$e.current){$e.current=!1;return}let t=e.currentTarget.getBoundingClientRect();qe({x:t.left,y:t.bottom+4,block:We})},"aria-label":`Block menu`,children:(0,m.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 14 14`,fill:`currentColor`,"aria-hidden":`true`,children:[(0,m.jsx)(`circle`,{cx:`4.5`,cy:`3`,r:`1.2`}),(0,m.jsx)(`circle`,{cx:`9.5`,cy:`3`,r:`1.2`}),(0,m.jsx)(`circle`,{cx:`4.5`,cy:`7`,r:`1.2`}),(0,m.jsx)(`circle`,{cx:`9.5`,cy:`7`,r:`1.2`}),(0,m.jsx)(`circle`,{cx:`4.5`,cy:`11`,r:`1.2`}),(0,m.jsx)(`circle`,{cx:`9.5`,cy:`11`,r:`1.2`})]})}),Xe!==null&&(0,m.jsx)(`div`,{className:`mn-drop-indicator`,style:{top:Xe}}),(0,m.jsx)(Ey,{t,onOpenRow:Lt,onOpenDatabasePage:Rt,availableDatabases:c,refreshKey:l,children:(0,m.jsx)(Ep,{editor:G})})]}),(0,m.jsxs)(`section`,{className:`mn-backlinks`,children:[(0,m.jsxs)(`button`,{type:`button`,className:`mn-backlinks-toggle`,onClick:()=>_e(e=>!e),children:[(0,m.jsx)(`span`,{children:ge?`▾`:`▸`}),(0,m.jsx)(`span`,{children:t(`page.backlinks`,{count:L.length})})]}),ge&&(0,m.jsx)(`div`,{className:`mn-backlinks-list`,children:L.length===0?(0,m.jsx)(`div`,{className:`mn-tree-empty`,style:{paddingLeft:4},children:t(`page.noBacklinks`)}):L.map(e=>(0,m.jsxs)(`button`,{type:`button`,className:`mn-backlink-item`,onClick:()=>d(e.id),children:[(0,m.jsx)(`span`,{children:e.icon||`📄`}),(0,m.jsx)(`span`,{children:e.title||t(`page.untitled`)})]},e.id))})]})]})]}),be&&G&&(0,m.jsx)(l2,{t,mode:be.mode,editor:G,anchor:be.anchor,selectionRange:be.selectionRange,selectedText:be.selectedText,pageContext:be.pageContext,onClose:()=>xe(null),onApplied:()=>St({contentJson:G.getJSON()},!0),onToast:w}),(0,m.jsx)(`input`,{ref:rt,type:`file`,accept:`image/png,image/jpeg,image/webp,image/gif,image/svg+xml`,style:{display:`none`},onChange:e=>{let t=e.target.files?.[0];e.target.value=``,t&&G&&Ct(G,t)}}),(0,m.jsx)(`input`,{ref:it,type:`file`,accept:`image/png,image/jpeg,image/webp,image/gif,image/svg+xml`,style:{display:`none`},onChange:e=>{let t=e.target.files?.[0];e.target.value=``,t&&Ut(t)}}),De&&G&&typeof document<`u`&&(0,p.createPortal)((0,m.jsx)(`div`,{className:`mn-popover`,style:{left:Math.max(8,Math.min(De.left,window.innerWidth-280)),top:Math.max(8,Math.min(De.top,window.innerHeight-320)),width:268,zIndex:9100},onMouseDown:e=>e.preventDefault(),children:De.kind===`slash`?_t.length===0?(0,m.jsx)(`div`,{className:`mn-tree-empty`,style:{paddingLeft:8},children:t(`slash.noResults`)}):_t.map((e,n)=>(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item${n===Ae?` active`:``}`,onMouseEnter:()=>W(n),onClick:()=>Et(G,e,De.range),children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:e.icon}),(0,m.jsxs)(`span`,{className:`mn-menu-meta`,children:[(0,m.jsx)(`span`,{children:t(e.labelKey)}),(0,m.jsx)(`span`,{className:`mn-menu-desc`,children:e.desc})]})]},e.id)):vt.length===0?(0,m.jsx)(`div`,{className:`mn-tree-empty`,style:{paddingLeft:8},children:t(`link.noPages`)}):vt.map((e,n)=>(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item${n===Ae?` active`:``}`,onMouseEnter:()=>W(n),onClick:()=>Dt(G,e,De.range),children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:e.icon||`📄`}),(0,m.jsx)(`span`,{className:`mn-tree-label`,children:e.title||t(`page.untitled`)})]},e.id))}),document.body),je&&G&&typeof document<`u`&&(0,p.createPortal)((0,m.jsxs)(`div`,{className:`mn-bubble`,style:{left:je.left,top:je.top},onClick:e=>e.stopPropagation(),children:[(0,m.jsxs)(`button`,{type:`button`,className:`mn-bubble-btn ai`,title:t(`ai.bubbleTooltip`),onMouseDown:e=>e.preventDefault(),onClick:()=>{let{from:e,to:t}=G.state.selection,n=G.state.doc.textBetween(e,t,`
`),r=G.getText({blockSeparator:`

`}).slice(0,6e3);xe({mode:`selection`,anchor:{left:je.left,top:je.top+42},selectionRange:{from:e,to:t},selectedText:n,pageContext:`${E?`# ${E}\n\n`:``}${r}`}),Me(null),Fe(null)},children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,children:`✦`}),(0,m.jsx)(`span`,{children:t(`ai.bubbleLabel`)})]}),(0,m.jsx)(`div`,{className:`mn-bubble-sep`}),(0,m.jsx)(`button`,{type:`button`,className:`mn-bubble-btn${G.isActive(`bold`)?` active`:``}`,title:t(`bubble.bold`),onMouseDown:e=>e.preventDefault(),onClick:()=>G.chain().focus().toggleBold().run(),children:(0,m.jsx)(`b`,{children:`B`})}),(0,m.jsx)(`button`,{type:`button`,className:`mn-bubble-btn${G.isActive(`italic`)?` active`:``}`,title:t(`bubble.italic`),onMouseDown:e=>e.preventDefault(),onClick:()=>G.chain().focus().toggleItalic().run(),children:(0,m.jsx)(`i`,{children:`I`})}),(0,m.jsx)(`button`,{type:`button`,className:`mn-bubble-btn${G.isActive(`underline`)?` active`:``}`,title:t(`bubble.underline`),onMouseDown:e=>e.preventDefault(),onClick:()=>G.chain().focus().toggleUnderline().run(),children:(0,m.jsx)(`u`,{children:`U`})}),(0,m.jsx)(`button`,{type:`button`,className:`mn-bubble-btn${G.isActive(`strike`)?` active`:``}`,title:t(`bubble.strike`),onMouseDown:e=>e.preventDefault(),onClick:()=>G.chain().focus().toggleStrike().run(),children:(0,m.jsx)(`s`,{children:`S`})}),(0,m.jsx)(`button`,{type:`button`,className:`mn-bubble-btn${G.isActive(`code`)?` active`:``}`,title:t(`bubble.code`),onMouseDown:e=>e.preventDefault(),onClick:()=>G.chain().focus().toggleCode().run(),children:`</>`}),(0,m.jsx)(`div`,{className:`mn-bubble-sep`}),(0,m.jsx)(`button`,{type:`button`,className:`mn-bubble-btn${G.isActive(`link`)||Pe===`link`?` active`:``}`,title:t(`bubble.link`),onMouseDown:e=>e.preventDefault(),onClick:()=>{Ot();let e=String(G.getAttributes(`link`).href||``);Le(e),ze(null),Fe(e=>e===`link`?null:`link`)},children:`🔗`}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-bubble-btn mn-bubble-color-btn${Pe===`color`?` active`:``}`,title:t(`bubble.color`),onMouseDown:e=>e.preventDefault(),onClick:()=>{Ot(),ze(null),Fe(e=>e===`color`?null:`color`)},children:[(0,m.jsx)(`span`,{className:`mn-bubble-color-glyph`,style:{color:G.getAttributes(`textStyle`).color||void 0,background:G.getAttributes(`highlight`).color||void 0},children:`A`}),(0,m.jsx)(`span`,{className:`mn-bubble-caret`,"aria-hidden":`true`,children:`▾`})]}),(0,m.jsx)(`button`,{type:`button`,className:`mn-bubble-btn`,title:t(`bubble.clearFormat`),onMouseDown:e=>e.preventDefault(),onClick:()=>{Fe(null),G.chain().focus().unsetAllMarks().run()},children:`Tx`}),(0,m.jsx)(`div`,{className:`mn-bubble-sep`}),(0,m.jsxs)(`select`,{className:`mn-bubble-btn`,style:{fontSize:12,paddingRight:2},value:G.isActive(`heading`,{level:1})?`h1`:G.isActive(`heading`,{level:2})?`h2`:G.isActive(`heading`,{level:3})?`h3`:`paragraph`,onChange:e=>{let t=e.target.value;t===`paragraph`?G.chain().focus().setParagraph().run():t===`h1`?G.chain().focus().setHeading({level:1}).run():t===`h2`?G.chain().focus().setHeading({level:2}).run():t===`h3`&&G.chain().focus().setHeading({level:3}).run()},children:[(0,m.jsx)(`option`,{value:`paragraph`,children:t(`block.paragraph`)}),(0,m.jsx)(`option`,{value:`h1`,children:t(`block.h1`)}),(0,m.jsx)(`option`,{value:`h2`,children:t(`block.h2`)}),(0,m.jsx)(`option`,{value:`h3`,children:t(`block.h3`)})]})]}),document.body),je&&Pe&&G&&typeof document<`u`&&(0,p.createPortal)((()=>{let e=Pe===`link`?320:260,n=Pe===`link`?104:248,r=Math.max(12,Math.min(je.left,window.innerWidth-e-12)),i=je.top+42+n>window.innerHeight-12&&je.top-n-8>=12?je.top-n-8:Math.min(je.top+42,Math.max(12,window.innerHeight-n-12)),a=String(G.getAttributes(`textStyle`).color||``).toLowerCase(),o=String(G.getAttributes(`highlight`).color||``).toLowerCase(),s=String(G.getAttributes(`link`).href||``);return(0,m.jsx)(`div`,{className:`mn-bubble-subpop`,style:{left:r,top:i},onClick:e=>e.stopPropagation(),children:Pe===`link`?(0,m.jsxs)(`form`,{className:`mn-link-pop`,onSubmit:e=>{e.preventDefault(),Nt()},children:[(0,m.jsxs)(`div`,{className:`mn-link-row`,children:[(0,m.jsx)(`input`,{ref:Ue,type:`text`,className:`mn-link-input`,placeholder:t(`bubble.linkPlaceholder`),value:Ie,onChange:e=>{Le(e.target.value),Re&&ze(null)}}),(0,m.jsx)(`button`,{type:`submit`,className:`mn-link-apply`,children:t(`bubble.linkApply`)})]}),Re&&(0,m.jsx)(`div`,{className:`mn-subpop-err`,children:Re}),s&&(0,m.jsxs)(`div`,{className:`mn-link-actions`,children:[(0,m.jsxs)(`button`,{type:`button`,className:`mn-link-action-btn`,onClick:()=>{let e=se(s);e&&window.open(e,`_blank`,`noopener,noreferrer`)},children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,children:`↗`}),(0,m.jsx)(`span`,{children:t(`bubble.linkOpen`)})]}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-link-action-btn danger`,onClick:()=>{kt(e=>e.extendMarkRange(`link`).unsetLink()),Le(``),ze(null),Fe(null)},children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,children:`×`}),(0,m.jsx)(`span`,{children:t(`bubble.linkRemove`)})]})]})]}):(0,m.jsxs)(`div`,{className:`mn-color-pop`,children:[Be.length>0&&(0,m.jsxs)(`div`,{className:`mn-color-section`,children:[(0,m.jsx)(`div`,{className:`mn-color-section-title`,children:t(`bubble.recentColors`)}),(0,m.jsx)(`div`,{className:`mn-color-recent-row`,children:Be.map((e,n)=>(0,m.jsx)(`button`,{type:`button`,className:`mn-color-chip`,title:`${e.kind===`text`?t(`bubble.textColor`):t(`bubble.bgColor`)}: ${e.value}`,style:e.kind===`text`?{color:e.value}:{background:e.value},onMouseDown:e=>e.preventDefault(),onClick:()=>{e.kind===`text`?jt(e.value,!0):Mt(e.value,!0)},children:`A`},`${e.kind}:${e.value}:${n}`))})]}),(0,m.jsxs)(`div`,{className:`mn-color-section`,children:[(0,m.jsx)(`div`,{className:`mn-color-section-title`,children:t(`bubble.textColor`)}),(0,m.jsx)(`div`,{className:`mn-color-grid`,children:ae.map(e=>{let t=e.value?a===e.value.toLowerCase():!a;return(0,m.jsx)(`button`,{type:`button`,className:`mn-color-chip${t?` active`:``}`,title:e.label,style:{color:e.value||void 0},onMouseDown:e=>e.preventDefault(),onClick:()=>jt(e.value,!!e.value),children:`A`},`tc_${e.id||`default`}`)})})]}),(0,m.jsxs)(`div`,{className:`mn-color-section`,children:[(0,m.jsx)(`div`,{className:`mn-color-section-title`,children:t(`bubble.bgColor`)}),(0,m.jsx)(`div`,{className:`mn-color-grid`,children:oe.map(e=>{let t=e.value?o===e.value.toLowerCase():!o;return(0,m.jsx)(`button`,{type:`button`,className:`mn-color-chip${t?` active`:``}`,title:e.label,style:{background:e.value||void 0},onMouseDown:e=>e.preventDefault(),onClick:()=>Mt(e.value,!!e.value),children:`A`},`bg_${e.id||`default`}`)})})]})]})})})(),document.body),ve&&(0,m.jsx)(`div`,{className:`mn-modal-backdrop`,style:{zIndex:8700},onClick:()=>ye(null),children:(0,m.jsx)(`div`,{style:{width:`min(440px, calc(100vw - 32px))`},onClick:e=>e.stopPropagation(),children:(0,m.jsx)(jy,{spaceId:T.spaceId,parentId:T.id,mode:ve,availableDatabases:c,t,onDatabaseCreated:()=>x?.(),onSelect:Pt,onCancel:()=>ye(null)})})}),Ke&&typeof document<`u`&&(0,p.createPortal)((0,m.jsxs)(`div`,{className:`mn-popover`,style:{left:Math.max(8,Math.min(Ke.x,window.innerWidth-230)),top:Math.max(8,Math.min(Ke.y,window.innerHeight-360)),width:215,zIndex:9200},onClick:e=>e.stopPropagation(),children:[(0,m.jsx)(`div`,{className:`mn-menu-label`,children:t(`block.turnInto`)}),[[`paragraph`,`block.paragraph`,`¶`],[`h1`,`block.h1`,`H1`],[`h2`,`block.h2`,`H2`],[`h3`,`block.h3`,`H3`],[`taskList`,`block.taskList`,`☑`],[`bulletList`,`block.bulletList`,`•`],[`quote`,`block.quote`,`❝`],[`code`,`block.code`,`</>`]].map(([e,n,r])=>(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>K(`turn`,Ke.block,e),children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:r}),(0,m.jsx)(`span`,{children:t(n)})]},e)),(0,m.jsx)(`div`,{className:`mn-menu-sep`}),(0,m.jsx)(`div`,{className:`mn-menu-label`,children:t(`block.bgColor`)}),(0,m.jsx)(`div`,{className:`mn-color-row`,children:H.map(e=>(0,m.jsx)(`button`,{type:`button`,className:`mn-swatch`,title:e.label,style:{background:e.color},onClick:()=>K(`bg`,Ke.block,e.id),children:e.id?``:`∅`},e.id||`none`))}),(0,m.jsx)(`div`,{className:`mn-menu-sep`}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>K(`duplicate`,Ke.block),children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`⧉`}),(0,m.jsx)(`span`,{children:t(`block.duplicate`)})]}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item danger`,onClick:()=>K(`delete`,Ke.block),children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`🗑️`}),(0,m.jsx)(`span`,{children:t(`block.delete`)})]})]}),document.body)]})}function _2({t:e,sidebarMode:t}){let[n,r]=(0,f.useState)(()=>t.get());(0,f.useEffect)(()=>t.subscribe(()=>r(t.get())),[t]);let i=[{value:`keep`,title:e(`settings.sidebarMode.keepTitle`),desc:e(`settings.sidebarMode.keepDesc`)},{value:`replace`,title:e(`settings.sidebarMode.replaceTitle`),desc:e(`settings.sidebarMode.replaceDesc`)}];return(0,m.jsxs)(`section`,{className:`mn-settings-card`,"aria-label":e(`settings.sidebarMode.title`),children:[(0,m.jsx)(`div`,{className:`mn-settings-title`,children:e(`settings.sidebarMode.title`)}),(0,m.jsx)(`div`,{className:`mn-settings-desc`,children:e(`settings.sidebarMode.desc`)}),(0,m.jsx)(`div`,{className:`mn-settings-options`,role:`radiogroup`,"aria-label":e(`settings.sidebarMode.title`),children:i.map(e=>{let r=n===e.value;return(0,m.jsxs)(`label`,{className:`mn-settings-opt${r?` active`:``}`,children:[(0,m.jsx)(`input`,{type:`radio`,name:`mn-sidebar-mode`,value:e.value,checked:r,onChange:()=>t.set(e.value)}),(0,m.jsxs)(`span`,{className:`mn-settings-opt-body`,children:[(0,m.jsx)(`span`,{className:`mn-settings-opt-title`,children:e.title}),(0,m.jsx)(`span`,{className:`mn-settings-opt-desc`,children:e.desc})]})]},e.value)})})]})}function v2(e){return!e.segments||e.segments.length===0?(0,m.jsx)(m.Fragment,{children:e.fallback}):(0,m.jsx)(m.Fragment,{children:e.segments.map((e,t)=>e.match?(0,m.jsx)(`mark`,{children:e.text},t):(0,m.jsx)(`span`,{children:e.text},t))})}function y2(e){let{t,onClose:n,onSelect:r}=e,[i,a]=(0,f.useState)(``),[o,s]=(0,f.useState)([]),[c,l]=(0,f.useState)(0),[u,d]=(0,f.useState)(!1),p=(0,f.useRef)(null);return(0,f.useEffect)(()=>{p.current?.focus()},[]),(0,f.useEffect)(()=>{let e=new AbortController,t=window.setTimeout(()=>{d(!0),y.search(i,{limit:20},e.signal).then(e=>{s(e),l(0)}).catch(()=>{}).finally(()=>d(!1))},i?120:0);return()=>{window.clearTimeout(t),e.abort()}},[i]),(0,m.jsx)(`div`,{className:`mn-modal-backdrop`,onClick:n,children:(0,m.jsxs)(`div`,{className:`mn-modal`,onClick:e=>e.stopPropagation(),role:`dialog`,"aria-modal":`true`,children:[(0,m.jsx)(`input`,{ref:p,className:`mn-switcher-input`,type:`text`,value:i,onChange:e=>a(e.target.value),onKeyDown:e=>{if(e.key===`ArrowDown`)e.preventDefault(),l(e=>o.length===0?0:(e+1)%o.length);else if(e.key===`ArrowUp`)e.preventDefault(),l(e=>o.length===0?0:(e-1+o.length)%o.length);else if(e.key===`Enter`){e.preventDefault();let t=o[c];t&&r(t.id)}else e.key===`Escape`&&(e.preventDefault(),n())},placeholder:t(`search.placeholder`)}),(0,m.jsxs)(`div`,{className:`mn-switcher-list`,children:[(0,m.jsx)(`div`,{className:`mn-menu-label`,children:i.trim()?t(`search.results`):t(`search.recent`)}),u&&o.length===0&&(0,m.jsx)(`div`,{className:`mn-tree-empty`,children:t(`common.loading`)}),!u&&o.length===0&&(0,m.jsx)(`div`,{className:`mn-tree-empty`,children:t(`search.empty`)}),o.map((e,n)=>(0,m.jsxs)(`button`,{type:`button`,className:`mn-switcher-item${n===c?` active`:``}`,onMouseEnter:()=>l(n),onClick:()=>r(e.id),children:[(0,m.jsxs)(`div`,{className:`mn-switcher-item-top`,children:[(0,m.jsxs)(`span`,{style:{overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`},children:[(0,m.jsx)(`span`,{style:{marginRight:6},children:e.icon||`📄`}),(0,m.jsx)(v2,{segments:e.titleSegments,fallback:e.title||t(`page.untitled`)})]}),(0,m.jsxs)(`span`,{className:`mn-switcher-space`,children:[e.spaceIcon,` `,e.spaceName]})]}),e.snippet&&(0,m.jsx)(`div`,{className:`mn-switcher-snippet`,children:(0,m.jsx)(v2,{segments:e.snippetSegments,fallback:e.snippet})})]},e.id))]}),(0,m.jsx)(`div`,{className:`mn-switcher-foot`,children:t(`search.hint`)})]})})}function b2({pageId:e,database:t=null,row:n=null,relationTargets:r={},initialWidth:i=620,onClose:a,onOpenFullPage:o,onUpdateProperty:s,onTriggerAiAutofill:c,aiBusyKeys:l,onCreateOption:u,renderPageEditor:d,t:p}){de();let h=(e,t)=>p?p(e):t,[g,_]=(0,f.useState)(()=>Math.min(960,Math.max(400,i))),[v,y]=(0,f.useState)(!1),b=(0,f.useRef)(null),x=(0,f.useMemo)(()=>t?[...t.properties].filter(e=>e.type!==`title`).sort((e,t)=>e.sortOrder-t.sortOrder):[],[t]);(0,f.useEffect)(()=>{let e=e=>{e.key===`Escape`&&!e.defaultPrevented&&a()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[a]);let S=(0,f.useCallback)(e=>{e.preventDefault(),b.current={x:e.clientX,w:g},y(!0);let t=e=>{if(!b.current)return;let t=b.current.x-e.clientX,n=Math.min(960,Math.max(400,b.current.w+t));_(n)},n=()=>{b.current=null,y(!1),window.removeEventListener(`mousemove`,t),window.removeEventListener(`mouseup`,n)};window.addEventListener(`mousemove`,t),window.addEventListener(`mouseup`,n)},[g]);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`mn-db-peek-backdrop`,onClick:a}),(0,m.jsxs)(`aside`,{className:`mn-db-peek-drawer`,style:{width:g},role:`dialog`,"aria-label":n?.title||h(`db.peek.previewAria`,`Page preview`),onClick:e=>e.stopPropagation(),children:[(0,m.jsx)(`div`,{className:`mn-db-peek-resizer${v?` dragging`:``}`,onMouseDown:S,title:h(`db.peek.dragToResize`,`Drag to resize`)}),(0,m.jsxs)(`div`,{className:`mn-db-peek-head`,children:[(0,m.jsxs)(`div`,{className:`mn-db-peek-head-left`,children:[t&&(0,m.jsxs)(`span`,{className:`mn-db-peek-head-title`,children:[t.icon?`${t.icon} `:``,t.title||h(`db.peek.database`,`Database`)]}),t&&(0,m.jsx)(`span`,{style:{opacity:.4},children:`/`}),(0,m.jsxs)(`span`,{className:`mn-db-peek-head-title`,style:{color:`var(--dsw-alias-label-primary, #1f2329)`},children:[n?.icon?`${n.icon} `:``,n?.title||h(`page.untitled`,`Untitled`)]})]}),(0,m.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:4,flexShrink:0},children:[(0,m.jsxs)(`button`,{type:`button`,className:`mn-db-btn sm outline`,onClick:()=>o(e),children:[`⤢ `,h(`db.peek.openFullPage`,`Open full page`)]}),(0,m.jsx)(`button`,{type:`button`,className:`mn-db-btn sm icon`,"aria-label":h(`db.peek.closeAria`,`Close side peek`),title:h(`db.peek.closeTitle`,`Close (Esc)`),onClick:a,children:`✕`})]})]}),(0,m.jsxs)(`div`,{className:`mn-db-peek-body`,children:[t&&n&&x.length>0&&(0,m.jsx)(`div`,{className:`mn-db-peek-props`,children:x.map(t=>{let i=pe[t.type],a=n.properties[t.id];return(0,m.jsxs)(`div`,{className:`mn-db-peek-prop-row`,children:[(0,m.jsxs)(`div`,{className:`mn-db-peek-prop-label`,title:t.name,children:[(0,m.jsx)(`span`,{style:{fontSize:12,opacity:.72,width:16,textAlign:`center`,flexShrink:0},children:i.icon}),(0,m.jsx)(`span`,{style:{overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`},children:t.name})]}),(0,m.jsx)(`div`,{className:`mn-db-peek-prop-value`,children:(0,m.jsx)(Oe,{property:t,row:n,value:a,readOnly:!s,relationTargets:t.type===`relation`?r[t.id]:void 0,onChange:n=>s?.(e,t,n),onCreateOption:u,onOpenRow:e=>o(e),onTriggerAiAutofill:t.type===`ai_autofill`?c:void 0,aiGenerating:t.type===`ai_autofill`&&!!l?.has(`${n.pageId}:${t.id}`),t:p})})]},t.id)})}),(0,m.jsx)(`div`,{className:`mn-db-peek-editor`,children:d(e)})]})]})]})}function x2({size:e=14,d:t,w:n=1.45,children:r}){return(0,m.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:n,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:t?(0,m.jsx)(`path`,{d:t}):r})}function S2({open:e}){return(0,m.jsx)(`svg`,{width:`8`,height:`8`,viewBox:`0 0 8 8`,className:`mn-ft-arrow${e?` open`:``}`,"aria-hidden":`true`,children:(0,m.jsx)(`path`,{d:`M2 1.2L6.6 4 2 6.8z`,fill:`currentColor`})})}let C2=({open:e})=>(0,m.jsx)(x2,{d:e?`M2 4.5V12a1 1 0 0 0 1 1h10l1.2-5H4.2L3 12M2 4.5A1 1 0 0 1 3 3.5h3.2l1.2 1.5H13a1 1 0 0 1 1 1V8`:`M2 4.5A1 1 0 0 1 3 3.5h3.2l1.2 1.5H13a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z`,w:1.4}),w2=({size:e=14})=>(0,m.jsx)(x2,{size:e,d:`M2.8 4.2h10.4M6 4.2V3a.8.8 0 0 1 .8-.8h2.4a.8.8 0 0 1 .8.8v1.2M4.4 4.2l.6 8.2a1 1 0 0 0 1 .9h4a1 1 0 0 0 1-.9l.6-8.2`}),T2=()=>(0,m.jsx)(x2,{w:1.4,children:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`ellipse`,{cx:`8`,cy:`4`,rx:`5`,ry:`2`}),(0,m.jsx)(`path`,{d:`M3 4v8c0 1.1 2.2 2 5 2s5-.9 5-2V4M3 8c0 1.1 2.2 2 5 2s5-.9 5-2`})]})}),E2=({page:e})=>e.icon?(0,m.jsx)(`span`,{children:e.icon}):(0,m.jsx)(x2,{w:1.35,d:e.kind===`database`?`M2.5 3.5h11v9h-11zM2.5 6.8h11M6.3 6.8v5.7`:`M4 2.5h5.5L12.5 5.5v8h-8.5zM6 8h4.5M6 10.5h3`});async function D2(e,t){let n=await fetch(e,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(t)}),r=await n.json().catch(()=>null);if(!n.ok||!r?.ok)throw Error(r?.error?.message||`HTTP ${n.status}`);return r.value}function O2(){let e={loaded:!1,loading:!1,error:null,spaces:[],pages:[],selectedPageId:null,activeSpaceId:null},t=new Set,n=n=>{e={...e,...n};for(let e of t)e()};return{getSnapshot(){return e},subscribe(e){return t.add(e),()=>{t.delete(e)}},async refresh(){if(!e.loading){n({loading:!0,error:null});try{let e=await D2(`/api/dsh-my-notion/bootstrap`,{});n({loaded:!0,loading:!1,error:null,spaces:Array.isArray(e?.spaces)?e.spaces:[],pages:Array.isArray(e?.pages)?e.pages:[]})}catch(e){n({loading:!1,error:e instanceof Error?e.message:String(e)})}}},applySync(e){n({loaded:!0,loading:!1,error:null,spaces:e.spaces,pages:e.pages,selectedPageId:e.selectedPageId,activeSpaceId:e.activeSpaceId})},async createPage(t,r){try{let i=(await D2(`/api/dsh-my-notion/pages/create`,{spaceId:t,parentId:r,title:``}))?.page;return i?(n({loaded:!0,pages:e.pages.some(e=>e.id===i.id)?e.pages:[...e.pages,i],selectedPageId:i.id,activeSpaceId:i.spaceId}),i.id):null}catch(e){return n({error:e instanceof Error?e.message:String(e)}),null}},async createDatabase(t,r,i){try{let a=(await D2(`/api/dsh-my-notion/databases/create`,{spaceId:t,parentId:r,template:i}))?.page;return a?(n({loaded:!0,pages:e.pages.some(e=>e.id===a.id)?e.pages.map(e=>e.id===a.id?a:e):[...e.pages,a],selectedPageId:a.id,activeSpaceId:a.spaceId}),a.id):null}catch(e){return n({error:e instanceof Error?e.message:String(e)}),null}},async trashPage(t){try{let r=await D2(`/api/dsh-my-notion/pages/trash`,{id:t}),i=Array.isArray(r?.trashedIds)?r.trashedIds:[t],a=new Set(i);return n({pages:e.pages.filter(e=>!a.has(e.id)),selectedPageId:e.selectedPageId&&a.has(e.selectedPageId)?null:e.selectedPageId}),i}catch(e){return n({error:e instanceof Error?e.message:String(e)}),[]}}}}let k2=O2();function A2(e){let{t,mode:n=`pinned`,pinned:r=n===`pinned`,width:i,onWidthChange:a,onCollapse:o,onTogglePin:s,spaces:c,pages:l,activeWorkspaceHints:u,selectedPageId:d,onSelectPage:p,onOpenSearch:h,onOpenTrash:g,onCreateSpace:_,onEditSpace:v,onDeleteSpace:y,onCreatePage:b,onCreateDatabase:x,onMovePage:S,onToggleFavorite:C,onDuplicatePage:w,onTrashPage:T}=e,E=(0,f.useMemo)(()=>new Set(u.map(e=>e.spaceId)),[u]),[D,O]=(0,f.useState)(()=>{let e=new Set;for(let t of c)(e.size===0||E.has(t.id))&&e.add(t.id);return e}),[k,A]=(0,f.useState)(()=>new Set),[j,M]=(0,f.useState)(null),[N,P]=(0,f.useState)(null),[F,I]=(0,f.useState)(null),[L,R]=(0,f.useState)(null),[z,B]=(0,f.useState)(!1),V=(0,f.useRef)(null),ee=e=>e.icon||(e.kind===`database`?`📊`:`📄`);(0,f.useEffect)(()=>{O(e=>{let t=!1,n=new Set(e);for(let e of c)n.size!==0&&!E.has(e.id)||n.has(e.id)||(n.add(e.id),t=!0);return t?n:e})},[c,E]),(0,f.useEffect)(()=>{if(!F&&!L)return;let e=()=>{I(null),R(null)},t=t=>{t.key===`Escape`&&e()};return window.addEventListener(`click`,e),window.addEventListener(`keydown`,t),()=>{window.removeEventListener(`click`,e),window.removeEventListener(`keydown`,t)}},[F,L]),(0,f.useEffect)(()=>{if(!z)return;let e=e=>{let t=V.current?.getBoundingClientRect().left??0,n=Math.min(440,Math.max(200,e.clientX-t));a(n)},t=()=>B(!1);return window.addEventListener(`mousemove`,e),window.addEventListener(`mouseup`,t),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`mouseup`,t)}},[z,a]);let te=(0,f.useMemo)(()=>new Map(l.map(e=>[e.id,e])),[l]),ne=(0,f.useMemo)(()=>l.filter(e=>e.isFavorite),[l]),re=(0,f.useMemo)(()=>{let e=new Map;for(let t of l){let n=`${t.spaceId}::${t.parentId??`__root__`}`,r=e.get(n);r?r.push(t):e.set(n,[t])}for(let t of e.values())t.sort((e,t)=>e.sortOrder-t.sortOrder||e.createdAt-t.createdAt);return e},[l]),H=(e,t)=>{let n=new Set,r=te.get(t);for(;r&&r.parentId&&!n.has(r.id);){if(n.add(r.id),r.parentId===e)return!0;r=te.get(r.parentId)}return!1},ie=e=>{O(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},ae=e=>{A(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},oe=(e,t)=>{let n=j;if(M(null),P(null),!n||n===e.id||H(n,e.id))return;if(t===`into`){A(t=>new Set(t).add(e.id)),S(n,e.spaceId,e.id);return}let r=(re.get(`${e.spaceId}::${e.parentId??`__root__`}`)??[]).filter(e=>e.id!==n),i=r.findIndex(t=>t.id===e.id),a;if(t===`before`)a=((i>0?r[i-1].sortOrder:e.sortOrder-1e3)+e.sortOrder)/2;else{let t=i<r.length-1?r[i+1].sortOrder:e.sortOrder+1e3;a=(e.sortOrder+t)/2}S(n,e.spaceId,e.parentId,a)},se=(e,n)=>{let r=re.get(`${e.spaceId}::${e.id}`)??[],i=k.has(e.id),a=d===e.id,o=N?.kind===`page`&&N.id===e.id?` drop-${N.zone}`:``;return(0,m.jsxs)(`div`,{children:[(0,m.jsxs)(`div`,{className:`mn-tree-row${a?` selected`:``}${o}`,style:{paddingLeft:8+n*16},draggable:!0,onDragStart:t=>{M(e.id),t.dataTransfer.effectAllowed=`move`,t.dataTransfer.setData(`text/plain`,e.id)},onDragEnd:()=>{M(null),P(null)},onDragOver:t=>{if(!j||j===e.id)return;t.preventDefault();let n=t.currentTarget.getBoundingClientRect(),r=(t.clientY-n.top)/n.height,i=r<.25?`before`:r>.75?`after`:`into`;P({kind:`page`,id:e.id,zone:i})},onDragLeave:()=>{P(t=>t?.kind===`page`&&t.id===e.id?null:t)},onDrop:t=>{t.preventDefault();let n=N?.kind===`page`&&N.id===e.id?N.zone:`into`;oe(e,n)},onClick:()=>p(e.id),onContextMenu:t=>{t.preventDefault(),I({kind:`page`,page:e,x:t.clientX,y:t.clientY})},children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-tree-toggle`,style:{visibility:r.length>0?`visible`:`hidden`},onClick:t=>{t.stopPropagation(),ae(e.id)},"aria-label":`Toggle children`,children:i?`▾`:`▸`}),(0,m.jsx)(`span`,{style:{flexShrink:0,fontSize:13},children:ee(e)}),(0,m.jsx)(`span`,{className:`mn-tree-label`,children:e.title||t(`page.untitled`)}),(0,m.jsxs)(`div`,{className:`mn-row-actions`,children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn sm`,title:t(`sidebar.addChild`),onClick:t=>{t.stopPropagation(),A(t=>new Set(t).add(e.id)),b(e.spaceId,e.id)},children:`+`}),(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn sm`,title:t(`sidebar.more`),onClick:t=>{t.stopPropagation();let n=t.currentTarget.getBoundingClientRect();I({kind:`page`,page:e,x:n.left,y:n.bottom+4})},children:`⋯`})]})]}),i&&r.map(e=>se(e,n+1))]},e.id)};return(0,m.jsxs)(`aside`,{ref:V,className:`mn-sidebar${n===`drawer`?` drawer`:``}`,style:{width:i},children:[(0,m.jsxs)(`div`,{className:`mn-sidebar-top`,children:[(0,m.jsxs)(`button`,{type:`button`,className:`mn-search-btn`,onClick:h,children:[(0,m.jsxs)(`span`,{children:[`🔍 `,t(`sidebar.search`)]}),(0,m.jsx)(`kbd`,{children:t(`sidebar.searchShortcut`)})]}),s&&(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn${r?` active`:``}`,title:t(r?`drawer.unpin`:`drawer.pin`),"aria-label":t(r?`drawer.unpin`:`drawer.pin`),"aria-pressed":r,onClick:s,children:`📌`}),(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn`,title:t(r?`sidebar.collapse`:`drawer.close`),onClick:o,"aria-label":t(r?`sidebar.collapse`:`drawer.close`),children:r?`«`:`✕`})]}),(0,m.jsxs)(`div`,{className:`mn-sidebar-scroll`,children:[ne.length>0&&(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`mn-section-header`,children:(0,m.jsx)(`span`,{children:t(`sidebar.favorites`)})}),ne.map(e=>(0,m.jsxs)(`div`,{className:`mn-tree-row${d===e.id?` selected`:``}`,style:{paddingLeft:10},onClick:()=>p(e.id),children:[(0,m.jsx)(`span`,{style:{flexShrink:0,fontSize:13},children:ee(e)}),(0,m.jsx)(`span`,{className:`mn-tree-label`,children:e.title||t(`page.untitled`)})]},`fav_${e.id}`))]}),(0,m.jsxs)(`div`,{children:[(0,m.jsxs)(`div`,{className:`mn-section-header`,children:[(0,m.jsx)(`span`,{children:t(`sidebar.spaces`)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn sm`,title:t(`sidebar.newSpace`),onClick:_,children:`+`})]}),c.map(e=>{let n=re.get(`${e.id}::__root__`)??[],r=D.has(e.id),i=E.has(e.id),a=N?.kind===`space`&&N.id===e.id;return(0,m.jsxs)(`div`,{className:`mn-space-group`,children:[(0,m.jsxs)(`div`,{className:`mn-space-row${a?` drop-into`:``}`,onClick:()=>ie(e.id),onContextMenu:t=>{t.preventDefault(),I({kind:`space`,space:e,x:t.clientX,y:t.clientY})},onDragOver:t=>{j&&(t.preventDefault(),P({kind:`space`,id:e.id}))},onDragLeave:()=>{P(t=>t?.kind===`space`&&t.id===e.id?null:t)},onDrop:t=>{t.preventDefault();let n=j;M(null),P(null),n&&(O(t=>new Set(t).add(e.id)),S(n,e.id,null))},children:[(0,m.jsx)(`span`,{style:{fontSize:10,opacity:.65,width:12,textAlign:`center`},children:r?`▾`:`▸`}),(0,m.jsx)(`span`,{style:{fontSize:14},children:e.icon}),(0,m.jsx)(`span`,{className:`mn-tree-label`,children:e.name}),(e.boundWorkspacePath||i)&&(0,m.jsx)(`span`,{className:`mn-space-badge`,title:e.boundWorkspacePath||void 0,children:t(`sidebar.workspaceBound`)}),(0,m.jsxs)(`div`,{className:`mn-row-actions`,children:[x&&(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn sm`,title:t(`sidebar.newDatabase`),onClick:t=>{t.stopPropagation(),O(t=>new Set(t).add(e.id));let n=t.currentTarget.getBoundingClientRect();R({spaceId:e.id,parentId:null,x:n.left,y:n.bottom+4})},children:`📊`}),(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn sm`,title:t(`sidebar.newPage`),onClick:t=>{t.stopPropagation(),O(t=>new Set(t).add(e.id)),b(e.id,null)},children:`+`}),(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn sm`,title:t(`sidebar.more`),onClick:t=>{t.stopPropagation();let n=t.currentTarget.getBoundingClientRect();I({kind:`space`,space:e,x:n.left,y:n.bottom+4})},children:`⋯`})]})]}),r&&(n.length>0?n.map(e=>se(e,0)):(0,m.jsx)(`div`,{className:`mn-tree-empty`,children:t(`sidebar.emptySpace`)}))]},e.id)})]})]}),(0,m.jsxs)(`div`,{className:`mn-sidebar-footer`,children:[(0,m.jsxs)(`button`,{type:`button`,className:`mn-trash-btn`,onClick:g,children:[(0,m.jsx)(`span`,{children:`🗑️`}),(0,m.jsx)(`span`,{children:t(`sidebar.trash`)})]}),(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn`,title:t(`sidebar.newSpace`),onClick:_,children:`+`})]}),(0,m.jsx)(`div`,{className:`mn-sidebar-resize${z?` dragging`:``}`,onMouseDown:e=>{e.preventDefault(),B(!0)}}),F&&(0,m.jsx)(`div`,{className:`mn-popover`,style:{left:Math.min(F.x,window.innerWidth-220),top:Math.min(F.y,window.innerHeight-240)},onClick:e=>e.stopPropagation(),children:F.kind===`page`?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=F.page;I(null),A(t=>new Set(t).add(e.id)),b(e.spaceId,e.id)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`+`}),(0,m.jsx)(`span`,{children:t(`sidebar.addChild`)})]}),x&&(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=F.page,{x:t,y:n}=F;I(null),A(t=>new Set(t).add(e.id)),R({spaceId:e.spaceId,parentId:e.id,x:t,y:n})},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`📊`}),(0,m.jsx)(`span`,{children:t(`sidebar.addChildDatabase`)})]}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=F.page;I(null),C(e)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:F.page.isFavorite?`★`:`☆`}),(0,m.jsx)(`span`,{children:F.page.isFavorite?t(`page.unfavorite`):t(`page.favorite`)})]}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=F.page;I(null),w(e)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`⧉`}),(0,m.jsx)(`span`,{children:t(`page.duplicate`)})]}),(0,m.jsx)(`div`,{className:`mn-menu-sep`}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item danger`,onClick:()=>{let e=F.page;I(null),T(e)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`🗑️`}),(0,m.jsx)(`span`,{children:t(`page.moveToTrash`)})]})]}):(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=F.space;I(null),b(e.id,null)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`+`}),(0,m.jsx)(`span`,{children:t(`sidebar.newPage`)})]}),x&&(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=F.space,{x:t,y:n}=F;I(null),O(t=>new Set(t).add(e.id)),R({spaceId:e.id,parentId:null,x:t,y:n})},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`📊`}),(0,m.jsx)(`span`,{children:t(`sidebar.newDatabase`)})]}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let e=F.space;I(null),v(e)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`✎`}),(0,m.jsx)(`span`,{children:t(`sidebar.renameSpace`)})]}),(0,m.jsx)(`div`,{className:`mn-menu-sep`}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item danger`,onClick:()=>{let e=F.space;I(null),window.confirm(t(`sidebar.deleteSpaceConfirm`))&&y(e)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`🗑️`}),(0,m.jsx)(`span`,{children:t(`sidebar.deleteSpace`)})]})]})}),L&&x&&(0,m.jsxs)(`div`,{className:`mn-popover`,style:{left:Math.min(L.x,window.innerWidth-220),top:Math.min(L.y,window.innerHeight-200),width:205},onClick:e=>e.stopPropagation(),children:[(0,m.jsx)(`div`,{className:`mn-menu-label`,children:t(`db.template.title`)}),[[`blank`,`⊞`,`db.template.blank`],[`tasks`,`◫`,`db.template.tasks`],[`notes`,`▦`,`db.template.notes`]].map(([e,n,r])=>(0,m.jsxs)(`button`,{type:`button`,className:`mn-menu-item`,onClick:()=>{let{spaceId:t,parentId:n}=L;R(null),x(t,n,e)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:n}),(0,m.jsx)(`span`,{children:t(r)})]},e))]})]})}function j2(e){let{t,mode:n,initial:r,workspaces:i,onClose:a,onSubmit:o}=e,[s,c]=(0,f.useState)(r?.name??``),[l,u]=(0,f.useState)(r?.icon??`📁`),[d,p]=(0,f.useState)(r?.boundWorkspacePath??``);return(0,m.jsx)(`div`,{className:`mn-modal-backdrop`,onClick:a,children:(0,m.jsxs)(`form`,{className:`mn-modal`,onSubmit:e=>{e.preventDefault();let t=s.trim();t&&o({name:t,icon:l||`📁`,boundWorkspacePath:d||null})},onClick:e=>e.stopPropagation(),style:{maxWidth:440},children:[(0,m.jsxs)(`div`,{className:`mn-modal-head`,children:[(0,m.jsx)(`h3`,{children:t(n===`create`?`space.modalTitle`:`space.editTitle`)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn`,onClick:a,"aria-label":t(`common.close`),children:`✕`})]}),(0,m.jsxs)(`div`,{className:`mn-modal-body`,children:[(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`label`,{className:`mn-field-label`,children:t(`space.nameLabel`)}),(0,m.jsx)(`input`,{className:`mn-input`,type:`text`,value:s,autoFocus:!0,placeholder:t(`sidebar.spaceNamePlaceholder`),onChange:e=>c(e.target.value)})]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`label`,{className:`mn-field-label`,children:t(`space.iconLabel`)}),(0,m.jsx)(`div`,{className:`mn-emoji-grid`,style:{border:`1px solid var(--dsw-alias-line-l1, rgba(0,0,0,0.1))`,borderRadius:8},children:te.slice(0,16).map(e=>(0,m.jsx)(`button`,{type:`button`,className:`mn-emoji-btn`,style:l===e?{background:`var(--dsw-alias-bg-layer-2, rgba(0,0,0,0.1))`}:void 0,onClick:()=>u(e),children:e},e))})]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`label`,{className:`mn-field-label`,children:t(`space.bindingLabel`)}),(0,m.jsxs)(`select`,{className:`mn-select`,value:d,onChange:e=>p(e.target.value),children:[(0,m.jsx)(`option`,{value:``,children:t(`sidebar.workspaceNone`)}),i.map(e=>(0,m.jsxs)(`option`,{value:e.path,children:[e.name,` (`,e.path,`)`]},e.path)),d&&!i.some(e=>e.path===d)&&(0,m.jsx)(`option`,{value:d,children:d})]})]})]}),(0,m.jsxs)(`div`,{className:`mn-modal-foot`,children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-shell-btn`,onClick:a,children:t(`common.cancel`)}),(0,m.jsx)(`button`,{type:`submit`,className:`mn-shell-btn primary`,disabled:!s.trim(),children:t(n===`create`?`common.create`:`common.save`)})]})]})})}function M2(e){if(!e)return`—`;let t=new Date(e);if(Number.isNaN(t.getTime()))return`—`;let n=e=>String(e).padStart(2,`0`);return`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`}function N2(e){let{t,items:n,spaces:r,loading:i,canGoBack:a,topbarLeading:o,topbarActions:s,onBack:c,onRestore:l,onPurge:u,onEmptyTrash:d}=e,[p,h]=(0,f.useState)(``),[g,_]=(0,f.useState)(null),[v,y]=(0,f.useState)(!1),[b,x]=(0,f.useState)(null);(0,f.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(g||v?(e.preventDefault(),_(null),y(!1)):a&&(e.preventDefault(),c()))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[g,v,a,c]);let S=(0,f.useMemo)(()=>{let e=new Map;for(let t of r)e.set(t.id,t);return e},[r]),C=(0,f.useMemo)(()=>{let e=new Map;for(let t of n){if(!t.parentId)continue;let n=e.get(t.parentId)??[];n.push(t),e.set(t.parentId,n)}let t=new Map,r=(t,n)=>{if(t.trashedAt===null)return 0;let i=0;for(let a of e.get(t.id)??[])n.has(a.id)||a.trashedAt===t.trashedAt&&(n.add(a.id),i+=1+r(a,n));return i};for(let e of n)t.set(e.id,r(e,new Set([e.id])));return t},[n]),w=(0,f.useMemo)(()=>{let e=p.trim().toLowerCase();return e?n.filter(n=>{let r=(n.title||t(`page.untitled`)).toLowerCase(),i=(S.get(n.spaceId)?.name||``).toLowerCase();return r.includes(e)||i.includes(e)}):n},[n,p,S,t]),T=async e=>{if(!b){x(e),_(null);try{await l(e)}finally{x(null)}}},E=async e=>{if(!b){x(e),_(null);try{await u(e)}finally{x(null)}}},D=async()=>{if(!b){x(`__empty__`),y(!1);try{await d()}finally{x(null)}}};return(0,m.jsxs)(`div`,{className:`mn-main`,children:[(0,m.jsxs)(`header`,{className:`mn-topbar`,children:[(0,m.jsxs)(`div`,{className:`mn-topbar-left`,children:[o,(0,m.jsxs)(`span`,{className:`mn-crumb-btn current`,style:{cursor:`default`},children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,children:`🗑️`}),(0,m.jsx)(`span`,{className:`mn-crumb-label`,children:t(`trash.title`)})]})]}),(0,m.jsxs)(`div`,{className:`mn-topbar-right`,children:[a&&(0,m.jsxs)(`button`,{type:`button`,className:`mn-shell-btn`,onClick:c,style:{padding:`4px 10px`,fontSize:12.5},children:[`← `,t(`trash.back`)]}),s]})]}),(0,m.jsx)(`div`,{className:`mn-scroll-area`,children:(0,m.jsxs)(`div`,{className:`mn-trash-page`,children:[(0,m.jsxs)(`div`,{className:`mn-trash-header`,children:[(0,m.jsxs)(`div`,{className:`mn-trash-title-group`,children:[(0,m.jsxs)(`h1`,{className:`mn-trash-title`,children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,children:`🗑️`}),(0,m.jsx)(`span`,{children:t(`trash.title`)}),(0,m.jsx)(`span`,{className:`mn-trash-pill`,children:t(`trash.count`,{count:n.length})})]}),(0,m.jsx)(`p`,{className:`mn-trash-subtitle`,children:t(`trash.subtitle`)})]}),n.length>0&&(0,m.jsx)(`div`,{className:`mn-trash-header-actions`,children:v?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-shell-btn mn-trash-btn-danger`,disabled:b!==null,onClick:()=>void D(),children:t(`trash.confirmEmptyAll`,{count:n.length})}),(0,m.jsx)(`button`,{type:`button`,className:`mn-shell-btn`,onClick:()=>y(!1),children:t(`common.cancel`)})]}):(0,m.jsx)(`button`,{type:`button`,className:`mn-shell-btn mn-trash-btn-outline-danger`,disabled:b!==null,onClick:()=>{_(null),y(!0)},children:t(`trash.emptyAll`)})})]}),n.length>0&&(0,m.jsx)(`div`,{className:`mn-trash-toolbar`,children:(0,m.jsx)(`input`,{type:`search`,className:`mn-trash-search`,placeholder:t(`trash.searchPlaceholder`),value:p,onChange:e=>h(e.target.value)})}),(0,m.jsxs)(`div`,{className:`mn-trash-list`,children:[i&&n.length===0&&(0,m.jsx)(`div`,{className:`mn-trash-empty`,children:t(`common.loading`)}),!i&&n.length===0&&(0,m.jsx)(`div`,{className:`mn-trash-empty`,children:t(`trash.empty`)}),!i&&n.length>0&&w.length===0&&(0,m.jsx)(`div`,{className:`mn-trash-empty`,children:t(`trash.noMatches`)}),w.map(e=>{let n=S.get(e.spaceId),r=C.get(e.id)??0,i=g===e.id,a=b===e.id||b===`__empty__`;return(0,m.jsxs)(`div`,{className:`mn-trash-item`,children:[(0,m.jsxs)(`div`,{className:`mn-trash-item-main`,children:[(0,m.jsx)(`span`,{className:`mn-trash-item-icon`,"aria-hidden":`true`,children:e.icon||(e.kind===`database`?`📊`:`📄`)}),(0,m.jsxs)(`div`,{className:`mn-trash-item-text`,children:[(0,m.jsxs)(`div`,{className:`mn-trash-item-title-row`,children:[(0,m.jsx)(`span`,{className:`mn-trash-item-title`,children:e.title||t(`page.untitled`)}),e.kind===`database`&&(0,m.jsx)(`span`,{className:`mn-trash-pill`,children:t(`trash.databaseBadge`)}),r>0&&(0,m.jsx)(`span`,{className:`mn-trash-pill`,children:t(`trash.withChildren`,{count:r})})]}),(0,m.jsxs)(`div`,{className:`mn-trash-meta`,children:[n&&(0,m.jsxs)(`span`,{children:[n.icon,` `,n.name]}),(0,m.jsx)(`span`,{children:t(`trash.deletedAt`,{time:M2(e.trashedAt)})})]})]})]}),(0,m.jsxs)(`div`,{className:`mn-trash-row-actions`,children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-shell-btn`,disabled:a,onClick:()=>void T(e.id),children:t(`trash.restore`)}),i?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-shell-btn mn-trash-btn-danger`,disabled:a,onClick:()=>void E(e.id),children:t(`trash.confirmPurge`)}),(0,m.jsx)(`button`,{type:`button`,className:`mn-shell-btn`,onClick:()=>_(null),children:t(`common.cancel`)})]}):(0,m.jsx)(`button`,{type:`button`,className:`mn-shell-btn mn-trash-btn-outline-danger`,disabled:a,onClick:()=>{y(!1),_(e.id)},children:t(`trash.purge`)})]})]},e.id)})]})]})})]})}let P2=`
${ce}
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
  -webkit-font-smoothing: antialiased;
}

.mn-workspace *, .mn-modal-backdrop * {
  box-sizing: border-box;
}

:where(.mn-workspace, .mn-popover, .mn-portal-menu, .mn-modal-backdrop, .mn-port-backdrop, .mn-bubble, .mn-bubble-subpop) :is(button, select, a[href], [role="button"]):focus-visible {
  outline: 2px solid color-mix(in srgb, var(--mn-accent) 55%, transparent);
  outline-offset: 1px;
}

:where(.mn-scroll-area, .mn-sidebar-scroll, .mn-popover, .mn-portal-menu, .mn-modal-body, .mn-switcher-list, .mn-port-body, .mn-portal-scroll-group) {
  scrollbar-width: thin;
  scrollbar-color: var(--dsh-scrollbar-thumb, rgba(127, 127, 127, 0.35)) transparent;
}

.mn-editor-wrap .ProseMirror ::selection {
  background: color-mix(in srgb, var(--mn-accent) 24%, transparent);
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
  transition: background-color var(--mn-dur-2) var(--mn-ease);
}

.mn-sidebar-resize:hover,
.mn-sidebar-resize.dragging {
  background: color-mix(in srgb, var(--mn-accent) 45%, transparent);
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
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.09));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12.5px;
  cursor: pointer;
  transition: border-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-search-btn:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.18));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-search-btn:focus-visible {
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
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
  border-radius: var(--mn-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  flex-shrink: 0;
  font-size: 13px;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), transform var(--mn-dur-1) var(--mn-ease);
}

.mn-icon-btn:active {
  transform: scale(0.97);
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
  border-radius: var(--mn-radius-sm);
  cursor: pointer;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 600;
  font-size: 13px;
  position: relative;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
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
  transition: opacity var(--mn-dur-2) var(--mn-ease);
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
  border-radius: var(--mn-radius-sm);
  cursor: pointer;
  color: var(--dsw-alias-label-secondary, #525866);
  font-size: 13px;
  position: relative;
  border-top: 2px solid transparent;
  border-bottom: 2px solid transparent;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-tree-row:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-tree-row.selected {
  background: var(--mn-accent-soft);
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
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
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
  border-radius: var(--mn-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12.5px;
  cursor: pointer;
  text-align: left;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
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
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-crumb-btn:hover,
.mn-crumb-btn.open {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-crumb-btn.current {
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 500;
}

.mn-crumb-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-crumb-caret {
  font-size: 10px;
  opacity: 0.5;
  flex-shrink: 0;
  transition: opacity var(--mn-dur-1) var(--mn-ease);
}

.mn-crumb-btn:hover .mn-crumb-caret,
.mn-crumb-btn.open .mn-crumb-caret {
  opacity: 0.9;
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
  transition: opacity var(--mn-dur-2) var(--mn-ease);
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
  border-radius: var(--mn-radius-md);
  cursor: pointer;
  backdrop-filter: blur(6px);
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease);
}

.mn-cover-btn:hover {
  background: rgba(15, 23, 42, 0.8);
}

.mn-page-container {
  width: 100%;
  max-width: calc(var(--dsh-chat-user-width, clamp(680px, 64%, 880px)) + 64px);
  margin: 0 auto;
  padding: 28px 32px 96px;
  position: relative;
  transition: max-width var(--mn-dur-2) var(--mn-ease);
  animation: mn-fade-in var(--mn-dur-3) var(--mn-ease) backwards;
}

.mn-page-container.full-width {
  max-width: 100%;
  padding: 28px 32px 96px;
}

.mn-header-controls {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  min-height: 24px;
  opacity: 0;
  transition: opacity var(--mn-dur-2) var(--mn-ease);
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
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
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
  border-radius: var(--mn-radius-md);
  cursor: pointer;
  margin-left: -6px;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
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
  font-size: 38px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.022em;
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
  line-height: 1.7;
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
  font-size: 28px;
  font-weight: 700;
  margin: 22px 0 8px;
  line-height: 1.28;
  letter-spacing: -0.015em;
}

.mn-editor-wrap .ProseMirror h2 {
  font-size: 22px;
  font-weight: 650;
  margin: 18px 0 6px;
  line-height: 1.32;
  letter-spacing: -0.01em;
}

.mn-editor-wrap .ProseMirror h3 {
  font-size: 18px;
  font-weight: 600;
  margin: 14px 0 4px;
  line-height: 1.38;
  letter-spacing: -0.005em;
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
  color: var(--mn-accent);
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, var(--mn-accent) 40%, transparent);
  text-underline-offset: 2px;
  transition: text-decoration-color var(--mn-dur-1) var(--mn-ease);
}

.mn-editor-wrap .ProseMirror a:hover {
  text-decoration-color: var(--mn-accent);
}

.mn-editor-wrap .ProseMirror code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.85em;
  padding: 0.16em 0.42em;
  border-radius: 4px;
  background: rgba(135, 131, 120, 0.15);
  color: #eb5757;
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
  color: inherit;
  padding: 0;
  font-size: inherit;
  border-radius: 0;
}

/* ---- Multi-language Syntax-Highlighted Code Block ----------------------- */

.mn-codeblock {
  margin: 10px 0;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.035));
  overflow: hidden;
}

.mn-codeblock-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.05));
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.03));
  user-select: none;
}

.mn-codeblock-lang {
  appearance: auto;
  height: 24px;
  padding: 0 6px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  outline: none;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-codeblock-lang:hover,
.mn-codeblock-lang:focus {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-codeblock-copy {
  appearance: none;
  height: 24px;
  padding: 0 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease);
}

.mn-codeblock-copy:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-codeblock-copy.copied {
  color: #059669;
  border-color: rgba(5, 150, 105, 0.35);
}

.mn-editor-wrap .ProseMirror .mn-codeblock-pre {
  margin: 0;
  padding: 12px 16px;
  border: none;
  border-radius: 0;
  background: transparent;
  overflow-x: auto;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.55;
}

.mn-editor-wrap .ProseMirror .mn-codeblock-pre code {
  background: transparent;
  color: inherit;
  padding: 0;
  font-size: inherit;
  border-radius: 0;
  white-space: pre;
}

.mn-codeblock .hljs-comment,
.mn-codeblock .hljs-quote {
  color: #6e7781;
  font-style: italic;
}

.mn-codeblock .hljs-keyword,
.mn-codeblock .hljs-selector-tag,
.mn-codeblock .hljs-doctag,
.mn-codeblock .hljs-formula {
  color: #cf222e;
}

.mn-codeblock .hljs-string,
.mn-codeblock .hljs-regexp,
.mn-codeblock .hljs-addition,
.mn-codeblock .hljs-attribute {
  color: #0a7c5c;
}

.mn-codeblock .hljs-number,
.mn-codeblock .hljs-literal,
.mn-codeblock .hljs-variable,
.mn-codeblock .hljs-template-variable,
.mn-codeblock .hljs-attr,
.mn-codeblock .hljs-selector-attr {
  color: #0969da;
}

.mn-codeblock .hljs-title,
.mn-codeblock .hljs-title.function_,
.mn-codeblock .hljs-title.class_,
.mn-codeblock .hljs-section,
.mn-codeblock .hljs-name {
  color: #8250df;
}

.mn-codeblock .hljs-built_in,
.mn-codeblock .hljs-type,
.mn-codeblock .hljs-symbol,
.mn-codeblock .hljs-bullet,
.mn-codeblock .hljs-meta {
  color: #bc4c00;
}

.mn-codeblock .hljs-deletion {
  color: #cf222e;
  background: rgba(207, 34, 46, 0.1);
}

.mn-codeblock .hljs-emphasis {
  font-style: italic;
}

.mn-codeblock .hljs-strong {
  font-weight: 600;
}

.mn-editor-wrap .ProseMirror blockquote {
  margin: 8px 0;
  padding: 4px 0 4px 14px;
  border-left: 3px solid color-mix(in srgb, var(--dsw-alias-label-primary, #1f2329) 70%, transparent);
  color: var(--dsw-alias-label-secondary, #4b5563);
}

.mn-editor-wrap .ProseMirror hr {
  border: none;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  margin: 18px 0;
}

.mn-editor-wrap .ProseMirror ul,
.mn-editor-wrap .ProseMirror ol {
  padding-left: 22px;
  margin: 4px 0;
}

.mn-editor-wrap .ProseMirror ol { list-style-type: decimal; }
.mn-editor-wrap .ProseMirror ol ol { list-style-type: lower-alpha; }
.mn-editor-wrap .ProseMirror ol ol ol { list-style-type: lower-roman; }
.mn-editor-wrap .ProseMirror ol ol ol ol { list-style-type: decimal; }
.mn-editor-wrap .ProseMirror ol ol ol ol ol { list-style-type: lower-alpha; }
.mn-editor-wrap .ProseMirror ol ol ol ol ol ol { list-style-type: lower-roman; }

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
  border-radius: 10px;
  border: 1px solid rgba(59, 130, 246, 0.18);
  background: rgba(59, 130, 246, 0.08);
}
.mn-callout[data-color="gray"] { background: rgba(148, 163, 184, 0.12); border-color: rgba(148, 163, 184, 0.2); }
.mn-callout[data-color="green"] { background: rgba(16, 185, 129, 0.1); border-color: rgba(16, 185, 129, 0.2); }
.mn-callout[data-color="amber"] { background: rgba(245, 158, 11, 0.11); border-color: rgba(245, 158, 11, 0.21); }
.mn-callout[data-color="red"] { background: rgba(239, 68, 68, 0.09); border-color: rgba(239, 68, 68, 0.2); }
.mn-callout[data-color="purple"] { background: rgba(139, 92, 246, 0.1); border-color: rgba(139, 92, 246, 0.2); }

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
  transition: background-color var(--mn-dur-1) var(--mn-ease);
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
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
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
  transition: transform var(--mn-dur-2) var(--mn-ease-out), background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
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
  border-radius: var(--mn-radius-md);
  border: 1px dashed transparent;
  transition: border-color var(--mn-dur-1) var(--mn-ease);
}

.mn-column:hover {
  border-color: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
}

.mn-column:focus-within {
  border-color: color-mix(in srgb, var(--mn-accent) 45%, transparent);
}

/* Inline page link */
.mn-page-link {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 0 5px;
  margin: 0 1px;
  border-radius: var(--mn-radius-sm);
  background: color-mix(in srgb, var(--mn-accent) 11%, transparent);
  color: var(--mn-accent);
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  user-select: none;
  transition: background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-page-link:hover {
  background: color-mix(in srgb, var(--mn-accent) 20%, transparent);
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
  border-radius: 10px;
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
  border-radius: var(--mn-radius-sm);
  background: rgba(15, 23, 42, 0.72);
  opacity: 0;
  transition: opacity var(--mn-dur-2) var(--mn-ease);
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
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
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
  border-radius: var(--mn-radius-lg);
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: var(--mn-shadow-pop);
  color: var(--dsw-alias-label-primary, #1f2329);
  -webkit-app-region: no-drag;
  app-region: no-drag;
  pointer-events: auto;
  animation: mn-pop-in var(--mn-dur-2) var(--mn-ease-out) backwards;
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
  border-radius: var(--mn-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  cursor: pointer;
  text-align: left;
  transition: background-color 80ms var(--mn-ease), color 80ms var(--mn-ease);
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
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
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
  border-radius: var(--mn-radius-sm);
  background: transparent;
  font-size: 18px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color var(--mn-dur-1) var(--mn-ease);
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
  border-radius: 10px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: var(--mn-shadow-pop);
  -webkit-app-region: no-drag;
  app-region: no-drag;
  pointer-events: auto;
  animation: mn-fade-in var(--mn-dur-1) var(--mn-ease) backwards;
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
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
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

.mn-bubble-color-btn {
  gap: 3px;
  padding: 0 7px;
}

.mn-bubble-color-glyph {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
}

.mn-bubble-caret {
  font-size: 10px;
  opacity: 0.7;
}

.mn-bubble-subpop {
  position: fixed;
  z-index: 8250;
  padding: 10px;
  border-radius: var(--mn-radius-lg);
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: var(--mn-shadow-pop);
  color: var(--dsw-alias-label-primary, #1f2329);
  -webkit-app-region: no-drag;
  app-region: no-drag;
  animation: mn-pop-in var(--mn-dur-2) var(--mn-ease-out) backwards;
}

.mn-link-pop {
  width: 300px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mn-link-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mn-link-input {
  flex: 1;
  min-width: 0;
  height: 30px;
  padding: 0 9px;
  border-radius: var(--mn-radius-sm);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.16));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  outline: none;
  transition: border-color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-link-input:focus {
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
}

.mn-link-apply {
  height: 30px;
  padding: 0 10px;
  border: none;
  border-radius: var(--mn-radius-sm);
  background: var(--mn-accent);
  color: #ffffff;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  flex-shrink: 0;
  transition: opacity var(--mn-dur-1) var(--mn-ease), transform var(--mn-dur-1) var(--mn-ease);
}

.mn-link-apply:hover {
  opacity: 0.92;
}

.mn-link-apply:active {
  transform: scale(0.97);
}

.mn-link-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mn-link-action-btn {
  appearance: none;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  height: 24px;
  padding: 0 8px;
  border-radius: 5px;
  font-size: 11.5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease);
}

.mn-link-action-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-link-action-btn.danger:hover {
  color: #dc2626;
  border-color: rgba(220, 38, 38, 0.35);
}

.mn-color-pop {
  width: 240px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mn-color-section {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.mn-color-section-title {
  font-size: 11px;
  font-weight: 500;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  letter-spacing: 0.01em;
}

.mn-color-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
}

.mn-color-recent-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mn-color-chip {
  appearance: none;
  height: 30px;
  min-width: 34px;
  border-radius: var(--mn-radius-sm);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease);
}

@media (hover: hover) {
  .mn-color-chip:hover {
    transform: translateY(-1px);
    border-color: var(--dsw-alias-label-secondary, rgba(0, 0, 0, 0.35));
  }
}

.mn-color-chip.active {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  box-shadow: 0 0 0 1px var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-subpop-err {
  font-size: 11px;
  color: #dc2626;
  line-height: 1.3;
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
  border-radius: var(--mn-radius-sm);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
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
  border-radius: var(--mn-radius-md);
  padding: 7px 10px;
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 7px;
  text-align: left;
  transition: background-color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease);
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
  background: var(--mn-scrim);
  backdrop-filter: blur(3px);
  animation: mn-fade-in var(--mn-dur-2) var(--mn-ease) backwards;
}

.mn-modal {
  width: min(560px, calc(100vw - 32px));
  max-height: 76vh;
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  box-shadow: var(--mn-shadow-modal);
  color: var(--dsw-alias-label-primary, #1f2329);
  overflow: hidden;
  animation: mn-modal-in var(--mn-dur-3) var(--mn-ease-out) backwards;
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
  background: var(--mn-scrim);
  backdrop-filter: blur(3px);
  animation: mn-fade-in var(--mn-dur-2) var(--mn-ease) backwards;
}

.mn-port-modal {
  width: min(640px, 100%);
  max-height: min(760px, calc(100vh - 48px));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--mn-radius-xl);
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
  background: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base, #ffffff));
  box-shadow: var(--mn-shadow-modal);
  color: var(--dsw-alias-label-primary, #1f2329);
  animation: mn-modal-in var(--mn-dur-3) var(--mn-ease-out) backwards;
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
  border-radius: var(--mn-radius-md);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  font-size: 15px;
  line-height: 1;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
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
  transition: color var(--mn-dur-1) var(--mn-ease);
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
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-base, #ffffff));
  color: var(--dsw-alias-label-primary, #1f2329);
  font: inherit;
  font-size: 13px;
  outline: none;
  transition: border-color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-port-input:focus {
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
}

.mn-port-scopes {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mn-port-scope {
  padding: 7px 11px;
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease);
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
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), transform var(--mn-dur-1) var(--mn-ease);
}

.mn-port-secondary:active:not(:disabled),
.mn-port-primary:active:not(:disabled) {
  transform: scale(0.97);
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
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13.5px;
  outline: none;
  font-family: inherit;
  transition: border-color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-input:focus, .mn-select:focus {
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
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
  transition: border-color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-switcher-input:focus {
  border-bottom-color: var(--mn-accent);
  box-shadow: inset 0 -1px 0 var(--mn-accent);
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
  border-radius: var(--mn-radius-md);
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  text-align: left;
  cursor: pointer;
  transition: background-color 80ms var(--mn-ease), color 80ms var(--mn-ease);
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
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: var(--mn-shadow-card);
  transition: border-color var(--mn-dur-1) var(--mn-ease), background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-trash-row:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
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
  border-radius: 10px;
  background: var(--dsw-alias-label-primary, #1f2329);
  color: var(--dsw-alias-bg-base, #ffffff);
  font-size: 12.5px;
  font-weight: 500;
  box-shadow: var(--mn-shadow-pop);
  animation: mn-toast-in var(--mn-dur-3) var(--mn-ease-out) backwards;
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
  background: rgba(15, 23, 42, 0.18);
  -webkit-app-region: no-drag;
  animation: mn-fade-in var(--mn-dur-2) var(--mn-ease) backwards;
}

.mn-sidebar.drawer {
  position: absolute;
  inset: 0 auto 0 0;
  z-index: 45;
  background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base, #ffffff));
  box-shadow: var(--mn-shadow-modal);
  border-right: 1px solid var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.1));
  -webkit-app-region: no-drag;
  animation: mn-slide-in-left var(--mn-dur-3) var(--mn-ease-out) backwards;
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
  border-radius: var(--mn-radius-sm);
  border: 1px solid transparent;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  -webkit-app-region: no-drag;
  transition: background-color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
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
  border-radius: var(--mn-radius-sm);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  -webkit-app-region: no-drag;
  transition: background-color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease), transform var(--mn-dur-1) var(--mn-ease);
}

.mn-topbar-new-btn:active:not(:disabled) {
  transform: scale(0.97);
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
  border-radius: var(--mn-radius-lg);
  background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base, #ffffff));
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: var(--mn-shadow-pop);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: min(440px, calc(100vh - 24px));
  overflow-y: auto;
  -webkit-app-region: no-drag;
  animation: mn-pop-in var(--mn-dur-2) var(--mn-ease-out) backwards;
}

.mn-portal-menu .mn-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  text-align: left;
}

.mn-portal-scroll-group {
  max-height: 150px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

/* ---- Full-page Trash View ----------------------------------------------- */

.mn-trash-page {
  max-width: 820px;
  margin: 0 auto;
  padding: 36px 56px 96px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.mn-trash-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.mn-trash-title-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.mn-trash-title {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 26px;
  font-weight: 700;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-trash-subtitle {
  margin: 0;
  font-size: 13.5px;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-trash-header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.mn-trash-toolbar {
  display: flex;
  align-items: center;
}

.mn-trash-search {
  width: 100%;
  max-width: 360px;
  height: 34px;
  padding: 0 12px;
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  outline: none;
  transition: border-color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-trash-search:focus {
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
}

.mn-trash-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mn-trash-empty {
  padding: 40px 16px;
  text-align: center;
  font-size: 13.5px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  border: 1px dashed var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  border-radius: 10px;
}

.mn-trash-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 12px 14px;
  border-radius: var(--mn-radius-lg);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.09));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.015));
  box-shadow: var(--mn-shadow-card);
  transition: border-color var(--mn-dur-1) var(--mn-ease), background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-trash-item:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.035));
}

.mn-trash-item-main {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}

.mn-trash-item-icon {
  font-size: 18px;
  line-height: 1;
  flex-shrink: 0;
}

.mn-trash-item-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.mn-trash-item-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.mn-trash-item-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary, #1f2329);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-trash-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  flex-wrap: wrap;
}

.mn-trash-pill {
  font-size: 11px;
  font-weight: 500;
  line-height: 1.2;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-secondary, #646a73);
  white-space: nowrap;
  flex-shrink: 0;
}

.mn-trash-btn-outline-danger {
  color: #dc2626;
}

.mn-trash-btn-outline-danger:hover {
  border-color: rgba(220, 38, 38, 0.45);
  background: rgba(220, 38, 38, 0.06);
}

.mn-trash-btn-danger {
  background: #dc2626;
  border-color: #dc2626;
  color: #ffffff;
}

.mn-trash-btn-danger:hover {
  opacity: 0.92;
  background: #b91c1c;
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

/* ---- Phase 4: AI Assistant & Ask DSH ------------------------------------ */

.mn-topbar-ai-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 10px;
  border-radius: var(--mn-radius-sm, 6px);
  border: 1px solid color-mix(in srgb, var(--mn-accent, #4f46e5) 32%, var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1)));
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 8%, transparent);
  color: var(--mn-accent, #4f46e5);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms, border-color 120ms, transform 120ms;
}

.mn-topbar-ai-btn:hover {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 14%, transparent);
  border-color: color-mix(in srgb, var(--mn-accent, #4f46e5) 48%, transparent);
}

.mn-topbar-ai-btn:active {
  transform: scale(0.97);
}

.mn-bubble-btn.ai {
  width: auto;
  padding: 0 8px;
  gap: 4px;
  color: var(--mn-accent, #4f46e5);
  font-weight: 600;
  font-size: 12px;
}

.mn-bubble-btn.ai:hover {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 12%, transparent);
}

.mn-ai-panel {
  position: fixed;
  z-index: 9400;
  max-width: calc(100vw - 24px);
  padding: 12px;
  border-radius: 12px;
  background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base, #fff));
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 12px 32px -8px rgba(15, 23, 42, 0.2), 0 2px 6px rgba(15, 23, 42, 0.08);
  color: var(--dsw-alias-label-primary, #1f2329);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mn-ai-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.mn-ai-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
}

.mn-ai-spark {
  color: var(--mn-accent, #4f46e5);
}

.mn-ai-head-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.mn-ai-model-pill {
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-secondary, #646a73);
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-ai-model-select {
  appearance: none;
  -webkit-appearance: none;
  height: 22px;
  max-width: 196px;
  padding: 0 20px 0 8px;
  border-radius: 999px;
  border: 1px solid transparent;
  background-color: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6' fill='none'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23646a73' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 7px center;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 11px;
  font-family: inherit;
  cursor: pointer;
  outline: none;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: border-color 120ms, background-color 120ms, color 120ms;
}

.mn-ai-model-select:hover:not(:disabled),
.mn-ai-model-select:focus-visible {
  border-color: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.16));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-ai-model-select:disabled {
  opacity: 0.6;
  cursor: default;
}

.mn-ai-input-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mn-ai-input {
  flex: 1;
  min-width: 0;
  height: 32px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-base, #fff);
  color: inherit;
  font-size: 13px;
  font-family: inherit;
  outline: none;
}

.mn-ai-input:focus {
  border-color: var(--mn-accent, #4f46e5);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--mn-accent, #4f46e5) 16%, transparent);
}

.mn-ai-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mn-ai-chip {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12px;
  cursor: pointer;
  transition: background-color 120ms, border-color 120ms;
}

.mn-ai-chip:hover:not(:disabled) {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 10%, transparent);
  border-color: color-mix(in srgb, var(--mn-accent, #4f46e5) 35%, transparent);
  color: var(--mn-accent, #4f46e5);
}

.mn-ai-chip:disabled {
  opacity: 0.5;
  cursor: default;
}

.mn-ai-output-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  padding-top: 8px;
}

.mn-ai-preview {
  max-height: 220px;
  overflow-y: auto;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
  font-size: 13px;
  line-height: 1.55;
  white-space: pre-wrap;
  word-break: break-word;
  user-select: text;
}

.mn-ai-cursor {
  display: inline-block;
  width: 6px;
  height: 14px;
  margin-left: 2px;
  vertical-align: -2px;
  background: var(--mn-accent, #4f46e5);
  animation: mn-pulse 0.9s ease-in-out infinite;
}

.mn-ai-error {
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(220, 38, 38, 0.08);
  color: #dc2626;
  font-size: 12.5px;
}

.mn-ai-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.mn-ai-btn {
  appearance: none;
  height: 28px;
  padding: 0 11px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-base, #fff);
  color: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.mn-ai-btn:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
}

.mn-ai-btn.primary {
  background: var(--mn-accent, #4f46e5);
  border-color: var(--mn-accent, #4f46e5);
  color: #fff;
}

.mn-ai-btn.primary:hover:not(:disabled) {
  opacity: 0.92;
  background: var(--mn-accent, #4f46e5);
}

.mn-ai-btn.ghost {
  border-color: transparent;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-ai-btn:disabled {
  opacity: 0.48;
  cursor: default;
}

.mn-ai-unavailable {
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  font-size: 12.5px;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-ai-unavailable strong {
  display: block;
  color: var(--dsw-alias-label-primary, #1f2329);
  margin-bottom: 4px;
}

.mn-ai-unavailable p {
  margin: 0;
  line-height: 1.5;
}

/* ---- Plugin Settings Page (plugins.bundle.config view="page") ---------- */
.mn-settings-card {
  margin-top: 14px;
  padding: 14px 16px;
  border-radius: var(--mn-radius-md, 10px);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.015));
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mn-settings-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-settings-desc {
  font-size: 12px;
  line-height: 1.45;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-settings-options {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 2px;
}

.mn-settings-opt {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-base, #ffffff);
  cursor: pointer;
  transition: border-color 120ms, background-color 120ms;
}

.mn-settings-opt:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.2));
}

.mn-settings-opt.active {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 6%, var(--dsw-alias-bg-base, #ffffff));
}

.mn-settings-opt input[type="radio"] {
  margin: 2px 0 0;
  accent-color: var(--dsw-alias-state-business-primary, #4f46e5);
  flex-shrink: 0;
}

.mn-settings-opt-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.mn-settings-opt-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-settings-opt-desc {
  font-size: 12px;
  line-height: 1.45;
  color: var(--dsw-alias-label-secondary, #646a73);
}
`,F2={en:h,zh:g},I2=`dsh-my-notion.drawer-pinned`,L2=`dsh-my-notion.last-page-id`,R2=`dsh-my-notion.last-space-id`,z2=null,B2=null;function V2(){try{if(typeof localStorage<`u`)return localStorage.getItem(L2)||z2}catch{}return z2}function H2(e){z2=e;try{typeof localStorage<`u`&&(e?localStorage.setItem(L2,e):localStorage.removeItem(L2))}catch{}}function U2(){try{if(typeof localStorage<`u`)return localStorage.getItem(R2)||B2}catch{}return B2}function W2(e){B2=e;try{typeof localStorage<`u`&&(e?localStorage.setItem(R2,e):localStorage.removeItem(R2))}catch{}}function G2(){try{return typeof localStorage<`u`&&localStorage.getItem(I2)===`1`}catch{return!1}}function K2(e){try{typeof localStorage<`u`&&localStorage.setItem(I2,e?`1`:`0`)}catch{}}function q2(e){return e?e.trim().replace(/[\\/]+$/,``).toLowerCase():``}let J2=`dsh-my-notion-editor`;function Y2(){if(typeof document>`u`)return;let e=document.querySelector(`style[data-plugin="${J2}"]`);if(e){e.textContent!==P2&&(e.textContent=P2);return}let t=document.createElement(`style`);t.dataset.plugin=J2,t.textContent=P2,document.head.appendChild(t)}function X2(e){let{t,drawerPinned:n,drawerOpen:r,onToggleDrawer:i,spaces:a,activeSpace:o,unboundWorkspaces:s,showCrumbSep:c=!1,onSelectSpace:l,onBindWorkspace:u,onCreateSpace:d}=e,[h,g]=(0,f.useState)(!1),[_,v]=(0,f.useState)({top:44,left:14}),y=(0,f.useRef)(null),b=(0,f.useRef)(null);return(0,f.useEffect)(()=>{if(!h)return;let e=e=>{let t=e.target;y.current?.contains(t)||b.current?.contains(t)||g(!1)},t=e=>{e.key===`Escape`&&(e.stopPropagation(),g(!1))};return document.addEventListener(`mousedown`,e,!0),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`mousedown`,e,!0),document.removeEventListener(`keydown`,t,!0)}},[h]),(0,m.jsxs)(`div`,{className:`mn-topbar-leading`,children:[(0,m.jsxs)(`button`,{ref:y,type:`button`,className:`mn-space-switcher-btn mn-no-drag${h?` open`:``}`,title:t(`spaceSwitcher.title`),"aria-haspopup":`menu`,"aria-expanded":h,onClick:()=>{g(e=>{if(!e&&y.current){let e=y.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.left,window.innerWidth-280)),n=Math.min(e.bottom+6,window.innerHeight-160);v({top:n,left:t})}return!e})},children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,children:o?.icon||`🏠`}),(0,m.jsx)(`span`,{className:`mn-space-switcher-name`,children:o?.name||t(`panel.title`)}),(0,m.jsx)(`span`,{className:`mn-space-switcher-caret`,"aria-hidden":`true`,children:`▾`})]}),c&&(0,m.jsx)(`span`,{className:`mn-crumb-sep`,children:`/`}),h&&typeof document<`u`&&(0,p.createPortal)((0,m.jsxs)(`div`,{ref:b,className:`mn-portal-menu`,role:`menu`,style:{top:_.top,left:_.left,minWidth:256,maxWidth:320},children:[(0,m.jsx)(`div`,{className:`mn-menu-label`,children:t(`spaceSwitcher.title`)}),a.map(e=>{let n=o?.id===e.id;return(0,m.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item${n?` active`:``}`,onClick:()=>{g(!1),l(e)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:e.icon}),(0,m.jsx)(`span`,{className:`mn-menu-item-label`,children:e.name}),e.boundWorkspacePath&&(0,m.jsx)(`span`,{className:`mn-space-badge`,title:e.boundWorkspacePath,children:t(`sidebar.workspaceBound`)}),n&&(0,m.jsx)(`span`,{className:`mn-menu-check`,"aria-hidden":`true`,children:`✓`})]},e.id)}),s.length>0&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`mn-menu-sep`}),(0,m.jsx)(`div`,{className:`mn-menu-label`,children:t(`spaceSwitcher.unboundWorkspaces`)}),(0,m.jsx)(`div`,{className:`mn-portal-scroll-group`,children:s.map(e=>(0,m.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,title:e.path,onClick:()=>{g(!1),u(e)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`📁`}),(0,m.jsx)(`span`,{className:`mn-menu-item-label`,children:e.name}),(0,m.jsx)(`span`,{className:`mn-menu-hint`,children:t(`spaceSwitcher.bindAndOpen`)})]},e.path))})]}),(0,m.jsx)(`div`,{className:`mn-menu-sep`}),!n&&(0,m.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{g(!1),i()},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`☰`}),(0,m.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`spaceSwitcher.manageTree`)})]}),(0,m.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{g(!1),d()},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`+`}),(0,m.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`sidebar.newSpace`)})]})]}),document.body)]})}function Z2(e){let{t,disabled:n=!1,onOpenSearch:r,onCreatePage:i,onCreateDatabase:a}=e,[o,s]=(0,f.useState)(!1),[c,l]=(0,f.useState)({top:44,left:0}),u=(0,f.useRef)(null),d=(0,f.useRef)(null);return(0,f.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;u.current?.contains(t)||d.current?.contains(t)||s(!1)},t=e=>{e.key===`Escape`&&(e.stopPropagation(),s(!1))};return document.addEventListener(`mousedown`,e,!0),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`mousedown`,e,!0),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,m.jsxs)(`div`,{className:`mn-topbar-actions`,children:[(0,m.jsxs)(`button`,{ref:u,type:`button`,className:`mn-topbar-new-btn mn-no-drag${o?` active`:``}`,title:t(`topbar.newDoc`),"aria-label":t(`topbar.newDoc`),"aria-haspopup":`menu`,"aria-expanded":o,disabled:n,onClick:()=>{n||s(e=>{if(!e&&u.current){let e=u.current.getBoundingClientRect(),t=Math.max(8,Math.min(e.right-204,window.innerWidth-204-8)),n=Math.min(e.bottom+6,window.innerHeight-160);l({top:n,left:t})}return!e})},children:[(0,m.jsx)(`svg`,{width:`13`,height:`13`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,"aria-hidden":`true`,children:(0,m.jsx)(`path`,{d:`M8 3.2v9.6M3.2 8h9.6`})}),(0,m.jsx)(`span`,{children:t(`topbar.newBtn`)})]}),(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn mn-no-drag`,title:`${t(`sidebar.search`)} (Ctrl+Shift+K)`,"aria-label":t(`sidebar.search`),onClick:r,children:(0,m.jsxs)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.55`,strokeLinecap:`round`,"aria-hidden":`true`,children:[(0,m.jsx)(`circle`,{cx:`7`,cy:`7`,r:`4.5`}),(0,m.jsx)(`path`,{d:`M10.5 10.5L13.5 13.5`})]})}),o&&typeof document<`u`&&(0,p.createPortal)((0,m.jsxs)(`div`,{ref:d,className:`mn-portal-menu`,role:`menu`,style:{top:c.top,left:c.left,width:204},children:[(0,m.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{s(!1),i()},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`📄`}),(0,m.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`topbar.newPage`)})]}),(0,m.jsx)(`div`,{className:`mn-menu-sep`}),(0,m.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{s(!1),a(`blank`)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`⊞`}),(0,m.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`topbar.newBlankDb`)})]}),(0,m.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{s(!1),a(`tasks`)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`◫`}),(0,m.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`topbar.newTasksDb`)})]}),(0,m.jsxs)(`button`,{type:`button`,role:`menuitem`,className:`mn-menu-item`,onClick:()=>{s(!1),a(`notes`)},children:[(0,m.jsx)(`span`,{className:`mn-menu-icon`,children:`▦`}),(0,m.jsx)(`span`,{className:`mn-menu-item-label`,children:t(`topbar.newNotesDb`)})]})]}),document.body)]})}return n.PluginSettings=function(e){return Y2(),(0,m.jsx)(_2,{...e})},n.QuickSwitcher=function(e){return Y2(),(0,m.jsx)(y2,{...e})},n.SidebarFooterTree=function(e){let{wide:t=!0,t:n,sidebarMode:r,expanded:i,onExpandedChange:a,getPanelActive:o,subscribePanelActive:s,getTreeSync:c,subscribeTreeSync:l,initialCreatePos:u,onConsumeInitialCreatePos:d,onSelectPage:p,onOpenSearch:h,onOpenPanel:g,onOpenPortability:_,onOpenTrash:v,onPagesTrashed:y}=e,b=k2,[x,S]=(0,f.useState)(()=>r.get()),[C,w]=(0,f.useState)(()=>o()),[T,E]=(0,f.useState)(()=>b.getSnapshot()),[D,O]=(0,f.useState)(()=>new Set),[k,A]=(0,f.useState)(()=>new Set),[j,M]=(0,f.useState)(!1),[N,P]=(0,f.useState)(()=>u?{...u}:null),F=(0,f.useRef)(null),I=(0,f.useRef)(null),L=x===`replace`,R=C&&L,z=R||i;(0,f.useEffect)(()=>r.subscribe(()=>S(r.get())),[r]),(0,f.useEffect)(()=>s(()=>w(o())),[s,o]),(0,f.useEffect)(()=>{let e=c();return e&&b.applySync(e),l(()=>{let e=c();e&&b.applySync(e)})},[c,l,b]),(0,f.useEffect)(()=>{u&&(P({...u}),d?.())},[u,d]),(0,f.useEffect)(()=>{if(!N)return;let e=e=>{I.current&&!I.current.contains(e.target)&&P(null)},t=e=>{e.key===`Escape`&&P(null)};return document.addEventListener(`mousedown`,e),window.addEventListener(`keydown`,t),()=>{document.removeEventListener(`mousedown`,e),window.removeEventListener(`keydown`,t)}},[N]),(0,f.useEffect)(()=>b.subscribe(()=>E(b.getSnapshot())),[b]),(0,f.useEffect)(()=>{z&&!T.loaded&&!T.loading&&!T.error&&b.refresh()},[z,T.loaded,T.loading,T.error,b]);let B=(0,f.useMemo)(()=>T.pages.filter(e=>!e.isTrashed&&!e.databaseId),[T.pages]),V=(0,f.useMemo)(()=>{let e=new Map;for(let t of B)e.set(t.id,t);return e},[B]);(0,f.useEffect)(()=>{if(T.spaces.length===0)return;let e=T.selectedPageId?V.get(T.selectedPageId):void 0,t=e?.spaceId??T.activeSpaceId??void 0;if(O(e=>{let n=!1,r=new Set(e);return r.size===0&&(r.add(T.spaces[0].id),n=!0),t&&!r.has(t)&&(r.add(t),n=!0),n?r:e}),e?.parentId){let t=[],n=new Set,r=e.parentId;for(;r&&!n.has(r);){n.add(r);let e=V.get(r);if(!e)break;t.push(e.id),r=e.parentId}t.length>0&&A(e=>{let n=!1,r=new Set(e);for(let e of t)r.has(e)||(r.add(e),n=!0);return n?r:e})}},[T.spaces,T.selectedPageId,T.activeSpaceId,V]),(0,f.useEffect)(()=>{if(!z||!T.selectedPageId||!F.current)return;let e=window.requestAnimationFrame(()=>{(F.current?.querySelector(`.mn-ft-row.active`))?.scrollIntoView({block:`nearest`})});return()=>{window.cancelAnimationFrame(e)}},[z,T.selectedPageId,T.pages.length]);let ee=(0,f.useMemo)(()=>{let e=new Map;for(let t of B){let n=t.parentId&&V.has(t.parentId)?t.parentId:`__root__`,r=`${t.spaceId}::${n}`,i=e.get(r);i?i.push(t):e.set(r,[t])}for(let t of e.values())t.sort((e,t)=>e.sortOrder-t.sortOrder||e.createdAt-t.createdAt);return e},[B,V]),te=(0,f.useMemo)(()=>B.filter(e=>e.isFavorite),[B]),ne=(0,f.useCallback)(e=>{O(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},[]),re=(0,f.useCallback)(e=>{A(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},[]),H=(0,f.useCallback)(async e=>{!T.loaded&&!T.loading&&await b.refresh();let t=b.getSnapshot(),n=t.spaces,r=t.selectedPageId?V.get(t.selectedPageId)?.spaceId:void 0;return e??t.activeSpaceId??r??n.find(e=>D.has(e.id))?.id??n[0]?.id},[T.loaded,T.loading,b,V,D]),ie=(0,f.useCallback)((e,t)=>{let n=e.getBoundingClientRect(),r=Math.max(8,Math.min(n.left,window.innerWidth-192-8)),i=n.top-148-6>=8?n.top-148-6:Math.max(8,Math.min(n.bottom+4,window.innerHeight-148-8));P(e=>e&&e.spaceId===t?null:{spaceId:t,top:i,left:r})},[]),ae=(0,f.useCallback)(async(e,t=null)=>{if(!j){P(null),M(!0);try{let n=await H(e);if(!n)return;O(e=>new Set(e).add(n)),a(!0),t&&A(e=>new Set(e).add(t));let r=await b.createPage(n,t);r&&(p(r),g())}finally{M(!1)}}},[j,H,b,p,g]),oe=(0,f.useCallback)(async(e,t)=>{if(!j){P(null),M(!0);try{let n=await H(t);if(!n)return;a(!0),O(e=>new Set(e).add(n));let r=await b.createDatabase(n,null,e);r&&(p(r),g())}finally{M(!1)}}},[j,H,b,p,g]),se=(0,f.useCallback)(async e=>{let t=await b.trashPage(e);t.length>0&&y?.(t)},[b,y]);if(!t)return null;let ce=(e,t,r)=>{if(r.has(e.id))return null;let i=new Set(r);i.add(e.id);let a=ee.get(`${e.spaceId}::${e.id}`)??[],o=a.length>0,s=k.has(e.id),c=T.selectedPageId===e.id;return(0,m.jsxs)(`div`,{children:[(0,m.jsxs)(`div`,{className:`mn-ft-row${o?` expandable`:``}${c?` active`:``}`,style:{paddingInlineStart:`calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px) + ${t*16}px)`},onClick:()=>p(e.id),title:e.title||n(`footerTree.untitled`),children:[o?(0,m.jsxs)(`button`,{type:`button`,className:`mn-ft-slot mn-ft-slot-btn`,"aria-label":n(`footerTree.toggle`),"aria-expanded":s,onClick:t=>{t.stopPropagation(),re(e.id)},children:[(0,m.jsx)(`span`,{className:`mn-ft-glyph-idle${c?` active`:``}`,"aria-hidden":`true`,children:(0,m.jsx)(E2,{page:e})}),(0,m.jsx)(`span`,{className:`mn-ft-glyph-hover`,"aria-hidden":`true`,children:(0,m.jsx)(S2,{open:s})})]}):(0,m.jsx)(`span`,{className:`mn-ft-slot${c?` active`:``}`,"aria-hidden":`true`,children:(0,m.jsx)(E2,{page:e})}),(0,m.jsx)(`span`,{className:`mn-ft-label`,children:e.title||n(`footerTree.untitled`)}),(0,m.jsxs)(`span`,{className:`mn-ft-row-actions`,children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-ft-add`,title:n(`footerTree.addChild`),"aria-label":n(`footerTree.addChild`),disabled:j,onClick:t=>{t.stopPropagation(),ae(e.spaceId,e.id)},children:`+`}),(0,m.jsx)(`button`,{type:`button`,className:`mn-ft-add danger`,title:n(`footerTree.trash`),"aria-label":n(`footerTree.trash`),onClick:t=>{t.stopPropagation(),se(e.id)},children:(0,m.jsx)(w2,{size:12})})]})]}),s&&a.map(e=>ce(e,t+1,i))]},e.id)};return(0,m.jsxs)(`div`,{className:`mn-ft${z?` expanded`:``}${R?` replaced`:``}`,children:[(0,m.jsxs)(`div`,{className:`mn-ft-head`,children:[(0,m.jsxs)(`button`,{type:`button`,className:`mn-ft-toggle`,"aria-expanded":z,"aria-label":n(`footerTree.toggle`),disabled:R,onClick:()=>{R||a(!i)},children:[(0,m.jsx)(`span`,{className:`mn-ft-title`,children:n(`panel.title`)}),!R&&(0,m.jsx)(`span`,{className:`mn-ft-head-chev`,"aria-hidden":`true`,children:(0,m.jsx)(S2,{open:i})})]}),(0,m.jsxs)(`div`,{className:`mn-ft-actions`,children:[(0,m.jsx)(`button`,{type:`button`,className:`mn-ft-act${L?` active`:``}`,title:n(L?`footerTree.replaceOff`:`footerTree.replaceOn`),"aria-label":n(L?`footerTree.replaceOff`:`footerTree.replaceOn`),"aria-pressed":L,onClick:e=>{e.stopPropagation(),r.toggle()},children:(0,m.jsx)(x2,{d:`M2.5 3.5h11v9h-11zM6.2 3.5v9M8.5 8h2.6M9.8 6.7l1.3 1.3-1.3 1.3`,w:1.45})}),(0,m.jsx)(`button`,{type:`button`,className:`mn-ft-act`,title:n(`footerTree.search`),"aria-label":n(`footerTree.search`),onClick:e=>{e.stopPropagation(),h()},children:(0,m.jsx)(x2,{w:1.6,children:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`circle`,{cx:`7`,cy:`7`,r:`4.5`}),(0,m.jsx)(`path`,{d:`M10.5 10.5L13.5 13.5`})]})})}),(0,m.jsx)(`button`,{type:`button`,className:`mn-ft-act`,title:n(`footerTree.newPage`),"aria-label":n(`footerTree.newPage`),disabled:j,onClick:e=>{e.stopPropagation(),ie(e.currentTarget,void 0)},children:(0,m.jsx)(x2,{w:1.7,d:`M8 3.2v9.6M3.2 8h9.6`})})]})]}),z&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(`div`,{ref:F,className:`mn-ft-body`,children:[T.loading&&!T.loaded&&(0,m.jsx)(`div`,{className:`mn-ft-note`,children:n(`footerTree.loading`)}),T.error&&(0,m.jsxs)(`div`,{className:`mn-ft-note error`,children:[(0,m.jsx)(`span`,{children:T.error}),(0,m.jsx)(`button`,{type:`button`,className:`mn-ft-retry`,onClick:()=>void b.refresh(),children:n(`footerTree.retry`)})]}),!T.loading&&!T.error&&T.loaded&&T.spaces.length===0&&(0,m.jsx)(`div`,{className:`mn-ft-note`,children:n(`footerTree.empty`)}),te.length>0&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(`div`,{className:`mn-ft-section`,children:[(0,m.jsx)(`div`,{className:`mn-ft-section-label`,children:n(`footerTree.favorites`)}),te.map(e=>(0,m.jsxs)(`div`,{className:`mn-ft-row${T.selectedPageId===e.id?` active`:``}`,onClick:()=>p(e.id),title:e.title||n(`footerTree.untitled`),children:[(0,m.jsx)(`span`,{className:`mn-ft-slot${T.selectedPageId===e.id?` active`:``}`,"aria-hidden":`true`,children:(0,m.jsx)(E2,{page:e})}),(0,m.jsx)(`span`,{className:`mn-ft-label`,children:e.title||n(`footerTree.untitled`)})]},`fav:${e.id}`))]}),(0,m.jsx)(`div`,{className:`mn-ft-divider`})]}),T.spaces.length>0&&(0,m.jsxs)(`div`,{className:`mn-ft-section`,children:[(0,m.jsx)(`div`,{className:`mn-ft-section-label`,children:n(`footerTree.spaces`)}),T.spaces.map(e=>{let t=D.has(e.id),r=ee.get(`${e.id}::__root__`)??[],i=!!(T.selectedPageId&&V.get(T.selectedPageId)?.spaceId===e.id);return(0,m.jsxs)(`div`,{children:[(0,m.jsxs)(`div`,{className:`mn-ft-row space expandable`,onClick:()=>ne(e.id),title:e.name,children:[(0,m.jsxs)(`span`,{className:`mn-ft-slot`,"aria-hidden":`true`,children:[(0,m.jsx)(`span`,{className:`mn-ft-glyph-idle${i?` active`:``}`,children:!e.icon||e.icon===`📁`?(0,m.jsx)(C2,{open:t}):e.icon}),(0,m.jsx)(`span`,{className:`mn-ft-glyph-hover`,children:(0,m.jsx)(S2,{open:t})})]}),(0,m.jsx)(`span`,{className:`mn-ft-label`,children:e.name}),(0,m.jsx)(`span`,{className:`mn-ft-row-actions`,children:(0,m.jsx)(`button`,{type:`button`,className:`mn-ft-add`,title:n(`footerTree.newPage`),"aria-label":n(`footerTree.newPage`),disabled:j,onClick:t=>{t.stopPropagation(),ie(t.currentTarget,e.id)},children:`+`})})]}),t&&(r.length>0?r.map(e=>ce(e,1,new Set)):(0,m.jsx)(`div`,{className:`mn-ft-note indent`,children:n(`footerTree.empty`)}))]},e.id)})]})]}),(0,m.jsxs)(`div`,{className:`mn-ft-util`,children:[(0,m.jsx)(`div`,{className:`mn-ft-divider`}),(0,m.jsxs)(`div`,{className:`mn-ft-row`,role:`button`,tabIndex:0,onClick:_,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),_())},title:n(`footerTree.portability`),children:[(0,m.jsx)(`span`,{className:`mn-ft-slot`,"aria-hidden":`true`,children:(0,m.jsx)(T2,{})}),(0,m.jsx)(`span`,{className:`mn-ft-label`,children:n(`footerTree.portability`)})]}),(0,m.jsxs)(`div`,{className:`mn-ft-row`,role:`button`,tabIndex:0,onClick:v,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),v())},title:n(`footerTree.trashBin`),children:[(0,m.jsx)(`span`,{className:`mn-ft-slot`,"aria-hidden":`true`,children:(0,m.jsx)(w2,{size:14})}),(0,m.jsx)(`span`,{className:`mn-ft-label`,children:n(`footerTree.trashBin`)})]})]})]}),N&&(0,m.jsxs)(`div`,{ref:I,className:`mn-ft-create-menu`,style:{top:N.top,left:N.left},role:`menu`,children:[(0,m.jsxs)(`button`,{type:`button`,className:`mn-ft-create-item`,role:`menuitem`,onClick:()=>void ae(N.spaceId,null),children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,children:`📄`}),(0,m.jsx)(`span`,{children:n(`footerTree.newPage`)})]}),(0,m.jsx)(`div`,{className:`mn-ft-create-sep`}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-ft-create-item`,role:`menuitem`,onClick:()=>void oe(`blank`,N.spaceId),children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,children:`🗃️`}),(0,m.jsx)(`span`,{children:n(`footerTree.newBlankDb`)})]}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-ft-create-item`,role:`menuitem`,onClick:()=>void oe(`tasks`,N.spaceId),children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,children:`✅`}),(0,m.jsx)(`span`,{children:n(`footerTree.newTasksDb`)})]}),(0,m.jsxs)(`button`,{type:`button`,className:`mn-ft-create-item`,role:`menuitem`,onClick:()=>void oe(`notes`,N.spaceId),children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,children:`📚`}),(0,m.jsx)(`span`,{children:n(`footerTree.newNotesDb`)})]})]})]})},n.Workspace=function(e){let{t,switcher:n,pendingPageId:r,onClearPendingPage:i,pendingWorkspaceIntent:a,onClearPendingWorkspaceIntent:o,pendingAction:s,onClearPendingAction:c,onTreeSync:l,subscribeExternalTrash:u,hostCtx:d}=e;Y2(),de();let[p,h]=(0,f.useState)(!0),[g,_]=(0,f.useState)(null),[v,b]=(0,f.useState)([]),[x,S]=(0,f.useState)([]),[C,w]=(0,f.useState)([]),[T,E]=(0,f.useState)([]),[D,O]=(0,f.useState)([]),[k,j]=(0,f.useState)(0),[M,F]=(0,f.useState)(null),[I,L]=(0,f.useState)(null),[R,z]=(0,f.useState)(null),[B,te]=(0,f.useState)(null),[ne,re]=(0,f.useState)(null),[H,ie]=(0,f.useState)(null),[ae,oe]=(0,f.useState)(null),[se,ce]=(0,f.useState)({}),[le,ue]=(0,f.useState)(()=>new Set),[fe,pe]=(0,f.useState)(258),[me,ge]=(0,f.useState)(()=>G2()),[_e,ve]=(0,f.useState)(!1),[ye,be]=(0,f.useState)(null),[xe,Se]=(0,f.useState)(!1),[Ce,we]=(0,f.useState)(!1),[Te,U]=(0,f.useState)([]),[Ee,De]=(0,f.useState)(!1),[Oe,ke]=(0,f.useState)(null),Ae=(0,f.useRef)(!1),W=(0,f.useCallback)(e=>{ke(e),window.setTimeout(()=>{ke(t=>t===e?null:t)},2200)},[]),je=(0,f.useCallback)(()=>{ge(e=>{let t=!e;return K2(t),t&&ve(!1),t})},[]),Me=(0,f.useCallback)(async()=>{try{let e=await A.list();O(e)}catch{}},[]),Ne=(0,f.useCallback)(async e=>{Se(!1),L(e);try{let t=await y.getPage(e);S(e=>e.some(e=>e.id===t.page.id)?e.map(e=>e.id===t.page.id?{...e,...t.page}:e):[...e,{...t.page}]),z(t),F(t.page.spaceId)}catch(e){W(e instanceof Error?e.message:t(`common.error`))}},[W,t]),Pe=(0,f.useCallback)((e,t)=>{let n=null;for(let r of e)r.spaceId!==t||r.isTrashed||(!n||r.updatedAt>n.updatedAt)&&(n=r);return n},[]),Fe=(0,f.useCallback)(e=>{b(t=>t.some(t=>t.id===e.id)?t.map(t=>t.id===e.id?e:t):[...t,e]),e.boundWorkspacePath&&E(t=>t.some(t=>t.spaceId===e.id)?t:[...t,{spaceId:e.id,workspacePath:e.boundWorkspacePath}])},[]),Ie=(0,f.useCallback)(async e=>{try{let n=await y.getPage(e);if(re(n),n.databaseId){let r=n.databaseId;te(t=>t&&t.pageId===e?{pageId:e,databaseId:r}:t),oe({pageId:n.page.id,databaseId:r,spaceId:n.page.spaceId,title:n.page.title,icon:n.page.icon,cover:n.page.cover,firstImageUrl:null,sortOrder:n.page.sortOrder,createdAt:n.page.createdAt,updatedAt:n.page.updatedAt,properties:n.rowProperties??{}});try{let e=await A.get({databaseId:r,limit:1});ie(e.database);let n={...e.relationTargets??{}},i=e.database.properties.filter(e=>e.type===`relation`&&e.relationDatabaseId),a=[...new Set(i.map(e=>e.relationDatabaseId))];if(a.length>0){let e=await Promise.allSettled(a.map(e=>A.get({databaseId:e,limit:200}))),r=new Map;for(let n=0;n<a.length;n++){let i=e[n];i.status===`fulfilled`&&r.set(a[n],i.value.rows.map(e=>({pageId:e.pageId,title:e.title||t(`page.untitled`),icon:e.icon,databaseId:e.databaseId})))}for(let e of i){let t=r.get(e.relationDatabaseId);t&&(n[e.id]=t)}}ce(n)}catch{ie(null),ce({})}}else ie(null),oe({pageId:n.page.id,databaseId:``,spaceId:n.page.spaceId,title:n.page.title,icon:n.page.icon,cover:n.page.cover,firstImageUrl:null,sortOrder:n.page.sortOrder,createdAt:n.page.createdAt,updatedAt:n.page.updatedAt,properties:{}}),ce({})}catch(e){W(e instanceof Error?e.message:t(`common.error`)),te(null)}},[W,t]),Le=(0,f.useCallback)((e,t)=>{t===`full`?(te(null),re(null),ie(null),oe(null),ce({}),Ne(e)):(te({pageId:e}),re(null),ie(null),oe(null),ce({}),Ie(e))},[Ne,Ie]),Re=(0,f.useCallback)(()=>{te(null),re(null),ie(null),oe(null),ce({})},[]),ze=(0,f.useCallback)(async(e,n,r)=>{let i=ae;ae&&ae.pageId===e&&oe({...ae,title:n.type===`title`?String(r??``):ae.title,properties:{...ae.properties,[n.id]:r},updatedAt:Date.now()});try{let t=await A.updateRowProps({pageId:e,properties:{[n.id]:r}});oe(n=>n&&n.pageId===e?{...n,...t}:n),n.type===`title`&&re(n=>n&&n.page.id===e?{...n,page:{...n.page,title:t.title}}:n),j(e=>e+1)}catch(e){i&&oe(i),W(e instanceof Error?e.message:t(`common.error`))}},[ae,W,t]),Be=(0,f.useCallback)(async(e,n,r)=>{if(!H||!H.properties.find(t=>t.id===e))return null;let i={id:he(`opt`),label:n,color:r},a=H.properties.map(t=>{if(t.id!==e)return t;let n={...t,options:[...t.options??[],i]};return t.type===`status`&&t.statusGroups&&t.statusGroups.length>0&&(n.statusGroups=t.statusGroups.map((e,t)=>t===0?{...e,optionIds:[...e.optionIds,i.id]}:e)),n}),o=H;ie({...H,properties:a});try{let e=await A.update({databaseId:H.id,properties:a});return ie(e),j(e=>e+1),i}catch(e){return ie(o),W(e instanceof Error?e.message:t(`common.error`)),null}},[H,W,t]),Ve=(0,f.useCallback)(async e=>{h(!0),_(null);try{let[t,n]=await Promise.all([y.bootstrap(),A.list().catch(()=>[])]);b(t.spaces),S(t.pages),w(t.workspaces),E(t.activeWorkspaceHints),O(n);let r=V2(),i=U2(),a=e&&t.pages.some(t=>t.id===e)?e:r&&t.pages.some(e=>e.id===r)?r:(i?Pe(t.pages,i)?.id:null)??t.pages[0]?.id??null;a?await Ne(a):(F(i&&t.spaces.some(e=>e.id===i)?i:t.spaces[0]?.id??null),L(null),z(null))}catch(e){_(e instanceof Error?e.message:String(e))}finally{h(!1)}},[Ne,Pe]);(0,f.useEffect)(()=>{Ve(r),r&&i&&i()},[]),(0,f.useEffect)(()=>{if(me||!_e)return;let e=e=>{e.key!==`Escape`||n.isOpen()||ye||xe||B||ve(!1)};return window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`keydown`,e)}},[me,_e,n,ye,xe,B]),(0,f.useEffect)(()=>{p||(H2(I),W2(M))},[p,I,M]),(0,f.useEffect)(()=>{!p&&l&&l({spaces:v,pages:x,selectedPageId:I,activeSpaceId:M})},[p,v,x,I,M,l]),(0,f.useEffect)(()=>n.onSelectPage(e=>{ve(!1),Ne(e)}),[n,Ne]),(0,f.useEffect)(()=>{r&&!p&&(ve(!1),Ne(r),i?.())},[r,p,Ne,i]);let He=(0,f.useCallback)(async()=>{De(!0);try{U(await y.listTrash())}finally{De(!1)}},[]);(0,f.useEffect)(()=>{if(u)return u(e=>{let t=new Set(e);S(e=>{let n=e.filter(e=>!t.has(e.id));if(I&&t.has(I)){let e=(M?Pe(n,M):null)??n[0]??null;e?Ne(e.id):(L(null),z(null))}return n}),B&&t.has(B.pageId)&&Re(),Me(),xe&&He()})},[u,I,M,Pe,Ne,B,Re,Me,xe,He]);let Ue=(0,f.useCallback)(()=>{ve(!1),Se(!0),He()},[He]);(0,f.useEffect)(()=>{s&&!p&&(s===`trash`?Ue():s===`portability`&&we(!0),c?.())},[s,p,Ue,c]);let We=(0,f.useCallback)(async(e,n)=>{try{let t=await y.createPage({spaceId:e,parentId:n,title:``});S(e=>[...e,t.page]),F(e),Se(!1),L(t.page.id),z(t),me||ve(!1)}catch(e){W(e instanceof Error?e.message:t(`common.error`))}},[me,W,t]),Ge=(0,f.useCallback)(async(e,n,r)=>{let i={blank:t(`db.template.blankTitle`),tasks:t(`db.template.tasksTitle`),notes:t(`db.template.notesTitle`)};try{let t=await A.create({spaceId:e,parentId:n,title:i[r],template:r,isInline:!1});S(e=>[...e,t.page]),F(e),Me(),me||ve(!1),await Ne(t.page.id)}catch(e){W(e instanceof Error?e.message:t(`common.error`))}},[me,Ne,Me,W,t]);(0,f.useEffect)(()=>{if(!a||p||Ae.current)return;Ae.current=!0;let e=a;o?.(),(async()=>{try{let t=await y.ensureWorkspaceSpace({workspacePath:e.workspacePath,workspaceName:e.workspaceName??void 0});if(Fe(t.space),F(t.space.id),Se(!1),me||ve(!1),e.action===`create-page`)await We(t.space.id,null);else{let e=Pe(x,t.space.id);e?await Ne(e.id):(L(null),z(null))}}catch(e){W(e instanceof Error?e.message:t(`common.error`))}finally{Ae.current=!1}})()},[a,p,o,Fe,me,We,Pe,x,Ne,W,t]);let Ke=(0,f.useCallback)(e=>{Se(!1),F(e.id);let t=Pe(x,e.id);t?Ne(t.id):(L(null),z(null))},[Pe,Ne,x]),qe=(0,f.useCallback)(async e=>{try{let t=await y.ensureWorkspaceSpace({workspacePath:e.path,workspaceName:e.name});Fe(t.space),F(t.space.id);let n=Pe(x,t.space.id);n?await Ne(n.id):(L(null),z(null))}catch(e){W(e instanceof Error?e.message:t(`common.error`))}},[Pe,Fe,Ne,x,W,t]),Je=async e=>{try{let n=await y.getPage(e.id),r=await y.createPage({spaceId:e.spaceId,parentId:e.parentId,title:`${e.title||t(`page.untitled`)} (copy)`,icon:e.icon,cover:e.cover,contentJson:n.page.contentJson});S(e=>[...e,r.page]),F(e.spaceId),L(r.page.id),z(r)}catch(e){W(e instanceof Error?e.message:t(`common.error`))}},Ye=async(e,n,r,i)=>{try{await y.movePage({id:e,targetSpaceId:n,targetParentId:r,sortOrder:i});let t=await y.bootstrap();if(S(t.pages),I===e){let t=await y.getPage(e);z(t),F(t.page.spaceId)}}catch(e){W(e instanceof Error?e.message:t(`common.error`))}},Xe=async e=>{let n=!e.isFavorite;try{let t=await y.savePage({id:e.id,isFavorite:n});S(n=>n.map(n=>n.id===e.id?t.page:n)),R?.page.id===e.id&&z({...R,page:t.page,backlinks:t.backlinks})}catch(e){W(e instanceof Error?e.message:t(`common.error`))}},Ze=async e=>{try{let t=await y.trashPage(e.id),n=new Set(t.trashedIds),r=x.filter(e=>!n.has(e.id));if(S(r),B&&n.has(B.pageId)&&Re(),I&&n.has(I)){let t=Pe(r,e.spaceId)??r[0]??null;t?await Ne(t.id):(L(null),z(null))}Me(),xe&&He()}catch(e){W(e instanceof Error?e.message:t(`common.error`))}},Qe=(0,f.useCallback)((e,t)=>{e.databaseId||S(t=>t.some(t=>t.id===e.id)?t.map(t=>t.id===e.id?{...t,...e}:t):[...t,{...e}]),z(n=>!n||n.page.id!==e.id?n:{...n,page:e,backlinks:t}),re(n=>!n||n.page.id!==e.id?n:{...n,page:e,backlinks:t}),e.databaseId&&(oe(t=>t&&t.pageId===e.id?{...t,title:e.title,icon:e.icon,cover:e.cover}:t),j(e=>e+1))},[]),$e=async e=>{let n=ye;if(be(null),n)try{if(n.mode===`create`){let t=await y.createSpace(e);b(e=>[...e,t]),F(t.id)}else if(n.space){let t=await y.updateSpace({id:n.space.id,...e});b(e=>e.map(e=>e.id===t.id?t:e))}let t=await y.bootstrap();E(t.activeWorkspaceHints)}catch(e){W(e instanceof Error?e.message:t(`common.error`))}},et=(0,f.useCallback)(async()=>{try{let[e,t]=await Promise.all([y.bootstrap(),A.list().catch(()=>[])]);b(e.spaces),S(e.pages),w(e.workspaces),E(e.activeWorkspaceHints),O(t)}catch{}},[]),tt=(0,f.useCallback)(async e=>{let t=await y.importMarkdown(e);return t.ok&&await et(),t},[et]),nt=(0,f.useCallback)(async e=>{let t=await y.importMarkdownUpload(e);return t.ok&&await et(),t},[et]),rt=async e=>{try{await y.deleteSpace(e.id);let t=v.filter(t=>t.id!==e.id),n=x.filter(t=>t.spaceId!==e.id);b(t),S(n),Me(),R?.page.spaceId===e.id?n[0]?await Ne(n[0].id):(F(t[0]?.id??null),L(null),z(null)):M===e.id&&F(t[0]?.id??null)}catch(e){W(e instanceof Error?e.message:t(`common.error`))}},at=(0,f.useCallback)(async(e,n)=>{if(!H)return;let r=`${e.pageId}:${n.id}`;ue(e=>{let t=new Set(e);return t.add(r),t});try{let r=await y.runAiAutofill({databaseId:H.id,propertyId:n.id,pageIds:[e.pageId],onlyEmpty:!1,overwrite:!0});if(!r.ok){W(r.error?.message||t(`db.aiAutofill.failed`));return}let i=r.value.results.find(t=>t.pageId===e.pageId);i?.status===`updated`&&i.value!==void 0?(oe(t=>t&&t.pageId===e.pageId?{...t,properties:{...t.properties,[n.id]:i.value}}:t),j(e=>e+1)):i?.status===`failed`&&W(i.error||t(`db.aiAutofill.failed`))}catch(e){W(e instanceof Error?e.message:t(`db.aiAutofill.failed`))}finally{ue(e=>{let t=new Set(e);return t.delete(r),t})}},[H,W,t]),ot=(0,f.useMemo)(()=>v.find(e=>e.id===M)??v[0]??null,[v,M]),st=(0,f.useMemo)(()=>{let e=q2(ot?.boundWorkspacePath);return e?C.find(t=>q2(t.path)===e)?.id??null:null},[ot?.boundWorkspacePath,C]),ct=(0,f.useCallback)(async e=>{try{let n=N({id:e.id,title:e.title||t(`page.untitled`)}),r=await V(d,{workspaceId:st,reference:n});W(r.mode===`clipboard`?t(`ai.askDshCopied`):t(`ai.askDshOpened`))}catch(e){W(e instanceof Error?e.message:t(`common.error`))}},[st,d,W,t]),lt=(0,f.useCallback)(async(e,n,r)=>{try{let n=P({id:e.id,pageId:e.pageId,title:e.title||t(`db.untitled`)}),r=await V(d,{workspaceId:st,reference:n});W(r.mode===`clipboard`?t(`ai.askDshCopied`):t(`ai.askDshOpened`))}catch(e){W(e instanceof Error?e.message:t(`common.error`))}},[st,d,W,t]),ut=(0,f.useMemo)(()=>{let e=new Set(v.map(e=>q2(e.boundWorkspacePath)).filter(Boolean));return C.filter(t=>t.path&&!e.has(q2(t.path)))},[v,C]),dt=ot?.id??v[0]?.id??null,ft=e=>(0,m.jsx)(X2,{t,drawerPinned:me,drawerOpen:_e,onToggleDrawer:()=>ve(e=>!e),spaces:v,activeSpace:ot,unboundWorkspaces:ut,showCrumbSep:e,onSelectSpace:Ke,onBindWorkspace:e=>void qe(e),onCreateSpace:()=>be({mode:`create`})}),pt=(0,m.jsx)(Z2,{t,disabled:!dt,onOpenSearch:()=>n.open(),onCreatePage:()=>{dt&&We(dt,null)},onCreateDatabase:e=>{dt&&Ge(dt,null,e)}}),mt={t,width:fe,onWidthChange:pe,pinned:me,onTogglePin:je,onCollapse:()=>{me&&(K2(!1),ge(!1)),ve(!1)},spaces:v,pages:x,activeWorkspaceHints:T,selectedPageId:I,onSelectPage:e=>{me||ve(!1),Ne(e)},onOpenSearch:()=>{me||ve(!1),n.open()},onOpenTrash:Ue,onCreateSpace:()=>be({mode:`create`}),onEditSpace:e=>be({mode:`edit`,space:e}),onDeleteSpace:e=>void rt(e),onCreatePage:(e,t)=>void We(e,t),onCreateDatabase:(e,t,n)=>void Ge(e,t,n),onMovePage:(e,t,n,r)=>void Ye(e,t,n,r),onToggleFavorite:e=>void Xe(e),onDuplicatePage:e=>void Je(e),onTrashPage:e=>void Ze(e)};return p?(0,m.jsx)(`div`,{className:`mn-workspace`,style:{alignItems:`center`,justifyContent:`center`},children:(0,m.jsx)(`span`,{style:{color:`var(--dsw-alias-label-secondary, #646a73)`},children:t(`common.loading`)})}):g?(0,m.jsx)(`div`,{className:`mn-workspace`,children:(0,m.jsxs)(`div`,{className:`mn-empty-state`,style:{width:`100%`},children:[(0,m.jsx)(`h2`,{children:t(`shell.errorTitle`)}),(0,m.jsx)(`p`,{children:g}),(0,m.jsx)(`button`,{type:`button`,className:`mn-shell-btn primary`,onClick:()=>void Ve(I),children:t(`shell.retry`)})]})}):(0,m.jsxs)(`div`,{className:`mn-workspace`,children:[me&&(0,m.jsx)(A2,{mode:`pinned`,...mt}),!me&&_e&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`mn-drawer-backdrop`,onClick:()=>ve(!1)}),(0,m.jsx)(A2,{mode:`drawer`,...mt})]}),xe?(0,m.jsx)(N2,{t,items:Te,spaces:v,loading:Ee,canGoBack:!!R,topbarLeading:ft(!0),topbarActions:pt,onBack:()=>Se(!1),onRestore:async e=>{try{await y.restorePage(e);let n=await y.bootstrap();S(n.pages),Me(),await He(),W(t(`trash.restored`))}catch(e){W(e instanceof Error?e.message:t(`common.error`))}},onPurge:async e=>{try{await y.purgePage(e),Me(),await He(),W(t(`trash.purged`))}catch(e){W(e instanceof Error?e.message:t(`common.error`))}},onEmptyTrash:async()=>{try{try{await y.emptyTrash()}catch{let e=await y.listTrash().catch(()=>Te);for(let t of e)await y.purgePage(t.id)}Me(),await He(),W(t(`trash.emptied`))}catch(e){W(e instanceof Error?e.message:t(`common.error`))}}}):R?R.page.kind===`database`&&R.page.ownedDatabaseId?(0,m.jsxs)(`div`,{className:`mn-main`,children:[(0,m.jsxs)(`header`,{className:`mn-topbar`,children:[(0,m.jsxs)(`div`,{className:`mn-topbar-left`,children:[ft(!0),(0,m.jsx)(ee,{t,breadcrumbs:R.breadcrumbs,allPages:x,currentPageId:R.page.id,currentTitle:R.page.title||t(`db.untitled`),onNavigatePage:e=>void Ne(e),onCreateSibling:(e,t)=>void We(e,t)})]}),(0,m.jsxs)(`div`,{className:`mn-topbar-right`,children:[pt,(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn${R.page.isFavorite?` fav-active`:``}`,title:R.page.isFavorite?t(`page.unfavorite`):t(`page.favorite`),"aria-label":R.page.isFavorite?t(`page.unfavorite`):t(`page.favorite`),onClick:()=>void Xe(R.page),children:(0,m.jsx)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 16 16`,fill:R.page.isFavorite?`currentColor`:`none`,stroke:`currentColor`,strokeWidth:`1.45`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,m.jsx)(`path`,{d:`M8 2.1l1.78 3.6 3.98.58-2.88 2.8.68 3.96L8 11.17l-3.56 1.87.68-3.96-2.88-2.8 3.98-.58L8 2.1z`})})}),(0,m.jsx)(`button`,{type:`button`,className:`mn-icon-btn`,title:t(`page.moveToTrash`),"aria-label":t(`page.moveToTrash`),onClick:()=>void Ze(R.page),children:(0,m.jsx)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.45`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,m.jsx)(`path`,{d:`M2.8 4.2h10.4M6 4.2V3a.8.8 0 0 1 .8-.8h2.4a.8.8 0 0 1 .8.8v1.2M4.4 4.2l.6 8.2a1 1 0 0 0 1 .9h4a1 1 0 0 0 1-.9l.6-8.2`})})})]})]}),(0,m.jsx)(`div`,{style:{flex:1,minHeight:0,overflow:`hidden`},children:(0,m.jsx)(it,{databaseId:R.page.ownedDatabaseId,t,availableDatabases:D,refreshKey:k,onOpenRow:Le,onOpenDatabasePage:e=>void Ne(e),onAskDshAi:(e,t,n)=>void lt(e,t,n),onTitleChange:e=>{S(t=>t.map(t=>t.id===R.page.id?{...t,title:e}:t)),z(t=>t&&{...t,page:{...t.page,title:e}}),O(t=>t.map(t=>t.id===R.page.ownedDatabaseId?{...t,title:e}:t))},onSchemaChange:e=>{S(t=>{let n=t.find(t=>t.id===e.pageId);return!n||n.title===e.title&&n.icon===e.icon?t:t.map(t=>t.id===e.pageId?{...t,title:e.title,icon:e.icon}:t)}),z(t=>!t||t.page.id!==e.pageId||t.page.title===e.title&&t.page.icon===e.icon?t:{...t,page:{...t.page,title:e.title,icon:e.icon}}),O(t=>{let n=t.find(t=>t.id===e.id);return!n||n.title===e.title&&n.icon===e.icon?t:t.map(t=>t.id===e.id?{...t,title:e.title,icon:e.icon}:t)})}})})]}):(0,m.jsx)(g2,{t,bundle:R,allPages:x,sidebarCollapsed:!me,topbarLeading:ft(!0),topbarExtra:pt,availableDatabases:D,dbRefreshKey:k,onExpandSidebar:()=>ve(!0),onNavigatePage:e=>void Ne(e),onCreateChildPage:(e,t)=>void We(e,t),onTrashPage:e=>void Ze(e),onPageSaved:Qe,onOpenRow:Le,onOpenDatabasePage:e=>void Ne(e),onDatabasesChanged:()=>void Me(),onRowPropsUpdated:()=>j(e=>e+1),onAskDshAi:()=>void ct(R.page),onToast:W}):(0,m.jsxs)(`div`,{className:`mn-main`,children:[(0,m.jsxs)(`header`,{className:`mn-topbar`,children:[(0,m.jsx)(`div`,{className:`mn-topbar-left`,children:ft(!1)}),(0,m.jsx)(`div`,{className:`mn-topbar-right`,children:pt})]}),(0,m.jsxs)(`div`,{className:`mn-empty-state`,children:[(0,m.jsx)(`h2`,{children:ot?`${ot.icon} ${ot.name}`:t(`page.empty.title`)}),(0,m.jsx)(`p`,{children:t(`page.empty.body`)}),dt&&(0,m.jsx)(`button`,{type:`button`,className:`mn-shell-btn primary`,onClick:()=>void We(dt,null),children:t(`sidebar.newPage`)})]})]}),ye&&(0,m.jsx)(j2,{t,mode:ye.mode,initial:ye.space,workspaces:C,onClose:()=>be(null),onSubmit:e=>void $e(e)}),Ce&&(0,m.jsx)(Rt,{spaces:v,activeSpaceId:M,activePageId:I,t,onClose:()=>we(!1),onExport:e=>y.exportFolder(e),onImportMarkdown:tt,onImportUpload:nt,onCreateBackup:e=>y.createBackup(e)}),B&&(0,m.jsx)(b2,{pageId:B.pageId,database:H,row:ae,relationTargets:se,onClose:Re,onOpenFullPage:e=>Le(e,`full`),onUpdateProperty:H?(e,t,n)=>void ze(e,t,n):void 0,onTriggerAiAutofill:H?(e,t)=>void at(e,t):void 0,aiBusyKeys:le,onCreateOption:H?Be:void 0,renderPageEditor:e=>ne&&ne.page.id===e?(0,m.jsx)(g2,{t,bundle:ne,allPages:x,sidebarCollapsed:!1,hideTopbar:!0,availableDatabases:D,dbRefreshKey:k,onExpandSidebar:()=>{},onNavigatePage:e=>Le(e,`full`),onCreateChildPage:(e,t)=>void We(e,t),onTrashPage:e=>void Ze(e),onPageSaved:Qe,onOpenRow:Le,onOpenDatabasePage:e=>Le(e,`full`),onDatabasesChanged:()=>void Me(),onRowPropsUpdated:()=>j(e=>e+1),onToast:W}):(0,m.jsx)(`div`,{className:`mn-db-loading`,children:t(`common.loading`)}),t}),Oe&&(0,m.jsx)(`div`,{className:`mn-toast`,role:`status`,children:Oe})]})},n.mentionSource=L,n.registerFullLocales=function(e,t=`dsh-my-notion.editor`){let n=()=>{};try{n=e.register(t,F2)}catch{}return{t:e.bind(t),dispose:n}},t.exports})})();