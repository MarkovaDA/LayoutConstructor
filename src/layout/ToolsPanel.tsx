import type { Tool } from '../model/types'
import { useEditorStore } from '../store/editorStore'
import { Tooltip } from './Tooltip'

const TOOLS: { id: Tool; icon: string; label: string; tooltip: string }[] = [
  {
    id: 'block',
    icon: '🔲',
    label: 'Block',
    tooltip:
      'Инструмент Block: клик по канве создаёт новый прямоугольный блок размером 1×1 ячейка.',
  },
  {
    id: 'select',
    icon: '✋',
    label: 'Select',
    tooltip:
      'Инструмент Select: выбор блока кликом и перемещение по сетке с привязкой (snap).',
  },
  {
    id: 'resize',
    icon: '↔',
    label: 'Resize',
    tooltip: 'Инструмент Resize: изменение размера блока за угловые и боковые маркеры.',
  },
]

export function ToolsPanel() {
  const activeTool = useEditorStore((state) => state.activeTool)
  const setTool = useEditorStore((state) => state.setTool)

  return (
    <section className="panel-section">
      <Tooltip
        as="h2"
        className="panel-section__title"
        position="right"
        text="Панель инструментов — выберите режим работы с блоками на канве."
      >
        Tools
      </Tooltip>
      <div className="tools">
        {TOOLS.map((tool) => (
          <Tooltip key={tool.id} position="right" text={tool.tooltip}>
            <button
              type="button"
              className={['tool-btn', activeTool === tool.id ? 'tool-btn--active' : '']
                .filter(Boolean)
                .join(' ')}
              onClick={() => setTool(tool.id)}
            >
              <span className="tool-btn__icon">{tool.icon}</span>
              {tool.label}
            </button>
          </Tooltip>
        ))}
      </div>
    </section>
  )
}
