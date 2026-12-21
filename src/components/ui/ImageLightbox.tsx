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
          transition={{ duration: 0.22 }}
          className="no-print fixed inset-0 z-50 flex flex-col bg-[#05070A]/94 backdrop-blur-2xl"
          onClick={closeLightbox}
        >
          <div
            className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-3.5 md:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="truncate font-serif text-sm font-medium text-[#F2F0EB] md:text-base">
                {current.title}
              </p>
              {current.domain && (
                <p className="truncate font-mono text-[11px] text-[#D4A46A]">{current.domain}</p>
              )}
            </div>

            <div className="flex items-center gap-2">
              {lightboxSlides.length > 1 && (
                <span className="mr-2 font-mono text-xs text-[#96A0B2] tabular-nums-strict">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(lightboxSlides.length).padStart(2, '0')}
                </span>
              )}
              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#F2F0EB] transition-colors hover:border-[#D4A46A]/60"
                aria-label={zoomed ? '缩小图片' : '1:1 放大图片'}
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#F2F0EB] transition-colors hover:border-[#D4A46A]/60"
                aria-label="关闭灯箱"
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
                  className="fixed left-4 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#090B0E]/85 text-[#F2F0EB] transition-colors hover:border-[#D4A46A]"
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
                  className="fixed right-4 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#090B0E]/85 text-[#F2F0EB] transition-colors hover:border-[#D4A46A]"
                  aria-label="下一张"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.img
              key={current.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              src={current.src}
              alt={current.title}
              onClick={(e) => {
                e.stopPropagation()
                setZoomed((prev) => !prev)
              }}
              className={`rounded-lg shadow-[0_40px_100px_rgba(0,0,0,0.85)] transition-all duration-300 ${
                zoomed
                  ? 'max-h-none max-w-none cursor-zoom-out'
                  : 'max-h-[78vh] max-w-[92vw] cursor-zoom-in object-contain'
              }`}
            />
          </div>

          {current.caption && (
            <div
              className="border-t border-white/[0.08] px-5 py-3 text-center text-xs leading-6 text-[#96A0B2] md:px-8"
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
