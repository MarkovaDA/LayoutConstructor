import { PropertiesPanel } from './PropertiesPanel'
import { ResultPanel } from './ResultPanel'
import { Tooltip } from './Tooltip'

export function RightSidebar() {
  return (
    <aside className="sidebar-right">
      <div className="tabs">
        <Tooltip
          position="left"
          text="Вкладка Properties — редактирование позиции, размера и названия выбранного блока."
        >
          <button type="button" className="tab tab--active">
            Properties
          </button>
        </Tooltip>
        <Tooltip
          position="left"
          text="Вкладка Result — превью готовой вёрстки и сгенерированный код."
        >
          <button type="button" className="tab">
            Result
          </button>
        </Tooltip>
      </div>

      <PropertiesPanel />
      <ResultPanel />
    </aside>
  )
}
