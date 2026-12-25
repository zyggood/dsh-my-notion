/**
 * Compact startup locale dictionaries bundled inside `lib/client.js` so the
 * boot shell stays well under 32 KB. Full 280+ key dictionaries from
 * `locale/en.json` + `locale/zh.json` are registered under `EDITOR_LOCALE_NS`
 * when `lib/editor-chunk.js` lazy-loads.
 */
export const SHELL_DICTS: Record<string, Record<string, string>> = {
  en: {
    'panel.title': 'My Notion',
    'mini.open': 'Open overview',
    'mini.spaces': '{count} spaces',
    'mini.pages': '{count} pages',
    'mini.empty': 'Local workspace ready. Create a page from the sidebar or open overview.',
    'mini.error': 'Could not reach workspace service.',
    'mini.loading': 'Loading workspace summary…',
    'shell.loading': 'Loading editor…',
    'shell.errorTitle': 'Could not load editor',
    'shell.errorBody': 'Check that the dsh-my-notion Host routes are running and retry.',
    'shell.retry': 'Retry',
    'common.close': 'Close',
    'conv.viewLabel': 'My Notion',
    'newDoc.tooltip': 'New Notion page or database',
    'newDoc.newPage': 'New page',
    'newDoc.blankDb': 'Blank database',
    'newDoc.tasksDb': 'Tasks database',
    'newDoc.notesDb': 'Notes database',
    'newDoc.creating': 'Creating…',
    'newDoc.error': 'Could not create page',
  },
  zh: {
    'panel.title': 'My Notion',
    'mini.open': '打开概览',
    'mini.spaces': '{count} 个空间',
    'mini.pages': '{count} 个页面',
    'mini.empty': '本地工作区已就绪，可从侧边栏新建页面或打开概览。',
    'mini.error': '无法连接工作区服务。',
    'mini.loading': '正在加载工作区摘要…',
    'shell.loading': '正在加载编辑器…',
    'shell.errorTitle': '编辑器加载失败',
    'shell.errorBody': '请确认 dsh-my-notion Host 路由正常运行后重试。',
    'shell.retry': '重试',
    'common.close': '关闭',
    'conv.viewLabel': 'My Notion',
    'newDoc.tooltip': '新建 Notion 页面或数据库',
    'newDoc.newPage': '新建页面',
    'newDoc.blankDb': '空白数据库',
    'newDoc.tasksDb': '任务数据库',
    'newDoc.notesDb': '笔记数据库',
    'newDoc.creating': '正在创建…',
    'newDoc.error': '创建页面失败',
  },
}
