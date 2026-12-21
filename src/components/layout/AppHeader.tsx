import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { Menu, Sparkles, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { profile } from '../../content/site'
import { useSiteUi } from '../../context/SiteUiContext'

const navItems = [
  { label: '首页', en: 'INDEX', to: '/' },
  { label: '作品集', en: 'WORK', to: '/projects' },
  { label: '简历', en: 'RESUME', to: '/resume' },
  { label: '关于', en: 'ABOUT', to: '/about' },
  { label: '联系', en: 'CONTACT', to: '/contact' },
]

export function AppHeader() {
  const location = useLocation()
  const { openAi } = useSiteUi()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 })

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/'
    return location.pathname === to || location.pathname.startsWith(`${to}/`)
  }

  return (
    <header
      className={`no-print sticky top-0 z-30 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#090B0E]/82 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <motion.div
        style={{ scaleX }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#D4A46A]/40 via-[#D4A46A] to-[#E7BE8A]"
      />

      <div className="editorial-frame flex h-16 items-center justify-between gap-4 md:h-[74px]">
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="返回首页"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4A46A]/35 bg-[#11151C] font-display text-xs font-bold tracking-wider text-[#D4A46A] transition-colors duration-300 group-hover:border-[#D4A46A]/70 group-hover:bg-[#171D27]">
            甫
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-[15px] font-semibold tracking-[0.14em] text-[#F2F0EB]">
              {profile.name}
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.2em] text-[#96A0B2] sm:block">
              AI-NATIVE FULL-STACK
            </span>
          </div>
        </Link>

        <nav
          aria-label="主导航"
          className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-[#11151C]/70 px-1.5 py-1 md:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.to)
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative rounded-full px-4 py-1.5 text-[13px] tracking-[0.06em] transition-colors duration-200 ${
                  active ? 'text-[#F2F0EB]' : 'text-[#96A0B2] hover:text-[#F2F0EB]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#D4A46A]/30 bg-white/[0.06]"
                  />
                )}
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openAi({ tab: 'chat' })}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D4A46A]/35 bg-[#D4A46A]/[0.08] px-3.5 py-1.5 text-xs font-medium text-[#F2F0EB] transition-all duration-200 hover:border-[#D4A46A]/75 hover:bg-[#D4A46A]/[0.16]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4A46A] transition-transform duration-300 group-hover:rotate-12" />
            <span>问 AI 分身</span>
            <kbd className="hidden rounded border border-white/15 bg-black/30 px-1.5 py-0.5 font-mono text-[10px] text-[#96A0B2] lg:inline-block">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#11151C] text-[#F2F0EB] transition-colors hover:border-[#D4A46A]/50 md:hidden"
            aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="border-t border-white/[0.08] bg-[#0B0E14]/98 px-5 pb-6 pt-4 backdrop-blur-2xl md:hidden"
          >
            <nav className="grid gap-1">
              {navItems.map((item) => {
                const active = isActive(item.to)
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-3 text-sm transition-colors ${
                      active
                        ? 'border border-[#D4A46A]/30 bg-[#D4A46A]/[0.08] text-[#F2F0EB]'
                        : 'text-[#96A0B2] hover:bg-white/[0.04] hover:text-[#F2F0EB]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#687385]">
                      {item.en}
                    </span>
                  </Link>
                )
              })}
            </nav>

            <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs text-[#96A0B2]">
              <span>期望城市：{profile.location}</span>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  openAi({ tab: 'jd' })
                }}
                className="font-mono text-[#D4A46A]"
              >
                JD 岗位匹配 →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
