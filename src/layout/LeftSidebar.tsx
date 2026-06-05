import { LayersPanel } from './LayersPanel'
import { ToolsPanel } from './ToolsPanel'

export function LeftSidebar() {
  return (
    <aside className="sidebar-left">
      <ToolsPanel />
      <LayersPanel />
    </aside>
  )
}
