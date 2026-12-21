import { motion } from 'motion/react'
import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'

import { AiConciergeDrawer } from './components/ai/AiConciergeDrawer'
import { AppFooter } from './components/layout/AppFooter'
import { AppHeader } from './components/layout/AppHeader'
import { ImageLightbox } from './components/ui/ImageLightbox'
import { ToastHost } from './components/ui/ToastHost'
import { SiteUiProvider } from './context/SiteUiContext'
import { ThemeProvider } from './context/ThemeContext'
import { useReducedMotion } from './hooks/useReducedMotion'

const HomePage = lazy(() => import('./pages/HomePage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'))
const ResumePage = lazy(() => import('./pages/ResumePage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))

const ROUTE_TITLES: Record<string, string> = {
  '/': '陈炯甫 · 全栈与 AI 应用开发工程师',
  '/projects': '作品集 · 陈炯甫',
  '/resume': '简历 · 陈炯甫',
  '/about': '关于我 · 陈炯甫',
  '/contact': '联系我 · 陈炯甫',
}

function PageLoader() {
  return (
    <div className="page-container flex min-h-[50vh] items-center justify-center text-xs text-[var(--text-muted)]">
      加载中…
    </div>
  )
}

function AppShell() {
  const location = useLocation()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    const title = ROUTE_TITLES[location.pathname]
    if (title) document.title = title
  }, [location.pathname])

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      <AppHeader />

      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <motion.div
            key={location.pathname}
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </Suspense>
      </main>

      <AppFooter />
      <AiConciergeDrawer />
      <ImageLightbox />
      <ToastHost />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <SiteUiProvider>
          <AppShell />
        </SiteUiProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}
