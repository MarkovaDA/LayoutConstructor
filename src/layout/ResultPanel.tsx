import { selectGeneratedCss, useEditorStore } from '../store/editorStore'
import { Tooltip } from './Tooltip'

export function ResultPanel() {
  const generatedCss = useEditorStore(selectGeneratedCss)

  return (
    <div className="result">
      <div className="result__subtabs">
        <Tooltip
          position="left"
          text="Живое превью — как макет выглядит в браузере с реальным CSS Grid."
        >
          <button type="button" className="result__subtab">
            Preview
          </button>
        </Tooltip>
        <Tooltip
          position="left"
          text="Сгенерированные CSS-стили: grid-template, позиции блоков, отступы."
        >
          <button type="button" className="result__subtab result__subtab--active">
            CSS
          </button>
        </Tooltip>
        <Tooltip
          position="left"
          text="HTML-разметка с классами блоков, готовая к вставке в проект."
        >
          <button type="button" className="result__subtab">
            HTML
          </button>
        </Tooltip>
      </div>

      <div className="result__content">
        <div className="result__copy-bar">
          <Tooltip
            position="left"
            text="Автоматически сгенерированный код на основе блоков на канве."
          >
            <span>Generated CSS</span>
          </Tooltip>
          <Tooltip position="left" text="Скопировать код в буфер обмена одним кликом.">
            <button type="button" className="result__copy-btn">
              Copy
            </button>
          </Tooltip>
        </div>
        <Tooltip
          as="pre"
          className="code-block"
          position="left"
          text="Только для чтения. Обновляется автоматически при каждом изменении блоков."
        >
          <code>{generatedCss}</code>
        </Tooltip>
      </div>
    </div>
  )
}
