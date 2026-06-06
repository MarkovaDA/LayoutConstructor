import type { EditorState, GridConfig } from './types'

export const DEFAULT_GRID: GridConfig = {
  columns: 12,
  rows: 8,
  gap: 16,
  width: 960,
  height: 720,
}

export const INITIAL_BLOCKS: EditorState['blocks'] = [
  {
    id: 'header',
    name: 'Header',
    role: 'header',
    colStart: 1,
    colEnd: 13,
    rowStart: 1,
    rowEnd: 2,
  },
  {
    id: 'sidebar',
    name: 'Sidebar',
    role: 'sidebar',
    colStart: 1,
    colEnd: 4,
    rowStart: 2,
    rowEnd: 8,
  },
  {
    id: 'content',
    name: 'Content',
    role: 'content',
    colStart: 4,
    colEnd: 13,
    rowStart: 2,
    rowEnd: 7,
  },
  {
    id: 'footer',
    name: 'Footer',
    role: 'footer',
    colStart: 4,
    colEnd: 13,
    rowStart: 7,
    rowEnd: 8,
  },
]

export const INITIAL_EDITOR_STATE: EditorState = {
  blocks: INITIAL_BLOCKS,
  selectedBlockId: 'header',
  activeTool: 'select',
  grid: DEFAULT_GRID,
}
