import { motion } from 'motion/react'
import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'

import { AiConciergeDrawer } from './components/ai/AiConciergeDrawer'
import { AppFooter } from './components/layout/AppFooter'
import { AppHeader } from './components/layout/AppHeader'
import { ImageLightbox } from './components/ui/ImageLightbox'
import { ToastHost } from './components/ui/ToastHost'
import { SiteUiProvider } from './context/SiteUiContext'
import { useReducedMotion } from './hooks/useReducedMotion'

const HomePage = lazy(() => import('./pages/HomePage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'))
const ResumePage = lazy(() => import('./pages/ResumePage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))

const ROUTE_TITLES: Record<string, string> = {
  '/': '首页 · 陈炯甫 · AI-Native 全栈工程师',
  '/projects': '作品集与复盘 · 陈炯甫',
  '/resume': '结构化简历 · 陈炯甫',
  '/about': '关于我 · 陈炯甫',
  '/contact': '联系与约面 · 陈炯甫',
}

function PageLoader() {
  return (
    <div className="editorial-frame flex min-h-[60vh] items-center justify-center">
      <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-[#96A0B2]">
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#D4A46A]" />
        <span>LOADING VIEW</span>
      </div>
    </div>
  )
}

function AppShell() {
  const location = useLocation()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    const exactTitle = ROUTE_TITLES[location.pathname]
    if (exactTitle) {
      document.title = exactTitle
    }
  }, [location.pathname])

  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="film-grain" aria-hidden="true" />
      <AppHeader />

      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <motion.div
            key={location.pathname}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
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
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <SiteUiProvider>
        <AppShell />
      </SiteUiProvider>
    </BrowserRouter>
  )
}
