import { formatSelectionLabel } from '../model/blockHelpers'
import { selectSelectedBlock, useEditorStore } from '../store/editorStore'

export function StatusBar() {
  const grid = useEditorStore((state) => state.grid)
  const selectedBlock = useEditorStore(selectSelectedBlock)

  return (
    <footer className="statusbar">
      <span className="statusbar__item">
        <span className="statusbar__dot" />
        Snap: {grid.columns} cols
      </span>
      <span className="statusbar__item">Gap: {grid.gap}px</span>
      <span className="statusbar__item">
        Canvas: {grid.width} × {grid.height}
      </span>
      <span className="statusbar__spacer" />
      <span className="statusbar__item">
        Selected:{' '}
        <span className="statusbar__highlight">
          {selectedBlock ? formatSelectionLabel(selectedBlock) : 'none'}
        </span>
      </span>
    </footer>
  )
}
