import { PropertiesPanel } from './PropertiesPanel'
import { ResultPanel } from './ResultPanel'

export function RightSidebar() {
  return (
    <aside className="sidebar-right">
      <div className="tabs">
        <button type="button" className="tab tab--active">
          Properties
        </button>
        <button type="button" className="tab">
          Result
        </button>
      </div>

      <PropertiesPanel />
      <ResultPanel />
    </aside>
  )
}
