import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import Home from './Home'
import GamePage from './GamePage'
import RobotPage from './RobotPage'
import TeacherPage from './TeacherPage'
import CertificatePage from './CertificatePage'
import ReadingPage from './ReadingPage'
import GlossaryPage from './GlossaryPage'
import TestsPage from './TestsPage'
import Effects from './components/Effects'

const ArticlePage = lazy(() => import('./ArticlePage'))
const TestRunPage = lazy(() => import('./TestRunPage'))
import './styles.css'

/** Each page enters with one short rise-and-fade; the key restarts it on every route. */
function Pages() {
  const location = useLocation()
  return (
    <div className="route" key={location.pathname}>
      <Routes location={location}>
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
        <Route path="/testai" element={<TestsPage />} />
        <Route
          path="/testai/:id"
          element={
            <Suspense fallback={<p className="loading page">Kraunamas testas…</p>}>
              <TestRunPage />
            </Suspense>
          }
        />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Pages />
      <Effects />
    </HashRouter>
  </StrictMode>,
)
