import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Cpu, Layers, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

import { projects } from '../../content/site'
import { useSiteUi } from '../../context/SiteUiContext'
import { assetUrl } from '../../lib/assets'
import { DeviceFrame } from '../ui/DeviceFrame'

export function ShowcaseReel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const { openAi, openLightbox } = useSiteUi()
  const active = projects[activeIndex]

  const inspectActiveProject = (startIdx = 0) => {
    if (active.gallery.length === 0) return
    openLightbox(
      active.gallery.map((g) => ({
        src: assetUrl(g.src),
        title: `${active.name} · ${g.title}`,
        caption: g.caption,
        domain: g.domain,
      })),
      startIdx,
    )
  }

  return (
    <section id="selected-work" className="editorial-frame py-20 md:py-28">
      <div
        data-reveal
        className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end"
      >
        <div>
          <p className="eyebrow-mono">CHAPTER 01 · SELECTED PRODUCTION WORK</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F2F0EB] md:text-5xl">
            真实系统与 2x 高清实景展陈
          </h2>
        </div>
        <Link
          to="/projects"
          className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#D4A46A] transition-colors hover:text-[#E7BE8A]"
        >
          <span>浏览全部作品与深度复盘</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:items-start">
        {/* Left Film-Reel Project Index */}
        <div data-reveal className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {projects.map((project, idx) => {
            const isSelected = idx === activeIndex
            return (
              <button
                key={project.slug}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex w-full cursor-pointer items-start gap-4 py-5 pl-4 pr-3 text-left transition-colors duration-200 ${
                  isSelected ? 'bg-white/[0.03]' : 'hover:bg-white/[0.015]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="reel-active-bar"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute bottom-2 left-0 top-2 w-[2px] bg-[#D4A46A]"
                  />
                )}
                <span
                  className={`mt-1 font-mono text-xs tabular-nums-strict ${
                    isSelected ? 'text-[#D4A46A]' : 'text-[#687385]'
                  }`}
                >
                  {project.index}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3
                      className={`font-serif text-xl font-semibold transition-colors ${
                        isSelected ? 'text-[#F2F0EB]' : 'text-[#96A0B2] group-hover:text-[#F2F0EB]'
                      }`}
                    >
                      {project.name}
                    </h3>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#687385]">
                      {project.categoryLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-6 text-[#96A0B2]">
                    {project.subtitle}
                  </p>

                  {project.liveDemos.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      {project.liveDemos.map((demo) => (
                        <span
                          key={demo.url}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0B0E14] px-2.5 py-0.5 font-mono text-[10px] text-[#C5CCD8]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                          {demo.shortLabel}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </button>
            )
          })}
        </div>

        {/* Right Interactive Dual-Device Cinema Stage */}
        <div data-reveal className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="hairline-box rounded-2xl p-5 md:p-7"
            >
              {/* Visual Stage */}
              {active.heroDesktopSrc ? (
                <div className="relative pb-6 md:pb-10">
                  <div className={active.heroMobileSrc ? 'md:pr-20 lg:pr-24' : ''}>
                    <DeviceFrame
                      src={active.heroDesktopSrc}
                      alt={`${active.name} 桌面端高清实景`}
                      device="desktop"
                      domain={active.gallery[0]?.domain}
                      priority={activeIndex === 0}
                      onInspect={() => inspectActiveProject(0)}
                    />
                  </div>

                  {active.heroMobileSrc && (
                    <div className="mt-6 w-[195px] sm:w-[215px] md:absolute md:bottom-0 md:right-0 md:mt-0 md:w-[190px] lg:w-[210px]">
                      <DeviceFrame
                        src={active.heroMobileSrc}
                        alt={`${active.name} 移动端高清实景`}
                        device="mobile"
                        framed={active.slug === 'keliang-shop'}
                        priority={activeIndex === 0}
                        onInspect={() => {
                          const mobileIdx = active.gallery.findIndex((g) => g.device === 'mobile')
                          inspectActiveProject(mobileIdx >= 0 ? mobileIdx : 0)
                        }}
                      />
                    </div>
                  )}
                </div>
              ) : (
                /* Bespoke Architectural Terminal Stage for AI-Native Base */
                <div className="rounded-xl border border-white/[0.1] bg-[#0B0E14] p-5 font-mono text-xs leading-6">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 text-[11px] text-[#687385]">
                    <span className="flex items-center gap-2 text-[#D4A46A]">
                      <Cpu className="h-3.5 w-3.5" />
                      AI-NATIVE ENGINEERING ARCHITECTURE
                    </span>
                    <span>PYTHON 3.12 · FASTAPI · 8 SKILLS</span>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-white/[0.07] bg-[#11151C] p-3.5">
                      <p className="text-[10px] tracking-[0.2em] text-[#D4A46A]">.AGENTS/SKILLS/ × 8</p>
                      <ul className="mt-2 space-y-1 text-[11px] text-[#C5CCD8]">
                        <li>• lqxs-workflow / 多 Agent 并行规范</li>
                        <li>• lqxs-backend-dev / Java + OpenAPI 门禁</li>
                        <li>• lqxs-react-admin / 拆包零循环与 Storybook</li>
                        <li>• lqxs-uniapp-next / 双端视觉闭环</li>
                      </ul>
                    </div>
                    <div className="rounded-lg border border-white/[0.07] bg-[#11151C] p-3.5">
                      <p className="text-[10px] tracking-[0.2em] text-[#D4A46A]">FASTAPI SIX ROUTES</p>
                      <ul className="mt-2 space-y-1 text-[11px] text-[#C5CCD8]">
                        <li>• /startup & /diagnostics 学情诊断</li>
                        <li>• /learning & /ingestion 知识摄取</li>
                        <li>• /knowledge & /ops 检索与运维</li>
                        <li>• PostgreSQL + Alembic 版本迁移</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Metrics Strip */}
              <div className="mt-6 grid grid-cols-2 gap-3 border-y border-white/[0.08] py-4 sm:grid-cols-4">
                {active.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-xl font-bold text-[#F2F0EB] tabular-nums-strict">
                      {m.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#96A0B2]">{m.label}</p>
                  </div>
                ))}
              </div>

              {/* Concise Summary & Action Bar */}
              <div className="mt-5">
                <p className="text-sm leading-7 text-[#C5CCD8]">{active.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {active.stack.slice(0, 8).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.08] bg-[#0B0E14] px-2.5 py-1 font-mono text-[10.5px] text-[#96A0B2]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    to={`/projects/${active.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F2F0EB] px-5 py-2.5 text-xs font-semibold text-[#090B0E] transition-colors hover:bg-[#D4A46A]"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>深度架构复盘</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  {active.liveDemos.map((demo) => (
                    <a
                      key={demo.url}
                      href={demo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-[#0B0E14] px-4 py-2.5 text-xs text-[#F2F0EB] transition-colors hover:border-[#D4A46A]/65 hover:text-[#E7BE8A]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                      <span>{demo.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}

                  <button
                    type="button"
                    onClick={() => openAi({ tab: 'chat', prompt: active.aiPrompts[0] })}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4A46A]/35 px-4 py-2.5 text-xs text-[#E7BE8A] transition-colors hover:border-[#D4A46A] hover:bg-[#D4A46A]/10"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>让 AI 解读</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
