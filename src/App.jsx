import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/MainLayout'
// Page Placeholders
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import HotspotMapPage from './pages/HotspotMapPage'
import AnalysisPage from './pages/AnalysisPage'
import SimulationPage from './pages/SimulationPage'
import ResultsPage from './pages/ResultsPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/hotspots" element={<HotspotMapPage />} />
        <Route path="/analysis" element={<AnalysisPage />} />
        <Route path="/simulation" element={<SimulationPage />} />
        <Route path="/results" element={<ResultsPage />} />
      </Route>
    </Routes>
  )
}

export default App
