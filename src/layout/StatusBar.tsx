import { formatSelectionLabel } from '../model/blockHelpers'
import { selectSelectedBlock, useEditorStore } from '../store/editorStore'
import { Tooltip } from './Tooltip'

export function StatusBar() {
  const grid = useEditorStore((state) => state.grid)
  const selectedBlock = useEditorStore(selectSelectedBlock)

  return (
    <footer className="statusbar">
      <Tooltip position="top" text="Статус привязки: блоки выравниваются по 12-колоночной сетке.">
        <span className="statusbar__item">
          <span className="statusbar__dot" />
          Snap: {grid.columns} cols
        </span>
      </Tooltip>
      <Tooltip position="top" text="Расстояние между ячейками сетки (CSS-свойство gap).">
        <span className="statusbar__item">Gap: {grid.gap}px</span>
      </Tooltip>
      <Tooltip position="top" text="Текущий размер рабочей области в пикселях.">
        <span className="statusbar__item">
          Canvas: {grid.width} × {grid.height}
        </span>
      </Tooltip>
      <span className="statusbar__spacer" />
      <Tooltip
        position="top"
        text="Краткая информация о выбранном блоке и его позиции в координатах grid."
      >
        <span className="statusbar__item">
          Selected:{' '}
          <span className="statusbar__highlight">
            {selectedBlock ? formatSelectionLabel(selectedBlock) : 'none'}
          </span>
        </span>
      </Tooltip>
    </footer>
  )
}
