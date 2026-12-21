import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import { honorCertificate } from '../content/site'
import { assetUrl } from '../lib/assets'

export type LightboxSlide = {
  src: string
  title: string
  caption?: string
  domain?: string
}

export type AiDrawerTab = 'chat' | 'jd' | 'config'

export type OpenAiOptions = {
  tab?: AiDrawerTab
  prompt?: string
}

type ToastItem = {
  id: number
  message: string
}

type SiteUiContextValue = {
  aiOpen: boolean
  aiTab: AiDrawerTab
  pendingPrompt: string | null
  openAi: (options?: OpenAiOptions) => void
  closeAi: () => void
  setAiTab: (tab: AiDrawerTab) => void
  consumePendingPrompt: () => void
  lightboxSlides: LightboxSlide[]
  lightboxIndex: number
  lightboxOpen: boolean
  openLightbox: (slides: LightboxSlide[], startIndex?: number) => void
  openHonorLightbox: () => void
  closeLightbox: () => void
  setLightboxIndex: (index: number) => void
  toasts: ToastItem[]
  showToast: (message: string) => void
  copyText: (value: string, label: string) => Promise<void>
}

const SiteUiContext = createContext<SiteUiContextValue | null>(null)

export function SiteUiProvider({ children }: { children: ReactNode }) {
  const [aiOpen, setAiOpen] = useState(false)
  const [aiTab, setAiTab] = useState<AiDrawerTab>('chat')
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null)

  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([])
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const [toasts, setToasts] = useState<ToastItem[]>([])

  const showToast = useCallback((message: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000)
    setToasts((prev) => [...prev.slice(-2), { id, message }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id))
    }, 2600)
  }, [])

  const copyText = useCallback(
    async (value: string, label: string) => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value)
        } else {
          const area = document.createElement('textarea')
          area.value = value
          area.style.position = 'fixed'
          area.style.opacity = '0'
          document.body.appendChild(area)
          area.select()
          document.execCommand('copy')
          document.body.removeChild(area)
        }
        showToast(`已复制${label}：${value}`)
      } catch {
        showToast(`请手动复制${label}：${value}`)
      }
    },
    [showToast],
  )

  const openAi = useCallback((options?: OpenAiOptions) => {
    setAiTab(options?.tab ?? 'chat')
    if (options?.prompt) {
      setPendingPrompt(options.prompt)
    }
    setAiOpen(true)
  }, [])

  const closeAi = useCallback(() => setAiOpen(false), [])
  const consumePendingPrompt = useCallback(() => setPendingPrompt(null), [])

  const openLightbox = useCallback((slides: LightboxSlide[], startIndex = 0) => {
    setLightboxSlides(slides)
    setLightboxIndex(Math.max(0, Math.min(startIndex, slides.length - 1)))
    setLightboxOpen(true)
  }, [])

  const openHonorLightbox = useCallback(() => {
    openLightbox([
      {
        src: assetUrl(honorCertificate.imageSrc),
        title: `${honorCertificate.issuer} · ${honorCertificate.title}`,
        caption: `${honorCertificate.date} 颁发 — “${honorCertificate.quote}”`,
      },
    ])
  }, [openLightbox])

  const closeLightbox = useCallback(() => setLightboxOpen(false), [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setAiOpen((prev) => !prev)
      } else if (event.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false)
        } else if (aiOpen) {
          setAiOpen(false)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [aiOpen, lightboxOpen])

  const value = useMemo<SiteUiContextValue>(
    () => ({
      aiOpen,
      aiTab,
      pendingPrompt,
      openAi,
      closeAi,
      setAiTab,
      consumePendingPrompt,
      lightboxSlides,
      lightboxIndex,
      lightboxOpen,
      openLightbox,
      openHonorLightbox,
      closeLightbox,
      setLightboxIndex,
      toasts,
      showToast,
      copyText,
    }),
    [
      aiOpen,
      aiTab,
      pendingPrompt,
      openAi,
      closeAi,
      consumePendingPrompt,
      lightboxSlides,
      lightboxIndex,
      lightboxOpen,
      openLightbox,
      openHonorLightbox,
      closeLightbox,
      toasts,
      showToast,
      copyText,
    ],
  )

  return <SiteUiContext.Provider value={value}>{children}</SiteUiContext.Provider>
}

export function useSiteUi(): SiteUiContextValue {
  const ctx = useContext(SiteUiContext)
  if (!ctx) {
    throw new Error('useSiteUi must be used within SiteUiProvider')
  }
  return ctx
}
