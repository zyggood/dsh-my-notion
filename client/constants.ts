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
  { id: 'gray', label: 'Gray', value: '#64748b' },
  { id: 'red', label: 'Red', value: '#dc2626' },
  { id: 'amber', label: 'Amber', value: '#d97706' },
  { id: 'green', label: 'Green', value: '#059669' },
  { id: 'blue', label: 'Blue', value: '#2563eb' },
  { id: 'purple', label: 'Purple', value: '#7c3aed' },
]

export const HIGHLIGHT_COLORS = [
  { id: '', label: 'None', value: '' },
  { id: 'yellow', label: 'Yellow', value: 'rgba(250, 204, 21, 0.35)' },
  { id: 'green', label: 'Green', value: 'rgba(52, 211, 153, 0.3)' },
  { id: 'blue', label: 'Blue', value: 'rgba(96, 165, 250, 0.3)' },
  { id: 'pink', label: 'Pink', value: 'rgba(244, 114, 182, 0.28)' },
  { id: 'purple', label: 'Purple', value: 'rgba(167, 139, 250, 0.3)' },
]
