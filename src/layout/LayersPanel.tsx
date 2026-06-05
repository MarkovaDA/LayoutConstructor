import { LAYERS } from './constants'
import { Tooltip } from './Tooltip'

export function LayersPanel() {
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
        {LAYERS.map((layer) => (
          <Tooltip
            key={layer.id}
            as="div"
            className={['layer-item', layer.selected ? 'layer-item--selected' : '']
              .filter(Boolean)
              .join(' ')}
            position="right"
            text={layer.tooltip}
          >
            <span className={`layer-item__swatch ${layer.swatchClass}`} />
            <span className="layer-item__name">{layer.name}</span>
            <span className="layer-item__grid-hint">{layer.gridHint}</span>
          </Tooltip>
        ))}
      </div>
    </section>
  )
}
