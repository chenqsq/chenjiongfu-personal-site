import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, MessageSquareText } from 'lucide-react'
import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'

import { ArchitectureDiagram } from '../components/ui/ArchitectureDiagram'
import { DeviceFrame } from '../components/ui/DeviceFrame'
import { getProjectBySlug, projects } from '../content/site'
import { useSiteUi } from '../context/SiteUiContext'
import { assetUrl } from '../lib/assets'

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { openAi, openLightbox } = useSiteUi()

  const project = slug ? getProjectBySlug(slug) : undefined

  useEffect(() => {
    if (project) {
      document.title = `${project.name} · 项目复盘 · 陈炯甫`
    }
  }, [project])

  if (!project) {
    return <Navigate to="/projects" replace />
  }

  const currentIdx = projects.findIndex((p) => p.slug === project.slug)
  const nextProject = projects[(currentIdx + 1) % projects.length]
  const desktopGallery = project.gallery.filter((g) => g.device === 'desktop')
  const mobileGallery = project.gallery.filter((g) => g.device === 'mobile')

  const openGalleryAt = (id: string) => {
    const startIdx = project.gallery.findIndex((g) => g.id === id)
    openLightbox(
      project.gallery.map((g) => ({
        src: assetUrl(g.src),
        title: `${project.name} · ${g.title}`,
        caption: g.caption,
        domain: g.domain,
      })),
      Math.max(0, startIdx),
    )
  }

  return (
    <article className="page-container py-10 md:py-16">
      <div className="mb-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>返回作品列表</span>
        </Link>
      </div>

      {/* Header */}
      <header className="border-b border-[var(--border-default)] pb-8">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--text-muted)]">
          <span className="font-medium text-[var(--accent)]">{project.categoryLabel}</span>
          <span>·</span>
          <span>{project.organization}</span>
          <span>·</span>
          <span className="font-mono">{project.period}</span>
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-5xl">
          {project.name}
        </h1>
        <p className="mt-2 text-base text-[var(--text-secondary)]">{project.tagline}</p>
        <p className="mt-4 max-w-[760px] text-sm leading-8 text-[var(--text-secondary)] md:text-[15px]">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          {project.liveDemos.map((demo) => (
            <a
              key={demo.url}
              href={demo.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-solid)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-solid-hover)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              <span>{demo.label}</span>
              <span className="opacity-75">({demo.envLabel})</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>GitHub 仓库</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => openAi({ tab: 'chat', prompt: project.aiPrompts[0] })}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <MessageSquareText className="h-3.5 w-3.5" />
            <span>就这个项目提问</span>
          </button>
        </div>
      </header>

      {/* What I Built + Skills */}
      <section className="py-10">
        <h2 className="text-xl font-bold text-[var(--text-primary)]">我负责的核心工作与技能</h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">角色定位：{project.role}</p>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {project.myContributions.map((item, idx) => (
            <div key={item.area} className="surface-card rounded-xl p-5">
              <span className="font-mono text-xs font-medium text-[var(--accent)]">
                0{idx + 1}
              </span>
              <h3 className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                {item.area}
              </h3>
              <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">{item.whatIDid}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.skills.map((sk) => (
                  <span
                    key={sk}
                    className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Problem / Solution / AI Practice */}
      <section className="grid gap-5 border-t border-[var(--border-default)] py-10 md:grid-cols-3">
        <div className="surface-card rounded-xl p-5">
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">遇到的工程难点</h2>
          <p className="mt-2.5 text-sm leading-7 text-[var(--text-secondary)]">
            {project.challenge}
          </p>
        </div>
        <div className="surface-card rounded-xl p-5">
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">我的解决思路</h2>
          <p className="mt-2.5 text-sm leading-7 text-[var(--text-secondary)]">
            {project.solution}
          </p>
        </div>
        <div className="surface-card rounded-xl p-5">
          <h2 className="text-sm font-semibold text-[var(--accent)]">AI 工程化协同实践</h2>
          <p className="mt-2.5 text-sm leading-7 text-[var(--text-secondary)]">
            {project.aiPractice}
          </p>
        </div>
      </section>

      {/* Architecture Blueprint + Decisions */}
      <section className="border-t border-[var(--border-default)] py-10">
        <ArchitectureDiagram diagramKey={project.archDiagramKey} />

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {project.architectureDecisions.map((dec) => (
            <div key={dec.title} className="surface-card rounded-xl p-5">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">{dec.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">{dec.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2x HD Screenshot Gallery */}
      {project.gallery.length > 0 && (
        <section className="border-t border-[var(--border-default)] py-10">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">真实界面高清图集</h2>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                全部为 2x Retina 实拍或高清产品原图，点击可放大 1:1 查看细节
              </p>
            </div>
          </div>

          {desktopGallery.length > 0 && (
            <div className="grid gap-8 md:grid-cols-2">
              {desktopGallery.map((shot, idx) => (
                <figure
                  key={shot.id}
                  className={
                    desktopGallery.length === 1 || (desktopGallery.length === 3 && idx === 0)
                      ? 'md:col-span-2'
                      : ''
                  }
                >
                  <DeviceFrame
                    src={shot.src}
                    alt={shot.title}
                    device="desktop"
                    domain={shot.domain}
                    onInspect={() => openGalleryAt(shot.id)}
                  />
                  <figcaption className="mt-2.5 px-1">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{shot.title}</p>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{shot.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {mobileGallery.length > 0 && (
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {mobileGallery.map((shot) => (
                <figure
                  key={shot.id}
                  className="surface-card flex flex-col items-center rounded-2xl p-6"
                >
                  <div className="w-[235px] sm:w-[255px]">
                    <DeviceFrame
                      src={shot.src}
                      alt={shot.title}
                      device="mobile"
                      framed={shot.framed}
                      onInspect={() => openGalleryAt(shot.id)}
                    />
                  </div>
                  <figcaption className="mt-4 max-w-[340px] text-center">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{shot.title}</p>
                    <p className="mt-1 text-xs leading-6 text-[var(--text-secondary)]">
                      {shot.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Stack + Next Project */}
      <section className="border-t border-[var(--border-default)] pt-10">
        <p className="text-xs font-medium text-[var(--text-muted)]">本项目使用技术栈</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <Link
          to={`/projects/${nextProject.slug}`}
          className="surface-card mt-10 flex items-center justify-between gap-4 rounded-xl p-6 transition-colors hover:border-[var(--accent)]"
        >
          <div>
            <p className="text-xs text-[var(--text-muted)]">下一个项目</p>
            <p className="mt-1 text-lg font-bold text-[var(--text-primary)]">{nextProject.name}</p>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{nextProject.tagline}</p>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-[var(--accent)]" />
        </Link>
      </section>
    </article>
  )
}
