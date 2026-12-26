/**
 * Curated palettes for emoji icons, page covers, callout tints, text colors,
 * and highlight backgrounds.
 */

export const CURATED_EMOJIS = [
  '📄', '📝', '✨', '💡', '🚀', '📌', '📚', '🧠',
  '🗂️', '🏠', '🛠️', '🎯', '🔥', '🌿', '⭐', '⚡',
  '🧩', '🔬', '🎨', '📊', '💬', '🔒', '🧭', '📦',
  '🌍', '🧪', '📅', '✅', '🏆', '🎵', '☕', '🌙',
]

export interface CoverPreset {
  id: string
  label: string
  style: string
}

export const COVER_PRESETS: CoverPreset[] = [
  { id: 'gradient:aurora', label: 'Aurora', style: 'linear-gradient(120deg, #4f46e5 0%, #0ea5e9 52%, #14b8a6 100%)' },
  { id: 'gradient:sunset', label: 'Sunset', style: 'linear-gradient(120deg, #fb7185 0%, #f97316 50%, #facc15 100%)' },
  { id: 'gradient:forest', label: 'Forest', style: 'linear-gradient(120deg, #065f46 0%, #10b981 55%, #6ee7b7 100%)' },
  { id: 'gradient:graphite', label: 'Graphite', style: 'linear-gradient(120deg, #0f172a 0%, #334155 55%, #64748b 100%)' },
  { id: 'gradient:lavender', label: 'Lavender', style: 'linear-gradient(120deg, #7c3aed 0%, #c084fc 50%, #f472b6 100%)' },
  { id: 'gradient:sand', label: 'Sand', style: 'linear-gradient(120deg, #e7e5e4 0%, #fcd34d 60%, #fb923c 100%)' },
  { id: 'gradient:ocean', label: 'Ocean', style: 'linear-gradient(120deg, #1d4ed8 0%, #2563eb 45%, #38bdf8 100%)' },
  { id: 'gradient:rose', label: 'Rose', style: 'linear-gradient(120deg, #9f1239 0%, #e11d48 55%, #fda4af 100%)' },
]

export function resolveCoverStyle(cover: string | null): string | null {
  if (!cover) return null
  const preset = COVER_PRESETS.find(c => c.id === cover)
  if (preset) return preset.style
  if (cover.startsWith('/api/dsh-my-notion/asset?id=')) {
    return `center / cover no-repeat url("${cover.replace(/"/g, '%22')}")`
  }
  return null
}

export const BLOCK_BG_COLORS = [
  { id: '', label: 'Default', color: 'transparent' },
  { id: 'gray', label: 'Gray', color: 'rgba(148, 163, 184, 0.16)' },
  { id: 'blue', label: 'Blue', color: 'rgba(59, 130, 246, 0.14)' },
  { id: 'green', label: 'Green', color: 'rgba(16, 185, 129, 0.14)' },
  { id: 'amber', label: 'Amber', color: 'rgba(245, 158, 11, 0.15)' },
  { id: 'red', label: 'Red', color: 'rgba(239, 68, 68, 0.13)' },
  { id: 'purple', label: 'Purple', color: 'rgba(139, 92, 246, 0.14)' },
]

export const CALLOUT_COLORS = [
  { id: 'blue', swatch: '#3b82f6' },
  { id: 'gray', swatch: '#64748b' },
  { id: 'green', swatch: '#10b981' },
  { id: 'amber', swatch: '#f59e0b' },
  { id: 'red', swatch: '#ef4444' },
  { id: 'purple', swatch: '#8b5cf6' },
]

export const TEXT_COLORS = [
  { id: '', label: 'Default', value: '' },
  { id: 'gray', label: 'Gray', value: '#787774' },
  { id: 'brown', label: 'Brown', value: '#9F6B53' },
  { id: 'orange', label: 'Orange', value: '#D9730D' },
  { id: 'yellow', label: 'Yellow', value: '#CB912F' },
  { id: 'green', label: 'Green', value: '#448361' },
  { id: 'blue', label: 'Blue', value: '#337EA9' },
  { id: 'purple', label: 'Purple', value: '#9065B0' },
  { id: 'pink', label: 'Pink', value: '#C14C8A' },
  { id: 'red', label: 'Red', value: '#D44C47' },
]

export const HIGHLIGHT_COLORS = [
  { id: '', label: 'Default', value: '' },
  { id: 'gray', label: 'Gray', value: 'rgba(155, 154, 151, 0.22)' },
  { id: 'brown', label: 'Brown', value: 'rgba(159, 107, 83, 0.22)' },
  { id: 'orange', label: 'Orange', value: 'rgba(217, 115, 13, 0.22)' },
  { id: 'yellow', label: 'Yellow', value: 'rgba(250, 204, 21, 0.30)' },
  { id: 'green', label: 'Green', value: 'rgba(68, 131, 97, 0.22)' },
  { id: 'blue', label: 'Blue', value: 'rgba(51, 126, 169, 0.22)' },
  { id: 'purple', label: 'Purple', value: 'rgba(144, 101, 176, 0.22)' },
  { id: 'pink', label: 'Pink', value: 'rgba(193, 76, 138, 0.22)' },
  { id: 'red', label: 'Red', value: 'rgba(212, 76, 71, 0.22)' },
]

/**
 * Validate and normalize a user-entered link URL, blocking unsafe schemes.
 */
export function normalizeLinkUrl(raw: string): string | null {
  const trimmed = raw.trim()
  if (!trimmed || /\s/.test(trimmed)) return null
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return null
  if (/^(https?:\/\/|mailto:|#|\/)/i.test(trimmed)) return trimmed
  return `https://${trimmed}`
}
