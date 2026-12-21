import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Cpu, Sparkles } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

import { DeviceFrame } from '../components/ui/DeviceFrame'
import { projects, type ProjectCategory } from '../content/site'
import { useSiteUi } from '../context/SiteUiContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useScrollChoreography } from '../hooks/useScrollChoreography'
import { assetUrl } from '../lib/assets'

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: '全部作品' },
  { id: 'fullstack', label: '生产全栈电商' },
  { id: 'ai', label: 'AI 工程底座' },
  { id: 'creative', label: '创意交互实验' },
]

export default function ProjectsPage() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const reducedMotion = useReducedMotion()
  const { openAi, openLightbox } = useSiteUi()
  const [filter, setFilter] = useState<ProjectCategory>('all')

  useScrollChoreography(rootRef, reducedMotion)

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <div ref={rootRef} className="editorial-frame py-14 md:py-20">
      {/* Header */}
      <section className="grid gap-8 border-b border-white/[0.08] pb-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="eyebrow-mono">WORK ARCHIVE · VERIFIED PRODUCTION & AI SYSTEMS</p>
          <h1 className="mt-3 font-serif text-4xl font-bold text-[#F2F0EB] md:text-6xl">
            作品集与工程复盘
          </h1>
        </div>
        <div className="space-y-4">
          <p className="text-sm leading-7 text-[#96A0B2] md:text-base">
            不堆砌无源 Demo。以下 4 项核心工程均来自真实企业实习、多子仓全栈研发与公网可验线上系统，附带 2x 高清实景图、脱敏架构权衡与直达链接。
          </p>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((item) => {
              const active = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs transition-colors ${
                    active ? 'text-[#090B0E]' : 'border border-white/12 text-[#96A0B2] hover:text-[#F2F0EB]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#D4A46A]"
                    />
                  )}
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Widescreen Editorial Project Bands */}
      <section className="divide-y divide-white/[0.08]">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className="grid gap-10 py-14 lg:grid-cols-[0.52fr_0.48fr] lg:items-center lg:gap-12"
          >
            {/* Visual Column */}
            <div>
              {project.heroDesktopSrc ? (
                <DeviceFrame
                  src={project.heroDesktopSrc}
                  alt={`${project.name} 高清实景`}
                  device="desktop"
                  domain={project.gallery[0]?.domain}
                  onInspect={() =>
                    openLightbox(
                      project.gallery.map((g) => ({
                        src: assetUrl(g.src),
                        title: `${project.name} · ${g.title}`,
                        caption: g.caption,
                        domain: g.domain,
                      })),
                      0,
                    )
                  }
                />
              ) : (
                <div className="hairline-box rounded-2xl p-6 font-mono text-xs leading-6">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 text-[11px] text-[#D4A46A]">
                    <span className="flex items-center gap-2">
                      <Cpu className="h-4 w-4" />
                      AI-TEAM-CORE & FASTAPI PLATFORM
                    </span>
                    <span className="text-[#687385]">PYTHON 3.12 · SKILLS × 8</span>
                  </div>
                  <div className="mt-4 space-y-2.5 text-[#C5CCD8]">
                    <p>• 多 Agent 团队规范仓库：老板 / 架构师 / 运维三层文档入口与 Runbook</p>
                    <p>• 8 套领域 Skills 路由：Java 后端 / React 工作台 / 小程序 / Docker / UI 审查</p>
                    <p>• FastAPI 六大核心路由：startup · diagnostics · learning · ingestion · knowledge · ops</p>
                    <p>• PostgreSQL + Alembic 数据库迁移 + 自动化文档与拆包零循环门禁</p>
                  </div>
                </div>
              )}
            </div>

            {/* Narrative Column */}
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                <span className="text-[#D4A46A]">{project.index}</span>
                <span className="text-white/20">/</span>
                <span className="text-[#96A0B2]">{project.period}</span>
                <span className="text-white/20">/</span>
                <span className="text-[#96A0B2]">{project.organization}</span>
              </div>

              <h2 className="mt-3 font-serif text-3xl font-bold text-[#F2F0EB] md:text-4xl">
                {project.name}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-[#D4A46A]">{project.role}</p>
              <p className="mt-4 text-sm leading-7 text-[#C5CCD8]">{project.summary}</p>

              {/* Metrics */}
              <div className="mt-6 grid grid-cols-2 gap-3 border-y border-white/[0.08] py-4 sm:grid-cols-4">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-lg font-bold text-[#F2F0EB] tabular-nums-strict">
                      {m.value}
                    </p>
                    <p className="text-[11px] text-[#96A0B2]">{m.label}</p>
                  </div>
                ))}
              </div>

              {/* Stack */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/[0.08] bg-[#11151C] px-2.5 py-1 font-mono text-[10.5px] text-[#96A0B2]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F2F0EB] px-5 py-2.5 text-xs font-semibold text-[#090B0E] transition-colors hover:bg-[#D4A46A]"
                >
                  <span>查看深度架构复盘</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                {project.liveDemos.map((demo) => (
                  <a
                    key={demo.url}
                    href={demo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-[#11151C] px-4 py-2.5 text-xs text-[#F2F0EB] transition-colors hover:border-[#D4A46A]/65 hover:text-[#E7BE8A]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                    <span>{demo.shortLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}

                <button
                  type="button"
                  onClick={() => openAi({ tab: 'chat', prompt: project.aiPrompts[0] })}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4A46A]/35 px-4 py-2.5 text-xs text-[#E7BE8A] transition-colors hover:border-[#D4A46A] hover:bg-[#D4A46A]/10"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>AI 解读</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
