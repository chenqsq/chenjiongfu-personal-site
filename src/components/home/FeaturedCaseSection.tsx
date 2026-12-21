import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

import { projects, type ProjectCase } from '../../content/site'
import { useSiteUi } from '../../context/SiteUiContext'
import { assetUrl } from '../../lib/assets'
import { DeviceFrame } from '../ui/DeviceFrame'

function FlagshipProjectBlock({ project, index }: { project: ProjectCase; index: number }) {
  const [shotIdx, setShotIdx] = useState(0)
  const { openLightbox } = useSiteUi()
  const activeShot = project.gallery[shotIdx] ?? project.gallery[0]

  const openCurrentLightbox = () => {
    openLightbox(
      project.gallery.map((g) => ({
        src: assetUrl(g.src),
        title: `${project.name} · ${g.title}`,
        caption: g.caption,
        domain: g.domain,
      })),
      shotIdx,
    )
  }

  return (
    <article className="surface-card overflow-hidden rounded-2xl">
      {/* Top Project Header + Direct Live Links */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-default)] p-6 md:flex-row md:items-center md:p-8">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--text-muted)]">
            <span className="font-mono font-medium text-[var(--accent)]">0{index + 1}</span>
            <span>·</span>
            <span>{project.organization}</span>
            <span>·</span>
            <span className="font-mono">{project.period}</span>
          </div>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl">
            {project.name}
          </h3>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{project.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {project.liveDemos.map((demo) => (
            <a
              key={demo.url}
              href={demo.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-page)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span className="status-dot" />
              <span>{demo.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
          ))}
        </div>
      </div>

      {/* Main Content Split: Clean Single-Stage Real Screenshot + Skill-Mapped Responsibilities */}
      <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
        {/* Left: Clean HD Screenshot Stage with Top Switcher */}
        <div className="flex flex-col justify-between border-b border-[var(--border-default)] bg-[var(--bg-page)] p-5 md:p-7 lg:border-b-0 lg:border-r">
          {/* Top Screen Switcher */}
          <div className="mb-5 flex flex-wrap gap-1.5">
            {project.gallery.map((shot, idx) => {
              const active = idx === shotIdx
              return (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => setShotIdx(idx)}
                  className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[var(--accent-solid)] text-white'
                      : 'border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {shot.tabLabel}
                </button>
              )
            })}
          </div>

          {activeShot && (
            <div className="flex flex-1 flex-col justify-center">
              {activeShot.device === 'mobile' ? (
                <div className="mx-auto w-[235px] sm:w-[255px]">
                  <DeviceFrame
                    src={activeShot.src}
                    alt={activeShot.title}
                    device="mobile"
                    framed={activeShot.framed}
                    onInspect={openCurrentLightbox}
                  />
                </div>
              ) : (
                <DeviceFrame
                  src={activeShot.src}
                  alt={activeShot.title}
                  device="desktop"
                  domain={activeShot.domain}
                  priority={index === 0 && shotIdx === 0}
                  onInspect={openCurrentLightbox}
                />
              )}
              <p className="mt-3 text-center text-xs text-[var(--text-secondary)]">
                {activeShot.title} — {activeShot.caption}
              </p>
            </div>
          )}
        </div>

        {/* Right: Clear Breakdown of "What I Built & Which Skills I Used" */}
        <div className="flex flex-col justify-between p-6 md:p-8">
          <div>
            <p className="text-xs font-semibold text-[var(--text-muted)]">我在这个项目里负责什么</p>
            <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">{project.summary}</p>

            <div className="mt-6 space-y-5">
              {project.myContributions.map((item) => (
                <div
                  key={item.area}
                  className="border-l-2 border-[var(--accent-border)] pl-4"
                >
                  <h4 className="text-sm font-semibold text-[var(--text-primary)]">{item.area}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.whatIDid}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between border-t border-[var(--border-default)] pt-5">
            <span className="text-xs text-[var(--text-muted)]">完整架构图与更多细节</span>
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
            >
              <span>查看详细技术复盘</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}

export function FeaturedCaseSection() {
  const { openLightbox } = useSiteUi()
  const flagships = projects.filter((p) => p.category === 'fullstack')
  const creative = projects.find((p) => p.slug === 'silent-night')

  return (
    <section
      id="featured-projects"
      className="page-container border-t border-[var(--border-default)] py-16 md:py-20"
    >
      <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl">
            代表项目与实战职责
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            每个项目均直接列出线上体验入口、2x 高清真实界面，以及我负责的具体模块与对应技能。
          </p>
        </div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline"
        >
          <span>查看全部作品</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="space-y-10">
        {flagships.map((project, idx) => (
          <FlagshipProjectBlock key={project.slug} project={project} index={idx} />
        ))}
      </div>

      {/* Compact Creative Frontend Highlight (Silent Night) */}
      {creative && creative.gallery[0] && (
        <div className="surface-card mt-10 grid overflow-hidden rounded-2xl md:grid-cols-[0.46fr_0.54fr] md:items-center">
          <div className="bg-[var(--bg-page)] p-5">
            <DeviceFrame
              src={creative.gallery[0].src}
              alt={creative.gallery[0].title}
              device="desktop"
              domain={creative.gallery[0].domain}
              onInspect={() =>
                openLightbox([
                  {
                    src: assetUrl(creative.gallery[0].src),
                    title: creative.gallery[0].title,
                    caption: creative.gallery[0].caption,
                    domain: creative.gallery[0].domain,
                  },
                ])
              }
            />
          </div>

          <div className="p-6 md:p-8">
            <span className="text-xs font-medium text-[var(--text-muted)]">
              前端视觉与交互补充作品 · {creative.period}
            </span>
            <h3 className="mt-1.5 text-xl font-bold text-[var(--text-primary)]">{creative.name}</h3>
            <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">
              {creative.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {creative.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
              {creative.liveDemos[0] && (
                <a
                  href={creative.liveDemos[0].url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] hover:underline"
                >
                  <span className="status-dot" />
                  <span>在线打开体验</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <Link
                to={`/projects/${creative.slug}`}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                查看作品说明 →
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
