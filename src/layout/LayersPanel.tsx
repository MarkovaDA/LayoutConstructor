import { formatGridHint } from '../model/blockHelpers'
import { useEditorStore } from '../store/editorStore'

export function LayersPanel() {
  const blocks = useEditorStore((state) => state.blocks)
  const selectedBlockId = useEditorStore((state) => state.selectedBlockId)
  const selectBlock = useEditorStore((state) => state.selectBlock)

  return (
    <section className="panel-section layers">
      <h2 className="panel-section__title">Layers</h2>
      <div className="layers__list">
        {[...blocks].reverse().map((block) => {
          const isSelected = block.id === selectedBlockId

          return (
            <div
              key={block.id}
              className={['layer-item', isSelected ? 'layer-item--selected' : '']
                .filter(Boolean)
                .join(' ')}
              onClick={() => selectBlock(block.id)}
            >
              <span className={`layer-item__swatch layer-item__swatch--${block.role}`} />
              <span className="layer-item__name">{block.name}</span>
              <span className="layer-item__grid-hint">{formatGridHint(block)}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
