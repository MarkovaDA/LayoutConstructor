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
