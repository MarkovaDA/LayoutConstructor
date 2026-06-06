import { selectGeneratedCss, useEditorStore } from '../store/editorStore'

export function ResultPanel() {
  const generatedCss = useEditorStore(selectGeneratedCss)

  return (
    <div className="result">
      <div className="result__subtabs">
        <button type="button" className="result__subtab">
          Preview
        </button>
        <button type="button" className="result__subtab result__subtab--active">
          CSS
        </button>
        <button type="button" className="result__subtab">
          HTML
        </button>
      </div>

      <div className="result__content">
        <div className="result__copy-bar">
          <span>Generated CSS</span>
          <button type="button" className="result__copy-btn">
            Copy
          </button>
        </div>
        <pre className="code-block">
          <code>{generatedCss}</code>
        </pre>
      </div>
    </div>
  )
}
