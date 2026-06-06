import type { CSSProperties } from 'react'

import { useEditorStore } from '../store/editorStore'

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
        <span className="canvas-toolbar__label">Canvas</span>
        <span className="canvas-toolbar__sep">|</span>
        <span>Snap to grid</span>
        <span className="canvas-toolbar__sep">|</span>
        <span>Zoom 100%</span>
      </div>

      <div className="canvas">
        <div className="canvas__frame">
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
                <div
                  key={block.id}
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
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </main>
  )
}
