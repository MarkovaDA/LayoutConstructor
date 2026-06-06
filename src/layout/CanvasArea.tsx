import type { CSSProperties } from 'react'

import { getCanvasTooltip } from '../model/blockHelpers'
import { useEditorStore } from '../store/editorStore'
import { Tooltip } from './Tooltip'

const RESIZE_HANDLES = ['tl', 'tm', 'tr', 'ml', 'mr', 'bl', 'bm', 'br'] as const

function blockGridStyle(
  colStart: number,
  colEnd: number,
  rowStart: number,
  rowEnd: number,
): CSSProperties {
  return {
    gridColumn: `${colStart} / ${colEnd}`,
    gridRow: `${rowStart} / ${rowEnd}`,
  }
}

export function CanvasArea() {
  const grid = useEditorStore((state) => state.grid)
  const blocks = useEditorStore((state) => state.blocks)
  const selectedBlockId = useEditorStore((state) => state.selectedBlockId)
  const selectBlock = useEditorStore((state) => state.selectBlock)

  const blocksGridStyle: CSSProperties = {
    gridTemplateColumns: `repeat(${grid.columns}, 1fr)`,
    gridTemplateRows: `repeat(${grid.rows}, 1fr)`,
  }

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
          <div
            className="canvas__grid"
            style={{ gridTemplateColumns: `repeat(${grid.columns}, 1fr)` }}
            aria-hidden="true"
          >
            {Array.from({ length: grid.columns }).map((_, i) => (
              <div key={i} className="canvas__grid-col" />
            ))}
          </div>

          <div className="canvas__blocks" style={blocksGridStyle}>
            {blocks.map((block) => {
              const isSelected = block.id === selectedBlockId

              return (
                <Tooltip
                  key={block.id}
                  as="div"
                  className={[
                    'block',
                    `block--${block.role}`,
                    isSelected ? 'block--selected' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={blockGridStyle(
                    block.colStart,
                    block.colEnd,
                    block.rowStart,
                    block.rowEnd,
                  )}
                  position="top"
                  text={getCanvasTooltip(block, isSelected)}
                  onClick={() => selectBlock(block.id)}
                >
                  {block.name}
                  {isSelected && (
                    <div className="block__handles" aria-hidden="true">
                      {RESIZE_HANDLES.map((handle) => (
                        <span key={handle} className={`handle handle--${handle}`} />
                      ))}
                    </div>
                  )}
                </Tooltip>
              )
            })}
          </div>
        </Tooltip>
      </div>
    </main>
  )
}
