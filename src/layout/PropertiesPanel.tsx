import { selectSelectedBlock, useEditorStore } from '../store/editorStore'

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
      <div className="props__block-name">
        <span className={`props__block-swatch props__block-swatch--${selectedBlock.role}`} />
        {selectedBlock.name}
      </div>

      <div className="field-group">
        <span className="field-group__label">Grid position</span>
        <div className="field-row">
          <div className="field">
            <span className="field__label">Col start</span>
            <div className="field__input">{selectedBlock.colStart}</div>
          </div>
          <div className="field">
            <span className="field__label">Col end</span>
            <div className="field__input">{selectedBlock.colEnd}</div>
          </div>
        </div>
        <div className="field-row field-row--spaced">
          <div className="field">
            <span className="field__label">Row start</span>
            <div className="field__input">{selectedBlock.rowStart}</div>
          </div>
          <div className="field">
            <span className="field__label">Row end</span>
            <div className="field__input">{selectedBlock.rowEnd}</div>
          </div>
        </div>
      </div>

      <div className="field-group">
        <span className="field-group__label">Label</span>
        <div className="field__input field__input--wide">{selectedBlock.name}</div>
      </div>

      <div className="props__actions">
        <button
          type="button"
          className="props__action-btn"
          onClick={() => duplicateBlock(selectedBlock.id)}
        >
          Duplicate
        </button>
        <button
          type="button"
          className="props__action-btn props__action-btn--danger"
          onClick={() => removeBlock(selectedBlock.id)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}
