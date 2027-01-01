/**
 * Frozen shared Phase 2 contract types for Notion-style multi-view databases.
 */
import type { PageFull } from './types'

export type PropertyType =
  | 'title'
  | 'text'
  | 'number'
  | 'select'
  | 'multi_select'
  | 'status'
  | 'date'
  | 'checkbox'
  | 'url'
  | 'relation'
  | 'files'
  | 'created_time'
  | 'updated_time'
  | 'ai_autofill'
  | 'formula'
  | 'rollup'

export type RollupFunction =
  | 'count_all'
  | 'count_values'
  | 'count_unique'
  | 'count_empty'
  | 'count_not_empty'
  | 'percent_empty'
  | 'percent_not_empty'
  | 'sum'
  | 'average'
  | 'min'
  | 'max'
  | 'show_original'
  | 'show_unique'

export type ColumnAggregation =
  | 'none'
  | 'count_all'
  | 'count_values'
  | 'count_unique'
  | 'count_empty'
  | 'count_not_empty'
  | 'percent_empty'
  | 'percent_not_empty'
  | 'sum'
  | 'average'
  | 'median'
  | 'min'
  | 'max'
  | 'range'
  | 'checked'
  | 'unchecked'
  | 'percent_checked'
  | 'earliest'
  | 'latest'

export type OptionColor =
  | 'default'
  | 'gray'
  | 'brown'
  | 'orange'
  | 'yellow'
  | 'green'
  | 'blue'
  | 'purple'
  | 'pink'
  | 'red'

export interface PropertyOption {
  id: string
  label: string
  color: OptionColor
}

export interface StatusGroup {
  id: 'todo' | 'in_progress' | 'complete'
  label: string
  optionIds: string[]
}

export type NumberFormat = 'plain' | 'percent' | 'currency'

export type AiAutofillMode = 'summary' | 'extract' | 'translate' | 'action_items' | 'custom'

export interface AiAutofillConfig {
  mode: AiAutofillMode
  prompt: string
  sourcePropertyIds?: string[]
  includePageBody?: boolean
  model?: { provider: string; model: string } | null
}

export interface PropertyDefinition {
  id: string
  name: string
  type: PropertyType
  sortOrder: number
  options?: PropertyOption[]
  statusGroups?: StatusGroup[]
  numberFormat?: NumberFormat
  relationDatabaseId?: string | null
  formulaExpression?: string
  relationPropertyId?: string | null
  targetPropertyId?: string | null
  rollupFunction?: RollupFunction
  aiAutofill?: AiAutofillConfig
  width?: number
}

export type FilterOp =
  | 'eq'
  | 'neq'
  | 'contains'
  | 'not_contains'
  | 'gt'
  | 'gte'
  | 'lt'
  | 'lte'
  | 'is_empty'
  | 'is_not_empty'
  | 'has'
  | 'not_has'

export interface FilterRule {
  id: string
  propertyId: string
  op: FilterOp
  value?: unknown
}

export interface SortRule {
  propertyId: string
  direction: 'asc' | 'desc'
}

export type DatabaseViewType = 'table' | 'board' | 'gallery' | 'list' | 'calendar' | 'chart'
export type CardCoverSource = 'none' | 'page_cover' | 'first_image'

export type ChartType = 'bar' | 'line' | 'donut'
export type ChartAgg = 'count' | 'sum' | 'avg'

export interface ChartConfig {
  chartType: ChartType
  xPropertyId: string | null
  yAggregation: ChartAgg
  yPropertyId: string | null
}

export type ConditionalRuleColor = 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple' | 'gray'

export interface ConditionalCondition {
  propertyId: string
  op: FilterOp
  value?: unknown
}

export interface ConditionalRule {
  id: string
  propertyId: string
  op: FilterOp
  value?: unknown
  combinator?: 'and' | 'or'
  conditions?: ConditionalCondition[]
  color: ConditionalRuleColor
}

export interface DatabaseViewConfig {
  filters: FilterRule[]
  filterCombinator: 'and' | 'or'
  sorts: SortRule[]
  groupByPropertyId?: string | null
  visiblePropertyIds?: string[]
  columnWidths?: Record<string, number>
  cardCoverSource?: CardCoverSource
  cardPropertyIds?: string[]
  datePropertyId?: string | null
  columnAggregations?: Record<string, ColumnAggregation>
  chartConfig?: ChartConfig
  conditionalRules?: ConditionalRule[]
}

export interface DatabaseViewSpec {
  id: string
  databaseId: string
  name: string
  type: DatabaseViewType
  sortOrder: number
  isLinked: boolean
  config: DatabaseViewConfig
  createdAt: number
  updatedAt: number
}

export interface DatabaseSchema {
  id: string
  spaceId: string
  pageId: string
  title: string
  icon: string | null
  description: string
  isInline: boolean
  properties: PropertyDefinition[]
  views: DatabaseViewSpec[]
  createdAt: number
  updatedAt: number
}

export interface DatabaseRow {
  pageId: string
  databaseId: string
  spaceId: string
  title: string
  icon: string | null
  cover: string | null
  firstImageUrl: string | null
  sortOrder: number
  createdAt: number
  updatedAt: number
  properties: Record<string, unknown>
}

export type DatabaseTemplate = 'blank' | 'tasks' | 'notes'

export interface RelationTargetItem {
  pageId: string
  title: string
  icon: string | null
  databaseId?: string
}

export interface DatabaseListItem {
  id: string
  spaceId: string
  pageId: string
  title: string
  icon: string | null
  description?: string
  isInline?: boolean
  rowCount?: number
  views?: DatabaseViewSpec[]
  createdAt?: number
  updatedAt?: number
}

export interface DatabaseGetResult {
  database: DatabaseSchema
  view: DatabaseViewSpec | null
  rows: DatabaseRow[]
  totalCount: number
  offset: number
  limit: number
  hasMore: boolean
  groupCounts?: Record<string, number>
  relationTargets?: Record<string, RelationTargetItem[]>
}

export interface DatabaseGetInput {
  databaseId: string
  viewId?: string
  overrideConfig?: Partial<DatabaseViewConfig>
  search?: string
  offset?: number
  limit?: number
}

export interface DatabaseCreateInput {
  spaceId: string
  parentId?: string | null
  title?: string
  icon?: string | null
  isInline?: boolean
  template?: DatabaseTemplate
}

export interface DatabaseCreateResult {
  database: DatabaseSchema
  page: PageFull
  view: DatabaseViewSpec
}

export interface DatabaseUpdateInput {
  databaseId: string
  title?: string
  icon?: string | null
  description?: string
  properties?: PropertyDefinition[]
}

export interface DatabaseViewCreateInput {
  databaseId: string
  name?: string
  type: DatabaseViewType
  isLinked?: boolean
  config?: Partial<DatabaseViewConfig>
}

export interface DatabaseViewUpdateInput {
  viewId: string
  name?: string
  type?: DatabaseViewType
  sortOrder?: number
  config?: Partial<DatabaseViewConfig>
}

export interface DatabaseRowCreateInput {
  databaseId: string
  title?: string
  icon?: string | null
  properties?: Record<string, unknown>
  sortOrder?: number
}

export interface DatabaseRowUpdatePropsInput {
  pageId: string
  properties: Record<string, unknown>
}

export interface DatabaseRowReorderInput {
  databaseId: string
  pageId: string
  beforePageId?: string | null
  afterPageId?: string | null
  groupPropertyId?: string | null
  groupValue?: unknown
}

export interface DatabaseEmbedAttrs {
  databaseId: string
  viewId: string | null
  isLinked: boolean
}
