import { Tooltip } from './Tooltip'

export function ToolsPanel() {
  return (
    <section className="panel-section">
      <Tooltip
        as="h2"
        className="panel-section__title"
        position="right"
        text="Панель инструментов — выберите режим работы с блоками на канве."
      >
        Tools
      </Tooltip>
      <div className="tools">
        <Tooltip
          position="right"
          text="Инструмент Block: клик по канве создаёт новый прямоугольный блок размером 1×1 ячейка."
        >
          <button type="button" className="tool-btn">
            <span className="tool-btn__icon">🔲</span>
            Block
          </button>
        </Tooltip>
        <Tooltip
          position="right"
          text="Инструмент Select: выбор блока кликом и перемещение по сетке с привязкой (snap)."
        >
          <button type="button" className="tool-btn tool-btn--active">
            <span className="tool-btn__icon">✋</span>
            Select
          </button>
        </Tooltip>
        <Tooltip
          position="right"
          text="Инструмент Resize: изменение размера блока за угловые и боковые маркеры."
        >
          <button type="button" className="tool-btn">
            <span className="tool-btn__icon">↔</span>
            Resize
          </button>
        </Tooltip>
      </div>
    </section>
  )
}
