import { Routes, Route } from 'react-router-dom'
import HostPage from './pages/HostPage'
import PlayerPage from './pages/PlayerPage'
import Snowfall from 'react-snowfall'

function App() {
  return (
    <div className="app-shell">
      <div className="app-shell__glow app-shell__glow--one" />
      <div className="app-shell__glow app-shell__glow--two" />
      <Snowfall
        color="#fffaf0"
        snowflakeCount={90}
        speed={[0.5, 1.5]}
        radius={[0.8, 3.5]}
      />

      <Routes>
        <Route path="/" element={<HostPage />} />
        <Route path="/play" element={<PlayerPage />} />
      </Routes>
    </div>
  )
}

export default App