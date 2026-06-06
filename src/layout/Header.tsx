import { useEditorStore } from '../store/editorStore'

export function Header() {
  const grid = useEditorStore((state) => state.grid)

  return (
    <header className="header">
      <div className="header__logo">
        <div className="header__logo-icon" aria-hidden="true" />
        <span className="header__logo-text">LayoutConstructor</span>
      </div>

      <div className="header__divider" />

      <div className="header__actions">
        <button type="button" className="header__btn header__btn--disabled">
          ↩
        </button>
        <button type="button" className="header__btn header__btn--disabled">
          ↪
        </button>
      </div>

      <div className="header__divider" />

      <div className="header__grid-info">
        <span>{grid.columns} columns</span>
        <span>·</span>
        <span>gap {grid.gap}px</span>
        <span>·</span>
        <span>
          {grid.width} × {grid.height}
        </span>
      </div>

      <div className="header__spacer" />

      <button type="button" className="header__export">
        Export
        <span className="header__export-caret">▾</span>
      </button>
    </header>
  )
}
