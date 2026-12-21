import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'

import { useSiteUi } from '../../context/SiteUiContext'

export function ToastHost() {
  const { toasts } = useSiteUi()

  return (
    <div
      aria-live="polite"
      className="no-print pointer-events-none fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2 rounded-full border border-[#D4A46A]/40 bg-[#11151C]/95 px-4 py-2 text-xs text-[#F2F0EB] shadow-[0_16px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-[#D4A46A]" />
            <span>{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
