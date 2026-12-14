import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import GamePage from './GamePage'
import RobotPage from './RobotPage'
import TeacherPage from './TeacherPage'
import CertificatePage from './CertificatePage'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/zaidimas/:id" element={<GamePage />} />
        <Route path="/robotas" element={<RobotPage />} />
        <Route path="/mokytojams" element={<TeacherPage />} />
        <Route path="/pazymejimas" element={<CertificatePage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </HashRouter>
  </StrictMode>,
)
