import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

import { DeviceFrame } from '../components/ui/DeviceFrame'
import { projects, type ProjectCategory } from '../content/site'
import { useSiteUi } from '../context/SiteUiContext'
import { assetUrl } from '../lib/assets'

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: '全部项目（3）' },
  { id: 'fullstack', label: '全栈电商项目' },
  { id: 'creative', label: '前端交互作品' },
]

export default function ProjectsPage() {
  const { openLightbox } = useSiteUi()
  const [filter, setFilter] = useState<ProjectCategory>('all')

  const list = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <div className="page-container py-12 md:py-16">
      <header className="flex flex-col justify-between gap-5 border-b border-[var(--border-default)] pb-8 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
            作品集与项目复盘
          </h1>
          <p className="mt-2 max-w-[600px] text-sm leading-7 text-[var(--text-secondary)]">
            这里只放真实完成、有高清实景图且可公网直接体验的项目，不凑占位 Demo。点击进入详情可查看系统架构图与全部多端截图。
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((item) => {
            const active = filter === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[var(--accent-solid)] text-white'
                    : 'border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </header>

      <div className="mt-10 space-y-10">
        {list.map((project) => {
          const cover = project.gallery[0]
          return (
            <article
              key={project.slug}
              className="surface-card grid overflow-hidden rounded-2xl lg:grid-cols-[0.5fr_0.5fr] lg:items-center"
            >
              {cover && (
                <div className="bg-[var(--bg-page)] p-5 md:p-7">
                  <DeviceFrame
                    src={cover.src}
                    alt={`${project.name} 界面实景`}
                    device={cover.device}
                    framed={cover.framed}
                    domain={cover.domain}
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
                </div>
              )}

              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="font-medium text-[var(--accent)]">{project.categoryLabel}</span>
                  <span>·</span>
                  <span>{project.organization}</span>
                  <span>·</span>
                  <span className="font-mono">{project.period}</span>
                </div>

                <h2 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
                  {project.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                  {project.role}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[var(--border-default)] pt-4 text-xs leading-6 text-[var(--text-secondary)]">
                  {project.myContributions.map((c) => (
                    <li key={c.area}>
                      <strong className="font-semibold text-[var(--text-primary)]">
                        {c.area}：
                      </strong>
                      {c.skills.join(' / ')}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-solid)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-solid-hover)]"
                  >
                    <span>查看架构与完整复盘</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  {project.liveDemos.map((demo) => (
                    <a
                      key={demo.url}
                      href={demo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-page)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <span className="status-dot" />
                      <span>{demo.shortLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
