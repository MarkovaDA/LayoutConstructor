import { useEditorStore } from '../store/editorStore'
import { Tooltip } from './Tooltip'

export function Header() {
  const grid = useEditorStore((state) => state.grid)

  return (
    <header className="header">
      <Tooltip
        as="div"
        className="header__logo"
        position="bottom"
        text="LayoutConstructor — визуальный конструктор вёрстки. Рисуете блоки на канве, получаете CSS Grid."
      >
        <div className="header__logo-icon" aria-hidden="true" />
        <span className="header__logo-text">LayoutConstructor</span>
      </Tooltip>

      <div className="header__divider" />

      <div className="header__actions">
        <Tooltip
          position="bottom"
          text="Отменить последнее действие: перемещение, изменение размера или удаление блока."
        >
          <button type="button" className="header__btn header__btn--disabled">
            ↩
          </button>
        </Tooltip>
        <Tooltip position="bottom" text="Повторить отменённое действие.">
          <button type="button" className="header__btn header__btn--disabled">
            ↪
          </button>
        </Tooltip>
      </div>

      <div className="header__divider" />

      <Tooltip
        position="bottom"
        text="Параметры сетки: 12 колонок, отступ между ячейками 16px, размер рабочей области 960×720 px."
      >
        <div className="header__grid-info">
          <span>{grid.columns} columns</span>
          <span>·</span>
          <span>gap {grid.gap}px</span>
          <span>·</span>
          <span>
            {grid.width} × {grid.height}
          </span>
        </div>
      </Tooltip>

      <div className="header__spacer" />

      <Tooltip
        position="bottom"
        text="Экспорт результата: скопировать CSS, HTML или скачать готовый файл."
      >
        <button type="button" className="header__export">
          Export
          <span className="header__export-caret">▾</span>
        </button>
      </Tooltip>
    </header>
  )
}
