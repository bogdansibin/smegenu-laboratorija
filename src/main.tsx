import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import GamePage from './GamePage'
import RobotPage from './RobotPage'
import TeacherPage from './TeacherPage'
import CertificatePage from './CertificatePage'
import ReadingPage from './ReadingPage'
import GlossaryPage from './GlossaryPage'

const ArticlePage = lazy(() => import('./ArticlePage'))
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
        <Route path="/skaitykla" element={<ReadingPage />} />
        <Route
          path="/skaitykla/:id"
          element={
            <Suspense fallback={<p className="loading page">Kraunamas straipsnis…</p>}>
              <ArticlePage />
            </Suspense>
          }
        />
        <Route path="/zodynas" element={<GlossaryPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </HashRouter>
  </StrictMode>,
)
