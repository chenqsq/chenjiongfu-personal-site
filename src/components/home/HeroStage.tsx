import { ArrowDownRight, ArrowUpRight, FileText, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'

import { liveShowcaseLinks, profile } from '../../content/site'
import { useSiteUi } from '../../context/SiteUiContext'
import { useHeroMotion } from '../../hooks/useHeroMotion'
import { useMagnetic } from '../../hooks/useMagnetic'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function HeroStage() {
  const rootRef = useRef<HTMLElement | null>(null)
  const primaryCtaRef = useRef<HTMLAnchorElement | null>(null)
  const aiCtaRef = useRef<HTMLButtonElement | null>(null)
  const reducedMotion = useReducedMotion()
  const { openAi } = useSiteUi()

  useHeroMotion(rootRef, reducedMotion)
  useMagnetic(primaryCtaRef, 0.16, reducedMotion)
  useMagnetic(aiCtaRef, 0.16, reducedMotion)

  return (
    <section
      ref={rootRef}
      className="relative min-h-[calc(100svh-74px)] overflow-hidden border-b border-white/[0.08]"
    >
      {/* Atmospheric Optical Wash */}
      <div
        data-hero-wash
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_48%_at_16%_20%,rgba(212,164,106,0.14),transparent_68%),radial-gradient(ellipse_48%_40%_at_86%_16%,rgba(125,146,180,0.12),transparent_64%),linear-gradient(180deg,#090B0E_0%,#0C1017_55%,#090B0E_100%)]"
      />

      {/* Architectural Parallax Depth Layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          data-hero-grid
          className="hero-horizon-grid absolute inset-x-[-8%] top-[10%] h-[78%] opacity-65"
        />
        <div
          data-parallax-depth="18"
          className="absolute right-[10%] top-[14%] h-72 w-72 rounded-full border border-white/[0.06] bg-[radial-gradient(circle,rgba(212,164,106,0.09),transparent_70%)]"
        />
        <div
          data-parallax-depth="28"
          className="absolute left-[4%] bottom-[16%] h-40 w-40 rounded-full border border-[#D4A46A]/20"
        />
        <div
          data-parallax-depth="10"
          className="hidden lg:block absolute right-[12%] top-[18%] font-mono text-[10px] tracking-[0.26em] text-white/20"
        >
          23.1291° N · 113.2644° E / GZ-SZ
        </div>
      </div>

      {/* Main Cinema Poster Composition */}
      <div className="editorial-frame relative z-10 flex min-h-[calc(100svh-74px)] flex-col justify-between py-10 md:py-14 lg:py-16">
        {/* Top Metadata Rail */}
        <div
          data-hero-fade
          className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4 font-mono text-[11px] tracking-[0.2em] text-[#96A0B2]"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 text-[#F2F0EB]">
              <span className="live-dot" />
              <span>AVAILABLE · {profile.location}</span>
            </span>
            <span className="hidden text-white/20 sm:inline">/</span>
            <span className="hidden sm:inline">{profile.enName}</span>
          </div>
          <span className="text-[#D4A46A]">AI-NATIVE FULL-STACK PORTFOLIO · V2</span>
        </div>

        {/* Center Asymmetric Poster Focal Block */}
        <div className="my-auto grid gap-10 py-8 lg:grid-cols-[1.22fr_0.78fr] lg:items-end lg:gap-12">
          <div>
            <p data-hero-fade className="eyebrow-mono mb-4">
              {profile.shortRole}
            </p>

            <div className="overflow-hidden">
              <h1
                data-hero-curtain
                className="font-serif text-[clamp(3.6rem,9.5vw,7.4rem)] font-bold leading-[0.94] tracking-[0.04em] text-[#F2F0EB]"
              >
                {profile.name}
              </h1>
            </div>

            <div className="mt-5 overflow-hidden">
              <p
                data-hero-curtain
                className="max-w-[20ch] font-serif text-[clamp(1.45rem,3vw,2.35rem)] font-medium leading-[1.32] text-[#D8DDE6]"
              >
                {profile.headline}
              </p>
            </div>

            <p
              data-hero-fade
              className="mt-6 max-w-[40rem] text-sm leading-7 text-[#96A0B2] md:text-[15px] md:leading-8"
            >
              {profile.summary}
            </p>

            <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                ref={primaryCtaRef}
                href="#selected-work"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#D4A46A] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#090B0E] uppercase transition-colors duration-200 hover:bg-[#E7BE8A]"
              >
                <span>探索代表作品</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                ref={aiCtaRef}
                type="button"
                onClick={() => openAi({ tab: 'chat' })}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D4A46A]/40 bg-[#D4A46A]/[0.08] px-5 py-3 text-xs font-medium tracking-[0.1em] text-[#F2F0EB] transition-all duration-200 hover:border-[#D4A46A] hover:bg-[#D4A46A]/[0.16]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#D4A46A]" />
                <span>对话 AI 面试官</span>
                <kbd className="rounded border border-white/15 bg-black/30 px-1.5 py-0.5 font-mono text-[10px] text-[#96A0B2]">
                  ⌘K
                </kbd>
              </button>

              <Link
                to="/resume"
                className="inline-flex items-center gap-2 rounded-full border border-white/14 px-5 py-3 text-xs font-medium tracking-[0.1em] text-[#C5CCD8] transition-colors duration-200 hover:border-white/30 hover:text-[#F2F0EB]"
              >
                <FileText className="h-3.5 w-3.5 text-[#96A0B2]" />
                <span>结构化简历</span>
              </Link>
            </div>
          </div>

          {/* Right Precision Engineering Telemetry Panel */}
          <div className="hairline-box rounded-2xl p-6 backdrop-blur-xl md:p-7">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
              <span className="eyebrow-mono">VERIFIED PROOF POINTS</span>
              <span className="font-mono text-[10px] text-[#687385]">NO FLUFF · PRODUCTION ONLY</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-5">
              {profile.heroMetrics.map((metric) => (
                <div
                  key={metric.label}
                  data-hero-metric
                  className="border-b border-white/[0.07] pb-4"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-3xl font-bold tracking-tight text-[#F2F0EB] tabular-nums-strict md:text-[34px]">
                      {metric.value}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#D4A46A]">
                      {metric.unit}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-[#D8DDE6]">{metric.label}</p>
                  <p className="mt-0.5 text-[11px] leading-5 text-[#687385]">{metric.sub}</p>
                </div>
              ))}
            </div>

            {/* Live Public URLs Rail */}
            <div data-hero-fade className="mt-5">
              <p className="mb-2.5 font-mono text-[10px] tracking-[0.2em] text-[#687385]">
                DIRECT PUBLIC ACCESS · CLICK TO INSPECT
              </p>
              <div className="grid grid-cols-2 gap-2">
                {liveShowcaseLinks.map((demo) => (
                  <a
                    key={demo.url}
                    href={demo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-[#0B0E14]/80 px-3 py-2 text-xs text-[#C5CCD8] transition-all duration-200 hover:border-[#D4A46A]/45 hover:text-[#F2F0EB]"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="live-dot shrink-0" />
                      <span className="truncate">{demo.shortLabel}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#687385] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#D4A46A]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Cue */}
        <div
          data-hero-fade
          className="flex items-center justify-between border-t border-white/[0.07] pt-4 font-mono text-[11px] text-[#687385]"
        >
          <span>JAVA 21 · PYTHON FASTAPI · REACT 19 · NEXT.JS 16 · VUE 3 · UNIAPP · DOCKER · AI AGENTS</span>
          <span className="hidden md:inline">SCROLL TO INSPECT CASE STUDIES ↓</span>
        </div>
      </div>
    </section>
  )
}
