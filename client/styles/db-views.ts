/**
 * Database views (Table, Calendar, Board, Gallery, List), side peek drawer, embed picker, and AI autofill CSS.
 */
export const DB_VIEWS_STYLES = `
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
  content-visibility: auto;
  contain-intrinsic-size: auto 96px;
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
  content-visibility: auto;
  contain-intrinsic-size: auto 220px;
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
  content-visibility: auto;
  contain-intrinsic-size: auto 44px;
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

/* ---- v0.4.0: Conditional Row Tints & Chart View ---- */
.mn-db-row-tint-red { background: rgba(239, 68, 68, 0.09); }
.mn-db-row-tint-orange { background: rgba(249, 115, 22, 0.09); }
.mn-db-row-tint-yellow { background: rgba(234, 179, 8, 0.11); }
.mn-db-row-tint-green { background: rgba(16, 185, 129, 0.09); }
.mn-db-row-tint-blue { background: rgba(59, 130, 246, 0.09); }
.mn-db-row-tint-purple { background: rgba(139, 92, 246, 0.09); }
.mn-db-row-tint-gray { background: rgba(100, 116, 139, 0.1); }

.mn-db-color-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  color: inherit;
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
}
.mn-db-color-btn:hover {
  border-color: var(--mn-accent, #4f46e5);
}
.mn-db-color-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  flex-shrink: 0;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12);
}
.mn-db-color-menu {
  position: absolute;
  left: 0;
  top: 28px;
  z-index: 30;
  width: 116px;
  padding: 4px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-base, #ffffff);
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.18);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.mn-db-color-option {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  padding: 5px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.mn-db-color-option:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
}

.mn-db-logic-seg {
  display: inline-flex;
  align-items: center;
  padding: 1px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.16));
  background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.05));
  flex-shrink: 0;
}
.mn-db-logic-btn {
  height: 20px;
  padding: 0 7px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #64748b);
  font: inherit;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: background 120ms ease, color 120ms ease;
}
.mn-db-logic-btn:hover:not(.active) {
  color: var(--dsw-alias-label-primary, #1f2329);
  background: rgba(15, 23, 42, 0.06);
}
.mn-db-logic-btn.active {
  background: var(--mn-accent, #4f46e5);
  color: #ffffff;
  font-weight: 600;
}

.mn-db-chart {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.mn-db-chart-controls {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.mn-db-chart-seg {
  display: inline-flex;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  border-radius: 7px;
  overflow: hidden;
}
.mn-db-chart-seg-btn {
  border: 0;
  background: transparent;
  color: inherit;
  padding: 4px 10px;
  font-size: 12px;
  cursor: pointer;
}
.mn-db-chart-seg-btn.active {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 14%, transparent);
  font-weight: 600;
}
.mn-db-chart-field {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
}
.mn-db-chart-field select {
  height: 28px;
  padding: 0 7px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  background: var(--dsw-alias-bg-base, #fff);
  color: inherit;
  font-size: 12px;
}
.mn-db-chart-svg { width: 100%; max-height: 280px; }
.mn-db-chart-empty { padding: 36px; text-align: center; opacity: 0.6; font-size: 13px; }
.mn-db-chart-donut-wrap { display: flex; align-items: center; justify-content: center; gap: 28px; flex-wrap: wrap; padding: 8px 0; }
.mn-db-chart-legend { display: flex; flex-direction: column; gap: 6px; min-width: 160px; }
.mn-db-chart-legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: 12.5px;
  padding: 4px 8px;
  border-radius: 6px;
  cursor: pointer;
}
.mn-db-chart-legend-item strong { margin-left: auto; }
.mn-db-chart-legend-item:hover,
.mn-db-chart-legend-item.active { background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05)); }
.mn-db-chart-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.mn-db-chart-drill {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  border-radius: 8px;
  padding: 10px 12px;
}
.mn-db-chart-drill-head { display: flex; align-items: center; justify-content: space-between; font-size: 12.5px; font-weight: 600; margin-bottom: 8px; }
.mn-db-chart-drill-list { display: flex; flex-direction: column; gap: 4px; max-height: 180px; overflow-y: auto; }
.mn-db-chart-drill-row {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: 12.5px;
  padding: 5px 8px;
  border-radius: 6px;
  text-align: left;
  cursor: pointer;
}
.mn-db-chart-drill-row:hover { background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05)); }
`
