import { create } from 'zustand'

import { generateCss, generateHtml } from '../gridEngine/generateCss'
import { INITIAL_EDITOR_STATE } from '../model/initialState'
import type { Block, EditorState, Tool } from '../model/types'

type EditorActions = {
  selectBlock: (id: string | null) => void
  setTool: (tool: Tool) => void
  updateBlock: (id: string, patch: Partial<Omit<Block, 'id'>>) => void
  removeBlock: (id: string) => void
  duplicateBlock: (id: string) => void
}

export type EditorStore = EditorState & EditorActions

export const useEditorStore = create<EditorStore>((set, get) => ({
  ...INITIAL_EDITOR_STATE,

  selectBlock: (id) => set({ selectedBlockId: id }),

  setTool: (tool) => set({ activeTool: tool }),

  updateBlock: (id, patch) =>
    set((state) => ({
      blocks: state.blocks.map((block) =>
        block.id === id ? { ...block, ...patch } : block,
      ),
    })),

  removeBlock: (id) =>
    set((state) => ({
      blocks: state.blocks.filter((block) => block.id !== id),
      selectedBlockId:
        state.selectedBlockId === id ? null : state.selectedBlockId,
    })),

  duplicateBlock: (id) => {
    const source = get().blocks.find((block) => block.id === id)
    if (!source) return

    const copy: Block = {
      ...source,
      id: `${source.id}-copy-${Date.now()}`,
      name: `${source.name} copy`,
      colStart: Math.min(source.colStart + 1, get().grid.columns),
      colEnd: Math.min(source.colEnd + 1, get().grid.columns + 1),
    }

    set((state) => ({
      blocks: [...state.blocks, copy],
      selectedBlockId: copy.id,
    }))
  },
}))

export function selectSelectedBlock(state: EditorStore): Block | undefined {
  return state.blocks.find((block) => block.id === state.selectedBlockId)
}

export function selectGeneratedCss(state: EditorStore): string {
  return generateCss(state.blocks, state.grid)
}

export function selectGeneratedHtml(state: EditorStore): string {
  return generateHtml(state.blocks)
}
