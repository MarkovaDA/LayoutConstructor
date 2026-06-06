import { blockToClassName } from '../model/blockHelpers'
import type { Block, GridConfig } from '../model/types'

const ROLE_BACKGROUND: Record<Block['role'], string> = {
  header: '#dbeafe',
  sidebar: '#dcfce7',
  content: '#fef3c7',
  footer: '#ede9fe',
  custom: '#e2e8f0',
}

export function generateCss(blocks: Block[], grid: GridConfig): string {
  const lines = [
    '.layout {',
    '  display: grid;',
    `  grid-template-columns: repeat(${grid.columns}, 1fr);`,
    `  gap: ${grid.gap}px;`,
    `  max-width: ${grid.width}px;`,
    '}',
    '',
  ]

  for (const block of blocks) {
    lines.push(`.${blockToClassName(block.name)} {`)
    lines.push(`  grid-column: ${block.colStart} / ${block.colEnd};`)
    lines.push(`  grid-row: ${block.rowStart} / ${block.rowEnd};`)
    lines.push(`  background: ${ROLE_BACKGROUND[block.role]};`)
    lines.push('}')
    lines.push('')
  }

  return lines.join('\n').trimEnd()
}

export function generateHtml(blocks: Block[]): string {
  const items = blocks
    .map(
      (block) =>
        `  <div class="${blockToClassName(block.name)}">${block.name}</div>`,
    )
    .join('\n')

  return `<div class="layout">\n${items}\n</div>`
}
