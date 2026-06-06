import { CanvasArea } from './CanvasArea'
import { Header } from './Header'
import { LeftSidebar } from './LeftSidebar'
import { RightSidebar } from './RightSidebar'
import { StatusBar } from './StatusBar'
import './layout.css'

export function AppLayout() {
  return (
    <div className="app">
      <Header />

      <div className="body">
        <LeftSidebar />
        <CanvasArea />
        <RightSidebar />
      </div>

      <StatusBar />
    </div>
    
  )
}