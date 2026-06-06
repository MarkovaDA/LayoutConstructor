import type { Block } from './types'

export function formatGridHint(block: Block): string {
  const col = `${block.colStart}–${block.colEnd}`
  const rowSpan = block.rowEnd - block.rowStart
  const row = rowSpan <= 1 ? `${block.rowStart}` : `${block.rowStart}–${block.rowEnd}`
  return `${col} / ${row}`
}

export function formatSelectionLabel(block: Block): string {
  return `${block.name} (col ${block.colStart}–${block.colEnd}, row ${block.rowStart}–${block.rowEnd})`
}

export function blockToClassName(name: string): string {
  return name.toLowerCase().replace(/\s+/g, '-')
}

export function getLayerTooltip(block: Block, isSelected: boolean): string {
  const grid = `grid-column: ${block.colStart} / ${block.colEnd}, grid-row: ${block.rowStart} / ${block.rowEnd}`
  const selectedNote = isSelected ? ' Сейчас выбран.' : ''
  
  return `Блок ${block.name} — ${grid}.${selectedNote}`
}

export function getCanvasTooltip(block: Block, isSelected: boolean): string {
  const base = `Блок ${block.name}. grid-column: ${block.colStart} / ${block.colEnd}, grid-row: ${block.rowStart} / ${block.rowEnd}.`
  
  return isSelected
    ? `${base} Выбран — перетаскивайте или меняйте размер за маркеры.`
    : base
}
