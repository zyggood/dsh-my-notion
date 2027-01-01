/**
 * Cover banner, icon/cover pickers, editable title, and optional database-row property table.
 */
import type { MutableRefObject, RefObject } from 'react'
import { COVER_PRESETS, CURATED_EMOJIS } from '../../constants'
import type {
  DatabaseRow,
  DatabaseSchema,
  OptionColor,
  PropertyDefinition,
  PropertyOption,
  RelationTargetItem,
} from '../../db-types'
import type { TFn } from '../../types'
import { PROPERTY_TYPE_META, PropertyCell } from '../PropertyCell'

interface EditorCoverProps {
  t: TFn
  coverStyle: string
  coverPickerOpen: boolean
  coverInputRef: RefObject<HTMLInputElement>
  onToggleCoverPicker: () => void
  onSelectCover: (coverId: string | null) => void
}

export function EditorCover({
  t,
  coverStyle,
  coverPickerOpen,
  coverInputRef,
  onToggleCoverPicker,
  onSelectCover,
}: EditorCoverProps): JSX.Element {
  return (
    <div className="mn-cover" style={{ background: coverStyle }}>
      <div className={`mn-cover-actions${coverPickerOpen ? ' open' : ''}`} onClick={e => e.stopPropagation()}>
        <button type="button" className="mn-cover-btn" onClick={onToggleCoverPicker}>
          {t('page.changeCover')}
        </button>
        <button type="button" className="mn-cover-btn" onClick={() => coverInputRef.current?.click()}>
          {t('page.uploadCover')}
        </button>
        <button
          type="button"
          className="mn-cover-btn"
          onClick={() => onSelectCover(null)}
        >
          {t('page.removeCover')}
        </button>
      </div>
      {coverPickerOpen && (
        <div className="mn-popover abs" style={{ right: 20, bottom: 48 }} onClick={e => e.stopPropagation()}>
          <div className="mn-cover-grid">
            {COVER_PRESETS.map(preset => (
              <button
                key={preset.id}
                type="button"
                className="mn-cover-swatch"
                title={preset.label}
                style={{ background: preset.style }}
                onClick={() => onSelectCover(preset.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

interface EditorPageHeaderProps {
  t: TFn
  title: string
  icon: string | null
  cover: string | null
  isLocked?: boolean
  iconPickerOpen: boolean
  coverPickerOpen: boolean
  titleInputRef: RefObject<HTMLInputElement>
  coverInputRef: RefObject<HTMLInputElement>
  isComposingRef: MutableRefObject<boolean>
  onToggleIconPicker: () => void
  onToggleCoverPicker: () => void
  onSelectIcon: (icon: string | null) => void
  onSelectCover: (coverId: string | null) => void
  onTitleChange: (nextTitle: string) => void
  onTitleCommit: (nextTitle: string) => void
  onFocusEditorStart: () => void
}

export function EditorPageHeader({
  t,
  title,
  icon,
  cover,
  isLocked = false,
  iconPickerOpen,
  coverPickerOpen,
  titleInputRef,
  coverInputRef,
  isComposingRef,
  onToggleIconPicker,
  onToggleCoverPicker,
  onSelectIcon,
  onSelectCover,
  onTitleChange,
  onTitleCommit,
  onFocusEditorStart,
}: EditorPageHeaderProps): JSX.Element {
  const hideControls = cover === 'disabled'
  return (
    <div className="mn-page-header" onClick={e => e.stopPropagation()}>
      {!hideControls && (
        <div className={`mn-header-controls${(!icon || !cover || iconPickerOpen || coverPickerOpen) ? ' visible' : ''}`}>
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            className="mn-subtle-btn"
            onClick={onToggleIconPicker}
          >
            {icon ? t('page.changeIcon') : `☺ ${t('page.addIcon')}`}
          </button>
          {iconPickerOpen && !icon && (
            <div className="mn-popover abs" style={{ left: 0, top: 28, width: 272 }}>
              <div className="mn-emoji-grid">
                {CURATED_EMOJIS.map(em => (
                  <button
                    key={em}
                    type="button"
                    className="mn-emoji-btn"
                    onClick={() => onSelectIcon(em)}
                  >
                    {em}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {!cover && (
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              className="mn-subtle-btn"
              onClick={onToggleCoverPicker}
            >
              🖼 {t('page.addCover')}
            </button>
            {coverPickerOpen && (
              <div className="mn-popover abs" style={{ left: 0, top: 28 }}>
                <div className="mn-cover-grid">
                  {COVER_PRESETS.map(preset => (
                    <button
                      key={preset.id}
                      type="button"
                      className="mn-cover-swatch"
                      title={preset.label}
                      style={{ background: preset.style }}
                      onClick={() => onSelectCover(preset.id)}
                    />
                  ))}
                </div>
                <div className="mn-menu-sep" />
                <button
                  type="button"
                  className="mn-menu-item"
                  onClick={() => coverInputRef.current?.click()}
                >
                  <span className="mn-menu-icon">↑</span>
                  <span>{t('page.uploadCover')}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      )}

      {icon && (
        <div className="mn-page-icon-row">
          <button
            type="button"
            className="mn-page-icon-btn"
            onClick={onToggleIconPicker}
          >
            {icon}
          </button>
          {iconPickerOpen && (
            <div className="mn-popover abs" style={{ left: 0, top: 62, width: 272 }}>
              <div className="mn-emoji-grid">
                {CURATED_EMOJIS.map(em => (
                  <button
                    key={em}
                    type="button"
                    className="mn-emoji-btn"
                    onClick={() => onSelectIcon(em)}
                  >
                    {em}
                  </button>
                ))}
              </div>
              <div className="mn-menu-sep" />
              <button
                type="button"
                className="mn-menu-item danger"
                onClick={() => onSelectIcon(null)}
              >
                <span className="mn-menu-icon">✕</span>
                <span>{t('page.removeIcon')}</span>
              </button>
            </div>
          )}
        </div>
      )}

      <input
        ref={titleInputRef}
        type="text"
        className="mn-title-input"
        value={title}
        readOnly={isLocked}
        placeholder={t('page.titlePlaceholder')}
        onCompositionStart={() => { if (!isLocked) isComposingRef.current = true }}
        onCompositionEnd={(e) => {
          if (isLocked) return
          isComposingRef.current = false
          onTitleCommit(e.currentTarget.value)
        }}
        onChange={(e) => {
          if (isLocked) return
          onTitleChange(e.target.value)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
            e.preventDefault()
            onFocusEditorStart()
          }
        }}
      />
    </div>
  )
}

interface EditorRowPropsTableProps {
  t: TFn
  rowTableProps: PropertyDefinition[]
  rowForPropsTable: DatabaseRow
  rowProps: Record<string, unknown>
  parentDb: DatabaseSchema | null
  parentRelTargets: Record<string, RelationTargetItem[]>
  onUpdateRowProperty: (prop: PropertyDefinition, nextVal: unknown) => Promise<void>
  onCreateRowOption: (propertyId: string, name: string, color: OptionColor) => Promise<PropertyOption | null>
  onOpenRow: (pageId: string, mode: 'peek' | 'full') => void
}

export function EditorRowPropsTable({
  t,
  rowTableProps,
  rowForPropsTable,
  rowProps,
  parentDb,
  parentRelTargets,
  onUpdateRowProperty,
  onCreateRowOption,
  onOpenRow,
}: EditorRowPropsTableProps): JSX.Element {
  return (
    <div
      className="mn-db-peek-props"
      style={{
        padding: '10px 0 14px',
        marginBottom: 14,
        borderTop: '1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08))',
        borderBottom: '1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08))',
      }}
    >
      {rowTableProps.map((prop) => {
        const meta = PROPERTY_TYPE_META[prop.type]
        return (
          <div key={prop.id} className="mn-db-peek-prop-row">
            <div className="mn-db-peek-prop-label" title={prop.name}>
              <span style={{ fontSize: 12, opacity: 0.72, width: 16, textAlign: 'center', flexShrink: 0 }}>
                {meta.icon}
              </span>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {prop.name}
              </span>
            </div>
            <div className="mn-db-peek-prop-value">
              <PropertyCell
                property={prop}
                row={rowForPropsTable}
                value={rowProps[prop.id]}
                relationTargets={prop.type === 'relation' ? parentRelTargets[prop.id] : undefined}
                onChange={(nextVal) => void onUpdateRowProperty(prop, nextVal)}
                onCreateOption={parentDb ? onCreateRowOption : undefined}
                onOpenRow={onOpenRow}
                t={t}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
