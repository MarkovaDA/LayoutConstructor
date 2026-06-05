import { Tooltip } from './Tooltip'

const RESIZE_HANDLES = ['tl', 'tm', 'tr', 'ml', 'mr', 'bl', 'bm', 'br'] as const

export function CanvasArea() {
  return (
    <main className="canvas-area">
      <div className="canvas-toolbar">
        <Tooltip
          position="bottom"
          text="Рабочая область — здесь вы рисуете и расставляете блоки макета."
        >
          <span className="canvas-toolbar__label">Canvas</span>
        </Tooltip>
        <span className="canvas-toolbar__sep">|</span>
        <Tooltip
          position="bottom"
          text="Привязка к сетке: блоки автоматически выравниваются по колонкам и строкам."
        >
          <span>Snap to grid</span>
        </Tooltip>
        <span className="canvas-toolbar__sep">|</span>
        <Tooltip position="bottom" text="Масштаб отображения канвы. В MVP — фиксированный 100%.">
          <span>Zoom 100%</span>
        </Tooltip>
      </div>

      <div className="canvas">
        <Tooltip
          as="div"
          className="canvas__frame"
          position="top"
          text="Холст макета с сеткой из 12 колонок. Блоки размещаются внутри и конвертируются в CSS Grid."
        >
          <div className="canvas__grid" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="canvas__grid-col" />
            ))}
          </div>

          <div className="canvas__blocks">
            <Tooltip
              as="div"
              className="block block--header block--selected"
              position="top"
              text="Блок Header — выбран. Перетаскивайте или меняйте размер за маркеры. Соответствует grid-column: 1 / 13."
            >
              Header
              <div className="block__handles" aria-hidden="true">
                {RESIZE_HANDLES.map((handle) => (
                  <span key={handle} className={`handle handle--${handle}`} />
                ))}
              </div>
            </Tooltip>
            <Tooltip
              as="div"
              className="block block--sidebar"
              position="top"
              text="Блок Sidebar — левая колонка. grid-column: 1 / 4, grid-row: 2 / 8."
            >
              Sidebar
            </Tooltip>
            <Tooltip
              as="div"
              className="block block--content"
              position="top"
              text="Блок Content — центральная область. grid-column: 4 / 13, grid-row: 2 / 7."
            >
              Content
            </Tooltip>
            <Tooltip
              as="div"
              className="block block--footer"
              position="top"
              text="Блок Footer — нижняя полоса под контентом. grid-column: 4 / 13, grid-row: 7 / 8."
            >
              Footer
            </Tooltip>
          </div>
        </Tooltip>
      </div>
    </main>
  )
}
