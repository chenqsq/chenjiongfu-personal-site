import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Sparkles,
} from 'lucide-react'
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
      document.title = `${project.name} · 作品复盘 · 陈炯甫`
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
    <article className="editorial-frame py-12 md:py-18">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#96A0B2] transition-colors hover:text-[#D4A46A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>返回作品集</span>
        </Link>
        <span className="font-mono text-[11px] tracking-[0.2em] text-[#687385]">
          CASE STUDY {project.index} · {project.enName}
        </span>
      </div>

      {/* Hero Header */}
      <header className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <p className="eyebrow-mono">
            {project.categoryLabel} · {project.period} · {project.organization}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold text-[#F2F0EB] md:text-6xl">
            {project.name}
          </h1>
          <p className="mt-3 text-base font-medium text-[#D4A46A] md:text-lg">{project.subtitle}</p>
          <p className="mt-5 max-w-[44rem] text-sm leading-8 text-[#C5CCD8] md:text-[15px]">
            {project.summary}
          </p>
        </div>

        {/* Direct Live & AI Action Box */}
        <div className="hairline-box rounded-2xl p-5 md:p-6">
          <p className="eyebrow-mono mb-3">ROLE & LIVE VERIFICATION</p>
          <p className="text-sm font-medium text-[#F2F0EB]">{project.role}</p>

          {project.liveDemos.length > 0 && (
            <div className="mt-4 grid gap-2.5">
              {project.liveDemos.map((demo) => (
                <a
                  key={demo.url}
                  href={demo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#D4A46A]/35 bg-[#D4A46A]/[0.08] px-4 py-3 text-xs font-medium text-[#F2F0EB] transition-all hover:border-[#D4A46A] hover:bg-[#D4A46A]/18"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="live-dot" />
                    <span>{demo.label}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#E7BE8A]">
                    {demo.envLabel}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              ))}
            </div>
          )}

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => openAi({ tab: 'chat', prompt: project.aiPrompts[0] })}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/14 bg-[#0B0E14] px-3.5 py-2.5 text-xs text-[#E7BE8A] transition-colors hover:border-[#D4A46A]/60"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>让 AI 深度解读本项目</span>
            </button>
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 px-3.5 py-2.5 text-xs text-[#96A0B2] transition-colors hover:border-white/25 hover:text-[#F2F0EB]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Metrics Bar */}
      <section className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.08] sm:grid-cols-4">
        {project.metrics.map((m) => (
          <div key={m.label} className="bg-[#0C1017] p-5 md:p-6">
            <p className="font-display text-2xl font-bold text-[#F2F0EB] tabular-nums-strict md:text-3xl">
              {m.value}
            </p>
            <p className="mt-1 text-xs text-[#96A0B2]">{m.label}</p>
          </div>
        ))}
      </section>

      {/* Challenge vs Solution + AI Integration */}
      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="hairline-box rounded-2xl p-6 md:p-7">
          <p className="eyebrow-mono">01 · ENGINEERING CHALLENGE</p>
          <h2 className="mt-2 font-serif text-xl font-semibold text-[#F2F0EB]">业务背景与核心痛点</h2>
          <p className="mt-3 text-sm leading-7 text-[#C5CCD8]">{project.challenge}</p>
        </div>

        <div className="hairline-box rounded-2xl p-6 md:p-7">
          <p className="eyebrow-mono">02 · FULL-STACK SOLUTION</p>
          <h2 className="mt-2 font-serif text-xl font-semibold text-[#F2F0EB]">架构破局与工程实现</h2>
          <p className="mt-3 text-sm leading-7 text-[#C5CCD8]">{project.solution}</p>
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-[#D4A46A]/30 bg-gradient-to-r from-[#D4A46A]/[0.09] via-[#11151C] to-[#11151C] p-6 md:p-7">
        <div className="flex items-center gap-2 text-[#D4A46A]">
          <Cpu className="h-4 w-4" />
          <p className="eyebrow-mono">03 · AI-NATIVE ENGINEERING INTEGRATION</p>
        </div>
        <p className="mt-3 text-sm leading-7 text-[#F2F0EB]">{project.aiIntegration}</p>
      </section>

      {/* Interactive Architecture Blueprint */}
      <section className="mt-14">
        <ArchitectureDiagram diagramKey={project.archDiagramKey} />
      </section>

      {/* Architectural Trade-offs & Deliverables */}
      <section className="mt-14 grid gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow-mono">KEY DELIVERABLES</p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-[#F2F0EB]">核心交付成果清单</h2>
          <ul className="mt-6 space-y-4">
            {project.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border-b border-white/[0.07] pb-4 text-sm leading-7 text-[#C5CCD8]"
              >
                <CheckCircle2 className="mt-1.5 h-4 w-4 shrink-0 text-[#D4A46A]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow-mono">ARCHITECTURE DECISIONS</p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-[#F2F0EB]">关键技术选型与权衡</h2>
          <div className="mt-6 space-y-4">
            {project.architectureDecisions.map((dec, idx) => (
              <div key={dec.title} className="hairline-box rounded-xl p-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs text-[#D4A46A]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-base font-semibold text-[#F2F0EB]">{dec.title}</h3>
                </div>
                <p className="mt-2.5 text-xs leading-6 text-[#96A0B2]">{dec.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2x Retina Real Screenshot Gallery */}
      {project.gallery.length > 0 && (
        <section className="mt-16 border-t border-white/[0.08] pt-14">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="eyebrow-mono">2X RETINA REAL UI GALLERY</p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#F2F0EB] md:text-3xl">
                真实运行界面高清画廊
              </h2>
            </div>
            <span className="font-mono text-xs text-[#687385]">点击任意画幅进入 1:1 高清灯箱查看细节</span>
          </div>

          {desktopGallery.length > 0 && (
            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              {desktopGallery.map((shot, idx) => (
                <figure
                  key={shot.id}
                  className={desktopGallery.length === 1 || (desktopGallery.length === 3 && idx === 0) ? 'lg:col-span-2' : ''}
                >
                  <DeviceFrame
                    src={shot.src}
                    alt={shot.title}
                    device="desktop"
                    domain={shot.domain}
                    onInspect={() => openGalleryAt(shot.id)}
                  />
                  <figcaption className="mt-3 px-1">
                    <p className="font-serif text-sm font-semibold text-[#F2F0EB]">{shot.title}</p>
                    <p className="mt-1 text-xs leading-6 text-[#96A0B2]">{shot.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {mobileGallery.length > 0 && (
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
              {mobileGallery.map((shot) => (
                <figure
                  key={shot.id}
                  className="hairline-box flex flex-col items-center rounded-2xl p-6 md:p-8"
                >
                  <div className="w-[240px] sm:w-[260px]">
                    <DeviceFrame
                      src={shot.src}
                      alt={shot.title}
                      device="mobile"
                      framed={shot.framed}
                      onInspect={() => openGalleryAt(shot.id)}
                    />
                  </div>
                  <figcaption className="mt-5 max-w-[26rem] text-center">
                    <p className="font-serif text-sm font-semibold text-[#F2F0EB]">{shot.title}</p>
                    <p className="mt-1.5 text-xs leading-6 text-[#96A0B2]">{shot.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Tech Stack + AI Deep-Dive Prompts */}
      <section className="mt-16 grid gap-8 border-t border-white/[0.08] pt-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow-mono mb-3">TECHNOLOGY STACK</p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.1] bg-[#11151C] px-3 py-1.5 font-mono text-xs text-[#C5CCD8]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="hairline-box rounded-2xl p-5">
          <p className="eyebrow-mono mb-3">ASK AI ABOUT THIS PROJECT</p>
          <div className="grid gap-2">
            {project.aiPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => openAi({ tab: 'chat', prompt })}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0B0E14] px-3.5 py-2.5 text-left text-xs text-[#C5CCD8] transition-colors hover:border-[#D4A46A]/55 hover:text-[#F2F0EB]"
              >
                <span>{prompt}</span>
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D4A46A]" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project Navigation */}
      <section className="mt-16 border-t border-white/[0.08] pt-10">
        <Link
          to={`/projects/${nextProject.slug}`}
          className="group flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.09] bg-[#11151C]/70 p-6 transition-all hover:border-[#D4A46A]/55 md:flex-row md:items-center md:p-8"
        >
          <div>
            <p className="eyebrow-mono">NEXT CASE STUDY · {nextProject.index}</p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#F2F0EB] group-hover:text-[#E7BE8A] md:text-3xl">
              {nextProject.name}
            </h3>
            <p className="mt-1 text-xs text-[#96A0B2]">{nextProject.subtitle}</p>
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-[#D4A46A]">
            <span>阅读下一篇复盘</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </section>
    </article>
  )
}
