import { formatGridHint, getLayerTooltip } from '../model/blockHelpers'
import { useEditorStore } from '../store/editorStore'
import { Tooltip } from './Tooltip'

export function LayersPanel() {
  const blocks = useEditorStore((state) => state.blocks)
  const selectedBlockId = useEditorStore((state) => state.selectedBlockId)
  const selectBlock = useEditorStore((state) => state.selectBlock)

  return (
    <section className="panel-section layers">
      <Tooltip
        as="h2"
        className="panel-section__title"
        position="right"
        text="Список слоёв — все блоки макета. Клик выделяет блок на канве, справа открываются его свойства."
      >
        Layers
      </Tooltip>
      <div className="layers__list">
        {[...blocks].reverse().map((block) => {
          const isSelected = block.id === selectedBlockId

          return (
            <Tooltip
              key={block.id}
              as="div"
              className={['layer-item', isSelected ? 'layer-item--selected' : '']
                .filter(Boolean)
                .join(' ')}
              position="right"
              text={getLayerTooltip(block, isSelected)}
              onClick={() => selectBlock(block.id)}
            >
              <span className={`layer-item__swatch layer-item__swatch--${block.role}`} />
              <span className="layer-item__name">{block.name}</span>
              <span className="layer-item__grid-hint">{formatGridHint(block)}</span>
            </Tooltip>
          )
        })}
      </div>
    </section>
  )
}
