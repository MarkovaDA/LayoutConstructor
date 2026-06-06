export type BlockRole = 'header' | 'sidebar' | 'content' | 'footer' | 'custom'

export type Block = {
  id: string
  name: string
  role: BlockRole
  colStart: number
  colEnd: number
  rowStart: number
  rowEnd: number
}

export type GridConfig = {
  columns: number
  rows: number
  gap: number
  width: number
  height: number
}

export type Tool = 'block' | 'select' | 'resize'

export type EditorState = {
  blocks: Block[]
  selectedBlockId: string | null
  activeTool: Tool
  grid: GridConfig
}
