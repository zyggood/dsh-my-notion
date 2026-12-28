/**
 * Notion-style Simple Table TipTap extensions with column resizing and
 * optional horizontal cell alignment (`left` | `center` | `right`).
 */
import Table from '@tiptap/extension-table'
import TableCell from '@tiptap/extension-table-cell'
import TableHeader from '@tiptap/extension-table-header'
import TableRow from '@tiptap/extension-table-row'

type TableAlign = 'left' | 'center' | 'right'

function normalizeAlign(raw: unknown): TableAlign | null {
  if (typeof raw !== 'string') return null
  const lower = raw.trim().toLowerCase()
  if (lower === 'left' || lower === 'center' || lower === 'right') return lower
  return null
}

const cellAttributes = {
  align: {
    default: null as TableAlign | null,
    parseHTML: (element: HTMLElement) => (
      normalizeAlign(element.getAttribute('data-align') || element.style?.textAlign || null)
    ),
    renderHTML: (attributes: Record<string, unknown>) => {
      const align = normalizeAlign(attributes.align)
      if (!align) return {}
      return {
        'data-align': align,
        style: `text-align: ${align}`,
      }
    },
  },
  bgColor: {
    default: null as string | null,
    parseHTML: (element: HTMLElement) => element.getAttribute('data-cell-bg') || null,
    renderHTML: (attributes: Record<string, unknown>) => {
      if (!attributes.bgColor) return {}
      return { 'data-cell-bg': String(attributes.bgColor) }
    },
  },
}

export const NotionTable = Table.configure({
  resizable: true,
  HTMLAttributes: {
    class: 'mn-table',
  },
})

export const NotionTableRow = TableRow

export const NotionTableHeader = TableHeader.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      ...cellAttributes,
    }
  },
})

export const NotionTableCell = TableCell.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      ...cellAttributes,
    }
  },
})
