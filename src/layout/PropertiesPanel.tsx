import { selectSelectedBlock, useEditorStore } from '../store/editorStore'
import { Tooltip } from './Tooltip'

export function PropertiesPanel() {
  const selectedBlock = useEditorStore(selectSelectedBlock)
  const removeBlock = useEditorStore((state) => state.removeBlock)
  const duplicateBlock = useEditorStore((state) => state.duplicateBlock)

  if (!selectedBlock) {
    return (
      <div className="props">
        <p className="props__empty">Выберите блок на канве или в списке слоёв.</p>
      </div>
    )
  }

  return (
    <div className="props">
      <Tooltip
        as="div"
        className="props__block-name"
        position="left"
        text="Имя выбранного блока. Используется как CSS-класс и подпись в HTML-разметке."
      >
        <span className={`props__block-swatch props__block-swatch--${selectedBlock.role}`} />
        {selectedBlock.name}
      </Tooltip>

      <div className="field-group">
        <Tooltip
          as="span"
          className="field-group__label"
          position="left"
          text="Позиция блока в сетке — начало и конец по колонкам и строкам (как grid-column / grid-row)."
        >
          Grid position
        </Tooltip>
        <div className="field-row">
          <Tooltip
            as="div"
            className="field"
            position="left"
            text="Col start — первая колонка, которую занимает блок (нумерация с 1)."
          >
            <span className="field__label">Col start</span>
            <div className="field__input">{selectedBlock.colStart}</div>
          </Tooltip>
          <Tooltip
            as="div"
            className="field"
            position="left"
            text="Col end — колонка после последней занятой (для 12-колоночной сетки максимум 13)."
          >
            <span className="field__label">Col end</span>
            <div className="field__input">{selectedBlock.colEnd}</div>
          </Tooltip>
        </div>
        <div className="field-row field-row--spaced">
          <Tooltip
            as="div"
            className="field"
            position="left"
            text="Row start — первая строка, с которой начинается блок."
          >
            <span className="field__label">Row start</span>
            <div className="field__input">{selectedBlock.rowStart}</div>
          </Tooltip>
          <Tooltip
            as="div"
            className="field"
            position="left"
            text="Row end — строка после последней занятой."
          >
            <span className="field__label">Row end</span>
            <div className="field__input">{selectedBlock.rowEnd}</div>
          </Tooltip>
        </div>
      </div>

      <div className="field-group">
        <Tooltip
          as="span"
          className="field-group__label"
          position="left"
          text="Текстовая метка блока — отображается на канве и попадает в экспортируемый HTML."
        >
          Label
        </Tooltip>
        <Tooltip
          position="left"
          text="Редактируемое имя блока. Двойной клик в списке слоёв тоже откроет переименование."
        >
          <div className="field__input field__input--wide">{selectedBlock.name}</div>
        </Tooltip>
      </div>

      <div className="props__actions">
        <Tooltip position="left" text="Создать копию выбранного блока со смещением на одну ячейку.">
          <button
            type="button"
            className="props__action-btn"
            onClick={() => duplicateBlock(selectedBlock.id)}
          >
            Duplicate
          </button>
        </Tooltip>
        <Tooltip position="left" text="Удалить выбранный блок с канвы и из списка слоёв.">
          <button
            type="button"
            className="props__action-btn props__action-btn--danger"
            onClick={() => removeBlock(selectedBlock.id)}
          >
            Delete
          </button>
        </Tooltip>
      </div>
    </div>
  )
}
