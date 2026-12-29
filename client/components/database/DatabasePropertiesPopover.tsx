/**
 * Properties visibility, schema editor (number/relation/formula/rollup/ai_autofill/options),
 * and view options popover for `DatabaseToolbar`.
 */
import { VALID_ROLLUP_FUNCTIONS } from '../../../shared/rollup.js'
import { decodeModelKey, encodeModelKey, type AiStatusResult } from '../../api'
import type {
  AiAutofillConfig,
  AiAutofillMode,
  CardCoverSource,
  DatabaseListItem,
  DatabaseViewConfig,
  DatabaseViewSpec,
  NumberFormat,
  PropertyDefinition,
  PropertyOption,
  PropertyType,
  RollupFunction,
} from '../../db-types'
import type { TFn } from '../../types'
import {
  FloatingPopover,
  OPTION_COLOR_LIST,
  PROPERTY_TYPE_META,
  getPropertyTypeLabel,
} from '../PropertyCell'

const CREATABLE_TYPES: PropertyType[] = [
  'text',
  'number',
  'select',
  'multi_select',
  'status',
  'date',
  'checkbox',
  'url',
  'relation',
  'created_time',
  'updated_time',
  'ai_autofill',
  'formula',
  'rollup',
]

const ROLLUP_FUNCTION_LABELS: Record<string, string> = {
  count_all: 'Count all',
  count_values: 'Count values',
  count_unique: 'Count unique',
  count_empty: 'Count empty',
  count_not_empty: 'Count not empty',
  percent_empty: 'Percent empty',
  percent_not_empty: 'Percent not empty',
  sum: 'Sum',
  average: 'Average',
  min: 'Min',
  max: 'Max',
  show_original: 'Show original',
  show_unique: 'Show unique',
}

interface DatabasePropertiesPopoverProps {
  anchorEl: HTMLElement | null
  activeView: DatabaseViewSpec | null
  config: DatabaseViewConfig
  sortedProps: PropertyDefinition[]
  visibleIds: string[]
  cardPropIds: string[]
  groupableProps: PropertyDefinition[]
  relationProps: PropertyDefinition[]
  dateProps: PropertyDefinition[]
  availableDatabases: DatabaseListItem[]
  propsTab: 'props' | 'view'
  editingPropId: string | null
  colorPickerOptId: string | null
  newPropName: string
  newPropType: PropertyType
  newOptLabel: string
  propNameDrafts: Record<string, string>
  formulaDrafts: Record<string, string>
  optionLabelDrafts: Record<string, string>
  targetSchemaCache: Record<string, PropertyDefinition[]>
  loadingTargetDbId: string | null
  aiStatus: AiStatusResult | null
  aiBusyColumnId: string | null
  onSetPropsTab: (tab: 'props' | 'view') => void
  onSetEditingPropId: (id: string | null) => void
  onSetColorPickerOptId: (id: string | null) => void
  onSetNewPropName: (val: string) => void
  onSetNewPropType: (val: PropertyType) => void
  onSetNewOptLabel: (val: string) => void
  onSetPropNameDrafts: (updater: (prev: Record<string, string>) => Record<string, string>) => void
  onSetFormulaDrafts: (updater: (prev: Record<string, string>) => Record<string, string>) => void
  onSetOptionLabelDrafts: (updater: (prev: Record<string, string>) => Record<string, string>) => void
  onScheduleDebounced: (key: string, fn: () => void, delayMs?: number) => void
  onFlushDebounced: (key: string) => void
  onTogglePropVisibility: (propId: string) => void
  onToggleCardPropVisibility: (propId: string) => void
  onMoveProperty: (propId: string, delta: -1 | 1) => void
  onUpdateProperty: (propId: string, patch: Partial<PropertyDefinition>) => void
  onDeleteProperty: (propId: string) => void
  onAddProperty: () => void
  onUpdateOption: (propId: string, optId: string, patch: Partial<PropertyOption>) => void
  onDeleteOption: (propId: string, optId: string) => void
  onAddOptionToProperty: (prop: PropertyDefinition) => void
  onUpdateViewConfig: (patch: Partial<DatabaseViewConfig>) => void
  onRunAiAutofill?: (propertyId: string, opts: { onlyEmpty: boolean; overwrite: boolean }) => void
  onClose: () => void
  t?: TFn
}

