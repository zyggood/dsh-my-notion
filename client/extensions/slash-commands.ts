/**
 * Slash command registry with English, Chinese, and alias filtering.
 */
import type { Editor } from '@tiptap/core'

export interface SlashCommandContext {
  editor: Editor
  range: { from: number; to: number }
  triggerImageUpload: () => void
  triggerFileUpload?: (accept?: string) => void
  createSubpage: () => void
  openPageLinkPicker: () => void
  insertInlineDatabase?: () => void
  insertLinkedDatabase?: () => void
  openAiAssistant?: () => void
}

export interface SlashCommandItem {
  id: string
  icon: string
  labelKey: string
  desc: string
  keywords: string[]
  run(ctx: SlashCommandContext): void
}

export const SLASH_COMMANDS: SlashCommandItem[] = [
  {
    id: 'ai',
    icon: '✦',
    labelKey: 'block.ai',
    desc: 'Write, summarize, or brainstorm with AI',
    keywords: ['ai', 'ask', 'write', 'generate', 'summarize', '写作', '助手', '生成', '总结'],
    run: ({ editor, range, openAiAssistant }) => {
      editor.chain().focus().deleteRange(range).run()
      openAiAssistant?.()
    },
  },
  {
    id: 'paragraph',
    icon: '¶',
    labelKey: 'block.paragraph',
    desc: 'Plain text block',
    keywords: ['text', 'paragraph', 'p', '正文', '文本'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).setParagraph().run()
    },
  },
  {
    id: 'h1',
    icon: 'H1',
    labelKey: 'block.h1',
    desc: 'Large section heading',
    keywords: ['h1', 'heading1', 'title', '标题', '一级标题'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).setHeading({ level: 1 }).run()
    },
  },
  {
    id: 'h2',
    icon: 'H2',
    labelKey: 'block.h2',
    desc: 'Medium section heading',
    keywords: ['h2', 'heading2', 'subtitle', '标题', '二级标题'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).setHeading({ level: 2 }).run()
    },
  },
  {
    id: 'h3',
    icon: 'H3',
    labelKey: 'block.h3',
    desc: 'Small section heading',
    keywords: ['h3', 'heading3', '标题', '三级标题'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).setHeading({ level: 3 }).run()
    },
  },
  {
    id: 'taskList',
    icon: '☑',
    labelKey: 'block.taskList',
    desc: 'Track tasks with checkboxes',
    keywords: ['todo', 'task', 'check', 'checkbox', '待办', '清单', '任务'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).toggleTaskList().run()
    },
  },
  {
    id: 'bulletList',
    icon: '•',
    labelKey: 'block.bulletList',
    desc: 'Simple bulleted list',
    keywords: ['bullet', 'list', 'ul', '无序', '列表'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).toggleBulletList().run()
    },
  },
  {
    id: 'orderedList',
    icon: '1.',
    labelKey: 'block.orderedList',
    desc: 'Numbered list',
    keywords: ['ordered', 'number', 'ol', '有序', '编号', '列表'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).toggleOrderedList().run()
    },
  },
  {
    id: 'callout',
    icon: '💡',
    labelKey: 'block.callout',
    desc: 'Highlight important context',
    keywords: ['callout', 'note', 'tip', 'info', 'alert', '提示', '提示框', '高亮'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).insertContent({
        type: 'callout',
        attrs: { emoji: '💡', color: 'blue' },
        content: [{ type: 'paragraph' }],
      }).run()
    },
  },
  {
    id: 'toggle',
    icon: '▶',
    labelKey: 'block.toggle',
    desc: 'Collapsible section',
    keywords: ['toggle', 'collapse', 'details', 'accordion', '折叠', '展开'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).insertContent({
        type: 'toggle',
        attrs: { title: '', open: true },
        content: [{ type: 'paragraph' }],
      }).run()
    },
  },
  {
    id: 'quote',
    icon: '❝',
    labelKey: 'block.quote',
    desc: 'Capture a quote',
    keywords: ['quote', 'blockquote', '引用'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).toggleBlockquote().run()
    },
  },
  {
    id: 'code',
    icon: '</>',
    labelKey: 'block.code',
    desc: 'Code snippet with monospace font',
    keywords: ['code', 'pre', 'snippet', '代码', '代码块'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).toggleCodeBlock().run()
    },
  },
  {
    id: 'math',
    icon: '∑',
    labelKey: 'block.math',
    desc: 'Display LaTeX math equation',
    keywords: ['math', 'latex', 'katex', 'equation', 'formula', '数学', '公式'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).insertContent({
        type: 'mathBlock',
        attrs: { latex: '' },
      }).run()
    },
  },
  {
    id: 'mermaid',
    icon: '◇',
    labelKey: 'block.mermaid',
    desc: 'Flowchart, sequence, or state diagram',
    keywords: ['mermaid', 'diagram', 'flowchart', 'sequence', 'chart', '图表', '流程图', '时序图'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).insertContent({
        type: 'codeBlock',
        attrs: { language: 'mermaid' },
        content: [{ type: 'text', text: 'flowchart TD\n  A[Start] --> B[End]' }],
      }).run()
    },
  },
  {
    id: 'toc',
    icon: '☰',
    labelKey: 'block.toc',
    desc: 'Auto-updating outline of headings',
    keywords: ['toc', 'contents', 'outline', 'headings', '目录', '大纲'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).insertContent({
        type: 'tableOfContents',
      }).run()
    },
  },
  {
    id: 'divider',
    icon: '—',
    labelKey: 'block.divider',
    desc: 'Visual horizontal divider',
    keywords: ['divider', 'hr', 'line', 'rule', '分割线', '分隔'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).setHorizontalRule().run()
    },
  },
  {
    id: 'image',
    icon: '🖼',
    labelKey: 'block.image',
    desc: 'Upload a local image',
    keywords: ['image', 'img', 'photo', 'picture', 'upload', '图片', '上传'],
    run: ({ editor, range, triggerImageUpload }) => {
      editor.chain().focus().deleteRange(range).run()
      triggerImageUpload()
    },
  },
  {
    id: 'file',
    icon: '📎',
    labelKey: 'block.file',
    desc: 'Upload a file attachment',
    keywords: ['file', 'attachment', 'upload', 'doc', 'zip', 'audio', 'video', '文件', '附件', '上传'],
    run: ({ editor, range, triggerFileUpload }) => {
      editor.chain().focus().deleteRange(range).run()
      triggerFileUpload?.()
    },
  },
  {
    id: 'pdf',
    icon: '📕',
    labelKey: 'block.pdf',
    desc: 'Embed and preview a PDF file',
    keywords: ['pdf', 'document', 'embed', 'preview', '文档', '预览'],
    run: ({ editor, range, triggerFileUpload }) => {
      editor.chain().focus().deleteRange(range).run()
      triggerFileUpload?.('application/pdf,.pdf')
    },
  },
  {
    id: '2col',
    icon: '▥',
    labelKey: 'block.cols2',
    desc: 'Two side-by-side columns',
    keywords: ['2col', 'col2', 'columns', 'two', '双栏', '两栏', '分栏'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).insertContent({
        type: 'columns',
        attrs: { count: 2 },
        content: [
          { type: 'column', content: [{ type: 'paragraph' }] },
          { type: 'column', content: [{ type: 'paragraph' }] },
        ],
      }).run()
    },
  },
  {
    id: '3col',
    icon: '▦',
    labelKey: 'block.cols3',
    desc: 'Three side-by-side columns',
    keywords: ['3col', 'col3', 'three', '三栏', '分栏'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).insertContent({
        type: 'columns',
        attrs: { count: 3 },
        content: [
          { type: 'column', content: [{ type: 'paragraph' }] },
          { type: 'column', content: [{ type: 'paragraph' }] },
          { type: 'column', content: [{ type: 'paragraph' }] },
        ],
      }).run()
    },
  },
  {
    id: 'subpage',
    icon: '📄',
    labelKey: 'block.subpage',
    desc: 'Create a nested child page',
    keywords: ['subpage', 'page', 'child', '子页面', '新建页面'],
    run: ({ editor, range, createSubpage }) => {
      editor.chain().focus().deleteRange(range).run()
      createSubpage()
    },
  },
  {
    id: 'pageLink',
    icon: '🔗',
    labelKey: 'block.pageLink',
    desc: 'Insert an inline [[page]] link',
    keywords: ['link', 'page', 'mention', 'backlink', '链接', '双链'],
    run: ({ editor, range, openPageLinkPicker }) => {
      editor.chain().focus().deleteRange(range).run()
      openPageLinkPicker()
    },
  },
  {
    id: 'table',
    icon: '⊞',
    labelKey: 'block.table',
    desc: 'Simple rows & columns table',
    keywords: ['table', 'simple', 'grid', 'rows', 'columns', '表格', '简单表格', '普通表格'],
    run: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
    },
  },
  {
    id: 'database',
    icon: '📊',
    labelKey: 'block.database',
    desc: 'Embed a multi-view inline database',
    keywords: ['database', 'db', 'table', 'board', 'gallery', '多维表', '数据库', '表格', '看板'],
    run: ({ editor, range, insertInlineDatabase }) => {
      editor.chain().focus().deleteRange(range).run()
      insertInlineDatabase?.()
    },
  },
  {
    id: 'linkedDatabase',
    icon: '🔗',
    labelKey: 'block.linkedDatabase',
    desc: 'Insert a linked view of an existing database',
    keywords: ['linked', 'linkdb', 'view', '关联视图', '引用数据库', '链接数据库'],
    run: ({ editor, range, insertLinkedDatabase }) => {
      editor.chain().focus().deleteRange(range).run()
      insertLinkedDatabase?.()
    },
  },
]

export function filterSlashCommands(query: string, t: (key: string) => string): SlashCommandItem[] {
  const q = query.trim().toLowerCase()
  if (!q) return SLASH_COMMANDS
  return SLASH_COMMANDS.filter((item) => {
    const label = t(item.labelKey).toLowerCase()
    if (label.includes(q) || item.id.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)) return true
    return item.keywords.some(kw => kw.toLowerCase().includes(q))
  })
}
