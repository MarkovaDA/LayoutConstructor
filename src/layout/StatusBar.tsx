import { Tooltip } from './Tooltip'

export function StatusBar() {
  return (
    <footer className="statusbar">
      <Tooltip position="top" text="Статус привязки: блоки выравниваются по 12-колоночной сетке.">
        <span className="statusbar__item">
          <span className="statusbar__dot" />
          Snap: 12 cols
        </span>
      </Tooltip>
      <Tooltip position="top" text="Расстояние между ячейками сетки (CSS-свойство gap).">
        <span className="statusbar__item">Gap: 16px</span>
      </Tooltip>
      <Tooltip position="top" text="Текущий размер рабочей области в пикселях.">
        <span className="statusbar__item">Canvas: 960 × 720</span>
      </Tooltip>
      <span className="statusbar__spacer" />
      <Tooltip
        position="top"
        text="Краткая информация о выбранном блоке и его позиции в координатах grid."
      >
        <span className="statusbar__item">
          Selected:{' '}
          <span className="statusbar__highlight">Header (col 1–13, row 1–2)</span>
        </span>
      </Tooltip>
    </footer>
  )
}