export function DatabasePropertiesPopover(props: DatabasePropertiesPopoverProps): JSX.Element {
  const {
    anchorEl,
    activeView,
    config,
    sortedProps,
    visibleIds,
    cardPropIds,
    groupableProps,
    relationProps,
    dateProps,
    availableDatabases,
    propsTab,
    editingPropId,
    colorPickerOptId,
    newPropName,
    newPropType,
    newOptLabel,
    propNameDrafts,
    formulaDrafts,
    optionLabelDrafts,
    targetSchemaCache,
    loadingTargetDbId,
    aiStatus,
    aiBusyColumnId,
    onSetPropsTab,
    onSetEditingPropId,
    onSetColorPickerOptId,
    onSetNewPropName,
    onSetNewPropType,
    onSetNewOptLabel,
    onSetPropNameDrafts,
    onSetFormulaDrafts,
    onSetOptionLabelDrafts,
    onScheduleDebounced,
    onFlushDebounced,
    onTogglePropVisibility,
    onToggleCardPropVisibility,
    onMoveProperty,
    onUpdateProperty,
    onDeleteProperty,
    onAddProperty,
    onUpdateOption,
    onDeleteOption,
    onAddOptionToProperty,
    onUpdateViewConfig,
    onRunAiAutofill,
    onClose,
    t,
  } = props

  const tx = (key: string, fallback: string) => (t ? t(key) : fallback)

  return (
    <FloatingPopover
      anchorEl={anchorEl}
      minWidth={310}
      maxWidth={370}
      onClose={onClose}
    >
      <div className="mn-db-popover-tabs">
        <button
          type="button"
          className={`mn-db-popover-tab${propsTab === 'props' ? ' active' : ''}`}
          onClick={() => onSetPropsTab('props')}
        >
          {tx('db.toolbar.properties', 'Properties')}
        </button>
        <button
          type="button"
          className={`mn-db-popover-tab${propsTab === 'view' ? ' active' : ''}`}
          onClick={() => onSetPropsTab('view')}
        >
          {tx('db.toolbar.viewOptions', 'View options')}
        </button>
      </div>

      {propsTab === 'props' ? (
        <>
          <div className="mn-db-prop-list">
            {sortedProps.map((prop, idx) => {
              const isVisible = prop.type === 'title' || visibleIds.includes(prop.id)
              const isExpanded = editingPropId === prop.id
              const meta = PROPERTY_TYPE_META[prop.type]
              return (
                <div key={prop.id}>
                  <div className="mn-db-prop-row">
                    <input
                      type="checkbox"
                      className="mn-db-checkbox"
                      checked={isVisible}
                      disabled={prop.type === 'title'}
                      title={
                        prop.type === 'title'
                          ? tx('db.toolbar.titleAlwaysVisible', 'Title is always visible')
                          : tx('db.toolbar.toggleVisibility', 'Toggle visibility')
                      }
                      onChange={() => onTogglePropVisibility(prop.id)}
                    />
                    <span style={{ fontSize: 12, opacity: 0.7, width: 16, textAlign: 'center' }}>
                      {meta.icon}
                    </span>
                    <span
                      className="mn-db-prop-name"
                      style={{ cursor: 'pointer' }}
                      onClick={() => onSetEditingPropId(isExpanded ? null : prop.id)}
                    >
                      {prop.name}
                    </span>
                    <button
                      type="button"
                      className="mn-db-btn sm icon"
                      disabled={idx === 0}
                      onClick={() => onMoveProperty(prop.id, -1)}
                      title={tx('db.toolbar.moveUp', 'Move up')}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="mn-db-btn sm icon"
                      disabled={idx === sortedProps.length - 1}
                      onClick={() => onMoveProperty(prop.id, 1)}
                      title={tx('db.toolbar.moveDown', 'Move down')}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className={`mn-db-btn sm icon${isExpanded ? ' active' : ''}`}
                      onClick={() => onSetEditingPropId(isExpanded ? null : prop.id)}
                      title={tx('db.toolbar.editProperty', 'Edit property')}
                    >
                      ✎
                    </button>
                  </div>

                  {isExpanded && (
                    <div
                      style={{
                        padding: '8px 10px',
                        margin: '2px 0 6px 8px',
                        borderLeft: '2px solid var(--dsw-alias-line-l1, rgba(0,0,0,0.1))',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 6,
                      }}
                    >
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                        <input
                          type="text"
                          className="mn-db-input"
                          style={{ flex: 1 }}
                          value={propNameDrafts[prop.id] ?? prop.name}
                          onChange={(e) => {
                            const next = e.target.value
                            onSetPropNameDrafts(prev => ({ ...prev, [prop.id]: next }))
                            onScheduleDebounced(`name:${prop.id}`, () => onUpdateProperty(prop.id, { name: next }), 380)
                          }}
                          onBlur={() => {
                            onFlushDebounced(`name:${prop.id}`)
                            onSetPropNameDrafts(prev => {
                              if (!(prop.id in prev)) return prev
                              const next = { ...prev }
                              delete next[prop.id]
                              return next
                            })
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                              e.preventDefault()
                              onFlushDebounced(`name:${prop.id}`)
                              e.currentTarget.blur()
                            }
                          }}
                        />
                        <span className="mn-db-prop-type-badge">{getPropertyTypeLabel(prop.type, t)}</span>
                      </div>

                      {prop.type === 'number' && (
                        <select
                          className="mn-db-select"
                          value={prop.numberFormat ?? 'plain'}
                          onChange={(e) =>
                            onUpdateProperty(prop.id, { numberFormat: e.target.value as NumberFormat })
                          }
                        >
                          <option value="plain">{tx('db.toolbar.numberPlain', 'Plain number')}</option>
                          <option value="percent">{tx('db.toolbar.numberPercent', 'Percent (%)')}</option>
                          <option value="currency">{tx('db.toolbar.numberCurrency', 'Currency ($)')}</option>
                        </select>
                      )}

                      {prop.type === 'relation' && (
                        <select
                          className="mn-db-select"
                          value={prop.relationDatabaseId ?? ''}
                          onChange={(e) =>
                            onUpdateProperty(prop.id, { relationDatabaseId: e.target.value || null })
                          }
                        >
                          <option value="">{tx('db.toolbar.selectTargetDb', 'Select target database…')}</option>
                          {availableDatabases.map(db => (
                            <option key={db.id} value={db.id}>
                              {db.icon ? `${db.icon} ` : ''}{db.title || tx('db.untitled', 'Untitled database')}
                            </option>
                          ))}
                        </select>
                      )}

                      {prop.type === 'formula' && (
                        <div>
                          <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                            {tx('db.formula.expression', 'Formula expression')}
                          </div>
                          <textarea
                            className="mn-db-input"
                            rows={2}
                            style={{ width: '100%', minHeight: 48, resize: 'vertical', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 12 }}
                            placeholder={tx('db.formula.placeholder', 'prop("Price") * prop("Qty")')}
                            value={formulaDrafts[prop.id] ?? (prop.formulaExpression ?? '')}
                            onChange={(e) => {
                              const next = e.target.value
                              onSetFormulaDrafts(prev => ({ ...prev, [prop.id]: next }))
                              onScheduleDebounced(
                                `formula:${prop.id}`,
                                () => onUpdateProperty(prop.id, { formulaExpression: next }),
                                450,
                              )
                            }}
                            onBlur={() => {
                              onFlushDebounced(`formula:${prop.id}`)
                              onSetFormulaDrafts(prev => {
                                if (!(prop.id in prev)) return prev
                                const next = { ...prev }
                                delete next[prop.id]
                                return next
                              })
                            }}
                          />
                          <div style={{ marginTop: 3, fontSize: 11.5, opacity: 0.6 }}>
                            {tx('db.formula.hint', 'Reference properties with prop("Property name").')}
                          </div>
                        </div>
                      )}

                      {prop.type === 'rollup' && (() => {
                        const relProp = relationProps.find(p => p.id === prop.relationPropertyId)
                        const targetDbId = relProp?.relationDatabaseId ?? null
                        const targetProps = (targetDbId ? targetSchemaCache[targetDbId] : undefined)
                          ?.filter(tp => tp.type !== 'formula' && tp.type !== 'rollup') ?? []
                        const hasCurrentTarget = Boolean(
                          prop.targetPropertyId && targetProps.some(tp => tp.id === prop.targetPropertyId),
                        )
                        return (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            <div>
                              <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                                {tx('db.rollup.relationProperty', 'Relation property')}
                              </div>
                              <select
                                className="mn-db-select"
                                style={{ width: '100%' }}
                                value={prop.relationPropertyId ?? ''}
                                onChange={(e) =>
                                  onUpdateProperty(prop.id, {
                                    relationPropertyId: e.target.value || null,
                                    targetPropertyId: null,
                                  })
                                }
                              >
                                <option value="">{tx('db.rollup.selectRelation', 'Select a relation property…')}</option>
                                {relationProps.map(p => (
                                  <option key={p.id} value={p.id}>
                                    {p.name}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                                {tx('db.rollup.targetProperty', 'Target property')}
                              </div>
                              <select
                                className="mn-db-select"
                                style={{ width: '100%' }}
                                disabled={!targetDbId}
                                value={prop.targetPropertyId ?? ''}
                                onChange={(e) =>
                                  onUpdateProperty(prop.id, { targetPropertyId: e.target.value || null })
                                }
                              >
                                <option value="">
                                  {!targetDbId
                                    ? tx('db.rollup.selectRelation', 'Select a relation property…')
                                    : loadingTargetDbId === targetDbId
                                      ? tx('common.loading', 'Loading…')
                                      : tx('db.rollup.targetPlaceholder', 'Select a target property…')}
                                </option>
                                {prop.targetPropertyId && !hasCurrentTarget && (
                                  <option value={prop.targetPropertyId}>{prop.targetPropertyId}</option>
                                )}
                                {targetProps.map(tp => (
                                  <option key={tp.id} value={tp.id}>
                                    {PROPERTY_TYPE_META[tp.type].icon} {tp.name}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                                {tx('db.rollup.function', 'Rollup function')}
                              </div>
                              <select
                                className="mn-db-select"
                                style={{ width: '100%' }}
                                value={prop.rollupFunction ?? 'count_all'}
                                onChange={(e) =>
                                  onUpdateProperty(prop.id, {
                                    rollupFunction: e.target.value as RollupFunction,
                                  })
                                }
                              >
                                {VALID_ROLLUP_FUNCTIONS.map(fn => (
                                  <option key={fn} value={fn}>
                                    {tx(`db.rollup.fn.${fn}`, ROLLUP_FUNCTION_LABELS[fn] ?? fn)}
                                  </option>
                                ))}
                              </select>
                            </div>
                            {relationProps.length === 0 && (
                              <div style={{ fontSize: 11.5, opacity: 0.65 }}>
                                {tx('db.rollup.noRelationProperty', 'Add a relation property first.')}
                              </div>
                            )}
                          </div>
                        )
                      })()}

                      {prop.type === 'ai_autofill' && (() => {
                        const cfg: AiAutofillConfig = prop.aiAutofill ?? {
                          mode: 'summary',
                          prompt: '',
                          sourcePropertyIds: [],
                          includePageBody: true,
                          model: null,
                        }
                        const selectedSources = new Set(cfg.sourcePropertyIds ?? [])
                        const otherProps = sortedProps.filter(p => p.id !== prop.id && p.type !== 'ai_autofill' && p.type !== 'title')
                        const busy = aiBusyColumnId === prop.id
                        const patchAi = (partial: Partial<AiAutofillConfig>) => {
                          onUpdateProperty(prop.id, { aiAutofill: { ...cfg, ...partial } })
                        }
                        const models = aiStatus?.models ?? []
                        const providerCount = new Set(models.map(m => m.provider)).size
                        const savedKey = encodeModelKey(cfg.model)
                        const hasSavedInList = !savedKey || models.some(m => encodeModelKey({ provider: m.provider, model: m.id }) === savedKey)
                        const defaultLabel = aiStatus?.defaultModel?.model
                          ? `${tx('db.aiAutofill.modelFollowDefault', 'Follow DSH default')} (${aiStatus.defaultModel.model})`
                          : tx('db.aiAutofill.modelFollowDefault', 'Follow DSH default')
                        return (
                          <div className="mn-db-ai-config">
                            <div>
                              <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                                {tx('db.aiAutofill.mode', 'Generation mode')}
                              </div>
                              <select
                                className="mn-db-select"
                                style={{ width: '100%' }}
                                value={cfg.mode}
                                onChange={(e) => patchAi({ mode: e.target.value as AiAutofillMode })}
                              >
                                <option value="summary">{tx('db.aiAutofill.mode.summary', 'Summary')}</option>
                                <option value="extract">{tx('db.aiAutofill.mode.extract', 'Extract keywords')}</option>
                                <option value="translate">{tx('db.aiAutofill.mode.translate', 'Translate (ZH ↔ EN)')}</option>
                                <option value="action_items">{tx('db.aiAutofill.mode.action_items', 'Action items')}</option>
                                <option value="custom">{tx('db.aiAutofill.mode.custom', 'Custom instruction')}</option>
                              </select>
                            </div>
                            <div>
                              <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                                {tx('db.aiAutofill.model', 'Model')}
                              </div>
                              <select
                                className="mn-db-select"
                                style={{ width: '100%' }}
                                value={savedKey}
                                onChange={(e) => patchAi({ model: decodeModelKey(e.target.value) })}
                              >
                                <option value="">{defaultLabel}</option>
                                {savedKey && !hasSavedInList && cfg.model && (
                                  <option value={savedKey}>{cfg.model.model}</option>
                                )}
                                {models.map((m) => {
                                  const key = encodeModelKey({ provider: m.provider, model: m.id })
                                  const label = providerCount > 1 ? `${m.providerName} · ${m.name}` : m.name
                                  return (
                                    <option key={key} value={key}>{label}</option>
                                  )
                                })}
                              </select>
                            </div>
                            <div>
                              <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                                {tx('db.aiAutofill.prompt', 'Custom prompt')}
                              </div>
                              <textarea
                                className="mn-db-input"
                                rows={2}
                                style={{ width: '100%', minHeight: 48, resize: 'vertical', fontSize: 12 }}
                                placeholder={tx('db.aiAutofill.promptPlaceholder', 'Optional guidance for AI output…')}
                                value={cfg.prompt}
                                onChange={(e) => patchAi({ prompt: e.target.value })}
                              />
                            </div>
                            {otherProps.length > 0 && (
                              <div>
                                <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                                  {tx('db.aiAutofill.sources', 'Source fields (none = all)')}
                                </div>
                                <div className="mn-db-ai-sources">
                                  {otherProps.map(op => {
                                    const checked = selectedSources.has(op.id)
                                    return (
                                      <label key={op.id} className="mn-db-ai-check">
                                        <input
                                          type="checkbox"
                                          checked={checked}
                                          onChange={() => {
                                            const next = new Set(selectedSources)
                                            if (checked) next.delete(op.id)
                                            else next.add(op.id)
                                            patchAi({ sourcePropertyIds: Array.from(next) })
                                          }}
                                        />
                                        <span>{op.name}</span>
                                      </label>
                                    )
                                  })}
                                </div>
                              </div>
                            )}
                            <label className="mn-db-ai-check">
                              <input
                                type="checkbox"
                                checked={cfg.includePageBody !== false}
                                onChange={(e) => patchAi({ includePageBody: e.target.checked })}
                              />
                              <span>{tx('db.aiAutofill.includeBody', 'Include page body content')}</span>
                            </label>
                            {onRunAiAutofill && (
                              <div className="mn-db-ai-batch-row">
                                <button
                                  type="button"
                                  className="mn-db-btn sm outline"
                                  disabled={busy}
                                  onClick={() => onRunAiAutofill(prop.id, { onlyEmpty: true, overwrite: false })}
                                >
                                  {busy ? tx('db.aiAutofill.generating', 'Generating…') : `✦ ${tx('db.aiAutofill.fillEmpty', 'Fill empty')}`}
                                </button>
                                <button
                                  type="button"
                                  className="mn-db-btn sm"
                                  disabled={busy}
                                  onClick={() => onRunAiAutofill(prop.id, { onlyEmpty: false, overwrite: true })}
                                >
                                  ↻ {tx('db.aiAutofill.regenAll', 'Regenerate all')}
                                </button>
                              </div>
                            )}
                          </div>
                        )
                      })()}

                      {(prop.type === 'select' || prop.type === 'multi_select' || prop.type === 'status') && (
                        <div>
                          <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>{tx('db.toolbar.options', 'Options')}</div>
                          {(prop.options ?? []).map((opt) => {
                            const optKey = `${prop.id}:${opt.id}`
                            return (
                              <div key={opt.id}>
                                <div className="mn-db-option-edit-row">
                                  <button
                                    type="button"
                                    className="mn-db-option-dot-btn"
                                    title={tx('db.toolbar.changeColor', 'Change color')}
                                    onClick={() =>
                                      onSetColorPickerOptId(colorPickerOptId === opt.id ? null : opt.id)
                                    }
                                  >
                                    <span className="mn-db-option-dot" data-db-color={opt.color} />
                                  </button>
                                  <input
                                    type="text"
                                    className="mn-db-input"
                                    style={{ flex: 1, height: 24 }}
                                    value={optionLabelDrafts[optKey] ?? opt.label}
                                    onChange={(e) => {
                                      const next = e.target.value
                                      onSetOptionLabelDrafts(prev => ({ ...prev, [optKey]: next }))
                                      onScheduleDebounced(
                                        `opt:${optKey}`,
                                        () => onUpdateOption(prop.id, opt.id, { label: next }),
                                        380,
                                      )
                                    }}
                                    onBlur={() => {
                                      onFlushDebounced(`opt:${optKey}`)
                                      onSetOptionLabelDrafts(prev => {
                                        if (!(optKey in prev)) return prev
                                        const next = { ...prev }
                                        delete next[optKey]
                                        return next
                                      })
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                                        e.preventDefault()
                                        onFlushDebounced(`opt:${optKey}`)
                                        e.currentTarget.blur()
                                      }
                                    }}
                                  />
                                  <button
                                    type="button"
                                    className="mn-db-btn sm icon"
                                    onClick={() => onDeleteOption(prop.id, opt.id)}
                                    title={tx('db.toolbar.deleteOption', 'Delete option')}
                                  >
                                    ✕
                                  </button>
                                </div>
                                {colorPickerOptId === opt.id && (
                                  <div className="mn-db-swatch-grid">
                                    {OPTION_COLOR_LIST.map(c => (
                                      <button
                                        key={c}
                                        type="button"
                                        className={`mn-db-swatch${opt.color === c ? ' selected' : ''}`}
                                        data-db-color={c}
                                        title={c}
                                        onClick={() => {
                                          onUpdateOption(prop.id, opt.id, { color: c })
                                          onSetColorPickerOptId(null)
                                        }}
                                      />
                                    ))}
                                  </div>
                                )}
                              </div>
                            )
                          })}
                          <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
                            <input
                              type="text"
                              className="mn-db-input"
                              style={{ flex: 1, height: 25 }}
                              placeholder={tx('db.toolbar.newOptionPlaceholder', 'New option…')}
                              value={newOptLabel}
                              onChange={(e) => onSetNewOptLabel(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault()
                                  onAddOptionToProperty(prop)
                                }
                              }}
                            />
                            <button
                              type="button"
                              className="mn-db-btn sm outline"
                              onClick={() => onAddOptionToProperty(prop)}
                            >
                              {tx('db.toolbar.add', 'Add')}
                            </button>
                          </div>
                        </div>
                      )}

                      {prop.type !== 'title' && (
                        <button
                          type="button"
                          className="mn-db-btn sm danger"
                          style={{ alignSelf: 'flex-start' }}
                          onClick={() => onDeleteProperty(prop.id)}
                        >
                          {tx('db.toolbar.deleteProperty', 'Delete property')}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="mn-db-menu-sep" />
          <div className="mn-db-menu-label">{tx('db.toolbar.addProperty', 'Add property')}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '2px 4px' }}>
            <input
              type="text"
              className="mn-db-input"
              placeholder={tx('db.toolbar.propertyNamePlaceholder', 'Property name…')}
              value={newPropName}
              onChange={(e) => onSetNewPropName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  onAddProperty()
                }
              }}
            />
            <div style={{ display: 'flex', gap: 6 }}>
              <select
                className="mn-db-select"
                style={{ flex: 1 }}
                value={newPropType}
                onChange={(e) => onSetNewPropType(e.target.value as PropertyType)}
              >
                {CREATABLE_TYPES.map(pt => (
                  <option key={pt} value={pt}>
                    {PROPERTY_TYPE_META[pt].icon} {getPropertyTypeLabel(pt, t)}
                  </option>
                ))}
              </select>
              <button type="button" className="mn-db-btn primary sm" onClick={onAddProperty}>
                {tx('db.toolbar.add', 'Add')}
              </button>
            </div>
          </div>
        </>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '2px 4px' }}>
          {activeView?.type === 'board' && (
            <div>
              <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>{tx('db.toolbar.groupBy', 'Group by')}</div>
              <select
                className="mn-db-select"
                style={{ width: '100%' }}
                value={config.groupByPropertyId ?? groupableProps[0]?.id ?? ''}
                onChange={(e) => onUpdateViewConfig({ groupByPropertyId: e.target.value || null })}
              >
                {groupableProps.length === 0 && (
                  <option value="">{tx('db.toolbar.noGroupableProps', 'No status or select properties')}</option>
                )}
                {groupableProps.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {activeView?.type === 'gallery' && (
            <div>
              <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>{tx('db.toolbar.cardCover', 'Card cover')}</div>
              <select
                className="mn-db-select"
                style={{ width: '100%' }}
                value={config.cardCoverSource ?? 'page_cover'}
                onChange={(e) =>
                  onUpdateViewConfig({ cardCoverSource: e.target.value as CardCoverSource })
                }
              >
                <option value="page_cover">{tx('db.toolbar.coverPage', 'Page cover')}</option>
                <option value="first_image">{tx('db.toolbar.coverFirstImage', 'First image in page')}</option>
                <option value="none">{tx('db.toolbar.coverNone', 'None')}</option>
              </select>
            </div>
          )}

          {activeView?.type === 'calendar' && (
            <div>
              <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                {tx('db.calendar.dateProperty', 'Date property')}
              </div>
              <select
                className="mn-db-select"
                style={{ width: '100%' }}
                value={config.datePropertyId ?? dateProps[0]?.id ?? ''}
                onChange={(e) => onUpdateViewConfig({ datePropertyId: e.target.value || null })}
              >
                {dateProps.length === 0 && (
                  <option value="">{tx('db.calendar.noDateProperties', 'No date properties')}</option>
                )}
                {dateProps.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {(activeView?.type === 'board' || activeView?.type === 'gallery' || activeView?.type === 'list') && (
            <div>
              <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>{tx('db.toolbar.cardRowProps', 'Card / row properties')}</div>
              <div className="mn-db-prop-list">
                {sortedProps
                  .filter(p => p.type !== 'title')
                  .map((p) => {
                    const checked = cardPropIds.includes(p.id)
                    return (
                      <label key={p.id} className="mn-db-prop-row" style={{ cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          className="mn-db-checkbox"
                          checked={checked}
                          onChange={() => onToggleCardPropVisibility(p.id)}
                        />
                        <span style={{ fontSize: 12, opacity: 0.7 }}>{PROPERTY_TYPE_META[p.type].icon}</span>
                        <span className="mn-db-prop-name">{p.name}</span>
                      </label>
                    )
                  })}
              </div>
            </div>
          )}

          {activeView?.type === 'table' && (
            <div style={{ opacity: 0.7, fontSize: 12 }}>
              {tx('db.toolbar.tableHint', 'Click column headers to sort, drag the right edge of headers to resize, and toggle visibility in the Properties tab.')}
            </div>
          )}
        </div>
      )}
    </FloatingPopover>
  )
}
