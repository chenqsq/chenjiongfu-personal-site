import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react'
import { useEffect, useState } from 'react'

import { useSiteUi } from '../../context/SiteUiContext'

export function ImageLightbox() {
  const { lightboxOpen, lightboxSlides, lightboxIndex, closeLightbox, setLightboxIndex } = useSiteUi()
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    setZoomed(false)
  }, [lightboxIndex, lightboxOpen])

  useEffect(() => {
    if (!lightboxOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        setLightboxIndex((lightboxIndex + 1) % lightboxSlides.length)
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((lightboxIndex - 1 + lightboxSlides.length) % lightboxSlides.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxOpen, lightboxIndex, lightboxSlides.length, setLightboxIndex])

  const current = lightboxSlides[lightboxIndex]

  return (
    <AnimatePresence>
      {lightboxOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="no-print fixed inset-0 z-50 flex flex-col bg-black/88 backdrop-blur-md"
          onClick={closeLightbox}
        >
          <div
            className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 text-white md:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{current.title}</p>
              {current.domain && (
                <p className="truncate font-mono text-xs text-white/60">{current.domain}</p>
              )}
            </div>

            <div className="flex items-center gap-2">
              {lightboxSlides.length > 1 && (
                <span className="mr-2 font-mono text-xs text-white/70 tabular-nums-strict">
                  {lightboxIndex + 1} / {lightboxSlides.length}
                </span>
              )}
              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white hover:bg-white/20"
                aria-label={zoomed ? '缩小图片' : '放大图片'}
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white hover:bg-white/20"
                aria-label="关闭大图"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center overflow-auto p-4 md:p-8"
            onClick={closeLightbox}
          >
            {lightboxSlides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightboxIndex((lightboxIndex - 1 + lightboxSlides.length) % lightboxSlides.length)
                  }}
                  className="fixed left-4 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
                  aria-label="上一张"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightboxIndex((lightboxIndex + 1) % lightboxSlides.length)
                  }}
                  className="fixed right-4 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
                  aria-label="下一张"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <img
              src={current.src}
              alt={current.title}
              onClick={(e) => {
                e.stopPropagation()
                setZoomed((prev) => !prev)
              }}
              className={`rounded-lg shadow-2xl ${
                zoomed
                  ? 'max-h-none max-w-none cursor-zoom-out'
                  : 'max-h-[78vh] max-w-[92vw] cursor-zoom-in object-contain'
              }`}
            />
          </div>

          {current.caption && (
            <div
              className="border-t border-white/10 px-5 py-3 text-center text-xs text-white/75"
              onClick={(e) => e.stopPropagation()}
            >
              {current.caption}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
