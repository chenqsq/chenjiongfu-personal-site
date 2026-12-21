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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18 }}
            className="flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] shadow-lg"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--live)]" />
            <span>{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
